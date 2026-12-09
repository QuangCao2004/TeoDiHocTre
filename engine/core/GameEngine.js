import { EventBus } from './EventBus.js';
import { SoundSynth } from './SoundSynth.js';
import { Timeline } from './Timeline.js';
import { Inventory } from './Inventory.js';
import { Actor } from './Actor.js';
import { Scene } from './Scene.js';
import { TamperGuard } from './TamperGuard.js';
import { i18n, t, pick, L } from './i18n.js';

const HINT_COOLDOWN_MS = 10000;
const HINT_COOLDOWN_SEC = HINT_COOLDOWN_MS / 1000;
const NATIVE_DATE = Date;
const NATIVE_DATE_NOW = Date.now;

/**
 * TrollKit - Lightweight Point-and-Click / Puzzle Game Engine.
 * Zero-dependency, ES Module based, with automatic lifecycle cleanup,
 * abortable async cutscenes, item combining, and procedural Web Audio SFX.
 */
export class GameEngine {
  #hintInstant = false;
  #hintStates = new Map();
  #hintOpen = false;
  #hintPointersActive = false;
  #hintTimer = null;
  #activeLevelHints = null;
  #lastPointerSig = '';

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
    this.#hintInstant = Boolean(hintInstant);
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

    this._hintRootEl = null;
    this._hintBtnEl = null;
    this._hintBadgeEl = null;
    this._hintPopoverEl = null;
    this._hintPointersEl = null;
    this._activeCtx = null;

    this._debugState = {
      level: '-',
      status: 'idle',
      lastClick: 'none',
      inv: 'empty',
      holding: 'none',
      moods: {}
    };

    this._wireDebugEvents();
    this.#installHintCheatTraps();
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
    this._rootEl.innerHTML = `
      <div class="tk-stage">
        <div class="tk-backdrop"></div>
        <div class="tk-actors-layer"></div>

        <div class="tk-debug-box ${this.debugEnabled ? 'show' : ''}"></div>

        <div class="tk-nav-group">
          <button type="button" class="tk-btn tk-btn-util tk-nav-toggle" title="${t('nav.collapse')}" aria-expanded="true">▲</button>
          <div class="tk-nav-items">
            ${this._menuConfig?.enabled ? `<button type="button" class="tk-btn tk-btn-menu" title="${t('nav.menuTitle')}">${t('nav.menuBtn')}</button>` : ''}
            <button type="button" class="tk-btn tk-btn-levels" title="${t('nav.levelsTitle')}">${t('nav.levelsBtn')}</button>
            <button type="button" class="tk-btn tk-btn-restart" title="${t('nav.restartTitle')}">${t('nav.restartBtn')}</button>
          </div>
        </div>

        <div class="tk-banner">
          <div class="tk-banner-mission">
            <span class="tk-level-title"></span>
            <span class="tk-level-hint"></span>
          </div>
          <div class="tk-banner-utils">
            <button type="button" class="tk-btn tk-btn-util tk-btn-mute" title="${t('banner.muteTitle')}">${this.sfx.muted ? '🔇' : '🔊'}</button>
            <button type="button" class="tk-btn tk-btn-util tk-btn-debug" title="${t('banner.debugTitle')}">🐞</button>
          </div>
        </div>

        <div class="tk-hud-badge" style="display:none;"></div>
        <div class="tk-hint-root" style="display:none;">
          <button type="button" class="tk-hint-btn" title="${t('hint.btnTitle')}" aria-label="${t('hint.btnAria')}">
            <span class="tk-hint-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.65c.78.64 1.3 1.48 1.52 2.35h4.56c.22-.87.74-1.71 1.52-2.35A6 6 0 0 0 12 3Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span class="tk-hint-text">${t('hint.label')}</span>
            <span class="tk-hint-badge"></span>
          </button>
          <div class="tk-hint-popover" role="dialog" aria-label="${t('hint.popoverAria')}">
            <div class="tk-hint-popover-header">
              <span class="tk-hint-popover-title">${t('hint.popoverHeader')}</span>
              <button type="button" class="tk-hint-close" aria-label="${t('hint.closeAria')}">✖</button>
            </div>
            <div class="tk-hint-list"></div>
            <div class="tk-hint-footer"></div>
          </div>
        </div>
        <div class="tk-hint-pointers"></div>
        <div class="tk-continue-prompt">${t('continue.prompt')}</div>

        <div class="tk-main-menu">
          <div class="tk-menu-card">
            <div class="tk-menu-kicker">${this._escapeHtml(pick(this._menuConfig?.kicker) || t('menu.defaultKicker'))}</div>
            <h1 class="tk-menu-title">${this._escapeHtml(pick(this._menuConfig?.title) || this.getTitle())}</h1>
            <p class="tk-menu-subtitle">${this._escapeHtml(pick(this._menuConfig?.subtitle) || t('menu.defaultSubtitle'))}</p>
            <div class="tk-menu-cast"></div>
            <div class="tk-menu-progress"></div>
            <div class="tk-menu-actions">
              <button type="button" class="tk-btn tk-btn-primary tk-menu-btn-main tk-menu-play">${t('menu.play')}</button>
              <button type="button" class="tk-btn tk-menu-levels" style="justify-content:center;">${t('menu.levels')}</button>
              <div class="tk-menu-sub-actions">
                <button type="button" class="tk-btn tk-menu-characters">${t('menu.characters')}</button>
                <button type="button" class="tk-btn tk-menu-settings">${t('menu.settings')}</button>
                <button type="button" class="tk-btn tk-menu-guide">${t('menu.guide')}</button>
                <button type="button" class="tk-btn tk-menu-update">${t('menu.update')}</button>
                <button type="button" class="tk-btn tk-menu-credit">${t('menu.credit')}</button>
                <button type="button" class="tk-btn tk-menu-changelog">${t('menu.changelog')}</button>
              </div>
            </div>
          </div>
          ${this._menuConfig?.contact ? `
          <div class="tk-menu-contact">
            <span class="tk-contact-label">${t('menu.contactLabel')}</span>
            ${this._menuConfig.contact.discord ? `
            <button type="button" class="tk-contact-pill tk-contact-discord" data-copy="${this._escapeHtml(this._menuConfig.contact.discord)}" title="${t('menu.discordTitle', { val: this._escapeHtml(this._menuConfig.contact.discord) })}">
              <span class="tk-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.32 4.37a19.8 19.8 0 0 0-4.9-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.27 18.27 0 0 0-5.46 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.9 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.12c.13-.1.25-.2.37-.3a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.3a.08.08 0 0 1 0 .12c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6.01-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.67a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/>
                </svg>
              </span>
              <span class="tk-contact-text">${this._escapeHtml(this._menuConfig.contact.discord)}</span>
            </button>` : ''}
            ${this._menuConfig.contact.email ? `
            <a class="tk-contact-pill tk-contact-email" href="mailto:${this._escapeHtml(this._menuConfig.contact.email)}" data-copy="${this._escapeHtml(this._menuConfig.contact.email)}" title="${t('menu.emailTitle', { val: this._escapeHtml(this._menuConfig.contact.email) })}">
              <span class="tk-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="4" width="20" height="16" rx="3"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </span>
              <span class="tk-contact-text">${this._escapeHtml(this._menuConfig.contact.email)}</span>
            </a>` : ''}
          </div>` : ''}
          <button type="button" class="tk-menu-version" title="${t('menu.versionTitle')}">${t('menu.versionLabel', { ver: this._escapeHtml(this._menuConfig?.version || 'P2.4.0') })}</button>
        </div>

        <div class="tk-modal tk-result-modal">
          <div class="tk-modal-card">
            <h2 class="tk-modal-title"></h2>
            <p class="tk-modal-desc"></p>
            <div class="tk-modal-actions">
              <button type="button" class="tk-btn tk-modal-levels">${t('result.levels')}</button>
              <button type="button" class="tk-btn tk-btn-primary tk-modal-retry">${t('result.retry')}</button>
              <button type="button" class="tk-btn tk-btn-success tk-modal-next" style="display:none;">${t('result.next')}</button>
            </div>
          </div>
        </div>

        <div class="tk-modal tk-level-select-modal">
          <div class="tk-modal-card tk-level-select-card">
            <div class="tk-level-select-header">
              <h2 class="tk-levels-modal-title">🗺️ ${this._escapeHtml(this.getTitle())}</h2>
              <button type="button" class="tk-btn tk-close-levels">${t('levels.close')}</button>
            </div>
            <div class="tk-level-grid"></div>
            <div class="tk-level-pager">
              <button type="button" class="tk-btn tk-level-prev">◀</button>
              <span class="tk-level-page-info"></span>
              <button type="button" class="tk-btn tk-level-next">▶</button>
            </div>
          </div>
        </div>

        <div class="tk-modal tk-characters-modal">
          <div class="tk-modal-card tk-characters-card">
            <div class="tk-level-select-header">
              <h2 class="tk-chars-modal-title">${t('chars.title')}</h2>
              <button type="button" class="tk-btn tk-close-characters">${t('chars.close')}</button>
            </div>
            <div class="tk-char-grid"></div>
          </div>
        </div>

        <div class="tk-modal tk-settings-modal">
          <div class="tk-modal-card tk-settings-card">
            <div class="tk-level-select-header">
              <h2 class="tk-settings-modal-title">${t('settings.title')}</h2>
              <button type="button" class="tk-btn tk-close-settings">${t('settings.close')}</button>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label tk-setting-lang-label">${t('settings.langLabel')}</div>
                <div class="tk-setting-sub tk-setting-lang-sub">${t('settings.langSub')}</div>
              </div>
              <div class="tk-lang-switch" role="group" aria-label="Language">
                <button type="button" class="tk-btn tk-lang-btn" data-lang="vi">🇻🇳 Tiếng Việt</button>
                <button type="button" class="tk-btn tk-lang-btn" data-lang="en">🇬🇧 English</button>
              </div>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label tk-setting-sfx-label">${t('settings.sfxLabel')}</div>
                <div class="tk-setting-sub tk-setting-sfx-sub">${t('settings.sfxSub')}</div>
              </div>
              <button type="button" class="tk-btn tk-setting-mute-toggle"></button>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label tk-setting-vol-label">${t('settings.volLabel')}</div>
                <div class="tk-setting-sub tk-setting-vol-sub">${t('settings.volSub')}</div>
              </div>
              <div class="tk-volume-wrap">
                <input type="range" class="tk-volume-slider" min="0" max="100" step="5" />
                <span class="tk-volume-val">100%</span>
              </div>
            </div>
            <div style="display:flex; justify-content:center; margin-top:10px;">
              <button type="button" class="tk-btn tk-btn-primary tk-setting-test-sfx">${t('settings.testSfx')}</button>
            </div>
            <p class="tk-setting-note">${t('settings.note')}</p>
          </div>
        </div>

        <div class="tk-modal tk-guide-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-guide-modal-title">${t('guide.title')}</h2>
              <button type="button" class="tk-btn tk-close-guide">${t('guide.close')}</button>
            </div>
            <div class="tk-info-list tk-guide-list"></div>
          </div>
        </div>

        <div class="tk-modal tk-update-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-update-modal-title">${t('update.title', { ver: this._escapeHtml(this._menuConfig?.version || 'P2.4.0') })}</h2>
              <button type="button" class="tk-btn tk-close-update">${t('update.close')}</button>
            </div>
            <div class="tk-info-list tk-update-list"></div>
          </div>
        </div>

        <div class="tk-modal tk-credit-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-credit-modal-title">${t('credit.title')}</h2>
              <button type="button" class="tk-btn tk-close-credit">${t('credit.close')}</button>
            </div>
            <div class="tk-info-list tk-credit-list"></div>
          </div>
        </div>

        <div class="tk-modal tk-changelog-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-changelog-modal-title">${t('changelog.title')}</h2>
              <button type="button" class="tk-btn tk-close-changelog">${t('changelog.close')}</button>
            </div>
            <div class="tk-info-list tk-changelog-list"></div>
          </div>
        </div>
      </div>
    `;

    this._stageEl = rootEl.querySelector('.tk-stage');
    this._backdropEl = rootEl.querySelector('.tk-backdrop');
    this._actorsLayerEl = rootEl.querySelector('.tk-actors-layer');
    this._badgeEl = rootEl.querySelector('.tk-hud-badge');
    this._hintRootEl = rootEl.querySelector('.tk-hint-root');
    this._hintBtnEl = rootEl.querySelector('.tk-hint-btn');
    this._hintTextEl = rootEl.querySelector('.tk-hint-text');
    this._hintBadgeEl = rootEl.querySelector('.tk-hint-badge');
    this._hintPopoverEl = rootEl.querySelector('.tk-hint-popover');
    this._hintPointersEl = rootEl.querySelector('.tk-hint-pointers');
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
    rootEl.querySelector('.tk-close-levels').addEventListener('click', () => {
      this.sfx.click();
      this.closeLevelSelect();
    });
    this._levelSelectModalEl.addEventListener('click', e => {
      if (e.target === this._levelSelectModalEl) this.closeLevelSelect();
    });

    const muteBtn = rootEl.querySelector('.tk-btn-mute');
    const syncAudioUI = () => {
      muteBtn.textContent = this.sfx.muted ? '🔇' : '🔊';
      const toggleBtn = rootEl.querySelector('.tk-setting-mute-toggle');
      if (toggleBtn) {
        toggleBtn.textContent = this.sfx.muted ? t('settings.sfxMuted') : t('settings.sfxActive');
        toggleBtn.classList.toggle('tk-btn-success', !this.sfx.muted);
      }
      const slider = rootEl.querySelector('.tk-volume-slider');
      const valEl = rootEl.querySelector('.tk-volume-val');
      const pct = Math.round(this.sfx.volume * 100);
      if (slider) slider.value = String(pct);
      if (valEl) valEl.textContent = `${pct}%`;
    };
    this._syncAudioUI = syncAudioUI;
    syncAudioUI();

    muteBtn.addEventListener('click', () => {
      this.sfx.toggleMute();
      syncAudioUI();
      if (!this.sfx.muted) this.sfx.click();
    });

    rootEl.querySelector('.tk-btn-menu')?.addEventListener('click', () => {
      this.sfx.click();
      this.openMainMenu();
    });

    rootEl.querySelector('.tk-menu-play')?.addEventListener('click', () => {
      this.sfx.click();
      const done = this._getCompletedSet();
      const nextIdx = this._levels.findIndex(l => !done.has(l.id));
      const targetIdx = nextIdx >= 0 ? nextIdx : 0;
      this.closeMainMenu();
      this.loadLevel(targetIdx);
    });
    rootEl.querySelector('.tk-menu-levels')?.addEventListener('click', () => {
      this.sfx.click();
      this.openLevelSelect();
    });
    rootEl.querySelector('.tk-menu-characters')?.addEventListener('click', () => {
      this.sfx.click();
      this.openCharacters();
    });
    rootEl.querySelector('.tk-menu-settings')?.addEventListener('click', () => {
      this.sfx.click();
      this.openSettings();
    });
    rootEl.querySelector('.tk-menu-guide')?.addEventListener('click', () => {
      this.sfx.click();
      this.openGuide();
    });
    const openUpdateHandler = () => {
      this.sfx.click();
      this.openUpdateInfo();
    };
    rootEl.querySelector('.tk-menu-update')?.addEventListener('click', openUpdateHandler);
    rootEl.querySelector('.tk-menu-version')?.addEventListener('click', openUpdateHandler);

    rootEl.querySelector('.tk-menu-credit')?.addEventListener('click', () => {
      this.sfx.click();
      this.openCredit();
    });
    rootEl.querySelector('.tk-menu-changelog')?.addEventListener('click', () => {
      this.sfx.click();
      this.openChangelog();
    });
    rootEl.querySelector('.tk-close-credit')?.addEventListener('click', () => {
      this.sfx.click();
      this.closeCredit();
    });
    this._creditModalEl?.addEventListener('click', e => {
      if (e.target === this._creditModalEl) this.closeCredit();
    });
    rootEl.querySelector('.tk-close-changelog')?.addEventListener('click', () => {
      this.sfx.click();
      this.closeChangelog();
    });
    this._changelogModalEl?.addEventListener('click', e => {
      if (e.target === this._changelogModalEl) this.closeChangelog();
    });

    rootEl.querySelector('.tk-close-guide')?.addEventListener('click', () => {
      this.sfx.click();
      this.closeGuide();
    });
    this._guideModalEl?.addEventListener('click', e => {
      if (e.target === this._guideModalEl) this.closeGuide();
    });
    rootEl.querySelector('.tk-close-update')?.addEventListener('click', () => {
      this.sfx.click();
      this.closeUpdateInfo();
    });
    this._updateModalEl?.addEventListener('click', e => {
      if (e.target === this._updateModalEl) this.closeUpdateInfo();
    });

    rootEl.querySelector('.tk-close-characters')?.addEventListener('click', () => {
      this.sfx.click();
      this.closeCharacters();
    });
    this._charactersModalEl?.addEventListener('click', e => {
      if (e.target === this._charactersModalEl) this.closeCharacters();
    });

    rootEl.querySelector('.tk-close-settings')?.addEventListener('click', () => {
      this.sfx.click();
      this.closeSettings();
    });
    this._settingsModalEl?.addEventListener('click', e => {
      if (e.target === this._settingsModalEl) this.closeSettings();
    });
    rootEl.querySelector('.tk-setting-mute-toggle')?.addEventListener('click', () => {
      this.sfx.toggleMute();
      syncAudioUI();
      if (!this.sfx.muted) this.sfx.click();
    });
    rootEl.querySelector('.tk-volume-slider')?.addEventListener('input', e => {
      const val = Number(e.target.value) / 100;
      this.sfx.setVolume(val);
      if (val > 0 && this.sfx.muted) this.sfx.setMuted(false);
      syncAudioUI();
    });
    rootEl.querySelectorAll('.tk-lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.lang;
        if (!nextLang || nextLang === i18n.lang) {
          this.sfx.click();
          return;
        }
        this.sfx.click();
        i18n.setLang(nextLang);
        this._syncLocalizedUI();
      });
    });
    this._syncLocalizedUI();
    rootEl.querySelectorAll('.tk-contact-pill').forEach(pill => {
      let copyTimer = null;
      pill.addEventListener('click', () => {
        this.sfx.click();
        const val = pill.dataset.copy;
        const textEl = pill.querySelector('.tk-contact-text');
        if (!val || !textEl) return;
        navigator.clipboard?.writeText(val).catch(() => { });
        if (copyTimer) clearTimeout(copyTimer);
        this._runTrusted(() => {
          pill.classList.add('is-copied');
          textEl.textContent = t('menu.copied');
        });
        copyTimer = setTimeout(() => {
          copyTimer = null;
          this._runTrusted(() => {
            pill.classList.remove('is-copied');
            textEl.textContent = val;
          });
        }, 1400);
      });
    });

    rootEl.querySelector('.tk-setting-test-sfx')?.addEventListener('click', () => {
      if (this.sfx.muted) {
        this.sfx.setMuted(false);
        syncAudioUI();
      }
      this.sfx.win();
    });

    rootEl.querySelector('.tk-btn-debug').addEventListener('click', () => {
      this.debugEnabled = !this.debugEnabled;
      this._debugEl.classList.toggle('show', this.debugEnabled);
      this._renderDebug();
    });

    this._hintBtnEl?.addEventListener('click', e => {
      e.stopPropagation();
      if (!e.isTrusted) {
        this.#triggerHintCheat(t('tamper.cheat.hintBtnClick'), 'DevTools Console');
        return;
      }
      this.#handleHintButtonClick();
    });
    this._hintPopoverEl?.addEventListener('click', e => {
      e.stopPropagation();
    });
    this._hintPopoverEl?.querySelector('.tk-hint-close')?.addEventListener('click', e => {
      e.stopPropagation();
      this.sfx.click();
      this.#hintOpen = false;
      this.#renderHintUI();
    });
    if (this._onWindowResize) {
      window.removeEventListener('resize', this._onWindowResize);
    }
    this._onWindowResize = () => {
      this._syncStageScale();
      if (this.#hintPointersActive && !this._finished) {
        this.#renderHintPointers(true);
      }
    };
    window.addEventListener('resize', this._onWindowResize);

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
    if (!this._mainMenuEl) return;
    const kickerEl = this._mainMenuEl.querySelector('.tk-menu-kicker');
    if (kickerEl) kickerEl.textContent = pick(this._menuConfig?.kicker) || t('menu.defaultKicker');
    const titleEl = this._mainMenuEl.querySelector('.tk-menu-title');
    if (titleEl) titleEl.textContent = pick(this._menuConfig?.title) || this.getTitle();
    const subEl = this._mainMenuEl.querySelector('.tk-menu-subtitle');
    if (subEl) subEl.textContent = pick(this._menuConfig?.subtitle) || t('menu.defaultSubtitle');

    const levelsBtn = this._mainMenuEl.querySelector('.tk-menu-levels');
    if (levelsBtn) levelsBtn.textContent = t('menu.levels');
    const charsBtn = this._mainMenuEl.querySelector('.tk-menu-characters');
    if (charsBtn) charsBtn.textContent = t('menu.characters');
    const settingsBtn = this._mainMenuEl.querySelector('.tk-menu-settings');
    if (settingsBtn) settingsBtn.textContent = t('menu.settings');
    const guideBtn = this._mainMenuEl.querySelector('.tk-menu-guide');
    if (guideBtn) guideBtn.textContent = t('menu.guide');
    const updateBtn = this._mainMenuEl.querySelector('.tk-menu-update');
    if (updateBtn) updateBtn.textContent = t('menu.update');
    const creditBtn = this._mainMenuEl.querySelector('.tk-menu-credit');
    if (creditBtn) creditBtn.textContent = t('menu.credit');
    const changelogBtn = this._mainMenuEl.querySelector('.tk-menu-changelog');
    if (changelogBtn) changelogBtn.textContent = t('menu.changelog');
    const verBtn = this._mainMenuEl.querySelector('.tk-menu-version');
    if (verBtn) {
      verBtn.title = t('menu.versionTitle');
      verBtn.textContent = t('menu.versionLabel', { ver: this._menuConfig?.version || 'P2.4.0' });
    }
    const contactLabel = this._mainMenuEl.querySelector('.tk-contact-label');
    if (contactLabel) contactLabel.textContent = t('menu.contactLabel');
    const discordBtn = this._mainMenuEl.querySelector('.tk-contact-discord');
    if (discordBtn && this._menuConfig?.contact?.discord) {
      discordBtn.title = t('menu.discordTitle', { val: this._menuConfig.contact.discord });
    }
    const emailLink = this._mainMenuEl.querySelector('.tk-contact-email');
    if (emailLink && this._menuConfig?.contact?.email) {
      emailLink.title = t('menu.emailTitle', { val: this._menuConfig.contact.email });
    }

    const done = this._getCompletedSet();
    const total = this._levels.length;
    const doneCount = this._levels.filter(l => done.has(l.id)).length;
    const progEl = this._mainMenuEl.querySelector('.tk-menu-progress');
    if (progEl) {
      progEl.textContent =
        doneCount > 0
          ? t('menu.progressDone', { done: doneCount, total })
          : t('menu.progressStart', { total });
    }

    const playBtn = this._mainMenuEl.querySelector('.tk-menu-play');
    if (playBtn) {
      const nextIdx = this._levels.findIndex(l => !done.has(l.id));
      if (doneCount > 0 && nextIdx >= 0) {
        playBtn.textContent = t('menu.continue', { num: this._getLevelNum(nextIdx) });
      } else if (doneCount === total && total > 0) {
        playBtn.textContent = t('menu.replayFrom', { num: this._getLevelNum(0) });
      } else {
        playBtn.textContent = t('menu.play');
      }
    }
  }

  _renderGuideContent() {
    const list = this._guideModalEl?.querySelector('.tk-guide-list');
    if (!list) return;
    list.innerHTML = `
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.goalTitle')}</div>
        <p>${t('guide.goalBody')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.interactTitle')}</div>
        <p>${t('guide.interactBody')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.invTitle')}</div>
        <p>${t('guide.invBodyHtml')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.hintTitle')}</div>
        <p>${t('guide.hintBodyHtml')}</p>
      </div>
      <div class="tk-info-box tk-info-warn">
        <div class="tk-info-title">${t('guide.mobileTitle')}</div>
        <p>${t('guide.mobileBodyHtml')}</p>
      </div>
      <div class="tk-info-box tk-info-warn">
        <div class="tk-info-title">${t('guide.foxTitle')}</div>
        <p>${t('guide.foxBody')}</p>
      </div>
    `;
  }

  _renderUpdateContent() {
    const list = this._updateModalEl?.querySelector('.tk-update-list');
    if (!list) return;
    list.innerHTML = `
      <div class="tk-info-box">
        <div class="tk-info-title">${t('update.webTitle')}</div>
        <p>${t('update.webBodyHtml')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('update.localTitle')}</div>
        <p>${t('update.localBodyHtml')}</p>
      </div>
    `;
  }

  _renderCreditContent() {
    const list = this._creditModalEl?.querySelector('.tk-credit-list');
    if (!list) return;
    const c = this._menuConfig?.contact || {};
    const contact = [c.discord ? `Discord: <code>${this._escapeHtml(c.discord)}</code>` : '', c.email ? `Email: <code>${this._escapeHtml(c.email)}</code>` : '']
      .filter(Boolean).join('<br>');
    list.innerHTML = `
      <div class="tk-info-box">
        <div class="tk-info-title">${t('credit.authorTitle')}</div>
        <p>${t('credit.authorBodyHtml')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('credit.assetsTitle')}</div>
        <p>${t('credit.assetsBodyHtml')}</p>
      </div>
      ${contact ? `<div class="tk-info-box">
        <div class="tk-info-title">${t('credit.contactTitle')}</div>
        <p>${contact}</p>
      </div>` : ''}
      <div class="tk-info-box">
        <div class="tk-info-title">${t('credit.thanksTitle')}</div>
        <p>${t('credit.thanksBody')}</p>
      </div>
    `;
  }

  _renderChangelogContent() {
    const list = this._changelogModalEl?.querySelector('.tk-changelog-list');
    if (!list) return;
    const entries = this._menuConfig?.changelog || [];
    list.innerHTML = entries.map(e => `
      <div class="tk-info-box">
        <div class="tk-info-title">${this._escapeHtml(e.version)}${e.date ? ` — ${this._escapeHtml(e.date)}` : ''}</div>
        <p>${(pick(e.items) || []).map(i => '• ' + this._escapeHtml(i)).join('<br>')}</p>
      </div>
    `).join('') || `<div class="tk-info-box"><p>${t('changelog.empty')}</p></div>`;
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
        this.#renderHintUI();
        this.#renderHintPointers(true);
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

      const castEl = this._mainMenuEl?.querySelector('.tk-menu-cast');
      if (castEl) {
        const castIds = this._menuConfig?.cast || ['teo', 'guard', 'principal', 'author_fox'];
        castEl.innerHTML = '';
        castIds.forEach(id => {
          const bp = this._actors.get(id);
          if (!bp?.svg) return;
          const wrap = document.createElement('div');
          wrap.className = 'tk-menu-cast-item';
          wrap.innerHTML = bp.svg;
          wrap.addEventListener('click', () => {
            this.sfx.blip();
            this.openCharacters();
          });
          castEl.appendChild(wrap);
        });
      }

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
    const grid = this._charactersModalEl?.querySelector('.tk-char-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const entries =
      this._menuConfig?.characters ||
      [...this._actors.keys()].map(actorId => ({
        actorId,
        name: actorId,
        role: t('chars.defaultRole'),
        desc: ''
      }));

    entries.forEach(entry => {
      const bp = this._actors.get(entry.actorId);
      if (!bp) return;

      const card = document.createElement('div');
      card.className = `tk-char-card${entry.mystery ? ' tk-char-mystery' : ''}`;
      const moodKeys =
        !entry.mystery && bp.moods
          ? Object.keys(bp.moods).filter(k => bp.moods[k]?.faceId)
          : [];
      let moodIdx = Math.max(0, moodKeys.indexOf(bp.defaultMood));

      const charRole = pick(entry.role) || t('chars.defaultRole');
      const charName = pick(entry.name);
      const charDesc = pick(entry.desc) || '';

      card.innerHTML = `
        <div class="tk-char-sprite">${bp.svg || ''}</div>
        <span class="tk-char-role">${this._escapeHtml(charRole)}</span>
        <h3 class="tk-char-name">${this._escapeHtml(charName)}</h3>
        <p class="tk-char-desc">${this._escapeHtml(charDesc)}</p>
        ${moodKeys.length > 1 ? `<span class="tk-char-mood-tip">${t('chars.moodTip')}</span>` : ''}
      `;

      if (moodKeys.length > 1) {
        card.addEventListener('click', () => {
          this.sfx.blip();
          moodIdx = (moodIdx + 1) % moodKeys.length;
          moodKeys.forEach(k => {
            const face = card.querySelector(`#${bp.moods[k].faceId}`);
            if (face) face.style.display = 'none';
          });
          const nextKey = moodKeys[moodIdx];
          const nextFace = card.querySelector(`#${bp.moods[nextKey].faceId}`);
          if (nextFace) nextFace.style.display = 'block';
          if (bp.onMoodChange) bp.onMoodChange(card, nextKey, bp.moods[nextKey]);
        });
      }

      grid.appendChild(card);
    });

    this._charactersModalEl?.classList.add('show');
  }

  closeCharacters() {
    this._charactersModalEl?.classList.remove('show');
  }

  openSettings() {
    this._syncAudioUI?.();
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
      this.#stopHintLoop();
      this.#hideHintVisuals();
      this._hintBtnEl?.classList.remove('open');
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
    this.#stopHintLoop();
    this.#hideHintVisuals();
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
        !this._hintRootEl?.isConnected ||
        !this._hintBtnEl?.isConnected ||
        !this._hintPopoverEl?.isConnected ||
        !this._hintPointersEl?.isConnected ||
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
    try {
      return new Set(JSON.parse(localStorage.getItem(this.storageKey) || '[]'));
    } catch {
      return new Set();
    }
  }

  _markCompleted(levelId) {
    const done = this._getCompletedSet();
    done.add(levelId);
    localStorage.setItem(this.storageKey, JSON.stringify([...done]));
  }

  openLevelSelect(page = null) {
    const PER_PAGE = 12;
    const grid = this._rootEl.querySelector('.tk-level-grid');
    const done = this._getCompletedSet();
    grid.innerHTML = '';

    const pages = Math.max(1, Math.ceil(this._levels.length / PER_PAGE));
    if (page === null) {
      page = this._levelSelectModalEl.classList.contains('show')
        ? (this._levelPage ?? 0)
        : Math.floor(Math.max(0, this._currentIndex) / PER_PAGE);
    }
    page = Math.min(Math.max(0, page), pages - 1);
    this._levelPage = page;

    const prev = this._rootEl.querySelector('.tk-level-prev');
    const next = this._rootEl.querySelector('.tk-level-next');
    prev.disabled = page === 0;
    next.disabled = page >= pages - 1;
    prev.onclick = () => { this.sfx.click(); this.openLevelSelect(page - 1); };
    next.onclick = () => { this.sfx.click(); this.openLevelSelect(page + 1); };
    this._rootEl.querySelector('.tk-level-page-info').textContent = `${page + 1} / ${pages}`;

    const start = page * PER_PAGE;
    this._levels.slice(start, start + PER_PAGE).forEach((lvl, i) => {
      const idx = start + i;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tk-level-tile';
      if (lvl.category) btn.dataset.category = lvl.category;
      if (idx === this._currentIndex) btn.classList.add('current');
      if (done.has(lvl.id)) btn.classList.add('completed');

      btn.innerHTML = `
        <span class="tk-tile-num">${this._getLevelNum(idx)}</span>
        <span class="tk-tile-title">${this._escapeHtml(pick(lvl.title))}</span>
        <span class="tk-tile-badge">${done.has(lvl.id) ? t('levels.tileDone') : t('levels.tilePlay')}</span>
      `;
      btn.addEventListener('click', () => {
        this.sfx.click();
        this.closeLevelSelect();
        this.loadLevel(idx);
      });
      grid.appendChild(btn);
    });

    this._levelSelectModalEl.classList.add('show');
  }

  closeLevelSelect() {
    this._levelSelectModalEl?.classList.remove('show');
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
    this._hideResult();
    this.#stopHintLoop();
    this.#hintOpen = false;
    this.#hintPointersActive = false;
    this.#activeLevelHints = null;
    this._activeCtx = null;
    this._levelTamperHandler = null;
    this._tamperGuard?.setEnabled(true);
    this.#lastPointerSig = '';
    if (this._hintRootEl) this._hintRootEl.style.display = 'none';
    if (this._hintPopoverEl) this._hintPopoverEl.classList.remove('show');
    if (this._hintPointersEl) this._hintPointersEl.innerHTML = '';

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
        this.#hideHintVisuals();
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
        this.#hideHintVisuals();
        this.inventory.clearSelection();
        this._showResult(true, title, desc);
      },
      lose: (title, desc) => {
        this._finished = true;
        this.#hideHintVisuals();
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
    this.#initLevelHints(levelDef);
  }

  #triggerHintCheat(targetDesc, attr = 'DevTools') {
    if (this._finished || !this._antiTamperConfig?.enabled) return;
    this._handleTamperCaught({ kind: 'hint_cheat', targetDesc, attr });
  }

  #installHintCheatTraps() {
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
      Object.defineProperty(this, prop, {
        configurable: false,
        enumerable: false,
        get: () => undefined,
        set: () => {
          this.#triggerHintCheat(t('tamper.cheat.prop', { prop }), 'DevTools Console');
        }
      });
    });
  }

  _escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/\n/g, '<br>');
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

  #initLevelHints(levelDef) {
    const hints = Array.isArray(levelDef.hints) ? levelDef.hints : null;
    this.#activeLevelHints = hints && hints.length > 0 ? hints : null;
    this.#hintOpen = false;
    this.#hintPointersActive = false;
    this.#lastPointerSig = '';

    if (!this._hintRootEl) return;
    if (!this.#activeLevelHints) {
      this._hintRootEl.style.display = 'none';
      return;
    }

    this._hintRootEl.style.display = 'block';
    this.#renderHintUI();
    this.#startHintLoop();
  }

  #startHintLoop() {
    this.#stopHintLoop();
    let prevCooldown = -1;
    this.#hintTimer = setInterval(() => {
      if (this._inMenu || this._finished || !this.#activeLevelHints) return;
      const levelDef = this._levels[this._currentIndex];
      if (!levelDef) return;
      const state = this.#getHintState(levelDef.id);
      const sec = this.#getHintCooldownSec(state);
      if (sec !== prevCooldown) {
        prevCooldown = sec;
        this.#renderHintUI();
      }
      if (this.#hintPointersActive) {
        this.#renderHintPointers();
      }
    }, 250);
  }

  #stopHintLoop() {
    if (this.#hintTimer) {
      clearInterval(this.#hintTimer);
      this.#hintTimer = null;
    }
  }

  #hideHintVisuals() {
    this.#hintOpen = false;
    this.#hintPointersActive = false;
    this.#lastPointerSig = '';
    this._runTrusted(() => {
      this._hintPopoverEl?.classList.remove('show');
      if (this._hintPointersEl) this._hintPointersEl.innerHTML = '';
    });
  }

  #handleHintButtonClick() {
    if (this._finished || !this.#activeLevelHints) return;
    const levelDef = this._levels[this._currentIndex];
    if (!levelDef) return;

    this.sfx.click();
    const state = this.#getHintState(levelDef.id);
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
    this.#renderHintUI();
    this.#renderHintPointers(true);
  }

  #unlockNextHint() {
    if (this._finished || !this.#activeLevelHints) return;
    const levelDef = this._levels[this._currentIndex];
    if (!levelDef) return;

    const state = this.#getHintState(levelDef.id);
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

    this.sfx.blip();
    this.#renderHintUI();
    this.#renderHintPointers(true);
  }

  #renderHintUI() {
    if (!this._hintRootEl || !this.#activeLevelHints) return;
    const levelDef = this._levels[this._currentIndex];
    if (!levelDef) return;

    const hints = this.#activeLevelHints;
    const total = hints.length;
    const state = this.#getHintState(levelDef.id);
    const cooldownSec = this.#getHintCooldownSec(state);
    const allUnlocked = state.unlockedCount >= total;
    const nextReady = !allUnlocked && cooldownSec === 0;

    this._runTrusted(() => {
      this._hintBtnEl.classList.toggle('ready', nextReady);
      this._hintBtnEl.classList.toggle('on-cooldown', !allUnlocked && cooldownSec > 0);
      this._hintBtnEl.classList.toggle('all-unlocked', allUnlocked);
      this._hintBtnEl.classList.toggle('open', this.#hintOpen);

      if (allUnlocked) {
        if (this._hintTextEl) this._hintTextEl.textContent = t('hint.labelPointer');
        this._hintBadgeEl.textContent = '🎯';
        this._hintBtnEl.title = t('hint.btnAllUnlockedTitle');
      } else if (cooldownSec > 0) {
        if (this._hintTextEl) this._hintTextEl.textContent = t('hint.label');
        this._hintBadgeEl.textContent = `${cooldownSec}s`;
        this._hintBtnEl.title = t('hint.btnCooldownTitle', { sec: cooldownSec, next: state.unlockedCount + 1 });
      } else {
        if (this._hintTextEl) this._hintTextEl.textContent = t('hint.label');
        this._hintBadgeEl.textContent = `${state.unlockedCount + 1}/${total}`;
        this._hintBtnEl.title = t('hint.btnReadyTitle', { next: state.unlockedCount + 1, total });
      }

      this._hintPopoverEl.classList.toggle('show', this.#hintOpen);
      if (!this.#hintOpen) return;

      const titleEl = this._hintPopoverEl.querySelector('.tk-hint-popover-title');
      if (titleEl) {
        titleEl.textContent = this.#hintInstant
          ? t('hint.popoverTitleInstant', { unlocked: state.unlockedCount, total })
          : t('hint.popoverTitle', { unlocked: state.unlockedCount, total });
      }

      const listEl = this._hintPopoverEl.querySelector('.tk-hint-list');
      const footerEl = this._hintPopoverEl.querySelector('.tk-hint-footer');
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
            <div class="tk-hint-item-text">${this._escapeHtml(rawText)}</div>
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
          this.sfx.click();
          this.#hintPointersActive = !this.#hintPointersActive;
          this.#lastPointerSig = '';
          this.#renderHintUI();
          this.#renderHintPointers(true);
        });
        footerEl.appendChild(ptrBtn);
      }
    });
  }

  #resolveHintTargetEl(target) {
    if (!target || !this._stageEl) return null;
    if (typeof target.el === 'function') return target.el(this._activeCtx);
    if (target.el instanceof Element) return target.el;
    if (typeof target.el === 'string') return this._stageEl.querySelector(target.el);
    if (typeof target.selector === 'string') return this._stageEl.querySelector(target.selector);
    return null;
  }

  #renderHintPointers(forceRebuild = false) {
    if (!this._hintPointersEl || !this._stageEl) return;

    if (!this.#hintPointersActive || this._finished || this._inMenu || !this.#activeLevelHints || !this._activeCtx) {
      if (this._hintPointersEl.children.length > 0) {
        this._runTrusted(() => {
          this._hintPointersEl.innerHTML = '';
        });
      }
      this.#lastPointerSig = '';
      return;
    }

    const finalHint = this.#activeLevelHints[this.#activeLevelHints.length - 1];
    const rawTargets =
      typeof finalHint?.getTargets === 'function'
        ? finalHint.getTargets(this._activeCtx)
        : finalHint?.targets || [];

    const stageRect = this._stageEl.getBoundingClientRect();
    const resolved = [];

    for (const item of rawTargets) {
      const domEl = this.#resolveHintTargetEl(item);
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
    this._runTrusted(() => {
      if (forceRebuild || sig !== this.#lastPointerSig || this._hintPointersEl.children.length !== resolved.length) {
        this.#lastPointerSig = sig;
        this._hintPointersEl.innerHTML = '';
        resolved.forEach(r => {
          const box = document.createElement('div');
          box.className = 'tk-hint-target-ring';
          box.innerHTML = `<span class="tk-hint-target-label ${r.placeBelow ? 'below' : 'above'} ${r.alignClass}">${this._escapeHtml(r.label)}</span>`;
          this._hintPointersEl.appendChild(box);
        });
      }

      Array.from(this._hintPointersEl.children).forEach((box, idx) => {
        const r = resolved[idx];
        if (!r) return;
        box.style.left = `${r.left}px`;
        box.style.top = `${r.top}px`;
        box.style.width = `${r.width}px`;
        box.style.height = `${r.height}px`;
      });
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
