/**
 * Shared responsive layout & backdrop coordinate helpers for TrollKit v2 levels.
 */

export function getBackdropMetrics(stageEl) {
  const w = stageEl.clientWidth || 1280;
  const h = stageEl.clientHeight || 720;
  const scale = Math.max(w / 1280, h / 720);
  const offsetX = (w - 1280 * scale) / 2;
  const offsetY = h - 720 * scale;
  return { w, h, scale, offsetX, offsetY };
}

export function worldToStage(stageEl, wx, wy) {
  const m = getBackdropMetrics(stageEl);
  return {
    x: m.offsetX + wx * m.scale,
    y: m.offsetY + wy * m.scale,
    scale: m.scale
  };
}

/**
 * Measure an element's bounding rect relative to the stage container.
 * @returns {{ left: number, top: number, width: number, height: number, stageRect: DOMRect, targetRect: DOMRect } | null}
 */
export function getElementStageRect(stageEl, targetEl) {
  if (!stageEl || !targetEl) return null;
  const stageRect = stageEl.getBoundingClientRect();
  const targetRect = targetEl.getBoundingClientRect();
  return {
    left: Math.round(targetRect.left - stageRect.left),
    top: Math.round(targetRect.top - stageRect.top),
    width: Math.round(targetRect.width),
    height: Math.round(targetRect.height),
    stageRect,
    targetRect
  };
}

/**
 * Bind a layout sync callback to both stage ResizeObserver and window resize,
 * with automatic cleanup when the level exits or restarts.
 */
export function observeStageLayout(ctx, syncFn) {
  if (typeof syncFn !== 'function') return () => {};
  ctx.on(window, 'resize', syncFn);
  let ro = null;
  if (typeof ResizeObserver !== 'undefined' && ctx.stageEl) {
    ro = new ResizeObserver(() => syncFn());
    ro.observe(ctx.stageEl);
    ctx.onCleanup(() => ro.disconnect());
  }
  return syncFn;
}
