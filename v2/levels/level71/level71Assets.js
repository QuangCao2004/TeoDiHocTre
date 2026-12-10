/**
 * SVG builders and reusable visual fragments for Level 71 (Infinite Energy Express).
 */

function renderWheel(cx, cy, r = 21) {
  const rimR = Math.round(r * 0.57);
  const hubR = Math.round(r * 0.24);
  const spoke = Math.round(r * 0.45);
  return `
    <g>
      <circle cx="${cx}" cy="${cy}" r="${r + 3.5}" fill="#0f172a" />
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
      <circle cx="${cx}" cy="${cy}" r="${rimR}" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.4" />
      <circle cx="${cx}" cy="${cy}" r="${hubR}" fill="#64748b" stroke="#0f172a" stroke-width="1.8" />
      <line x1="${cx - spoke}" y1="${cy}" x2="${cx + spoke}" y2="${cy}" stroke="#94a3b8" stroke-width="2.2" />
      <line x1="${cx}" y1="${cy - spoke}" x2="${cx}" y2="${cy + spoke}" stroke="#94a3b8" stroke-width="2.2" />
    </g>
  `;
}

function renderPoleTag(x, y, pole, bg) {
  return `
    <g>
      <rect x="${x - 10}" y="${y - 9}" width="20" height="18" rx="4" fill="${bg}" stroke="#0f172a" stroke-width="2.2" />
      <text x="${x}" y="${y + 4}" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">${pole}</text>
    </g>
  `;
}

/**
 * Exact Tèo silhouette & troll face scaled to fit the kart seat, matching teo.js.
 */
function renderMiniTeoDriver() {
  return `
    <g id="m71-car-driver" transform="translate(426, 562) scale(0.56)">
      <!-- Cặp cam -->
      <rect x="30" y="96" width="32" height="48" rx="8" fill="#ea580c" stroke="#0f172a" stroke-width="4" />
      <rect x="34" y="102" width="22" height="14" rx="4" fill="#fb923c" stroke="#0f172a" stroke-width="3" />
      <!-- Áo sơ mi trắng + Khăn quàng đỏ -->
      <path d="M54 94 Q81 88 108 94 L106 138 L56 138 Z" fill="#ffffff" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
      <polygon points="71,92 81,105 91,92" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
      <path d="M77 98 L85 98 L88 124 L81 130 L74 124 Z" fill="#dc2626" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <!-- Tay vươn lên cầm vô lăng -->
      <path d="M104 102 Q130 88 148 72" fill="none" stroke="#fed7aa" stroke-width="11" stroke-linecap="round" />
      <path d="M104 102 Q130 88 148 72" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
      <!-- Đầu, tai, tóc giống 100% teo.js -->
      <path d="M44 54 C42 22, 118 20, 118 55 C118 82, 102 96, 81 96 C58 96, 45 80, 44 54 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="4.2" />
      <circle cx="43" cy="60" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3.4" />
      <circle cx="119" cy="60" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3.4" />
      <path d="M46 42 C46 18, 70 10, 84 18 C92 6, 108 12, 104 24 C118 20, 122 36, 116 44 C104 32, 62 30, 46 42 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <!-- Biểu cảm teo-troll chuẩn -->
      <path d="M56 54 Q66 48 76 54 Q66 58 56 54 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
      <circle cx="68" cy="53" r="2.8" fill="#0f172a" />
      <path d="M88 54 Q98 48 108 54 Q98 58 88 54 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
      <circle cx="100" cy="53" r="2.8" fill="#0f172a" />
      <path d="M58 70 Q82 92 106 68 Q94 86 58 70 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <line x1="70" y1="73" x2="70" y2="81" stroke="#0f172a" stroke-width="2.2" />
      <line x1="81" y1="75" x2="81" y2="84" stroke="#0f172a" stroke-width="2.2" />
      <line x1="92" y1="73" x2="92" y2="81" stroke="#0f172a" stroke-width="2.2" />
    </g>
  `;
}

/**
 * Renders the parked "Empty Car" kart/roadster in front of the school gate (1280x720 world space).
 */
export function buildEmptyCarSvg({
  hasCarMagnet = false,
  hasBoomMagnet = false,
  carPole = 'N',
  boomPole = 'S',
  driverInCar = false,
  L
}) {
  const isAttracting = hasCarMagnet && hasBoomMagnet && carPole !== boomPole;
  const isRepelling = hasCarMagnet && hasBoomMagnet && carPole === boomPole;

  const carMagnetHtml = hasCarMagnet
    ? `
      <g id="m71-car-magnet-front">
        <rect x="574" y="610" width="40" height="26" rx="6" fill="#dc2626" stroke="#0f172a" stroke-width="3" />
        <rect x="602" y="610" width="16" height="26" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
        ${renderPoleTag(610, 623, carPole, carPole === 'N' ? '#dc2626' : '#2563eb')}
      </g>
    `
    : '';

  const boomMagnetHtml = hasBoomMagnet
    ? `
      <g id="m71-boom-rig">
        <!-- Cần câu sắt vàng kiểu Troll Physics vươn ra trước -->
        <path d="M562 622 L572 560 L678 560 L678 604" fill="none" stroke="#0f172a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M562 622 L572 560 L678 560 L678 604" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Nam châm 2 treo đối diện mũi xe -->
        <rect x="656" y="604" width="40" height="28" rx="6" fill="#1d4ed8" stroke="#0f172a" stroke-width="3" />
        <rect x="650" y="604" width="16" height="28" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
        ${renderPoleTag(658, 618, boomPole, boomPole === 'N' ? '#dc2626' : '#2563eb')}
      </g>
    `
    : '';

  const fieldHtml =
    hasCarMagnet && hasBoomMagnet
      ? `
        <g id="m71-magnetic-arcs" pointer-events="none">
          <path d="M622 612 Q635 604 647 612" fill="none" stroke="${isAttracting ? '#38bdf8' : '#ef4444'}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="4 3" />
          <path d="M622 626 Q635 634 647 626" fill="none" stroke="${isAttracting ? '#fde047' : '#fb923c'}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="4 3" />
          <rect x="602" y="574" width="66" height="21" rx="6" fill="${isAttracting ? '#0284c7' : '#dc2626'}" stroke="#0f172a" stroke-width="2.4" />
          <text x="635" y="588.5" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">
            ${isAttracting ? '→← PULL!' : '←→ PUSH!'}
          </text>
        </g>
      `
      : '';

  const badgeText =
    hasCarMagnet && hasBoomMagnet
      ? isRepelling
        ? L('ĐẨY NHAU?!', 'REPEL?!')
        : L('VĨNH CỬU!', 'INFINITE!')
      : L('KHÔNG ĐỘNG CƠ', 'NO ENGINE');

  return `
    <g id="m71-car-group" class="${isAttracting ? 'is-ready' : ''}">
      <ellipse cx="496" cy="705" rx="122" ry="9" fill="rgba(15,23,42,0.42)" />

      <!-- Ghế tựa lưng thể thao + Vô lăng nghiêng -->
      <path d="M432 608 L442 652 L486 652" fill="none" stroke="#0f172a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M432 608 L442 652 L486 652" fill="none" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Tèo ngồi lái (nằm sau thành cửa xe) -->
      ${driverInCar ? renderMiniTeoDriver() : ''}

      <!-- Trụ lái & vô lăng -->
      <line x1="538" y1="646" x2="512" y2="604" stroke="#0f172a" stroke-width="7.5" stroke-linecap="round" />
      <line x1="538" y1="646" x2="512" y2="604" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round" />
      <ellipse cx="510" cy="602" rx="14" ry="5" transform="rotate(-18 510 602)" fill="none" stroke="#0f172a" stroke-width="4.2" />

      <!-- Thân xe comic (kiểu xe mui trần mini / kart khung thép) -->
      <path d="M396 652 Q396 634 416 632 L448 632 L456 644 L518 644 L526 626 Q532 618 544 618 L586 622 Q598 625 598 640 L598 674 Q598 682 586 682 L408 682 Q396 682 396 670 Z"
        fill="#64748b" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
      <!-- Bóng đổ phần dưới thân xe -->
      <path d="M400 662 L594 662 L594 674 Q594 680 586 680 L408 680 Q400 680 400 670 Z" fill="#475569" opacity="0.72" />
      <!-- Khoang máy trống ở mũi xe -->
      <rect x="532" y="624" width="52" height="22" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="2.6" />
      <line x1="540" y1="635" x2="576" y2="635" stroke="#475569" stroke-width="2" stroke-dasharray="4 3" />

      <!-- Bảng nhãn trạng thái xe -->
      <rect x="424" y="638" width="96" height="22" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
      <text x="472" y="653" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">${badgeText}</text>

      <!-- Đèn pha & cản chrome trước/sau -->
      <circle cx="590" cy="638" r="7.5" fill="#fef08a" stroke="#0f172a" stroke-width="2.6" />
      <rect x="389" y="662" width="16" height="11" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.6" />
      <rect x="590" y="662" width="16" height="11" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.6" />

      <!-- Hốc bánh xe tối kiểu level43 -->
      <path d="M408 682 A27 27 0 0 1 462 682 Z" fill="#0f172a" />
      <path d="M530 682 A27 27 0 0 1 584 682 Z" fill="#0f172a" />
      ${renderWheel(435, 683, 21)}
      ${renderWheel(557, 683, 21)}

      ${carMagnetHtml}
      ${boomMagnetHtml}
      ${fieldHtml}
    </g>
  `;
}

/**
 * Opens manhole graphic on School Back when player pries it open.
 */
export const OPEN_MANHOLE_SVG = `
  <svg viewBox="0 0 150 64" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="122" cy="40" rx="28" ry="10" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
    <ellipse cx="122" cy="40" rx="19" ry="6" fill="none" stroke="#1e293b" stroke-width="1.8" />
    <ellipse cx="56" cy="36" rx="48" ry="16" fill="#334155" stroke="#0f172a" stroke-width="3" />
    <ellipse cx="56" cy="36" rx="41" ry="13" fill="#020617" />
    <path d="M40 28 L40 44 M72 28 L72 44 M40 34 L72 34 M40 41 L72 41" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" />
  </svg>
`;

/**
 * Horseshoe industrial magnet stuck onto the overhead pipe in Sewer Back.
 */
export const SEWER_MAGNET_SVG = `
  <svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">
    <g stroke="#38bdf8" stroke-width="2.5" fill="none" opacity="0.85" stroke-dasharray="4 3">
      <path d="M18 32 Q10 48 18 64" />
      <path d="M78 32 Q86 48 78 64" />
    </g>
    <path d="M26 22 L26 52 A22 22 0 0 0 70 52 L70 22" fill="none" stroke="#0f172a" stroke-width="22" stroke-linecap="butt" />
    <path d="M26 22 L26 52 A22 22 0 0 0 70 52 L70 22" fill="none" stroke="#ef4444" stroke-width="15" stroke-linecap="butt" />
    <rect x="15" y="14" width="22" height="16" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
    <rect x="59" y="14" width="22" height="16" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
    <text x="26" y="26" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">N</text>
    <text x="70" y="26" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">S</text>
  </svg>
`;
