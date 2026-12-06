/**
 * roadTrafficJamScene backdrop scene blueprint for TrollKit v2.
 * Gridlocked top-down 2-way road featuring all 4 iconic bus routes (08, 36, 77, 99).
 */

function buildMotoSvg(x, y, dir, color, helmetColor, jacketColor, angleDeg = 0) {
  const rot = angleDeg ? ` rotate(${angleDeg})` : '';
  const flip = dir < 0 ? ' scale(-1, 1)' : '';
  return `
      <g transform="translate(${x}, ${y})${rot}${flip}">
        <rect x="-29" y="-10" width="66" height="32" rx="11" fill="rgba(15,23,42,0.34)" />
        <rect x="-32" y="-5" width="16" height="10" rx="4" fill="#0f172a" />
        <rect x="16" y="-5" width="16" height="10" rx="4" fill="#0f172a" />
        <rect x="-29" y="8" width="22" height="5" fill="#94a3b8" />
        <rect x="-26" y="-11" width="51" height="22" rx="9" fill="${color}" stroke="#0f172a" stroke-width="3" />
        <line x1="14" y1="-15" x2="18" y2="15" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <circle cx="16" cy="-16" r="3.2" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
        <circle cx="16" cy="16" r="3.2" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
        <circle cx="26" cy="0" r="4.5" fill="#fef08a" />
        <ellipse cx="-5" cy="0" rx="12" ry="13" fill="${jacketColor}" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="1" cy="0" r="10" fill="${helmetColor}" stroke="#0f172a" stroke-width="2.8" />
        <path d="M5 -5 A6 6 0 0 1 5 5 Z" fill="#38bdf8" />
      </g>`;
}

function buildCarSvg(x, y, dir, color, isTaxi = false) {
  const w = isTaxi ? 118 : 116;
  const h = 52;
  const hw = w / 2;
  const hh = h / 2;
  const flip = dir < 0 ? ' scale(-1, 1)' : '';
  const taxiFlip = dir < 0 ? ' transform="scale(-1, 1)"' : '';
  const taxiBadge = isTaxi
    ? `<rect x="-15" y="-9" width="30" height="18" rx="3" fill="#0f172a" /><g${taxiFlip}><text x="0" y="3.5" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">TAXI</text></g>`
    : '';

  return `
      <g transform="translate(${x}, ${y})${flip}">
        <rect x="${-hw + 4}" y="${-hh + 6}" width="${w}" height="${h}" rx="14" fill="rgba(15,23,42,0.36)" />
        <rect x="${-hw + 14}" y="${-hh - 3}" width="20" height="5" fill="#0f172a" />
        <rect x="${-hw + 14}" y="${hh - 2}" width="20" height="5" fill="#0f172a" />
        <rect x="${hw - 34}" y="${-hh - 3}" width="20" height="5" fill="#0f172a" />
        <rect x="${hw - 34}" y="${hh - 2}" width="20" height="5" fill="#0f172a" />
        <rect x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="14" fill="${color}" stroke="#0f172a" stroke-width="3" />
        <rect x="${-hw + 15}" y="${-hh + 8}" width="${w - 33}" height="${h - 16}" rx="8" fill="#38bdf8" stroke="#0f172a" stroke-width="2.6" />
        <rect x="${-hw + 30}" y="${-hh + 9}" width="${w - 64}" height="${h - 18}" rx="6" fill="${color}" stroke="#0f172a" stroke-width="2.6" />
        <rect x="12" y="${-hh - 4}" width="8" height="6" rx="2" fill="${color}" stroke="#0f172a" stroke-width="2" />
        <rect x="12" y="${hh - 2}" width="8" height="6" rx="2" fill="${color}" stroke="#0f172a" stroke-width="2" />
        ${taxiBadge}
        <rect x="${hw - 4}" y="${-hh + 7}" width="5" height="9" fill="#fef08a" />
        <rect x="${hw - 4}" y="${hh - 16}" width="5" height="9" fill="#fef08a" />
        <rect x="${-hw - 1}" y="${-hh + 7}" width="4" height="9" fill="#ef4444" />
        <rect x="${-hw - 1}" y="${hh - 16}" width="4" height="9" fill="#ef4444" />
      </g>`;
}

function buildBusSvg(x, y, dir, color, routeNumber) {
  const w = 208;
  const h = 64;
  const hw = 104;
  const hh = 32;
  const flip = dir < 0 ? ' scale(-1, 1)' : '';
  const textFlip = dir < 0 ? ' transform="scale(-1, 1)"' : '';
  const textX = dir < 0 ? 8 : -8;

  return `
      <g transform="translate(${x}, ${y})${flip}">
        <rect x="${-hw + 4}" y="${-hh + 6}" width="${w}" height="${h}" rx="13" fill="rgba(15,23,42,0.38)" />
        <rect x="${-hw}" y="${-hh}" width="${w}" height="${h}" rx="13" fill="${color}" stroke="#0f172a" stroke-width="3.2" />
        <rect x="${-hw + 12}" y="${-hh + 7}" width="${w - 34}" height="${h - 14}" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2.6" />
        <rect x="${-hw + 28}" y="-14" width="34" height="28" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
        <rect x="22" y="-14" width="34" height="28" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
        <rect x="${-hw + 20}" y="-4" width="${w - 52}" height="8" fill="#facc15" />
        <rect x="${hw - 20}" y="${-hh + 7}" width="14" height="${h - 14}" rx="5" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5" />
        <g${textFlip}>
          <text x="${textX}" y="6" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="16.5" font-weight="900">${routeNumber}</text>
        </g>
        <rect x="${hw - 4}" y="${-hh + 9}" width="5" height="10" fill="#fef08a" />
        <rect x="${hw - 4}" y="${hh - 19}" width="5" height="10" fill="#fef08a" />
        <rect x="${-hw - 1}" y="${-hh + 9}" width="4" height="10" fill="#ef4444" />
        <rect x="${-hw - 1}" y="${hh - 19}" width="4" height="10" fill="#ef4444" />
      </g>`;
}

function buildExhaustPuff(x, y) {
  return `
      <g opacity="0.58">
        <circle cx="${x}" cy="${y}" r="8" fill="#cbd5e1" />
        <circle cx="${x + 9}" cy="${y - 4}" r="10" fill="#e2e8f0" />
        <circle cx="${x + 17}" cy="${y + 2}" r="7" fill="#94a3b8" />
      </g>`;
}

function buildBrakeGlow(x, y, spreadY) {
  return `
      <g>
        <circle cx="${x}" cy="${y - spreadY / 2}" r="13" fill="url(#jam-brake-grad)" />
        <circle cx="${x}" cy="${y + spreadY / 2}" r="13" fill="url(#jam-brake-grad)" />
      </g>`;
}

const VEHICLES_MARKUP = [
  // Xe máy leo mấp mé bó vỉa hè trên (y=126)
  buildMotoSvg(452, 126, -1, '#f97316', '#fde047', '#334155', -6),
  buildMotoSvg(835, 127, -1, '#0ea5e9', '#ffffff', '#1e293b', 4),

  // LÀN 1 (y=178, hướng sang trái): Kín mít xe máy + ô tô con + taxi
  buildCarSvg(96, 178, -1, '#3b82f6'),
  buildMotoSvg(208, 172, -1, '#ef4444', '#facc15', '#334155', -4),
  buildMotoSvg(294, 184, -1, '#22c55e', '#f8fafc', '#1e293b', 5),
  buildCarSvg(414, 178, -1, '#facc15', true),
  buildMotoSvg(526, 174, -1, '#0ea5e9', '#fb923c', '#334155', -3),
  buildCarSvg(646, 180, -1, '#10b981'),
  buildMotoSvg(756, 175, -1, '#ef4444', '#fde047', '#0f172a', 4),
  buildMotoSvg(840, 185, -1, '#f97316', '#38bdf8', '#334155', -5),
  buildCarSvg(968, 178, -1, '#8b5cf6'),
  buildMotoSvg(1082, 176, -1, '#22c55e', '#fde047', '#1e293b', 2),
  buildCarSvg(1196, 178, -1, '#e11d48'),

  // LÀN 2 (y=288, hướng sang trái): Bus 36 (Xanh lá) & Bus 77 (Cam) nối đuôi nhau
  buildCarSvg(98, 288, -1, '#e11d48'),
  buildCarSvg(248, 288, -1, '#facc15', true),
  buildBusSvg(498, 288, -1, '#16a34a', '36'),
  buildBusSvg(746, 288, -1, '#ea580c', '77'),
  buildMotoSvg(912, 284, -1, '#0ea5e9', '#fde047', '#334155', -3),
  buildCarSvg(1038, 288, -1, '#3b82f6'),
  buildCarSvg(1188, 288, -1, '#8b5cf6'),

  // KHE VẠCH VÀNG TIM ĐƯỜNG (y=360): Xe máy len lỏi kẹt cứng
  buildMotoSvg(312, 358, -1, '#ef4444', '#fde047', '#1e293b', -7),
  buildMotoSvg(638, 360, 1, '#0ea5e9', '#fb923c', '#334155', 6),
  buildMotoSvg(922, 357, -1, '#22c55e', '#f8fafc', '#0f172a', -5),

  // LÀN 3 (y=432, hướng sang phải): Bus 99 (Tím) kẹt sau Bus 08 (Xanh dương) chắn vạch đi bộ
  buildCarSvg(112, 432, 1, '#3b82f6'),
  buildBusSvg(372, 432, 1, '#9333ea', '99'),
  buildBusSvg(632, 432, 1, '#0284c7', '08'),
  buildCarSvg(834, 432, 1, '#facc15', true),
  buildCarSvg(986, 432, 1, '#10b981'),
  buildCarSvg(1148, 432, 1, '#e11d48'),

  // LÀN 4 (y=544, hướng sang phải): Kín mít xe máy + ô tô con
  buildMotoSvg(82, 540, 1, '#f97316', '#fde047', '#334155', 4),
  buildMotoSvg(168, 550, 1, '#ef4444', '#ffffff', '#1e293b', -4),
  buildCarSvg(294, 544, 1, '#8b5cf6'),
  buildMotoSvg(412, 540, 1, '#22c55e', '#facc15', '#334155', 5),
  buildMotoSvg(496, 552, 1, '#0ea5e9', '#fb923c', '#1e293b', -3),
  buildCarSvg(618, 544, 1, '#e11d48'),
  buildMotoSvg(736, 542, 1, '#ef4444', '#fde047', '#334155', 6),
  buildMotoSvg(822, 552, 1, '#f97316', '#f8fafc', '#0f172a', -4),
  buildCarSvg(948, 544, 1, '#3b82f6'),
  buildMotoSvg(1066, 542, 1, '#22c55e', '#fde047', '#334155', 3),
  buildCarSvg(1184, 544, 1, '#facc15', true)
].join('');

const EXHAUST_MARKUP = [
  [162, 186],
  [478, 184],
  [606, 294],
  [854, 294],
  [252, 438],
  [514, 438],
  [548, 550],
  [876, 550]
]
  .map(([x, y]) => buildExhaustPuff(x, y))
  .join('');

const BRAKE_LIGHTS_MARKUP = [
  // Làn 1 (đuôi bên phải)
  [156, 178, 30],
  [474, 178, 30],
  [706, 180, 30],
  [1028, 178, 30],
  // Làn 2 (đuôi bên phải: Taxi, Bus 36, Bus 77, Car)
  [308, 288, 30],
  [604, 288, 40],
  [852, 288, 40],
  [1098, 288, 30],
  // Làn 3 (đuôi bên trái: Bus 99, Bus 08, Taxi, Car)
  [266, 432, 40],
  [526, 432, 40],
  [774, 432, 30],
  [926, 432, 30],
  // Làn 4 (đuôi bên trái)
  [234, 544, 30],
  [558, 544, 30],
  [888, 544, 30],
  [1124, 544, 30]
]
  .map(([x, y, spreadY]) => buildBrakeGlow(x, y, spreadY))
  .join('');

export const roadTrafficJamScene = {
  template: `
<svg id="road-traffic-jam-svg" viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="jam-asphalt-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#334155" />
      <stop offset="12%" stop-color="#475569" />
      <stop offset="88%" stop-color="#475569" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <linearGradient id="jam-sidewalk-top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
    <linearGradient id="jam-sidewalk-bot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>
    <radialGradient id="jam-brake-grad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.95" />
      <stop offset="55%" stop-color="#ef4444" stop-opacity="0.38" />
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- 1. VỈA HÈ TRÊN (y=0..120): PHÍA CỔNG TRƯỜNG -->
  <g id="cross-top-sidewalk">
    <rect x="0" y="0" width="1280" height="104" fill="url(#jam-sidewalk-top)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#94a3b8" stroke-width="2">
      <line x1="0" y1="34" x2="1280" y2="34" />
      <line x1="0" y1="68" x2="1280" y2="68" />
      <line x1="80" y1="0" x2="80" y2="104" /><line x1="160" y1="0" x2="160" y2="104" />
      <line x1="240" y1="0" x2="240" y2="104" /><line x1="320" y1="0" x2="320" y2="104" />
      <line x1="400" y1="0" x2="400" y2="104" /><line x1="480" y1="0" x2="480" y2="104" />
      <line x1="560" y1="0" x2="560" y2="104" /><line x1="640" y1="0" x2="640" y2="104" />
      <line x1="720" y1="0" x2="720" y2="104" /><line x1="800" y1="0" x2="800" y2="104" />
      <line x1="880" y1="0" x2="880" y2="104" /><line x1="960" y1="0" x2="960" y2="104" />
      <line x1="1040" y1="0" x2="1040" y2="104" /><line x1="1120" y1="0" x2="1120" y2="104" />
      <line x1="1200" y1="0" x2="1200" y2="104" />
    </g>
    <g>
      <rect x="110" y="0" width="160" height="36" rx="4" fill="#d97706" stroke="#0f172a" stroke-width="3" />
      <circle cx="152" cy="14" r="24" fill="#15803d" stroke="#0f172a" stroke-width="2.5" />
      <circle cx="192" cy="18" r="26" fill="#22c55e" stroke="#0f172a" stroke-width="2.5" />
      <circle cx="232" cy="12" r="22" fill="#16a34a" stroke="#0f172a" stroke-width="2.5" />
      <rect x="524" y="0" width="38" height="34" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="3" />
      <circle cx="543" cy="17" r="10" fill="#fefce8" stroke="#0f172a" stroke-width="2" />
      <rect x="718" y="0" width="38" height="34" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="3" />
      <circle cx="737" cy="17" r="10" fill="#fefce8" stroke="#0f172a" stroke-width="2" />
      <rect x="980" y="0" width="150" height="36" rx="4" fill="#d97706" stroke="#0f172a" stroke-width="3" />
      <circle cx="1020" cy="14" r="24" fill="#16a34a" stroke="#0f172a" stroke-width="2.5" />
      <circle cx="1064" cy="18" r="25" fill="#22c55e" stroke="#0f172a" stroke-width="2.5" />
      <circle cx="1104" cy="14" r="21" fill="#15803d" stroke="#0f172a" stroke-width="2.5" />
    </g>
    <rect x="560" y="56" width="160" height="24" rx="12" fill="rgba(15,23,42,0.72)" />
    <text x="640" y="72" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">↑ PHÍA CỔNG TRƯỜNG</text>
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="0" y="104" width="1280" height="16" fill="#facc15" />
      <rect x="80" y="104" width="80" height="16" fill="#1e293b" /><rect x="240" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="400" y="104" width="80" height="16" fill="#1e293b" /><rect x="560" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="720" y="104" width="80" height="16" fill="#1e293b" /><rect x="880" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="1040" y="104" width="80" height="16" fill="#1e293b" /><rect x="1200" y="104" width="80" height="16" fill="#1e293b" />
    </g>
  </g>

  <!-- 2. MẶT ĐƯỜNG NHỰA 2 CHIỀU (y=120..600) -->
  <g id="cross-road-layer">
    <rect x="0" y="120" width="1280" height="480" fill="url(#jam-asphalt-grad)" />
    <g fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" opacity="0.55">
      <path d="M180 190 L212 204 L228 196 L252 212" />
      <path d="M940 240 L968 252 L960 272" />
      <path d="M320 480 L356 492 L374 484" />
      <path d="M1040 510 L1076 498 L1098 514" />
    </g>
    <g id="cross-wet-puddles" style="display: none;" opacity="0.65">
      <ellipse cx="260" cy="296" rx="76" ry="18" fill="#7dd3fc" stroke="#334155" stroke-width="2" />
      <ellipse cx="250" cy="293" rx="46" ry="8" fill="#e0f2fe" opacity="0.7" />
      <ellipse cx="960" cy="436" rx="88" ry="22" fill="#7dd3fc" stroke="#334155" stroke-width="2" />
      <ellipse cx="948" cy="432" rx="54" ry="9" fill="#e0f2fe" opacity="0.7" />
      <ellipse cx="440" cy="542" rx="64" ry="15" fill="#7dd3fc" stroke="#334155" stroke-width="2" />
    </g>
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="260" y="128" width="54" height="24" rx="3" fill="#334155" />
      <line x1="270" y1="128" x2="270" y2="152" /><line x1="282" y1="128" x2="282" y2="152" />
      <line x1="294" y1="128" x2="294" y2="152" /><line x1="306" y1="128" x2="306" y2="152" />
      <rect x="920" y="568" width="54" height="24" rx="3" fill="#334155" />
      <line x1="930" y1="568" x2="930" y2="592" /><line x1="942" y1="568" x2="942" y2="592" />
      <line x1="954" y1="568" x2="954" y2="592" /><line x1="966" y1="568" x2="966" y2="592" />
    </g>
    <g fill="#f8fafc" opacity="0.52">
      <path d="M260 238 L310 212 L310 228 L385 228 L385 248 L310 248 L310 264 Z" />
      <path d="M880 238 L930 212 L930 228 L1005 228 L1005 248 L930 248 L930 264 Z" />
      <path d="M385 482 L335 456 L335 472 L260 472 L260 492 L335 492 L335 508 Z" />
      <path d="M1005 482 L955 456 L955 472 L880 472 L880 492 L955 492 L955 508 Z" />
    </g>
    <g id="zebra-crosswalk" class="interactive-prop" fill="#f8fafc" opacity="0.78">
      <rect x="560" y="138" width="160" height="32" rx="3" /><rect x="560" y="196" width="160" height="32" rx="3" />
      <rect x="560" y="254" width="160" height="32" rx="3" /><rect x="560" y="312" width="160" height="32" rx="3" />
      <rect x="560" y="376" width="160" height="32" rx="3" /><rect x="560" y="434" width="160" height="32" rx="3" />
      <rect x="560" y="492" width="160" height="32" rx="3" /><rect x="560" y="550" width="160" height="32" rx="3" />
    </g>
    <g id="center-yellow-line" fill="#facc15" stroke="#0f172a" stroke-width="2">
      <rect x="24" y="354" width="92" height="12" rx="3" /><rect x="164" y="354" width="92" height="12" rx="3" />
      <rect x="304" y="354" width="92" height="12" rx="3" /><rect x="444" y="354" width="92" height="12" rx="3" />
      <rect x="744" y="354" width="92" height="12" rx="3" /><rect x="884" y="354" width="92" height="12" rx="3" />
      <rect x="1024" y="354" width="92" height="12" rx="3" /><rect x="1164" y="354" width="92" height="12" rx="3" />
    </g>
  </g>

  <!-- 3. VỈA HÈ DƯỚI (y=600..720): VỈA HÈ BÊN ĐƯỜNG -->
  <g id="cross-bottom-sidewalk">
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="0" y="600" width="1280" height="16" fill="#facc15" />
      <rect x="80" y="600" width="80" height="16" fill="#1e293b" /><rect x="240" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="400" y="600" width="80" height="16" fill="#1e293b" /><rect x="560" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="720" y="600" width="80" height="16" fill="#1e293b" /><rect x="880" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="1040" y="600" width="80" height="16" fill="#1e293b" /><rect x="1200" y="600" width="80" height="16" fill="#1e293b" />
    </g>
    <rect x="0" y="616" width="1280" height="104" fill="url(#jam-sidewalk-bot)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#94a3b8" stroke-width="2">
      <line x1="0" y1="650" x2="1280" y2="650" /><line x1="0" y1="684" x2="1280" y2="684" />
      <line x1="80" y1="616" x2="80" y2="720" /><line x1="160" y1="616" x2="160" y2="720" />
      <line x1="240" y1="616" x2="240" y2="720" /><line x1="320" y1="616" x2="320" y2="720" />
      <line x1="400" y1="616" x2="400" y2="720" /><line x1="480" y1="616" x2="480" y2="720" />
      <line x1="560" y1="616" x2="560" y2="720" /><line x1="640" y1="616" x2="640" y2="720" />
      <line x1="720" y1="616" x2="720" y2="720" /><line x1="800" y1="616" x2="800" y2="720" />
      <line x1="880" y1="616" x2="880" y2="720" /><line x1="960" y1="616" x2="960" y2="720" />
      <line x1="1040" y1="616" x2="1040" y2="720" /><line x1="1120" y1="616" x2="1120" y2="720" />
      <line x1="1200" y1="616" x2="1200" y2="720" />
    </g>
    <rect x="560" y="638" width="160" height="24" rx="12" fill="rgba(15,23,42,0.72)" />
    <text x="640" y="654" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">↓ VỈA HÈ BÊN ĐƯỜNG</text>
    <g>
      <rect x="110" y="676" width="320" height="44" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="3.5" />
      <line x1="136" y1="690" x2="404" y2="690" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" opacity="0.65" />
      <circle cx="990" cy="696" r="28" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
      <circle cx="990" cy="696" r="13" fill="#475569" stroke="#0f172a" stroke-width="2" />
      <circle cx="1050" cy="702" r="24" fill="#334155" stroke="#0f172a" stroke-width="3" />
      <circle cx="1050" cy="702" r="10" fill="#64748b" stroke="#0f172a" stroke-width="2" />
    </g>
  </g>

  <!-- 4. KHÓI BÔ XE KẸT CỨNG (#jam-exhaust) -->
  <g id="jam-exhaust" pointer-events="none">${EXHAUST_MARKUP}
  </g>

  <!-- 5. BIỂN XE KẸT CỨNG 4 LÀN + FULL 4 TUYẾN XE BUÝT (#jam-vehicles) -->
  <g id="jam-vehicles">${VEHICLES_MARKUP}
  </g>

  <!-- 6. ĐÈN PHANH ĐỎ RỰC (#jam-brake-lights) -->
  <g id="jam-brake-lights" pointer-events="none">${BRAKE_LIGHTS_MARKUP}
  </g>

  <!-- 7. BÓNG THOẠI BẤM CÒI & CỌC CẰN (#jam-honks) -->
  <g id="jam-honks" pointer-events="none">
    <g class="honk-bubble" transform="translate(230, 232) rotate(-6)">
      <rect x="-46" y="-14" width="92" height="26" rx="8" fill="#fef08a" stroke="#0f172a" stroke-width="2.6" />
      <text x="0" y="3.5" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900">BÍP BÍP!!</text>
    </g>
    <g class="honk-bubble" transform="translate(502, 236) rotate(3)">
      <rect x="-78" y="-13" width="156" height="25" rx="8" fill="#dcfce7" stroke="#0f172a" stroke-width="2.5" />
      <text x="0" y="3.5" text-anchor="middle" fill="#166534" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">TUYẾN 36 ĐỨNG HÌNH!!</text>
    </g>
    <g class="honk-bubble" transform="translate(756, 236) rotate(-4)">
      <rect x="-64" y="-13" width="128" height="25" rx="8" fill="#fee2e2" stroke="#0f172a" stroke-width="2.5" />
      <text x="0" y="3.5" text-anchor="middle" fill="#b91c1c" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">ĐI ĐI CHA NỘI!!</text>
    </g>
    <g class="honk-bubble" transform="translate(372, 384) rotate(4)">
      <rect x="-56" y="-13" width="112" height="25" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
      <text x="0" y="3.5" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">TRỄ HỌC RỒI!!</text>
    </g>
    <g class="honk-bubble" transform="translate(640, 386) rotate(-3)">
      <rect x="-68" y="-14" width="136" height="26" rx="8" fill="#fef08a" stroke="#0f172a" stroke-width="2.6" />
      <text x="0" y="3.5" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">KẸT CỨNG NGẮC!!</text>
    </g>
    <g class="honk-bubble" transform="translate(946, 496) rotate(-5)">
      <rect x="-52" y="-13" width="104" height="25" rx="8" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
      <text x="0" y="3.5" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">NÉ RA COI!!</text>
    </g>
  </g>

  <!-- 8. LỚP PHỦ BAN ĐÊM (#cross-night-overlay) -->
  <rect id="cross-night-overlay" x="0" y="0" width="1280" height="720" fill="#0f172a" opacity="0" pointer-events="none" />
</svg>
  `,

  initialState: {
    nightMode: false,
    crosswalkVisible: true,
    wetRoad: false,
    honking: true,
    brakeLightsOn: true
  },

  states: {
    nightMode(el, isNight) {
      const overlay = el.querySelector('#cross-night-overlay');
      if (overlay) overlay.setAttribute('opacity', isNight ? '0.45' : '0');
    },

    crosswalkVisible(el, visible) {
      const cw = el.querySelector('#zebra-crosswalk');
      if (cw) cw.style.display = visible ? 'block' : 'none';
    },

    wetRoad(el, isWet) {
      const puddles = el.querySelector('#cross-wet-puddles');
      if (puddles) puddles.style.display = isWet ? 'block' : 'none';
    },

    honking(el, active) {
      const honks = el.querySelector('#jam-honks');
      if (honks) honks.style.display = active ? 'block' : 'none';
    },

    brakeLightsOn(el, active) {
      const lights = el.querySelector('#jam-brake-lights');
      if (lights) lights.style.display = active ? 'block' : 'none';
    }
  }
};
