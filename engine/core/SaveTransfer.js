const LEGACY_ID_MAP = {
  level1: 'level_1',
  level4: 'level_4'
};

/**
 * Builds a Desktop-compatible `save.json` payload from current engine/storage state.
 */
export function buildSavePayload({ storageKey, completedIds, achievementStorageKey, achievementIds, lang, sfx }) {
  const payload = {
    [storageKey]: [...completedIds],
    trollkit_lang: lang,
    trollkit_sfx_muted: String(Boolean(sfx.muted)),
    trollkit_sfx_volume: String(sfx.volume)
  };
  if (achievementStorageKey && achievementIds) {
    payload[achievementStorageKey] = [...achievementIds];
  }
  return payload;
}

/**
 * Triggers a browser/Electron download for the given save payload.
 */
export function downloadSaveFile(payload, filename = 'save.json') {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Parses and validates an imported `save.json` text against known keys and registered level IDs.
 */
export function parseAndValidateSave(
  rawText,
  { storageKey, validLevelIds, achievementStorageKey, validAchievementIds }
) {
  let parsed;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, reason: 'invalid_json' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, reason: 'invalid_root' };
  }

  const hasCompleted = Object.prototype.hasOwnProperty.call(parsed, storageKey);
  const hasAchievements =
    Boolean(achievementStorageKey) &&
    Object.prototype.hasOwnProperty.call(parsed, achievementStorageKey);
  const hasLang = Object.prototype.hasOwnProperty.call(parsed, 'trollkit_lang');
  const hasMuted = Object.prototype.hasOwnProperty.call(parsed, 'trollkit_sfx_muted');
  const hasVolume = Object.prototype.hasOwnProperty.call(parsed, 'trollkit_sfx_volume');

  if (!hasCompleted && !hasAchievements && !hasLang && !hasMuted && !hasVolume) {
    return { ok: false, reason: 'no_recognized_keys' };
  }

  let completedIds = null;
  if (hasCompleted) {
    let rawList = parsed[storageKey];
    if (typeof rawList === 'string') {
      try {
        rawList = JSON.parse(rawList);
      } catch {
        return { ok: false, reason: 'invalid_completed' };
      }
    }
    if (!Array.isArray(rawList) || rawList.some(id => typeof id !== 'string')) {
      return { ok: false, reason: 'invalid_completed' };
    }
    const deduped = new Set();
    for (const rawId of rawList) {
      const normalized = LEGACY_ID_MAP[rawId] || rawId;
      if (!validLevelIds || validLevelIds.has(normalized)) {
        deduped.add(normalized);
      }
    }
    completedIds = [...deduped];
  }

  let achievementIds = null;
  if (hasAchievements) {
    let rawAch = parsed[achievementStorageKey];
    if (typeof rawAch === 'string') {
      try {
        rawAch = JSON.parse(rawAch);
      } catch {
        return { ok: false, reason: 'invalid_achievements' };
      }
    }
    if (!Array.isArray(rawAch) || rawAch.some(id => typeof id !== 'string')) {
      return { ok: false, reason: 'invalid_achievements' };
    }
    const dedupedAch = new Set();
    for (const rawId of rawAch) {
      if (!validAchievementIds || validAchievementIds.size === 0 || validAchievementIds.has(rawId)) {
        dedupedAch.add(rawId);
      }
    }
    achievementIds = [...dedupedAch];
  }

  let lang = null;
  if (hasLang) {
    if (parsed.trollkit_lang !== 'vi' && parsed.trollkit_lang !== 'en') {
      return { ok: false, reason: 'invalid_lang' };
    }
    lang = parsed.trollkit_lang;
  }

  let muted = null;
  if (hasMuted) {
    const rawMuted = parsed.trollkit_sfx_muted;
    if (typeof rawMuted === 'boolean') {
      muted = rawMuted;
    } else if (rawMuted === 'true' || rawMuted === 'false') {
      muted = rawMuted === 'true';
    } else {
      return { ok: false, reason: 'invalid_muted' };
    }
  }

  let volume = null;
  if (hasVolume) {
    const num = Number(parsed.trollkit_sfx_volume);
    if (!Number.isFinite(num) || num < 0 || num > 1) {
      return { ok: false, reason: 'invalid_volume' };
    }
    volume = num;
  }

  return {
    ok: true,
    data: {
      hasCompleted,
      completedIds,
      hasAchievements,
      achievementIds,
      hasLang,
      lang,
      hasMuted,
      muted,
      hasVolume,
      volume
    }
  };
}
