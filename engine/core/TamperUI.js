import { t, pick } from './i18n.js';
import { escapeHtml } from './ShellTemplate.js';
import { HINT_COOLDOWN_SEC } from './HintManager.js';

const NATIVE_DATE = Date;
const NATIVE_DATE_NOW = Date.now;

/**
 * Restores native `window.Date` and `Date.now` if monkey-patched in DevTools.
 * Returns `false` if properties are locked/non-configurable and require a page reload.
 */
export function restoreNativeDate() {
  if (window.Date === NATIVE_DATE && Date.now === NATIVE_DATE_NOW) {
    return true;
  }
  try {
    if (window.Date !== NATIVE_DATE) {
      Object.defineProperty(window, 'Date', {
        value: NATIVE_DATE,
        writable: true,
        configurable: true
      });
    }
    if (Date.now !== NATIVE_DATE_NOW) {
      Object.defineProperty(Date, 'now', {
        value: NATIVE_DATE_NOW,
        writable: true,
        configurable: true
      });
    }
  } catch {
    return false;
  }
  return window.Date === NATIVE_DATE && Date.now === NATIVE_DATE_NOW;
}

/**
 * Renders and protects the Anti-DevTools tamper warning overlay and recovery flow.
 */
export class TamperUI {
  #engine;
  #hintManager;
  #resultRenderer;
  #overlayEl = null;
  #watchObserver = null;

  constructor(engine, { hintManager, resultRenderer }) {
    this.#engine = engine;
    this.#hintManager = hintManager;
    this.#resultRenderer = resultRenderer;
  }

  clearOverlay() {
    this.#watchObserver?.disconnect();
    this.#watchObserver = null;
    if (this.#overlayEl) {
      this.#overlayEl.remove();
      this.#overlayEl = null;
    }
  }

  #buildCopy({ kind, targetDesc, attr }, retryRage, authorName) {
    if (retryRage) {
      return {
        moodKey: 'rage',
        speech: t('tamper.retrySpeech'),
        desc: t('tamper.retryDesc')
      };
    }

    const byKind = {
      nuke: () => ({
        moodKey: 'rage',
        speech: t('tamper.nukeSpeech', { targetDesc }),
        desc: t('tamper.nukeDesc', { targetDesc, authorName })
      }),
      delete: () => ({
        moodKey: 'caught',
        speech: t('tamper.deleteSpeech', { targetDesc }),
        desc: t('tamper.deleteDesc', { targetDesc, authorName })
      }),
      hide: () => ({
        moodKey: 'caught',
        speech: t('tamper.hideSpeech', { targetDesc }),
        desc: t('tamper.hideDesc', { targetDesc, attr: attr || 'CSS' })
      }),
      style_inject: () => ({
        moodKey: 'caught',
        speech: t('tamper.styleSpeech'),
        desc: t('tamper.styleDesc', { targetDesc })
      }),
      hint_cheat: () => ({
        moodKey: 'rage',
        speech: t('tamper.hintCheatSpeech', { sec: HINT_COOLDOWN_SEC }),
        desc: t('tamper.hintCheatDesc', {
          targetDesc,
          attr: attr || 'DevTools',
          sec: HINT_COOLDOWN_SEC
        })
      })
    };

    if (byKind[kind]) return byKind[kind]();
    return {
      moodKey: 'caught',
      speech: t('tamper.editSpeech', { targetDesc }),
      desc: t('tamper.editDesc', { targetDesc, attr: attr || 'DOM', authorName })
    };
  }

  #handleReset(wasInMenu) {
    const engine = this.#engine;
    engine.sfx.click();
    this.clearOverlay();

    if (!restoreNativeDate() || !document.head || document.styleSheets.length === 0) {
      window.location.reload();
      return;
    }

    engine._tamperGuard?.reset();

    if (!engine._rootEl?.isConnected) {
      const freshRoot = document.createElement('div');
      freshRoot.id = 'game-root';
      document.body.appendChild(freshRoot);
      engine._rootEl = freshRoot;
      engine._tamperGuard?.stop();
      engine._tamperGuard = null;
      const savedIdx = engine._currentIndex;
      engine.mount(engine._rootEl);
      if (wasInMenu) engine.openMainMenu();
      else engine.loadLevel(savedIdx);
      return;
    }

    const shellIntact =
      engine._stageEl?.isConnected &&
      engine._backdropEl?.isConnected &&
      engine._actorsLayerEl?.isConnected &&
      this.#hintManager.areElementsConnected() &&
      (!wasInMenu || engine._mainMenuEl?.isConnected);

    if (!shellIntact) {
      const savedIdx = engine._currentIndex;
      engine._runTrusted(() => engine.mount(engine._rootEl));
      if (wasInMenu) engine.openMainMenu();
      else engine.loadLevel(savedIdx);
      return;
    }

    if (wasInMenu) {
      engine._finished = false;
      engine.openMainMenu();
    } else {
      engine.loadLevel(engine._currentIndex);
    }
  }

  handleCaught({ kind, targetDesc, attr }, retryRage = false) {
    const engine = this.#engine;
    if (!retryRage && engine._levelTamperHandler) {
      this.#hintManager.stopLoop();
      this.#hintManager.hideVisuals();
      try {
        if (engine._levelTamperHandler({ kind, targetDesc, attr })) {
          engine._updateDebug({ status: 'tampered' });
          return;
        }
      } catch (err) {
        console.error('[TrollKit LevelTamper Error]', err);
      }
    }

    const wasInMenu = engine._inMenu;
    engine._finished = true;
    this.#hintManager.stopLoop();
    this.#hintManager.hideVisuals();
    if (engine._activeTimeline) {
      engine._activeTimeline.abort();
      engine._activeTimeline = null;
    }
    this.#resultRenderer.hide();
    engine._levelSelectModalEl?.classList.remove('show');
    engine._updateDebug({ status: 'tampered' });

    engine.sfx.lose();

    if (engine._stageEl?.isConnected) {
      engine._runTrusted(() => {
        engine._stageEl.classList.remove('tk-shake');
        void engine._stageEl.offsetWidth;
        engine._stageEl.classList.add('tk-shake');
      });
    }

    const actorId = engine._antiTamperConfig?.actorId || 'author_fox';
    const bp = engine._actors.get(actorId);
    const authorName = pick(engine._antiTamperConfig?.authorName) || t('tamper.authorDefault');
    const { moodKey, speech, desc } = this.#buildCopy({ kind, targetDesc, attr }, retryRage, authorName);

    this.clearOverlay();

    // Rebuild host <html>/<body> if the player nuked them in DevTools
    if (!document.documentElement) {
      document.appendChild(document.createElement('html'));
    }
    if (!document.body) {
      const freshBody = document.createElement('body');
      freshBody.style.margin = '0';
      freshBody.style.background = '#0f172a';
      document.documentElement.appendChild(freshBody);
    }

    const headNuked = !document.head || document.styleSheets.length === 0;
    const s = css => (headNuked ? `style="${css}"` : '');

    const overlay = document.createElement('div');
    overlay.className = 'tk-tamper-overlay';
    if (headNuked) {
      Object.assign(overlay.style, {
        position: 'fixed',
        inset: '0',
        zIndex: '999999',
        background: 'rgba(15, 23, 42, 0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        fontFamily: "'Segoe UI', sans-serif"
      });
    }

    overlay.innerHTML = `
      <div class="tk-tamper-card" ${s('width:min(470px,94vw);background:#fff;color:#0f172a;border:4px solid #0f172a;border-radius:22px;padding:20px 24px 22px;text-align:center;box-shadow:6px 6px 0 #0ea5e9;')}>
        <div class="tk-tamper-badge" ${s('display:inline-block;background:#dc2626;color:#fff;border:2.5px solid #0f172a;border-radius:999px;padding:3px 12px;font-size:12px;font-weight:900;margin-bottom:10px;')}>🚨 ANTI-DEVTOOLS DETECTED</div>
        <div class="tk-tamper-stage" ${s('display:flex;flex-direction:column;align-items:center;margin:4px 0 8px;')}>
          <div class="tk-tamper-speech" ${s('background:#e0f2fe;color:#0f172a;border:3px solid #0f172a;border-radius:14px;padding:8px 14px;font-size:14px;font-weight:800;max-width:380px;margin-bottom:6px;')}>${speech}</div>
          <div class="tk-tamper-sprite ${retryRage || kind === 'nuke' ? 'tk-rage' : ''}" ${s('width:175px;height:220px;margin:0 auto;')}>${bp?.svg || '🦊'}</div>
        </div>
        <h2 class="tk-tamper-title" ${s('margin:6px 0 8px;font-size:20px;font-weight:900;color:#0f172a;')}>${escapeHtml(t('tamper.title', { authorName }))}</h2>
        <p class="tk-tamper-desc" ${s('margin:0 0 18px;font-size:14px;color:#334155;font-weight:600;')}>${desc}</p>
        <div class="tk-modal-actions">
          <button type="button" class="tk-btn tk-btn-primary tk-tamper-reset" ${s('padding:9px 18px;border-radius:8px;border:2.5px solid #0f172a;background:#fde047;color:#0f172a;font-weight:900;font-size:15px;cursor:pointer;')}>${wasInMenu ? t('tamper.resetMenu') : t('tamper.resetLevel')}</button>
        </div>
      </div>
    `;

    if (bp?.moods) {
      Object.values(bp.moods).forEach(m => {
        if (m.faceId) {
          const face = overlay.querySelector(`#${m.faceId}`);
          if (face) face.style.display = 'none';
        }
      });
      const activeMood = bp.moods[moodKey] || bp.moods[bp.defaultMood];
      if (activeMood?.faceId) {
        const face = overlay.querySelector(`#${activeMood.faceId}`);
        if (face) face.style.display = 'block';
      }
    }

    overlay.querySelector('.tk-tamper-reset').addEventListener('click', () => {
      this.#handleReset(wasInMenu);
    });

    document.body.appendChild(overlay);
    this.#overlayEl = overlay;

    if (engine._antiTamperConfig?.watchDom) {
      this.#watchObserver = new MutationObserver(() => {
        if (!this.#overlayEl) return;
        const cs = window.getComputedStyle(this.#overlayEl);
        const hidden =
          !this.#overlayEl.isConnected ||
          cs.display === 'none' ||
          cs.visibility === 'hidden' ||
          parseFloat(cs.opacity) < 0.2;
        if (hidden) {
          this.handleCaught({ kind: 'delete', targetDesc: t('tamper.node.warningModal'), attr: 'overlay' }, true);
        }
      });
      this.#watchObserver.observe(document.body, { childList: true });
      this.#watchObserver.observe(overlay, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
    }
  }
}
