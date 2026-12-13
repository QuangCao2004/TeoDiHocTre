import { i18n, t, pick } from './i18n.js';
import { escapeHtml } from './ShellTemplate.js';
import { storage } from './Storage.js';
import {
  buildSavePayload,
  downloadSaveFile,
  parseAndValidateSave
} from './SaveTransfer.js';

const LEVELS_PER_PAGE = 12;

/**
 * Controls Main Menu, Settings, Level Select pagination, and modal wiring.
 */
export class MenuController {
  constructor(engine) {
    this._engine = engine;
    this._levelPage = 0;
  }

  mount(rootEl) {
    const engine = this._engine;

    const syncAudioUI = () => {
      const muteBtn = rootEl.querySelector('.tk-btn-mute');
      if (muteBtn) muteBtn.textContent = engine.sfx.muted ? '🔇' : '🔊';
      const toggleBtn = rootEl.querySelector('.tk-setting-mute-toggle');
      if (toggleBtn) {
        toggleBtn.textContent = engine.sfx.muted ? t('settings.sfxMuted') : t('settings.sfxActive');
        toggleBtn.classList.toggle('tk-btn-success', !engine.sfx.muted);
      }
      const slider = rootEl.querySelector('.tk-volume-slider');
      const valEl = rootEl.querySelector('.tk-volume-val');
      const pct = Math.round(engine.sfx.volume * 100);
      if (slider) slider.value = String(pct);
      if (valEl) valEl.textContent = `${pct}%`;
    };
    engine._syncAudioUI = syncAudioUI;
    syncAudioUI();

    rootEl.querySelector('.tk-btn-mute')?.addEventListener('click', () => {
      engine.sfx.toggleMute();
      syncAudioUI();
      if (!engine.sfx.muted) engine.sfx.click();
    });

    rootEl.querySelector('.tk-btn-menu')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openMainMenu();
    });

    rootEl.querySelector('.tk-menu-play')?.addEventListener('click', () => {
      engine.sfx.click();
      const done = engine._getCompletedSet();
      const nextIdx = engine._levels.findIndex(l => !done.has(l.id));
      const targetIdx = nextIdx >= 0 ? nextIdx : 0;
      engine.closeMainMenu();
      engine.loadLevel(targetIdx);
    });

    rootEl.querySelector('.tk-menu-levels')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openLevelSelect();
    });
    rootEl.querySelector('.tk-menu-characters')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openCharacters();
    });
    rootEl.querySelector('.tk-menu-settings')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openSettings();
    });
    rootEl.querySelector('.tk-menu-guide')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openGuide();
    });

    const openUpdateHandler = () => {
      engine.sfx.click();
      engine.openUpdateInfo();
    };
    rootEl.querySelector('.tk-menu-update')?.addEventListener('click', openUpdateHandler);
    rootEl.querySelector('.tk-menu-version')?.addEventListener('click', openUpdateHandler);

    rootEl.querySelector('.tk-menu-credit')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openCredit();
    });
    rootEl.querySelector('.tk-menu-changelog')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openChangelog();
    });
    rootEl.querySelector('.tk-menu-achievements')?.addEventListener('click', () => {
      engine.sfx.click();
      engine.openAchievements();
    });

    const bindModalClose = (closeSel, modalEl, closeFn) => {
      rootEl.querySelector(closeSel)?.addEventListener('click', () => {
        engine.sfx.click();
        closeFn();
      });
      modalEl?.addEventListener('click', e => {
        if (e.target === modalEl) closeFn();
      });
    };

    bindModalClose('.tk-close-levels', engine._levelSelectModalEl, () => engine.closeLevelSelect());
    bindModalClose('.tk-close-credit', engine._creditModalEl, () => engine.closeCredit());
    bindModalClose('.tk-close-changelog', engine._changelogModalEl, () => engine.closeChangelog());
    bindModalClose('.tk-close-guide', engine._guideModalEl, () => engine.closeGuide());
    bindModalClose('.tk-close-update', engine._updateModalEl, () => engine.closeUpdateInfo());
    bindModalClose('.tk-close-characters', engine._charactersModalEl, () => engine.closeCharacters());
    bindModalClose('.tk-close-settings', engine._settingsModalEl, () => engine.closeSettings());
    bindModalClose('.tk-close-achievements', engine._achievementsModalEl, () => engine.closeAchievements());

    rootEl.querySelector('.tk-setting-mute-toggle')?.addEventListener('click', () => {
      engine.sfx.toggleMute();
      syncAudioUI();
      if (!engine.sfx.muted) engine.sfx.click();
    });

    rootEl.querySelector('.tk-volume-slider')?.addEventListener('input', e => {
      const val = Number(e.target.value) / 100;
      engine.sfx.setVolume(val);
      if (val > 0 && engine.sfx.muted) engine.sfx.setMuted(false);
      syncAudioUI();
    });

    rootEl.querySelectorAll('.tk-lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.lang;
        if (!nextLang || nextLang === i18n.lang) {
          engine.sfx.click();
          return;
        }
        engine.sfx.click();
        i18n.setLang(nextLang);
        engine._syncLocalizedUI();
      });
    });

    rootEl.querySelectorAll('.tk-contact-pill').forEach(pill => {
      let copyTimer = null;
      pill.addEventListener('click', () => {
        engine.sfx.click();
        const val = pill.dataset.copy;
        const textEl = pill.querySelector('.tk-contact-text');
        if (!val || !textEl) return;
        navigator.clipboard?.writeText(val).catch(() => {});
        if (copyTimer) clearTimeout(copyTimer);
        engine._runTrusted(() => {
          pill.classList.add('is-copied');
          textEl.textContent = t('menu.copied');
        });
        copyTimer = setTimeout(() => {
          copyTimer = null;
          engine._runTrusted(() => {
            pill.classList.remove('is-copied');
            textEl.textContent = val;
          });
        }, 1400);
      });
    });

    rootEl.querySelector('.tk-setting-test-sfx')?.addEventListener('click', () => {
      if (engine.sfx.muted) {
        engine.sfx.setMuted(false);
        syncAudioUI();
      }
      engine.sfx.win();
    });

    const saveStatusEl = rootEl.querySelector('.tk-save-status');
    const setSaveStatus = (ok, msg) => {
      if (!saveStatusEl) return;
      engine._runTrusted(() => {
        saveStatusEl.className = `tk-save-status ${ok ? 'is-ok' : 'is-err'}`;
        saveStatusEl.textContent = msg;
      });
    };

    rootEl.querySelector('.tk-setting-export-save')?.addEventListener('click', () => {
      engine.sfx.click();
      const payload = buildSavePayload({
        storageKey: engine.storageKey,
        completedIds: engine._getCompletedSet(),
        achievementStorageKey: engine.achievements.storageKey,
        achievementIds: engine.achievements.getUnlockedSet(),
        lang: i18n.lang,
        sfx: engine.sfx
      });
      downloadSaveFile(payload);
      setSaveStatus(true, t('settings.saveExported'));
    });

    const fileInput = rootEl.querySelector('.tk-save-file-input');
    rootEl.querySelector('.tk-setting-import-save')?.addEventListener('click', () => {
      engine.sfx.click();
      if (!fileInput) return;
      fileInput.value = '';
      fileInput.click();
    });

    fileInput?.addEventListener('change', async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const validLevelIds = new Set(engine._levels.map(l => l.id));
        const res = parseAndValidateSave(text, {
          storageKey: engine.storageKey,
          validLevelIds,
          achievementStorageKey: engine.achievements.storageKey,
          validAchievementIds: engine.achievements.getValidIds()
        });
        if (!res.ok) {
          engine.sfx.lose();
          setSaveStatus(false, t('settings.saveImportError'));
          return;
        }

        const { data } = res;
        if (data.hasCompleted) {
          storage.setJSON(engine.storageKey, data.completedIds);
        }
        if (data.hasAchievements) {
          engine.achievements.setUnlockedIds(data.achievementIds);
        }
        if (data.hasMuted) {
          engine.sfx.setMuted(data.muted);
        }
        if (data.hasVolume) {
          engine.sfx.setVolume(data.volume);
        }
        if (data.hasLang && data.lang !== i18n.lang) {
          i18n.setLang(data.lang);
        }
        engine._syncLocalizedUI();
        engine.sfx.win();
        setSaveStatus(
          true,
          data.hasCompleted
            ? t('settings.saveImported', { count: data.completedIds.length })
            : t('settings.saveImportedSettingsOnly')
        );
      } catch {
        engine.sfx.lose();
        setSaveStatus(false, t('settings.saveImportError'));
      }
    });
  }

  renderMenuCast() {
    const engine = this._engine;
    const castEl = engine._mainMenuEl?.querySelector('.tk-menu-cast');
    if (!castEl) return;
    const castIds = engine._menuConfig?.cast || ['teo', 'guard', 'principal', 'author_fox'];
    castEl.innerHTML = '';
    castIds.forEach((id, idx) => {
      const bp = engine._actors.get(id);
      if (!bp?.svg) return;
      const wrap = document.createElement('div');
      wrap.className = 'tk-menu-cast-item';
      wrap.dataset.actor = id;
      wrap.style.setProperty('--tk-cast-delay', `${(idx * 0.35).toFixed(2)}s`);
      wrap.innerHTML = bp.svg;
      wrap.addEventListener('click', () => {
        engine.sfx.blip();
        engine.openCharacters();
      });
      castEl.appendChild(wrap);
    });
  }

  renderMenuText() {
    const engine = this._engine;
    const mainMenuEl = engine._mainMenuEl;
    if (!mainMenuEl) return;

    const setTxt = (sel, val) => {
      const el = mainMenuEl.querySelector(sel);
      if (el) el.textContent = val;
    };

    setTxt('.tk-menu-kicker', pick(engine._menuConfig?.kicker) || t('menu.defaultKicker'));
    setTxt('.tk-menu-title', pick(engine._menuConfig?.title) || engine.getTitle());
    setTxt('.tk-menu-subtitle', pick(engine._menuConfig?.subtitle) || t('menu.defaultSubtitle'));

    setTxt('.tk-menu-levels', t('menu.levels'));
    setTxt('.tk-menu-characters', t('menu.characters'));
    setTxt('.tk-menu-settings', t('menu.settings'));
    setTxt('.tk-menu-guide', t('menu.guide'));
    setTxt('.tk-menu-update', t('menu.update'));
    setTxt('.tk-menu-credit', t('menu.credit'));
    setTxt('.tk-menu-changelog', t('menu.changelog'));
    setTxt('.tk-menu-achievements', t('menu.achievements'));

    const verBtn = mainMenuEl.querySelector('.tk-menu-version');
    if (verBtn) {
      verBtn.title = t('menu.versionTitle');
      verBtn.textContent = t('menu.versionLabel', { ver: engine._menuConfig?.version || 'P2.4.0' });
    }
    setTxt('.tk-contact-label', t('menu.contactLabel'));

    const discordBtn = mainMenuEl.querySelector('.tk-contact-discord');
    if (discordBtn && engine._menuConfig?.contact?.discord) {
      discordBtn.title = t('menu.discordTitle', { val: engine._menuConfig.contact.discord });
    }
    const emailLink = mainMenuEl.querySelector('.tk-contact-email');
    if (emailLink && engine._menuConfig?.contact?.email) {
      emailLink.title = t('menu.emailTitle', { val: engine._menuConfig.contact.email });
    }

    const done = engine._getCompletedSet();
    const total = engine._levels.length;
    const doneCount = engine._levels.filter(l => done.has(l.id)).length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    const progressEl = mainMenuEl.querySelector('.tk-menu-progress');
    if (progressEl) {
      const labelText =
        doneCount > 0 ? t('menu.progressDone', { done: doneCount, total }) : t('menu.progressStart', { total });
      const completeCls = total > 0 && doneCount === total ? ' is-complete' : '';
      progressEl.innerHTML = `
        <div class="tk-menu-progress-label">${escapeHtml(labelText)}</div>
        <div class="tk-menu-progress-track" aria-hidden="true">
          <div class="tk-menu-progress-fill${completeCls}" style="width:${pct}%"></div>
        </div>
      `;
    }

    const achBtn = mainMenuEl.querySelector('.tk-menu-achievements');
    if (achBtn && engine._achievements) {
      const { unlocked, total: achTotal } = engine._achievements.getProgress();
      const baseLabel = t('menu.achievements');
      achBtn.innerHTML = achTotal > 0
        ? `${escapeHtml(baseLabel)} <span class="tk-menu-ach-count">${unlocked}/${achTotal}</span>`
        : escapeHtml(baseLabel);
    }

    const playBtn = mainMenuEl.querySelector('.tk-menu-play');
    if (playBtn) {
      const nextIdx = engine._levels.findIndex(l => !done.has(l.id));
      if (doneCount > 0 && nextIdx >= 0) {
        playBtn.textContent = t('menu.continue', { num: engine._getLevelNum(nextIdx) });
      } else if (doneCount === total && total > 0) {
        playBtn.textContent = t('menu.replayFrom', { num: engine._getLevelNum(0) });
      } else {
        playBtn.textContent = t('menu.play');
      }
    }
  }

  openLevelSelect(page = null) {
    const engine = this._engine;
    const rootEl = engine._rootEl;
    if (!rootEl) return;

    const grid = rootEl.querySelector('.tk-level-grid');
    const done = engine._getCompletedSet();
    grid.innerHTML = '';

    const pages = Math.max(1, Math.ceil(engine._levels.length / LEVELS_PER_PAGE));
    if (page === null) {
      page = engine._levelSelectModalEl.classList.contains('show')
        ? (this._levelPage ?? 0)
        : Math.floor(Math.max(0, engine._currentIndex) / LEVELS_PER_PAGE);
    }
    page = Math.min(Math.max(0, page), pages - 1);
    this._levelPage = page;

    const prev = rootEl.querySelector('.tk-level-prev');
    const next = rootEl.querySelector('.tk-level-next');
    prev.disabled = page === 0;
    next.disabled = page >= pages - 1;
    prev.onclick = () => {
      engine.sfx.click();
      this.openLevelSelect(page - 1);
    };
    next.onclick = () => {
      engine.sfx.click();
      this.openLevelSelect(page + 1);
    };
    rootEl.querySelector('.tk-level-page-info').textContent = `${page + 1} / ${pages}`;

    const start = page * LEVELS_PER_PAGE;
    engine._levels.slice(start, start + LEVELS_PER_PAGE).forEach((lvl, i) => {
      const idx = start + i;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tk-level-tile';
      if (lvl.category) btn.dataset.category = lvl.category;
      if (idx === engine._currentIndex) btn.classList.add('current');
      if (done.has(lvl.id)) btn.classList.add('completed');

      btn.innerHTML = `
        <span class="tk-tile-num">${engine._getLevelNum(idx)}</span>
        <span class="tk-tile-title">${escapeHtml(pick(lvl.title))}</span>
        <span class="tk-tile-badge">${done.has(lvl.id) ? t('levels.tileDone') : t('levels.tilePlay')}</span>
      `;
      btn.addEventListener('click', () => {
        engine.sfx.click();
        this.closeLevelSelect();
        engine.loadLevel(idx);
      });
      grid.appendChild(btn);
    });

    engine._levelSelectModalEl.classList.add('show');
  }

  closeLevelSelect() {
    this._engine._levelSelectModalEl?.classList.remove('show');
  }
}
