import { t, pick } from './i18n.js';
import { escapeHtml } from './ShellTemplate.js';

/**
 * Renders the How-to-Play guide modal body.
 */
export function renderGuideContent(guideModalEl) {
  const list = guideModalEl?.querySelector('.tk-guide-list');
  if (!list) return;
  list.innerHTML = `
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.goalTitle')}</div>
        <p>${t('guide.goalBody')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.interactTitle')}</div>
        <p>${t('guide.interactBody')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.invTitle')}</div>
        <p>${t('guide.invBodyHtml')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('guide.hintTitle')}</div>
        <p>${t('guide.hintBodyHtml')}</p>
      </div>
      <div class="tk-info-box tk-info-warn">
        <div class="tk-info-title">${t('guide.mobileTitle')}</div>
        <p>${t('guide.mobileBodyHtml')}</p>
      </div>
      <div class="tk-info-box tk-info-warn">
        <div class="tk-info-title">${t('guide.foxTitle')}</div>
        <p>${t('guide.foxBody')}</p>
      </div>
    `;
}

/**
 * Renders the Update info modal body.
 */
export function renderUpdateContent(updateModalEl) {
  const list = updateModalEl?.querySelector('.tk-update-list');
  if (!list) return;
  list.innerHTML = `
      <div class="tk-info-box">
        <div class="tk-info-title">${t('update.webTitle')}</div>
        <p>${t('update.webBodyHtml')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('update.localTitle')}</div>
        <p>${t('update.localBodyHtml')}</p>
      </div>
    `;
}

/**
 * Renders the Credits modal body.
 */
export function renderCreditContent(creditModalEl, menuConfig, { onWatchCredits } = {}) {
  const list = creditModalEl?.querySelector('.tk-credit-list');
  if (!list) return;
  const c = menuConfig?.contact || {};
  const contact = [
    c.discord ? `Discord: <code>${escapeHtml(c.discord)}</code>` : '',
    c.email ? `Email: <code>${escapeHtml(c.email)}</code>` : ''
  ]
    .filter(Boolean)
    .join('<br>');

  list.innerHTML = `
      <div class="tk-info-box">
        <div class="tk-info-title">${t('credit.authorTitle')}</div>
        <p>${t('credit.authorBodyHtml')}</p>
      </div>
      <div class="tk-info-box">
        <div class="tk-info-title">${t('credit.assetsTitle')}</div>
        <p>${t('credit.assetsBodyHtml')}</p>
      </div>
      ${contact ? `<div class="tk-info-box">
        <div class="tk-info-title">${t('credit.contactTitle')}</div>
        <p>${contact}</p>
      </div>` : ''}
      <div class="tk-info-box">
        <div class="tk-info-title">${t('credit.thanksTitle')}</div>
        <p>${t('credit.thanksBody')}</p>
      </div>
      ${onWatchCredits ? `<div class="tk-credit-watch-wrap">
        <button type="button" class="tk-btn tk-btn-primary tk-credit-watch-btn">${t('credit.watchEndCredits')}</button>
      </div>` : ''}
    `;

  if (onWatchCredits) {
    list.querySelector('.tk-credit-watch-btn')?.addEventListener('click', () => {
      onWatchCredits();
    });
  }
}

/**
 * Renders the Changelog modal body.
 */
export function renderChangelogContent(changelogModalEl, menuConfig) {
  const list = changelogModalEl?.querySelector('.tk-changelog-list');
  if (!list) return;
  const entries = menuConfig?.changelog || [];
  list.innerHTML =
    entries
      .map(
        e => `
      <div class="tk-info-box">
        <div class="tk-info-title">${escapeHtml(e.version)}${e.date ? ` — ${escapeHtml(e.date)}` : ''}</div>
        <p>${(pick(e.items) || []).map(i => '• ' + escapeHtml(i)).join('<br>')}</p>
      </div>
    `
      )
      .join('') || `<div class="tk-info-box"><p>${t('changelog.empty')}</p></div>`;
}

/**
 * Populates and opens the Character Gallery modal.
 */
export function renderCharactersModal(charactersModalEl, { menuConfig, actors, sfx }) {
  const grid = charactersModalEl?.querySelector('.tk-char-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const entries =
    menuConfig?.characters ||
    [...actors.keys()].map(actorId => ({
      actorId,
      name: actorId,
      role: t('chars.defaultRole'),
      desc: ''
    }));

  entries.forEach(entry => {
    const bp = actors.get(entry.actorId);
    if (!bp) return;

    const card = document.createElement('div');
    card.className = `tk-char-card${entry.mystery ? ' tk-char-mystery' : ''}`;
    const moodKeys =
      !entry.mystery && bp.moods
        ? Object.keys(bp.moods).filter(k => bp.moods[k]?.faceId)
        : [];
    let moodIdx = Math.max(0, moodKeys.indexOf(bp.defaultMood));

    const charRole = pick(entry.role) || t('chars.defaultRole');
    const charName = pick(entry.name);
    const charDesc = pick(entry.desc) || '';

    card.innerHTML = `
      <div class="tk-char-sprite">${bp.svg || ''}</div>
      <span class="tk-char-role">${escapeHtml(charRole)}</span>
      <h3 class="tk-char-name">${escapeHtml(charName)}</h3>
      <p class="tk-char-desc">${escapeHtml(charDesc)}</p>
      ${moodKeys.length > 1 ? `<span class="tk-char-mood-tip">${t('chars.moodTip')}</span>` : ''}
    `;

    if (moodKeys.length > 1) {
      card.addEventListener('click', () => {
        sfx.blip();
        moodIdx = (moodIdx + 1) % moodKeys.length;
        moodKeys.forEach(k => {
          const face = card.querySelector(`#${bp.moods[k].faceId}`);
          if (face) face.style.display = 'none';
        });
        const nextKey = moodKeys[moodIdx];
        const nextFace = card.querySelector(`#${bp.moods[nextKey].faceId}`);
        if (nextFace) nextFace.style.display = 'block';
        if (bp.onMoodChange) bp.onMoodChange(card, nextKey, bp.moods[nextKey]);
      });
    }

    grid.appendChild(card);
  });

  charactersModalEl?.classList.add('show');
}
