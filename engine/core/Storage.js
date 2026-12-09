/**
 * Unified persistence adapter.
 * Uses Electron's on-disk JSON save bridge (window.trollkitDesktop) when available,
 * and falls back to browser localStorage otherwise.
 */
class StorageAdapter {
  constructor() {
    this._bridge =
      typeof window !== 'undefined' && window.trollkitDesktop ? window.trollkitDesktop : null;
    this._cache = null;
    if (this._bridge) {
      try {
        const data = this._bridge.readSaveSync();
        this._cache = data && typeof data === 'object' && !Array.isArray(data) ? { ...data } : {};
      } catch {
        this._cache = {};
      }
    }
  }

  _persistDesktop() {
    if (!this._bridge) return;
    try {
      this._bridge.writeSave(this._cache);
    } catch {}
  }

  getItem(key) {
    if (this._bridge) {
      if (!Object.prototype.hasOwnProperty.call(this._cache, key)) return null;
      const val = this._cache[key];
      if (val === null || val === undefined) return null;
      return typeof val === 'string' ? val : JSON.stringify(val);
    }
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  setItem(key, value) {
    if (this._bridge) {
      this._cache[key] = String(value);
      this._persistDesktop();
      return;
    }
    try {
      localStorage.setItem(key, String(value));
    } catch {}
  }

  getJSON(key, fallback = null) {
    if (this._bridge) {
      if (!Object.prototype.hasOwnProperty.call(this._cache, key)) return fallback;
      const val = this._cache[key];
      if (val === undefined) return fallback;
      if (typeof val === 'string') {
        try {
          return JSON.parse(val);
        } catch {
          return fallback;
        }
      }
      return val;
    }
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  setJSON(key, value) {
    if (this._bridge) {
      this._cache[key] = value;
      this._persistDesktop();
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }
}

export const storage = new StorageAdapter();
