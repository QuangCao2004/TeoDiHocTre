/**
 * Sewer Back (Cống Sau — Khu B) backdrop scene blueprint for TrollKit v2.
 * Minimalist dead-end landing with a maintenance-blocked ladder.
 */
export const sewerBackScene = {
  template: `
<svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Tường hầm cống bê tông ẩm tối giản -->
    <linearGradient id="sb-wall-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="28%" stop-color="#1e293b" />
      <stop offset="82%" stop-color="#334155" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
    <!-- Ống kim loại chạy ngang trên cao -->
    <linearGradient id="sb-pipe-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64748b" />
      <stop offset="48%" stop-color="#475569" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
    <!-- Quầng sáng đèn lồng vàng công nghiệp -->
    <radialGradient id="sb-lamp-glow-grad" cx="50%" cy="22%" r="65%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.62" />
      <stop offset="48%" stop-color="#facc15" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#facc15" stop-opacity="0" />
    </radialGradient>
    <!-- Tia sáng mờ lọt qua nắp cống bên phải -->
    <linearGradient id="sb-shaft-beam" x1="0.5" y1="0" x2="0.45" y2="1">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.42" />
      <stop offset="55%" stop-color="#fde047" stop-opacity="0.13" />
      <stop offset="100%" stop-color="#fef9c3" stop-opacity="0" />
    </linearGradient>
    <!-- Lối đi bê tông (y=485..615) -->
    <linearGradient id="sb-walkway-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64748b" />
      <stop offset="68%" stop-color="#475569" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <!-- Kênh nước cống xanh rêu tiền cảnh (y=615..720) -->
    <linearGradient id="sb-water-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#115e59" />
      <stop offset="42%" stop-color="#134e4a" />
      <stop offset="100%" stop-color="#042f2e" />
    </linearGradient>
    <!-- Họa tiết vạch cảnh báo vàng-đen -->
    <pattern id="sb-hazard-pat" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="12" height="24" fill="#facc15" />
      <rect x="12" width="12" height="24" fill="#0f172a" />
    </pattern>
  </defs>

  <!-- 1. TƯỜNG HẦM CỐNG BÊ TÔNG & TRẦN VÒM TỐI GIẢN -->
  <rect id="sb-wall-bg" x="0" y="0" width="1280" height="492" fill="url(#sb-wall-grad)" />

  <!-- Trần vòm tối -->
  <path d="M0 0 L1280 0 L1280 104 Q640 30 0 104 Z" fill="#0f172a" stroke="#0f172a" stroke-width="3" />
  <path d="M0 104 Q640 30 1280 104" fill="none" stroke="#475569" stroke-width="2.5" opacity="0.48" />

  <!-- Họa tiết gạch nhẹ & vết nước ố trên tường -->
  <g fill="#475569" stroke="#0f172a" stroke-width="2" opacity="0.26" pointer-events="none">
    <rect x="180" y="196" width="52" height="20" rx="2" />
    <rect x="236" y="196" width="52" height="20" rx="2" />
    <rect x="208" y="220" width="52" height="20" rx="2" />
    <rect x="740" y="268" width="50" height="20" rx="2" />
    <rect x="794" y="268" width="50" height="20" rx="2" />
    <rect x="768" y="292" width="50" height="20" rx="2" />
  </g>
  <g fill="#0f172a" opacity="0.22" pointer-events="none">
    <path d="M352 142 Q358 210 348 260 Q360 220 364 142 Z" />
    <path d="M870 142 Q876 235 866 290 Q878 240 882 142 Z" />
  </g>

  <!-- Ống kim loại chạy ngang trên cao -->
  <g id="sb-overhead-pipe">
    <rect x="0" y="114" width="1280" height="28" fill="url(#sb-pipe-grad)" stroke="#0f172a" stroke-width="3.2" />
    <line x1="0" y1="121" x2="1280" y2="121" stroke="#cbd5e1" stroke-width="2.4" opacity="0.28" />
    <g fill="#475569" stroke="#0f172a" stroke-width="2.8">
      <rect x="290" y="109" width="20" height="38" rx="4" />
      <rect x="630" y="109" width="20" height="38" rx="4" />
      <rect x="920" y="109" width="20" height="38" rx="4" />
    </g>
  </g>

  <!-- 2. HAI ĐÈN TREO CÔNG NGHIỆP TỐI GIẢN (#sb-light-glows) -->
  <g id="sb-light-glows" pointer-events="none">
    <ellipse cx="340" cy="296" rx="195" ry="185" fill="url(#sb-lamp-glow-grad)" />
    <ellipse cx="810" cy="296" rx="195" ry="185" fill="url(#sb-lamp-glow-grad)" />
  </g>

  <g id="sb-lamp-left">
    <line x1="340" y1="54" x2="340" y2="180" stroke="#0f172a" stroke-width="4" />
    <path d="M312 194 Q340 172 368 194 Z" fill="#475569" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
    <circle id="sb-bulb-left" cx="340" cy="205" r="12" fill="#fde047" stroke="#0f172a" stroke-width="2.6" />
    <path d="M326 196 L326 214 Q340 225 354 214 L354 196" fill="none" stroke="#0f172a" stroke-width="2.4" />
  </g>

  <g id="sb-lamp-right">
    <line x1="810" y1="54" x2="810" y2="180" stroke="#0f172a" stroke-width="4" />
    <path d="M782 194 Q810 172 838 194 Z" fill="#475569" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
    <circle id="sb-bulb-right" cx="810" cy="205" r="12" fill="#fde047" stroke="#0f172a" stroke-width="2.6" />
    <path d="M796 196 L796 214 Q810 225 824 214 L824 196" fill="none" stroke="#0f172a" stroke-width="2.4" />
  </g>

  <!-- 3. BÊN TRÁI (LỐI MỞ KHÔNG CỬA): STENCIL "← KHU A" & BẾN BÊ TÔNG -->
  <g id="sb-left-open-stencil" opacity="0.88" pointer-events="none">
    <rect x="44" y="330" width="136" height="44" rx="8" fill="#0f172a" fill-opacity="0.55" stroke="#facc15" stroke-width="2.4" stroke-dasharray="8 5" />
    <text x="112" y="358" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="900" letter-spacing="1">← KHU A</text>
  </g>

  <!-- Biển chỉ hướng tối giản giữa trên tường (#sewer-direction-sign) -->
  <g id="sewer-direction-sign" class="interactive-prop">
    <rect x="386" y="220" width="388" height="58" rx="10" fill="rgba(15,23,42,0.34)" />
    <rect x="380" y="214" width="388" height="58" rx="10" fill="#0f172a" stroke="#0f172a" stroke-width="3.5" />
    <rect x="386" y="220" width="376" height="46" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2" />
    <text x="574" y="248" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="900">← BẾN KHÚC GỖ (KHU A)   |   ↑ PHỐ ĐỐI DIỆN (KẾ CHÚ TƯ)</text>
    <circle cx="394" cy="228" r="2.4" fill="#94a3b8" /><circle cx="754" cy="228" r="2.4" fill="#94a3b8" />
    <circle cx="394" cy="258" r="2.4" fill="#94a3b8" /><circle cx="754" cy="258" r="2.4" fill="#94a3b8" />
  </g>

  <!-- 4. LỐI ĐI BÊ TÔNG (y=485..615) -->
  <g id="sb-walkway">
    <rect x="0" y="485" width="1280" height="104" fill="url(#sb-walkway-grad)" stroke="#0f172a" stroke-width="3.5" />
    <rect x="0" y="589" width="1280" height="26" fill="#334155" stroke="#0f172a" stroke-width="3" />
    <!-- Vạch cảnh báo nhỏ bên mép trái lối mở -->
    <rect x="0" y="487" width="34" height="100" fill="url(#sb-hazard-pat)" stroke="#0f172a" stroke-width="2.6" />
    <!-- Vết nứt & vũng nước nhẹ -->
    <g stroke="#1e293b" stroke-width="2.2" opacity="0.52" fill="none">
      <line x1="290" y1="485" x2="264" y2="589" />
      <line x1="630" y1="485" x2="622" y2="589" />
      <line x1="930" y1="485" x2="948" y2="589" />
      <path d="M440 520 L462 532 L455 544" />
    </g>
    <ellipse cx="486" cy="548" rx="54" ry="10" fill="#0f766e" opacity="0.52" stroke="#1e293b" stroke-width="1.6" />
    <ellipse cx="808" cy="534" rx="44" ry="8" fill="#115e59" opacity="0.46" stroke="#1e293b" stroke-width="1.6" />
  </g>

  <!-- Thùng gỗ nhỏ trang trí nền (giữ cân bằng bố cục) -->
  <g id="sb-wooden-crate" pointer-events="none">
    <ellipse cx="268" cy="496" rx="52" ry="9" fill="rgba(15,23,42,0.34)" />
    <rect x="224" y="412" width="88" height="82" rx="6" fill="#b45309" stroke="#0f172a" stroke-width="3.4" />
    <rect x="234" y="422" width="68" height="62" rx="3" fill="#d97706" stroke="#0f172a" stroke-width="2.4" />
    <line x1="234" y1="442" x2="302" y2="442" stroke="#92400e" stroke-width="2.6" />
    <line x1="234" y1="464" x2="302" y2="464" stroke="#92400e" stroke-width="2.6" />
    <line x1="234" y1="422" x2="302" y2="484" stroke="#78350f" stroke-width="5" opacity="0.45" />
  </g>

  <!-- 5. BÊN PHẢI: GIẾNG NẮP CỐNG, THANG SẮT & RÀO BẢO TRÌ (MAP CHƯA RA) -->
  <g id="sb-manhole-shaft">
    <rect x="996" y="0" width="136" height="84" fill="#334155" stroke="#0f172a" stroke-width="3.6" />
    <rect x="1010" y="0" width="108" height="72" fill="#0f172a" />
    <ellipse cx="1064" cy="20" rx="52" ry="13" fill="#475569" stroke="#0f172a" stroke-width="3" />
    <ellipse cx="1064" cy="20" rx="46" ry="10" fill="none" stroke="#fef08a" stroke-width="2.5" stroke-dasharray="14 10" opacity="0.9" />
    <rect x="986" y="76" width="156" height="14" rx="4" fill="#475569" stroke="#0f172a" stroke-width="3" />
  </g>

  <!-- Tia sáng mờ rọi xuống từ khe nắp cống -->
  <polygon id="sb-daylight-beam" points="1014,88 1114,88 1188,554 932,554" fill="url(#sb-shaft-beam)" pointer-events="none" />

  <!-- Thang sắt leo lên Phố Đối Diện (#sewer-up-ladder) -->
  <g id="sewer-up-ladder" class="interactive-prop">
    <ellipse cx="1064" cy="542" rx="48" ry="8" fill="rgba(15,23,42,0.34)" />
    <rect x="1028" y="68" width="12" height="470" rx="4" fill="#eab308" stroke="#0f172a" stroke-width="3.2" />
    <rect x="1088" y="68" width="12" height="470" rx="4" fill="#eab308" stroke="#0f172a" stroke-width="3.2" />
    <g fill="#facc15" stroke="#0f172a" stroke-width="2.6">
      <rect x="1036" y="106" width="56" height="9" rx="3" />
      <rect x="1036" y="156" width="56" height="9" rx="3" />
      <rect x="1036" y="206" width="56" height="9" rx="3" />
      <rect x="1036" y="256" width="56" height="9" rx="3" />
      <rect x="1036" y="306" width="56" height="9" rx="3" />
      <rect x="1036" y="356" width="56" height="9" rx="3" />
      <rect x="1036" y="406" width="56" height="9" rx="3" />
      <rect x="1036" y="456" width="56" height="9" rx="3" />
      <rect x="1036" y="506" width="56" height="9" rx="3" />
    </g>
  </g>

  <!-- Rào chắn bảo trì trước thang (#sewer-maintenance-block) -->
  <g id="sewer-maintenance-block" class="interactive-prop">
    <g transform="rotate(-7 1064 308)">
      <rect x="946" y="298" width="236" height="18" rx="3" fill="url(#sb-hazard-pat)" stroke="#0f172a" stroke-width="2.6" />
    </g>
    <g transform="rotate(6 1064 456)">
      <rect x="942" y="446" width="244" height="18" rx="3" fill="url(#sb-hazard-pat)" stroke="#0f172a" stroke-width="2.6" />
    </g>

    <!-- Hai nón giao thông cam-trắng chắn dưới chân thang -->
    <g transform="translate(972, 526)">
      <ellipse cx="22" cy="34" rx="26" ry="7" fill="rgba(15,23,42,0.34)" />
      <rect x="2" y="26" width="40" height="9" rx="3" fill="#ea580c" stroke="#0f172a" stroke-width="2.6" />
      <polygon points="8,26 18,-18 26,-18 36,26" fill="#f97316" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <polygon points="13,10 16,-4 28,-4 31,10" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
    </g>
    <g transform="translate(1118, 526)">
      <ellipse cx="22" cy="34" rx="26" ry="7" fill="rgba(15,23,42,0.34)" />
      <rect x="2" y="26" width="40" height="9" rx="3" fill="#ea580c" stroke="#0f172a" stroke-width="2.6" />
      <polygon points="8,26 18,-18 26,-18 36,26" fill="#f97316" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <polygon points="13,10 16,-4 28,-4 31,10" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
    </g>

    <!-- Bảng treo "🚧 ĐANG BẢO TRÌ 🚧" -->
    <g id="sewer-maintenance-sign" transform="rotate(-2 1064 374)">
      <line x1="1014" y1="302" x2="1014" y2="328" stroke="#0f172a" stroke-width="3" />
      <line x1="1114" y1="302" x2="1114" y2="328" stroke="#0f172a" stroke-width="3" />
      <rect x="938" y="330" width="260" height="104" rx="10" fill="rgba(15,23,42,0.38)" />
      <rect x="932" y="324" width="260" height="104" rx="10" fill="url(#sb-hazard-pat)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="942" y="334" width="240" height="84" rx="6" fill="#fef08a" stroke="#0f172a" stroke-width="2.8" />
      <rect x="948" y="340" width="228" height="27" rx="4" fill="#0f172a" />
      <text x="1062" y="358" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900">🚧 ĐANG BẢO TRÌ 🚧</text>
      <text x="1062" y="386" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="900">LỐI LÊN PHỐ ĐỐI DIỆN</text>
      <text x="1062" y="406" text-anchor="middle" fill="#b91c1c" font-family="'Segoe UI', sans-serif" font-size="10.2" font-weight="800">(MAP CHƯA RA 🤡)</text>
    </g>
  </g>

  <!-- 6. KÊNH NƯỚC CỐNG TIỀN CẢNH (y=615..720) -->
  <g id="sb-canal">
    <rect x="0" y="615" width="1280" height="105" fill="url(#sb-water-grad)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#2dd4bf" stroke-width="2.6" stroke-linecap="round" opacity="0.45">
      <line x1="90" y1="646" x2="210" y2="646" />
      <line x1="360" y1="680" x2="495" y2="680" />
      <line x1="650" y1="652" x2="780" y2="652" />
      <line x1="940" y1="686" x2="1080" y2="686" />
    </g>
  </g>

  <!-- 7. LỚP PHỦ TỐI ĐIỀU KHIỂN BỞI lightOn -->
  <rect id="sb-dark-overlay" x="0" y="0" width="1280" height="720" fill="#020617" opacity="0" pointer-events="none" style="transition: opacity 0.35s ease;" />
</svg>
  `,

  initialState: {
    lightOn: true,
    maintenanceActive: true
  },

  states: {
    lightOn(el, isOn) {
      const overlay = el.querySelector('#sb-dark-overlay');
      const glows = el.querySelector('#sb-light-glows');
      const bulbL = el.querySelector('#sb-bulb-left');
      const bulbR = el.querySelector('#sb-bulb-right');
      if (overlay) overlay.setAttribute('opacity', isOn ? '0' : '0.64');
      if (glows) glows.style.opacity = isOn ? '1' : '0';
      if (bulbL) bulbL.setAttribute('fill', isOn ? '#fde047' : '#475569');
      if (bulbR) bulbR.setAttribute('fill', isOn ? '#fde047' : '#475569');
    },

    maintenanceActive(el, active) {
      const block = el.querySelector('#sewer-maintenance-block');
      if (block) block.style.display = active ? 'block' : 'none';
    }
  }
};
