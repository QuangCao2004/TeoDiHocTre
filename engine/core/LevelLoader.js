import { Timeline } from './Timeline.js';
import { Actor } from './Actor.js';
import { Scene } from './Scene.js';
import { i18n, t, pick, L } from './i18n.js';
import { escapeHtml } from './ShellTemplate.js';
import { restoreNativeDate } from './TamperUI.js';

/**
 * Handles level lifecycle: CSS loading/prefetching, active resource cleanup,
 * scene/actor mounting, and building the per-level `ctx` API.
 */
export class LevelLoader {
  #engine;
  #hintManager;
  #resultRenderer;
  #tamperUI;
  #loadToken = 0;
  #spawnedActors = new Map();
  #overlays = [];
  #levelStyleEls = [];
  #cleanupFns = [];
  #prefetchedStyleUrls = new Set();
  #prefetchTimer = null;

  constructor(engine, { hintManager, resultRenderer, tamperUI }) {
    this.#engine = engine;
    this.#hintManager = hintManager;
    this.#resultRenderer = resultRenderer;
    this.#tamperUI = tamperUI;
  }

  cancelPendingLoad() {
    this.#loadToken++;
  }

  cleanupActiveLevel() {
    const engine = this.#engine;
    this.#cancelPrefetch();
    this.#resultRenderer.hide();
    this.#hintManager.cleanup();
    engine._activeCtx = null;
    engine._levelTamperHandler = null;
    engine._tamperGuard?.setEnabled(true);

    if (engine._activeTimeline) {
      engine._activeTimeline.abort();
      engine._activeTimeline = null;
    }
    this.#cleanupFns.forEach(fn => {
      try {
        fn();
      } catch (err) {
        console.error('[TrollKit Cleanup Error]', err);
      }
    });
    this.#cleanupFns = [];
    this.#overlays.forEach(el => el.remove());
    this.#overlays = [];
    this.#levelStyleEls.forEach(el => {
      engine._tamperGuard?.disallowStyleNode(el);
      el.remove();
    });
    this.#levelStyleEls = [];
    if (engine._stageEl) {
      delete engine._stageEl.dataset.level;
    }
    this.#spawnedActors.forEach(actor => actor.destroy());
    this.#spawnedActors.clear();
    if (engine._activeScene) {
      engine._activeScene.destroy();
      engine._activeScene = null;
    }
    engine.inventory.reset();

    engine._badgeEl.style.display = 'none';
    engine._badgeEl.textContent = '';
    engine._badgeEl.className = 'tk-hud-badge';
    engine._badgeEl.style.cursor = 'default';
    engine._badgeEl.title = '';
  }

  async loadLevel(indexOrId) {
    const engine = this.#engine;
    const idx =
      typeof indexOrId === 'number'
        ? indexOrId
        : engine._levels.findIndex(l => l.id === indexOrId);

    if (idx < 0 || idx >= engine._levels.length) return;

    const token = ++this.#loadToken;
    this.#tamperUI.clearOverlay();
    engine._tamperGuard?.reset();
    engine._inMenu = false;
    engine._mainMenuEl?.classList.remove('show');

    const levelDef = engine._levels[idx];
    const styles = Array.isArray(levelDef?.styles) ? levelDef.styles.filter(Boolean) : [];
    let stylePromises = [];

    engine._runTrusted(() => {
      this.cleanupActiveLevel();
      engine._currentIndex = idx;
      if (engine._stageEl && levelDef?.id) {
        engine._stageEl.dataset.level = levelDef.id;
      }
      if (styles.length > 0) {
        stylePromises = this.#mountLevelStyles(styles);
      }
    });

    if (stylePromises.length > 0) {
      await Promise.all(stylePromises);
      if (token !== this.#loadToken || engine._inMenu) return;
    }

    engine._runTrusted(() => {
      this.#loadLevelInternal(idx);
    });
  }

  #mountLevelStyles(styles) {
    const engine = this.#engine;
    const waitPromises = [];
    styles.forEach(href => {
      if (!href) return;
      this.#prefetchedStyleUrls.add(href);
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.dataset.tkLevelStyle = 'true';
      link.href = href;
      engine._tamperGuard?.allowStyleNode(link);
      this.#levelStyleEls.push(link);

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

  #cancelPrefetch() {
    if (this.#prefetchTimer) {
      clearTimeout(this.#prefetchTimer);
      this.#prefetchTimer = null;
    }
  }

  #prefetchNextLevelStyles(idx) {
    const engine = this.#engine;
    this.#cancelPrefetch();
    const nextLevel = engine._levels[idx + 1];
    const styles = Array.isArray(nextLevel?.styles) ? nextLevel.styles.filter(Boolean) : [];
    const pending = styles.filter(href => !this.#prefetchedStyleUrls.has(href));
    if (pending.length === 0) return;

    this.#prefetchTimer = setTimeout(() => {
      this.#prefetchTimer = null;
      if (engine._inMenu || engine._currentIndex !== idx) return;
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

  #loadLevelInternal(idx) {
    const engine = this.#engine;
    engine._finished = false;
    const levelDef = engine._levels[idx];
    const timeline = new Timeline();
    engine._activeTimeline = timeline;

    const levelTitle = pick(levelDef.title);
    const levelHint = pick(levelDef.hint) || '';
    engine._rootEl.querySelector('.tk-level-title').textContent = levelTitle;
    const hintEl = engine._rootEl.querySelector('.tk-level-hint');
    hintEl.textContent = levelHint;
    hintEl.title = levelHint;
    document.title = `${levelTitle} — ${engine.getTitle()}`;

    engine._debugState = {
      level: `${engine._getLevelNum(idx)} (${levelDef.id})`,
      status: 'playing',
      lastClick: 'none',
      inv: 'empty',
      holding: 'none',
      moods: {}
    };
    engine._renderDebug();

    const runtime = {
      timeline,
      inventory: engine.inventory,
      bus: engine.bus,
      sfx: engine.sfx,
      isFinished: () => engine._finished,
      runTrusted: fn => engine._runTrusted(fn)
    };

    const mountScene = sceneId => {
      return engine._runTrusted(() => {
        const def = engine._scenes.get(sceneId);
        if (!def) {
          throw new Error(`[TrollKit] Scene "${sceneId}" is not registered.`);
        }
        if (engine._activeScene) {
          engine._activeScene.destroy();
        }
        engine._activeScene = new Scene(sceneId, def, engine._backdropEl, runtime);
        return engine._activeScene;
      });
    };

    mountScene(levelDef.scene);

    const spawn = (actorId, options = {}) => {
      const bp = engine._actors.get(actorId);
      if (!bp) throw new Error(`[TrollKit] Actor "${actorId}" is not registered.`);
      const instanceKey = options.as || actorId;
      const actor = new Actor(instanceKey, bp, runtime, options);
      engine._actorsLayerEl.appendChild(actor.el);
      this.#spawnedActors.set(instanceKey, actor);
      return actor;
    };

    const hud = {
      setBadge: (rawText, { variant = 'danger', title = '', date = '' } = {}) => {
        engine._runTrusted(() => {
          const text = pick(rawText);
          const resolvedTitle = pick(title);
          const resolvedDate = pick(date);
          if (resolvedDate) {
            engine._badgeEl.innerHTML = `<span class="tk-badge-time">${escapeHtml(text)}</span><span class="tk-badge-date">📅 ${escapeHtml(resolvedDate)}</span>`;
            engine._badgeEl.className = `tk-hud-badge tk-badge-${variant} has-date`;
          } else {
            engine._badgeEl.textContent = text;
            engine._badgeEl.className = `tk-hud-badge tk-badge-${variant}`;
          }
          engine._badgeEl.title = resolvedTitle;
          engine._badgeEl.style.display = 'block';
        });
      },
      onBadgeClick: handler => {
        engine._badgeEl.style.cursor = 'pointer';
        engine._badgeEl.addEventListener(
          'click',
          e => {
            if (engine._finished) return;
            e.stopPropagation();
            engine.bus.emit('debug:click', 'hud:badge');
            handler(e);
          },
          { signal: timeline.signal }
        );
      }
    };

    const endLevel = () => {
      engine._finished = true;
      this.#hintManager.hideVisuals();
      engine.inventory.clearSelection();
    };

    const ctx = {
      get scene() {
        return engine._activeScene;
      },
      setScene: sceneId => mountScene(sceneId),
      stageEl: engine._stageEl,
      backdropEl: engine._backdropEl,
      badgeEl: engine._badgeEl,
      spawn,
      actor: key => this.#spawnedActors.get(key),
      overlay: el => {
        if (!el) return null;
        engine._stageEl.appendChild(el);
        this.#overlays.push(el);
        return el;
      },
      on: (el, event, handler, options = {}) => {
        if (!el) return;
        const opts = typeof options === 'boolean' ? { capture: options } : { ...options };
        el.addEventListener(event, handler, { ...opts, signal: timeline.signal });
      },
      onCleanup: fn => {
        if (typeof fn === 'function') this.#cleanupFns.push(fn);
      },
      hud,
      inventory: engine.inventory,
      state: {},
      sfx: engine.sfx,
      get lang() {
        return i18n.lang;
      },
      t,
      pick,
      L,
      wait: ms => timeline.wait(ms),
      run: asyncFn => timeline.run(asyncFn),
      finish: endLevel,
      isFinished: () => engine._finished || timeline.signal.aborted,
      setDomTamperEnabled: enabled => {
        engine._tamperGuard?.setEnabled(Boolean(enabled));
      },
      onTamper: handler => {
        engine._levelTamperHandler = typeof handler === 'function' ? handler : null;
      },
      restart: () => {
        if (!restoreNativeDate()) {
          window.location.reload();
          return;
        }
        this.loadLevel(engine._currentIndex);
      },
      shakeStage: async (duration = 380) => {
        engine._stageEl.classList.remove('tk-shake');
        void engine._stageEl.offsetWidth;
        engine._stageEl.classList.add('tk-shake');
        await timeline.wait(duration);
        engine._stageEl.classList.remove('tk-shake');
      },
      win: (title, desc) => {
        endLevel();
        engine._showResult(true, title, desc);
      },
      lose: (title, desc) => {
        endLevel();
        engine._showResult(false, title, desc);
      },
      unlockAchievement: id => engine.unlockAchievement(id)
    };
    engine._activeCtx = ctx;

    // Auto-spawn actors declared declaratively in levelDef.actors
    if (levelDef.actors) {
      Object.entries(levelDef.actors).forEach(([key, cfg]) => {
        const actorType = cfg.type || key;
        spawn(actorType, { ...cfg, as: key });
      });
    }

    if (levelDef.showInventory) {
      engine.inventory.setVisible(true);
    }

    levelDef.setup?.(ctx);
    this.#hintManager.initLevel(levelDef);
    this.#prefetchNextLevelStyles(idx);
  }
}
