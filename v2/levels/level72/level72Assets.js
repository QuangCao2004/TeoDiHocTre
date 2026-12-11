/**
 * SVG builders for Level 72 (British Gift Exchange — Mr. John & Cybernet Hỏa Long).
 */

export function buildGiftBagSvg(kind) {
  if (kind === 'black') {
    return `
      <svg viewBox="0 0 84 96" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="88" rx="28" ry="6" fill="rgba(15,23,42,0.34)" />
        <path d="M26 30 C26 12, 58 12, 58 30" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />
        <path d="M16 30 L68 30 L74 84 L10 84 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <rect x="24" y="48" width="36" height="20" rx="4" fill="#0f172a" stroke="#facc15" stroke-width="2" />
        <text x="42" y="61.5" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">CYBER</text>
      </svg>
    `;
  }

  if (kind === 'pink') {
    return `
      <svg viewBox="0 0 84 96" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="88" rx="28" ry="6" fill="rgba(15,23,42,0.34)" />
        <path d="M26 30 C26 12, 58 12, 58 30" fill="none" stroke="#be185d" stroke-width="5" stroke-linecap="round" />
        <path d="M16 30 L68 30 L74 84 L10 84 Z" fill="#f472b6" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <circle cx="42" cy="56" r="11" fill="#fdf2f8" stroke="#0f172a" stroke-width="2.4" />
        <text x="42" y="60" text-anchor="middle" fill="#db2777" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900">♥</text>
      </svg>
    `;
  }

  // Túi Xanh Navy của Mr. John (có huy hiệu cờ Anh nhỏ & nơ đỏ)
  return `
    <svg viewBox="0 0 84 96" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="42" cy="88" rx="28" ry="6" fill="rgba(15,23,42,0.34)" />
      <path d="M26 30 C26 12, 58 12, 58 30" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />
      <path d="M16 30 L68 30 L74 84 L10 84 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <rect x="37" y="30" width="10" height="54" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
      <!-- Tag nhỏ cờ Anh -->
      <rect x="48" y="42" width="20" height="14" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
      <line x1="48" y1="49" x2="68" y2="49" stroke="#dc2626" stroke-width="2.8" />
      <line x1="58" y1="42" x2="58" y2="56" stroke="#dc2626" stroke-width="2.8" />
    </svg>
  `;
}

export const GIFT_EXPLOSION_SVG = `
  <svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <polygon points="110,12 132,54 180,34 156,82 208,104 156,122 174,168 124,142 96,174 86,128 32,140 60,96 16,66 68,62 56,18 96,48"
      fill="#fef08a" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
    <circle cx="74" cy="72" r="10" fill="#ef4444" stroke="#0f172a" stroke-width="2.5" />
    <circle cx="146" cy="68" r="12" fill="#84cc16" stroke="#0f172a" stroke-width="2.5" />
    <text x="110" y="106" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900">BOING!! 🪲🌶️</text>
  </svg>
`;
