/**
 * Procedural inline SVG assets for Level 77: Friday Morning Funkin' (Tèo Đi Học Trễ).
 */

export const LANE_META = [
  { dir: 'left', rot: 180, color: '#e879f9', dark: '#86198f', keyLabel: '⬅️' },
  { dir: 'down', rot: 90, color: '#38bdf8', dark: '#0369a1', keyLabel: '⬇️' },
  { dir: 'up', rot: -90, color: '#4ade80', dark: '#15803d', keyLabel: '⬆️' },
  { dir: 'right', rot: 0, color: '#f87171', dark: '#b91c1c', keyLabel: '➡️' }
];

/**
 * Render an FNF-style directional arrow SVG (receptor or falling note).
 */
export function buildArrowSvg(laneIdx, kind = 'note') {
  const meta = LANE_META[laneIdx] || LANE_META[0];
  if (kind === 'ruler') {
    return `
      <svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="#450a0a" stroke="#ef4444" stroke-width="4" />
        <g transform="rotate(-35 32 32)">
          <rect x="8" y="23" width="48" height="18" rx="3" fill="#f59e0b" stroke="#0f172a" stroke-width="3" />
          <line x1="16" y1="23" x2="16" y2="31" stroke="#78350f" stroke-width="2.5" />
          <line x1="24" y1="23" x2="24" y2="29" stroke="#78350f" stroke-width="2" />
          <line x1="32" y1="23" x2="32" y2="33" stroke="#78350f" stroke-width="2.5" />
          <line x1="40" y1="23" x2="40" y2="29" stroke="#78350f" stroke-width="2" />
          <line x1="48" y1="23" x2="48" y2="31" stroke="#78350f" stroke-width="2.5" />
        </g>
        <text x="32" y="57" text-anchor="middle" fill="#fef08a" stroke="#0f172a" stroke-width="3" paint-order="stroke" font-size="12" font-weight="900">⚠️</text>
      </svg>
    `;
  }

  const isReceptor = kind === 'receptor';
  const fill = isReceptor ? 'rgba(15, 23, 42, 0.55)' : meta.color;
  const stroke = isReceptor ? '#94a3b8' : '#0f172a';
  const innerFill = isReceptor ? 'rgba(148, 163, 184, 0.18)' : '#ffffff';

  return `
    <svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(${meta.rot} 32 32)">
        <path
          d="M10 22 H30 V10 L56 32 L30 54 V42 H10 Z"
          fill="${fill}"
          stroke="${stroke}"
          stroke-width="4.5"
          stroke-linejoin="round"
        />
        <path
          d="M16 27 H34 V19 L48 32 L34 45 V37 H16 Z"
          fill="${innerFill}"
          opacity="${isReceptor ? '0.45' : '0.32'}"
        />
      </g>
    </svg>
  `;
}

/**
 * Giant School PA Boombox (Loa Kéo Bảo Vệ) that Bác Bảo Vệ sits on like Girlfriend in FNF.
 */
export function buildBoomboxSvg(labelText = 'LOA BẢO VỆ') {
  return `
    <svg viewBox="0 0 260 154" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Shadow -->
      <ellipse cx="130" cy="146" rx="112" ry="8" fill="rgba(15, 23, 42, 0.45)" />
      <!-- Antenna -->
      <line x1="226" y1="24" x2="246" y2="4" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="247" cy="4" r="4" fill="#ef4444" stroke="#0f172a" stroke-width="2" />
      <!-- Handle -->
      <path d="M78 24 V11 Q78 6 85 6 H175 Q182 6 182 11 V24" fill="none" stroke="#334155" stroke-width="7" stroke-linecap="round" />
      <path d="M78 24 V11 Q78 6 85 6 H175 Q182 6 182 11 V24" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" />
      <!-- Main Cabinet -->
      <rect x="16" y="24" width="228" height="118" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="5" />
      <rect x="24" y="32" width="212" height="102" rx="9" fill="#334155" stroke="#0f172a" stroke-width="3" />
      <!-- Left Woofer -->
      <g class="m77-woofer">
        <circle cx="68" cy="86" r="35" fill="#0f172a" stroke="#475569" stroke-width="3.5" />
        <circle cx="68" cy="86" r="24" fill="#1e293b" stroke="#64748b" stroke-width="2.5" />
        <circle cx="68" cy="86" r="11" fill="#facc15" stroke="#0f172a" stroke-width="2.5" />
      </g>
      <!-- Right Woofer -->
      <g class="m77-woofer">
        <circle cx="192" cy="86" r="35" fill="#0f172a" stroke="#475569" stroke-width="3.5" />
        <circle cx="192" cy="86" r="24" fill="#1e293b" stroke="#64748b" stroke-width="2.5" />
        <circle cx="192" cy="86" r="11" fill="#facc15" stroke="#0f172a" stroke-width="2.5" />
      </g>
      <!-- Center Deck & Equalizer -->
      <rect x="108" y="42" width="44" height="32" rx="5" fill="#0f172a" stroke="#64748b" stroke-width="2.5" />
      <g class="m77-eq-bars">
        <rect x="113" y="56" width="5" height="14" rx="1.5" fill="#4ade80" />
        <rect x="121" y="49" width="5" height="21" rx="1.5" fill="#38bdf8" />
        <rect x="129" y="53" width="5" height="17" rx="1.5" fill="#facc15" />
        <rect x="137" y="47" width="5" height="23" rx="1.5" fill="#f43f5e" />
        <rect x="145" y="58" width="4" height="12" rx="1.5" fill="#e879f9" />
      </g>
      <!-- Cassette / School PA Label -->
      <rect x="106" y="80" width="48" height="28" rx="4" fill="#0f172a" stroke="#475569" stroke-width="2" />
      <circle cx="120" cy="94" r="5" fill="#cbd5e1" />
      <circle cx="140" cy="94" r="5" fill="#cbd5e1" />
      <rect x="106" y="113" width="48" height="15" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="2" />
      <text x="130" y="124" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="7.5" font-weight="900">${labelText}</text>
      <!-- Power LED -->
      <circle id="m77-power-led" cx="222" cy="43" r="5" fill="#22c55e" stroke="#0f172a" stroke-width="2" />
    </svg>
  `;
}

/**
 * Subtle, disguised Power Cord & Plug tucked next to the Boombox & Guardhouse base.
 */
export function buildPlugSvg() {
  return `
    <svg viewBox="0 0 96 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Subtle dark cord hugging the sidewalk -->
      <path class="m77-cord-wire" d="M2 52 Q20 56 36 46 Q48 39 58 41" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />
      <path class="m77-cord-wire" d="M2 52 Q20 56 36 46 Q48 39 58 41" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round" />
      <!-- Camouflaged concrete-grey wall socket -->
      <rect x="66" y="24" width="24" height="30" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2.5" />
      <circle cx="78" cy="34" r="2.2" fill="#1e293b" />
      <circle cx="78" cy="44" r="2.2" fill="#1e293b" />
      <!-- Dark-grey Plug Head tucked into socket -->
      <g class="m77-plug-head">
        <line x1="65" y1="34" x2="74" y2="34" stroke="#64748b" stroke-width="2.8" stroke-linecap="round" />
        <line x1="65" y1="44" x2="74" y2="44" stroke="#64748b" stroke-width="2.8" stroke-linecap="round" />
        <rect x="50" y="29" width="17" height="20" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
      </g>
    </svg>
  `;
}

/**
 * Backwards Boyfriend-style red cap + mic prop for Tèo.
 */
export function buildTeoFnfGearSvg() {
  return `
    <svg viewBox="0 0 120 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Backwards Red Cap -->
      <g transform="translate(26, 2)">
        <path d="M12 24 C12 8, 50 8, 50 24 Z" fill="#ef4444" stroke="#0f172a" stroke-width="3.5" />
        <path d="M44 19 L68 23 L64 29 L42 25 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <circle cx="31" cy="11" r="3.5" fill="#1d4ed8" stroke="#0f172a" stroke-width="2" />
      </g>
      <!-- Handheld Mic -->
      <g transform="translate(2, 66) rotate(-25)">
        <rect x="10" y="14" width="8" height="24" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="14" cy="10" r="9" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
        <line x1="6" y1="10" x2="22" y2="10" stroke="#0f172a" stroke-width="2" />
      </g>
    </svg>
  `;
}

/**
 * Handheld Mic prop for Principal.
 */
export function buildPrincipalMicSvg() {
  return `
    <svg viewBox="0 0 56 56" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(10, 6) rotate(-22 24 28)">
        <rect x="20" y="22" width="8" height="24" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="24" cy="17" r="9.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.8" />
        <line x1="15.5" y1="17" x2="32.5" y2="17" stroke="#0f172a" stroke-width="2" />
      </g>
    </svg>
  `;
}

/**
 * Mini FNF-style icon for Health Bar (Principal vs Tèo).
 */
export function buildHealthIconSvg(who) {
  if (who === 'principal') {
    return `
      <svg viewBox="0 0 48 48" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="#fca5a5" stroke="#0f172a" stroke-width="3.5" />
        <path d="M10 18 Q24 8 38 18" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
        <rect x="11" y="19" width="11" height="8" rx="2" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.5" />
        <rect x="26" y="19" width="11" height="8" rx="2" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.5" />
        <line x1="22" y1="23" x2="26" y2="23" stroke="#0f172a" stroke-width="2.5" />
        <path d="M16 35 Q24 30 32 35" fill="none" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round" />
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 48 48" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="25" r="19" fill="#fed7aa" stroke="#0f172a" stroke-width="3.5" />
      <path d="M7 18 C10 5, 38 5, 41 18 Z" fill="#ef4444" stroke="#0f172a" stroke-width="3" />
      <path d="M35 15 L46 18 L44 22 L33 19 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.2" />
      <circle cx="18" cy="25" r="2.6" fill="#0f172a" />
      <circle cx="30" cy="25" r="2.6" fill="#0f172a" />
      <path d="M18 33 Q24 38 30 33" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
    </svg>
  `;
}
