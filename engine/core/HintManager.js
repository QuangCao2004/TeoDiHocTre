import { t, pick } from './i18n.js';
import { escapeHtml } from './ShellTemplate.js';

const HINT_COOLDOWN_MS = 10000;
export const HINT_COOLDOWN_SEC = HINT_COOLDOWN_MS / 1000;
const NATIVE_DATE = Date;
const NATIVE_DATE_NOW = Date.now;

/**
 * Manages progressive level hints, cooldown timers, pointer overlays, and anti-cheat traps.
 * All sensitive state stays in `#private` fields to prevent console tampering.
 */
export class HintManager {
  #hintInstant = false;
  #hintStates = new Map();
  #hintOpen = false;
  #hintPointersActive = false;
  #hintTimer = null;
  #activeLevelHints = null;
  #lastPointerSig = '';
  #host;
  #els = {
    stageEl: null,
    rootEl: null,
    btnEl: null,
    textEl: null,
    badgeEl: null,
    popoverEl: null,
    pointersEl: null
  };

  constructor({ hintInstant = false, host }) {
    this.#hintInstant = Boolean(hintInstant);
    this.#host = host;
  }

  get isPointersActive() {
    return this.#hintPointersActive;
  }

  areElementsConnected() {
    return Boolean(
      this.#els.rootEl?.isConnected &&
      this.#els.btnEl?.isConnected &&
      this.#els.popoverEl?.isConnected &&
      this.#els.pointersEl?.isConnected
    );
  }

  installCheatTraps(targetObj) {
    const trapNames = [
      'hintInstant',
      '_hintInstant',
      'hintDebug',
      'hintNoCooldown',
      '_hintStates',
      '_unlockNextHint',
      '_getHintCooldownSec',
      '_getHintState'
    ];
    trapNames.forEach(prop => {
      Object.defineProperty(targetObj, prop, {
        configurable: false,
        enumerable: false,
        get: () => undefined,
        set: () => {
          this.#triggerHintCheat(t('tamper.cheat.prop', { prop }), 'DevTools Console');
        }
      });
    });
  }

  bindElements(els) {
    this.#els = { ...this.#els, ...els };
    this.#els.btnEl?.addEventListener('click', e => {
      e.stopPropagation();
      if (!e.isTrusted) {
        this.#triggerHintCheat(t('tamper.cheat.hintBtnClick'), 'DevTools Console');
        return;
      }
      this.#handleHintButtonClick();
    });
    this.#els.popoverEl?.addEventListener('click', e => {
      e.stopPropagation();
    });
    this.#els.popoverEl?.querySelector('.tk-hint-close')?.addEventListener('click', e => {
      e.stopPropagation();
      this.#host.sfx.click();
      this.#hintOpen = false;
      this.renderUI();
    });
  }

  initLevel(levelDef) {
    const hints = Array.isArray(levelDef.hints) ? levelDef.hints : null;
    this.#activeLevelHints = hints && hints.length > 0 ? hints : null;
    this.#hintOpen = false;
    this.#hintPointersActive = false;
    this.#lastPointerSig = '';

    if (!this.#els.rootEl) return;
    if (!this.#activeLevelHints) {
      this.#els.rootEl.style.display = 'none';
      return;
    }

    this.#els.rootEl.style.display = 'block';
    this.renderUI();
    this.#startHintLoop();
  }

  cleanup() {
    this.stopLoop();
    this.#hintOpen = false;
    this.#hintPointersActive = false;
    this.#activeLevelHints = null;
    this.#lastPointerSig = '';
    if (this.#els.rootEl) this.#els.rootEl.style.display = 'none';
    if (this.#els.popoverEl) this.#els.popoverEl.classList.remove('show');
    if (this.#els.pointersEl) this.#els.pointersEl.innerHTML = '';
  }

  stopLoop() {
    if (this.#hintTimer) {
      clearInterval(this.#hintTimer);
      this.#hintTimer = null;
    }
  }

  hideVisuals() {
    this.#hintOpen = false;
    this.#hintPointersActive = false;
    this.#lastPointerSig = '';
    this.#host.runTrusted(() => {
      this.#els.btnEl?.classList.remove('open');
      this.#els.popoverEl?.classList.remove('show');
      if (this.#els.pointersEl) this.#els.pointersEl.innerHTML = '';
    });
  }

  #triggerHintCheat(targetDesc, attr = 'DevTools') {
    this.#host.onCheat({ kind: 'hint_cheat', targetDesc, attr });
  }

  #getHintState(levelId) {
    if (!this.#hintStates.has(levelId)) {
      this.#hintStates.set(levelId, { unlockedCount: 0, unlockReadyAt: 0 });
    }
    return this.#hintStates.get(levelId);
  }

  #getHintCooldownSec(state) {
    if (window.Date !== NATIVE_DATE || Date.now !== NATIVE_DATE_NOW) {
      this.#triggerHintCheat(t('tamper.cheat.dateNow'), 'DevTools Console');
      return HINT_COOLDOWN_SEC;
    }
    if (this.#hintInstant) return 0;
    if (!state || !state.unlockReadyAt) return 0;
    const diff = state.unlockReadyAt - NATIVE_DATE_NOW();
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  }

  #startHintLoop() {
    this.stopLoop();
    let prevCooldown = -1;
    this.#hintTimer = setInterval(() => {
      const { inMenu, finished, currentLevel } = this.#host.getState();
      if (inMenu || finished || !this.#activeLevelHints || !currentLevel) return;
      const state = this.#getHintState(currentLevel.id);
      const sec = this.#getHintCooldownSec(state);
      if (sec !== prevCooldown) {
        prevCooldown = sec;
        this.renderUI();
      }
      if (this.#hintPointersActive) {
        this.renderPointers();
      }
    }, 250);
  }

  #handleHintButtonClick() {
    const { finished, currentLevel } = this.#host.getState();
    if (finished || !this.#activeLevelHints || !currentLevel) return;

    this.#host.sfx.click();
    const state = this.#getHintState(currentLevel.id);
    const total = this.#activeLevelHints.length;
    const cooldownSec = this.#getHintCooldownSec(state);

    if (state.unlockedCount === 0) {
      this.#hintOpen = true;
      this.#unlockNextHint();
      return;
    }

    if (state.unlockedCount < total && cooldownSec === 0 && !this.#hintOpen) {
      this.#hintOpen = true;
      this.#unlockNextHint();
      return;
    }

    this.#hintOpen = !this.#hintOpen;
    if (state.unlockedCount >= total && this.#hintOpen) {
      this.#hintPointersActive = true;
    }
    this.renderUI();
    this.renderPointers(true);
  }

  #unlockNextHint() {
    const { finished, currentLevel } = this.#host.getState();
    if (finished || !this.#activeLevelHints || !currentLevel) return;

    const state = this.#getHintState(currentLevel.id);
    const total = this.#activeLevelHints.length;
    if (state.unlockedCount >= total) return;
    if (this.#getHintCooldownSec(state) > 0) {
      this.#triggerHintCheat(t('tamper.cheat.cooldown', { sec: HINT_COOLDOWN_SEC }), 'DevTools Elements/Console');
      return;
    }

    state.unlockedCount += 1;
    if (state.unlockedCount < total) {
      state.unlockReadyAt = this.#hintInstant ? 0 : NATIVE_DATE_NOW() + HINT_COOLDOWN_MS;
    } else {
      state.unlockReadyAt = 0;
      this.#hintPointersActive = true;
    }

    this.#host.sfx.blip();
    this.renderUI();
    this.renderPointers(true);
  }

  renderUI() {
    const { currentLevel } = this.#host.getState();
    if (!this.#els.rootEl || !this.#activeLevelHints || !currentLevel) return;

    const hints = this.#activeLevelHints;
    const total = hints.length;
    const state = this.#getHintState(currentLevel.id);
    const cooldownSec = this.#getHintCooldownSec(state);
    const allUnlocked = state.unlockedCount >= total;
    const nextReady = !allUnlocked && cooldownSec === 0;

    this.#host.runTrusted(() => {
      this.#els.btnEl.classList.toggle('ready', nextReady);
      this.#els.btnEl.classList.toggle('on-cooldown', !allUnlocked && cooldownSec > 0);
      this.#els.btnEl.classList.toggle('all-unlocked', allUnlocked);
      this.#els.btnEl.classList.toggle('open', this.#hintOpen);

      if (allUnlocked) {
        if (this.#els.textEl) this.#els.textEl.textContent = t('hint.labelPointer');
        this.#els.badgeEl.textContent = '🎯';
        this.#els.btnEl.title = t('hint.btnAllUnlockedTitle');
      } else if (cooldownSec > 0) {
        if (this.#els.textEl) this.#els.textEl.textContent = t('hint.label');
        this.#els.badgeEl.textContent = `${cooldownSec}s`;
        this.#els.btnEl.title = t('hint.btnCooldownTitle', { sec: cooldownSec, next: state.unlockedCount + 1 });
      } else {
        if (this.#els.textEl) this.#els.textEl.textContent = t('hint.label');
        this.#els.badgeEl.textContent = `${state.unlockedCount + 1}/${total}`;
        this.#els.btnEl.title = t('hint.btnReadyTitle', { next: state.unlockedCount + 1, total });
      }

      this.#els.popoverEl.classList.toggle('show', this.#hintOpen);
      if (!this.#hintOpen) return;

      const titleEl = this.#els.popoverEl.querySelector('.tk-hint-popover-title');
      if (titleEl) {
        titleEl.textContent = this.#hintInstant
          ? t('hint.popoverTitleInstant', { unlocked: state.unlockedCount, total })
          : t('hint.popoverTitle', { unlocked: state.unlockedCount, total });
      }

      const listEl = this.#els.popoverEl.querySelector('.tk-hint-list');
      const footerEl = this.#els.popoverEl.querySelector('.tk-hint-footer');
      if (!listEl || !footerEl) return;

      const itemsHtml = [];
      for (let i = 0; i < state.unlockedCount; i++) {
        const entry = hints[i];
        const rawText =
          typeof entry === 'string'
            ? entry
            : 'vi' in entry || 'en' in entry
              ? pick(entry)
              : pick(entry.text);
        const isFinal = i === total - 1;
        itemsHtml.push(`
          <div class="tk-hint-item unlocked${isFinal ? ' final' : ''}">
            <div class="tk-hint-item-tag">${isFinal ? t('hint.itemFinalTag') : t('hint.itemTag', { num: i + 1 })}</div>
            <div class="tk-hint-item-text">${escapeHtml(rawText)}</div>
          </div>
        `);
      }

      if (!allUnlocked) {
        const nextNum = state.unlockedCount + 1;
        const isNextFinal = nextNum === total;
        if (cooldownSec > 0) {
          const pct = Math.max(
            0,
            Math.min(100, ((HINT_COOLDOWN_SEC - cooldownSec) / HINT_COOLDOWN_SEC) * 100)
          );
          itemsHtml.push(`
            <div class="tk-hint-item locked">
              <div class="tk-hint-item-tag">${t('hint.lockedTag', { num: nextNum })}${isNextFinal ? t('hint.lockedFinalSuffix') : ''}</div>
              <div class="tk-hint-item-text">${t('hint.lockedWaitHtml', { sec: cooldownSec })}</div>
              <div class="tk-hint-progress"><span style="width:${pct}%"></span></div>
            </div>
          `);
        } else {
          itemsHtml.push(`
            <div class="tk-hint-item locked ready">
              <div class="tk-hint-item-tag">${t('hint.readyTag', { num: nextNum, suffix: isNextFinal ? t('hint.readyFinalSuffix') : '' })}</div>
              <div class="tk-hint-item-text">${t('hint.readyDesc')}</div>
            </div>
          `);
        }
      }

      listEl.innerHTML = itemsHtml.join('');

      footerEl.innerHTML = '';
      if (!allUnlocked) {
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'tk-btn tk-hint-action-btn';
        if (cooldownSec > 0) {
          nextBtn.disabled = true;
          nextBtn.textContent = t('hint.actionWait', { sec: cooldownSec, next: state.unlockedCount + 1 });
          nextBtn.addEventListener('click', e => {
            e.stopPropagation();
            this.#triggerHintCheat(t('tamper.cheat.lockedBtn'), 'DevTools Elements/Console');
          });
        } else {
          nextBtn.classList.add('tk-btn-primary');
          const isNextFinal = state.unlockedCount + 1 === total;
          nextBtn.textContent = isNextFinal
            ? t('hint.actionUnlockFinal')
            : t('hint.actionUnlock', { next: state.unlockedCount + 1 });
          nextBtn.addEventListener('click', e => {
            e.stopPropagation();
            if (!e.isTrusted) {
              this.#triggerHintCheat(t('tamper.cheat.unlockBtnClick'), 'DevTools Console');
              return;
            }
            this.#unlockNextHint();
          });
        }
        footerEl.appendChild(nextBtn);
      } else {
        const ptrBtn = document.createElement('button');
        ptrBtn.type = 'button';
        ptrBtn.className = `tk-btn tk-hint-action-btn ${this.#hintPointersActive ? 'tk-btn-success' : 'tk-btn-primary'}`;
        ptrBtn.textContent = this.#hintPointersActive
          ? t('hint.pointerHide')
          : t('hint.pointerShow');
        ptrBtn.addEventListener('click', e => {
          e.stopPropagation();
          if (!e.isTrusted) {
            this.#triggerHintCheat(t('tamper.cheat.pointerBtnClick'), 'DevTools Console');
            return;
          }
          this.#host.sfx.click();
          this.#hintPointersActive = !this.#hintPointersActive;
          this.#lastPointerSig = '';
          this.renderUI();
          this.renderPointers(true);
        });
        footerEl.appendChild(ptrBtn);
      }
    });
  }

  #resolveHintTargetEl(target, activeCtx) {
    if (!target || !this.#els.stageEl) return null;
    if (typeof target.el === 'function') return target.el(activeCtx);
    if (target.el instanceof Element) return target.el;
    if (typeof target.el === 'string') return this.#els.stageEl.querySelector(target.el);
    if (typeof target.selector === 'string') return this.#els.stageEl.querySelector(target.selector);
    return null;
  }

  renderPointers(forceRebuild = false) {
    const { finished, inMenu, activeCtx } = this.#host.getState();
    if (!this.#els.pointersEl || !this.#els.stageEl) return;

    if (!this.#hintPointersActive || finished || inMenu || !this.#activeLevelHints || !activeCtx) {
      if (this.#els.pointersEl.children.length > 0) {
        this.#host.runTrusted(() => {
          this.#els.pointersEl.innerHTML = '';
        });
      }
      this.#lastPointerSig = '';
      return;
    }

    const finalHint = this.#activeLevelHints[this.#activeLevelHints.length - 1];
    const rawTargets =
      typeof finalHint?.getTargets === 'function'
        ? finalHint.getTargets(activeCtx)
        : finalHint?.targets || [];

    const stageRect = this.#els.stageEl.getBoundingClientRect();
    const resolved = [];

    for (const item of rawTargets) {
      const domEl = this.#resolveHintTargetEl(item, activeCtx);
      if (!domEl || !domEl.isConnected) continue;
      const cs = window.getComputedStyle(domEl);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
      const rect = domEl.getBoundingClientRect();
      if (rect.width < 2 && rect.height < 2) continue;

      const pad = item.pad ?? 6;
      const left = Math.max(4, rect.left - stageRect.left - pad);
      const top = Math.max(4, rect.top - stageRect.top - pad);
      const right = Math.min(stageRect.width - 4, rect.right - stageRect.left + pad);
      const bottom = Math.min(stageRect.height - 4, rect.bottom - stageRect.top + pad);
      const width = Math.max(24, right - left);
      const height = Math.max(24, bottom - top);

      const placeBelow = top < 62;
      const centerX = left + width / 2;
      const alignClass =
        centerX < 120 ? 'align-left' : centerX > stageRect.width - 120 ? 'align-right' : '';

      resolved.push({
        left: Math.round(left),
        top: Math.round(top),
        width: Math.round(width),
        height: Math.round(height),
        placeBelow,
        alignClass,
        label: pick(item.label) || t('hint.defaultPointerLabel')
      });
    }

    const sig = resolved.map(r => `${r.label}:${r.placeBelow}:${r.alignClass}`).join('|');
    this.#host.runTrusted(() => {
      if (forceRebuild || sig !== this.#lastPointerSig || this.#els.pointersEl.children.length !== resolved.length) {
        this.#lastPointerSig = sig;
        this.#els.pointersEl.innerHTML = '';
        resolved.forEach(r => {
          const box = document.createElement('div');
          box.className = 'tk-hint-target-ring';
          box.innerHTML = `<span class="tk-hint-target-label ${r.placeBelow ? 'below' : 'above'} ${r.alignClass}">${escapeHtml(r.label)}</span>`;
          this.#els.pointersEl.appendChild(box);
        });
      }

      Array.from(this.#els.pointersEl.children).forEach((box, idx) => {
        const r = resolved[idx];
        if (!r) return;
        box.style.left = `${r.left}px`;
        box.style.top = `${r.top}px`;
        box.style.width = `${r.width}px`;
        box.style.height = `${r.height}px`;
      });
    });
  }
}
