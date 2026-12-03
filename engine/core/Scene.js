/**
 * Interactive hotspot inside a Scene's SVG/HTML backdrop.
 */
class Hotspot {
  constructor(selector, el, runtime) {
    this.selector = selector;
    this.el = el;
    this._rt = runtime;
    this._clickHandlers = [];
    this._useHandlers = [];

    if (this.el) {
      this._bindRootClick();
    }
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
            this._rt.bus.emit('debug:click', `use:${selected.id}->${this.selector}`);
            const res = match.handler(selected, e);
            if (res !== false && match.consume) {
              this._rt.inventory.remove(selected.id);
            }
            return;
          }
        }

        const eligible = this._clickHandlers.filter(h => !selected || h.allowWithItem);
        if (eligible.length > 0) {
          e.stopPropagation();
          this._rt.bus.emit('debug:click', `hotspot:${this.selector}`);
          eligible.forEach(h => h.handler(e));
        } else if (selected && (this._clickHandlers.length > 0 || this._useHandlers.length > 0)) {
          e.stopPropagation();
          this._rt.bus.emit('inventory:mismatch', { item: selected, target: this.selector });
        }
      },
      { signal: this._rt.timeline.signal }
    );
  }

  setVisible(visible) {
    if (this.el) this.el.style.display = visible ? 'block' : 'none';
    return this;
  }

  onClick(handler, { allowWithItem = false } = {}) {
    if (this.el) {
      this.el.style.cursor = 'pointer';
      this.el.setAttribute('role', 'button');
      if (!this.el.getAttribute('aria-label')) {
        this.el.setAttribute('aria-label', `Hotspot ${this.selector}`);
      }
    }
    this._clickHandlers.push({ handler, allowWithItem });
    return this;
  }

  onUse(itemIdOrArray, handler, { consume = true } = {}) {
    if (this.el) {
      this.el.style.cursor = 'pointer';
      this.el.setAttribute('role', 'button');
      if (!this.el.getAttribute('aria-label')) {
        this.el.setAttribute('aria-label', `Hotspot ${this.selector}`);
      }
    }
    this._useHandlers.push({ items: itemIdOrArray, handler, consume });
    return this;
  }

  makeCollectible(itemDef, { hideOnPickup = true, onPickup = null } = {}) {
    if (!this.el) return this;
    this.el.style.cursor = 'pointer';
    this.onClick(
      e => {
        if (this._rt.inventory.has(itemDef.id)) return;
        const added = this._rt.inventory.add(itemDef);
        if (!added) return;
        if (hideOnPickup) this.setVisible(false);
        this._rt.bus.emit('debug:click', `pickup:${itemDef.id}`);
        onPickup?.(itemDef, e);
      },
      { allowWithItem: true }
    );
    return this;
  }
}

/**
 * Scene manager: mounts a backdrop template, exposes named state mutators and hotspots.
 */
export class Scene {
  constructor(id, blueprint, containerEl, runtime) {
    this.id = id;
    this._bp = blueprint;
    this.el = containerEl;
    this._rt = runtime;
    this._hotspots = new Map();

    this.el.innerHTML = blueprint.template || '';
    if (blueprint.initialState) {
      Object.entries(blueprint.initialState).forEach(([k, v]) => this.setState(k, v));
    }
  }

  setState(key, value) {
    const fn = this._bp.states?.[key];
    if (fn) {
      fn(this.el, value);
    }
    return this;
  }

  hotspot(selector) {
    if (!this._hotspots.has(selector)) {
      const target = this.el.querySelector(selector);
      this._hotspots.set(selector, new Hotspot(selector, target, this._rt));
    }
    return this._hotspots.get(selector);
  }

  destroy() {
    this._hotspots.clear();
    this.el.innerHTML = '';
  }
}
