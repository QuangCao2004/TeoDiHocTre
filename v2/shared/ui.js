/**
 * Shared UI component builders for TrollKit v2 levels (buttons, modals, BSOD, debug effects, passing bus).
 */
import { getBackdropMetrics, getElementStageRect } from './layout.js';

/**
 * Create a scene navigation button (#scene-switch-btn by default) attached to ctx.overlay.
 */
export function createSceneSwitchBtn(
  ctx,
  { id = 'scene-switch-btn', initialText = '', className = '', onClick = null } = {}
) {
  const btn = document.createElement('button');
  btn.id = id;
  btn.type = 'button';
  if (className) btn.className = className;
  btn.textContent = initialText;
  ctx.overlay(btn);

  if (typeof onClick === 'function') {
    ctx.on(btn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;
      onClick(e);
    });
  }

  return {
    el: btn,
    setState: (text, { left = false, right = false, streetReturn = false } = {}) => {
      btn.textContent = text;
      btn.classList.toggle('is-left', Boolean(left));
      btn.classList.toggle('is-right', Boolean(right));
      btn.classList.toggle('is-street-return', Boolean(streetReturn));
    }
  };
}

/**
 * Create a reusable modal overlay inheriting .v2-modal / .v2-card styles.
 */
export function createModal(
  ctx,
  {
    id = '',
    cardClass = '',
    headClass = '',
    bodyClass = '',
    title = '',
    closeLabel = null,
    closeId = '',
    bodyHtml = '',
    closeOnBackdrop = false,
    canClose = null,
    onClose = null
  } = {}
) {
  const modalEl = document.createElement('div');
  if (id) modalEl.id = id;
  modalEl.className = 'v2-modal';

  const resolvedClose = closeLabel || ctx.L('✖ Đóng', '✖ Close');
  const closeAttr = closeId ? `id="${closeId}"` : '';

  modalEl.innerHTML = `
    <div class="v2-card ${cardClass}">
      <div class="v2-card-head ${headClass}">
        <span class="v2-modal-title">${title}</span>
        <button type="button" ${closeAttr} class="tk-btn v2-modal-close">${resolvedClose}</button>
      </div>
      <div class="v2-card-body ${bodyClass}">${bodyHtml}</div>
    </div>
  `;

  ctx.overlay(modalEl);

  const cardEl = modalEl.querySelector('.v2-card');
  const bodyEl = modalEl.querySelector('.v2-card-body');
  const closeBtn = modalEl.querySelector('.v2-modal-close');

  const close = () => {
    modalEl.classList.remove('show');
    onClose?.();
  };

  const open = () => {
    modalEl.classList.add('show');
  };

  ctx.on(closeBtn, 'click', e => {
    e.stopPropagation();
    if (canClose && !canClose()) return;
    ctx.sfx.click();
    close();
  });

  if (closeOnBackdrop) {
    ctx.on(modalEl, 'click', e => {
      if (e.target === modalEl) {
        if (canClose && !canClose()) return;
        ctx.sfx.click();
        close();
      }
    });
  }

  ctx.onCleanup(() => {
    modalEl.classList.remove('show');
  });

  return {
    el: modalEl,
    cardEl,
    bodyEl,
    open,
    close,
    isOpen: () => modalEl.classList.contains('show')
  };
}

/**
 * Create a reusable Blue Screen of Death (BSOD) overlay (#bsod-overlay).
 */
export function createBsodOverlay(
  ctx,
  { sad = ':(', title = '', codeHtml = '', titleId = '', codeId = '' } = {}
) {
  const bsodEl = document.createElement('div');
  bsodEl.id = 'bsod-overlay';
  const titleAttr = titleId ? `id="${titleId}"` : '';
  const codeAttr = codeId ? `id="${codeId}"` : '';
  bsodEl.innerHTML = `
    <div class="bsod-sad">${sad}</div>
    <div class="bsod-title" ${titleAttr}>${title}</div>
    <div class="bsod-code" ${codeAttr}>${codeHtml}</div>
  `;
  ctx.overlay(bsodEl);

  const titleEl = bsodEl.querySelector('.bsod-title');
  const codeEl = bsodEl.querySelector('.bsod-code');

  ctx.onCleanup(() => {
    bsodEl.classList.remove('show');
  });

  return {
    el: bsodEl,
    titleEl,
    codeEl,
    show: (nextTitle = null, nextCodeHtml = null) => {
      if (nextTitle !== null && titleEl) titleEl.textContent = nextTitle;
      if (nextCodeHtml !== null && codeEl) codeEl.innerHTML = nextCodeHtml;
      bsodEl.classList.add('show');
    },
    hide: () => bsodEl.classList.remove('show'),
    isOpen: () => bsodEl.classList.contains('show')
  };
}

/**
 * Create and display a DevTools inspect highlight box (#debug-inspect-box) over a target or rect.
 */
export function showDebugInspectBox(
  ctx,
  { targetEl = null, rect = null, padding = 6, tagHtml = '' } = {}
) {
  const boxEl = document.createElement('div');
  boxEl.id = 'debug-inspect-box';

  const measured = rect || getElementStageRect(ctx.stageEl, targetEl);
  if (measured) {
    boxEl.style.left = `${Math.round(measured.left - padding)}px`;
    boxEl.style.top = `${Math.round(measured.top - padding)}px`;
    boxEl.style.width = `${Math.round(measured.width + padding * 2)}px`;
    boxEl.style.height = `${Math.round(measured.height + padding * 2)}px`;
  }
  if (tagHtml) {
    boxEl.innerHTML = `<span class="debug-inspect-tag">${tagHtml}</span>`;
  }
  ctx.overlay(boxEl);

  return {
    el: boxEl,
    triggerDelete: () => boxEl.classList.add('deleting'),
    getCenter: () => ({
      left: parseFloat(boxEl.style.left || '0') + parseFloat(boxEl.style.width || '0') / 2,
      top: parseFloat(boxEl.style.top || '0') + parseFloat(boxEl.style.height || '0') / 2
    })
  };
}

/**
 * Spawn a floating poof badge (.debug-poof-badge) at the center of an element or explicit coordinates.
 */
export function spawnPoofBadge(
  ctx,
  { targetEl = null, inspectBox = null, left = null, top = null, text = '💨 DELETED!' } = {}
) {
  const poof = document.createElement('div');
  poof.className = 'debug-poof-badge';
  poof.textContent = text;

  let x = left;
  let y = top;
  if ((x === null || y === null) && inspectBox?.getCenter) {
    const c = inspectBox.getCenter();
    x = c.left;
    y = c.top;
  } else if ((x === null || y === null) && targetEl) {
    const r = getElementStageRect(ctx.stageEl, targetEl);
    if (r) {
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
  }

  if (typeof x === 'number') poof.style.left = `${Math.round(x)}px`;
  if (typeof y === 'number') poof.style.top = `${Math.round(y)}px`;
  ctx.overlay(poof);
  return poof;
}

/**
 * Create the foreground Bus 08 layer used in opposite_street trap cutscenes (levels 41, 44, 47).
 */
export function createPassingBusFg(
  ctx,
  { id = 'm44-bus-fg', groupId = 'm44-passing-bus', routeLabel = '08 • P. TRỄ HỌC' } = {}
) {
  const busFgEl = document.createElement('div');
  busFgEl.id = id;
  busFgEl.innerHTML = `
    <svg viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <g id="${groupId}">
        <g stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85">
          <line x1="654" y1="572" x2="742" y2="572" />
          <line x1="668" y1="606" x2="778" y2="606" />
          <line x1="658" y1="648" x2="730" y2="648" />
        </g>
        <ellipse cx="425" cy="706" rx="235" ry="12" fill="rgba(15,23,42,0.45)" />
        <path d="M196 544 Q196 520 228 520 L634 520 Q652 520 652 538 L652 678 Q652 688 640 688 L204 688 Q192 688 192 676 Z" fill="#0284c7" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
        <rect x="195" y="616" width="454" height="32" fill="#f8fafc" />
        <rect x="195" y="644" width="454" height="10" fill="#facc15" />
        <rect x="210" y="530" width="136" height="24" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2" />
        <text x="278" y="546" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">${routeLabel}</text>
        <rect x="206" y="560" width="84" height="50" rx="5" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
        <rect x="302" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
        <rect x="396" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
        <rect x="490" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
        <rect x="584" y="560" width="54" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
        <rect x="192" y="656" width="14" height="14" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
        <g stroke="#0f172a" stroke-width="3.5">
          <circle cx="290" cy="686" r="24" fill="#1e293b" />
          <circle cx="290" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
          <circle cx="556" cy="686" r="24" fill="#1e293b" />
          <circle cx="556" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
        </g>
      </g>
    </svg>
  `;
  ctx.overlay(busFgEl);
  const groupEl = busFgEl.querySelector(`#${groupId}`);

  const sync = visible => {
    if (visible) {
      const m = getBackdropMetrics(ctx.stageEl);
      busFgEl.style.left = `${Math.round(m.offsetX)}px`;
      busFgEl.style.top = `${Math.round(m.offsetY)}px`;
      busFgEl.style.width = `${Math.round(1280 * m.scale)}px`;
      busFgEl.style.height = `${Math.round(720 * m.scale)}px`;
    } else {
      busFgEl.style.display = 'none';
    }
  };

  const reset = () => {
    busFgEl.style.display = 'none';
    groupEl?.classList.remove('bus-in', 'bus-out');
  };

  ctx.onCleanup(reset);

  return {
    el: busFgEl,
    groupEl,
    sync,
    reset,
    enter: () => {
      busFgEl.style.display = 'block';
      groupEl?.classList.remove('bus-out');
      void busFgEl.offsetWidth;
      groupEl?.classList.add('bus-in');
    },
    leave: () => {
      groupEl?.classList.remove('bus-in');
      groupEl?.classList.add('bus-out');
    }
  };
}
