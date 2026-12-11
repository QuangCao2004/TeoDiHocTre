/**
 * Cartoon SVG artwork for Level 73: Buffalo Grammar.
 * Namespaced IDs (`m73-*`) prevent SVG gradient/filter collisions.
 */

export function buildBuffaloSvg({ angry = false, index = 0 } = {}) {
  const gradId = `m73-buf-body-${index}-${angry ? 'a' : 'n'}`;
  const hornGradId = `m73-buf-horn-${index}-${angry ? 'a' : 'n'}`;
  const eyeColor = angry ? '#ef4444' : '#0f172a';
  const browStroke = angry
    ? '<path d="M84 44 L97 50 M120 44 L107 50" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>'
    : '<path d="M85 46 Q91 43 97 46 M107 46 Q113 43 119 46" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>';
  const steam = angry
    ? `<g fill="#f8fafc" stroke="#0f172a" stroke-width="2" opacity="0.9">
         <circle cx="130" cy="64" r="5"/>
         <circle cx="139" cy="56" r="4"/>
       </g>`
    : '';

  return `
    <svg viewBox="0 0 150 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#64748b"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <linearGradient id="${hornGradId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef3c7"/>
          <stop offset="100%" stop-color="#cbd5e1"/>
        </linearGradient>
      </defs>

      <!-- Shadow -->
      <ellipse cx="72" cy="108" rx="48" ry="8" fill="#0f172a" opacity="0.22"/>

      <!-- Tail -->
      <path d="M24 62 Q10 68 14 86" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="14" cy="88" rx="4" ry="6" fill="#0f172a"/>

      <!-- Back legs -->
      <rect x="30" y="76" width="11" height="28" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="82" y="76" width="11" height="28" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>

      <!-- Torso -->
      <path d="M22 64 C22 40, 44 34, 70 36 C92 38, 106 46, 108 66 C108 82, 92 88, 66 88 C38 88, 22 82, 22 64 Z"
            fill="url(#${gradId})" stroke="#0f172a" stroke-width="3.2"/>
      <!-- Shaggy shoulder hump -->
      <path d="M62 36 C74 26, 94 28, 102 42 C92 46, 74 46, 62 36 Z"
            fill="#475569" stroke="#0f172a" stroke-width="2.8"/>

      <!-- Front legs -->
      <rect x="42" y="78" width="12" height="28" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="92" y="78" width="12" height="28" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>

      <!-- Horns -->
      <path d="M84 42 C68 30, 62 18, 72 12 C74 22, 82 28, 92 34 Z"
            fill="url(#${hornGradId})" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M116 42 C132 30, 138 18, 128 12 C126 22, 118 28, 108 34 Z"
            fill="url(#${hornGradId})" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round"/>

      <!-- Ears -->
      <ellipse cx="78" cy="48" rx="7" ry="4" transform="rotate(-20 78 48)" fill="#475569" stroke="#0f172a" stroke-width="2.2"/>
      <ellipse cx="126" cy="48" rx="7" ry="4" transform="rotate(20 126 48)" fill="#475569" stroke="#0f172a" stroke-width="2.2"/>

      <!-- Head -->
      <rect x="78" y="34" width="48" height="42" rx="16" fill="#475569" stroke="#0f172a" stroke-width="3.2"/>

      <!-- Eyes & Brows -->
      <circle cx="92" cy="52" r="4" fill="${eyeColor}"/>
      <circle cx="112" cy="52" r="4" fill="${eyeColor}"/>
      <circle cx="93" cy="50.5" r="1.3" fill="#ffffff"/>
      <circle cx="113" cy="50.5" r="1.3" fill="#ffffff"/>
      ${browStroke}

      <!-- Snout & Nose Ring -->
      <rect x="84" y="60" width="36" height="20" rx="10" fill="#94a3b8" stroke="#0f172a" stroke-width="2.6"/>
      <circle cx="95" cy="68" r="2.6" fill="#0f172a"/>
      <circle cx="109" cy="68" r="2.6" fill="#0f172a"/>
      <path d="M97 74 A5.5 5.5 0 1 0 107 74" fill="none" stroke="#facc15" stroke-width="2.8" stroke-linecap="round"/>

      ${steam}
    </svg>
  `;
}
