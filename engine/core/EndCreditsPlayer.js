import { t, pick } from './i18n.js';
import { escapeHtml } from './ShellTemplate.js';

const BASE_SCROLL_PX_PER_SEC = 48;
const FAST_SCROLL_MULTIPLIER = 3;

/**
 * Full-stage cinematic scrolling End Credits overlay with speed-up and skip controls.
 */
export class EndCreditsPlayer {
  #stageEl = null;
  #sfx;
  #runTrusted;
  #creditsData = null;
  #overlayEl = null;
  #rafId = null;
  #onClose = null;
  #fastForward = false;

  constructor({ sfx, runTrusted }) {
    this.#sfx = sfx;
    this.#runTrusted = runTrusted;
  }

  setCreditsData(data) {
    this.#creditsData = data;
  }

  bindStage(stageEl) {
    this.#stageEl = stageEl;
  }

  isOpen() {
    return Boolean(this.#overlayEl?.isConnected);
  }

  close() {
    if (this.#rafId) {
      cancelAnimationFrame(this.#rafId);
      this.#rafId = null;
    }
    this.#fastForward = false;
    if (this.#overlayEl) {
      this.#overlayEl.remove();
      this.#overlayEl = null;
    }
    const cb = this.#onClose;
    this.#onClose = null;
    cb?.();
  }

  open({ onClose } = {}) {
    if (!this.#stageEl || !this.#creditsData) {
      onClose?.();
      return;
    }

    this.close();
    this.#onClose = onClose || null;

    const data = this.#creditsData;
    const title = pick(data.title) || 'END CREDITS';
    const subtitle = pick(data.subtitle) || '';
    const actsHtml = (data.acts || [])
      .map(act => {
        const rowsHtml = (act.entries || [])
          .map(entry => {
            const role = pick(entry.role) || '';
            const value = pick(entry.value) || '';
            return `
              <div class="tk-credits-row">
                ${role ? `<div class="tk-credits-role">${escapeHtml(role)}</div>` : ''}
                <div class="tk-credits-val">${escapeHtml(value)}</div>
              </div>
            `;
          })
          .join('');
        return `
          <section class="tk-credits-act">
            <h3 class="tk-credits-act-title">${escapeHtml(pick(act.title) || '')}</h3>
            ${rowsHtml}
          </section>
        `;
      })
      .join('');

    const finaleTitle = pick(data.finale?.title) || '';
    const finaleLines = (data.finale?.lines || [])
      .map(line => `<p class="tk-credits-finale-line">${escapeHtml(pick(line) || '')}</p>`)
      .join('');

    this.#runTrusted(() => {
      const overlay = document.createElement('div');
      overlay.className = 'tk-end-credits';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.innerHTML = `
        <div class="tk-credits-topbar">
          <button type="button" class="tk-btn tk-credits-speed">${t('credits.speedNormal')}</button>
          <button type="button" class="tk-btn tk-btn-primary tk-credits-skip">${t('credits.skip')}</button>
        </div>
        <div class="tk-credits-viewport">
          <div class="tk-credits-track">
            <div class="tk-credits-spacer-top"></div>
            <header class="tk-credits-header">
              <div class="tk-credits-badge">🎬 AFTER-CREDIT</div>
              <h2 class="tk-credits-title">${escapeHtml(title)}</h2>
              ${subtitle ? `<p class="tk-credits-subtitle">${escapeHtml(subtitle)}</p>` : ''}
            </header>
            ${actsHtml}
            <section class="tk-credits-finale">
              ${finaleTitle ? `<h3 class="tk-credits-act-title">${escapeHtml(finaleTitle)}</h3>` : ''}
              ${finaleLines}
              <div class="tk-credits-end-actions">
                <button type="button" class="tk-btn tk-btn-primary tk-credits-finish">${t('credits.doneBtn')}</button>
              </div>
            </section>
            <div class="tk-credits-spacer-bottom"></div>
          </div>
        </div>
      `;

      this.#stageEl.appendChild(overlay);
      this.#overlayEl = overlay;
      requestAnimationFrame(() => overlay.classList.add('show'));

      const speedBtn = overlay.querySelector('.tk-credits-speed');
      const skipBtn = overlay.querySelector('.tk-credits-skip');
      const finishBtn = overlay.querySelector('.tk-credits-finish');
      const viewport = overlay.querySelector('.tk-credits-viewport');
      const track = overlay.querySelector('.tk-credits-track');

      const toggleSpeed = () => {
        this.#sfx.click();
        this.#fastForward = !this.#fastForward;
        speedBtn.textContent = this.#fastForward ? t('credits.speedFast') : t('credits.speedNormal');
        speedBtn.classList.toggle('is-fast', this.#fastForward);
      };

      speedBtn.addEventListener('click', toggleSpeed);
      skipBtn.addEventListener('click', () => {
        this.#sfx.click();
        this.close();
      });
      finishBtn.addEventListener('click', () => {
        this.#sfx.click();
        this.close();
      });

      const onKeyDown = e => {
        if (!this.isOpen()) {
          window.removeEventListener('keydown', onKeyDown);
          return;
        }
        if (e.key === 'Escape') {
          e.stopPropagation();
          this.#sfx.click();
          this.close();
          window.removeEventListener('keydown', onKeyDown);
        } else if (e.key === ' ') {
          e.preventDefault();
          toggleSpeed();
        }
      };
      window.addEventListener('keydown', onKeyDown);

      let offsetY = 0;
      let lastTs = performance.now();
      const step = now => {
        if (!this.isOpen()) return;
        const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
        lastTs = now;

        const maxScroll = Math.max(0, track.scrollHeight - viewport.clientHeight);
        if (offsetY < maxScroll) {
          const speed = BASE_SCROLL_PX_PER_SEC * (this.#fastForward ? FAST_SCROLL_MULTIPLIER : 1);
          offsetY = Math.min(maxScroll, offsetY + speed * dt);
          track.style.transform = `translateY(${-offsetY.toFixed(1)}px)`;
          this.#rafId = requestAnimationFrame(step);
        } else {
          this.#rafId = null;
        }
      };
      this.#rafId = requestAnimationFrame(step);
    });
  }
}
