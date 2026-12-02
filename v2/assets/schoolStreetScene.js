/**
 * Street backdrop scene blueprint for TrollKit v2 (connects seamlessly to the left of schoolFrontScene).
 * Polished Vietnamese cartoon/comic-book illustration style.
 */
export const schoolStreetScene = {
  template: `
<svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <!-- 1. Bầu trời, Mây, Chim & Chân trời (khớp pixel-for-pixel với schoolFrontScene) -->
  <defs>
    <linearGradient id="street-sky-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0ea5e9" />
      <stop offset="45%" stop-color="#7dd3fc" />
      <stop offset="82%" stop-color="#e0f2fe" />
      <stop offset="100%" stop-color="#fef9c3" />
    </linearGradient>
    <linearGradient id="street-sidewalk-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>
    <linearGradient id="street-inox-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="45%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#94a3b8" />
    </linearGradient>
    <linearGradient id="street-wall-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="100%" stop-color="#fde047" />
    </linearGradient>
    <linearGradient id="street-net-glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e293b" stop-opacity="0.88" />
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0.94" />
    </linearGradient>
    <radialGradient id="street-bulb-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95" />
      <stop offset="55%" stop-color="#facc15" stop-opacity="0.35" />
      <stop offset="100%" stop-color="#facc15" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect id="sky-bg" width="1280" height="550" fill="url(#street-sky-grad)" />

  <!-- Mây bồng bềnh viền đen + bóng xanh nhạt -->
  <g id="street-clouds">
    <g>
      <path d="M90 120 Q106 94 134 100 Q158 80 184 100 Q210 102 206 125 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M95 119 Q148 115 202 122 L94 121 Z" fill="#bae6fd" opacity="0.85" />
    </g>
    <g>
      <path d="M560 78 Q576 54 602 60 Q624 42 648 60 Q672 62 668 84 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M564 76 Q614 73 664 81 L564 79 Z" fill="#bae6fd" opacity="0.85" />
    </g>
    <g>
      <path d="M975 115 Q990 92 1015 97 Q1036 80 1058 97 Q1080 99 1076 119 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M979 114 Q1026 110 1072 117 L978 116 Z" fill="#bae6fd" opacity="0.85" />
    </g>
  </g>

  <!-- Đàn chim nhỏ bay xa -->
  <g fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" opacity="0.75">
    <path d="M350 92 Q358 84 366 91 Q374 84 382 92" />
    <path d="M394 76 Q400 70 406 75 Q412 70 418 76" />
    <path d="M845 86 Q852 79 859 85 Q866 79 873 86" />
  </g>

  <!-- Mái nhà phố & hàng cây xa tạo chiều sâu chân trời (y=392 khớp schoolFrontScene) -->
  <g opacity="0.5">
    <path d="M0 392 L0 326 L38 308 L80 328 L80 392 Z" fill="#93c5fd" />
    <path d="M970 392 L970 334 L1020 310 L1070 334 L1115 318 L1165 340 L1215 322 L1280 330 L1280 392 Z" fill="#93c5fd" />
    <circle cx="1010" cy="368" r="28" fill="#60a5fa" />
    <circle cx="1065" cy="374" r="24" fill="#60a5fa" />
    <circle cx="1225" cy="368" r="28" fill="#60a5fa" />
  </g>

  <!-- ===================================================================== -->
  <!-- 2. GÓC TRÁI (x=20..340): CYBERNET HỎA LONG                            -->
  <!-- ===================================================================== -->
  <g id="net-cafe">
    <!-- Thân nhà phố 2 tầng -->
    <rect x="20" y="168" width="320" height="374" fill="#cbd5e1" stroke="#0f172a" stroke-width="4" />
    <!-- Tầng 2: tường gạch xanh xám nhẹ + cửa sổ song sắt -->
    <rect x="22" y="170" width="316" height="108" fill="#e2e8f0" />
    <rect x="14" y="156" width="332" height="16" rx="2" fill="#475569" stroke="#0f172a" stroke-width="3.5" />
    <!-- Cửa sổ tầng 2 -->
    <g>
      <rect x="52" y="192" width="74" height="58" rx="3" fill="#334155" stroke="#0f172a" stroke-width="3" />
      <rect x="57" y="197" width="64" height="48" fill="#7dd3fc" opacity="0.7" />
      <line x1="76" y1="192" x2="76" y2="250" stroke="#0f172a" stroke-width="2.5" />
      <line x1="102" y1="192" x2="102" y2="250" stroke="#0f172a" stroke-width="2.5" />
      <line x1="52" y1="221" x2="126" y2="221" stroke="#0f172a" stroke-width="2.5" />
      <!-- Mái tôn nhỏ che cửa sổ -->
      <polygon points="44,192 134,192 128,180 50,180" fill="#0284c7" stroke="#0f172a" stroke-width="2.5" />
    </g>

    <!-- Cục nóng điều hòa treo tường (interactive) -->
    <g id="net-ac-unit" class="interactive-prop">
      <!-- Ống đồng bọc bảo ôn chạy vào tường -->
      <path d="M298 228 L316 228 L316 260" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M298 228 L316 228 L316 260" fill="none" stroke="#f8fafc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Giá đỡ sắt chữ L -->
      <line x1="216" y1="248" x2="216" y2="262" stroke="#0f172a" stroke-width="4" />
      <line x1="286" y1="248" x2="286" y2="262" stroke="#0f172a" stroke-width="4" />
      <!-- Vỏ cục nóng -->
      <rect x="204" y="196" width="94" height="54" rx="4" fill="#f1f5f9" stroke="#0f172a" stroke-width="3" />
      <rect x="208" y="200" width="86" height="8" fill="#cbd5e1" opacity="0.6" />
      <!-- Lưới quạt tròn -->
      <circle cx="236" cy="224" r="19" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
      <circle cx="236" cy="224" r="13" fill="none" stroke="#64748b" stroke-width="2" />
      <circle cx="236" cy="224" r="5" fill="#94a3b8" />
      <line x1="219" y1="224" x2="253" y2="224" stroke="#94a3b8" stroke-width="2" />
      <line x1="236" y1="207" x2="236" y2="241" stroke="#94a3b8" stroke-width="2" />
      <!-- Khe tản nhiệt bên phải -->
      <g stroke="#64748b" stroke-width="2.5" stroke-linecap="round">
        <line x1="266" y1="210" x2="288" y2="210" />
        <line x1="266" y1="218" x2="288" y2="218" />
        <line x1="266" y1="226" x2="288" y2="226" />
        <line x1="266" y1="234" x2="288" y2="234" />
      </g>
    </g>

    <!-- Biển hiệu đèn LED ("CYBERNET HỎA LONG") -->
    <g id="net-led-sign" class="interactive-prop">
      <rect x="28" y="274" width="304" height="72" rx="6" fill="#0f172a" stroke="#0f172a" stroke-width="4" />
      <rect x="34" y="280" width="292" height="60" rx="4" fill="#1e1b4b" stroke="#38bdf8" stroke-width="2" />
      <!-- Chấm đèn LED viền xen kẽ -->
      <g id="net-led-dots-a" fill="#facc15">
        <circle cx="44" cy="286" r="2.5" /><circle cx="72" cy="286" r="2.5" /><circle cx="100" cy="286" r="2.5" /><circle cx="128" cy="286" r="2.5" />
        <circle cx="156" cy="286" r="2.5" /><circle cx="184" cy="286" r="2.5" /><circle cx="212" cy="286" r="2.5" /><circle cx="240" cy="286" r="2.5" />
        <circle cx="268" cy="286" r="2.5" /><circle cx="296" cy="286" r="2.5" /><circle cx="318" cy="286" r="2.5" />
        <circle cx="44" cy="334" r="2.5" /><circle cx="100" cy="334" r="2.5" /><circle cx="156" cy="334" r="2.5" /><circle cx="212" cy="334" r="2.5" />
        <circle cx="268" cy="334" r="2.5" /><circle cx="318" cy="334" r="2.5" />
      </g>
      <g id="net-led-dots-b" fill="#f43f5e">
        <circle cx="58" cy="286" r="2.5" /><circle cx="86" cy="286" r="2.5" /><circle cx="114" cy="286" r="2.5" /><circle cx="142" cy="286" r="2.5" />
        <circle cx="170" cy="286" r="2.5" /><circle cx="198" cy="286" r="2.5" /><circle cx="226" cy="286" r="2.5" /><circle cx="254" cy="286" r="2.5" />
        <circle cx="282" cy="286" r="2.5" /><circle cx="310" cy="286" r="2.5" />
        <circle cx="72" cy="334" r="2.5" /><circle cx="128" cy="334" r="2.5" /><circle cx="184" cy="334" r="2.5" /><circle cx="240" cy="334" r="2.5" />
        <circle cx="296" cy="334" r="2.5" />
      </g>
      <!-- Chữ LED rực rỡ -->
      <g id="net-led-text">
        <text x="180" y="311" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="19" font-weight="900" letter-spacing="0.5">CYBERNET HỎA LONG</text>
        <text x="180" y="328" text-anchor="middle" fill="#4ade80" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="800" letter-spacing="0.8">★ 5K/H • MÁY LẠNH • MÌ TÔM TRỨNG ★</text>
      </g>
    </g>

    <!-- Cửa kính mờ Quán Net thấy lấp ló màn hình máy tính bên trong -->
    <g id="net-glass-door" class="interactive-prop">
      <!-- Khung nhôm cửa -->
      <rect x="40" y="362" width="280" height="180" fill="#334155" stroke="#0f172a" stroke-width="4" />
      <!-- Nền kính tối bên trong -->
      <rect x="48" y="370" width="264" height="170" fill="url(#street-net-glass)" />

      <!-- Lấp ló dãy màn hình máy tính & ghế gamer bên trong -->
      <g opacity="0.72">
        <!-- Bàn máy tính dài -->
        <rect x="54" y="472" width="252" height="12" fill="#475569" />
        <!-- Màn hình 1 (xanh dương) -->
        <rect x="68" y="422" width="54" height="38" rx="3" fill="#0ea5e9" stroke="#38bdf8" stroke-width="2" />
        <rect x="90" y="460" width="10" height="12" fill="#64748b" />
        <path d="M74 432 L114 432 M74 442 L102 442" stroke="#e0f2fe" stroke-width="2.5" opacity="0.6" />
        <!-- Màn hình 2 (tím) -->
        <rect x="150" y="422" width="54" height="38" rx="3" fill="#9333ea" stroke="#c084fc" stroke-width="2" />
        <rect x="172" y="460" width="10" height="12" fill="#64748b" />
        <circle cx="177" cy="441" r="9" fill="#f0abfc" opacity="0.45" />
        <!-- Màn hình 3 (xanh lá) -->
        <rect x="232" y="422" width="54" height="38" rx="3" fill="#16a34a" stroke="#4ade80" stroke-width="2" />
        <rect x="254" y="460" width="10" height="12" fill="#64748b" />
        <path d="M240 448 L254 434 L264 442 L278 428" fill="none" stroke="#bbf7d0" stroke-width="2.5" />
        <!-- Ghế gamer mờ -->
        <rect x="76" y="486" width="38" height="42" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2" />
        <rect x="158" y="486" width="38" height="42" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2" />
        <rect x="240" y="486" width="38" height="42" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2" />
      </g>

      <!-- Lớp kính mờ & vệt phản chiếu chéo -->
      <rect x="48" y="370" width="264" height="170" fill="#bae6fd" opacity="0.12" />
      <path d="M60 440 L125 375 M60 468 L153 375 M200 450 L275 375" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.22" />
      <!-- Khung chia cánh cửa kính trượt + tay nắm -->
      <line x1="180" y1="362" x2="180" y2="542" stroke="#0f172a" stroke-width="4" />
      <rect x="166" y="440" width="6" height="34" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
      <rect x="188" y="440" width="6" height="34" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
      <!-- Decal dán cửa kính "ĐẨY / KÉO" -->
      <rect x="128" y="446" width="32" height="18" rx="2" fill="#ef4444" stroke="#0f172a" stroke-width="1.5" />
      <text x="144" y="458" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">ĐẨY</text>
    </g>
  </g>

  <!-- ===================================================================== -->
  <!-- 3. GIỮA TRÁI (x=345..665): TIỆM PHOTO                                 -->
  <!-- ===================================================================== -->
  <g id="photo-shop">
    <!-- Thân nhà tiệm photo -->
    <rect x="345" y="182" width="320" height="360" fill="#fef3c7" stroke="#0f172a" stroke-width="4" />
    <rect x="339" y="170" width="332" height="16" rx="2" fill="#b91c1c" stroke="#0f172a" stroke-width="3.5" />
    <!-- Tầng 2 đơn giản có cửa sổ -->
    <rect x="380" y="204" width="68" height="50" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
    <line x1="414" y1="204" x2="414" y2="254" stroke="#0f172a" stroke-width="2" />
    <rect x="562" y="204" width="68" height="50" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
    <line x1="596" y1="204" x2="596" y2="254" stroke="#0f172a" stroke-width="2" />

    <!-- Biển đỏ chữ vàng ("PHOTO - IN ẤN CÔ BA") -->
    <g id="photo-sign">
      <rect x="353" y="274" width="304" height="72" rx="6" fill="#dc2626" stroke="#0f172a" stroke-width="4" />
      <rect x="359" y="280" width="292" height="60" rx="3" fill="none" stroke="#fde047" stroke-width="2.2" />
      <text x="505" y="311" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="19.5" font-weight="900">PHOTO - IN ẤN CÔ BA</text>
      <text x="505" y="330" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="800">A4 • A3 • ĐỀ CƯƠNG • ÉP PLASTIC</text>
    </g>

    <!-- Cửa ra vào mở rộng thấy kệ giấy bên trong -->
    <rect x="366" y="362" width="278" height="180" fill="#1e293b" stroke="#0f172a" stroke-width="4" />
    <!-- Nội thất bên trong tiệm photo -->
    <rect x="372" y="368" width="266" height="172" fill="#334155" />
    <!-- Kệ đựng ram giấy A4 phía sau -->
    <g id="paper-shelf" class="interactive-prop" stroke="#0f172a" stroke-width="2">
      <rect x="382" y="384" width="96" height="90" fill="#475569" />
      <line x1="382" y1="414" x2="478" y2="414" stroke="#0f172a" stroke-width="2.5" />
      <line x1="382" y1="444" x2="478" y2="444" stroke="#0f172a" stroke-width="2.5" />
      <!-- Các ram giấy xanh/vàng/trắng -->
      <rect x="388" y="394" width="36" height="18" fill="#f8fafc" />
      <rect x="430" y="394" width="38" height="18" fill="#bae6fd" />
      <rect x="388" y="424" width="40" height="18" fill="#fef08a" />
      <rect x="434" y="424" width="36" height="18" fill="#f8fafc" />
      <rect x="388" y="454" width="42" height="18" fill="#fecaca" />
    </g>

    <!-- MÁY PHOTOCOPY XÁM TO ĐÙNG NGAY CỬA RA VÀO (interactive) -->
    <g id="photocopier" class="interactive-prop">
      <!-- Bóng đổ dưới chân máy -->
      <ellipse cx="520" cy="544" rx="76" ry="6" fill="#0f172a" opacity="0.28" />
      <!-- Khay giấy thò ra bên trái -->
      <polygon points="434,462 456,456 456,472 434,474" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
      <!-- Tờ giấy đang chạy ra (chỉ hiện khi copierRunning = true) -->
      <g id="copier-eject-paper" style="display: none;">
        <rect x="420" y="454" width="26" height="16" rx="1" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
        <line x1="424" y1="459" x2="442" y2="459" stroke="#94a3b8" stroke-width="1.5" />
        <line x1="424" y1="464" x2="438" y2="464" stroke="#94a3b8" stroke-width="1.5" />
      </g>
      <!-- Khay nạp giấy bên phải -->
      <polygon points="582,458 606,450 606,464 582,470" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
      <!-- Thân máy chính (tầng dưới chứa khay giấy) -->
      <rect x="456" y="456" width="126" height="84" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="3.5" />
      <!-- 3 ngăn kéo giấy -->
      <rect x="466" y="468" width="106" height="18" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
      <rect x="510" y="474" width="18" height="4" rx="1" fill="#64748b" />
      <rect x="466" y="492" width="106" height="18" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
      <rect x="510" y="498" width="18" height="4" rx="1" fill="#64748b" />
      <rect x="466" y="516" width="106" height="18" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
      <rect x="510" y="522" width="18" height="4" rx="1" fill="#334155" />

      <!-- Thân máy tầng trên (khe quét & bảng điều khiển) -->
      <rect x="450" y="424" width="138" height="34" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="3.5" />
      <!-- Khe kính sáng xanh khi đang photo -->
      <rect x="460" y="432" width="90" height="8" rx="2" fill="#1e293b" />
      <rect id="copier-scan-light" x="462" y="433" width="16" height="6" rx="1" fill="#4ade80" style="display: none;" />
      <!-- Bảng nút bấm điều khiển -->
      <rect x="554" y="430" width="28" height="22" rx="2" fill="#334155" stroke="#0f172a" stroke-width="2" />
      <circle cx="563" cy="438" r="3.5" fill="#22c55e" />
      <circle cx="574" cy="438" r="3" fill="#ef4444" />
      <rect x="559" y="445" width="18" height="3" fill="#94a3b8" />

      <!-- Nắp máy photo phía trên -->
      <rect x="456" y="410" width="126" height="15" rx="3" fill="#64748b" stroke="#0f172a" stroke-width="3" />
      <rect x="478" y="402" width="76" height="10" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />

      <!-- Chồng giấy A4 trắng đặt trên góc máy -->
      <g id="paper-stack" class="interactive-prop">
        <rect x="400" y="514" width="50" height="30" rx="2" fill="transparent" stroke="none" />
        <rect x="404" y="518" width="42" height="22" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <line x1="406" y1="524" x2="444" y2="524" stroke="#cbd5e1" stroke-width="1.5" />
        <line x1="406" y1="530" x2="444" y2="530" stroke="#cbd5e1" stroke-width="1.5" />
        <line x1="406" y1="536" x2="444" y2="536" stroke="#cbd5e1" stroke-width="1.5" />
      </g>
    </g>
  </g>

  <!-- ===================================================================== -->
  <!-- 4. GIỮA PHẢI (x=670..985): NHÀ SÁCH TRI THỨC                          -->
  <!-- ===================================================================== -->
  <g id="mini-bookstore">
    <!-- Thân nhà sách pastel vàng ấm -->
    <rect x="670" y="190" width="315" height="352" fill="#fef9c3" stroke="#0f172a" stroke-width="4" />
    <rect x="664" y="178" width="327" height="16" rx="2" fill="#2563eb" stroke="#0f172a" stroke-width="3.5" />

    <!-- Biển hiệu Nhà Sách Tri Thức -->
    <g>
      <rect x="684" y="212" width="287" height="58" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="3.5" />
      <rect x="690" y="218" width="275" height="46" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="2" />
      <text x="827" y="246" text-anchor="middle" fill="#1d4ed8" font-family="'Segoe UI', sans-serif" font-size="19.5" font-weight="900">NHÀ SÁCH TRI THỨC</text>
      <text x="827" y="259" text-anchor="middle" fill="#ef4444" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="800">VỞ • BÚT XÓA • THƯỚC KẺ • TRUYỆN TRANH</text>
    </g>

    <!-- Cửa kính mặt tiền & kệ văn phòng phẩm bên dưới mái hiên -->
    <rect x="686" y="346" width="283" height="196" fill="#e0f2fe" stroke="#0f172a" stroke-width="3.5" />

    <!-- KỆ SÁCH VĂN PHÒNG PHẨM BÀY ĐẦY VỞ, BÚT XÓA, THƯỚC KẺ (interactive) -->
    <g id="stationery-shelves" class="interactive-prop">
      <!-- Kệ gỗ khung đứng -->
      <rect x="698" y="366" width="259" height="174" fill="#fde68a" stroke="#0f172a" stroke-width="3" />
      <!-- Thanh chia 3 tầng kệ -->
      <rect x="698" y="422" width="259" height="9" fill="#d97706" stroke="#0f172a" stroke-width="2.5" />
      <rect x="698" y="482" width="259" height="9" fill="#d97706" stroke="#0f172a" stroke-width="2.5" />

      <!-- TẦNG 1 (trên cùng): Hàng sách & truyện tranh nhiều màu -->
      <g stroke="#0f172a" stroke-width="2">
        <rect x="710" y="380" width="18" height="42" fill="#ef4444" />
        <rect x="728" y="384" width="16" height="38" fill="#3b82f6" />
        <rect x="744" y="376" width="20" height="46" fill="#22c55e" />
        <rect x="764" y="382" width="16" height="40" fill="#facc15" />
        <rect x="780" y="378" width="18" height="44" fill="#a855f7" />
        <rect x="798" y="386" width="16" height="36" fill="#f97316" />
        <!-- Chồng vở nằm ngang -->
        <rect x="832" y="408" width="54" height="14" rx="1" fill="#38bdf8" />
        <rect x="835" y="396" width="50" height="12" rx="1" fill="#f43f5e" />
        <rect x="838" y="385" width="46" height="11" rx="1" fill="#4ade80" />
        <!-- Hộp bút chì -->
        <rect x="902" y="382" width="40" height="40" rx="3" fill="#ffffff" />
        <line x1="910" y1="388" x2="910" y2="416" stroke="#ef4444" stroke-width="3" />
        <line x1="918" y1="388" x2="918" y2="416" stroke="#facc15" stroke-width="3" />
        <line x1="926" y1="388" x2="926" y2="416" stroke="#22c55e" stroke-width="3" />
        <line x1="934" y1="388" x2="934" y2="416" stroke="#3b82f6" stroke-width="3" />
      </g>

      <!-- TẦNG 2 (giữa): Vở học sinh nhãn trắng, Cốc Bút Xóa, Thước Kẻ -->
      <g>
        <!-- 3 quyển vở dựng đứng có nhãn trắng -->
        <g stroke="#0f172a" stroke-width="2">
          <rect x="710" y="438" width="34" height="44" rx="2" fill="#ef4444" />
          <rect x="716" y="446" width="22" height="12" fill="#ffffff" stroke-width="1.2" />
          <rect x="750" y="438" width="34" height="44" rx="2" fill="#2563eb" />
          <rect x="756" y="446" width="22" height="12" fill="#ffffff" stroke-width="1.2" />
          <rect x="790" y="438" width="34" height="44" rx="2" fill="#16a34a" />
          <rect x="796" y="446" width="22" height="12" fill="#ffffff" stroke-width="1.2" />
        </g>

        <!-- Ống cắm Bút Xóa (trắng-xanh đặc trưng) -->
        <g stroke="#0f172a" stroke-width="2">
          <!-- Thân bút xóa nhô lên -->
          <rect x="844" y="434" width="10" height="26" rx="3" fill="#ffffff" />
          <rect x="844" y="434" width="10" height="8" rx="2" fill="#2563eb" />
          <rect x="857" y="432" width="10" height="28" rx="3" fill="#ffffff" />
          <rect x="857" y="432" width="10" height="8" rx="2" fill="#0ea5e9" />
          <rect x="870" y="436" width="10" height="24" rx="3" fill="#ffffff" />
          <rect x="870" y="436" width="10" height="8" rx="2" fill="#2563eb" />
          <!-- Cốc đựng bút -->
          <rect x="838" y="454" width="48" height="28" rx="3" fill="#f97316" />
        </g>

        <!-- Thước kẻ vàng có vạch chia -->
        <g stroke="#0f172a" stroke-width="2">
          <rect x="900" y="436" width="14" height="46" rx="2" fill="#fde047" />
          <line x1="900" y1="444" x2="906" y2="444" stroke-width="1.5" />
          <line x1="900" y1="452" x2="906" y2="452" stroke-width="1.5" />
          <line x1="900" y1="460" x2="906" y2="460" stroke-width="1.5" />
          <line x1="900" y1="468" x2="906" y2="468" stroke-width="1.5" />
          <!-- Thước tam giác ê-ke -->
          <polygon points="920,482 948,482 920,444" fill="#bae6fd" opacity="0.9" />
        </g>
      </g>

      <!-- TẦNG 3 (dưới cùng): Thùng vở & cặp sách -->
      <g stroke="#0f172a" stroke-width="2">
        <rect x="712" y="502" width="68" height="34" rx="3" fill="#f59e0b" />
        <text x="746" y="523" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900" stroke="none">VỞ 96 TR</text>
        <rect x="794" y="502" width="68" height="34" rx="3" fill="#38bdf8" />
        <text x="828" y="523" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900" stroke="none">BÚT BI</text>
        <rect x="876" y="498" width="68" height="38" rx="6" fill="#ef4444" />
        <rect x="894" y="508" width="32" height="14" rx="2" fill="#fca5a5" />
      </g>
    </g>

    <!-- MÁI HIÊN SỌC XANH TRẮNG (vẽ sau để phủ trên đầu mặt tiền) -->
    <g id="bookstore-awning">
      <!-- Bóng đổ dưới mái hiên -->
      <rect x="676" y="346" width="303" height="10" fill="#0f172a" opacity="0.2" />
      <!-- Các sọc xanh trắng xen kẽ -->
      <g stroke="#0f172a" stroke-width="3" stroke-linejoin="round">
        <polygon points="670,284 705,284 699,344 662,344" fill="#2563eb" />
        <polygon points="705,284 740,284 736,344 699,344" fill="#ffffff" />
        <polygon points="740,284 775,284 773,344 736,344" fill="#2563eb" />
        <polygon points="775,284 810,284 810,344 773,344" fill="#ffffff" />
        <polygon points="810,284 845,284 847,344 810,344" fill="#2563eb" />
        <polygon points="845,284 880,284 884,344 847,344" fill="#ffffff" />
        <polygon points="880,284 915,284 921,344 884,344" fill="#2563eb" />
        <polygon points="915,284 950,284 958,344 921,344" fill="#ffffff" />
        <polygon points="950,284 985,284 993,344 958,344" fill="#2563eb" />
      </g>
      <!-- Diềm lượn sóng mép dưới mái hiên -->
      <g stroke="#0f172a" stroke-width="3">
        <path d="M662,344 Q680,358 699,344 Z" fill="#1d4ed8" />
        <path d="M699,344 Q717,358 736,344 Z" fill="#e2e8f0" />
        <path d="M736,344 Q754,358 773,344 Z" fill="#1d4ed8" />
        <path d="M773,344 Q791,358 810,344 Z" fill="#e2e8f0" />
        <path d="M810,344 Q828,358 847,344 Z" fill="#1d4ed8" />
        <path d="M847,344 Q865,358 884,344 Z" fill="#e2e8f0" />
        <path d="M884,344 Q902,358 921,344 Z" fill="#1d4ed8" />
        <path d="M921,344 Q939,358 958,344 Z" fill="#e2e8f0" />
        <path d="M958,344 Q975,358 993,344 Z" fill="#1d4ed8" />
      </g>
    </g>
  </g>

  <!-- ===================================================================== -->
  <!-- 5. GÓC PHẢI (x=995..1280): ĐẦU TƯỜNG TRƯỜNG + XE ĐẨY HÀNG RONG        -->
  <!-- ===================================================================== -->
  <!-- Tán cây phượng vĩ lấp ló sau đầu tường trường (nối sang schoolFrontScene) -->
  <g id="connecting-tree">
    <circle cx="1232" cy="348" r="54" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
    <circle cx="1228" cy="340" r="44" fill="#22c55e" />
    <circle cx="1212" cy="332" r="8" fill="#dc2626" />
    <circle cx="1220" cy="338" r="6" fill="#f97316" />
    <circle cx="1248" cy="344" r="7.5" fill="#ef4444" />
  </g>

  <!-- Đoạn đầu bức tường vàng trường học (y=390..542, gờ cam y=378 khớp schoolFrontScene) -->
  <g id="school-wall-connector">
    <rect x="1140" y="390" width="146" height="152" fill="url(#street-wall-grad)" stroke="#0f172a" stroke-width="4" />
    <rect x="1142" y="394" width="142" height="10" fill="#d97706" opacity="0.28" />
    <rect x="1142" y="526" width="142" height="14" fill="#eab308" opacity="0.55" />
    <rect x="1136" y="378" width="150" height="16" fill="#f59e0b" stroke="#0f172a" stroke-width="3.5" />
    <line x1="1140" y1="382" x2="1282" y2="382" stroke="#fde68a" stroke-width="2.5" opacity="0.6" />
    <g fill="#f59e0b" stroke="#b45309" stroke-width="1.5" opacity="0.32">
      <rect x="1185" y="432" width="28" height="12" rx="1" />
      <rect x="1217" y="432" width="28" height="12" rx="1" />
      <rect x="1201" y="446" width="28" height="12" rx="1" />
    </g>
  </g>

  <!-- XE ĐẨY INOX CỦA CÔ BÁN HÀNG RONG -->
  <g id="vendor-cart">
    <!-- Ghế nhựa đỏ đặc trưng vỉa hè Việt Nam -->
    <g id="red-stool">
      <ellipse cx="1018" cy="545" rx="18" ry="4" fill="#0f172a" opacity="0.24" />
      <polygon points="1004,518 1032,518 1036,544 1028,544 1026,526 1010,526 1008,544 1000,544" fill="#dc2626" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      <rect x="1001" y="512" width="34" height="8" rx="2" fill="#ef4444" stroke="#0f172a" stroke-width="2.5" />
    </g>

    <!-- Cột dù & Dù che sọc đỏ trắng -->
    <g id="vendor-umbrella">
      <line x1="1125" y1="306" x2="1125" y2="446" stroke="#0f172a" stroke-width="7" stroke-linecap="round" />
      <line x1="1125" y1="306" x2="1125" y2="446" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" />
      <!-- Tán dù -->
      <path d="M1018 328 Q1125 268 1232 328 Z" fill="#ef4444" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M1058 328 Q1125 274 1192 328 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
      <path d="M1098 328 Q1125 278 1152 328 Z" fill="#ef4444" stroke="#0f172a" stroke-width="2.5" />
      <!-- Đỉnh dù -->
      <circle cx="1125" cy="296" r="5" fill="#facc15" stroke="#0f172a" stroke-width="2.5" />
    </g>

    <!-- Bóng đèn nhỏ treo dưới dù (sáng rực khi Ban đêm) -->
    <g id="cart-night-bulb">
      <line x1="1102" y1="328" x2="1102" y2="348" stroke="#0f172a" stroke-width="2" />
      <circle id="cart-bulb-halo" cx="1102" cy="354" r="34" fill="url(#street-bulb-glow)" opacity="0" />
      <circle cx="1102" cy="354" r="6" fill="#fef08a" stroke="#0f172a" stroke-width="2" />
    </g>

    <!-- Thân xe đẩy INOX -->
    <g id="inox-cart">
      <!-- Bóng xe dưới vỉa hè -->
      <ellipse cx="1126" cy="548" rx="88" ry="7" fill="#0f172a" opacity="0.26" />
      <!-- Tay đẩy inox bên trái -->
      <path d="M1032 456 L1048 456 L1048 468" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round" />
      <path d="M1032 456 L1048 456 L1048 468" fill="none" stroke="#e2e8f0" stroke-width="3.5" stroke-linecap="round" />

      <!-- Khung tủ kính nhỏ phía trên mặt xe -->
      <rect x="1056" y="384" width="136" height="62" rx="3" fill="#e0f2fe" fill-opacity="0.45" stroke="#0f172a" stroke-width="3" />
      <path d="M1066 420 L1096 390 M1084 420 L1114 390" stroke="#ffffff" stroke-width="3" opacity="0.55" />

      <!-- Thân dưới inox sáng bóng -->
      <rect x="1048" y="446" width="154" height="76" rx="4" fill="url(#street-inox-grad)" stroke="#0f172a" stroke-width="3.5" />
      <!-- Sọc bóng kim loại -->
      <path d="M1060 518 L1094 450 M1080 518 L1114 450" stroke="#ffffff" stroke-width="6" opacity="0.45" />
      <!-- Bảng giá dán mặt trước xe -->
      <rect x="1082" y="464" width="88" height="36" rx="4" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
      <text x="1126" y="479" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">XIÊN QUE 5K</text>
      <text x="1126" y="493" text-anchor="middle" fill="#15803d" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">TRÀ TẮC 10K</text>

      <!-- 2 bánh xe có nan hoa -->
      <g stroke="#0f172a" stroke-width="3">
        <!-- Bánh trái -->
        <circle cx="1076" cy="526" r="20" fill="#1e293b" />
        <circle cx="1076" cy="526" r="12" fill="#cbd5e1" stroke-width="2" />
        <line x1="1064" y1="526" x2="1088" y2="526" stroke-width="2" />
        <line x1="1076" y1="514" x2="1076" y2="538" stroke-width="2" />
        <circle cx="1076" cy="526" r="3.5" fill="#0f172a" />
        <!-- Bánh phải -->
        <circle cx="1176" cy="526" r="20" fill="#1e293b" />
        <circle cx="1176" cy="526" r="12" fill="#cbd5e1" stroke-width="2" />
        <line x1="1164" y1="526" x2="1188" y2="526" stroke-width="2" />
        <line x1="1176" y1="514" x2="1176" y2="538" stroke-width="2" />
        <circle cx="1176" cy="526" r="3.5" fill="#0f172a" />
      </g>
    </g>

    <!-- KHAY XIÊN QUE CÁ VIÊN CHIÊN (interactive) -->
    <g id="skewer-tray" class="interactive-prop">
      <!-- Khay inox -->
      <polygon points="1062,444 1126,444 1120,434 1068,434" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      <!-- Xiên cá viên & xúc xích vàng ruộm -->
      <g stroke="#0f172a" stroke-width="2">
        <line x1="1074" y1="436" x2="1068" y2="412" stroke="#b45309" stroke-width="2.5" />
        <circle cx="1072" cy="428" r="5.5" fill="#f59e0b" />
        <circle cx="1070" cy="419" r="5.5" fill="#f97316" />

        <line x1="1090" y1="436" x2="1090" y2="410" stroke="#b45309" stroke-width="2.5" />
        <rect x="1085" y="415" width="10" height="18" rx="4" fill="#ef4444" />

        <line x1="1106" y1="436" x2="1112" y2="412" stroke="#b45309" stroke-width="2.5" />
        <circle cx="1108" cy="428" r="5.5" fill="#facc15" />
        <circle cx="1110" cy="419" r="5.5" fill="#f59e0b" />
      </g>
    </g>

    <!-- BÌNH TRÀ TẮC MÁT LẠNH (interactive) -->
    <g id="kumquat-tea" class="interactive-prop">
      <!-- Bình nhựa trong -->
      <rect x="1136" y="400" width="32" height="44" rx="5" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
      <rect x="1138" y="410" width="28" height="32" rx="3" fill="#f59e0b" opacity="0.72" />
      <!-- Nắp bình xanh lá -->
      <rect x="1134" y="395" width="36" height="7" rx="2" fill="#16a34a" stroke="#0f172a" stroke-width="2" />
      <!-- Đá viên & lát tắc xanh nổi bên trong -->
      <rect x="1142" y="414" width="6" height="6" rx="1" fill="#ffffff" opacity="0.85" />
      <rect x="1152" y="418" width="6" height="6" rx="1" fill="#ffffff" opacity="0.8" />
      <circle cx="1147" cy="429" r="4.5" fill="#22c55e" stroke="#14532d" stroke-width="1.2" />
      <circle cx="1158" cy="432" r="4" fill="#4ade80" stroke="#14532d" stroke-width="1.2" />
      <!-- Vòi gạt trà -->
      <rect x="1131" y="434" width="6" height="5" rx="1" fill="#ef4444" stroke="#0f172a" stroke-width="1.5" />
    </g>

    <!-- CHAI TƯƠNG ỚT ĐỎ CHÓT (interactive troll item!) -->
    <g id="chili-bottle" class="interactive-prop">
      <!-- Đầu vòi nhọn -->
      <polygon points="1180,414 1176,423 1184,423" fill="#ef4444" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
      <!-- Thân chai đỏ chót -->
      <rect x="1173" y="422" width="14" height="23" rx="3.5" fill="#ef4444" stroke="#0f172a" stroke-width="2.2" />
      <!-- Nhãn trắng & vệt bóng -->
      <rect x="1175" y="429" width="10" height="9" rx="1" fill="#ffffff" />
      <line x1="1177" y1="425" x2="1177" y2="442" stroke="#fca5a5" stroke-width="1.8" stroke-linecap="round" opacity="0.8" />
    </g>
  </g>

  <!-- ===================================================================== -->
  <!-- 6. VỈA HÈ, BÓ VỈA VÀNG-ĐEN & ĐƯỜNG NHỰA (khớp 100% schoolFrontScene)  -->
  <!-- ===================================================================== -->
  <rect x="0" y="542" width="1280" height="124" fill="url(#street-sidewalk-grad)" stroke="#0f172a" stroke-width="3.5" />
  <!-- Bóng chân nhà/tường lên vỉa hè -->
  <rect x="0" y="544" width="1280" height="10" fill="#64748b" opacity="0.25" />
  <!-- Đường kẻ gạch lát vỉa hè -->
  <g stroke="#94a3b8" stroke-width="2.2">
    <line x1="0" y1="582" x2="1280" y2="582" />
    <line x1="0" y1="624" x2="1280" y2="624" />
    <line x1="160" y1="542" x2="120" y2="666" />
    <line x1="360" y1="542" x2="335" y2="666" />
    <line x1="560" y1="542" x2="552" y2="666" />
    <line x1="760" y1="542" x2="768" y2="666" />
    <line x1="960" y1="542" x2="985" y2="666" />
    <line x1="1160" y1="542" x2="1200" y2="666" />
  </g>

  <!-- Bó vỉa hè sơn vàng - đen đặc trưng -->
  <g stroke="#0f172a" stroke-width="2.5">
    <rect x="0" y="664" width="1280" height="16" fill="#facc15" />
    <rect x="80" y="664" width="80" height="16" fill="#1e293b" />
    <rect x="240" y="664" width="80" height="16" fill="#1e293b" />
    <rect x="400" y="664" width="80" height="16" fill="#1e293b" />
    <rect x="560" y="664" width="80" height="16" fill="#1e293b" />
    <rect x="720" y="664" width="80" height="16" fill="#1e293b" />
    <rect x="880" y="664" width="80" height="16" fill="#1e293b" />
    <rect x="1040" y="664" width="80" height="16" fill="#1e293b" />
    <rect x="1200" y="664" width="80" height="16" fill="#1e293b" />
  </g>

  <!-- Mặt đường nhựa & vạch kẻ mờ -->
  <rect x="0" y="680" width="1280" height="40" fill="#475569" stroke="#0f172a" stroke-width="3" />
  <g fill="#f8fafc" opacity="0.5">
    <polygon points="140,694 230,694 226,704 134,704" />
    <polygon points="520,694 610,694 610,704 520,704" />
    <polygon points="900,694 990,694 994,704 904,704" />
  </g>
</svg>
  `,

  initialState: {
    chiliVisible: true,
    copierRunning: false,
    nightMode: false,
    gloomyMode: false
  },

  states: {
    chiliVisible(el, visible) {
      const bottle = el.querySelector('#chili-bottle');
      if (bottle) bottle.style.display = visible ? 'block' : 'none';
    },

    copierRunning(el, running) {
      const scanLight = el.querySelector('#copier-scan-light');
      const paper = el.querySelector('#copier-eject-paper');
      if (scanLight) scanLight.style.display = running ? 'block' : 'none';
      if (paper) paper.style.display = running ? 'block' : 'none';
    },

    nightMode(el, isNight) {
      const skyBg = el.querySelector('#sky-bg');
      const bulbHalo = el.querySelector('#cart-bulb-halo');
      if (skyBg) skyBg.setAttribute('fill', isNight ? '#1e293b' : 'url(#street-sky-grad)');
      if (bulbHalo) bulbHalo.setAttribute('opacity', isNight ? '1' : '0');
    },

    gloomyMode(el, isGloomy) {
      const skyBg = el.querySelector('#sky-bg');
      if (skyBg) skyBg.setAttribute('fill', isGloomy ? '#475569' : 'url(#street-sky-grad)');
    }
  }
};
