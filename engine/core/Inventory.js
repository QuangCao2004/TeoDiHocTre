import { t, pick } from './i18n.js';

/**
 * Reusable Inventory system with item selection and item-on-item combining.
 */
export class Inventory {
  constructor(eventBus, sfx) {
    this._bus = eventBus;
    this._sfx = sfx;
    this._stageEl = null;
    this._barEl = null;
    this._itemsEl = null;
    this._statusEl = null;

    /** @type {Array<{id: string, name: string, icon?: string, desc?: string}>} */
    this._items = [];
    this._selectedId = null;
    this._forcedVisible = null;
    /** @type {Array<{a: string, b: string, result: object, onCombine?: Function}>} */
    this._recipes = [];
  }

  mount(stageEl) {
    this._stageEl = stageEl;
    if (!stageEl || (this._barEl && this._barEl.isConnected)) return;

    this._barEl = document.createElement('div');
    this._barEl.className = 'tk-inventory';
    this._barEl.innerHTML = `
      <div class="tk-inv-holding-tip" aria-live="polite"></div>
      <div class="tk-inv-header">
        <span class="tk-inv-title">${t('inv.title')}</span>
        <span class="tk-inv-status">${t('inv.emptyHint')}</span>
      </div>
      <div class="tk-inv-items"></div>
    `;

    this._titleEl = this._barEl.querySelector('.tk-inv-title');
    stageEl.appendChild(this._barEl);

    this._holdingTipEl = this._barEl.querySelector('.tk-inv-holding-tip');
    this._itemsEl = this._barEl.querySelector('.tk-inv-items');
    this._statusEl = this._barEl.querySelector('.tk-inv-status');
    this._mismatchTimer = null;
    this.render();
  }

  reset() {
    this._items = [];
    this._selectedId = null;
    this._forcedVisible = null;
    this._recipes = [];
    if (this._mismatchTimer) {
      clearTimeout(this._mismatchTimer);
      this._mismatchTimer = null;
    }
    this._barEl?.classList.remove('tk-inv-mismatch');
    this.render();
  }

  flashMismatch(runTrusted = null) {
    if (!this._barEl || !this.getSelected()) return;
    if (this._mismatchTimer) clearTimeout(this._mismatchTimer);
    this._barEl.classList.remove('tk-inv-mismatch');
    void this._barEl.offsetWidth;
    this._barEl.classList.add('tk-inv-mismatch');
    if (this._holdingTipEl) {
      this._holdingTipEl.textContent = t('inv.mismatch');
    }
    this._mismatchTimer = setTimeout(() => {
      this._mismatchTimer = null;
      const cleanup = () => {
        this._barEl?.classList.remove('tk-inv-mismatch');
        this.render();
      };
      if (typeof runTrusted === 'function') runTrusted(cleanup);
      else cleanup();
    }, 1100);
  }

  setVisible(visible) {
    this._forcedVisible = Boolean(visible);
    this.render();
  }

  add(item) {
    if (!item?.id || this.has(item.id)) return false;
    this._items.push({ ...item });
    this._sfx?.pickup();
    this.render();
    this._bus?.emit('inventory:change', this.snapshot());
    return true;
  }

  remove(id) {
    const prev = this._items.length;
    this._items = this._items.filter(item => item.id !== id);
    if (this._selectedId === id) this._selectedId = null;
    if (this._items.length !== prev) {
      this.render();
      this._bus?.emit('inventory:change', this.snapshot());
      return true;
    }
    return false;
  }

  has(id) {
    return this._items.some(item => item.id === id);
  }

  getSelected() {
    if (!this._selectedId) return null;
    return this._items.find(item => item.id === this._selectedId) || null;
  }

  clearSelection() {
    if (this._mismatchTimer) {
      clearTimeout(this._mismatchTimer);
      this._mismatchTimer = null;
    }
    this._barEl?.classList.remove('tk-inv-mismatch');
    if (this._selectedId !== null) {
      this._selectedId = null;
      this.render();
      this._bus?.emit('inventory:change', this.snapshot());
    }
  }

  /**
   * Register a crafting/combining recipe: holding item A and clicking item B (or vice versa)
   * replaces both items with `resultItem`.
   */
  registerRecipe(idA, idB, resultItem, onCombine = null) {
    this._recipes.push({ a: idA, b: idB, result: resultItem, onCombine });
  }

  _findRecipe(idA, idB) {
    return this._recipes.find(
      r => (r.a === idA && r.b === idB) || (r.a === idB && r.b === idA)
    );
  }

  _handleSlotClick(clickedId) {
    if (this._mismatchTimer) {
      clearTimeout(this._mismatchTimer);
      this._mismatchTimer = null;
    }
    this._barEl?.classList.remove('tk-inv-mismatch');
    if (this._selectedId && this._selectedId !== clickedId) {
      const recipe = this._findRecipe(this._selectedId, clickedId);
      if (recipe) {
        const firstId = this._selectedId;
        this._items = this._items.filter(i => i.id !== firstId && i.id !== clickedId);
        this._items.push({ ...recipe.result });
        this._selectedId = recipe.result.id;
        this._sfx?.combine();
        this.render();
        this._bus?.emit('inventory:combine', { from: [firstId, clickedId], result: recipe.result });
        this._bus?.emit('inventory:change', this.snapshot());
        recipe.onCombine?.(recipe.result);
        return;
      }
    }

    this._selectedId = this._selectedId === clickedId ? null : clickedId;
    this._sfx?.click();
    this.render();
    this._bus?.emit('inventory:change', this.snapshot());
  }

  snapshot() {
    return {
      items: this._items.map(i => i.id),
      holding: this._selectedId || 'none'
    };
  }

  render() {
    if (!this._barEl || !this._itemsEl) return;

    const shouldShow = this._forcedVisible !== null ? this._forcedVisible : this._items.length > 0;
    this._barEl.classList.toggle('show', shouldShow);

    if (this._titleEl) {
      this._titleEl.textContent = t('inv.title');
    }

    const selected = this.getSelected();
    const selectedName = selected ? pick(selected.name) : '';
    if (this._statusEl) {
      const canCombine = selected && this._items.some(i => i.id !== selected.id && this._findRecipe(selected.id, i.id));
      if (selected) {
        this._statusEl.textContent = canCombine
          ? t('inv.holdingCombine', { name: selectedName })
          : t('inv.holding', { name: selectedName });
      } else if (this._items.length === 0) {
        this._statusEl.textContent = t('inv.emptyHint');
      } else {
        this._statusEl.textContent = t('inv.selectHint');
      }
    }

    if (this._holdingTipEl) {
      if (selected) {
        const canCombine = this._items.some(i => i.id !== selected.id && this._findRecipe(selected.id, i.id));
        this._holdingTipEl.textContent = canCombine
          ? t('inv.tipCombine', { name: selectedName })
          : t('inv.tipUse', { name: selectedName });
        this._holdingTipEl.classList.add('show');
      } else {
        this._holdingTipEl.textContent = '';
        this._holdingTipEl.classList.remove('show');
      }
    }

    this._stageEl?.classList.toggle('tk-holding-item', Boolean(selected));

    this._itemsEl.innerHTML = '';
    if (this._items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'tk-inv-empty';
      empty.textContent = t('inv.empty');
      this._itemsEl.appendChild(empty);
      return;
    }

    this._items.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tk-inv-slot';
      btn.dataset.itemId = item.id;
      if (item.id === this._selectedId) btn.classList.add('selected');
      if (this._selectedId && this._selectedId !== item.id && this._findRecipe(this._selectedId, item.id)) {
        btn.classList.add('combinable');
      }
      const itemName = pick(item.name);
      const itemDesc = item.desc ? pick(item.desc) : '';
      btn.title = itemDesc ? `${itemName}: ${itemDesc}` : itemName;
      btn.innerHTML = `
        <span class="tk-inv-icon">${item.icon || '📦'}</span>
        <span class="tk-inv-name">${itemName}</span>
      `;
      btn.addEventListener('click', e => {
        e.stopPropagation();
        this._handleSlotClick(item.id);
      });
      this._itemsEl.appendChild(btn);
    });
  }
}
