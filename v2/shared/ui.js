/**
 * Shared UI component builders for TrollKit v2 levels (buttons, modals).
 */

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
    setState: (text, { left = false, streetReturn = false } = {}) => {
      btn.textContent = text;
      btn.classList.toggle('is-left', Boolean(left));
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
