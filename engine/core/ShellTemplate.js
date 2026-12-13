import { t, pick } from './i18n.js';

/**
 * Escapes HTML special characters and preserves line breaks as `<br>`.
 */
export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br>');
}

/**
 * Builds the root DOM shell HTML for `GameEngine.mount()`.
 */
export function buildStageShellHtml({ menuConfig, title, muted, debugEnabled }) {
  const version = escapeHtml(menuConfig?.version || 'P2.4.0');
  const contact = menuConfig?.contact;

  return `
      <div class="tk-stage">
        <div class="tk-backdrop"></div>
        <div class="tk-actors-layer"></div>

        <div class="tk-debug-box ${debugEnabled ? 'show' : ''}"></div>

        <div class="tk-nav-group">
          <button type="button" class="tk-btn tk-btn-util tk-nav-toggle" title="${t('nav.collapse')}" aria-expanded="true">▲</button>
          <div class="tk-nav-items">
            ${menuConfig?.enabled ? `<button type="button" class="tk-btn tk-btn-menu" title="${t('nav.menuTitle')}">${t('nav.menuBtn')}</button>` : ''}
            <button type="button" class="tk-btn tk-btn-levels" title="${t('nav.levelsTitle')}">${t('nav.levelsBtn')}</button>
            <button type="button" class="tk-btn tk-btn-restart" title="${t('nav.restartTitle')}">${t('nav.restartBtn')}</button>
          </div>
        </div>

        <div class="tk-banner">
          <div class="tk-banner-mission">
            <span class="tk-level-title"></span>
            <span class="tk-level-hint"></span>
          </div>
          <div class="tk-banner-utils">
            <button type="button" class="tk-btn tk-btn-util tk-btn-mute" title="${t('banner.muteTitle')}">${muted ? '🔇' : '🔊'}</button>
            <button type="button" class="tk-btn tk-btn-util tk-btn-debug" title="${t('banner.debugTitle')}">🐞</button>
          </div>
        </div>

        <div class="tk-hud-badge" style="display:none;"></div>
        <div class="tk-hint-root" style="display:none;">
          <button type="button" class="tk-hint-btn" title="${t('hint.btnTitle')}" aria-label="${t('hint.btnAria')}">
            <span class="tk-hint-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.65c.78.64 1.3 1.48 1.52 2.35h4.56c.22-.87.74-1.71 1.52-2.35A6 6 0 0 0 12 3Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span class="tk-hint-text">${t('hint.label')}</span>
            <span class="tk-hint-badge"></span>
          </button>
          <div class="tk-hint-popover" role="dialog" aria-label="${t('hint.popoverAria')}">
            <div class="tk-hint-popover-header">
              <span class="tk-hint-popover-title">${t('hint.popoverHeader')}</span>
              <button type="button" class="tk-hint-close" aria-label="${t('hint.closeAria')}">✖</button>
            </div>
            <div class="tk-hint-list"></div>
            <div class="tk-hint-footer"></div>
          </div>
        </div>
        <div class="tk-hint-pointers"></div>
        <div class="tk-continue-prompt">${t('continue.prompt')}</div>

        <div class="tk-main-menu">
          <div class="tk-menu-bg" aria-hidden="true">
            <svg class="tk-menu-bg-svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
              <!-- Morning sunbeams -->
              <g class="tk-menu-sun" transform="translate(150, 128)">
                <g class="tk-menu-sunrays" stroke="rgba(254, 240, 138, 0.32)" stroke-width="18" stroke-linecap="round">
                  <line x1="0" y1="-112" x2="0" y2="-76" />
                  <line x1="0" y1="76" x2="0" y2="112" />
                  <line x1="-112" y1="0" x2="-76" y2="0" />
                  <line x1="76" y1="0" x2="112" y2="0" />
                  <line x1="-79" y1="-79" x2="-54" y2="-54" />
                  <line x1="54" y1="54" x2="79" y2="79" />
                  <line x1="79" y1="-79" x2="54" y2="-54" />
                  <line x1="-54" y1="54" x2="-79" y2="79" />
                </g>
                <circle r="56" fill="#fef08a" opacity="0.45" />
                <circle r="40" fill="#fde047" stroke="#f59e0b" stroke-width="4" />
              </g>
              <!-- Drifting clouds -->
              <g class="tk-menu-cloud tk-menu-cloud-a" fill="#ffffff" opacity="0.9">
                <path d="M90 120 h110 a24 24 0 0 0 -8 -46 a32 32 0 0 0 -58 -10 a22 22 0 0 0 -36 18 a20 20 0 0 0 -8 38 Z" />
              </g>
              <g class="tk-menu-cloud tk-menu-cloud-b" fill="#ffffff" opacity="0.82">
                <path d="M880 150 h130 a26 26 0 0 0 -10 -50 a36 36 0 0 0 -64 -12 a24 24 0 0 0 -46 18 a22 22 0 0 0 -10 44 Z" />
              </g>
              <g class="tk-menu-cloud tk-menu-cloud-c" fill="#ffffff" opacity="0.7">
                <path d="M460 88 h92 a19 19 0 0 0 -6 -36 a26 26 0 0 0 -48 -8 a18 18 0 0 0 -30 14 a16 16 0 0 0 -8 30 Z" />
              </g>
              <!-- Birds -->
              <g fill="none" stroke="rgba(15, 23, 42, 0.32)" stroke-width="3" stroke-linecap="round">
                <path d="M980 218 q10 -10 20 0 q10 -10 20 0" />
                <path d="M1038 196 q8 -8 16 0 q8 -8 16 0" />
                <path d="M292 220 q9 -9 18 0 q9 -9 18 0" />
              </g>
              <!-- Distant hills & lawn -->
              <path d="M0 530 Q260 460 540 520 T1060 505 T1280 535 V720 H0 Z" fill="#6ee7b7" opacity="0.55" />
              <rect x="0" y="532" width="1280" height="188" fill="#4ade80" />
              <rect x="0" y="532" width="1280" height="10" fill="#22c55e" opacity="0.55" />
              <!-- Subtle distant school fence silhouette -->
              <g fill="rgba(15, 23, 42, 0.1)" transform="translate(0, 488)">
                <rect x="0" y="34" width="1280" height="10" />
                <rect x="70" y="6" width="10" height="38" rx="4" />
                <rect x="115" y="6" width="10" height="38" rx="4" />
                <rect x="160" y="6" width="10" height="38" rx="4" />
                <rect x="205" y="6" width="10" height="38" rx="4" />
                <rect x="1055" y="6" width="10" height="38" rx="4" />
                <rect x="1100" y="6" width="10" height="38" rx="4" />
                <rect x="1145" y="6" width="10" height="38" rx="4" />
                <rect x="1190" y="6" width="10" height="38" rx="4" />
              </g>
              <!-- Stylized trees on sides -->
              <g opacity="0.88">
                <rect x="128" y="486" width="18" height="58" rx="4" fill="#92400e" stroke="#0f172a" stroke-width="3" />
                <circle cx="137" cy="462" r="42" fill="#22c55e" stroke="#0f172a" stroke-width="3.5" />
                <circle cx="112" cy="472" r="28" fill="#16a34a" stroke="#0f172a" stroke-width="3" />
                <circle cx="162" cy="472" r="26" fill="#4ade80" stroke="#0f172a" stroke-width="3" />
              </g>
              <g opacity="0.88">
                <rect x="1126" y="482" width="18" height="62" rx="4" fill="#92400e" stroke="#0f172a" stroke-width="3" />
                <circle cx="1135" cy="458" r="44" fill="#22c55e" stroke="#0f172a" stroke-width="3.5" />
                <circle cx="1108" cy="468" r="28" fill="#4ade80" stroke="#0f172a" stroke-width="3" />
                <circle cx="1162" cy="468" r="28" fill="#16a34a" stroke="#0f172a" stroke-width="3" />
              </g>
            </svg>
          </div>
          <div class="tk-menu-card">
            <div class="tk-menu-kicker">${escapeHtml(pick(menuConfig?.kicker) || t('menu.defaultKicker'))}</div>
            <h1 class="tk-menu-title">${escapeHtml(pick(menuConfig?.title) || title)}</h1>
            <p class="tk-menu-subtitle">${escapeHtml(pick(menuConfig?.subtitle) || t('menu.defaultSubtitle'))}</p>
            <div class="tk-menu-cast"></div>
            <div class="tk-menu-progress"></div>
            <div class="tk-menu-actions">
              <button type="button" class="tk-btn tk-btn-primary tk-menu-btn-main tk-menu-play">${t('menu.play')}</button>
              <div class="tk-menu-secondary-row">
                <button type="button" class="tk-btn tk-menu-levels">${t('menu.levels')}</button>
                <button type="button" class="tk-btn tk-menu-achievements">${t('menu.achievements')}</button>
              </div>
              <div class="tk-menu-sub-actions">
                <button type="button" class="tk-btn tk-menu-characters">${t('menu.characters')}</button>
                <button type="button" class="tk-btn tk-menu-settings">${t('menu.settings')}</button>
                <button type="button" class="tk-btn tk-menu-guide">${t('menu.guide')}</button>
                <button type="button" class="tk-btn tk-menu-update">${t('menu.update')}</button>
                <button type="button" class="tk-btn tk-menu-credit">${t('menu.credit')}</button>
                <button type="button" class="tk-btn tk-menu-changelog">${t('menu.changelog')}</button>
              </div>
            </div>
          </div>
          ${contact ? `
          <div class="tk-menu-contact">
            <span class="tk-contact-label">${t('menu.contactLabel')}</span>
            ${contact.discord ? `
            <button type="button" class="tk-contact-pill tk-contact-discord" data-copy="${escapeHtml(contact.discord)}" title="${t('menu.discordTitle', { val: escapeHtml(contact.discord) })}">
              <span class="tk-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.32 4.37a19.8 19.8 0 0 0-4.9-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.27 18.27 0 0 0-5.46 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.9 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 6 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.22-2a.08.08 0 0 0-.04-.1 13.1 13.1 0 0 1-1.87-.9.08.08 0 0 1-.01-.12c.13-.1.25-.2.37-.3a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.3a.08.08 0 0 1 0 .12c-.6.35-1.22.65-1.88.9a.08.08 0 0 0-.04.1c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.83 19.83 0 0 0 6.01-3.03.08.08 0 0 0 .03-.05c.5-5.18-.84-9.68-3.55-13.67a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z"/>
                </svg>
              </span>
              <span class="tk-contact-text">${escapeHtml(contact.discord)}</span>
            </button>` : ''}
            ${contact.email ? `
            <a class="tk-contact-pill tk-contact-email" href="mailto:${escapeHtml(contact.email)}" data-copy="${escapeHtml(contact.email)}" title="${t('menu.emailTitle', { val: escapeHtml(contact.email) })}">
              <span class="tk-contact-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="4" width="20" height="16" rx="3"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </span>
              <span class="tk-contact-text">${escapeHtml(contact.email)}</span>
            </a>` : ''}
          </div>` : ''}
          <button type="button" class="tk-menu-version" title="${t('menu.versionTitle')}">${t('menu.versionLabel', { ver: version })}</button>
        </div>

        <div class="tk-modal tk-result-modal">
          <div class="tk-modal-card">
            <h2 class="tk-modal-title"></h2>
            <p class="tk-modal-desc"></p>
            <div class="tk-modal-actions">
              <button type="button" class="tk-btn tk-modal-levels">${t('result.levels')}</button>
              <button type="button" class="tk-btn tk-btn-primary tk-modal-retry">${t('result.retry')}</button>
              <button type="button" class="tk-btn tk-btn-primary tk-modal-credits" style="display:none;">${t('result.watchCredits')}</button>
              <button type="button" class="tk-btn tk-btn-success tk-modal-next" style="display:none;">${t('result.next')}</button>
            </div>
          </div>
        </div>

        <div class="tk-modal tk-level-select-modal">
          <div class="tk-modal-card tk-level-select-card">
            <div class="tk-level-select-header">
              <h2 class="tk-levels-modal-title">🗺️ ${escapeHtml(title)}</h2>
              <button type="button" class="tk-btn tk-close-levels">${t('levels.close')}</button>
            </div>
            <div class="tk-level-grid"></div>
            <div class="tk-level-pager">
              <button type="button" class="tk-btn tk-level-prev">◀</button>
              <span class="tk-level-page-info"></span>
              <button type="button" class="tk-btn tk-level-next">▶</button>
            </div>
          </div>
        </div>

        <div class="tk-modal tk-characters-modal">
          <div class="tk-modal-card tk-characters-card">
            <div class="tk-level-select-header">
              <h2 class="tk-chars-modal-title">${t('chars.title')}</h2>
              <button type="button" class="tk-btn tk-close-characters">${t('chars.close')}</button>
            </div>
            <div class="tk-char-grid"></div>
          </div>
        </div>

        <div class="tk-modal tk-settings-modal">
          <div class="tk-modal-card tk-settings-card">
            <div class="tk-level-select-header">
              <h2 class="tk-settings-modal-title">${t('settings.title')}</h2>
              <button type="button" class="tk-btn tk-close-settings">${t('settings.close')}</button>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label tk-setting-lang-label">${t('settings.langLabel')}</div>
                <div class="tk-setting-sub tk-setting-lang-sub">${t('settings.langSub')}</div>
              </div>
              <div class="tk-lang-switch" role="group" aria-label="Language">
                <button type="button" class="tk-btn tk-lang-btn" data-lang="vi">🇻🇳 Tiếng Việt</button>
                <button type="button" class="tk-btn tk-lang-btn" data-lang="en">🇬🇧 English</button>
              </div>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label tk-setting-sfx-label">${t('settings.sfxLabel')}</div>
                <div class="tk-setting-sub tk-setting-sfx-sub">${t('settings.sfxSub')}</div>
              </div>
              <button type="button" class="tk-btn tk-setting-mute-toggle"></button>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label tk-setting-vol-label">${t('settings.volLabel')}</div>
                <div class="tk-setting-sub tk-setting-vol-sub">${t('settings.volSub')}</div>
              </div>
              <div class="tk-volume-wrap">
                <input type="range" class="tk-volume-slider" min="0" max="100" step="5" />
                <span class="tk-volume-val">100%</span>
              </div>
            </div>
            <div class="tk-setting-row">
              <div>
                <div class="tk-setting-label tk-setting-save-label">${t('settings.saveLabel')}</div>
                <div class="tk-setting-sub tk-setting-save-sub">${t('settings.saveSub')}</div>
              </div>
              <div class="tk-save-actions">
                <button type="button" class="tk-btn tk-setting-export-save">${t('settings.exportSave')}</button>
                <button type="button" class="tk-btn tk-setting-import-save">${t('settings.importSave')}</button>
                <input type="file" class="tk-save-file-input" accept=".json,application/json" hidden />
              </div>
            </div>
            <div class="tk-save-status" role="status" aria-live="polite"></div>
            <div style="display:flex; justify-content:center; margin-top:10px;">
              <button type="button" class="tk-btn tk-btn-primary tk-setting-test-sfx">${t('settings.testSfx')}</button>
            </div>
            <p class="tk-setting-note">${t('settings.note')}</p>
          </div>
        </div>

        <div class="tk-modal tk-guide-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-guide-modal-title">${t('guide.title')}</h2>
              <button type="button" class="tk-btn tk-close-guide">${t('guide.close')}</button>
            </div>
            <div class="tk-info-list tk-guide-list"></div>
          </div>
        </div>

        <div class="tk-modal tk-update-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-update-modal-title">${t('update.title', { ver: version })}</h2>
              <button type="button" class="tk-btn tk-close-update">${t('update.close')}</button>
            </div>
            <div class="tk-info-list tk-update-list"></div>
          </div>
        </div>

        <div class="tk-modal tk-credit-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-credit-modal-title">${t('credit.title')}</h2>
              <button type="button" class="tk-btn tk-close-credit">${t('credit.close')}</button>
            </div>
            <div class="tk-info-list tk-credit-list"></div>
          </div>
        </div>

        <div class="tk-modal tk-changelog-modal">
          <div class="tk-modal-card tk-info-card">
            <div class="tk-level-select-header">
              <h2 class="tk-changelog-modal-title">${t('changelog.title')}</h2>
              <button type="button" class="tk-btn tk-close-changelog">${t('changelog.close')}</button>
            </div>
            <div class="tk-info-list tk-changelog-list"></div>
          </div>
        </div>

        <div class="tk-modal tk-achievements-modal">
          <div class="tk-modal-card tk-achievements-card">
            <div class="tk-level-select-header">
              <h2 class="tk-achievements-modal-title">${t('ach.title')}</h2>
              <button type="button" class="tk-btn tk-close-achievements">${t('ach.close')}</button>
            </div>
            <div class="tk-ach-summary"></div>
            <div class="tk-ach-grid"></div>
          </div>
        </div>

        <div class="tk-achievement-toast-wrap" aria-live="polite"></div>
      </div>

      <div class="tk-desktop-blocker" role="dialog" aria-modal="true" aria-labelledby="tk-desktop-blocker-title">
        <div class="tk-desktop-blocker-card">
          <div class="tk-desktop-blocker-icon" aria-hidden="true">🖥️🖱️⌨️</div>
          <h2 id="tk-desktop-blocker-title" class="tk-desktop-blocker-title">${t('blocker.title')}</h2>
          <p class="tk-desktop-blocker-desc">${t('blocker.desc')}</p>
          <div class="tk-desktop-blocker-actions">
            <button type="button" class="tk-btn tk-btn-primary tk-desktop-blocker-dismiss">${t('blocker.dismiss')}</button>
          </div>
        </div>
      </div>
    `;
}

/**
 * Updates localized text labels, attributes, and active language buttons in the shell DOM.
 */
export function syncShellLocalization(rootEl, { title, version, lang }) {
  const navGroup = rootEl.querySelector('.tk-nav-group');
  const collapsed = navGroup?.classList.contains('collapsed');

  const textEntries = [
    ['.tk-btn-menu', t('nav.menuBtn')],
    ['.tk-btn-levels', t('nav.levelsBtn')],
    ['.tk-btn-restart', t('nav.restartBtn')],
    ['.tk-continue-prompt', t('continue.prompt')],
    ['.tk-modal-levels', t('result.levels')],
    ['.tk-modal-credits', t('result.watchCredits')],
    ['.tk-modal-next', t('result.next')],
    ['.tk-levels-modal-title', `🗺️ ${title}`],
    ['.tk-close-levels', t('levels.close')],
    ['.tk-chars-modal-title', t('chars.title')],
    ['.tk-close-characters', t('chars.close')],
    ['.tk-settings-modal-title', t('settings.title')],
    ['.tk-close-settings', t('settings.close')],
    ['.tk-setting-lang-label', t('settings.langLabel')],
    ['.tk-setting-lang-sub', t('settings.langSub')],
    ['.tk-setting-sfx-label', t('settings.sfxLabel')],
    ['.tk-setting-sfx-sub', t('settings.sfxSub')],
    ['.tk-setting-vol-label', t('settings.volLabel')],
    ['.tk-setting-vol-sub', t('settings.volSub')],
    ['.tk-setting-save-label', t('settings.saveLabel')],
    ['.tk-setting-save-sub', t('settings.saveSub')],
    ['.tk-setting-export-save', t('settings.exportSave')],
    ['.tk-setting-import-save', t('settings.importSave')],
    ['.tk-setting-test-sfx', t('settings.testSfx')],
    ['.tk-setting-note', t('settings.note')],
    ['.tk-guide-modal-title', t('guide.title')],
    ['.tk-close-guide', t('guide.close')],
    ['.tk-update-modal-title', t('update.title', { ver: version })],
    ['.tk-close-update', t('update.close')],
    ['.tk-credit-modal-title', t('credit.title')],
    ['.tk-close-credit', t('credit.close')],
    ['.tk-changelog-modal-title', t('changelog.title')],
    ['.tk-close-changelog', t('changelog.close')],
    ['.tk-achievements-modal-title', t('ach.title')],
    ['.tk-close-achievements', t('ach.close')],
    ['.tk-desktop-blocker-title', t('blocker.title')],
    ['.tk-desktop-blocker-desc', t('blocker.desc')],
    ['.tk-desktop-blocker-dismiss', t('blocker.dismiss')]
  ];
  textEntries.forEach(([sel, val]) => {
    const el = rootEl.querySelector(sel);
    if (el) el.textContent = val;
  });

  const attrEntries = [
    ['.tk-nav-toggle', 'title', collapsed ? t('nav.expand') : t('nav.collapse')],
    ['.tk-btn-menu', 'title', t('nav.menuTitle')],
    ['.tk-btn-levels', 'title', t('nav.levelsTitle')],
    ['.tk-btn-restart', 'title', t('nav.restartTitle')],
    ['.tk-btn-mute', 'title', t('banner.muteTitle')],
    ['.tk-btn-debug', 'title', t('banner.debugTitle')],
    ['.tk-hint-btn', 'aria-label', t('hint.btnAria')],
    ['.tk-hint-popover', 'aria-label', t('hint.popoverAria')],
    ['.tk-hint-close', 'aria-label', t('hint.closeAria')]
  ];
  attrEntries.forEach(([sel, attr, val]) => {
    const el = rootEl.querySelector(sel);
    if (el) el.setAttribute(attr, val);
  });

  rootEl.querySelectorAll('.tk-lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}
