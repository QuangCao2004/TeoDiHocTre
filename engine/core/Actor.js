/**
 * Unified Actor / Entity class for characters and interactive props.
 * Supports moods, speech bubbles, smooth async movement/fades, and item interactions.
 */
export class Actor {
  constructor(id, blueprint, runtime, options = {}) {
    this.id = id;
    this._bp = blueprint;
    this._rt = runtime; // { timeline, inventory, bus, sfx, isFinished }
    this.mood = null;

    this._clickHandlers = [];
    this._useHandlers = [];
    this._wrongItemHandler = null;

    this.el = document.createElement('div');
    this.el.className = `tk-actor tk-actor-${id}`;
    if (blueprint.className) this.el.classList.add(blueprint.className);
    if (options.className) this.el.classList.add(options.className);

    const style = {
      left: options.left ?? blueprint.defaultPos?.left ?? '50%',
      bottom: options.bottom ?? blueprint.defaultPos?.bottom ?? '13%',
      width: options.width ?? blueprint.defaultSize?.width ?? 'clamp(110px, 11vw, 160px)',
      height: options.height ?? blueprint.defaultSize?.height ?? 'clamp(145px, 14.5vw, 210px)',
      zIndex: String(options.zIndex ?? blueprint.defaultZ ?? 10)
    };
    Object.assign(this.el.style, style);

    this.el.innerHTML = `
      <div class="tk-speech"></div>
      <div class="tk-actor-visual">${blueprint.svg || ''}</div>
    `;

    this._speechEl = this.el.querySelector('.tk-speech');
    this._speechEl.style.display = 'none';

    if (options.mood ?? blueprint.defaultMood) {
      this.setMood(options.mood ?? blueprint.defaultMood, options.speech);
    } else if (options.speech) {
      this.say(options.speech);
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
        }
      },
      { signal: this._rt.timeline.signal }
    );
  }

  setMood(moodKey, speechOverride = undefined) {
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
      this.say(text, { silent: true });
    }

    this._rt.bus.emit('actor:mood', { id: this.id, mood: moodKey });
    return this;
  }

  say(text, { silent = false } = {}) {
    if (!this._speechEl) return this;
    if (!text) {
      this._speechEl.style.display = 'none';
      this._speechEl.textContent = '';
    } else {
      this._speechEl.textContent = text;
      this._speechEl.style.display = 'block';
      if (!silent) this._rt.sfx?.blip();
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
    this.el.remove();
  }
}
