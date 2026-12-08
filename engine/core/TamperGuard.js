import { t } from './i18n.js';

/**
 * DevTools Anti-Tamper Guard for TrollKit.
 * Detects DOM deletion, CSS/attribute hiding or editing, text tampering,
 * and injected stylesheets performed via Browser DevTools (Elements / Console),
 * while allowing legitimate engine and level interactions.
 */
export class TamperGuard {
  constructor({ rootEl, isTimelineBusy, isFinished, onTamper }) {
    this._rootEl = rootEl;
    this._isTimelineBusy = isTimelineBusy || (() => false);
    this._isFinished = isFinished || (() => false);
    this._onTamper = onTamper;

    this._paused = 0;
    this._enabled = true;
    this._active = false;
    this._triggered = false;

    this._lastInteractionAt = 0;
    this._lastResizeAt = 0;
    this._pointerDown = false;

    this._domObserver = null;
    this._headObserver = null;
    this._docObserver = null;
    this._sheetTimer = null;
    this._allowedStyleNodes = new Set();
    this._injectedNodes = [];

    this._boundEvents = [];
  }

  start() {
    if (!this._enabled || this._active || !this._rootEl) return;
    this._active = true;
    this._triggered = false;

    // Snapshot existing <style> / <link> nodes so we detect newly injected ones
    this._allowedStyleNodes = new Set(
      document.querySelectorAll('style, link[rel="stylesheet"]')
    );

    this._bindInteractionTrackers();
    this._startObservers();
  }

  setEnabled(enabled) {
    const next = Boolean(enabled);
    if (next === this._enabled) return;
    this._enabled = next;
    if (!next) {
      this.stop();
    } else {
      this.start();
    }
  }

  stop() {
    this._active = false;
    this._domObserver?.disconnect();
    this._domObserver = null;
    this._headObserver?.disconnect();
    this._headObserver = null;
    this._docObserver?.disconnect();
    this._docObserver = null;
    if (this._sheetTimer) {
      clearInterval(this._sheetTimer);
      this._sheetTimer = null;
    }
    this._boundEvents.forEach(({ target, type, fn, opts }) => {
      target.removeEventListener(type, fn, opts);
    });
    this._boundEvents = [];
  }

  reset() {
    this._triggered = false;
    // Remove any DevTools-injected <style> nodes we caught
    this._injectedNodes.forEach(node => {
      try {
        node.remove();
      } catch {}
    });
    this._injectedNodes = [];
    this._allowedStyleNodes = new Set(
      document.querySelectorAll('style, link[rel="stylesheet"]')
    );
  }

  allowStyleNode(node) {
    if (node) this._allowedStyleNodes.add(node);
  }

  disallowStyleNode(node) {
    if (node) this._allowedStyleNodes.delete(node);
  }

  /**
   * Temporarily pause tamper detection while the engine performs legitimate
   * lifecycle operations (mount, loadLevel, setScene, cleanup).
   */
  runTrusted(fn) {
    this._paused++;
    try {
      return fn();
    } finally {
      // Wait a microtask so queued MutationObserver records from this trusted block are flushed/ignored
      Promise.resolve().then(() => {
        if (this._domObserver) this._domObserver.takeRecords();
        this._paused = Math.max(0, this._paused - 1);
      });
    }
  }

  _bind(target, type, fn, opts = true) {
    target.addEventListener(type, fn, opts);
    this._boundEvents.push({ target, type, fn, opts });
  }

  _bindInteractionTrackers() {
    const markInteraction = e => {
      if (!e.isTrusted) return;
      if (e.type === 'keydown') {
        // Ignore DevTools shortcut keys so opening DevTools doesn't grant a grace window
        if (
          e.key === 'F12' ||
          ((e.ctrlKey || e.metaKey) && e.shiftKey && ['I', 'J', 'C', 'i', 'j', 'c'].includes(e.key))
        ) {
          return;
        }
      }
      this._lastInteractionAt = performance.now();
    };

    const onPointerDown = e => {
      if (!e.isTrusted) return;
      this._pointerDown = true;
      this._lastInteractionAt = performance.now();
    };

    const onPointerUp = e => {
      if (!e.isTrusted) return;
      this._pointerDown = false;
      this._lastInteractionAt = performance.now();
    };

    const onPointerMove = e => {
      if (!e.isTrusted || !this._pointerDown) return;
      this._lastInteractionAt = performance.now();
    };

    const onResize = () => {
      this._lastResizeAt = performance.now();
    };

    ['click', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'input', 'change', 'keydown'].forEach(
      evt => this._bind(this._rootEl, evt, markInteraction, true)
    );
    this._bind(this._rootEl, 'pointerdown', onPointerDown, true);
    this._bind(window, 'pointerup', onPointerUp, true);
    this._bind(window, 'pointermove', onPointerMove, true);
    this._bind(window, 'resize', onResize, false);
  }

  _isInGraceWindow() {
    const now = performance.now();
    return (
      this._pointerDown ||
      now - this._lastInteractionAt < 700 ||
      this._isTimelineBusy()
    );
  }

  _isResizeWindow() {
    return performance.now() - this._lastResizeAt < 400;
  }

  _isProtectedElement(node, parent = null) {
    if (!(node instanceof Element)) return false;
    if (
      node.matches?.(
        '.tk-stage, .tk-backdrop, .tk-actors-layer, .tk-actor, .tk-actor-visual, .tk-banner, .tk-nav-group, .tk-inventory, .tk-main-menu, .tk-menu-card, .tk-menu-actions, .tk-result-modal, .tk-level-select-modal, .tk-characters-modal, .tk-settings-modal, .tk-guide-modal, .tk-update-modal, #school-svg, #gate-group, #guardhouse'
      )
    ) {
      return true;
    }
    if (
      parent instanceof Element &&
      (parent.matches?.('.tk-backdrop, .tk-actor-visual') ||
        parent.closest?.('.tk-backdrop svg, .tk-actor-visual'))
    ) {
      return true;
    }
    if (
      node.querySelector?.(
        '.tk-stage, .tk-backdrop, .tk-actors-layer, .tk-actor, .tk-main-menu, .tk-menu-card, #school-svg, #gate-group, #guardhouse'
      )
    ) {
      return true;
    }
    return false;
  }

  _describeNode(node) {
    if (!(node instanceof Element)) return t('tamper.node.element');
    if (node.classList?.contains('tk-actor-principal')) return t('tamper.node.principal');
    if (node.classList?.contains('tk-actor-guard')) return t('tamper.node.guard');
    if (node.classList?.contains('tk-actor-teo')) return t('tamper.node.teo');
    if (node.classList?.contains('tk-actor')) return t('tamper.node.actor');
    if (node.id === 'gate-group' || node.closest?.('#gate-group')) return t('tamper.node.gate');
    if (node.id === 'guardhouse' || node.closest?.('#guardhouse')) return t('tamper.node.guardhouse');
    if (node.classList?.contains('tk-main-menu') || node.closest?.('.tk-main-menu')) {
      return t('tamper.node.menu');
    }
    if (node.classList?.contains('tk-stage')) return t('tamper.node.stage');
    if (node.classList?.contains('tk-backdrop') || node.tagName?.toLowerCase() === 'svg') {
      return t('tamper.node.scene');
    }
    if (node.id) return `#${node.id}`;
    return `<${node.tagName.toLowerCase()}>`;
  }

  _startObservers() {
    this._domObserver = new MutationObserver(mutations => {
      if (!this._active || this._paused > 0 || this._triggered || this._isFinished()) {
        return;
      }

      const inGrace = this._isInGraceWindow();
      const inResize = this._isResizeWindow();

      for (const m of mutations) {
        // Ignore debug box updates
        if (m.target instanceof Element && m.target.closest?.('.tk-debug-box')) {
          continue;
        }

        // 1. Element removal
        if (m.type === 'childList' && m.removedNodes.length > 0) {
          for (const removed of m.removedNodes) {
            if (!(removed instanceof Element)) continue;
            if (removed.closest?.('.tk-tamper-overlay')) continue;

            // Core protected elements are NEVER removed during active gameplay
            if (this._isProtectedElement(removed, m.target)) {
              this._trigger('delete', this._describeNode(removed));
              return;
            }

            // Any other element removed outside of a legitimate user interaction
            if (!inGrace) {
              this._trigger('delete', this._describeNode(removed));
              return;
            }
          }
        }

        // 2. Attribute / CSS style / class tampering
        if (m.type === 'attributes') {
          const target = m.target;
          if (!(target instanceof Element)) continue;
          if (target.closest?.('.tk-tamper-overlay')) continue;

          // Ignore harmless layout sync on window resize (only style position/size)
          if (inResize && m.attributeName === 'style') {
            const val = (target.getAttribute('style') || '').toLowerCase();
            if (
              !val.includes('display: none') &&
              !val.includes('display:none') &&
              !val.includes('visibility: hidden') &&
              !val.includes('visibility:hidden') &&
              !val.includes('opacity: 0') &&
              !val.includes('opacity:0')
            ) {
              continue;
            }
          }

          if (!inGrace) {
            const attr = m.attributeName || 'attribute';
            const styleVal =
              attr === 'style' ? (target.getAttribute('style') || '').toLowerCase() : '';
            const isHiding =
              attr === 'hidden' ||
              styleVal.includes('display: none') ||
              styleVal.includes('display:none') ||
              styleVal.includes('visibility: hidden') ||
              styleVal.includes('visibility:hidden') ||
              styleVal.includes('opacity: 0') ||
              styleVal.includes('opacity:0');

            this._trigger(isHiding ? 'hide' : 'edit', this._describeNode(target), attr);
            return;
          }
        }

        // 3. Direct text tampering in DevTools
        if (m.type === 'characterData' && !inGrace) {
          this._trigger('edit', this._describeNode(m.target.parentElement), 'text');
          return;
        }
      }
    });

    this._domObserver.observe(this._rootEl, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeOldValue: true,
      characterData: true
    });

    // Observe <head> and <body> for injected <style> / <link> tags
    this._headObserver = new MutationObserver(mutations => {
      if (!this._active || this._paused > 0 || this._triggered || this._isFinished()) {
        return;
      }
      for (const m of mutations) {
        for (const added of m.addedNodes) {
          if (!(added instanceof Element)) continue;
          const tag = added.tagName.toLowerCase();
          if (
            (tag === 'style' || (tag === 'link' && added.getAttribute('rel') === 'stylesheet')) &&
            !this._allowedStyleNodes.has(added)
          ) {
            this._injectedNodes.push(added);
            this._trigger('style_inject', t('tamper.node.injectedCss'));
            return;
          }
        }
      }
    });

    if (document.head) {
      this._headObserver.observe(document.head, { childList: true });
    }
    if (document.body) {
      this._headObserver.observe(document.body, { childList: true });
    }

    // Observe <html> and document itself in case someone nukes <body>, <head>, #game-root, or <html>!
    this._docObserver = new MutationObserver(mutations => {
      if (!this._active || this._paused > 0 || this._triggered || this._isFinished()) {
        return;
      }
      for (const m of mutations) {
        for (const removed of m.removedNodes) {
          if (!(removed instanceof Element)) continue;
          const tag = removed.tagName.toLowerCase();
          if (tag === 'html' || tag === 'body' || tag === 'head' || removed === this._rootEl) {
            this._trigger('nuke', `<${tag}>${removed.id ? '#' + removed.id : ''}`);
            return;
          }
        }
      }
    });
    this._docObserver.observe(document, { childList: true });
    if (document.documentElement) {
      this._docObserver.observe(document.documentElement, { childList: true });
    }
    if (document.body) {
      this._docObserver.observe(document.body, { childList: true });
    }

    // Periodic check for DevTools "inspector-stylesheet" (+ New Style Rule)
    this._sheetTimer = setInterval(() => {
      if (!this._active || this._paused > 0 || this._triggered || this._isFinished()) {
        return;
      }
      for (const sheet of document.styleSheets) {
        if (!sheet.href && sheet.ownerNode && !this._allowedStyleNodes.has(sheet.ownerNode)) {
          this._injectedNodes.push(sheet.ownerNode);
          this._trigger('style_inject', 'inspector-stylesheet');
          return;
        }
      }
    }, 900);
  }

  _trigger(kind, targetDesc, attr = '') {
    if (this._triggered) return;
    this._triggered = true;
    this._onTamper?.({ kind, targetDesc, attr });
  }
}
