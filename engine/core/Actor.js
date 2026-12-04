import { pick } from './i18n.js';

const SPEECH_AUTO_HIDE_MS = 5000;
const SPEECH_FADE_MS = 350;

/**
 * Unified Actor / Entity class for characters and interactive props.
 * Supports moods, speech bubbles, smooth async movement/fades, and item interactions.
 */
export class Actor {
  constructor(id, blueprint, runtime, options = {}) {
    this.id = id;
    this._bp = blueprint;
    this._rt = runtime; // { timeline, inventory, bus, sfx, isFinished, runTrusted }
    this.mood = null;

    this._clickHandlers = [];
    this._useHandlers = [];
    this._wrongItemHandler = null;
    this._speechHideTimer = null;
    this._speechFadeTimer = null;
    this._speechToken = 0;

    this._rt.timeline?.signal?.addEventListener('abort', () => this._clearSpeechTimers(), {
      once: true
    });

    this.el = document.createElement('div');
    this.el.className = `tk-actor tk-actor-${id}`;
    if (blueprint.className) this.el.classList.add(blueprint.className);
    if (options.className) this.el.classList.add(options.className);

    const toStageSize = val => {
      if (typeof val !== 'string') return val;
      return val
        .replace(
          /clamp\(\s*(\d+(?:\.\d+)?)px\s*,\s*([^,]+?)\s*,\s*([^)]+?)\s*\)/g,
          (_, minPx, pref, maxVal) =>
            `clamp(${(Number(minPx) * 0.55).toFixed(1)}px, ${pref}, ${maxVal})`
        )
        .replace(/(\d+(?:\.\d+)?)vw\b/g, '$1cqw')
        .replace(/(\d+(?:\.\d+)?)vh\b/g, '$1cqh');
    };

    const style = {
      left: toStageSize(options.left ?? blueprint.defaultPos?.left ?? '50%'),
      bottom: toStageSize(options.bottom ?? blueprint.defaultPos?.bottom ?? '13%'),
      width: toStageSize(
        options.width ?? blueprint.defaultSize?.width ?? 'clamp(110px, 11cqw, 160px)'
      ),
      height: toStageSize(
        options.height ?? blueprint.defaultSize?.height ?? 'clamp(145px, 14.5cqw, 210px)'
      ),
      zIndex: String(options.zIndex ?? blueprint.defaultZ ?? 10)
    };
    Object.assign(this.el.style, style);

    this.el.innerHTML = `
      <div class="tk-speech"></div>
      <div class="tk-actor-visual">${blueprint.svg || ''}</div>
    `;

    this._speechEl = this.el.querySelector('.tk-speech');
    this._speechEl.style.display = 'none';

    const initialAutoHide = Boolean(blueprint.autoHideInitialSpeech || options.autoHideInitialSpeech);
    if (options.mood ?? blueprint.defaultMood) {
      this.setMood(options.mood ?? blueprint.defaultMood, options.speech, {
        autoHide: initialAutoHide
      });
    } else if (options.speech) {
      this.say(options.speech, { silent: true, autoHide: initialAutoHide });
    }

    this._bindRootClick();
  }

  _bindRootClick() {
    this.el.addEventListener(
      'click',
      e => {
        if (this._rt.isFinished()) return;

        const selected = this._rt.inventory.getSelected();
        if (selected) {
          const match = this._useHandlers.find(h =>
            Array.isArray(h.items) ? h.items.includes(selected.id) : h.items === selected.id
          );
          if (match) {
            e.stopPropagation();
            this._rt.bus.emit('debug:click', `use:${selected.id}->${this.id}`);
            const res = match.handler(selected, e);
            if (res !== false && match.consume) {
              this._rt.inventory.remove(selected.id);
            }
            return;
          }
          if (this._wrongItemHandler) {
            e.stopPropagation();
            this._rt.bus.emit('debug:click', `wrong_item:${selected.id}->${this.id}`);
            this._wrongItemHandler(selected, e);
            return;
          }
        }

        const eligible = this._clickHandlers.filter(h => !selected || h.allowWithItem);
        if (eligible.length > 0) {
          e.stopPropagation();
          this._rt.bus.emit('debug:click', `actor:${this.id}`);
          eligible.forEach(h => h.handler(e));
        } else if (selected && (this._clickHandlers.length > 0 || this._useHandlers.length > 0)) {
          e.stopPropagation();
          this._rt.bus.emit('inventory:mismatch', { item: selected, target: this.id });
        }
      },
      { signal: this._rt.timeline.signal }
    );
  }

  _runTrusted(fn) {
    return typeof this._rt.runTrusted === 'function' ? this._rt.runTrusted(fn) : fn();
  }

  _clearSpeechTimers() {
    this._speechToken++;
    if (this._speechHideTimer) {
      clearTimeout(this._speechHideTimer);
      this._speechHideTimer = null;
    }
    if (this._speechFadeTimer) {
      clearTimeout(this._speechFadeTimer);
      this._speechFadeTimer = null;
    }
  }

  setMood(moodKey, speechOverride = undefined, sayOptions = {}) {
    const moods = this._bp.moods;
    if (!moods || !moods[moodKey]) return this;
    this.mood = moodKey;

    Object.values(moods).forEach(m => {
      if (m.faceId) {
        const face = this.el.querySelector(`#${m.faceId}`);
        if (face) face.style.display = 'none';
      }
      if (m.animClass) {
        this.el.classList.remove(m.animClass);
      }
    });

    const cfg = moods[moodKey];
    if (cfg.faceId) {
      const face = this.el.querySelector(`#${cfg.faceId}`);
      if (face) face.style.display = 'block';
    }
    if (cfg.animClass) {
      this.el.classList.add(cfg.animClass);
    }
    if (this._bp.onMoodChange) {
      this._bp.onMoodChange(this.el, moodKey, cfg);
    }

    const text = speechOverride !== undefined ? speechOverride : cfg.text;
    if (text !== undefined) {
      this.say(text, { silent: true, ...sayOptions });
    }

    this._rt.bus.emit('actor:mood', { id: this.id, mood: moodKey });
    return this;
  }

  say(rawText, { silent = false, autoHide = true } = {}) {
    if (!this._speechEl) return this;
    this._clearSpeechTimers();
    const text = pick(rawText);

    if (!text) {
      this._runTrusted(() => {
        this._speechEl.classList.remove('tk-speech-fading');
        this._speechEl.style.display = 'none';
        this._speechEl.textContent = '';
      });
      return this;
    }

    this._runTrusted(() => {
      this._speechEl.classList.remove('tk-speech-fading');
      this._speechEl.textContent = text;
      this._speechEl.style.display = 'block';
    });
    if (!silent) this._rt.sfx?.blip();

    if (autoHide !== false && !this._rt.isFinished()) {
      const delay = typeof autoHide === 'number' ? autoHide : SPEECH_AUTO_HIDE_MS;
      const token = this._speechToken;
      this._speechHideTimer = setTimeout(() => {
        this._speechHideTimer = null;
        if (this._rt.timeline?.aborted || this._speechToken !== token || this._rt.isFinished()) {
          return;
        }
        this._runTrusted(() => {
          this._speechEl.classList.add('tk-speech-fading');
        });
        this._speechFadeTimer = setTimeout(() => {
          this._speechFadeTimer = null;
          if (this._rt.timeline?.aborted || this._speechToken !== token) return;
          this._runTrusted(() => {
            this._speechEl.classList.remove('tk-speech-fading');
            if (!this._rt.isFinished()) {
              this._speechEl.style.display = 'none';
            }
          });
        }, SPEECH_FADE_MS);
      }, delay);
    }

    return this;
  }

  setPos({ left, bottom, zIndex }) {
    if (left !== undefined) this.el.style.left = left;
    if (bottom !== undefined) this.el.style.bottom = bottom;
    if (zIndex !== undefined) this.el.style.zIndex = String(zIndex);
    return this;
  }

  setVisible(visible) {
    this.el.style.display = visible ? 'block' : 'none';
    return this;
  }

  setState(key, value) {
    const fn = this._bp.states?.[key];
    if (fn) fn(this.el, value, this);
    return this;
  }

  query(selector) {
    return this.el.querySelector(selector);
  }

  async moveTo({ left, bottom, duration = 1200, easing = 'ease-in-out' }) {
    this.el.style.transition = `left ${duration}ms ${easing}, bottom ${duration}ms ${easing}, opacity 0.6s ease`;
    // Force reflow so transition always triggers cleanly
    void this.el.offsetWidth;
    if (left !== undefined) this.el.style.left = left;
    if (bottom !== undefined) this.el.style.bottom = bottom;
    await this._rt.timeline.wait(duration);
    return this;
  }

  async fadeOut(duration = 600) {
    this.el.style.transition = `opacity ${duration}ms ease`;
    void this.el.offsetWidth;
    this.el.style.opacity = '0';
    await this._rt.timeline.wait(duration);
    return this;
  }

  async fadeIn(duration = 400) {
    this.el.style.display = 'block';
    this.el.style.transition = `opacity ${duration}ms ease`;
    void this.el.offsetWidth;
    this.el.style.opacity = '1';
    await this._rt.timeline.wait(duration);
    return this;
  }

  async shake(duration = 380) {
    this.el.classList.remove('tk-shake');
    void this.el.offsetWidth;
    this.el.classList.add('tk-shake');
    await this._rt.timeline.wait(duration);
    this.el.classList.remove('tk-shake');
    return this;
  }

  onClick(handler, { allowWithItem = false } = {}) {
    this.el.style.cursor = 'pointer';
    this.el.setAttribute('role', 'button');
    this.el.setAttribute('aria-label', `Actor ${this.id}`);
    this._clickHandlers.push({ handler, allowWithItem });
    return this;
  }

  onUse(itemIdOrArray, handler, { consume = true } = {}) {
    this.el.style.cursor = 'pointer';
    this.el.setAttribute('role', 'button');
    this.el.setAttribute('aria-label', `Actor ${this.id}`);
    this._useHandlers.push({ items: itemIdOrArray, handler, consume });
    return this;
  }

  onWrongItem(handler) {
    this._wrongItemHandler = handler;
    return this;
  }

  destroy() {
    this._clearSpeechTimers();
    this.el.remove();
  }
}
