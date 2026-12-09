/**
 * Sewer Front (Cống Trước — Khu A) backdrop scene blueprint for TrollKit v2.
 * Features a Modern Industrial Airtight Steel Door ("CỬA CHỐNG MÙI • KHU B").
 */
export const sewerFrontScene = {
  template: `
<svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Tường hầm cống vòm bê tông ẩm -->
    <linearGradient id="sewer-wall-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="30%" stop-color="#1e293b" />
      <stop offset="78%" stop-color="#334155" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
    <!-- Ống cống gỉ sét chạy ngang trên cao -->
    <linearGradient id="sewer-pipe-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9a3412" />
      <stop offset="40%" stop-color="#7c2d12" />
      <stop offset="100%" stop-color="#431407" />
    </linearGradient>
    <!-- Luồng nắng chiếu xéo từ nắp cống cổng sau -->
    <linearGradient id="sewer-shaft-grad" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.5" />
      <stop offset="55%" stop-color="#fde047" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#fef9c3" stop-opacity="0" />
    </linearGradient>
    <!-- Quầng sáng đèn lồng vàng -->
    <radialGradient id="sewer-lamp-cone-grad" cx="50%" cy="22%" r="65%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.72" />
      <stop offset="45%" stop-color="#facc15" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#facc15" stop-opacity="0" />
    </radialGradient>
    <!-- Lối đi bê tông -->
    <linearGradient id="sewer-walkway-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64748b" />
      <stop offset="65%" stop-color="#475569" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <!-- Kênh nước cống xanh rêu -->
    <linearGradient id="sewer-water-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#115e59" />
      <stop offset="35%" stop-color="#134e4a" />
      <stop offset="100%" stop-color="#042f2e" />
    </linearGradient>
    <!-- Dòng nước xả từ van -->
    <linearGradient id="sewer-stream-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5eead4" stop-opacity="0.9" />
      <stop offset="50%" stop-color="#14b8a6" stop-opacity="0.92" />
      <stop offset="100%" stop-color="#0f766e" stop-opacity="0.95" />
    </linearGradient>
    <!-- Cánh cửa thép công nghiệp chải xước -->
    <linearGradient id="sewer-steel-panel-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#94a3b8" />
      <stop offset="42%" stop-color="#64748b" />
      <stop offset="78%" stop-color="#475569" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <!-- Kính cửa sổ tròn trên cửa thép -->
    <linearGradient id="sewer-porthole-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#bae6fd" />
      <stop offset="55%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#0c4a6e" />
    </linearGradient>
    <!-- Họa tiết vạch cảnh báo vàng-đen công nghiệp -->
    <pattern id="sewer-hazard-pattern" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="12" height="24" fill="#facc15" />
      <rect x="12" width="12" height="24" fill="#0f172a" />
    </pattern>
    <!-- ClipPath giúp cánh cửa thép trượt gọn vào hốc tường bên phải -->
    <clipPath id="sewer-door-clip">
      <rect x="928" y="256" width="234" height="242" rx="4" />
    </clipPath>
  </defs>

  <!-- 1. TƯỜNG HẦM CỐNG VÒM BÊ TÔNG & GẠCH ẨM -->
  <rect id="sewer-wall-bg" x="0" y="0" width="1280" height="505" fill="url(#sewer-wall-grad)" />

  <!-- Trần vòm tối -->
  <path d="M0 0 L1280 0 L1280 112 Q640 34 0 112 Z" fill="#0f172a" stroke="#0f172a" stroke-width="3" />
  <path d="M0 112 Q640 34 1280 112" fill="none" stroke="#475569" stroke-width="3" opacity="0.55" />

  <!-- Khối tường bê tông bên phải đỡ cửa thép công nghiệp -->
  <rect x="844" y="182" width="436" height="318" fill="#334155" stroke="#0f172a" stroke-width="3.5" />
  <rect x="844" y="182" width="436" height="14" fill="#475569" stroke="#0f172a" stroke-width="2.5" />

  <!-- Họa tiết gạch & vết nước ố trên tường -->
  <g fill="#475569" stroke="#0f172a" stroke-width="2" opacity="0.34" pointer-events="none">
    <rect x="260" y="176" width="48" height="20" rx="2" />
    <rect x="312" y="176" width="48" height="20" rx="2" />
    <rect x="286" y="200" width="48" height="20" rx="2" />
    <rect x="650" y="196" width="48" height="20" rx="2" />
    <rect x="702" y="196" width="48" height="20" rx="2" />
    <rect x="676" y="220" width="48" height="20" rx="2" />
    <rect x="440" y="388" width="46" height="20" rx="2" />
    <rect x="490" y="388" width="46" height="20" rx="2" />
    <rect x="466" y="412" width="46" height="20" rx="2" />
  </g>

  <!-- Mảng rêu xanh & vệt nước chảy -->
  <g stroke="#0f172a" stroke-width="2" stroke-linejoin="round" pointer-events="none">
    <path d="M242 96 Q256 134 268 114 Q280 144 294 108 Z" fill="#15803d" opacity="0.86" />
    <path d="M740 94 Q754 132 768 112 Q782 138 796 102 Z" fill="#16a34a" opacity="0.8" />
    <path d="M26 498 Q44 468 68 482 Q88 464 104 498 Z" fill="#15803d" opacity="0.85" />
    <path d="M786 498 Q806 474 824 486 Q836 472 848 498 Z" fill="#16a34a" opacity="0.78" />
  </g>

  <!-- 2. ỐNG CỐNG GỈ SÉT CHẠY NGANG TRÊN CAO -->
  <g id="sewer-overhead-pipe">
    <rect x="0" y="128" width="1280" height="34" fill="url(#sewer-pipe-grad)" stroke="#0f172a" stroke-width="3.5" />
    <line x1="0" y1="136" x2="1280" y2="136" stroke="#fdba74" stroke-width="2.8" opacity="0.3" />
    <g fill="#7c2d12" stroke="#0f172a" stroke-width="3">
      <rect x="278" y="122" width="22" height="46" rx="4" />
      <rect x="646" y="122" width="22" height="46" rx="4" />
      <rect x="910" y="122" width="22" height="46" rx="4" />
    </g>
    <path d="M289 172 Q294 182 289 187 Q284 182 289 172 Z" fill="#2dd4bf" stroke="#0f172a" stroke-width="1.6" />
  </g>

  <!-- 3. BÊN TRÁI (x=90..210): GIẾNG NẮP CỐNG, TIA NẮNG & THANG SẮT -->
  <g id="sewer-manhole-shaft">
    <rect x="92" y="0" width="116" height="78" fill="#334155" stroke="#0f172a" stroke-width="3.6" />
    <rect x="104" y="0" width="92" height="66" fill="#0f172a" />
    <ellipse cx="150" cy="18" rx="46" ry="12" fill="#7dd3fc" stroke="#0f172a" stroke-width="2.8" />
    <ellipse cx="150" cy="18" rx="32" ry="7" fill="#fef08a" opacity="0.88" />
    <rect x="84" y="70" width="132" height="14" rx="4" fill="#475569" stroke="#0f172a" stroke-width="3" />
  </g>

  <!-- Tia nắng chiếu xéo từ miệng nắp cống -->
  <polygon id="sewer-daylight-beam" points="104,80 196,80 315,545 64,545" fill="url(#sewer-shaft-grad)" pointer-events="none" />

  <!-- Thang sắt vàng-thép leo xuống lối đi (#sewer-ladder) -->
  <g id="sewer-ladder" class="interactive-prop">
    <ellipse cx="150" cy="522" rx="42" ry="7" fill="rgba(15,23,42,0.34)" />
    <rect x="118" y="64" width="11" height="456" rx="4" fill="#eab308" stroke="#0f172a" stroke-width="3" />
    <rect x="171" y="64" width="11" height="456" rx="4" fill="#eab308" stroke="#0f172a" stroke-width="3" />
    <g fill="#facc15" stroke="#0f172a" stroke-width="2.6">
      <rect x="125" y="102" width="50" height="9" rx="3" />
      <rect x="125" y="150" width="50" height="9" rx="3" />
      <rect x="125" y="198" width="50" height="9" rx="3" />
      <rect x="125" y="246" width="50" height="9" rx="3" />
      <rect x="125" y="294" width="50" height="9" rx="3" />
      <rect x="125" y="342" width="50" height="9" rx="3" />
      <rect x="125" y="390" width="50" height="9" rx="3" />
      <rect x="125" y="438" width="50" height="9" rx="3" />
      <rect x="125" y="486" width="50" height="9" rx="3" />
    </g>
  </g>

  <!-- 4. ĐÈN LỒNG VÀNG TREO TRẦN (#sewer-lamp) & QUẦNG SÁNG (#sewer-light-cone) -->
  <g id="sewer-light-cone" pointer-events="none">
    <ellipse cx="556" cy="290" rx="190" ry="185" fill="url(#sewer-lamp-cone-grad)" />
  </g>
  <g id="sewer-lamp" class="interactive-prop">
    <line x1="556" y1="54" x2="556" y2="186" stroke="#0f172a" stroke-width="4.5" />
    <path d="M524 202 Q556 176 588 202 Z" fill="#475569" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
    <circle id="sewer-lamp-bulb" cx="556" cy="214" r="14" fill="#fde047" stroke="#0f172a" stroke-width="2.8" />
    <path d="M540 204 L540 224 Q556 236 572 224 L572 204" fill="none" stroke="#0f172a" stroke-width="2.6" />
    <line x1="556" y1="202" x2="556" y2="230" stroke="#0f172a" stroke-width="2.2" />
  </g>

  <!-- 5. CÁC PROP TƯƠNG TÁC GIỮA TƯỜNG -->
  <!-- Biển cảnh báo mốc meo nghiêng nhẹ (#sewer-sign) -->
  <g id="sewer-sign" class="interactive-prop" transform="rotate(-2.5 606 324)">
    <rect x="506" y="282" width="212" height="90" rx="8" fill="rgba(15,23,42,0.32)" />
    <rect x="500" y="276" width="212" height="90" rx="8" fill="#fef08a" stroke="#0f172a" stroke-width="3.4" />
    <rect x="506" y="282" width="200" height="27" rx="4" fill="#dc2626" stroke="#0f172a" stroke-width="2.4" />
    <text x="606" y="300" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="900">CỐNG THCS TROLL</text>
    <text x="606" y="330" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="900">CẤM BƠI</text>
    <text x="606" y="351" text-anchor="middle" fill="#b91c1c" font-family="'Segoe UI', sans-serif" font-size="10.2" font-weight="800">(CÓ CÁ SẤU... CHẮC VẬY)</text>
    <path d="M502 348 Q518 342 528 364 L502 364 Z" fill="#15803d" opacity="0.55" />
    <circle cx="510" cy="286" r="2.5" fill="#78350f" stroke="#0f172a" stroke-width="1.2" />
    <circle cx="702" cy="286" r="2.5" fill="#78350f" stroke="#0f172a" stroke-width="1.2" />
    <circle cx="510" cy="356" r="2.5" fill="#78350f" stroke="#0f172a" stroke-width="1.2" />
    <circle cx="702" cy="356" r="2.5" fill="#78350f" stroke="#0f172a" stroke-width="1.2" />
  </g>

  <!-- Ống xả tường + Van nước đỏ xoay được (#sewer-valve) -->
  <g id="sewer-valve-pipe">
    <rect x="276" y="314" width="112" height="32" rx="6" fill="url(#sewer-pipe-grad)" stroke="#0f172a" stroke-width="3.2" />
    <ellipse cx="388" cy="330" rx="10" ry="18" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
  </g>

  <g id="sewer-valve" class="interactive-prop">
    <rect x="322" y="294" width="14" height="22" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2.6" />
    <g id="sewer-valve-wheel" style="transform-box: fill-box; transform-origin: center; transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);">
      <circle cx="329" cy="280" r="26" fill="none" stroke="#0f172a" stroke-width="11" />
      <circle cx="329" cy="280" r="26" fill="none" stroke="#dc2626" stroke-width="6" />
      <line x1="306" y1="280" x2="352" y2="280" stroke="#0f172a" stroke-width="5.5" stroke-linecap="round" />
      <line x1="329" y1="257" x2="329" y2="303" stroke="#0f172a" stroke-width="5.5" stroke-linecap="round" />
      <line x1="306" y1="280" x2="352" y2="280" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />
      <line x1="329" y1="257" x2="329" y2="303" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="329" cy="280" r="7" fill="#facc15" stroke="#0f172a" stroke-width="2.5" />
    </g>
  </g>

  <!-- Hang chuột tối (#sewer-rat-hole) + Chuột ló đầu & mắt vàng (#sewer-rat-eyes) -->
  <g id="sewer-rat-hole" class="interactive-prop">
    <path d="M748 498 L748 450 A28 28 0 0 1 804 450 L804 498 Z" fill="#020617" stroke="#0f172a" stroke-width="3.5" />
    <path d="M742 498 L742 448 A34 34 0 0 1 810 448 L810 498" fill="none" stroke="#475569" stroke-width="4" stroke-dasharray="14 6" />
    <!-- Chuột hoạt hình ló đầu tinh nghịch -->
    <g id="sewer-rat-eyes">
      <!-- Tai chuột -->
      <circle cx="764" cy="462" r="8" fill="#64748b" stroke="#0f172a" stroke-width="2.2" />
      <circle cx="764" cy="462" r="4" fill="#fda4af" />
      <circle cx="788" cy="462" r="8" fill="#64748b" stroke="#0f172a" stroke-width="2.2" />
      <circle cx="788" cy="462" r="4" fill="#fda4af" />
      <!-- Mặt chuột -->
      <ellipse cx="776" cy="476" rx="17" ry="14" fill="#94a3b8" stroke="#0f172a" stroke-width="2.4" />
      <!-- Đôi mắt vàng sáng -->
      <ellipse cx="769" cy="472" rx="4.5" ry="3.6" fill="#fde047" stroke="#0f172a" stroke-width="1.4" />
      <ellipse cx="783" cy="472" rx="4.5" ry="3.6" fill="#fde047" stroke="#0f172a" stroke-width="1.4" />
      <circle cx="770" cy="472" r="1.6" fill="#0f172a" />
      <circle cx="784" cy="472" r="1.6" fill="#0f172a" />
      <!-- Mũi hồng & râu -->
      <circle cx="776" cy="480" r="3" fill="#fb7185" stroke="#0f172a" stroke-width="1.4" />
      <path d="M760 479 L752 477 M760 482 L753 484 M792 479 L800 477 M792 482 L799 484" stroke="#e2e8f0" stroke-width="1.4" stroke-linecap="round" />
    </g>
  </g>

  <!-- 6. BÊN PHẢI (x=862..1185): CỬA THÉP CÔNG NGHIỆP HIỆN ĐẠI CHỐNG MÙI -->
  <!-- Đèn hiệu cảnh báo phía trên cửa (#sewer-door-beacon) -->
  <g id="sewer-door-beacon-wrap">
    <rect x="1032" y="198" width="28" height="10" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2.5" />
    <path id="sewer-door-beacon" d="M1036 198 A10 10 0 0 1 1056 198 Z" fill="#ef4444" stroke="#0f172a" stroke-width="2.5" />
  </g>

  <!-- Bảng mã điện tử gắn tường bên trái cửa (#sewer-door-keypad) -->
  <g id="sewer-door-keypad" class="interactive-prop">
    <rect x="862" y="340" width="40" height="78" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
    <rect x="868" y="347" width="28" height="16" rx="2.5" fill="#020617" stroke="#475569" stroke-width="1.5" />
    <!-- Đèn LED trạng thái khóa/mở (#sewer-door-led) -->
    <circle id="sewer-door-led" cx="882" cy="355" r="4.5" fill="#ef4444" stroke="#0f172a" stroke-width="1.2" />
    <!-- Bàn phím 3x3 -->
    <g fill="#cbd5e1" stroke="#0f172a" stroke-width="1">
      <rect x="869" y="370" width="7" height="7" rx="1.2" /><rect x="879" y="370" width="7" height="7" rx="1.2" /><rect x="889" y="370" width="7" height="7" rx="1.2" />
      <rect x="869" y="381" width="7" height="7" rx="1.2" /><rect x="879" y="381" width="7" height="7" rx="1.2" /><rect x="889" y="381" width="7" height="7" rx="1.2" />
      <rect x="869" y="392" width="7" height="7" rx="1.2" /><rect x="879" y="392" width="7" height="7" rx="1.2" /><rect x="889" y="392" width="7" height="7" rx="1.2" />
    </g>
    <rect x="871" y="405" width="22" height="6" rx="2" fill="#38bdf8" opacity="0.7" />
  </g>

  <!-- Cụm Cửa Thép Kín Khí (#sewer-steel-door) -->
  <g id="sewer-steel-door" class="interactive-prop">
    <!-- Biển hiệu công nghiệp trên đỉnh khung cửa -->
    <rect x="920" y="212" width="250" height="28" rx="5" fill="#0f172a" stroke="#0f172a" stroke-width="3" />
    <rect x="924" y="216" width="242" height="20" rx="3" fill="#1e293b" stroke="#facc15" stroke-width="1.8" />
    <text x="1045" y="230" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" letter-spacing="0.4">CỬA NGẦM • NHÀ KHO TRƯỜNG</text>

    <!-- Khung cửa thép dày có vạch cảnh báo vàng-đen -->
    <rect x="910" y="240" width="270" height="260" rx="7" fill="url(#sewer-hazard-pattern)" stroke="#0f172a" stroke-width="4" />
    <rect x="924" y="252" width="242" height="248" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />

    <!-- Lòng hầm tối phía sau cửa (#sewer-door-interior) -->
    <g id="sewer-door-interior">
      <rect x="928" y="256" width="234" height="242" fill="#020617" />
      <path d="M956 498 L956 320 A90 90 0 0 1 1134 320 L1134 498" fill="none" stroke="#1e293b" stroke-width="3" />
      <path d="M988 498 L988 345 A58 58 0 0 1 1102 345 L1102 498" fill="none" stroke="#0f172a" stroke-width="2.5" />
      <!-- Mũi tên xanh phát sáng chỉ lối vào Nhà Kho Trường -->
      <rect x="966" y="346" width="158" height="32" rx="6" fill="#052e16" stroke="#22c55e" stroke-width="2.2" />
      <text x="1045" y="367" text-anchor="middle" fill="#4ade80" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="900">→ NHÀ KHO TRƯỜNG</text>
    </g>

    <!-- Cánh cửa thép trượt ngang nằm trong clipPath để trượt gọn vào tường -->
    <g clip-path="url(#sewer-door-clip)">
      <g id="sewer-door-panel" style="transition: transform 0.55s cubic-bezier(0.34, 1.35, 0.64, 1);">
        <!-- Thân cánh cửa kim loại -->
        <rect x="928" y="256" width="234" height="242" fill="url(#sewer-steel-panel-grad)" stroke="#0f172a" stroke-width="3.2" />
        <!-- Vệt sáng bóng chéo trên thép -->
        <polygon points="948,494 1032,260 1064,260 980,494" fill="#ffffff" opacity="0.14" />
        <!-- Thanh gân gia cường ngang -->
        <rect x="932" y="274" width="226" height="14" fill="#334155" stroke="#0f172a" stroke-width="2.2" />
        <rect x="932" y="468" width="226" height="16" fill="#334155" stroke="#0f172a" stroke-width="2.2" />

        <!-- Cửa sổ tròn (Porthole) gia cố viền thép -->
        <circle cx="1045" cy="340" r="38" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
        <circle cx="1045" cy="340" r="28" fill="url(#sewer-porthole-grad)" stroke="#0f172a" stroke-width="2.8" />
        <path d="M1028 332 L1046 316 M1032 346 L1058 322" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />
        <!-- 4 đinh tán quanh cửa sổ tròn -->
        <circle cx="1045" cy="306" r="2.2" fill="#cbd5e1" /><circle cx="1045" cy="374" r="2.2" fill="#cbd5e1" />
        <circle cx="1011" cy="340" r="2.2" fill="#cbd5e1" /><circle cx="1079" cy="340" r="2.2" fill="#cbd5e1" />

        <!-- Nhãn stencil "KÍN KHÍ 100% / AIRTIGHT" -->
        <rect x="979" y="396" width="132" height="44" rx="5" fill="#0f172a" fill-opacity="0.78" stroke="#facc15" stroke-width="2" />
        <text x="1045" y="416" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="900">KÍN KHÍ 100%</text>
        <text x="1045" y="432" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="800" letter-spacing="1.2">AIRTIGHT</text>

        <!-- Tay nắm công nghiệp nặng bên mép trái cánh cửa -->
        <rect x="942" y="362" width="12" height="58" rx="5" fill="#facc15" stroke="#0f172a" stroke-width="2.8" />
        <!-- Đinh tán 4 góc cánh cửa -->
        <g fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5">
          <circle cx="942" cy="281" r="3" /><circle cx="1148" cy="281" r="3" />
          <circle cx="942" cy="476" r="3" /><circle cx="1148" cy="476" r="3" />
        </g>
      </g>
    </g>
  </g>

  <!-- 7. LỐI ĐI BÊ TÔNG (y=496..576) -->
  <g id="sewer-walkway">
    <rect x="0" y="496" width="1280" height="62" fill="url(#sewer-walkway-grad)" stroke="#0f172a" stroke-width="3.5" />
    <rect x="0" y="556" width="1280" height="22" fill="#334155" stroke="#0f172a" stroke-width="3" />
    <g stroke="#1e293b" stroke-width="2.2" opacity="0.55">
      <line x1="250" y1="496" x2="230" y2="556" />
      <line x1="510" y1="496" x2="500" y2="556" />
      <line x1="770" y1="496" x2="780" y2="556" />
      <line x1="1030" y1="496" x2="1050" y2="556" />
    </g>
    <!-- Vũng nước ẩm trên lối đi -->
    <ellipse cx="290" cy="532" rx="46" ry="9" fill="#0f766e" opacity="0.55" stroke="#1e293b" stroke-width="1.6" />
    <ellipse cx="700" cy="528" rx="52" ry="10" fill="#115e59" opacity="0.5" stroke="#1e293b" stroke-width="1.6" />
  </g>

  <!-- Đống rác hài hước trên lối đi (#sewer-junk-pile: giày cũ, lon bẹp, vịt cao su vàng) -->
  <g id="sewer-junk-pile" class="interactive-prop">
    <ellipse cx="566" cy="546" rx="56" ry="10" fill="rgba(15,23,42,0.3)" />
    <!-- Chiếc giày sneaker cũ -->
    <g transform="rotate(-10 530 538)">
      <path d="M510 538 L544 538 L548 546 L508 546 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2" />
      <path d="M512 528 L534 528 L544 538 L510 538 Z" fill="#ef4444" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
    </g>
    <!-- Lon nước ngọt bẹp -->
    <g transform="rotate(16 574 542)">
      <path d="M562 534 L586 532 L584 548 L564 550 Q570 542 562 534 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
    </g>
    <!-- Vịt cao su vàng siêu bựa -->
    <g transform="translate(604, 536)">
      <ellipse cx="0" cy="4" rx="13" ry="9" fill="#facc15" stroke="#0f172a" stroke-width="2.4" />
      <circle cx="8" cy="-6" r="8" fill="#facc15" stroke="#0f172a" stroke-width="2.4" />
      <polygon points="15,-7 22,-5 15,-2" fill="#f97316" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round" />
      <circle cx="10" cy="-7" r="1.8" fill="#0f172a" />
    </g>
  </g>

  <!-- 8. KÊNH NƯỚC CỐNG TIỀN CẢNH (y=576..720) & KHÚC GỖ TRÔI -->
  <g id="sewer-canal">
    <rect x="0" y="576" width="1280" height="144" fill="url(#sewer-water-grad)" stroke="#0f172a" stroke-width="3.5" />
    <g stroke="#2dd4bf" stroke-width="2.8" stroke-linecap="round" opacity="0.48">
      <line x1="72" y1="616" x2="188" y2="616" />
      <line x1="270" y1="664" x2="395" y2="664" />
      <line x1="530" y1="628" x2="670" y2="628" />
      <line x1="740" y1="678" x2="870" y2="678" />
      <line x1="150" y1="696" x2="250" y2="696" />
    </g>
    <g fill="#99f6e4" stroke="#042f2e" stroke-width="1.8" opacity="0.78">
      <circle cx="220" cy="636" r="5" /><circle cx="232" cy="628" r="3" />
      <circle cx="620" cy="672" r="5.5" /><circle cx="842" cy="624" r="4.5" />
    </g>
  </g>

  <!-- Dòng nước xả từ van đỏ (#sewer-valve-stream, bật khi valveOpen = true) -->
  <g id="sewer-valve-stream" style="display: none;" pointer-events="none">
    <path d="M388 316 Q426 320 428 368 L434 622 L402 622 L398 368 Q398 346 386 344 Z" fill="url(#sewer-stream-grad)" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
    <line x1="412" y1="348" x2="416" y2="610" stroke="#ccfbf1" stroke-width="3" stroke-dasharray="16 12" stroke-linecap="round" opacity="0.85" />
    <ellipse cx="418" cy="624" rx="34" ry="10" fill="#99f6e4" stroke="#0f172a" stroke-width="2.2" />
    <circle cx="386" cy="614" r="6" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8" />
    <circle cx="452" cy="612" r="7" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8" />
  </g>

  <!-- Khúc gỗ trôi bập bềnh (#sewer-floating-log) -->
  <g id="sewer-floating-log" class="interactive-prop">
    <ellipse cx="1072" cy="658" rx="102" ry="18" fill="none" stroke="#2dd4bf" stroke-width="3" opacity="0.65" />
    <path d="M988 634 L1152 634 Q1166 646 1152 660 L988 660 Q974 646 988 634 Z" fill="#92400e" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
    <ellipse cx="988" cy="647" rx="10" ry="13" fill="#fde68a" stroke="#0f172a" stroke-width="2.8" />
    <ellipse cx="988" cy="647" rx="4.5" ry="6" fill="none" stroke="#b45309" stroke-width="1.8" />
    <path d="M1014 642 L1082 642 M1052 652 L1134 652" stroke="#78350f" stroke-width="2.6" stroke-linecap="round" />
    <path d="M1094 634 Q1108 626 1122 634 Z" fill="#22c55e" stroke="#0f172a" stroke-width="1.8" />
  </g>

  <!-- 9. LỚP PHỦ TỐI ĐIỀU KHIỂN BỞI lightOn -->
  <rect id="sewer-dark-overlay" x="0" y="0" width="1280" height="720" fill="#020617" opacity="0" pointer-events="none" style="transition: opacity 0.35s ease;" />
</svg>
  `,

  initialState: {
    lightOn: true,
    valveOpen: false,
    ratPeeking: true,
    doorOpen: false
  },

  states: {
    lightOn(el, isOn) {
      const overlay = el.querySelector('#sewer-dark-overlay');
      const cone = el.querySelector('#sewer-light-cone');
      const bulb = el.querySelector('#sewer-lamp-bulb');
      if (overlay) overlay.setAttribute('opacity', isOn ? '0' : '0.62');
      if (cone) cone.style.opacity = isOn ? '1' : '0';
      if (bulb) bulb.setAttribute('fill', isOn ? '#fde047' : '#475569');
    },

    valveOpen(el, isOpen) {
      const wheel = el.querySelector('#sewer-valve-wheel');
      const stream = el.querySelector('#sewer-valve-stream');
      if (wheel) wheel.style.transform = isOpen ? 'rotate(135deg)' : '';
      if (stream) stream.style.display = isOpen ? 'block' : 'none';
    },

    ratPeeking(el, peeking) {
      const rat = el.querySelector('#sewer-rat-eyes');
      if (rat) rat.style.display = peeking ? 'block' : 'none';
    },

    doorOpen(el, isOpen) {
      const panel = el.querySelector('#sewer-door-panel');
      const led = el.querySelector('#sewer-door-led');
      const beacon = el.querySelector('#sewer-door-beacon');
      if (panel) panel.style.transform = isOpen ? 'translateX(226px)' : '';
      if (led) led.setAttribute('fill', isOpen ? '#22c55e' : '#ef4444');
      if (beacon) beacon.setAttribute('fill', isOpen ? '#22c55e' : '#ef4444');
    }
  }
};
