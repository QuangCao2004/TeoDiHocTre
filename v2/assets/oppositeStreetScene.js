/**
 * oppositeStreetScene backdrop scene blueprint for TrollKit v2.
 * Polished Vietnamese cartoon/comic-book illustration style.
 */
export const oppositeStreetScene = {
  template: `
<svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="opp-sky-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0ea5e9" />
      <stop offset="45%" stop-color="#7dd3fc" />
      <stop offset="82%" stop-color="#e0f2fe" />
      <stop offset="100%" stop-color="#fef9c3" />
    </linearGradient>
    <radialGradient id="opp-sun-halo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.85" />
      <stop offset="60%" stop-color="#fde047" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="opp-sidewalk-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>
    <linearGradient id="opp-shelter-roof" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0.95" />
    </linearGradient>
    <linearGradient id="opp-inox-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="50%" stop-color="#cbd5e1" />
      <stop offset="100%" stop-color="#94a3b8" />
    </linearGradient>
    <linearGradient id="opp-shop-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef9c3" />
      <stop offset="100%" stop-color="#fde68a" />
    </linearGradient>
    <linearGradient id="opp-tin-roof" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#2563eb" />
      <stop offset="100%" stop-color="#1e3a8a" />
    </linearGradient>
    <radialGradient id="opp-lamp-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95" />
      <stop offset="55%" stop-color="#facc15" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#facc15" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="opp-led-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.55" />
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- 1. BẦU TRỜI, MẶT TRỜI/MẶT TRĂNG, MÂY & CHÂN TRỜI XA -->
  <rect id="sky-bg" width="1280" height="550" fill="url(#opp-sky-grad)" />

  <!-- Mặt trời ban ngày -->
  <g id="opp-sun">
    <circle cx="1140" cy="96" r="78" fill="url(#opp-sun-halo)" />
    <circle cx="1140" cy="96" r="34" fill="#fde047" stroke="#0f172a" stroke-width="3.2" />
    <path d="M1122 82 A20 20 0 0 1 1146 72" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.8" />
  </g>

  <!-- Mặt trăng (chỉ hiện khi nightMode = true) -->
  <g id="opp-moon" style="display: none;">
    <path d="M1152 66 A30 30 0 1 0 1172 118 A24 24 0 1 1 1152 66 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
    <circle cx="1060" cy="72" r="2.5" fill="#fef9c3" />
    <circle cx="980" cy="112" r="2" fill="#fef9c3" />
    <circle cx="480" cy="74" r="2.5" fill="#fef9c3" />
    <circle cx="290" cy="96" r="2" fill="#fef9c3" />
  </g>

  <!-- Mây bồng bềnh viền đen + bóng xanh nhạt -->
  <g id="opp-clouds">
    <g>
      <path d="M90 112 Q106 86 134 92 Q158 72 184 92 Q210 94 206 117 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M95 111 Q148 107 202 114 L94 113 Z" fill="#bae6fd" opacity="0.85" />
    </g>
    <g>
      <path d="M510 80 Q526 56 552 62 Q574 44 598 62 Q622 64 618 86 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M514 78 Q564 75 614 83 L514 81 Z" fill="#bae6fd" opacity="0.85" />
    </g>
    <g>
      <path d="M880 116 Q894 94 918 99 Q938 83 958 99 Q978 101 974 120 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M884 115 Q928 111 970 118 L883 117 Z" fill="#bae6fd" opacity="0.85" />
    </g>
  </g>

  <!-- Đường chân trời nhà phố & hàng cây xa (y=392 khớp schoolFrontScene) -->
  <g opacity="0.48">
    <path d="M0 392 L0 326 L44 306 L92 326 L92 346 L142 324 L190 344 L190 392 Z" fill="#93c5fd" />
    <path d="M460 392 L460 330 L520 308 L576 332 L630 318 L660 334 L660 392 Z" fill="#93c5fd" />
    <path d="M1190 392 L1190 332 L1236 314 L1280 334 L1280 392 Z" fill="#93c5fd" />
    <circle cx="52" cy="368" r="28" fill="#60a5fa" />
    <circle cx="520" cy="370" r="26" fill="#60a5fa" />
    <circle cx="1235" cy="368" r="28" fill="#60a5fa" />
  </g>

  <!-- Tường rào thấp phía sau vỉa hè -->
  <rect x="0" y="454" width="1280" height="88" fill="#e2e8f0" stroke="#0f172a" stroke-width="3.5" />
  <rect x="0" y="446" width="1280" height="12" fill="#94a3b8" stroke="#0f172a" stroke-width="3" />

  <!-- ===================================================================== -->
  <!-- 2. TRÁI - GIỮA (x=40..540): TRẠM XE BUÝT & NHÀ CHỜ                    -->
  <!-- ===================================================================== -->
  <!-- Nhà chờ xe buýt -->
  <g id="bus-shelter">
    <ellipse cx="328" cy="548" rx="198" ry="10" fill="rgba(15,23,42,0.22)" />

    <!-- Vách kính phía sau -->
    <rect x="148" y="336" width="364" height="174" rx="4" fill="#e0f2fe" fill-opacity="0.62" stroke="#0f172a" stroke-width="3.5" />
    <path d="M168 416 L236 348 M188 416 L256 348 M396 426 L468 354" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.48" />

    <!-- Khung trụ thép xanh đậm -->
    <rect x="138" y="326" width="14" height="216" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="3" />
    <rect x="316" y="326" width="12" height="216" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="3" />
    <rect x="506" y="326" width="14" height="216" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="3" />

    <!-- Bảng LED hiển thị xe sắp tới trên xà mái (interactive-prop) -->
    <g id="bus-led-board" class="interactive-prop">
      <ellipse id="opp-led-halo" cx="330" cy="340" rx="165" ry="26" fill="url(#opp-led-glow)" opacity="0" pointer-events="none" />
      <rect x="164" y="326" width="332" height="26" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2.5" />
      <text id="bus-led-text" x="330" y="343" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="10.2" font-weight="900">TUYẾN 08: P. NGỦ NƯỚNG → P. TRỄ HỌC • 99 PHÚT</text>
    </g>

    <!-- POSTER 1: QUẢNG CÁO HỌC THÊM THẦY BẢY (interactive-prop) -->
    <g id="tutor-poster" class="interactive-prop">
      <rect x="162" y="362" width="142" height="136" rx="5" fill="#fef08a" stroke="#0f172a" stroke-width="3" />
      <rect x="162" y="362" width="142" height="30" rx="4" fill="#dc2626" stroke="#0f172a" stroke-width="3" />
      <text x="233" y="381" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">HỌC THÊM THẦY BẢY</text>
      <!-- Icon mũ tốt nghiệp -->
      <polygon points="233,398 253,405 233,412 213,405" fill="#0f172a" />
      <rect x="223" y="409" width="20" height="7" rx="1.5" fill="#1e293b" />
      <line x1="253" y1="405" x2="253" y2="417" stroke="#f59e0b" stroke-width="2.2" />
      <!-- Khẩu hiệu & SĐT placeholder -->
      <rect x="170" y="424" width="126" height="36" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="2" />
      <text x="233" y="439" text-anchor="middle" fill="#1e3a8a" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">TOÁN - LÝ - HÓA</text>
      <text x="233" y="453" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">★ BAO ĐẬU ★</text>
      <rect x="174" y="468" width="118" height="22" rx="4" fill="#0f172a" />
      <text x="233" y="483" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">ĐT: XXXX-XXXX</text>
    </g>

    <!-- POSTER 2: BẢNG LỘ TRÌNH 4 TUYẾN XE BUÝT (interactive-prop) -->
    <g id="bus-route-board" class="interactive-prop">
      <rect x="336" y="362" width="162" height="114" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
      <rect x="336" y="362" width="162" height="24" rx="4" fill="#0284c7" stroke="#0f172a" stroke-width="3" />
      <text x="417" y="378" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">LỘ TRÌNH CÁC TUYẾN</text>

      <!-- 4 tuyến thành phố hài hước -->
      <g font-family="'Segoe UI', sans-serif" font-size="8.2" font-weight="800" fill="#0f172a">
        <rect x="342" y="392" width="19" height="14" rx="3" fill="#0284c7" />
        <text x="351.5" y="402" text-anchor="middle" fill="#ffffff" font-weight="900">08</text>
        <text x="366" y="402">P. Ngủ Nướng ↔ P. Trễ Học</text>

        <rect x="342" y="412" width="19" height="14" rx="3" fill="#16a34a" />
        <text x="351.5" y="422" text-anchor="middle" fill="#ffffff" font-weight="900">36</text>
        <text x="366" y="422">P. Mộng Mơ ↔ P. Hết Tiền</text>

        <rect x="342" y="432" width="19" height="14" rx="3" fill="#ea580c" />
        <text x="351.5" y="442" text-anchor="middle" fill="#ffffff" font-weight="900">77</text>
        <text x="366" y="442">H. Kẹt Xe ↔ H. Vô Định</text>

        <rect x="342" y="452" width="19" height="14" rx="3" fill="#9333ea" />
        <text x="351.5" y="462" text-anchor="middle" fill="#ffffff" font-weight="900">99</text>
        <text x="366" y="462">P. Lên Rank ↔ H. Gãy Cánh</text>
      </g>
    </g>

    <!-- Ghế băng chờ inox (interactive-prop) + giấy Sơn chưa khô -->
    <g id="bus-bench" class="interactive-prop">
      <ellipse cx="416" cy="544" rx="88" ry="6" fill="rgba(15,23,42,0.22)" />
      <rect x="348" y="514" width="11" height="28" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
      <rect x="472" y="514" width="11" height="28" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
      <rect x="334" y="482" width="164" height="18" rx="4" fill="url(#opp-inox-grad)" stroke="#0f172a" stroke-width="2.8" />
      <rect x="330" y="502" width="172" height="15" rx="4" fill="url(#opp-inox-grad)" stroke="#0f172a" stroke-width="2.8" />
      <line x1="388" y1="482" x2="388" y2="517" stroke="#64748b" stroke-width="2.2" />
      <line x1="444" y1="482" x2="444" y2="517" stroke="#64748b" stroke-width="2.2" />

      <!-- Tờ giấy "SƠN CHƯA KHÔ!" (toggle qua wetPaintSign) -->
      <g id="wet-paint-sign" transform="rotate(-6 416 496)">
        <rect x="384" y="480" width="64" height="32" rx="2" fill="#fef08a" stroke="#0f172a" stroke-width="2" />
        <rect x="408" y="476" width="16" height="6" fill="#ef4444" opacity="0.88" />
        <text x="416" y="493" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">SƠN CHƯA</text>
        <text x="416" y="505" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8.8" font-weight="900">KHÔ! 🖌️</text>
      </g>
    </g>

    <!-- Mái cong nhà chờ màu xanh dương -->
    <rect x="134" y="324" width="388" height="8" fill="#0f172a" opacity="0.22" />
    <path d="M116 324 Q330 274 542 324 L534 334 Q330 290 124 334 Z" fill="url(#opp-shelter-roof)" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
    <path d="M168 312 Q330 282 490 312" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6" />
    <rect x="128" y="318" width="402" height="10" rx="4" fill="#334155" stroke="#0f172a" stroke-width="3" />
  </g>

  <!-- Trụ biển báo xe buýt bên trái/trước với 4 pill số tuyến: 08, 36, 77, 99 -->
  <g id="bus-stop-pole" class="interactive-prop">
    <ellipse cx="82" cy="552" rx="18" ry="5" fill="rgba(15,23,42,0.25)" />
    <rect x="76" y="318" width="12" height="234" fill="#64748b" stroke="#0f172a" stroke-width="3" />
    <!-- Biển xanh-vàng Việt Nam -->
    <rect x="34" y="254" width="96" height="96" rx="10" fill="#0284c7" stroke="#0f172a" stroke-width="3.5" />
    <rect x="39" y="259" width="86" height="86" rx="6" fill="none" stroke="#facc15" stroke-width="2" />
    <!-- Icon xe buýt nhỏ & chữ TRẠM XE BUÝT -->
    <rect x="69" y="264" width="26" height="15" rx="3" fill="#ffffff" />
    <rect x="72" y="267" width="20" height="6" rx="1" fill="#0284c7" />
    <circle cx="75" cy="280" r="2" fill="#0f172a" />
    <circle cx="89" cy="280" r="2" fill="#0f172a" />
    <text x="82" y="295" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">TRẠM XE BUÝT</text>

    <!-- 4 Pill badges số tuyến: 08, 36, 77, 99 -->
    <g font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">
      <rect x="45" y="302" width="34" height="17" rx="8.5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
      <text x="62" y="314.5" text-anchor="middle" fill="#0f172a">08</text>

      <rect x="85" y="302" width="34" height="17" rx="8.5" fill="#4ade80" stroke="#0f172a" stroke-width="2" />
      <text x="102" y="314.5" text-anchor="middle" fill="#0f172a">36</text>

      <rect x="45" y="323" width="34" height="17" rx="8.5" fill="#fb923c" stroke="#0f172a" stroke-width="2" />
      <text x="62" y="335.5" text-anchor="middle" fill="#0f172a">77</text>

      <rect x="85" y="323" width="34" height="17" rx="8.5" fill="#c084fc" stroke="#0f172a" stroke-width="2" />
      <text x="102" y="335.5" text-anchor="middle" fill="#0f172a">99</text>
    </g>
  </g>

  <!-- ===================================================================== -->
  <!-- 3. GIỮA (x=555..620): CỘT ĐIỆN BÊ TÔNG & ĐÈN ĐƯỜNG                    -->
  <!-- ===================================================================== -->
  <g id="utility-pole" class="interactive-prop">
    <ellipse cx="588" cy="548" rx="22" ry="5.5" fill="rgba(15,23,42,0.25)" />
    <!-- Dây điện chằng chịt kéo 2 bên -->
    <g fill="none" stroke="#0f172a" stroke-width="2.2">
      <path d="M0 198 Q294 246 588 206 Q934 252 1280 198" />
      <path d="M0 214 Q294 268 588 224 Q934 274 1280 218" />
      <ellipse cx="588" cy="232" rx="20" ry="11" stroke-width="2.4" />
    </g>
    <!-- Cần đèn đường vươn sang trái -->
    <path d="M582 164 Q550 152 520 170" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
    <path d="M582 164 Q550 152 520 170" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" />
    <circle id="street-lamp-halo" cx="518" cy="184" r="102" fill="url(#opp-lamp-glow)" opacity="0" pointer-events="none" />
    <ellipse cx="518" cy="172" rx="16" ry="7" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
    <ellipse cx="518" cy="177" rx="10" ry="4" fill="#fef08a" stroke="#0f172a" stroke-width="1.8" />

    <!-- Thân cột bê tông -->
    <polygon points="580,136 596,136 602,546 574,546" fill="#cbd5e1" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
    <rect x="556" y="198" width="64" height="8" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
    <rect x="562" y="218" width="52" height="7" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2.5" />

    <!-- Tờ rơi dán trên cột điện với số XXXX-XXXX -->
    <g transform="rotate(-3 588 386)">
      <rect x="566" y="366" width="44" height="38" rx="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
      <text x="588" y="378" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="6.8" font-weight="900">KHOAN CẮT</text>
      <text x="588" y="388" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="6.8" font-weight="900">BÊ TÔNG</text>
      <text x="588" y="399" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="6.5" font-weight="900">XXXX-XXXX</text>
    </g>
    <g transform="rotate(4 588 436)">
      <rect x="566" y="418" width="44" height="36" rx="2" fill="#fef08a" stroke="#0f172a" stroke-width="1.8" />
      <text x="588" y="430" text-anchor="middle" fill="#1e3a8a" font-family="'Segoe UI', sans-serif" font-size="6.8" font-weight="900">HÚT HẦM</text>
      <text x="588" y="440" text-anchor="middle" fill="#1e3a8a" font-family="'Segoe UI', sans-serif" font-size="6.8" font-weight="900">CẦU</text>
      <text x="588" y="450" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="6.5" font-weight="900">XXXX-XXXX</text>
    </g>
  </g>

  <!-- ===================================================================== -->
  <!-- 4. BÊN PHẢI (x=645..1240): TIỆM SỬA XE CHÚ TƯ                         -->
  <!-- ===================================================================== -->
  <g id="repair-shop">
    <!-- Thân nhà tiệm sửa xe -->
    <rect x="664" y="242" width="556" height="300" fill="url(#opp-shop-wall)" stroke="#0f172a" stroke-width="4" />
    <!-- Mái tôn sóng xanh đậm -->
    <polygon points="644,246 1240,246 1216,184 668,184" fill="url(#opp-tin-roof)" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
    <g stroke="#1e40af" stroke-width="2.5" opacity="0.75">
      <line x1="714" y1="186" x2="698" y2="244" />
      <line x1="774" y1="186" x2="762" y2="244" />
      <line x1="834" y1="186" x2="826" y2="244" />
      <line x1="894" y1="186" x2="890" y2="244" />
      <line x1="954" y1="186" x2="954" y2="244" />
      <line x1="1014" y1="186" x2="1018" y2="244" />
      <line x1="1074" y1="186" x2="1082" y2="244" />
      <line x1="1134" y1="186" x2="1146" y2="244" />
    </g>

    <!-- Biển hiệu "SỬA XE CHÚ TƯ" -->
    <rect x="680" y="254" width="524" height="74" rx="8" fill="#1e3a8a" stroke="#0f172a" stroke-width="4" />
    <rect x="687" y="261" width="510" height="60" rx="4" fill="none" stroke="#facc15" stroke-width="2.5" />
    <text x="942" y="295" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="30" font-weight="900" letter-spacing="1">SỬA XE CHÚ TƯ</text>
    <text x="942" y="314" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="800" letter-spacing="0.8">VÁ VỎ • BƠM HƠI • THAY NHỚT</text>

    <!-- Mái hiên đỏ đua ra -->
    <polygon points="654,336 1230,336 1240,352 644,352" fill="#dc2626" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
    <rect x="666" y="352" width="552" height="12" fill="#0f172a" opacity="0.22" />

    <!-- Cửa gara mở rộng thấy nội thất bên trong -->
    <rect x="700" y="362" width="484" height="180" fill="#1e293b" stroke="#0f172a" stroke-width="4" />
    <rect x="706" y="368" width="472" height="172" fill="#334155" />

    <!-- Bảng gỗ treo cờ-lê, mỏ-lết, săm xe -->
    <g stroke="#0f172a" stroke-width="2">
      <rect x="724" y="384" width="166" height="94" rx="3" fill="#b45309" />
      <rect x="730" y="390" width="154" height="82" rx="2" fill="#d97706" />
      <rect x="746" y="400" width="8" height="44" rx="2" fill="#cbd5e1" />
      <circle cx="750" cy="400" r="6" fill="#cbd5e1" />
      <rect x="768" y="404" width="10" height="48" rx="2" fill="#94a3b8" />
      <circle cx="773" cy="404" r="7" fill="#94a3b8" />
      <rect x="794" y="402" width="7" height="36" rx="2" fill="#e2e8f0" />
      <circle cx="844" cy="430" r="24" fill="none" stroke="#0f172a" stroke-width="9" />
      <circle cx="844" cy="430" r="24" fill="none" stroke="#334155" stroke-width="3" />
    </g>

    <!-- Kệ đựng chai nhớt đủ màu -->
    <g stroke="#0f172a" stroke-width="2">
      <rect x="960" y="384" width="194" height="114" fill="#475569" />
      <line x1="960" y1="422" x2="1154" y2="422" stroke="#0f172a" stroke-width="3" />
      <line x1="960" y1="460" x2="1154" y2="460" stroke="#0f172a" stroke-width="3" />
      <rect x="974" y="396" width="18" height="24" rx="3" fill="#ef4444" />
      <rect x="1000" y="396" width="18" height="24" rx="3" fill="#facc15" />
      <rect x="1026" y="396" width="18" height="24" rx="3" fill="#22c55e" />
      <rect x="1052" y="396" width="18" height="24" rx="3" fill="#3b82f6" />
      <rect x="1078" y="396" width="18" height="24" rx="3" fill="#f97316" />
      <rect x="1104" y="396" width="18" height="24" rx="3" fill="#ef4444" />
      <rect x="978" y="434" width="20" height="24" rx="3" fill="#eab308" />
      <rect x="1008" y="434" width="20" height="24" rx="3" fill="#0ea5e9" />
      <rect x="1038" y="434" width="20" height="24" rx="3" fill="#dc2626" />
      <rect x="1068" y="434" width="20" height="24" rx="3" fill="#16a34a" />
      <rect x="1098" y="434" width="20" height="24" rx="3" fill="#f59e0b" />
    </g>

    <!-- Vũng nhớt đen bóng (interactive-prop, toggle qua oilSpillVisible) -->
    <g id="oil-spill" class="interactive-prop">
      <ellipse cx="904" cy="574" rx="60" ry="13" fill="#0f172a" opacity="0.9" />
      <ellipse cx="898" cy="572" rx="42" ry="7.5" fill="#1e293b" />
      <path d="M872 570 Q896 566 922 571" fill="none" stroke="#64748b" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
      <circle cx="946" cy="578" r="5" fill="#0f172a" opacity="0.85" />
    </g>

    <!-- MÁY BƠM HƠI / NÉN KHÍ ĐỎ-CAM (interactive-prop) -->
    <g id="air-compressor" class="interactive-prop">
      <ellipse cx="776" cy="554" rx="54" ry="7" fill="rgba(15,23,42,0.24)" />
      <!-- Dây hơi xoắn -->
      <path d="M734 518 Q714 522 720 534 Q726 544 710 548 Q696 552 704 560" fill="none" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round" />
      <path d="M734 518 Q714 522 720 534 Q726 544 710 548 Q696 552 704 560" fill="none" stroke="#f97316" stroke-width="3.2" stroke-linecap="round" />
      <!-- Thân máy (rung khi airPumpRunning = true) -->
      <g id="compressor-body">
        <circle cx="746" cy="544" r="11" fill="#1e293b" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="746" cy="544" r="4.5" fill="#cbd5e1" />
        <rect x="796" y="536" width="12" height="16" rx="2" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <rect x="732" y="500" width="88" height="40" rx="18" fill="#ea580c" stroke="#0f172a" stroke-width="3.2" />
        <path d="M746 509 L806 509" stroke="#fdba74" stroke-width="4" stroke-linecap="round" opacity="0.65" />
        <rect x="750" y="478" width="46" height="22" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.8" />
        <line x1="758" y1="484" x2="788" y2="484" stroke="#94a3b8" stroke-width="2.5" />
        <line x1="758" y1="491" x2="788" y2="491" stroke="#94a3b8" stroke-width="2.5" />
        <!-- Đồng hồ áp suất -->
        <line x1="804" y1="500" x2="804" y2="486" stroke="#0f172a" stroke-width="3" />
        <circle cx="804" cy="478" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <line x1="804" y1="478" x2="809" y2="473" stroke="#dc2626" stroke-width="2" stroke-linecap="round" />
      </g>
      <!-- Tia hơi xì ra (hiện khi airPumpRunning = true) -->
      <g id="air-puff-lines" style="display: none;">
        <circle cx="696" cy="554" r="8" fill="#ffffff" opacity="0.88" />
        <circle cx="684" cy="545" r="11" fill="#e0f2fe" opacity="0.78" />
        <circle cx="672" cy="536" r="7" fill="#ffffff" opacity="0.68" />
      </g>
    </g>

    <!-- THAU NƯỚC THỬ SĂM (interactive-prop) -->
    <g id="water-basin" class="interactive-prop">
      <ellipse cx="1008" cy="554" rx="34" ry="6" fill="rgba(15,23,42,0.22)" />
      <path d="M974 528 L1042 528 L1034 552 L982 552 Z" fill="#0284c7" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <ellipse cx="1008" cy="528" rx="34" ry="8" fill="#38bdf8" stroke="#0f172a" stroke-width="2.8" />
      <ellipse cx="1008" cy="528" rx="28" ry="5.5" fill="#7dd3fc" />
      <circle cx="998" cy="522" r="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" />
      <circle cx="1010" cy="516" r="5.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" />
      <circle cx="1020" cy="523" r="3" fill="#ffffff" stroke="#0284c7" stroke-width="1.5" />
    </g>

    <!-- CHỒNG LỐP XE CŨ (interactive-prop) -->
    <g id="tire-stack" class="interactive-prop">
      <ellipse cx="1102" cy="552" rx="42" ry="7" fill="rgba(15,23,42,0.24)" />
      <rect x="1064" y="528" width="76" height="22" rx="9" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
      <line x1="1078" y1="534" x2="1078" y2="544" stroke="#475569" stroke-width="2.5" />
      <line x1="1098" y1="534" x2="1098" y2="544" stroke="#475569" stroke-width="2.5" />
      <line x1="1118" y1="534" x2="1118" y2="544" stroke="#475569" stroke-width="2.5" />
      <rect x="1068" y="508" width="72" height="22" rx="9" fill="#334155" stroke="#0f172a" stroke-width="3" />
      <rect x="1062" y="488" width="74" height="22" rx="9" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
      <ellipse cx="1099" cy="492" rx="22" ry="4" fill="#0f172a" />
    </g>

    <!-- BIỂN CHỮ A "VÁ ÉP 5K" (interactive-prop) -->
    <g id="repair-a-sign" class="interactive-prop">
      <ellipse cx="1196" cy="604" rx="42" ry="6" fill="rgba(15,23,42,0.24)" />
      <line x1="1216" y1="534" x2="1230" y2="600" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />
      <polygon points="1164,532 1220,532 1226,602 1158,602" fill="#facc15" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <rect x="1167" y="538" width="50" height="18" rx="2" fill="#dc2626" />
      <text x="1192" y="551" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">VÁ ÉP 5K</text>
      <text x="1192" y="572" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">BƠM HƠI</text>
      <text x="1192" y="586" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">MIỄN PHÍ*</text>
      <text x="1192" y="597" text-anchor="middle" fill="#475569" font-family="'Segoe UI', sans-serif" font-size="6.5" font-weight="800">(*NẾU VUI)</text>
    </g>
  </g>

  <!-- ===================================================================== -->
  <!-- 5. VỈA HÈ, BÓ VỈA VÀNG-ĐEN & ĐƯỜNG NHỰA (khớp schoolFrontScene)       -->
  <!-- ===================================================================== -->
  <rect x="0" y="542" width="1280" height="124" fill="url(#opp-sidewalk-grad)" stroke="#0f172a" stroke-width="3.5" />
  <rect x="0" y="544" width="1280" height="10" fill="#64748b" opacity="0.25" />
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

  <!-- Bó vỉa vàng - đen -->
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

  <!-- Mép đường nhựa -->
  <rect x="0" y="680" width="1280" height="40" fill="#475569" stroke="#0f172a" stroke-width="3" />
  <g fill="#f8fafc" opacity="0.55">
    <polygon points="180,694 270,694 266,704 174,704" />
    <polygon points="560,694 650,694 650,704 560,704" />
    <polygon points="940,694 1030,694 1034,704 944,704" />
  </g>

  <!-- ===================================================================== -->
  <!-- 6. XE BUÝT 08 LAO TỚI TRÊN ĐƯỜNG (hiện khi busArriving = true)        -->
  <!-- ===================================================================== -->
  <g id="passing-bus">
    <!-- Đường tốc độ truyện tranh -->
    <g stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85">
      <line x1="654" y1="572" x2="742" y2="572" />
      <line x1="668" y1="606" x2="778" y2="606" />
      <line x1="658" y1="648" x2="730" y2="648" />
    </g>
    <!-- Bóng xe dưới mặt đường -->
    <ellipse cx="425" cy="706" rx="235" ry="12" fill="rgba(15,23,42,0.45)" />
    <!-- Thân xe buýt xanh-trắng Việt Nam -->
    <path d="M196 544 Q196 520 228 520 L634 520 Q652 520 652 538 L652 678 Q652 688 640 688 L204 688 Q192 688 192 676 Z" fill="#0284c7" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
    <!-- Dải sơn trắng & sọc vàng -->
    <rect x="195" y="616" width="454" height="32" fill="#f8fafc" />
    <rect x="195" y="644" width="454" height="10" fill="#facc15" />
    <!-- Bảng điện tử đầu xe: 08 - P. TRỄ HỌC -->
    <rect x="210" y="530" width="136" height="24" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2" />
    <text x="278" y="546" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">08 • P. TRỄ HỌC</text>
    <!-- Kính lái & dãy cửa sổ -->
    <rect x="206" y="560" width="84" height="50" rx="5" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
    <rect x="302" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
    <rect x="396" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
    <rect x="490" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
    <rect x="584" y="560" width="54" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
    <!-- Đèn pha sáng -->
    <rect x="192" y="656" width="14" height="14" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
    <!-- 2 Bánh xe -->
    <g stroke="#0f172a" stroke-width="3.5">
      <circle cx="290" cy="686" r="24" fill="#1e293b" />
      <circle cx="290" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
      <circle cx="556" cy="686" r="24" fill="#1e293b" />
      <circle cx="556" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
    </g>
  </g>
</svg>
  `,

  initialState: {
    nightMode: false,
    gloomyMode: false,
    busArriving: false,
    airPumpRunning: false,
    oilSpillVisible: true,
    wetPaintSign: true
  },

  states: {
    nightMode(el, isNight) {
      const sky = el.querySelector('#sky-bg');
      const sun = el.querySelector('#opp-sun');
      const moon = el.querySelector('#opp-moon');
      const lampHalo = el.querySelector('#street-lamp-halo');
      const ledHalo = el.querySelector('#opp-led-halo');
      if (sky) sky.setAttribute('fill', isNight ? '#1e293b' : 'url(#opp-sky-grad)');
      if (sun) sun.style.display = isNight ? 'none' : 'block';
      if (moon) moon.style.display = isNight ? 'block' : 'none';
      if (lampHalo) lampHalo.setAttribute('opacity', isNight ? '1' : '0');
      if (ledHalo) ledHalo.setAttribute('opacity', isNight ? '0.9' : '0');
    },

    gloomyMode(el, isGloomy) {
      const sky = el.querySelector('#sky-bg');
      const sun = el.querySelector('#opp-sun');
      if (sky) sky.setAttribute('fill', isGloomy ? '#475569' : 'url(#opp-sky-grad)');
      if (sun) sun.style.opacity = isGloomy ? '0.2' : '1';
    },

    busArriving(el, arriving) {
      const bus = el.querySelector('#passing-bus');
      const led = el.querySelector('#bus-led-text');
      if (bus) bus.classList.toggle('bus-in', Boolean(arriving));
      if (led) {
        led.textContent = arriving
          ? 'TUYẾN 08: P. TRỄ HỌC • ĐANG TỚI TRẠM!'
          : 'TUYẾN 08: P. NGỦ NƯỚNG → P. TRỄ HỌC • 99 PHÚT';
        led.setAttribute('fill', arriving ? '#4ade80' : '#facc15');
      }
    },

    airPumpRunning(el, running) {
      const body = el.querySelector('#compressor-body');
      const puff = el.querySelector('#air-puff-lines');
      if (body) body.classList.toggle('pump-running', Boolean(running));
      if (puff) {
        puff.style.display = running ? 'block' : 'none';
        puff.classList.toggle('puff-active', Boolean(running));
      }
    },

    oilSpillVisible(el, visible) {
      const spill = el.querySelector('#oil-spill');
      if (spill) spill.style.display = visible ? 'block' : 'none';
    },

    wetPaintSign(el, visible) {
      const sign = el.querySelector('#wet-paint-sign');
      if (sign) sign.style.display = visible ? 'block' : 'none';
    }
  }
};
