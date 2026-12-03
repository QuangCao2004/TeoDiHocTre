import { EventBus } from './EventBus.js';
import { SoundSynth } from './SoundSynth.js';
import { Timeline } from './Timeline.js';
import { Inventory } from './Inventory.js';
import { Actor } from './Actor.js';
import { Scene } from './Scene.js';
import { TamperGuard } from './TamperGuard.js';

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
    this._activeTimeline = null;
    this._activeScene = null;
    this._spawnedActors = new Map();
    this._overlays = [];
    this._cleanupFns = [];
    this._finished = false;
    this._pendingContinueCleanup = null;

    this._tamperGuard = null;
    this._tamperOverlayEl = null;
    this._tamperWatchObserver = null;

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
          <button type="button" class="tk-btn tk-btn-util tk-nav-toggle" title="Thu gọn" aria-expanded="true">▲</button>
          <div class="tk-nav-items">
            ${this._menuConfig?.enabled ? '<button type="button" class="tk-btn tk-btn-menu" title="Về Menu chính">🏠 Menu</button>' : ''}
            <button type="button" class="tk-btn tk-btn-levels" title="Chọn màn chơi">🗺️ Chọn màn</button>
            <button type="button" class="tk-btn tk-btn-restart" title="Chơi lại màn này">🔄 Chơi lại</button>
          </div>
        </div>

        <div class="tk-banner">
          <div class="tk-banner-mission">
            <span class="tk-level-title"></span>
            <span class="tk-level-hint"></span>
          </div>
          <div class="tk-banner-utils">
            <button type="button" class="tk-btn tk-btn-util tk-btn-mute" title="Bật/Tắt âm thanh">${this.sfx.muted ? '🔇' : '🔊'}</button>
            <button type="button" class="tk-btn tk-btn-util tk-btn-debug" title="Bật/Tắt Debug">🐞</button>
          </div>
        </div>

        <div class="tk-hud-badge" style="display:none;"></div>
        <div class="tk-hint-root" style="display:none;">
          <button type="button" class="tk-hint-btn" title="Gợi ý (Hint)" aria-label="Gợi ý">
            <span class="tk-hint-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.65c.78.64 1.3 1.48 1.52 2.35h4.56c.22-.87.74-1.71 1.52-2.35A6 6 0 0 0 12 3Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span class="tk-hint-text">Gợi ý</span>
            <span class="tk-hint-badge"></span>
          </button>
          <div class="tk-hint-popover" role="dialog" aria-label="Gợi ý màn chơi">
            <div class="tk-hint-popover-header">
              <span class="tk-hint-popover-title">💡 Gợi ý</span>
              <button type="button" class="tk-hint-close" aria-label="Đóng gợi ý">✖</button>
            </div>
            <div class="tk-hint-list"></div>
            <div class="tk-hint-footer"></div>
          </div>
        </div>
        <div class="tk-hint-pointers"></div>
        <div class="tk-continue-prompt">👆 Bấm vào màn hình để tiếp tục...</div>

        <div class="tk-main-menu">
          <div class="tk-menu-card">
            <div class="tk-menu-kicker">${this._menuConfig?.kicker || '🤡 TROLL PUZZLE GAME'}</div>
            <h1 class="tk-menu-title">${this._menuConfig?.title || this.title}</h1>
            <p class="tk-menu-subtitle">${this._menuConfig?.subtitle || 'Vượt qua Thầy Hiệu Trưởng để vào lớp đúng giờ!'}</p>
            <div class="tk-menu-cast"></div>
            <div class="tk-menu-progress"></div>
            <div class="tk-menu-actions">
              <button type="button" class="tk-btn tk-btn-primary tk-menu-btn-main tk-menu-play">▶ Chơi ngay</button>
              <button type="button" class="tk-btn tk-menu-levels" style="justify-content:center;">🗺️ Chọn màn</button>
              <div class="tk-menu-sub-actions">
                <button type="button" class="tk-btn tk-menu-characters">👥 Nhân vật</button>
                <button type="button" class="tk-btn tk-menu-settings">⚙️ Cài đặt</button>
                <button type="button" class="tk-btn tk-menu-guide">📖 Hướng dẫn</button>
                <button type="button" class="tk-btn tk-menu-update">🔄 Bản cũ?</button>
              </div>
            </div>
          </div>
          <button type="button" class="tk-menu-version" title="Xem hướng dẫn cập nhật phiên bản mới">🏷️ Version ${this._escapeHtml(this._menuConfig?.version || 'P2.2.0')}</button>
        </div>

        <div class="tk-modal tk-result-modal">
          <div class="tk-modal-card">
            <h2 class="tk-modal-title"></h2>
            <p class="tk-modal-desc"></p>
            <div class="tk-modal-actions">
              <button type="button" class="tk-btn tk-modal-levels">🗺️ Chọn màn</button>
              <button type="button" class="tk-btn tk-btn-primary tk-modal-retry">🔄 Thử lại</button>
              <button type="button" class="tk-btn tk-btn-success tk-modal-next" style="display:none;">➡️ Màn tiếp</button>
            </div>
          </div>
        </div>

        <div class="tk-modal tk-level-select-modal">
          <div class="tk-modal-card tk-level-select-card">
            <div class="tk-level-select-header">
              <h2>🗺️ ${this.title}</h2>
              <button type="button" class="tk-btn tk-close-levels">✖ Đóng</button>
            </div>
            <div class="tk-level-grid"></div>
          </div>
        </div>

        <div class="tk-modal tk-characters-modal">
          <div class="tk-modal-card tk-characters-card">
            <div class="tk-level-select-header">
              <h2>👥 Danh sách Nhân vật</h2>
              <button type="button" class="tk-btn tk-close-characters">✖ Đóng</button>
            </div>
            <div class="tk-char-grid"></div>
          </div>
        </div>

        <div class="tk-modal tk-settings-modal">
          <div class="tk-modal-card tk-settings-card">
            <div class="tk-level-select-header">
              <h2>⚙️ Cài đặt</h2>
              <button type="button" class="tk-btn tk-close-settings">✖ Đóng</button>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label">🔊 Âm thanh (SFX)</div>
                <div class="tk-setting-sub">Hiệu ứng tiếng bấm, thắng, thua</div>
              </div>
              <button type="button" class="tk-btn tk-setting-mute-toggle"></button>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label">🎚️ Âm lượng</div>
                <div class="tk-setting-sub">Chỉnh độ to hiệu ứng</div>
              </div>
              <div class="tk-volume-wrap">
                <input type="range" class="tk-volume-slider" min="0" max="100" step="5" />
                <span class="tk-volume-val">100%</span>
              </div>
            </div>
            <div style="display:flex; justify-content:center; margin-top:10px;">
              <button type="button" class="tk-btn tk-btn-primary tk-setting-test-sfx">🎵 Nghe thử âm thanh</button>
            </div>
            <p class="tk-setting-note">Tạm thời mới có chỉnh âm thanh thôi, mấy tính năng khác đang trên đường tới lớp 🤡</p>
          </div>
        </div>

        <div class="tk-modal tk-guide-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2>📖 Hướng dẫn chơi</h2>
              <button type="button" class="tk-btn tk-close-guide">✖ Đóng</button>
            </div>
            <div class="tk-info-list">
              <div class="tk-info-box">
                <div class="tk-info-title">🎯 Mục tiêu</div>
                <p>Giúp Tèo lách qua cổng trường và qua mặt Thầy Hiệu Trưởng để vào lớp. Đừng ngại thử những cách vô lý nhất — đây là game troll! 🤡</p>
              </div>
              <div class="tk-info-box">
                <div class="tk-info-title">👆 Tương tác với màn chơi</div>
                <p>Bấm vào đồ vật, biển báo, bụi cây, thùng rác, đồng hồ hoặc nhân vật trên sân. Một số màn có thêm nút chuyển cảnh hoặc thanh công cụ ở phía trên.</p>
              </div>
              <div class="tk-info-box">
                <div class="tk-info-title">🎒 Dùng &amp; Ghép đồ trong túi</div>
                <p><b>• Dùng đồ (2 bước):</b> Bấm chọn món trong túi → rồi bấm lên nhân vật hoặc đồ vật ngoài sân. Bấm nền trống, chuột phải hoặc <code>ESC</code> để bỏ chọn.<br><b>• Ghép đồ:</b> Khi đang cầm 1 món mà món khác phát sáng <b>viền xanh</b>, bấm vào món đó để ghép thành đồ mới!</p>
              </div>
              <div class="tk-info-box">
                <div class="tk-info-title">💡 Khi bị bí đường</div>
                <p>Bấm nút <b>💡 Gợi ý</b> ở góc trên bên phải để mở lần lượt 3 gợi ý (chờ 10 giây mỗi lượt; gợi ý cuối sẽ chỉ thẳng chỗ bấm trên màn hình 🎯).</p>
              </div>
              <div class="tk-info-box tk-info-warn">
                <div class="tk-info-title">📱 Chơi trên Điện thoại?</div>
                <p>Đừng nghĩ tới chuyện chơi trên điện thoại (nhất là màn hình dọc) nha 🤡 Game được thiết kế riêng cho <b>PC / Laptop (màn hình ngang)</b> — mở điện thoại là bay mất cổng trường hoặc bấm không tới đó!</p>
              </div>
              <div class="tk-info-box tk-info-warn">
                <div class="tk-info-title">🦊 Cảnh báo nhẹ</div>
                <p>Đừng mở DevTools xóa cổng hay sửa HTML/CSS ăn gian nha... có người canh đó 🤡</p>
              </div>
            </div>
          </div>
        </div>

        <div class="tk-modal tk-update-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2>🔄 Cập nhật bản mới (${this._escapeHtml(this._menuConfig?.version || 'P2.2.0')})</h2>
              <button type="button" class="tk-btn tk-close-update">✖ Đóng</button>
            </div>
            <div class="tk-info-list">
              <div class="tk-info-box">
                <div class="tk-info-title">🌐 Nếu bạn chơi trên Web (bị kẹt cache bản cũ)</div>
                <p>Hãy <b>Hard Reload</b> để trình duyệt tải lại code mới nhất:<br>• <b>Windows / Linux:</b> Nhấn <code>Ctrl + Shift + R</code> hoặc <code>Ctrl + F5</code><br>• <b>macOS:</b> Nhấn <code>Cmd + Shift + R</code><br>• <b>Điện thoại:</b> Khỏi thử luôn cho khỏe, chuyển qua máy tính chơi cho mượt nha 🤡</p>
              </div>
              <div class="tk-info-box">
                <div class="tk-info-title">💻 Nếu bạn chơi bản Download / Local</div>
                <p>• <b>Biết dùng Git:</b> Mở terminal trong thư mục game và chạy <code>git pull</code> để lấy bản mới nhất về.<br>• <b>Không rành Git:</b> Xóa hẳn thư mục / file game cũ đi rồi tải lại bộ file mới về chơi lại cho sạch sẽ 🤡</p>
              </div>
            </div>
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

    this.inventory.mount(this._stageEl);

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
        navToggleBtn.title = collapsed ? 'Mở Menu / Chọn màn / Chơi lại' : 'Thu gọn';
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
        toggleBtn.textContent = this.sfx.muted ? '🔇 Đang tắt' : '🔊 Đang bật';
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
        this.#triggerHintCheat('nút Hint (.click())', 'DevTools Console');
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
    window.addEventListener('resize', () => {
      if (this.#hintPointersActive && !this._finished) {
        this.#renderHintPointers(true);
      }
    });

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

    if (this._antiTamperConfig?.enabled && !this._tamperGuard) {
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

  openMainMenu() {
    this._runTrusted(() => {
      this._inMenu = true;
      this._finished = false;
      this._cleanupActiveLevel();
      this.closeLevelSelect();
      this.closeCharacters();
      this.closeSettings();
      this.closeGuide();
      this.closeUpdateInfo();
      document.title = this.title;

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

      const done = this._getCompletedSet();
      const total = this._levels.length;
      const doneCount = this._levels.filter(l => done.has(l.id)).length;
      const progEl = this._mainMenuEl?.querySelector('.tk-menu-progress');
      if (progEl) {
        progEl.textContent =
          doneCount > 0
            ? `🏆 Tiến độ: Đã qua ${doneCount}/${total} màn`
            : `🎒 Sẵn sàng phá đảo ${total} màn chơi troll cực mạnh!`;
      }

      const playBtn = this._mainMenuEl?.querySelector('.tk-menu-play');
      if (playBtn) {
        const nextIdx = this._levels.findIndex(l => !done.has(l.id));
        if (doneCount > 0 && nextIdx >= 0) {
          playBtn.textContent = `▶ Tiếp tục (Màn ${this._getLevelNum(nextIdx)})`;
        } else if (doneCount === total && total > 0) {
          playBtn.textContent = `▶ Chơi lại từ Màn ${this._getLevelNum(0)}`;
        } else {
          playBtn.textContent = '▶ Chơi ngay';
        }
      }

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
        role: 'Nhân vật',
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

      card.innerHTML = `
        <div class="tk-char-sprite">${bp.svg || ''}</div>
        <span class="tk-char-role">${entry.role || 'Nhân vật'}</span>
        <h3 class="tk-char-name">${entry.name}</h3>
        <p class="tk-char-desc">${entry.desc || ''}</p>
        ${moodKeys.length > 1 ? '<span class="tk-char-mood-tip">👆 Bấm để đổi biểu cảm</span>' : ''}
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

  _clearTamperOverlay() {
    this._tamperWatchObserver?.disconnect();
    this._tamperWatchObserver = null;
    if (this._tamperOverlayEl) {
      this._tamperOverlayEl.remove();
      this._tamperOverlayEl = null;
    }
  }

  _handleTamperCaught({ kind, targetDesc, attr }, retryRage = false) {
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
    const authorName = this._antiTamperConfig?.authorName || 'Tác Giả';

    let speech = 'Á à! Bắt quả tang mở DevTools rồi nha bạn ơi 🦊🤡';
    let desc = `Bạn vừa lén can thiệp vào ${targetDesc} bằng DevTools! Đừng hòng qua mặt ${authorName} nha 🤡`;
    let moodKey = retryRage ? 'rage' : 'caught';

    if (retryRage) {
      speech = 'Xoá luôn cả bảng bắt quả tang của tui hả?! Khỏi trốn nha bạn ơi!! 🦊🔥';
      desc = 'Bạn vừa cố xoá hoặc giấu luôn bảng cảnh cáo của Tác Giả trong DevTools. Màn này vẫn thua nha 🤡';
    } else if (kind === 'nuke') {
      moodKey = 'rage';
      speech = `TRỜI ĐẤT ƠI!! Xoá luôn cả ${targetDesc} của trang web luôn hả bạn?! Gắt quá rồi đó!! 🦊🔥`;
      desc = `Bạn vừa chơi hệ huỷ diệt xoá thẳng ${targetDesc} trong DevTools! Tưởng xoá trắng trang là thoát được ${authorName} hả?! Thua màn này & reset ngay!! 🤡`;
    } else if (kind === 'delete') {
      speech = `Á à! Mở DevTools xoá ${targetDesc} hả bạn?! Tưởng tui không biết chắc 🦊🚨`;
      desc = `Bạn vừa mở DevTools xoá "${targetDesc}" khỏi game. Bị ${authorName} troll ngược lại rồi — thua màn này và reset lại thôi! 🤡`;
    } else if (kind === 'hide') {
      speech = `Ê ê! Giấu ${targetDesc} bằng CSS trong DevTools là ăn gậy nha bạn ơi 🦊🤡`;
      desc = `Bạn vừa cố ẩn "${targetDesc}" qua DevTools (${attr || 'CSS'}). Tưởng giấu là qua được cổng hả? Thua màn này nha! 🤡`;
    } else if (kind === 'style_inject') {
      speech = 'Chèn CSS lậu qua DevTools hả?! Bắt tại trận rồi nha 🦊🚨';
      desc = `Phát hiện chèn stylesheet trái phép (${targetDesc}) từ DevTools. Chơi đẹp đi bạn ơi — reset màn này nhé! 🤡`;
    } else if (kind === 'hint_cheat') {
      moodKey = 'rage';
      speech = `Á à!! Định hack bỏ qua ${HINT_COOLDOWN_SEC}s chờ Hint bằng DevTools hả bạn?! 🦊🔥`;
      desc = `Bắt quả tang lén can thiệp ${targetDesc} (${attr || 'DevTools'}) để mở Hint lậu! Đợi ${HINT_COOLDOWN_SEC} giây đàng hoàng đi bạn ơi 🤡`;
    } else {
      speech = `Ê! Lén chỉnh sửa ${targetDesc} trong DevTools làm gì đó?! 🦊🔍`;
      desc = `Phát hiện chỉnh sửa trái phép "${targetDesc}" (${attr || 'DOM'}) qua DevTools. Bị ${authorName} bắt quả tang — thua màn này rồi! 🤡`;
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
        <h2 class="tk-tamper-title" ${headNuked ? 'style="margin:6px 0 8px;font-size:20px;font-weight:900;color:#0f172a;"' : ''}>Bị ${authorName} Troll Ngược Rồi! 🦊🤡</h2>
        <p class="tk-tamper-desc" ${headNuked ? 'style="margin:0 0 18px;font-size:14px;color:#334155;font-weight:600;"' : ''}>${desc}</p>
        <div class="tk-modal-actions">
          <button type="button" class="tk-btn tk-btn-primary tk-tamper-reset" ${headNuked
        ? 'style="padding:9px 18px;border-radius:8px;border:2.5px solid #0f172a;background:#fde047;color:#0f172a;font-weight:900;font-size:15px;cursor:pointer;"'
        : ''
      }>${wasInMenu ? '🔄 Khôi phục Menu' : '🔄 Reset màn này'}</button>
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
      if (window.Date !== NATIVE_DATE || Date.now !== NATIVE_DATE_NOW) {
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
          window.location.reload();
          return;
        }
        if (window.Date !== NATIVE_DATE || Date.now !== NATIVE_DATE_NOW) {
          window.location.reload();
          return;
        }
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
        this._handleTamperCaught({ kind: 'delete', targetDesc: 'bảng cảnh cáo', attr: 'overlay' }, true);
      }
    });
    this._tamperWatchObserver.observe(document.body, { childList: true });
    this._tamperWatchObserver.observe(overlay, { attributes: true, attributeFilter: ['style', 'class', 'hidden'] });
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

  openLevelSelect() {
    const grid = this._rootEl.querySelector('.tk-level-grid');
    const done = this._getCompletedSet();
    grid.innerHTML = '';

    this._levels.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tk-level-tile';
      if (idx === this._currentIndex) btn.classList.add('current');
      if (done.has(lvl.id)) btn.classList.add('completed');

      btn.innerHTML = `
        <span class="tk-tile-num">${this._getLevelNum(idx)}</span>
        <span class="tk-tile-title">${lvl.title}</span>
        <span class="tk-tile-badge">${done.has(lvl.id) ? '✅ Đã qua' : '▶ Chơi'}</span>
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

    this._rootEl.querySelector('.tk-modal-title').textContent = title;
    this._rootEl.querySelector('.tk-modal-desc').textContent = desc;
    this._rootEl.querySelector('.tk-modal-retry').textContent = isWin ? '🔄 Chơi lại' : '🔄 Thử lại ngay';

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

  loadLevel(indexOrId) {
    const idx =
      typeof indexOrId === 'number'
        ? indexOrId
        : this._levels.findIndex(l => l.id === indexOrId);

    if (idx < 0 || idx >= this._levels.length) return;

    this._clearTamperOverlay();
    this._tamperGuard?.reset();
    this._inMenu = false;
    this._mainMenuEl?.classList.remove('show');

    this._runTrusted(() => {
      this._loadLevelInternal(idx);
    });
  }

  _loadLevelInternal(idx) {
    this._cleanupActiveLevel();
    this._currentIndex = idx;
    this._finished = false;

    const levelDef = this._levels[idx];
    const timeline = new Timeline();
    this._activeTimeline = timeline;

    this._rootEl.querySelector('.tk-level-title').textContent = levelDef.title;
    const hintEl = this._rootEl.querySelector('.tk-level-hint');
    hintEl.textContent = levelDef.hint || '';
    hintEl.title = levelDef.hint || '';
    document.title = `${levelDef.title} — ${this.title}`;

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
      setBadge: (text, { variant = 'danger', title = '', date = '' } = {}) => {
        this._runTrusted(() => {
          if (date) {
            this._badgeEl.innerHTML = `<span class="tk-badge-time">${this._escapeHtml(text)}</span><span class="tk-badge-date">📅 ${this._escapeHtml(date)}</span>`;
            this._badgeEl.className = `tk-hud-badge tk-badge-${variant} has-date`;
          } else {
            this._badgeEl.textContent = text;
            this._badgeEl.className = `tk-hud-badge tk-badge-${variant}`;
          }
          this._badgeEl.title = title;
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
      wait: ms => timeline.wait(ms),
      run: asyncFn => timeline.run(asyncFn),
      finish: () => {
        this._finished = true;
        this.#hideHintVisuals();
        this.inventory.clearSelection();
      },
      isFinished: () => this._finished,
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
          this.#triggerHintCheat(`thuộc tính ${prop}`, 'DevTools Console');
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
      this.#triggerHintCheat('đồng hồ hệ thống (Date.now)', 'DevTools Console');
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
      this.#triggerHintCheat(`bộ đếm ${HINT_COOLDOWN_SEC}s của Hint`, 'DevTools Elements/Console');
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
        if (this._hintTextEl) this._hintTextEl.textContent = 'Chỉ chỗ';
        this._hintBadgeEl.textContent = '🎯';
        this._hintBtnEl.title = 'Gợi ý cuối đã mở (Chỉ chỗ)';
      } else if (cooldownSec > 0) {
        if (this._hintTextEl) this._hintTextEl.textContent = 'Gợi ý';
        this._hintBadgeEl.textContent = `${cooldownSec}s`;
        this._hintBtnEl.title = `Đợi ${cooldownSec}s để mở Hint ${state.unlockedCount + 1}`;
      } else {
        if (this._hintTextEl) this._hintTextEl.textContent = 'Gợi ý';
        this._hintBadgeEl.textContent = `${state.unlockedCount + 1}/${total}`;
        this._hintBtnEl.title = `Mở Hint ${state.unlockedCount + 1}/${total}`;
      }

      this._hintPopoverEl.classList.toggle('show', this.#hintOpen);
      if (!this.#hintOpen) return;

      const titleEl = this._hintPopoverEl.querySelector('.tk-hint-popover-title');
      if (titleEl) {
        titleEl.textContent = this.#hintInstant
          ? `💡 Gợi ý (${state.unlockedCount}/${total}) ⚡`
          : `💡 Gợi ý (${state.unlockedCount}/${total})`;
      }

      const listEl = this._hintPopoverEl.querySelector('.tk-hint-list');
      const footerEl = this._hintPopoverEl.querySelector('.tk-hint-footer');
      if (!listEl || !footerEl) return;

      const itemsHtml = [];
      for (let i = 0; i < state.unlockedCount; i++) {
        const entry = hints[i];
        const rawText = typeof entry === 'string' ? entry : entry.text;
        const isFinal = i === total - 1;
        itemsHtml.push(`
          <div class="tk-hint-item unlocked${isFinal ? ' final' : ''}">
            <div class="tk-hint-item-tag">${isFinal ? '🎯 Hint cuối — Chỉ chỗ luôn!' : `💡 Hint ${i + 1}`}</div>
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
              <div class="tk-hint-item-tag">⏳ Hint ${nextNum}${isNextFinal ? ' (Chỉ chỗ luôn)' : ''}</div>
              <div class="tk-hint-item-text">Đợi <b>${cooldownSec}s</b> nữa mới mở được Hint tiếp theo...</div>
              <div class="tk-hint-progress"><span style="width:${pct}%"></span></div>
            </div>
          `);
        } else {
          itemsHtml.push(`
            <div class="tk-hint-item locked ready">
              <div class="tk-hint-item-tag">✨ Hint ${nextNum}${isNextFinal ? ' (Chỉ chỗ luôn!)' : ''} đã sẵn sàng</div>
              <div class="tk-hint-item-text">Nếu vẫn bí thì bấm nút bên dưới để xem ngay!</div>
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
          nextBtn.textContent = `⏳ Chờ ${cooldownSec}s để mở Hint ${state.unlockedCount + 1}`;
          nextBtn.addEventListener('click', e => {
            e.stopPropagation();
            this.#triggerHintCheat('nút mở Hint đang khóa', 'DevTools Elements/Console');
          });
        } else {
          nextBtn.classList.add('tk-btn-primary');
          const isNextFinal = state.unlockedCount + 1 === total;
          nextBtn.textContent = isNextFinal
            ? '🎯 Mở Hint cuối (Chỉ chỗ luôn!)'
            : `💡 Mở Hint ${state.unlockedCount + 1}`;
          nextBtn.addEventListener('click', e => {
            e.stopPropagation();
            if (!e.isTrusted) {
              this.#triggerHintCheat('nút mở Hint (.click())', 'DevTools Console');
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
          ? '🎯 Đang chỉ chỗ (Bấm để ẩn)'
          : '🎯 Chỉ chỗ trên màn hình';
        ptrBtn.addEventListener('click', e => {
          e.stopPropagation();
          if (!e.isTrusted) {
            this.#triggerHintCheat('nút chỉ chỗ (.click())', 'DevTools Console');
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
        label: item.label || '👆 Bấm vào đây!'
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
