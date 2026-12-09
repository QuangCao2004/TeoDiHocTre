/**
 * sewerCrossingScene backdrop blueprint for TrollKit v2.
 * Top-down sewer canal connecting Sewer Front (top) and Sewer Back (bottom).
 */
export const sewerCrossingScene = {
  template: `
<svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Nước cống xanh rêu mặc định -->
    <linearGradient id="sewer-cross-water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#064e3b" />
      <stop offset="50%" stop-color="#065f46" />
      <stop offset="100%" stop-color="#047857" />
    </linearGradient>
    <!-- Nước cống độc neon-lime (toxicMode = true) -->
    <linearGradient id="sewer-cross-toxic" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3f6212" />
      <stop offset="45%" stop-color="#65a30d" />
      <stop offset="100%" stop-color="#84cc16" />
    </linearGradient>
    <!-- Bờ bê tông trên & dưới -->
    <linearGradient id="sewer-bank-top" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#475569" />
      <stop offset="100%" stop-color="#64748b" />
    </linearGradient>
    <linearGradient id="sewer-bank-bot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64748b" />
      <stop offset="100%" stop-color="#475569" />
    </linearGradient>
    <!-- Quầng sáng đèn lồng ấm áp khi tắt đèn -->
    <radialGradient id="sewer-warm-spot" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.55" />
      <stop offset="55%" stop-color="#facc15" stop-opacity="0.16" />
      <stop offset="100%" stop-color="#facc15" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- 1. BỜ BÊ TÔNG TRÊN (y=0..120): CỐNG TRƯỚC (KHU A) -->
  <g id="sewer-top-bank">
    <rect x="0" y="0" width="1280" height="104" fill="url(#sewer-bank-top)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#334155" stroke-width="2" opacity="0.7">
      <line x1="0" y1="36" x2="1280" y2="36" />
      <line x1="0" y1="70" x2="1280" y2="70" />
      <line x1="120" y1="0" x2="120" y2="104" /><line x1="260" y1="0" x2="260" y2="104" />
      <line x1="400" y1="0" x2="400" y2="104" /><line x1="540" y1="0" x2="540" y2="104" />
      <line x1="740" y1="0" x2="740" y2="104" /><line x1="880" y1="0" x2="880" y2="104" />
      <line x1="1020" y1="0" x2="1020" y2="104" /><line x1="1160" y1="0" x2="1160" y2="104" />
    </g>

    <!-- Mép cửa thép hiện đại thò ra ở giữa bờ trên -->
    <g>
      <rect x="556" y="0" width="168" height="24" rx="4" fill="#334155" stroke="#0f172a" stroke-width="3" />
      <rect x="570" y="4" width="140" height="12" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
      <circle cx="702" cy="10" r="3.5" fill="#22c55e" stroke="#0f172a" stroke-width="1.2" />
    </g>

    <!-- Nắp song sắt thoát nước 2 bên -->
    <g fill="#1e293b" stroke="#0f172a" stroke-width="2.5">
      <rect x="150" y="22" width="76" height="32" rx="4" />
      <line x1="166" y1="22" x2="166" y2="54" stroke="#64748b" stroke-width="3" />
      <line x1="182" y1="22" x2="182" y2="54" stroke="#64748b" stroke-width="3" />
      <line x1="198" y1="22" x2="198" y2="54" stroke="#64748b" stroke-width="3" />
      <line x1="214" y1="22" x2="214" y2="54" stroke="#64748b" stroke-width="3" />

      <rect x="1044" y="22" width="76" height="32" rx="4" />
      <line x1="1060" y1="22" x2="1060" y2="54" stroke="#64748b" stroke-width="3" />
      <line x1="1076" y1="22" x2="1076" y2="54" stroke="#64748b" stroke-width="3" />
      <line x1="1092" y1="22" x2="1092" y2="54" stroke="#64748b" stroke-width="3" />
      <line x1="1108" y1="22" x2="1108" y2="54" stroke="#64748b" stroke-width="3" />
    </g>

    <!-- Mảng rêu ẩm trên bờ trên -->
    <g fill="#15803d" stroke="#0f172a" stroke-width="2" opacity="0.82">
      <ellipse cx="328" cy="84" rx="34" ry="12" />
      <ellipse cx="942" cy="78" rx="40" ry="14" />
    </g>

    <!-- Nhãn chỉ hướng Cống Trước -->
    <rect x="545" y="54" width="190" height="26" rx="13" fill="rgba(15,23,42,0.82)" stroke="#0f172a" stroke-width="2" />
    <text x="640" y="71" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">↑ CỐNG TRƯỚC (KHU A)</text>

    <!-- Bó vỉa cảnh báo vàng-đen trên (y=104..120) -->
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="0" y="104" width="1280" height="16" fill="#facc15" />
      <rect x="80" y="104" width="80" height="16" fill="#1e293b" /><rect x="240" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="400" y="104" width="80" height="16" fill="#1e293b" /><rect x="560" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="720" y="104" width="80" height="16" fill="#1e293b" /><rect x="880" y="104" width="80" height="16" fill="#1e293b" />
      <rect x="1040" y="104" width="80" height="16" fill="#1e293b" /><rect x="1200" y="104" width="80" height="16" fill="#1e293b" />
    </g>
  </g>

  <!-- 2. KÊNH NƯỚC CỐNG Ở GIỮA (y=120..600) -->
  <g id="sewer-canal-layer">
    <rect id="sewer-water-bg" x="0" y="120" width="1280" height="480" fill="url(#sewer-cross-water)" />

    <!-- Gợn sóng dòng chảy ngang -->
    <g stroke="#34d399" stroke-width="2.6" stroke-linecap="round" opacity="0.32">
      <line x1="70" y1="162" x2="180" y2="162" /><line x1="420" y1="196" x2="540" y2="196" /><line x1="920" y1="168" x2="1060" y2="168" />
      <line x1="160" y1="274" x2="290" y2="274" /><line x1="680" y1="302" x2="820" y2="302" /><line x1="1040" y1="268" x2="1170" y2="268" />
      <line x1="110" y1="420" x2="240" y2="420" /><line x1="560" y1="448" x2="700" y2="448" /><line x1="960" y1="418" x2="1090" y2="418" />
      <line x1="220" y1="534" x2="350" y2="534" /><line x1="740" y1="558" x2="880" y2="558" /><line x1="1080" y1="528" x2="1200" y2="528" />
    </g>

    <!-- Bong bóng nổi thường -->
    <g fill="#a7f3d0" stroke="#042f2e" stroke-width="1.6" opacity="0.68">
      <circle cx="196" cy="212" r="5" /><circle cx="208" cy="204" r="3" />
      <circle cx="886" cy="244" r="5.5" /><circle cx="348" cy="486" r="5" />
      <circle cx="984" cy="496" r="6" /><circle cx="998" cy="486" r="3.2" />
    </g>

    <!-- Bong bóng độc phát sáng (chỉ hiện khi toxicMode = true) -->
    <g id="sewer-toxic-bubbles" style="display: none;" fill="#d9f99d" stroke="#365314" stroke-width="2">
      <circle cx="140" cy="240" r="9" /><circle cx="360" cy="154" r="7" />
      <circle cx="510" cy="252" r="8" /><circle cx="790" cy="204" r="10" />
      <circle cx="1110" cy="220" r="8" /><circle cx="250" cy="462" r="9" />
      <circle cx="620" cy="512" r="7" /><circle cx="860" cy="472" r="10" />
      <circle cx="1140" cy="510" r="8" />
    </g>

    <!-- Miệng ống cống xả hai bên mép trái/phải -->
    <g fill="#475569" stroke="#0f172a" stroke-width="3">
      <rect x="-4" y="158" width="24" height="40" rx="4" />
      <rect x="-4" y="412" width="24" height="40" rx="4" />
      <rect x="1260" y="268" width="24" height="40" rx="4" />
      <rect x="1260" y="524" width="24" height="40" rx="4" />
    </g>

    <!-- Dải đảo bê tông / đá bước an toàn ở giữa kênh (y=342..378, tâm y=360) -->
    <g id="sewer-median-island">
      <rect x="0" y="344" width="1280" height="36" fill="rgba(4,47,46,0.45)" />
      <rect x="0" y="342" width="1280" height="36" fill="#64748b" stroke="#0f172a" stroke-width="3.2" />
      <g stroke="#334155" stroke-width="2.2">
        <line x1="160" y1="342" x2="160" y2="378" /><line x1="320" y1="342" x2="320" y2="378" />
        <line x1="480" y1="342" x2="480" y2="378" /><line x1="640" y1="342" x2="640" y2="378" />
        <line x1="800" y1="342" x2="800" y2="378" /><line x1="960" y1="342" x2="960" y2="378" />
        <line x1="1120" y1="342" x2="1120" y2="378" />
      </g>
      <ellipse cx="242" cy="360" rx="22" ry="7" fill="#15803d" opacity="0.7" />
      <ellipse cx="1018" cy="362" rx="26" ry="7" fill="#15803d" opacity="0.7" />
      <rect x="572" y="350" width="136" height="20" rx="10" fill="rgba(15,23,42,0.75)" />
      <text x="640" y="364" text-anchor="middle" fill="#a7f3d0" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">ĐẢO NGHỈ AN TOÀN</text>
    </g>
  </g>

  <!-- 3. BỜ BÊ TÔNG DƯỚI (y=600..720): CỐNG SAU (KHU B) -->
  <g id="sewer-bottom-bank">
    <!-- Bó vỉa cảnh báo vàng-đen dưới (y=600..616) -->
    <g stroke="#0f172a" stroke-width="2.5">
      <rect x="0" y="600" width="1280" height="16" fill="#facc15" />
      <rect x="80" y="600" width="80" height="16" fill="#1e293b" /><rect x="240" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="400" y="600" width="80" height="16" fill="#1e293b" /><rect x="560" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="720" y="600" width="80" height="16" fill="#1e293b" /><rect x="880" y="600" width="80" height="16" fill="#1e293b" />
      <rect x="1040" y="600" width="80" height="16" fill="#1e293b" /><rect x="1200" y="600" width="80" height="16" fill="#1e293b" />
    </g>

    <rect x="0" y="616" width="1280" height="104" fill="url(#sewer-bank-bot)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#334155" stroke-width="2" opacity="0.7">
      <line x1="0" y1="650" x2="1280" y2="650" /><line x1="0" y1="684" x2="1280" y2="684" />
      <line x1="120" y1="616" x2="120" y2="720" /><line x1="260" y1="616" x2="260" y2="720" />
      <line x1="400" y1="616" x2="400" y2="720" /><line x1="540" y1="616" x2="540" y2="720" />
      <line x1="740" y1="616" x2="740" y2="720" /><line x1="880" y1="616" x2="880" y2="720" />
      <line x1="1020" y1="616" x2="1020" y2="720" /><line x1="1160" y1="616" x2="1160" y2="720" />
    </g>

    <!-- Mảng rêu & van ống nước đỏ bên bờ dưới -->
    <g fill="#15803d" stroke="#0f172a" stroke-width="2" opacity="0.82">
      <ellipse cx="206" cy="676" rx="38" ry="13" />
      <ellipse cx="896" cy="642" rx="30" ry="11" />
    </g>
    <g>
      <circle cx="1064" cy="672" r="22" fill="none" stroke="#0f172a" stroke-width="9" />
      <circle cx="1064" cy="672" r="22" fill="none" stroke="#dc2626" stroke-width="5" />
      <line x1="1044" y1="672" x2="1084" y2="672" stroke="#0f172a" stroke-width="4" />
      <line x1="1064" y1="652" x2="1064" y2="692" stroke="#0f172a" stroke-width="4" />
      <circle cx="1064" cy="672" r="6" fill="#facc15" stroke="#0f172a" stroke-width="2" />
    </g>

    <!-- Đèn lồng nhỏ tỏa sáng góc trái bờ dưới -->
    <circle cx="348" cy="668" r="56" fill="url(#sewer-warm-spot)" />
    <circle cx="348" cy="668" r="12" fill="#fde047" stroke="#0f172a" stroke-width="2.6" />

    <!-- Nhãn chỉ hướng Cống Sau -->
    <rect x="545" y="638" width="190" height="26" rx="13" fill="rgba(15,23,42,0.82)" stroke="#0f172a" stroke-width="2" />
    <text x="640" y="655" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">↓ CỐNG SAU (KHU B)</text>
  </g>

  <!-- 4. LỚP PHỦ TỐI & QUẦNG ĐÈN RỌI (darkMode = true) -->
  <g id="sewer-dark-layer" style="display: none;" pointer-events="none">
    <rect x="0" y="0" width="1280" height="720" fill="#020617" opacity="0.52" />
    <circle cx="640" cy="68" r="175" fill="url(#sewer-warm-spot)" />
    <circle cx="640" cy="360" r="190" fill="url(#sewer-warm-spot)" />
    <circle cx="640" cy="662" r="175" fill="url(#sewer-warm-spot)" />
  </g>
</svg>
  `,

  initialState: {
    toxicMode: false,
    darkMode: false,
    fastCurrent: false
  },

  states: {
    toxicMode(el, isToxic) {
      const waterBg = el.querySelector('#sewer-water-bg');
      const toxicBubbles = el.querySelector('#sewer-toxic-bubbles');
      if (waterBg) waterBg.setAttribute('fill', isToxic ? 'url(#sewer-cross-toxic)' : 'url(#sewer-cross-water)');
      if (toxicBubbles) toxicBubbles.style.display = isToxic ? 'block' : 'none';
    },
    darkMode(el, isDark) {
      const darkLayer = el.querySelector('#sewer-dark-layer');
      if (darkLayer) darkLayer.style.display = isDark ? 'block' : 'none';
    },
    fastCurrent() {
      // Read directly by sewerCrossingGame controller (multiplies current speed x1.45)
    }
  }
};
