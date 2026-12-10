import { t, pick } from './i18n.js';

/**
 * Manages the post-level "tap to continue" prompt and Win/Lose result modal.
 */
export class ResultRenderer {
  #rootEl = null;
  #stageEl = null;
  #continueEl = null;
  #resultModalEl = null;
  #pendingCleanup = null;

  bindElements({ rootEl, stageEl, continueEl, resultModalEl }) {
    this.clearPendingContinue();
    this.#rootEl = rootEl;
    this.#stageEl = stageEl;
    this.#continueEl = continueEl;
    this.#resultModalEl = resultModalEl;
  }

  clearPendingContinue() {
    if (this.#pendingCleanup) {
      this.#pendingCleanup();
      this.#pendingCleanup = null;
    }
    this.#continueEl?.classList.remove('show');
  }

  hide() {
    this.clearPendingContinue();
    this.#resultModalEl?.classList.remove('show');
  }

  show({ isWin, title, desc, hasNextLevel, showCreditsBtn = false }) {
    this.clearPendingContinue();
    if (!this.#rootEl || !this.#stageEl || !this.#continueEl || !this.#resultModalEl) return;

    this.#rootEl.querySelector('.tk-modal-title').textContent = pick(title);
    this.#rootEl.querySelector('.tk-modal-desc').textContent = pick(desc);
    this.#rootEl.querySelector('.tk-modal-retry').textContent = isWin
      ? t('result.retryWin')
      : t('result.retryLose');

    const nextBtn = this.#rootEl.querySelector('.tk-modal-next');
    nextBtn.style.display = isWin && hasNextLevel ? 'inline-flex' : 'none';

    const creditsBtn = this.#rootEl.querySelector('.tk-modal-credits');
    if (creditsBtn) {
      creditsBtn.style.display = isWin && showCreditsBtn ? 'inline-flex' : 'none';
    }

    this.#continueEl.classList.add('show');
    const timer = setTimeout(() => {
      const onStageClick = e => {
        if (e.target.closest('.tk-banner, .tk-nav-group')) return;
        this.clearPendingContinue();
        this.#resultModalEl.classList.add('show');
      };
      this.#stageEl.addEventListener('click', onStageClick);
      this.#pendingCleanup = () => {
        clearTimeout(timer);
        this.#stageEl.removeEventListener('click', onStageClick);
      };
    }, 80);

    this.#pendingCleanup = () => clearTimeout(timer);
  }
}
