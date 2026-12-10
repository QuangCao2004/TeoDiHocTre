import { storage } from './Storage.js';
import { t, pick } from './i18n.js';
import { escapeHtml } from './ShellTemplate.js';

const DEFAULT_TROPHY_SVG = `
  <svg viewBox="0 0 64 64" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 12h28v14c0 9-6 16-14 16s-14-7-14-16V12Z" fill="#fde047" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M18 16h-7c0 9 3 13 7 14M46 16h7c0 9-3 13-7 14" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M32 42v9M21 53h22" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="32" cy="24" r="4" fill="#fff"/>
  </svg>
`;

const HIDDEN_MYSTERY_SVG = `
  <svg viewBox="0 0 64 64" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="24" fill="#cbd5e1" stroke="#0f172a" stroke-width="3.5" stroke-dasharray="5 4"/>
    <text x="32" y="42" text-anchor="middle" font-size="28" font-weight="900" fill="#0f172a">?</text>
  </svg>
`;

/**
 * Manages achievement definitions, persistent unlock state, toast notifications,
 * and rendering the Achievements gallery modal.
 */
export class AchievementManager {
  #storageKey;
  #sfx;
  #runTrusted;
  #definitions = new Map();
  #toastRootEl = null;
  #toastQueue = [];
  #toastActive = false;
  #toastTimer = null;

  constructor({ storageKey, sfx, runTrusted }) {
    this.#storageKey = storageKey;
    this.#sfx = sfx;
    this.#runTrusted = runTrusted;
  }

  get storageKey() {
    return this.#storageKey;
  }

  register(def) {
    if (!def || !def.id) return this;
    this.#definitions.set(def.id, def);
    return this;
  }

  registerAll(defs) {
    if (!Array.isArray(defs)) return this;
    defs.forEach(def => this.register(def));
    return this;
  }

  getValidIds() {
    return new Set(this.#definitions.keys());
  }

  getUnlockedSet() {
    const parsed = storage.getJSON(this.#storageKey, []);
    const valid = this.getValidIds();
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter(id => typeof id === 'string' && (valid.size === 0 || valid.has(id))));
  }

  setUnlockedIds(ids) {
    const valid = this.getValidIds();
    const clean = [...new Set((Array.isArray(ids) ? ids : []).filter(id => valid.size === 0 || valid.has(id)))];
    storage.setJSON(this.#storageKey, clean);
  }

  isUnlocked(id) {
    return this.getUnlockedSet().has(id);
  }

  getProgress() {
    const unlocked = this.getUnlockedSet();
    const total = this.#definitions.size;
    const count = [...this.#definitions.keys()].filter(id => unlocked.has(id)).length;
    return { unlocked: count, total };
  }

  bindToastRoot(stageEl) {
    if (!stageEl) return;
    let wrap = stageEl.querySelector('.tk-achievement-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'tk-achievement-toast-wrap';
      wrap.setAttribute('aria-live', 'polite');
      stageEl.appendChild(wrap);
    }
    this.#toastRootEl = wrap;
  }

  unlock(id) {
    const def = this.#definitions.get(id);
    if (!def) return false;

    const unlocked = this.getUnlockedSet();
    if (unlocked.has(id)) return false;

    unlocked.add(id);
    storage.setJSON(this.#storageKey, [...unlocked]);
    this.#sfx.win();
    this.#enqueueToast(def);
    return true;
  }

  #enqueueToast(def) {
    this.#toastQueue.push(def);
    if (!this.#toastActive) {
      this.#flushNextToast();
    }
  }

  #flushNextToast() {
    if (!this.#toastRootEl || !this.#toastRootEl.isConnected || this.#toastQueue.length === 0) {
      this.#toastActive = false;
      return;
    }

    this.#toastActive = true;
    const def = this.#toastQueue.shift();
    const name = pick(def.name) || def.id;

    this.#runTrusted(() => {
      this.#toastRootEl.innerHTML = `
        <div class="tk-ach-toast" role="status">
          <div class="tk-ach-toast-icon">${def.svg || DEFAULT_TROPHY_SVG}</div>
          <div class="tk-ach-toast-body">
            <div class="tk-ach-toast-kicker">${t('ach.toastTitle')}</div>
            <div class="tk-ach-toast-name">${escapeHtml(name)}</div>
          </div>
        </div>
      `;

      const toastEl = this.#toastRootEl.querySelector('.tk-ach-toast');
      requestAnimationFrame(() => toastEl?.classList.add('show'));

      const dismiss = () => {
        if (this.#toastTimer) {
          clearTimeout(this.#toastTimer);
          this.#toastTimer = null;
        }
        toastEl?.classList.remove('show');
        setTimeout(() => {
          if (this.#toastRootEl) this.#toastRootEl.innerHTML = '';
          this.#flushNextToast();
        }, 260);
      };

      toastEl?.addEventListener('click', dismiss, { once: true });
      this.#toastTimer = setTimeout(dismiss, 4200);
    });
  }

  renderModal(modalEl, { getLevelLabel } = {}) {
    if (!modalEl) return;
    const grid = modalEl.querySelector('.tk-ach-grid');
    const summaryEl = modalEl.querySelector('.tk-ach-summary');
    if (!grid) return;

    const unlocked = this.getUnlockedSet();
    const { unlocked: count, total } = this.getProgress();
    if (summaryEl) {
      summaryEl.textContent = t('ach.summary', { unlocked: count, total });
    }

    grid.innerHTML = '';
    if (total === 0) {
      grid.innerHTML = `<div class="tk-info-box"><p>${t('ach.empty')}</p></div>`;
      modalEl.classList.add('show');
      return;
    }

    this.#definitions.forEach(def => {
      const isDone = unlocked.has(def.id);
      const isHiddenLocked = Boolean(def.hidden) && !isDone;

      const card = document.createElement('div');
      card.className = `tk-ach-card ${isDone ? 'is-unlocked' : 'is-locked'}${isHiddenLocked ? ' is-hidden' : ''}`;

      const iconHtml = isHiddenLocked ? HIDDEN_MYSTERY_SVG : def.svg || DEFAULT_TROPHY_SVG;
      const titleText = isHiddenLocked ? t('ach.hiddenName') : pick(def.name) || def.id;
      const descText = isDone
        ? pick(def.unlockedDesc) || ''
        : isHiddenLocked
          ? t('ach.hiddenDesc')
          : pick(def.lockedDesc) || '';
      const levelText = def.levelId && getLevelLabel ? getLevelLabel(def.levelId) : '';
      const statusText = isDone
        ? t('ach.statusUnlocked')
        : isHiddenLocked
          ? t('ach.statusHidden')
          : t('ach.statusLocked');

      card.innerHTML = `
        <div class="tk-ach-icon">${iconHtml}</div>
        <div class="tk-ach-content">
          <div class="tk-ach-top">
            <span class="tk-ach-status">${statusText}</span>
            ${levelText ? `<span class="tk-ach-level">${escapeHtml(levelText)}</span>` : ''}
          </div>
          <h3 class="tk-ach-name">${escapeHtml(titleText)}</h3>
          <p class="tk-ach-desc">${escapeHtml(descText)}</p>
        </div>
      `;
      grid.appendChild(card);
    });

    modalEl.classList.add('show');
  }
}
