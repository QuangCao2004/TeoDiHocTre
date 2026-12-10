import { EventBus } from './EventBus.js';
import { SoundSynth } from './SoundSynth.js';
import { Timeline } from './Timeline.js';
import { Inventory } from './Inventory.js';
import { Actor } from './Actor.js';
import { Scene } from './Scene.js';
import { TamperGuard } from './TamperGuard.js';
import { i18n, t, pick, L } from './i18n.js';
import { storage } from './Storage.js';
import { buildStageShellHtml, escapeHtml } from './ShellTemplate.js';
import {
  renderGuideContent,
  renderUpdateContent,
  renderCreditContent,
  renderChangelogContent,
  renderCharactersModal
} from './ModalRenderer.js';
import { MenuController } from './MenuController.js';
import { HintManager } from './HintManager.js';

const NATIVE_DATE = Date;
const NATIVE_DATE_NOW = Date.now;

/**
 * TrollKit - Lightweight Point-and-Click / Puzzle Game Engine.
 * Zero-dependency, ES Module based, with automatic lifecycle cleanup,
 * abortable async cutscenes, item combining, and procedural Web Audio SFX.
 */
export class GameEngine {
  #menuController;
  #hintManager;
  #prefetchedStyleUrls = new Set();
  #prefetchTimer = null;

  constructor({
    title = 'TrollKit Game',
    storageKey = 'trollkit_completed',
    debug = false,
    hintInstant = false,
    antiTamper = null,
    menu = null
  } = {}) {
    this.title = title;
    this.storageKey = storageKey;
    this.debugEnabled = debug;
    this._antiTamperConfig = antiTamper;
    this._menuConfig = menu;
    this._inMenu = false;

    this.bus = new EventBus();
    this.sfx = new SoundSynth();
    this.inventory = new Inventory(this.bus, this.sfx);

    this._scenes = new Map();
    this._actors = new Map();
    this._levels = [];

    this._rootEl = null;
    this._stageEl = null;
    this._backdropEl = null;
    this._actorsLayerEl = null;
    this._badgeEl = null;
    this._debugEl = null;
    this._continueEl = null;
    this._resultModalEl = null;
    this._levelSelectModalEl = null;

    this._currentIndex = 0;
    this._loadToken = 0;
    this._activeTimeline = null;
    this._activeScene = null;
    this._spawnedActors = new Map();
    this._overlays = [];
    this._levelStyleEls = [];
    this._cleanupFns = [];
    this._finished = false;
    this._pendingContinueCleanup = null;

    this._tamperGuard = null;
    this._tamperOverlayEl = null;
    this._tamperWatchObserver = null;
    this._levelTamperHandler = null;
    this._stageResizeObserver = null;
    this._onWindowResize = null;
    this._desktopWarningDismissed = false;

    this._activeCtx = null;

    this._debugState = {
      level: '-',
      status: 'idle',
      lastClick: 'none',
      inv: 'empty',
      holding: 'none',
      moods: {}
    };

    this.#menuController = new MenuController(this);
    this.#hintManager = new HintManager({
      hintInstant,
      host: {
        sfx: this.sfx,
        runTrusted: fn => this._runTrusted(fn),
        getState: () => ({
          inMenu: this._inMenu,
          finished: this._finished,
          activeCtx: this._activeCtx,
          currentLevel: this._levels[this._currentIndex] || null
        }),
        onCheat: ({ kind, targetDesc, attr }) => {
          if (this._finished || !this._antiTamperConfig?.enabled) return;
          this._handleTamperCaught({ kind, targetDesc, attr });
        }
      }
    });

    this._wireDebugEvents();
    this.#hintManager.installCheatTraps(this);
  }

  getTitle() {
    return pick(this.title);
  }

  _syncStageScale() {
    if (!this._stageEl) return;
    const h = this._stageEl.clientHeight || window.innerHeight || 720;
    const uiScale = Math.max(0.55, Math.min(1.15, h / 960));
    const speechScale = Math.max(0.76, Math.min(1.08, h / 920));
    this._runTrusted(() => {
      this._stageEl.style.setProperty('--tk-ui-scale', uiScale.toFixed(4));
      this._stageEl.style.setProperty('--tk-speech-scale', speechScale.toFixed(4));
    });
  }

  _syncDesktopBlocker() {
    if (!this._desktopBlockerEl) return;
    if (this._desktopWarningDismissed) {
      this._runTrusted(() => {
        this._desktopBlockerEl.classList.remove('show');
      });
      return;
    }
    const isPortrait = window.innerHeight > window.innerWidth;
    const isTooSmall = window.innerWidth < 820 || window.innerHeight < 460;
    const isCoarseMobile =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches &&
      window.innerWidth < 1024;
    const shouldBlock = isPortrait || isTooSmall || isCoarseMobile;
    this._runTrusted(() => {
      this._desktopBlockerEl.classList.toggle('show', shouldBlock);
    });
  }

  _runTrusted(fn) {
    if (this._tamperGuard) {
      return this._tamperGuard.runTrusted(fn);
    }
    return fn();
  }

  _wireDebugEvents() {
    this.bus.on('debug:click', val => this._updateDebug({ lastClick: val }));
    this.bus.on('inventory:change', snap => {
      this._updateDebug({
        inv: snap.items.length ? snap.items.join(', ') : 'empty',
        holding: snap.holding
      });
    });
    this.bus.on('actor:mood', ({ id, mood }) => {
      this._debugState.moods[id] = mood;
      this._renderDebug();
    });
    this.bus.on('inventory:mismatch', () => {
      if (this._finished || this._inMenu) return;
      this.sfx.click();
      this.inventory.flashMismatch(fn => this._runTrusted(fn));
    });
  }

  registerScene(id, sceneDef) {
    this._scenes.set(id, sceneDef);
    return this;
  }

  registerActor(id, actorDef) {
    this._actors.set(id, actorDef);
    return this;
  }

  registerLevel(levelDef) {
    this._levels.push(levelDef);
    return this;
  }

  mount(rootEl) {
    this._rootEl = rootEl;
    this._rootEl.innerHTML = buildStageShellHtml({
      menuConfig: this._menuConfig,
      title: this.getTitle(),
      muted: this.sfx.muted,
      debugEnabled: this.debugEnabled
    });

    this._stageEl = rootEl.querySelector('.tk-stage');
    this._backdropEl = rootEl.querySelector('.tk-backdrop');
    this._actorsLayerEl = rootEl.querySelector('.tk-actors-layer');
    this._badgeEl = rootEl.querySelector('.tk-hud-badge');
    this._debugEl = rootEl.querySelector('.tk-debug-box');
    this._continueEl = rootEl.querySelector('.tk-continue-prompt');
    this._mainMenuEl = rootEl.querySelector('.tk-main-menu');
    this._resultModalEl = rootEl.querySelector('.tk-result-modal');
    this._levelSelectModalEl = rootEl.querySelector('.tk-level-select-modal');
    this._charactersModalEl = rootEl.querySelector('.tk-characters-modal');
    this._settingsModalEl = rootEl.querySelector('.tk-settings-modal');
    this._guideModalEl = rootEl.querySelector('.tk-guide-modal');
    this._updateModalEl = rootEl.querySelector('.tk-update-modal');
    this._creditModalEl = rootEl.querySelector('.tk-credit-modal');
    this._changelogModalEl = rootEl.querySelector('.tk-changelog-modal');
    this._desktopBlockerEl = rootEl.querySelector('.tk-desktop-blocker');

    this.#hintManager.bindElements({
      stageEl: this._stageEl,
      rootEl: rootEl.querySelector('.tk-hint-root'),
      btnEl: rootEl.querySelector('.tk-hint-btn'),
      textEl: rootEl.querySelector('.tk-hint-text'),
      badgeEl: rootEl.querySelector('.tk-hint-badge'),
      popoverEl: rootEl.querySelector('.tk-hint-popover'),
      pointersEl: rootEl.querySelector('.tk-hint-pointers')
    });

    this.inventory.mount(this._stageEl);
    this._syncStageScale();
    if (this._stageResizeObserver) {
      this._stageResizeObserver.disconnect();
      this._stageResizeObserver = null;
    }
    if (typeof ResizeObserver !== 'undefined') {
      this._stageResizeObserver = new ResizeObserver(() => this._syncStageScale());
      this._stageResizeObserver.observe(this._stageEl);
    }

    // Wire chrome buttons
    const navGroupEl = rootEl.querySelector('.tk-nav-group');
    const navToggleBtn = rootEl.querySelector('.tk-nav-toggle');
    navToggleBtn?.addEventListener('click', e => {
      e.stopPropagation();
      this.sfx.click();
      this._runTrusted(() => {
        const collapsed = navGroupEl.classList.toggle('collapsed');
        this._stageEl.classList.toggle('tk-nav-collapsed', collapsed);
        navToggleBtn.textContent = collapsed ? '☰' : '▲';
        navToggleBtn.setAttribute('aria-expanded', String(!collapsed));
        navToggleBtn.title = collapsed ? t('nav.expand') : t('nav.collapse');
      });
    });
    rootEl.querySelector('.tk-btn-restart').addEventListener('click', () => {
      this.sfx.click();
      this.loadLevel(this._currentIndex);
    });
    rootEl.querySelector('.tk-modal-retry').addEventListener('click', () => {
      this.sfx.click();
      this.loadLevel(this._currentIndex);
    });
    rootEl.querySelector('.tk-modal-next').addEventListener('click', () => {
      this.sfx.click();
      this.loadLevel(this._currentIndex + 1);
    });
    rootEl.querySelector('.tk-btn-levels').addEventListener('click', () => {
      this.sfx.click();
      this.openLevelSelect();
    });
    rootEl.querySelector('.tk-modal-levels').addEventListener('click', () => {
      this.sfx.click();
      this._hideResult();
      this.openLevelSelect();
    });

    this.#menuController.mount(rootEl);
    this._syncLocalizedUI();

    rootEl.querySelector('.tk-btn-debug').addEventListener('click', () => {
      this.debugEnabled = !this.debugEnabled;
      this._debugEl.classList.toggle('show', this.debugEnabled);
      this._renderDebug();
    });

    if (this._onWindowResize) {
      window.removeEventListener('resize', this._onWindowResize);
    }
    this._onWindowResize = () => {
      this._syncStageScale();
      this._syncDesktopBlocker();
      if (this.#hintManager.isPointersActive && !this._finished) {
        this.#hintManager.renderPointers(true);
      }
    };
    window.addEventListener('resize', this._onWindowResize);
    rootEl.querySelector('.tk-desktop-blocker-dismiss')?.addEventListener('click', () => {
      this.sfx.click();
      this._desktopWarningDismissed = true;
      this._syncDesktopBlocker();
    });
    this._syncDesktopBlocker();

    // Click empty stage, right-click, or press Escape to deselect held inventory item
    const clearHeldItem = () => {
      if (this._finished || this._inMenu || !this.inventory.getSelected()) return;
      this.sfx.click();
      this._runTrusted(() => this.inventory.clearSelection());
    };
    this._stageEl.addEventListener('click', e => {
      if (
        e.target.closest(
          '.tk-inventory, .tk-banner, .tk-nav-group, .tk-hint-root, .tk-modal, .tk-hud-badge, .tk-btn, button, input, select, textarea, a, [role="button"], .tk-actor'
        )
      ) {
        return;
      }
      clearHeldItem();
    });
    this._stageEl.addEventListener('contextmenu', e => {
      if (!this._finished && !this._inMenu && this.inventory.getSelected()) {
        e.preventDefault();
        clearHeldItem();
      }
    });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        clearHeldItem();
      }
    });

    if (this._antiTamperConfig?.enabled && this._antiTamperConfig?.watchDom && !this._tamperGuard) {
      this._tamperGuard = new TamperGuard({
        rootEl: this._rootEl,
        isTimelineBusy: () => Boolean(this._activeTimeline?.isBusy),
        isFinished: () => this._finished,
        onTamper: info => this._handleTamperCaught(info)
      });
      this._tamperGuard.start();
    }

    if (this._menuConfig?.enabled) {
      this.openMainMenu();
    } else if (this._levels.length > 0) {
      this.loadLevel(0);
    }
    return this;
  }

  _renderMenuText() {
    this.#menuController.renderMenuText();
  }

  _renderGuideContent() {
    renderGuideContent(this._guideModalEl);
  }

  _renderUpdateContent() {
    renderUpdateContent(this._updateModalEl);
  }

  _renderCreditContent() {
    renderCreditContent(this._creditModalEl, this._menuConfig);
  }

  _renderChangelogContent() {
    renderChangelogContent(this._changelogModalEl, this._menuConfig);
  }

  _syncLocalizedUI() {
    if (!this._rootEl) return;
    this._runTrusted(() => {
      const r = this._rootEl;
      const setTxt = (sel, val) => {
        const el = r.querySelector(sel);
        if (el) el.textContent = val;
      };
      const setAttr = (sel, attr, val) => {
        const el = r.querySelector(sel);
        if (el) el.setAttribute(attr, val);
      };

      const navGroup = r.querySelector('.tk-nav-group');
      const collapsed = navGroup?.classList.contains('collapsed');
      setAttr('.tk-nav-toggle', 'title', collapsed ? t('nav.expand') : t('nav.collapse'));
      setTxt('.tk-btn-menu', t('nav.menuBtn'));
      setAttr('.tk-btn-menu', 'title', t('nav.menuTitle'));
      setTxt('.tk-btn-levels', t('nav.levelsBtn'));
      setAttr('.tk-btn-levels', 'title', t('nav.levelsTitle'));
      setTxt('.tk-btn-restart', t('nav.restartBtn'));
      setAttr('.tk-btn-restart', 'title', t('nav.restartTitle'));
      setAttr('.tk-btn-mute', 'title', t('banner.muteTitle'));
      setAttr('.tk-btn-debug', 'title', t('banner.debugTitle'));

      setAttr('.tk-hint-btn', 'aria-label', t('hint.btnAria'));
      setAttr('.tk-hint-popover', 'aria-label', t('hint.popoverAria'));
      setAttr('.tk-hint-close', 'aria-label', t('hint.closeAria'));
      setTxt('.tk-continue-prompt', t('continue.prompt'));
      setTxt('.tk-modal-levels', t('result.levels'));
      setTxt('.tk-modal-next', t('result.next'));

      setTxt('.tk-levels-modal-title', `🗺️ ${this.getTitle()}`);
      setTxt('.tk-close-levels', t('levels.close'));
      setTxt('.tk-chars-modal-title', t('chars.title'));
      setTxt('.tk-close-characters', t('chars.close'));

      setTxt('.tk-settings-modal-title', t('settings.title'));
      setTxt('.tk-close-settings', t('settings.close'));
      setTxt('.tk-setting-lang-label', t('settings.langLabel'));
      setTxt('.tk-setting-lang-sub', t('settings.langSub'));
      setTxt('.tk-setting-sfx-label', t('settings.sfxLabel'));
      setTxt('.tk-setting-sfx-sub', t('settings.sfxSub'));
      setTxt('.tk-setting-vol-label', t('settings.volLabel'));
      setTxt('.tk-setting-vol-sub', t('settings.volSub'));
      setTxt('.tk-setting-save-label', t('settings.saveLabel'));
      setTxt('.tk-setting-save-sub', t('settings.saveSub'));
      setTxt('.tk-setting-export-save', t('settings.exportSave'));
      setTxt('.tk-setting-import-save', t('settings.importSave'));
      setTxt('.tk-setting-test-sfx', t('settings.testSfx'));
      setTxt('.tk-setting-note', t('settings.note'));

      r.querySelectorAll('.tk-lang-btn').forEach(btn => {
        const active = btn.dataset.lang === i18n.lang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      setTxt('.tk-guide-modal-title', t('guide.title'));
      setTxt('.tk-close-guide', t('guide.close'));
      this._renderGuideContent();

      setTxt('.tk-update-modal-title', t('update.title', { ver: this._menuConfig?.version || 'P2.4.0' }));
      setTxt('.tk-close-update', t('update.close'));
      this._renderUpdateContent();

      setTxt('.tk-credit-modal-title', t('credit.title'));
      setTxt('.tk-close-credit', t('credit.close'));
      this._renderCreditContent();

      setTxt('.tk-changelog-modal-title', t('changelog.title'));
      setTxt('.tk-close-changelog', t('changelog.close'));
      this._renderChangelogContent();

      setTxt('.tk-desktop-blocker-title', t('blocker.title'));
      setTxt('.tk-desktop-blocker-desc', t('blocker.desc'));
      setTxt('.tk-desktop-blocker-dismiss', t('blocker.dismiss'));

      this._syncAudioUI?.();
      this._renderMenuText();
      this.inventory.render();

      if (this._levelSelectModalEl?.classList.contains('show')) {
        this.openLevelSelect();
      }
      if (this._charactersModalEl?.classList.contains('show')) {
        this.openCharacters();
      }
      if (this._inMenu) {
        document.title = this.getTitle();
      } else if (this._levels.length > 0 && !this._finished) {
        this.loadLevel(this._currentIndex);
      } else {
        this.#hintManager.renderUI();
        this.#hintManager.renderPointers(true);
      }
    });
  }

  openMainMenu() {
    this._loadToken++;
    this._runTrusted(() => {
      this._inMenu = true;
      this._finished = false;
      this._cleanupActiveLevel();
      this.closeLevelSelect();
      this.closeCharacters();
      this.closeSettings();
      this.closeGuide();
      this.closeUpdateInfo();
      document.title = this.getTitle();

      this.#menuController.renderMenuCast();
      this._renderMenuText();
      this._mainMenuEl?.classList.add('show');
    });
  }

  closeMainMenu() {
    this._runTrusted(() => {
      this._inMenu = false;
      this._mainMenuEl?.classList.remove('show');
    });
  }

  openCharacters() {
    renderCharactersModal(this._charactersModalEl, {
      menuConfig: this._menuConfig,
      actors: this._actors,
      sfx: this.sfx
    });
  }

  closeCharacters() {
    this._charactersModalEl?.classList.remove('show');
  }

  openSettings() {
    this._syncAudioUI?.();
    const statusEl = this._settingsModalEl?.querySelector('.tk-save-status');
    if (statusEl) {
      statusEl.className = 'tk-save-status';
      statusEl.textContent = '';
    }
    this._settingsModalEl?.classList.add('show');
  }

  closeSettings() {
    this._settingsModalEl?.classList.remove('show');
  }

  openGuide() {
    this._guideModalEl?.classList.add('show');
  }

  closeGuide() {
    this._guideModalEl?.classList.remove('show');
  }

  openUpdateInfo() {
    this._updateModalEl?.classList.add('show');
  }

  closeUpdateInfo() {
    this._updateModalEl?.classList.remove('show');
  }

  openCredit() {
    this._creditModalEl?.classList.add('show');
  }

  closeCredit() {
    this._creditModalEl?.classList.remove('show');
  }

  openChangelog() {
    this._changelogModalEl?.classList.add('show');
  }

  closeChangelog() {
    this._changelogModalEl?.classList.remove('show');
  }

  _clearTamperOverlay() {
    this._tamperWatchObserver?.disconnect();
    this._tamperWatchObserver = null;
    if (this._tamperOverlayEl) {
      this._tamperOverlayEl.remove();
      this._tamperOverlayEl = null;
    }
  }

  _restoreNativeDate() {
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

  _handleTamperCaught({ kind, targetDesc, attr }, retryRage = false) {
    if (!retryRage && this._levelTamperHandler) {
      this.#hintManager.stopLoop();
      this.#hintManager.hideVisuals();
      try {
        if (this._levelTamperHandler({ kind, targetDesc, attr })) {
          this._updateDebug({ status: 'tampered' });
          return;
        }
      } catch (err) {
        console.error('[TrollKit LevelTamper Error]', err);
      }
    }

    const wasInMenu = this._inMenu;
    this._finished = true;
    this.#hintManager.stopLoop();
    this.#hintManager.hideVisuals();
    if (this._activeTimeline) {
      this._activeTimeline.abort();
      this._activeTimeline = null;
    }
    this._clearPendingContinue();
    this._resultModalEl?.classList.remove('show');
    this._levelSelectModalEl?.classList.remove('show');
    this._updateDebug({ status: 'tampered' });

    this.sfx.lose();

    if (this._stageEl?.isConnected) {
      this._runTrusted(() => {
        this._stageEl.classList.remove('tk-shake');
        void this._stageEl.offsetWidth;
        this._stageEl.classList.add('tk-shake');
      });
    }

    const actorId = this._antiTamperConfig?.actorId || 'author_fox';
    const bp = this._actors.get(actorId);
    const authorName = pick(this._antiTamperConfig?.authorName) || t('tamper.authorDefault');

    let speech = t('tamper.defaultSpeech');
    let desc = t('tamper.defaultDesc', { targetDesc, authorName });
    let moodKey = retryRage ? 'rage' : 'caught';

    if (retryRage) {
      speech = t('tamper.retrySpeech');
      desc = t('tamper.retryDesc');
    } else if (kind === 'nuke') {
      moodKey = 'rage';
      speech = t('tamper.nukeSpeech', { targetDesc });
      desc = t('tamper.nukeDesc', { targetDesc, authorName });
    } else if (kind === 'delete') {
      speech = t('tamper.deleteSpeech', { targetDesc });
      desc = t('tamper.deleteDesc', { targetDesc, authorName });
    } else if (kind === 'hide') {
      speech = t('tamper.hideSpeech', { targetDesc });
      desc = t('tamper.hideDesc', { targetDesc, attr: attr || 'CSS' });
    } else if (kind === 'style_inject') {
      speech = t('tamper.styleSpeech');
      desc = t('tamper.styleDesc', { targetDesc });
    } else if (kind === 'hint_cheat') {
      moodKey = 'rage';
      speech = t('tamper.hintCheatSpeech', { sec: HINT_COOLDOWN_SEC });
      desc = t('tamper.hintCheatDesc', {
        targetDesc,
        attr: attr || 'DevTools',
        sec: HINT_COOLDOWN_SEC
      });
    } else {
      speech = t('tamper.editSpeech', { targetDesc });
      desc = t('tamper.editDesc', { targetDesc, attr: attr || 'DOM', authorName });
    }

    this._clearTamperOverlay();

    // If the player nuked <html> or <body>, rebuild a host body so Author Fox can still roast them!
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

    const overlay = document.createElement('div');
    overlay.className = 'tk-tamper-overlay';
    if (headNuked) {
      // Inline fallback styles in case they deleted <head> and all CSS stylesheets!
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
      <div class="tk-tamper-card" ${headNuked
        ? 'style="width:min(470px,94vw);background:#fff;color:#0f172a;border:4px solid #0f172a;border-radius:22px;padding:20px 24px 22px;text-align:center;box-shadow:6px 6px 0 #0ea5e9;"'
        : ''
      }>
        <div class="tk-tamper-badge" ${headNuked
        ? 'style="display:inline-block;background:#dc2626;color:#fff;border:2.5px solid #0f172a;border-radius:999px;padding:3px 12px;font-size:12px;font-weight:900;margin-bottom:10px;"'
        : ''
      }>🚨 ANTI-DEVTOOLS DETECTED</div>
        <div class="tk-tamper-stage" ${headNuked ? 'style="display:flex;flex-direction:column;align-items:center;margin:4px 0 8px;"' : ''}>
          <div class="tk-tamper-speech" ${headNuked
        ? 'style="background:#e0f2fe;color:#0f172a;border:3px solid #0f172a;border-radius:14px;padding:8px 14px;font-size:14px;font-weight:800;max-width:380px;margin-bottom:6px;"'
        : ''
      }>${speech}</div>
          <div class="tk-tamper-sprite ${retryRage || kind === 'nuke' ? 'tk-rage' : ''}" ${headNuked ? 'style="width:175px;height:220px;margin:0 auto;"' : ''
      }>${bp?.svg || '🦊'}</div>
        </div>
        <h2 class="tk-tamper-title" ${headNuked ? 'style="margin:6px 0 8px;font-size:20px;font-weight:900;color:#0f172a;"' : ''}>${this._escapeHtml(t('tamper.title', { authorName }))}</h2>
        <p class="tk-tamper-desc" ${headNuked ? 'style="margin:0 0 18px;font-size:14px;color:#334155;font-weight:600;"' : ''}>${desc}</p>
        <div class="tk-modal-actions">
          <button type="button" class="tk-btn tk-btn-primary tk-tamper-reset" ${headNuked
        ? 'style="padding:9px 18px;border-radius:8px;border:2.5px solid #0f172a;background:#fde047;color:#0f172a;font-weight:900;font-size:15px;cursor:pointer;"'
        : ''
      }>${wasInMenu ? t('tamper.resetMenu') : t('tamper.resetLevel')}</button>
        </div>
      </div>
    `;

    // Activate requested mood face inside the SVG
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

    const resetBtn = overlay.querySelector('.tk-tamper-reset');
    resetBtn.addEventListener('click', () => {
      this.sfx.click();
      this._clearTamperOverlay();
      // Restore monkey-patched Date / Date.now if tampered in DevTools Console
      if (!this._restoreNativeDate()) {
        window.location.reload();
        return;
      }
      // If they nuked <head> (stylesheets gone) or <html>, do a clean page reload
      if (!document.head || document.styleSheets.length === 0) {
        window.location.reload();
        return;
      }
      this._tamperGuard?.reset();
      // If they deleted #game-root, .tk-stage, or <body>, rebuild the engine shell cleanly
      if (!this._rootEl?.isConnected) {
        const freshRoot = document.createElement('div');
        freshRoot.id = 'game-root';
        document.body.appendChild(freshRoot);
        this._rootEl = freshRoot;
        this._tamperGuard?.stop();
        this._tamperGuard = null;
        const savedIdx = this._currentIndex;
        this.mount(this._rootEl);
        if (wasInMenu) {
          this.openMainMenu();
        } else {
          this.loadLevel(savedIdx);
        }
        return;
      }
      if (
        !this._stageEl?.isConnected ||
        !this._backdropEl?.isConnected ||
        !this._actorsLayerEl?.isConnected ||
        !this.#hintManager.areElementsConnected() ||
        (wasInMenu && !this._mainMenuEl?.isConnected)
      ) {
        const savedIdx = this._currentIndex;
        this._runTrusted(() => {
          this.mount(this._rootEl);
        });
        if (wasInMenu) {
          this.openMainMenu();
        } else {
          this.loadLevel(savedIdx);
        }
      } else if (wasInMenu) {
        this._finished = false;
        this.openMainMenu();
      } else {
        this.loadLevel(this._currentIndex);
      }
    });

    document.body.appendChild(overlay);
    this._tamperOverlayEl = overlay;

    if (this._antiTamperConfig?.watchDom) {
      // Watch if they try to delete or hide the tamper overlay itself in DevTools!
      this._tamperWatchObserver = new MutationObserver(() => {
        if (!this._tamperOverlayEl) return;
        const cs = window.getComputedStyle(this._tamperOverlayEl);
        const hidden =
          !this._tamperOverlayEl.isConnected ||
          cs.display === 'none' ||
          cs.visibility === 'hidden' ||
          parseFloat(cs.opacity) < 0.2;
        if (hidden) {
          this._handleTamperCaught({ kind: 'delete', targetDesc: t('tamper.node.warningModal'), attr: 'overlay' }, true);
        }
      });
      this._tamperWatchObserver.observe(document.body, { childList: true });
      this._tamperWatchObserver.observe(overlay, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
    }
  }

  _getLevelNum(idx) {
    const lvl = this._levels[idx];
    if (lvl && lvl.num !== undefined) return lvl.num;
    const zeroOffset = this._levels.some(l => l.num === 0) ? 1 : 0;
    return idx + 1 - zeroOffset;
  }

  _getCompletedSet() {
    const parsed = storage.getJSON(this.storageKey, []);
    return new Set(Array.isArray(parsed) ? parsed : []);
  }

  _markCompleted(levelId) {
    const done = this._getCompletedSet();
    done.add(levelId);
    storage.setJSON(this.storageKey, [...done]);
  }

  openLevelSelect(page = null) {
    this.#menuController.openLevelSelect(page);
  }

  closeLevelSelect() {
    this.#menuController.closeLevelSelect();
  }

  _clearPendingContinue() {
    if (this._pendingContinueCleanup) {
      this._pendingContinueCleanup();
      this._pendingContinueCleanup = null;
    }
    this._continueEl?.classList.remove('show');
  }

  _hideResult() {
    this._clearPendingContinue();
    this._resultModalEl?.classList.remove('show');
  }

  _showResult(isWin, title, desc) {
    const levelDef = this._levels[this._currentIndex];
    if (isWin && levelDef) {
      this._markCompleted(levelDef.id);
      this.sfx.win();
    } else {
      this.sfx.lose();
    }

    this._updateDebug({ status: isWin ? 'won' : 'lost' });
    this._clearPendingContinue();

    this._rootEl.querySelector('.tk-modal-title').textContent = pick(title);
    this._rootEl.querySelector('.tk-modal-desc').textContent = pick(desc);
    this._rootEl.querySelector('.tk-modal-retry').textContent = isWin ? t('result.retryWin') : t('result.retryLose');

    const nextBtn = this._rootEl.querySelector('.tk-modal-next');
    nextBtn.style.display = isWin && this._currentIndex + 1 < this._levels.length ? 'inline-flex' : 'none';

    this._continueEl.classList.add('show');
    const timer = setTimeout(() => {
      const onStageClick = e => {
        if (e.target.closest('.tk-banner, .tk-nav-group')) return;
        this._clearPendingContinue();
        this._resultModalEl.classList.add('show');
      };
      this._stageEl.addEventListener('click', onStageClick);
      this._pendingContinueCleanup = () => {
        clearTimeout(timer);
        this._stageEl.removeEventListener('click', onStageClick);
      };
    }, 80);

    this._pendingContinueCleanup = () => clearTimeout(timer);
  }

  _cleanupActiveLevel() {
    this.#cancelPrefetch();
    this._hideResult();
    this.#hintManager.cleanup();
    this._activeCtx = null;
    this._levelTamperHandler = null;
    this._tamperGuard?.setEnabled(true);

    if (this._activeTimeline) {
      this._activeTimeline.abort();
      this._activeTimeline = null;
    }
    this._cleanupFns.forEach(fn => {
      try {
        fn();
      } catch (err) {
        console.error('[TrollKit Cleanup Error]', err);
      }
    });
    this._cleanupFns = [];
    this._overlays.forEach(el => el.remove());
    this._overlays = [];
    this._levelStyleEls.forEach(el => {
      this._tamperGuard?.disallowStyleNode(el);
      el.remove();
    });
    this._levelStyleEls = [];
    if (this._stageEl) {
      delete this._stageEl.dataset.level;
    }
    this._spawnedActors.forEach(actor => actor.destroy());
    this._spawnedActors.clear();
    if (this._activeScene) {
      this._activeScene.destroy();
      this._activeScene = null;
    }
    this.inventory.reset();

    // Reset HUD badge
    this._badgeEl.style.display = 'none';
    this._badgeEl.textContent = '';
    this._badgeEl.className = 'tk-hud-badge';
    this._badgeEl.style.cursor = 'default';
    this._badgeEl.title = '';
  }

  _mountLevelStyles(styles) {
    const waitPromises = [];
    styles.forEach(href => {
      if (!href) return;
      this.#prefetchedStyleUrls.add(href);
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.dataset.tkLevelStyle = 'true';
      link.href = href;
      this._tamperGuard?.allowStyleNode(link);
      this._levelStyleEls.push(link);

      waitPromises.push(
        new Promise(resolve => {
          let settled = false;
          const done = () => {
            if (settled) return;
            settled = true;
            resolve();
          };
          link.addEventListener('load', done, { once: true });
          link.addEventListener('error', done, { once: true });
          setTimeout(done, 2000);
        })
      );

      document.head.appendChild(link);
    });
    return waitPromises;
  }

  async loadLevel(indexOrId) {
    const idx =
      typeof indexOrId === 'number'
        ? indexOrId
        : this._levels.findIndex(l => l.id === indexOrId);

    if (idx < 0 || idx >= this._levels.length) return;

    const token = ++this._loadToken;
    this._clearTamperOverlay();
    this._tamperGuard?.reset();
    this._inMenu = false;
    this._mainMenuEl?.classList.remove('show');

    const levelDef = this._levels[idx];
    const styles = Array.isArray(levelDef?.styles) ? levelDef.styles.filter(Boolean) : [];
    let stylePromises = [];

    this._runTrusted(() => {
      this._cleanupActiveLevel();
      this._currentIndex = idx;
      if (this._stageEl && levelDef?.id) {
        this._stageEl.dataset.level = levelDef.id;
      }
      if (styles.length > 0) {
        stylePromises = this._mountLevelStyles(styles);
      }
    });

    if (stylePromises.length > 0) {
      await Promise.all(stylePromises);
      if (token !== this._loadToken || this._inMenu) return;
    }

    this._runTrusted(() => {
      this._loadLevelInternal(idx);
    });
  }

  _loadLevelInternal(idx) {
    this._finished = false;
    const levelDef = this._levels[idx];
    const timeline = new Timeline();
    this._activeTimeline = timeline;

    const levelTitle = pick(levelDef.title);
    const levelHint = pick(levelDef.hint) || '';
    this._rootEl.querySelector('.tk-level-title').textContent = levelTitle;
    const hintEl = this._rootEl.querySelector('.tk-level-hint');
    hintEl.textContent = levelHint;
    hintEl.title = levelHint;
    document.title = `${levelTitle} — ${this.getTitle()}`;

    this._debugState = {
      level: `${this._getLevelNum(idx)} (${levelDef.id})`,
      status: 'playing',
      lastClick: 'none',
      inv: 'empty',
      holding: 'none',
      moods: {}
    };
    this._renderDebug();

    const runtime = {
      timeline,
      inventory: this.inventory,
      bus: this.bus,
      sfx: this.sfx,
      isFinished: () => this._finished,
      runTrusted: fn => this._runTrusted(fn)
    };

    const mountScene = sceneId => {
      return this._runTrusted(() => {
        const def = this._scenes.get(sceneId);
        if (!def) {
          throw new Error(`[TrollKit] Scene "${sceneId}" is not registered.`);
        }
        if (this._activeScene) {
          this._activeScene.destroy();
        }
        this._activeScene = new Scene(sceneId, def, this._backdropEl, runtime);
        return this._activeScene;
      });
    };

    mountScene(levelDef.scene);

    const spawn = (actorId, options = {}) => {
      const bp = this._actors.get(actorId);
      if (!bp) throw new Error(`[TrollKit] Actor "${actorId}" is not registered.`);
      const instanceKey = options.as || actorId;
      const actor = new Actor(instanceKey, bp, runtime, options);
      this._actorsLayerEl.appendChild(actor.el);
      this._spawnedActors.set(instanceKey, actor);
      return actor;
    };

    const hud = {
      setBadge: (rawText, { variant = 'danger', title = '', date = '' } = {}) => {
        this._runTrusted(() => {
          const text = pick(rawText);
          const resolvedTitle = pick(title);
          const resolvedDate = pick(date);
          if (resolvedDate) {
            this._badgeEl.innerHTML = `<span class="tk-badge-time">${this._escapeHtml(text)}</span><span class="tk-badge-date">📅 ${this._escapeHtml(resolvedDate)}</span>`;
            this._badgeEl.className = `tk-hud-badge tk-badge-${variant} has-date`;
          } else {
            this._badgeEl.textContent = text;
            this._badgeEl.className = `tk-hud-badge tk-badge-${variant}`;
          }
          this._badgeEl.title = resolvedTitle;
          this._badgeEl.style.display = 'block';
        });
      },
      onBadgeClick: handler => {
        this._badgeEl.style.cursor = 'pointer';
        this._badgeEl.addEventListener(
          'click',
          e => {
            if (this._finished) return;
            e.stopPropagation();
            this.bus.emit('debug:click', 'hud:badge');
            handler(e);
          },
          { signal: timeline.signal }
        );
      }
    };

    const ctx = {
      get scene() {
        return engineSelf._activeScene;
      },
      setScene: sceneId => mountScene(sceneId),
      stageEl: this._stageEl,
      backdropEl: this._backdropEl,
      badgeEl: this._badgeEl,
      spawn,
      actor: key => this._spawnedActors.get(key),
      overlay: el => {
        if (!el) return null;
        this._stageEl.appendChild(el);
        this._overlays.push(el);
        return el;
      },
      on: (el, event, handler, options = {}) => {
        if (!el) return;
        const opts = typeof options === 'boolean' ? { capture: options } : { ...options };
        el.addEventListener(event, handler, { ...opts, signal: timeline.signal });
      },
      onCleanup: fn => {
        if (typeof fn === 'function') this._cleanupFns.push(fn);
      },
      hud,
      inventory: this.inventory,
      state: {},
      sfx: this.sfx,
      get lang() {
        return i18n.lang;
      },
      t,
      pick,
      L,
      wait: ms => timeline.wait(ms),
      run: asyncFn => timeline.run(asyncFn),
      finish: () => {
        this._finished = true;
        this.#hintManager.hideVisuals();
        this.inventory.clearSelection();
      },
      isFinished: () => this._finished || timeline.signal.aborted,
      setDomTamperEnabled: enabled => {
        this._tamperGuard?.setEnabled(Boolean(enabled));
      },
      onTamper: handler => {
        this._levelTamperHandler = typeof handler === 'function' ? handler : null;
      },
      restart: () => {
        if (!this._restoreNativeDate()) {
          window.location.reload();
          return;
        }
        this.loadLevel(this._currentIndex);
      },
      shakeStage: async (duration = 380) => {
        this._stageEl.classList.remove('tk-shake');
        void this._stageEl.offsetWidth;
        this._stageEl.classList.add('tk-shake');
        await timeline.wait(duration);
        this._stageEl.classList.remove('tk-shake');
      },
      win: (title, desc) => {
        this._finished = true;
        this.#hintManager.hideVisuals();
        this.inventory.clearSelection();
        this._showResult(true, title, desc);
      },
      lose: (title, desc) => {
        this._finished = true;
        this.#hintManager.hideVisuals();
        this.inventory.clearSelection();
        this._showResult(false, title, desc);
      }
    };
    const engineSelf = this;
    this._activeCtx = ctx;

    // Auto-spawn actors declared declaratively in levelDef.actors
    if (levelDef.actors) {
      Object.entries(levelDef.actors).forEach(([key, cfg]) => {
        const actorType = cfg.type || key;
        spawn(actorType, { ...cfg, as: key });
      });
    }

    if (levelDef.showInventory) {
      this.inventory.setVisible(true);
    }

    levelDef.setup?.(ctx);
    this.#hintManager.initLevel(levelDef);
    this._prefetchNextLevelStyles(idx);
  }

  #cancelPrefetch() {
    if (this.#prefetchTimer) {
      clearTimeout(this.#prefetchTimer);
      this.#prefetchTimer = null;
    }
  }

  _prefetchNextLevelStyles(idx) {
    this.#cancelPrefetch();
    const nextLevel = this._levels[idx + 1];
    const styles = Array.isArray(nextLevel?.styles) ? nextLevel.styles.filter(Boolean) : [];
    const pending = styles.filter(href => !this.#prefetchedStyleUrls.has(href));
    if (pending.length === 0) return;

    this.#prefetchTimer = setTimeout(() => {
      this.#prefetchTimer = null;
      if (this._inMenu || this._currentIndex !== idx) return;
      pending.forEach(href => {
        if (this.#prefetchedStyleUrls.has(href)) return;
        this.#prefetchedStyleUrls.add(href);
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.as = 'style';
        link.dataset.tkPrefetchStyle = 'true';
        link.href = href;
        document.head.appendChild(link);
      });
    }, 350);
  }

  _escapeHtml(str) {
    return escapeHtml(str);
  }

  _updateDebug(patch) {
    Object.assign(this._debugState, patch);
    this._renderDebug();
  }

  _renderDebug() {
    if (!this._debugEl || !this.debugEnabled) return;
    const moodsStr = Object.entries(this._debugState.moods)
      .map(([k, v]) => `${k}:${v}`)
      .join(' | ');
    this._debugEl.innerHTML = [
      `<b>TrollKit Debug</b>`,
      `level: ${this._debugState.level} (${this._debugState.status})`,
      `moods: ${moodsStr || 'none'}`,
      `last: ${this._debugState.lastClick}`,
      `inv: [${this._debugState.inv}] | hold: ${this._debugState.holding}`
    ].join('<br>');
  }
}
