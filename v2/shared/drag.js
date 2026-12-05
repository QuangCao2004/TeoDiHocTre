/**
 * Pointer-based draggable helper with stage/axis bounds and automatic cleanup via ctx.on.
 */

function clamp(val, min, max) {
  if (typeof min === 'number' && val < min) return min;
  if (typeof max === 'number' && val > max) return max;
  return val;
}

/**
 * Make an overlay element draggable via Pointer Events.
 * @param {object} ctx Level context
 * @param {HTMLElement} el Target element
 * @param {object} [options]
 * @param {{ minX?: number, maxX?: number, minY?: number, maxY?: number }} [options.bounds]
 * @param {() => boolean} [options.canDrag]
 * @param {(state: { dx: number, dy: number, event: PointerEvent }) => void} [options.onStart]
 * @param {(state: { dx: number, dy: number, distance: number, event: PointerEvent }) => void} [options.onMove]
 * @param {(state: { dx: number, dy: number, distance: number, event: PointerEvent }) => void} [options.onEnd]
 */
export function makeDraggable(ctx, el, { bounds = {}, canDrag = null, onStart = null, onMove = null, onEnd = null } = {}) {
  let dragStart = null;
  let dx = 0;
  let dy = 0;

  el.classList.add('v2-draggable');

  const applyTransform = () => {
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  ctx.on(el, 'pointerdown', e => {
    if (ctx.isFinished() || (canDrag && !canDrag(e))) return;
    e.stopPropagation();
    el.setPointerCapture?.(e.pointerId);
    dragStart = { x: e.clientX - dx, y: e.clientY - dy };
    onStart?.({ dx, dy, event: e });
  });

  ctx.on(el, 'pointermove', e => {
    if (!dragStart || ctx.isFinished() || (canDrag && !canDrag(e))) return;
    dx = clamp(e.clientX - dragStart.x, bounds.minX, bounds.maxX);
    dy = clamp(e.clientY - dragStart.y, bounds.minY, bounds.maxY);
    applyTransform();
    onMove?.({ dx, dy, distance: Math.hypot(dx, dy), event: e });
  });

  const finishDrag = e => {
    if (!dragStart) return;
    dragStart = null;
    onEnd?.({ dx, dy, distance: Math.hypot(dx, dy), event: e });
  };

  ctx.on(el, 'pointerup', finishDrag);
  ctx.on(el, 'pointercancel', finishDrag);

  return {
    getOffset: () => ({ dx, dy }),
    reset: () => {
      dragStart = null;
      dx = 0;
      dy = 0;
      el.style.transform = '';
    }
  };
}
