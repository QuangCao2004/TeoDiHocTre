import { EventBus } from './EventBus.js';
import { SoundSynth } from './SoundSynth.js';
import { Inventory } from './Inventory.js';
import { TamperGuard } from './TamperGuard.js';
import { i18n, t, pick } from './i18n.js';
import { storage } from './Storage.js';
import { buildStageShellHtml, syncShellLocalization } from './ShellTemplate.js';
import {
  renderGuideContent,
  renderUpdateContent,
  renderCreditContent,
  renderChangelogContent,
  renderCharactersModal
} from './ModalRenderer.js';
import { MenuController } from './MenuController.js';
import { HintManager } from './HintManager.js';
import { ResultRenderer } from './ResultRenderer.js';
import { TamperUI } from './TamperUI.js';
import { LevelLoader } from './LevelLoader.js';
import { AchievementManager } from './AchievementManager.js';
import { EndCreditsPlayer } from './EndCreditsPlayer.js';

/**
 * TrollKit - Lightweight Point-and-Click / Puzzle Game Engine.
 * Zero-dependency, ES Module based, with automatic lifecycle cleanup,
 * abortable async cutscenes, item combining, and procedural Web Audio SFX.
 */
export class GameEngine {
  #menuController;
  #hintManager;
  #resultRenderer;
  #tamperUI;
  #levelLoader;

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
    this._mainMenuEl = null;
    this._levelSelectModalEl = null;
    this._charactersModalEl = null;
    this._settingsModalEl = null;
    this._guideModalEl = null;
    this._updateModalEl = null;
    this._creditModalEl = null;
    this._changelogModalEl = null;
    this._achievementsModalEl = null;
    this._desktopBlockerEl = null;

    this._currentIndex = 0;
    this._activeTimeline = null;
    this._activeScene = null;
    this._finished = false;
    this._tamperGuard = null;
    this._levelTamperHandler = null;
    this._stageResizeObserver = null;
    this._onWindowResize = null;
    this._onWindowKeydown = null;
    this._desktopWarningDismissed = false;
    this._activeCtx = null;
    this._hasEndCredits = false;

    this._debugState = {
      level: '-',
      status: 'idle',
      lastClick: 'none',
      inv: 'empty',
      holding: 'none',
      moods: {}
    };

    this.achievements = new AchievementManager({
      storageKey: `${this.storageKey}_achievements`,
      sfx: this.sfx,
      runTrusted: fn => this._runTrusted(fn)
    });
    this.endCredits = new EndCreditsPlayer({
      sfx: this.sfx,
      runTrusted: fn => this._runTrusted(fn)
    });
    this.#menuController = new MenuController(this);
    this.#resultRenderer = new ResultRenderer();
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
          this.#tamperUI.handleCaught({ kind, targetDesc, attr });
        }
      }
    });
    this.#tamperUI = new TamperUI(this, {
      hintManager: this.#hintManager,
      resultRenderer: this.#resultRenderer
    });
    this.#levelLoader = new LevelLoader(this, {
      hintManager: this.#hintManager,
      resultRenderer: this.#resultRenderer,
      tamperUI: this.#tamperUI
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
      this._runTrusted(() => this._desktopBlockerEl.classList.remove('show'));
      return;
    }
    const isPortrait = window.innerHeight > window.innerWidth;
    const isTooSmall = window.innerWidth < 820 || window.innerHeight < 460;
    const isCoarseMobile =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches &&
      window.innerWidth < 1024;
    const shouldBlock = isPortrait || isTooSmall || isCoarseMobile;
    this._runTrusted(() => this._desktopBlockerEl.classList.toggle('show', shouldBlock));
  }

  _runTrusted(fn) {
    return this._tamperGuard ? this._tamperGuard.runTrusted(fn) : fn();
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

  registerAchievement(def) {
    this.achievements.register(def);
    return this;
  }

  registerAchievements(defs) {
    this.achievements.registerAll(defs);
    return this;
  }

  unlockAchievement(id) {
    return this.achievements.unlock(id);
  }

  registerEndCredits(data) {
    this._hasEndCredits = Boolean(data);
    this.endCredits.setCreditsData(data);
    return this;
  }

  openEndCredits(options) {
    this.endCredits.open(options);
  }

  mount(rootEl) {
    this._rootEl = rootEl;
    this._rootEl.innerHTML = buildStageShellHtml({
      menuConfig: this._menuConfig,
      title: this.getTitle(),
      muted: this.sfx.muted,
      debugEnabled: this.debugEnabled
    });

    const q = sel => rootEl.querySelector(sel);
    this._stageEl = q('.tk-stage');
    this._backdropEl = q('.tk-backdrop');
    this._actorsLayerEl = q('.tk-actors-layer');
    this._badgeEl = q('.tk-hud-badge');
    this._debugEl = q('.tk-debug-box');
    this._mainMenuEl = q('.tk-main-menu');
    this._levelSelectModalEl = q('.tk-level-select-modal');
    this._charactersModalEl = q('.tk-characters-modal');
    this._settingsModalEl = q('.tk-settings-modal');
    this._guideModalEl = q('.tk-guide-modal');
    this._updateModalEl = q('.tk-update-modal');
    this._creditModalEl = q('.tk-credit-modal');
    this._changelogModalEl = q('.tk-changelog-modal');
    this._achievementsModalEl = q('.tk-achievements-modal');
    this._desktopBlockerEl = q('.tk-desktop-blocker');
    this.achievements.bindToastRoot(this._stageEl);
    this.endCredits.bindStage(this._stageEl);

    this.#resultRenderer.bindElements({
      rootEl,
      stageEl: this._stageEl,
      continueEl: q('.tk-continue-prompt'),
      resultModalEl: q('.tk-result-modal')
    });

    this.#hintManager.bindElements({
      stageEl: this._stageEl,
      rootEl: q('.tk-hint-root'),
      btnEl: q('.tk-hint-btn'),
      textEl: q('.tk-hint-text'),
      badgeEl: q('.tk-hint-badge'),
      popoverEl: q('.tk-hint-popover'),
      pointersEl: q('.tk-hint-pointers')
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

    const navGroupEl = q('.tk-nav-group');
    const navToggleBtn = q('.tk-nav-toggle');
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

    q('.tk-btn-restart').addEventListener('click', () => {
      this.sfx.click();
      this.loadLevel(this._currentIndex);
    });
    q('.tk-modal-retry').addEventListener('click', () => {
      this.sfx.click();
      this.loadLevel(this._currentIndex);
    });
    q('.tk-modal-next').addEventListener('click', () => {
      this.sfx.click();
      this.loadLevel(this._currentIndex + 1);
    });
    q('.tk-btn-levels').addEventListener('click', () => {
      this.sfx.click();
      this.openLevelSelect();
    });
    q('.tk-modal-levels').addEventListener('click', () => {
      this.sfx.click();
      this.#resultRenderer.hide();
      this.openLevelSelect();
    });
    q('.tk-modal-credits')?.addEventListener('click', () => {
      this.sfx.click();
      this.#resultRenderer.hide();
      this.openEndCredits({
        onClose: () => this._rootEl?.querySelector('.tk-result-modal')?.classList.add('show')
      });
    });

    this.#menuController.mount(rootEl);
    this._syncLocalizedUI();

    q('.tk-btn-debug').addEventListener('click', () => {
      this.debugEnabled = !this.debugEnabled;
      this._debugEl.classList.toggle('show', this.debugEnabled);
      this._renderDebug();
    });

    if (this._onWindowResize) window.removeEventListener('resize', this._onWindowResize);
    this._onWindowResize = () => {
      this._syncStageScale();
      this._syncDesktopBlocker();
      if (this.#hintManager.isPointersActive && !this._finished) {
        this.#hintManager.renderPointers(true);
      }
    };
    window.addEventListener('resize', this._onWindowResize);

    q('.tk-desktop-blocker-dismiss')?.addEventListener('click', () => {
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
    if (this._onWindowKeydown) window.removeEventListener('keydown', this._onWindowKeydown);
    this._onWindowKeydown = e => {
      if (e.key === 'Escape') clearHeldItem();
    };
    window.addEventListener('keydown', this._onWindowKeydown);

    if (this._antiTamperConfig?.enabled && this._antiTamperConfig?.watchDom && !this._tamperGuard) {
      this._tamperGuard = new TamperGuard({
        rootEl: this._rootEl,
        isTimelineBusy: () => Boolean(this._activeTimeline?.isBusy),
        isFinished: () => this._finished,
        onTamper: info => this.#tamperUI.handleCaught(info)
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

  _syncLocalizedUI() {
    if (!this._rootEl) return;
    this._runTrusted(() => {
      syncShellLocalization(this._rootEl, {
        title: this.getTitle(),
        version: this._menuConfig?.version || 'P2.4.0',
        lang: i18n.lang
      });
      renderGuideContent(this._guideModalEl);
      renderUpdateContent(this._updateModalEl);
      renderCreditContent(this._creditModalEl, this._menuConfig, {
        onWatchCredits: this._hasEndCredits
          ? () => {
              this.sfx.click();
              this.closeCredit();
              this.openEndCredits();
            }
          : null
      });
      renderChangelogContent(this._changelogModalEl, this._menuConfig);

      this._syncAudioUI?.();
      this.#menuController.renderMenuText();
      this.inventory.render();

      if (this._levelSelectModalEl?.classList.contains('show')) this.openLevelSelect();
      if (this._charactersModalEl?.classList.contains('show')) this.openCharacters();
      if (this._achievementsModalEl?.classList.contains('show')) this.openAchievements();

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
    this.#levelLoader.cancelPendingLoad();
    this._runTrusted(() => {
      this._inMenu = true;
      this._finished = false;
      this.#levelLoader.cleanupActiveLevel();
      this.closeLevelSelect();
      this.closeCharacters();
      this.closeSettings();
      this.closeGuide();
      this.closeUpdateInfo();
      this.closeAchievements();
      this.endCredits.close();
      document.title = this.getTitle();

      this.#menuController.renderMenuCast();
      this.#menuController.renderMenuText();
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

  closeCharacters() { this._charactersModalEl?.classList.remove('show'); }

  openSettings() {
    this._syncAudioUI?.();
    const statusEl = this._settingsModalEl?.querySelector('.tk-save-status');
    if (statusEl) {
      statusEl.className = 'tk-save-status';
      statusEl.textContent = '';
    }
    this._settingsModalEl?.classList.add('show');
  }

  closeSettings() { this._settingsModalEl?.classList.remove('show'); }
  openGuide() { this._guideModalEl?.classList.add('show'); }
  closeGuide() { this._guideModalEl?.classList.remove('show'); }
  openUpdateInfo() { this._updateModalEl?.classList.add('show'); }
  closeUpdateInfo() { this._updateModalEl?.classList.remove('show'); }
  openCredit() { this._creditModalEl?.classList.add('show'); }
  closeCredit() { this._creditModalEl?.classList.remove('show'); }
  openChangelog() { this._changelogModalEl?.classList.add('show'); }
  closeChangelog() { this._changelogModalEl?.classList.remove('show'); }

  openAchievements() {
    this.achievements.renderModal(this._achievementsModalEl, {
      getLevelLabel: levelId => {
        const idx = this._levels.findIndex(l => l.id === levelId);
        if (idx < 0) return levelId;
        return t('ach.levelTag', { num: this._getLevelNum(idx) });
      }
    });
  }

  closeAchievements() { this._achievementsModalEl?.classList.remove('show'); }

  openLevelSelect(page = null) { this.#menuController.openLevelSelect(page); }
  closeLevelSelect() { this.#menuController.closeLevelSelect(); }

  loadLevel(indexOrId) {
    return this.#levelLoader.loadLevel(indexOrId);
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

  _showResult(isWin, title, desc) {
    const levelDef = this._levels[this._currentIndex];
    if (isWin && levelDef) {
      this._markCompleted(levelDef.id);
      this.sfx.win();
    } else {
      this.sfx.lose();
    }
    this._updateDebug({ status: isWin ? 'won' : 'lost' });
    const hasNextLevel = isWin && this._currentIndex + 1 < this._levels.length;
    const isFinalClear = isWin && !hasNextLevel && this._hasEndCredits;

    this.#resultRenderer.show({
      isWin,
      title,
      desc,
      hasNextLevel,
      showCreditsBtn: isFinalClear
    });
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
