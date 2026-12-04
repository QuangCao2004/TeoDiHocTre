/**
 * roadCrossingScene backdrop scene blueprint for TrollKit v2.
 * Top-down 2-way road connecting School Front Gate (top) and Opposite Sidewalk (bottom).
 */
export const roadCrossingScene = {
  template: `
<svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="cross-asphalt-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#334155" />
      <stop offset="12%" stop-color="#475569" />
      <stop offset="88%" stop-color="#475569" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <linearGradient id="cross-sidewalk-top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
    <linearGradient id="cross-sidewalk-bot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>
  </defs>

  <!-- 1. VỈA HÈ TRÊN (y=0..120): PHÍA CỔNG TRƯỜNG -->
  <g id="cross-top-sidewalk">
    <rect x="0" y="0" width="1280" height="104" fill="url(#cross-sidewalk-top)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#94a3b8" stroke-width="2">
      <line x1="0" y1="34" x2="1280" y2="34" />
      <line x1="0" y1="68" x2="1280" y2="68" />
      <line x1="80" y1="0" x2="80" y2="104" />
      <line x1="160" y1="0" x2="160" y2="104" />
      <line x1="240" y1="0" x2="240" y2="104" />
      <line x1="320" y1="0" x2="320" y2="104" />
      <line x1="400" y1="0" x2="400" y2="104" />
      <line x1="480" y1="0" x2="480" y2="104" />
      <line x1="560" y1="0" x2="560" y2="104" />
      <line x1="640" y1="0" x2="640" y2="104" />
      <line x1="720" y1="0" x2="720" y2="104" />
      <line x1="800" y1="0" x2="800" y2="104" />
      <line x1="880" y1="0" x2="880" y2="104" />
      <line x1="960" y1="0" x2="960" y2="104" />
      <line x1="1040" y1="0" x2="1040" y2="104" />
      <line x1="1120" y1="0" x2="1120" y2="104" />
      <line x1="1200" y1="0" x2="1200" y2="104" />
    </g>

    <!-- Mép bồn cây & trụ cổng trường nhìn từ trên xuống -->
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

    <!-- Nhãn chỉ hướng tinh tế -->
    <rect x="560" y="56" width="160" height="24" rx="12" fill="rgba(15,23,42,0.72)" />
    <text x="640" y="72" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">↑ PHÍA CỔNG TRƯỜNG</text>

    <!-- Bó vỉa vàng-đen trên (y=104..120) -->
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="0" y="104" width="1280" height="16" fill="#facc15" />
      <rect x="80" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="240" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="400" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="560" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="720" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="880" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="1040" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="1200" y="104" width="80" height="16" fill="#1e293b" />
    </g>
  </g>

  <!-- 2. MẶT ĐƯỜNG NHỰA 2 CHIỀU (y=120..600) -->
  <g id="cross-road-layer">
    <rect x="0" y="120" width="1280" height="480" fill="url(#cross-asphalt-grad)" />

    <!-- Vết nứt nhựa nhẹ -->
    <g fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" opacity="0.55">
      <path d="M180 190 L212 204 L228 196 L252 212" />
      <path d="M940 240 L968 252 L960 272" />
      <path d="M320 480 L356 492 L374 484" />
      <path d="M1040 510 L1076 498 L1098 514" />
    </g>

    <!-- Vũng nước mưa phản chiếu (chỉ hiện khi wetRoad = true) -->
    <g id="cross-wet-puddles" style="display: none;" opacity="0.65">
      <ellipse cx="260" cy="296" rx="76" ry="18" fill="#7dd3fc" stroke="#334155" stroke-width="2" />
      <ellipse cx="250" cy="293" rx="46" ry="8" fill="#e0f2fe" opacity="0.7" />
      <ellipse cx="960" cy="436" rx="88" ry="22" fill="#7dd3fc" stroke="#334155" stroke-width="2" />
      <ellipse cx="948" cy="432" rx="54" ry="9" fill="#e0f2fe" opacity="0.7" />
      <ellipse cx="440" cy="542" rx="64" ry="15" fill="#7dd3fc" stroke="#334155" stroke-width="2" />
    </g>

    <!-- Nắp cống gang hai bên mép đường -->
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="260" y="128" width="54" height="24" rx="3" fill="#334155" />
      <line x1="270" y1="128" x2="270" y2="152" />
      <line x1="282" y1="128" x2="282" y2="152" />
      <line x1="294" y1="128" x2="294" y2="152" />
      <line x1="306" y1="128" x2="306" y2="152" />

      <rect x="920" y="568" width="54" height="24" rx="3" fill="#334155" />
      <line x1="930" y1="568" x2="930" y2="592" />
      <line x1="942" y1="568" x2="942" y2="592" />
      <line x1="954" y1="568" x2="954" y2="592" />
      <line x1="966" y1="568" x2="966" y2="592" />
    </g>

    <!-- Mũi tên sơn trắng chỉ hướng 2 làn ngược chiều -->
    <g fill="#f8fafc" opacity="0.52">
      <path d="M260 238 L310 212 L310 228 L385 228 L385 248 L310 248 L310 264 Z" />
      <path d="M880 238 L930 212 L930 228 L1005 228 L1005 248 L930 248 L930 264 Z" />
      <path d="M385 482 L335 456 L335 472 L260 472 L260 492 L335 492 L335 508 Z" />
      <path d="M1005 482 L955 456 L955 472 L880 472 L880 492 L955 492 L955 508 Z" />
    </g>

    <!-- Vạch sang đường đi bộ (toggle qua crosswalkVisible) -->
    <g id="zebra-crosswalk" class="interactive-prop" fill="#f8fafc" opacity="0.78">
      <rect x="560" y="138" width="160" height="32" rx="3" />
      <rect x="560" y="196" width="160" height="32" rx="3" />
      <rect x="560" y="254" width="160" height="32" rx="3" />
      <rect x="560" y="312" width="160" height="32" rx="3" />
      <rect x="560" y="376" width="160" height="32" rx="3" />
      <rect x="560" y="434" width="160" height="32" rx="3" />
      <rect x="560" y="492" width="160" height="32" rx="3" />
      <rect x="560" y="550" width="160" height="32" rx="3" />
    </g>

    <!-- VẠCH VÀNG TIM ĐƯỜNG 2 CHIỀU (y=350..370) -->
    <g id="center-yellow-line" fill="#facc15" stroke="#0f172a" stroke-width="2">
      <rect x="24" y="354" width="92" height="12" rx="3" />
      <rect x="164" y="354" width="92" height="12" rx="3" />
      <rect x="304" y="354" width="92" height="12" rx="3" />
      <rect x="444" y="354" width="92" height="12" rx="3" />
      <rect x="744" y="354" width="92" height="12" rx="3" />
      <rect x="884" y="354" width="92" height="12" rx="3" />
      <rect x="1024" y="354" width="92" height="12" rx="3" />
      <rect x="1164" y="354" width="92" height="12" rx="3" />
    </g>
  </g>

  <!-- 3. VỈA HÈ DƯỚI (y=600..720): VỈA HÈ BÊN ĐƯỜNG -->
  <g id="cross-bottom-sidewalk">
    <!-- Bó vỉa vàng-đen dưới (y=600..616) -->
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="0" y="600" width="1280" height="16" fill="#facc15" />
      <rect x="80" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="240" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="400" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="560" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="720" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="880" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="1040" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="1200" y="600" width="80" height="16" fill="#1e293b" />
    </g>

    <rect x="0" y="616" width="1280" height="104" fill="url(#cross-sidewalk-bot)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#94a3b8" stroke-width="2">
      <line x1="0" y1="650" x2="1280" y2="650" />
      <line x1="0" y1="684" x2="1280" y2="684" />
      <line x1="80" y1="616" x2="80" y2="720" />
      <line x1="160" y1="616" x2="160" y2="720" />
      <line x1="240" y1="616" x2="240" y2="720" />
      <line x1="320" y1="616" x2="320" y2="720" />
      <line x1="400" y1="616" x2="400" y2="720" />
      <line x1="480" y1="616" x2="480" y2="720" />
      <line x1="560" y1="616" x2="560" y2="720" />
      <line x1="640" y1="616" x2="640" y2="720" />
      <line x1="720" y1="616" x2="720" y2="720" />
      <line x1="800" y1="616" x2="800" y2="720" />
      <line x1="880" y1="616" x2="880" y2="720" />
      <line x1="960" y1="616" x2="960" y2="720" />
      <line x1="1040" y1="616" x2="1040" y2="720" />
      <line x1="1120" y1="616" x2="1120" y2="720" />
      <line x1="1200" y1="616" x2="1200" y2="720" />
    </g>

    <!-- Nhãn chỉ hướng tinh tế -->
    <rect x="560" y="638" width="160" height="24" rx="12" fill="rgba(15,23,42,0.72)" />
    <text x="640" y="654" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">↓ VỈA HÈ BÊN ĐƯỜNG</text>

    <!-- Mép mái nhà chờ xe buýt & chồng lốp xe nhìn từ trên xuống -->
    <g>
      <rect x="110" y="676" width="320" height="44" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="3.5" />
      <line x1="136" y1="690" x2="404" y2="690" stroke="#7dd3fc" stroke-width="4" stroke-linecap="round" opacity="0.65" />
      <circle cx="990" cy="696" r="28" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
      <circle cx="990" cy="696" r="13" fill="#475569" stroke="#0f172a" stroke-width="2" />
      <circle cx="1050" cy="702" r="24" fill="#334155" stroke="#0f172a" stroke-width="3" />
      <circle cx="1050" cy="702" r="10" fill="#64748b" stroke="#0f172a" stroke-width="2" />
    </g>
  </g>

  <!-- Lớp phủ ban đêm -->
  <rect id="cross-night-overlay" x="0" y="0" width="1280" height="720" fill="#0f172a" opacity="0" pointer-events="none" />
</svg>
  `,

  initialState: {
    nightMode: false,
    crosswalkVisible: true,
    wetRoad: false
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
    }
  }
};
