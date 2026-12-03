/**
 * Front & Back school backdrop scene blueprints for TrollKit v2.
 * Polished Vietnamese cartoon/comic-book illustration style.
 */
export const schoolFrontScene = {
  template: `
    <svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
      <!-- 1. Bầu trời, Mặt trời, Mây & Chân trời -->
      <defs>
        <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0ea5e9" />
          <stop offset="45%" stop-color="#7dd3fc" />
          <stop offset="82%" stop-color="#e0f2fe" />
          <stop offset="100%" stop-color="#fef9c3" />
        </linearGradient>
        <radialGradient id="front-sun-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.85" />
          <stop offset="55%" stop-color="#fde047" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="front-building-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#fde68a" />
        </linearGradient>
        <linearGradient id="front-roof-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#b91c1c" />
        </linearGradient>
        <linearGradient id="front-wall-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="100%" stop-color="#fde047" />
        </linearGradient>
        <linearGradient id="front-sidewalk-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e2e8f0" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <radialGradient id="front-lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.9" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </radialGradient>
      </defs>

      <rect id="sky-bg" width="1280" height="550" fill="url(#sky-grad)" />

      <!-- Mặt trời & Hào quang ấm áp -->
      <g id="sky-sun">
        <circle cx="130" cy="95" r="96" fill="url(#front-sun-halo)" />
        <g stroke="#facc15" stroke-width="5" stroke-linecap="round">
          <line x1="130" y1="36" x2="130" y2="16" />
          <line x1="130" y1="154" x2="130" y2="174" />
          <line x1="71" y1="95" x2="51" y2="95" />
          <line x1="189" y1="95" x2="209" y2="95" />
          <line x1="88" y1="53" x2="73" y2="38" />
          <line x1="172" y1="137" x2="187" y2="152" />
          <line x1="172" y1="53" x2="187" y2="38" />
          <line x1="88" y1="137" x2="73" y2="152" />
        </g>
        <circle cx="130" cy="95" r="42" fill="#fde047" stroke="#0f172a" stroke-width="3.5" />
        <circle cx="130" cy="95" r="32" fill="#fef08a" opacity="0.7" />
        <path d="M108 78 A26 26 0 0 1 138 66" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.85" />
      </g>

      <!-- Mây bồng bềnh có bóng xanh nhạt -->
      <g>
        <g id="sky-cloud-1">
          <path d="M115 218 Q130 191 160 197 Q183 177 210 197 Q237 199 233 223 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M120 216 Q175 212 229 220 Q231 223 228 223 L117 219 Z" fill="#bae6fd" opacity="0.85" />
        </g>
        <g>
          <path d="M740 82 Q755 58 782 64 Q804 46 828 64 Q852 66 848 88 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M744 80 Q795 77 844 85 L744 83 Z" fill="#bae6fd" opacity="0.85" />
        </g>
        <g>
          <path d="M1060 195 Q1072 175 1094 179 Q1112 163 1132 179 Q1152 181 1148 199 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M1064 194 Q1106 190 1145 197 L1063 196 Z" fill="#bae6fd" opacity="0.85" />
        </g>
      </g>

      <!-- Đàn chim nhỏ bay xa -->
      <g fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round" opacity="0.75">
        <path d="M402 88 Q410 80 418 87 Q426 80 434 88" />
        <path d="M446 72 Q452 66 458 71 Q464 66 470 72" />
        <path d="M936 108 Q943 101 950 107 Q957 101 964 108" />
      </g>

      <!-- Mái nhà phố & hàng cây xa tạo chiều sâu chân trời -->
      <g opacity="0.5">
        <path d="M0 392 L0 330 L42 308 L88 330 L88 350 L118 338 L156 356 L156 392 Z" fill="#93c5fd" />
        <path d="M1020 392 L1020 342 L1066 318 L1110 342 L1140 326 L1196 346 L1242 324 L1280 344 L1280 392 Z" fill="#93c5fd" />
        <circle cx="52" cy="368" r="28" fill="#60a5fa" />
        <circle cx="104" cy="374" r="24" fill="#60a5fa" />
        <circle cx="1062" cy="370" r="26" fill="#60a5fa" />
        <circle cx="1230" cy="366" r="30" fill="#60a5fa" />
      </g>

      <!-- 2. Toàn cảnh Trường THCS phía sau -->
      <!-- Cây xanh & Phượng vĩ sân trường (có thân gỗ, tán nhiều tầng, hoa phượng đỏ rực) -->
      <g>
        <g id="left-tree">
          <!-- Thân và cành cây -->
          <path d="M164 394 L168 352 L152 332 M176 394 L178 356 L205 344" fill="none" stroke="#0f172a" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M164 394 L168 352 L152 332 M176 394 L178 356 L205 344" fill="none" stroke="#78350f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
          <!-- Tán lá nhiều tầng -->
          <circle cx="170" cy="340" r="62" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="164" cy="332" r="52" fill="#22c55e" />
          <path d="M126 312 A48 48 0 0 1 206 300" fill="none" stroke="#4ade80" stroke-width="9" stroke-linecap="round" opacity="0.7" />
          <circle cx="222" cy="355" r="46" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="218" cy="348" r="36" fill="#16a34a" />
          <path d="M196 326 A30 30 0 0 1 244 330" fill="none" stroke="#4ade80" stroke-width="6" stroke-linecap="round" opacity="0.65" />
          <!-- Chùm hoa phượng vĩ đỏ cam -->
          <g>
            <circle cx="152" cy="318" r="9" fill="#dc2626" />
            <circle cx="161" cy="324" r="7" fill="#ef4444" />
            <circle cx="146" cy="326" r="6" fill="#f97316" />
            <circle cx="155" cy="321" r="2.2" fill="#fef08a" />

            <circle cx="190" cy="338" r="8" fill="#dc2626" />
            <circle cx="198" cy="344" r="6.5" fill="#f97316" />
            <circle cx="184" cy="346" r="6" fill="#ef4444" />
            <circle cx="192" cy="341" r="2" fill="#fef08a" />

            <circle cx="226" cy="343" r="8.5" fill="#dc2626" />
            <circle cx="234" cy="349" r="6.5" fill="#ef4444" />
            <circle cx="219" cy="350" r="6" fill="#f97316" />
            <circle cx="227" cy="346" r="2" fill="#fef08a" />

            <circle cx="132" cy="348" r="7" fill="#ef4444" />
            <circle cx="139" cy="353" r="5.5" fill="#f97316" />
          </g>
        </g>

        <!-- Cây phượng bên phải -->
        <g>
          <path d="M1118 394 L1120 354 L1104 336 M1130 394 L1132 358 L1158 346" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M1118 394 L1120 354 L1104 336 M1130 394 L1132 358 L1158 346" fill="none" stroke="#78350f" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="1115" cy="342" r="58" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="1110" cy="334" r="48" fill="#22c55e" />
          <path d="M1076 314 A44 44 0 0 1 1146 306" fill="none" stroke="#4ade80" stroke-width="8" stroke-linecap="round" opacity="0.65" />
          <circle cx="1168" cy="358" r="42" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="1164" cy="352" r="33" fill="#16a34a" />
          <g>
            <circle cx="1102" cy="324" r="8" fill="#dc2626" />
            <circle cx="1110" cy="330" r="6" fill="#f97316" />
            <circle cx="1096" cy="331" r="5.5" fill="#ef4444" />
            <circle cx="1104" cy="327" r="2" fill="#fef08a" />

            <circle cx="1136" cy="344" r="8" fill="#dc2626" />
            <circle cx="1144" cy="350" r="6" fill="#ef4444" />
            <circle cx="1130" cy="351" r="5.5" fill="#f97316" />

            <circle cx="1174" cy="346" r="7" fill="#ef4444" />
            <circle cx="1181" cy="351" r="5.5" fill="#f97316" />
          </g>
        </g>
      </g>

      <!-- Tòa nhà Trường THCS 2 tầng -->
      <g id="school-building">
        <!-- Thân tòa nhà -->
        <rect x="260" y="175" width="720" height="255" fill="url(#front-building-wall)" stroke="#0f172a" stroke-width="4" />
        <!-- Bóng đổ dưới mái hiên -->
        <rect x="262" y="186" width="716" height="12" fill="#d97706" opacity="0.22" />
        <!-- Trụ cột kiến trúc mặt tiền -->
        <g fill="#fef9c3" stroke="#d97706" stroke-width="1.5" opacity="0.7">
          <rect x="268" y="186" width="16" height="240" />
          <rect x="526" y="186" width="18" height="240" />
          <rect x="696" y="186" width="18" height="240" />
          <rect x="956" y="186" width="16" height="240" />
        </g>

        <!-- Mái ngói đỏ với đường gờ ngói -->
        <polygon points="230,178 620,104 1010,178" fill="url(#front-roof-grad)" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
        <!-- Đường vân ngói -->
        <g stroke="#991b1b" stroke-width="2" opacity="0.55">
          <line x1="335" y1="158" x2="905" y2="158" />
          <line x1="425" y1="141" x2="815" y2="141" />
          <line x1="515" y1="124" x2="725" y2="124" />
          <line x1="620" y1="106" x2="620" y2="174" />
          <line x1="540" y1="120" x2="480" y2="174" />
          <line x1="450" y1="137" x2="360" y2="174" />
          <line x1="700" y1="120" x2="760" y2="174" />
          <line x1="790" y1="137" x2="880" y2="174" />
        </g>
        <!-- Nóc mái sáng -->
        <path d="M238 175 L620 107 L1002 175" fill="none" stroke="#fca5a5" stroke-width="3" opacity="0.5" />
        <rect x="248" y="172" width="744" height="14" fill="#b91c1c" stroke="#0f172a" stroke-width="3.5" />
        <line x1="252" y1="176" x2="988" y2="176" stroke="#f87171" stroke-width="2" opacity="0.55" />

        <!-- Cột cờ & Lá cờ Tổ quốc bay nhẹ -->
        <line x1="620" y1="104" x2="620" y2="30" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" />
        <circle cx="620" cy="29" r="4.5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
        <path d="M622 36 Q638 30 652 36 Q666 42 680 35 L680 69 Q666 76 652 70 Q638 64 622 70 Z" fill="#ef4444" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <path d="M648 35 Q654 52 648 69" fill="none" stroke="#b91c1c" stroke-width="3" opacity="0.35" />
        <polygon points="651,44 654,51 661,51 655,55 657,62 651,58 645,62 647,55 641,51 648,51" fill="#fde047" />

        <!-- Cửa sổ tầng 2 (kính bóng + cửa chớp xanh mở hai bên) -->
        <g>
          <!-- Cửa 1 -->
          <rect x="285" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="347" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="295" y="206" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M300 220 L316 209 M300 236 L332 209" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="321" y1="206" x2="321" y2="260" stroke="#0f172a" stroke-width="2" />
          <line x1="295" y1="233" x2="347" y2="233" stroke="#0f172a" stroke-width="2" />

          <!-- Cửa 2 -->
          <rect x="365" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="427" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="375" y="206" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M380 220 L396 209 M380 236 L412 209" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="401" y1="206" x2="401" y2="260" stroke="#0f172a" stroke-width="2" />
          <line x1="375" y1="233" x2="427" y2="233" stroke="#0f172a" stroke-width="2" />

          <!-- Cửa 3 -->
          <rect x="445" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="507" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="455" y="206" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M460 220 L476 209 M460 236 L492 209" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="481" y1="206" x2="481" y2="260" stroke="#0f172a" stroke-width="2" />
          <line x1="455" y1="233" x2="507" y2="233" stroke="#0f172a" stroke-width="2" />

          <!-- Cửa 4 -->
          <rect x="723" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="785" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="733" y="206" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M738 220 L754 209 M738 236 L770 209" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="759" y1="206" x2="759" y2="260" stroke="#0f172a" stroke-width="2" />
          <line x1="733" y1="233" x2="785" y2="233" stroke="#0f172a" stroke-width="2" />

          <!-- Cửa 5 -->
          <rect x="803" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="865" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="813" y="206" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M818 220 L834 209 M818 236 L850 209" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="839" y1="206" x2="839" y2="260" stroke="#0f172a" stroke-width="2" />
          <line x1="813" y1="233" x2="865" y2="233" stroke="#0f172a" stroke-width="2" />

          <!-- Cửa 6 -->
          <rect x="883" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="945" y="206" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="893" y="206" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M898 220 L914 209 M898 236 L930 209" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="919" y1="206" x2="919" y2="260" stroke="#0f172a" stroke-width="2" />
          <line x1="893" y1="233" x2="945" y2="233" stroke="#0f172a" stroke-width="2" />
        </g>

        <!-- Lan can & Hành lang tầng 2 -->
        <g stroke="#0f172a" stroke-width="2">
          <line x1="262" y1="270" x2="978" y2="270" stroke-width="3" />
          <g stroke="#78350f" stroke-width="2">
            <line x1="280" y1="270" x2="280" y2="286" />
            <line x1="305" y1="270" x2="305" y2="286" />
            <line x1="330" y1="270" x2="330" y2="286" />
            <line x1="355" y1="270" x2="355" y2="286" />
            <line x1="380" y1="270" x2="380" y2="286" />
            <line x1="405" y1="270" x2="405" y2="286" />
            <line x1="430" y1="270" x2="430" y2="286" />
            <line x1="455" y1="270" x2="455" y2="286" />
            <line x1="480" y1="270" x2="480" y2="286" />
            <line x1="505" y1="270" x2="505" y2="286" />
            <line x1="735" y1="270" x2="735" y2="286" />
            <line x1="760" y1="270" x2="760" y2="286" />
            <line x1="785" y1="270" x2="785" y2="286" />
            <line x1="810" y1="270" x2="810" y2="286" />
            <line x1="835" y1="270" x2="835" y2="286" />
            <line x1="860" y1="270" x2="860" y2="286" />
            <line x1="885" y1="270" x2="885" y2="286" />
            <line x1="910" y1="270" x2="910" y2="286" />
            <line x1="935" y1="270" x2="935" y2="286" />
            <line x1="960" y1="270" x2="960" y2="286" />
          </g>
        </g>
        <rect x="260" y="286" width="720" height="16" fill="#fde68a" stroke="#0f172a" stroke-width="3" />
        <rect x="262" y="302" width="716" height="8" fill="#d97706" opacity="0.22" />

        <!-- Băng-rôn khẩu hiệu đỏ vàng dọc lan can tầng 2 -->
        <g>
          <rect x="498" y="268" width="244" height="22" rx="3" fill="#dc2626" stroke="#0f172a" stroke-width="2.5" />
          <rect x="502" y="271" width="236" height="16" rx="1.5" fill="none" stroke="#fde047" stroke-width="1" opacity="0.8" />
          <text x="620" y="283" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900" letter-spacing="0.5">TIÊN HỌC LỄ - HẬU HỌC VĂN</text>
        </g>

        <!-- Đồng hồ mặt tiền có vạch giờ -->
        <g id="school-clock">
          <circle cx="620" cy="232" r="29" fill="#f59e0b" stroke="#0f172a" stroke-width="3" />
          <circle cx="620" cy="232" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
          <g stroke="#334155" stroke-width="2" stroke-linecap="round">
            <line x1="620" y1="211" x2="620" y2="215" />
            <line x1="620" y1="249" x2="620" y2="253" />
            <line x1="599" y1="232" x2="603" y2="232" />
            <line x1="637" y1="232" x2="641" y2="232" />
            <line x1="605" y1="217" x2="608" y2="220" />
            <line x1="635" y1="217" x2="632" y2="220" />
            <line x1="605" y1="247" x2="608" y2="244" />
            <line x1="635" y1="247" x2="632" y2="244" />
          </g>
          <line x1="620" y1="232" x2="620" y2="216" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
          <line x1="620" y1="232" x2="633" y2="236" stroke="#dc2626" stroke-width="3" stroke-linecap="round" />
          <circle cx="620" cy="232" r="3" fill="#0f172a" />
        </g>

        <!-- Sảnh chính tầng 1 -->
        <g>
          <path d="M578 392 L578 336 Q620 314 662 336 L662 392 Z" fill="#b45309" stroke="#0f172a" stroke-width="3" />
          <path d="M586 392 L586 342 Q620 324 654 342 L654 392 Z" fill="#78350f" />
          <line x1="620" y1="328" x2="620" y2="392" stroke="#0f172a" stroke-width="2.5" />
        </g>

        <!-- Cửa sổ tầng 1 -->
        <g>
          <rect x="285" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="347" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="295" y="322" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M300 336 L316 325 M300 352 L332 325" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="321" y1="322" x2="321" y2="376" stroke="#0f172a" stroke-width="2" />
          <line x1="295" y1="349" x2="347" y2="349" stroke="#0f172a" stroke-width="2" />

          <rect x="365" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="427" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="375" y="322" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M380 336 L396 325 M380 352 L412 325" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="401" y1="322" x2="401" y2="376" stroke="#0f172a" stroke-width="2" />
          <line x1="375" y1="349" x2="427" y2="349" stroke="#0f172a" stroke-width="2" />

          <rect x="445" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="507" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="455" y="322" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M460 336 L476 325 M460 352 L492 325" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="481" y1="322" x2="481" y2="376" stroke="#0f172a" stroke-width="2" />
          <line x1="455" y1="349" x2="507" y2="349" stroke="#0f172a" stroke-width="2" />

          <rect x="723" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="785" y="322" width="10" height="54" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2" />
          <rect x="733" y="322" width="52" height="54" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
          <path d="M738 336 L754 325 M738 352 L770 325" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7" />
          <line x1="759" y1="322" x2="759" y2="376" stroke="#0f172a" stroke-width="2" />
          <line x1="733" y1="349" x2="785" y2="349" stroke="#0f172a" stroke-width="2" />
        </g>
      </g>

      <!-- 3. Tường rào, Chốt Bảo Vệ & Cổng trường (lớp ngoài) -->
      <!-- Bức tường trái -->
      <rect id="left-wall" role="button" aria-label="Bức tường trái" x="-6" y="390" width="665" height="152" fill="url(#front-wall-grad)" stroke="#0f172a" stroke-width="4" />
      <!-- Bóng dưới gờ tường & chân tường -->
      <rect x="-4" y="394" width="661" height="10" fill="#d97706" opacity="0.28" pointer-events="none" />
      <rect x="-4" y="526" width="661" height="14" fill="#eab308" opacity="0.55" pointer-events="none" />
      <rect x="-6" y="378" width="665" height="16" fill="#f59e0b" stroke="#0f172a" stroke-width="3.5" />
      <line x1="0" y1="382" x2="655" y2="382" stroke="#fde68a" stroke-width="2.5" opacity="0.6" />
      <!-- Gạch trang trí ấm áp -->
      <g fill="#f59e0b" stroke="#b45309" stroke-width="1.5" opacity="0.32" pointer-events="none">
        <rect x="42" y="424" width="28" height="12" rx="1" />
        <rect x="74" y="424" width="28" height="12" rx="1" />
        <rect x="58" y="438" width="28" height="12" rx="1" />
        <rect x="195" y="476" width="28" height="12" rx="1" />
        <rect x="227" y="476" width="28" height="12" rx="1" />
        <rect x="211" y="490" width="28" height="12" rx="1" />
        <rect x="492" y="434" width="28" height="12" rx="1" />
        <rect x="524" y="434" width="28" height="12" rx="1" />
        <rect x="508" y="448" width="28" height="12" rx="1" />
        <rect x="556" y="492" width="28" height="12" rx="1" />
      </g>

      <!-- Bảng nội quy nhỏ gắn trên tường -->
      <g id="rules-board">
        <rect x="319" y="426" width="110" height="66" rx="4" fill="#0f172a" opacity="0.22" />
        <rect x="315" y="422" width="110" height="66" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
        <rect x="321" y="427" width="98" height="15" rx="2" fill="#dc2626" />
        <line x1="321" y1="443" x2="419" y2="443" stroke="#facc15" stroke-width="2" />
        <text x="370" y="438" text-anchor="middle" fill="#fff" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">NỘI QUY</text>
        <circle cx="326" cy="453" r="2.2" fill="#dc2626" />
        <line x1="332" y1="453" x2="413" y2="453" stroke="#64748b" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="326" cy="464" r="2.2" fill="#dc2626" />
        <line x1="332" y1="464" x2="405" y2="464" stroke="#64748b" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="326" cy="475" r="2.2" fill="#dc2626" />
        <line x1="332" y1="475" x2="392" y2="475" stroke="#64748b" stroke-width="2.8" stroke-linecap="round" />
        <!-- Đinh ghim 4 góc -->
        <circle cx="320" cy="427" r="1.8" fill="#94a3b8" stroke="#0f172a" stroke-width="1" />
        <circle cx="420" cy="427" r="1.8" fill="#94a3b8" stroke="#0f172a" stroke-width="1" />
        <circle cx="320" cy="483" r="1.8" fill="#94a3b8" stroke="#0f172a" stroke-width="1" />
        <circle cx="420" cy="483" r="1.8" fill="#94a3b8" stroke="#0f172a" stroke-width="1" />
      </g>

      <!-- Bức tường phải -->
      <rect x="1115" y="390" width="175" height="152" fill="url(#front-wall-grad)" stroke="#0f172a" stroke-width="4" />
      <rect x="1117" y="394" width="171" height="10" fill="#d97706" opacity="0.28" />
      <rect x="1117" y="526" width="171" height="14" fill="#eab308" opacity="0.55" />
      <rect x="1115" y="378" width="175" height="16" fill="#f59e0b" stroke="#0f172a" stroke-width="3.5" />
      <line x1="1118" y1="382" x2="1285" y2="382" stroke="#fde68a" stroke-width="2.5" opacity="0.6" />
      <g fill="#f59e0b" stroke="#b45309" stroke-width="1.5" opacity="0.32">
        <rect x="1138" y="440" width="28" height="12" rx="1" />
        <rect x="1170" y="440" width="28" height="12" rx="1" />
        <rect x="1220" y="486" width="28" height="12" rx="1" />
      </g>

      <!-- CHỐT BẢO VỆ (ngay bên trái cổng trường) -->
      <g id="guardhouse">
        <!-- Thân chốt có lớp bóng và ốp chân tường -->
        <rect x="642" y="346" width="166" height="196" fill="#e2e8f0" stroke="#0f172a" stroke-width="4" />
        <rect x="644" y="348" width="162" height="12" fill="#94a3b8" opacity="0.45" />
        <rect x="644" y="486" width="162" height="54" fill="#cbd5e1" />
        <line x1="644" y1="486" x2="806" y2="486" stroke="#94a3b8" stroke-width="3" />

        <!-- Mái ngói xanh chốt bảo vệ có rãnh ngói & bóng hiên -->
        <polygon points="626,350 725,304 824,350" fill="#1d4ed8" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
        <g stroke="#1e3a8a" stroke-width="2" opacity="0.6">
          <line x1="664" y1="332" x2="786" y2="332" />
          <line x1="690" y1="320" x2="760" y2="320" />
          <line x1="725" y1="306" x2="725" y2="348" />
          <line x1="686" y1="322" x2="660" y2="348" />
          <line x1="764" y1="322" x2="790" y2="348" />
        </g>
        <path d="M634 347 L725 307 L816 347" fill="none" stroke="#60a5fa" stroke-width="2.5" opacity="0.65" />
        <rect x="668" y="328" width="114" height="19" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="674" cy="337.5" r="1.8" fill="#0f172a" />
        <circle cx="776" cy="337.5" r="1.8" fill="#0f172a" />
        <text x="725" y="341.5" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">BẢO VỆ</text>

        <!-- Khung cửa sổ chốt bảo vệ (nền tối bên trong để Bác Bảo Vệ ngồi + quạt mini & bảng móc khóa) -->
        <rect x="662" y="366" width="126" height="96" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
        <!-- Nội thất mờ phía sau trong chốt -->
        <rect x="670" y="376" width="30" height="24" rx="2" fill="#334155" stroke="#475569" stroke-width="1.5" />
        <line x1="676" y1="384" x2="694" y2="384" stroke="#64748b" stroke-width="2" />
        <line x1="676" y1="391" x2="690" y2="391" stroke="#64748b" stroke-width="2" />
        <!-- Quạt mini trong chốt -->
        <circle cx="764" cy="396" r="13" fill="#334155" stroke="#475569" stroke-width="2" />
        <circle cx="764" cy="396" r="4" fill="#64748b" />
        <line x1="764" y1="409" x2="764" y2="424" stroke="#475569" stroke-width="3" />
        <!-- Phản chiếu kính cửa sổ -->
        <path d="M670 388 L690 370 M670 404 L706 370" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" opacity="0.22" />

        <!-- Bệ cửa sổ gỗ + Ly trà đá -->
        <rect x="654" y="458" width="142" height="13" rx="3" fill="#b45309" stroke="#0f172a" stroke-width="3" />
        <rect x="657" y="460" width="136" height="4" rx="1" fill="#f59e0b" opacity="0.6" />
        <rect x="658" y="471" width="134" height="5" fill="#0f172a" opacity="0.18" />

        <g id="iced-tea">
          <path d="M761 438 L779 438 L777 458 L763 458 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
          <path d="M763 443 L777 443 L776 456 L764 456 Z" fill="#f59e0b" opacity="0.7" />
          <rect x="765" y="443" width="5" height="5" rx="1" fill="#ffffff" opacity="0.85" />
          <rect x="771" y="446" width="4" height="4" rx="1" fill="#ffffff" opacity="0.75" />
          <line x1="772" y1="438" x2="779" y2="424" stroke="#ef4444" stroke-width="2.8" stroke-linecap="round" />
          <line x1="775" y1="432" x2="777" y2="428" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
        </g>
      </g>

      <!-- CỔNG TRƯỜNG SẮT NGHỆ THUẬT -->
      <g id="gate-doors">
        <!-- Cánh trái -->
        <g id="gate-left">
          <rect x="836" y="336" width="126" height="204" fill="#cbd5e1" stroke="#0f172a" stroke-width="4" />
          <!-- Phần tôn kín phía dưới -->
          <rect x="838" y="478" width="122" height="60" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
          <path d="M846 532 L878 484 M864 532 L896 484" stroke="#e2e8f0" stroke-width="4" opacity="0.45" />
          <!-- Thanh dọc & mũi giáo trang trí -->
          <g stroke="#334155" stroke-width="4.5">
            <line x1="856" y1="340" x2="856" y2="478" />
            <line x1="880" y1="340" x2="880" y2="478" />
            <line x1="904" y1="340" x2="904" y2="478" />
            <line x1="928" y1="340" x2="928" y2="478" />
            <line x1="948" y1="340" x2="948" y2="478" />
          </g>
          <!-- Mũi giáo trên đầu song sắt -->
          <g fill="#334155" stroke="#0f172a" stroke-width="1.5">
            <polygon points="856,326 851,338 861,338" />
            <polygon points="880,326 875,338 885,338" />
            <polygon points="904,326 899,338 909,338" />
            <polygon points="928,326 923,338 933,338" />
            <polygon points="948,326 943,338 953,338" />
          </g>
          <!-- Thanh ngang & họa tiết thoi -->
          <rect x="838" y="362" width="122" height="7" fill="#64748b" stroke="#0f172a" stroke-width="2" />
          <rect x="838" y="420" width="122" height="7" fill="#64748b" stroke="#0f172a" stroke-width="2" />
          <polygon points="904,380 914,394 904,408 894,394" fill="#facc15" stroke="#0f172a" stroke-width="2" />
        </g>

        <!-- Cánh phải -->
        <g id="gate-right">
          <rect x="962" y="336" width="126" height="204" fill="#cbd5e1" stroke="#0f172a" stroke-width="4" />
          <rect x="964" y="478" width="122" height="60" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
          <path d="M972 532 L1004 484 M990 532 L1022 484" stroke="#e2e8f0" stroke-width="4" opacity="0.45" />
          <g stroke="#334155" stroke-width="4.5">
            <line x1="978" y1="340" x2="978" y2="478" />
            <line x1="1002" y1="340" x2="1002" y2="478" />
            <line x1="1026" y1="340" x2="1026" y2="478" />
            <line x1="1050" y1="340" x2="1050" y2="478" />
            <line x1="1072" y1="340" x2="1072" y2="478" />
          </g>
          <g fill="#334155" stroke="#0f172a" stroke-width="1.5">
            <polygon points="978,326 973,338 983,338" />
            <polygon points="1002,326 997,338 1007,338" />
            <polygon points="1026,326 1021,338 1031,338" />
            <polygon points="1050,326 1045,338 1055,338" />
            <polygon points="1072,326 1067,338 1077,338" />
          </g>
          <rect x="964" y="362" width="122" height="7" fill="#64748b" stroke="#0f172a" stroke-width="2" />
          <rect x="964" y="420" width="122" height="7" fill="#64748b" stroke="#0f172a" stroke-width="2" />
          <polygon points="1026,380 1036,394 1026,408 1016,394" fill="#facc15" stroke="#0f172a" stroke-width="2" />
        </g>

        <!-- Ổ khóa to đùng -->
        <g id="gate-lock">
          <path d="M948 432 C948 410, 976 410, 976 432" fill="none" stroke="#0f172a" stroke-width="10" stroke-linecap="round" />
          <path d="M948 432 C948 410, 976 410, 976 432" fill="none" stroke="#cbd5e1" stroke-width="5.5" stroke-linecap="round" />
          <rect x="942" y="432" width="40" height="34" rx="6" fill="#facc15" stroke="#0f172a" stroke-width="3.5" />
          <rect x="946" y="435" width="8" height="26" rx="2" fill="#fef08a" opacity="0.7" />
          <circle cx="962" cy="446" r="5" fill="#0f172a" />
          <line x1="962" y1="446" x2="962" y2="459" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
        </g>
      </g>

      <!-- Hai trụ cổng có phào chỉ & đèn cầu tròn -->
      <g>
        <!-- Trụ trái -->
        <rect x="806" y="290" width="32" height="252" fill="#fde047" stroke="#0f172a" stroke-width="4" />
        <rect x="812" y="302" width="20" height="226" fill="#fef08a" stroke="#d97706" stroke-width="1.5" opacity="0.75" />
        <rect x="800" y="278" width="44" height="16" rx="3" fill="#f59e0b" stroke="#0f172a" stroke-width="3.5" />
        <!-- Đèn trụ trái -->
        <circle cx="822" cy="258" r="24" fill="url(#front-lamp-glow)" />
        <rect x="814" y="270" width="16" height="8" rx="2" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="822" cy="259" r="12" fill="#fefce8" stroke="#0f172a" stroke-width="2.8" />
        <path d="M816 254 A7 7 0 0 1 824 251" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />

        <!-- Trụ phải -->
        <rect x="1086" y="290" width="32" height="252" fill="#fde047" stroke="#0f172a" stroke-width="4" />
        <rect x="1092" y="302" width="20" height="226" fill="#fef08a" stroke="#d97706" stroke-width="1.5" opacity="0.75" />
        <rect x="1080" y="278" width="44" height="16" rx="3" fill="#f59e0b" stroke="#0f172a" stroke-width="3.5" />
        <!-- Đèn trụ phải -->
        <circle cx="1102" cy="258" r="24" fill="url(#front-lamp-glow)" />
        <rect x="1094" y="270" width="16" height="8" rx="2" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="1102" cy="259" r="12" fill="#fefce8" stroke="#0f172a" stroke-width="2.8" />
        <path d="M1096 254 A7 7 0 0 1 1104 251" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
      </g>

      <!-- Biển hiệu trường -->
      <g>
        <rect x="818" y="246" width="288" height="44" rx="8" fill="#dc2626" stroke="#0f172a" stroke-width="4" />
        <rect x="823" y="251" width="278" height="34" rx="4" fill="none" stroke="#fde047" stroke-width="1.8" opacity="0.8" />
        <text x="962" y="274" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="20" font-weight="900">
          TRƯỜNG T<tspan id="sign-letter-h">H</tspan>CS TROLL
        </text>
      </g>

      <!-- Chi tiết vỉa hè: Biển báo giao thông & Thùng rác -->
      <g id="street-props">
        <!-- Biển báo đi chậm -->
        <g id="warning-sign">
          <ellipse cx="1180" cy="544" rx="14" ry="4" fill="#0f172a" opacity="0.22" />
          <line x1="1180" y1="425" x2="1180" y2="542" stroke="#0f172a" stroke-width="9" stroke-linecap="round" />
          <line x1="1180" y1="425" x2="1180" y2="542" stroke="#64748b" stroke-width="4.5" stroke-linecap="round" />
          <polygon points="1180,372 1145,432 1215,432" fill="#0f172a" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <polygon points="1180,375 1148,430 1212,430" fill="#fde047" stroke="#dc2626" stroke-width="5" stroke-linejoin="round" />
          <text id="warning-bang" x="1180" y="422" text-anchor="middle" fill="#0f172a" font-size="22" font-weight="900">!</text>
        </g>

        <!-- Thùng rác xanh bên tường trái -->
        <g id="trash-can">
          <ellipse cx="97" cy="544" rx="26" ry="5" fill="#0f172a" opacity="0.22" />
          <rect x="75" y="490" width="44" height="52" rx="4" fill="#16a34a" stroke="#0f172a" stroke-width="3" />
          <rect x="78" y="494" width="10" height="44" rx="2" fill="#22c55e" opacity="0.55" />
          <line x1="87" y1="500" x2="87" y2="534" stroke="#14532d" stroke-width="2.5" stroke-linecap="round" />
          <line x1="97" y1="500" x2="97" y2="534" stroke="#14532d" stroke-width="2.5" stroke-linecap="round" />
          <line x1="107" y1="500" x2="107" y2="534" stroke="#14532d" stroke-width="2.5" stroke-linecap="round" />
          <rect x="71" y="482" width="52" height="12" rx="3" fill="#22c55e" stroke="#0f172a" stroke-width="3" />
          <rect x="89" y="476" width="16" height="6" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2.5" />
        </g>
      </g>

      <!-- 4. Vỉa hè gạch lát, Bó vỉa vàng-đen, Mép đường nhựa & Bụi cây phía trước -->
      <rect x="0" y="542" width="1280" height="124" fill="url(#front-sidewalk-grad)" stroke="#0f172a" stroke-width="3.5" />
      <!-- Bóng chân tường lên vỉa hè -->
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

      <!-- Vài cánh hoa phượng đỏ rơi trên vỉa hè -->
      <g opacity="0.85">
        <ellipse cx="148" cy="566" rx="5" ry="2.5" transform="rotate(-18 148 566)" fill="#ef4444" />
        <ellipse cx="182" cy="558" rx="4" ry="2" transform="rotate(24 182 558)" fill="#f97316" />
        <ellipse cx="226" cy="574" rx="4.5" ry="2.2" transform="rotate(-12 226 574)" fill="#dc2626" />
        <ellipse cx="1094" cy="564" rx="4.5" ry="2.2" transform="rotate(15 1094 564)" fill="#ef4444" />
        <ellipse cx="1136" cy="576" rx="4" ry="2" transform="rotate(-22 1136 576)" fill="#f97316" />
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

      <!-- Mặt đường nhựa & vạch sang đường mờ ở mép dưới -->
      <rect x="0" y="680" width="1280" height="40" fill="#475569" stroke="#0f172a" stroke-width="3" />
      <g fill="#f8fafc" opacity="0.72">
        <polygon points="845,688 905,688 898,708 835,708" />
        <polygon points="945,688 1005,688 1008,708 945,708" />
        <polygon points="1045,688 1105,688 1118,708 1055,708" />
        <polygon points="220,694 310,694 306,704 214,704" opacity="0.5" />
        <polygon points="620,694 710,694 712,704 622,704" opacity="0.5" />
      </g>

      <!-- Bồn bụi cây cảnh dọc chân tường (trên vỉa hè, giữ mặt đường nhựa sạch sẽ) -->
      <g id="foreground-bushes" stroke="#0f172a" stroke-width="3">
        <!-- Bồn bụi cây giữa (giữa bảng Nội Quy và Chốt Bảo Vệ) -->
        <ellipse cx="535" cy="548" rx="76" ry="6" fill="#0f172a" stroke="none" opacity="0.2" />
        <circle cx="486" cy="516" r="24" fill="#15803d" />
        <circle cx="516" cy="506" r="29" fill="#16a34a" />
        <circle cx="552" cy="508" r="28" fill="#16a34a" />
        <circle cx="582" cy="518" r="23" fill="#15803d" />
        <circle cx="514" cy="500" r="18" fill="#22c55e" stroke="none" />
        <circle cx="550" cy="502" r="17" fill="#4ade80" stroke="none" opacity="0.5" />
        <circle cx="500" cy="502" r="4" fill="#fde047" stroke="#0f172a" stroke-width="1.5" />
        <circle cx="538" cy="496" r="4" fill="#f43f5e" stroke="#0f172a" stroke-width="1.5" />
        <circle cx="568" cy="508" r="3.8" fill="#fb923c" stroke="#0f172a" stroke-width="1.5" />
        <!-- Viền bồn cây gạch -->
        <rect x="466" y="528" width="138" height="18" rx="4" fill="#d97706" stroke="#0f172a" stroke-width="3" />
        <rect x="462" y="523" width="146" height="8" rx="3" fill="#f59e0b" stroke="#0f172a" stroke-width="2.5" />
        <line x1="500" y1="531" x2="500" y2="546" stroke="#92400e" stroke-width="2" />
        <line x1="535" y1="531" x2="535" y2="546" stroke="#92400e" stroke-width="2" />
        <line x1="570" y1="531" x2="570" y2="546" stroke="#92400e" stroke-width="2" />
      </g>

      <!-- Bồn bụi cây trang trí góc phải (tách riêng để bounding box của #foreground-bushes ôm gọn bồn chính) -->
      <g stroke="#0f172a" stroke-width="3">
        <!-- Bồn bụi cây góc phải (sát tường phải cạnh biển báo) -->
        <ellipse cx="1238" cy="548" rx="46" ry="5" fill="#0f172a" stroke="none" opacity="0.2" />
        <circle cx="1214" cy="518" r="22" fill="#15803d" />
        <circle cx="1242" cy="508" r="27" fill="#16a34a" />
        <circle cx="1268" cy="516" r="22" fill="#15803d" />
        <circle cx="1240" cy="502" r="16" fill="#22c55e" stroke="none" />
        <circle cx="1228" cy="506" r="4" fill="#f43f5e" stroke="#0f172a" stroke-width="1.5" />
        <circle cx="1256" cy="500" r="4" fill="#fde047" stroke="#0f172a" stroke-width="1.5" />
        <!-- Viền bồn cây gạch phải -->
        <rect x="1198" y="528" width="84" height="18" rx="4" fill="#d97706" stroke="#0f172a" stroke-width="3" />
        <rect x="1194" y="523" width="90" height="8" rx="3" fill="#f59e0b" stroke="#0f172a" stroke-width="2.5" />
        <line x1="1238" y1="531" x2="1238" y2="546" stroke="#92400e" stroke-width="2" />
      </g>
    </svg>
  `,

  initialState: {
    gateOpen: false,
    icedTeaVisible: false
  },

  states: {
    gateOpen(el, isOpen) {
      const leftDoor = el.querySelector('#gate-left');
      const rightDoor = el.querySelector('#gate-right');
      const lock = el.querySelector('#gate-lock');

      if (isOpen) {
        if (leftDoor) leftDoor.style.transform = 'scaleX(0.18)';
        if (rightDoor) rightDoor.style.transform = 'scaleX(0.18)';
        if (lock) lock.style.display = 'none';
      } else {
        if (leftDoor) leftDoor.style.transform = '';
        if (rightDoor) rightDoor.style.transform = '';
        if (lock) lock.style.display = 'block';
      }
    },

    icedTeaVisible(el, visible) {
      const tea = el.querySelector('#iced-tea');
      if (tea) {
        tea.style.display = visible ? 'block' : 'none';
      }
    },

    nightMode(el, isNight) {
      const skyBg = el.querySelector('#sky-bg');
      if (skyBg) skyBg.setAttribute('fill', isNight ? '#1e293b' : 'url(#sky-grad)');
    },

    gloomyMode(el, isGloomy) {
      const skyBg = el.querySelector('#sky-bg');
      const sun = el.querySelector('#sky-sun');
      if (skyBg) skyBg.setAttribute('fill', isGloomy ? '#475569' : 'url(#sky-grad)');
      if (sun) sun.style.opacity = isGloomy ? '0.22' : '1';
    }
  }
};

export const schoolBackScene = {
  template: `
    <svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
      <!-- 1. Bầu trời chiều dịu, Mặt trời, Mây & Chân trời hẻm sau -->
      <defs>
        <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="50%" stop-color="#bae6fd" />
          <stop offset="85%" stop-color="#e0f2fe" />
          <stop offset="100%" stop-color="#fef3c7" />
        </linearGradient>
        <radialGradient id="back-sun-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fef08a" stop-opacity="0.85" />
          <stop offset="60%" stop-color="#fde047" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="back-tank-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="45%" stop-color="#cbd5e1" />
          <stop offset="100%" stop-color="#94a3b8" />
        </linearGradient>
        <linearGradient id="back-wall-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="100%" stop-color="#fcd34d" />
        </linearGradient>
        <linearGradient id="back-alley-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#64748b" />
        </linearGradient>
      </defs>

      <rect id="sky-bg" width="1280" height="550" fill="url(#sky-grad)" />

      <!-- Mặt trời chiều -->
      <g id="sky-sun">
        <circle cx="1140" cy="175" r="82" fill="url(#back-sun-halo)" />
        <g stroke="#facc15" stroke-width="4.5" stroke-linecap="round">
          <line x1="1140" y1="122" x2="1140" y2="106" />
          <line x1="1140" y1="228" x2="1140" y2="244" />
          <line x1="1087" y1="175" x2="1071" y2="175" />
          <line x1="1193" y1="175" x2="1209" y2="175" />
          <line x1="1102" y1="137" x2="1091" y2="126" />
          <line x1="1178" y1="213" x2="1189" y2="224" />
          <line x1="1178" y1="137" x2="1189" y2="126" />
          <line x1="1102" y1="213" x2="1091" y2="224" />
        </g>
        <circle cx="1140" cy="175" r="38" fill="#fde047" stroke="#0f172a" stroke-width="3.5" />
        <circle cx="1140" cy="175" r="28" fill="#fef08a" opacity="0.7" />
        <path d="M1120 160 A22 22 0 0 1 1148 150" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.8" />
      </g>

      <!-- Mây tầng có bóng xanh nhạt -->
      <g>
        <g id="sky-cloud-1">
          <path d="M140 210 Q155 184 185 190 Q208 170 235 190 Q262 192 258 214 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M144 209 Q198 205 254 212 L143 211 Z" fill="#bae6fd" opacity="0.85" />
        </g>
        <g>
          <path d="M920 198 Q934 176 958 182 Q978 166 998 182 Q1018 184 1014 202 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M924 197 Q968 193 1011 200 L923 199 Z" fill="#bae6fd" opacity="0.85" />
        </g>
      </g>

      <!-- Nhà phố xa & cột điện dây điện hẻm Việt Nam -->
      <g opacity="0.52">
        <path d="M0 395 L0 326 L56 306 L112 328 L112 395 Z" fill="#94a3b8" />
        <path d="M1030 395 L1030 338 L1085 316 L1145 338 L1200 320 L1280 342 L1280 395 Z" fill="#94a3b8" />
        <!-- Cột điện & dây điện -->
        <rect x="64" y="218" width="9" height="175" fill="#475569" />
        <rect x="46" y="232" width="45" height="5" fill="#475569" />
        <rect x="50" y="248" width="37" height="4" fill="#475569" />
        <rect x="1212" y="226" width="9" height="168" fill="#475569" />
        <rect x="1194" y="240" width="45" height="5" fill="#475569" />
        <path d="M0 246 Q35 256 68 235 Q640 302 1216 242 Q1250 250 1280 245" fill="none" stroke="#334155" stroke-width="1.8" />
        <path d="M0 260 Q35 270 68 250 Q640 318 1216 256 Q1250 264 1280 258" fill="none" stroke="#334155" stroke-width="1.4" />
      </g>

      <!-- Mặt sau tòa nhà trường học -->
      <g id="back-school-building">
        <rect x="240" y="190" width="760" height="240" fill="#fef3c7" stroke="#0f172a" stroke-width="4" />
        <!-- Bóng mái hiên & vết ố mưa nhẹ -->
        <rect x="242" y="192" width="756" height="14" fill="#d97706" opacity="0.26" />
        <path d="M460 206 L460 264 M710 206 L710 250" stroke="#d97706" stroke-width="4" opacity="0.14" stroke-linecap="round" />

        <!-- Mái ngói đỏ có vân ngói -->
        <polygon points="220,192 620,126 1020,192" fill="#b91c1c" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
        <g stroke="#7f1d1d" stroke-width="2" opacity="0.55">
          <line x1="330" y1="174" x2="910" y2="174" />
          <line x1="430" y1="158" x2="810" y2="158" />
          <line x1="530" y1="142" x2="710" y2="142" />
          <line x1="620" y1="128" x2="620" y2="190" />
        </g>

        <!-- Bồn nước INOX có gân, chân đế & ống dẫn -->
        <g>
          <line x1="340" y1="172" x2="340" y2="190" stroke="#0f172a" stroke-width="4" />
          <line x1="378" y1="172" x2="378" y2="190" stroke="#0f172a" stroke-width="4" />
          <line x1="340" y1="181" x2="378" y2="181" stroke="#0f172a" stroke-width="2.5" />
          <!-- Ống nước dẫn xuống -->
          <path d="M388 158 L402 158 L402 190" fill="none" stroke="#64748b" stroke-width="4" stroke-linejoin="round" />
          <rect x="330" y="128" width="58" height="44" rx="10" fill="url(#back-tank-grad)" stroke="#0f172a" stroke-width="3" />
          <line x1="332" y1="141" x2="386" y2="141" stroke="#64748b" stroke-width="2" />
          <line x1="332" y1="159" x2="386" y2="159" stroke="#64748b" stroke-width="2" />
          <rect x="348" y="123" width="22" height="5" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
          <text x="359" y="154" text-anchor="middle" fill="#1e293b" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">INOX</text>
        </g>

        <!-- Cục nóng điều hòa gắn tường sau -->
        <g>
          <rect x="466" y="232" width="44" height="30" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="481" cy="247" r="10" fill="#475569" stroke="#0f172a" stroke-width="2" />
          <line x1="473" y1="247" x2="489" y2="247" stroke="#94a3b8" stroke-width="1.5" />
          <line x1="481" y1="239" x2="481" y2="255" stroke="#94a3b8" stroke-width="1.5" />
          <line x1="497" y1="239" x2="505" y2="239" stroke="#64748b" stroke-width="2" />
          <line x1="497" y1="245" x2="505" y2="245" stroke="#64748b" stroke-width="2" />
          <line x1="497" y1="251" x2="505" y2="251" stroke="#64748b" stroke-width="2" />

          <rect x="702" y="232" width="44" height="30" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="717" cy="247" r="10" fill="#475569" stroke="#0f172a" stroke-width="2" />
          <line x1="709" y1="247" x2="725" y2="247" stroke="#94a3b8" stroke-width="1.5" />
          <line x1="717" y1="239" x2="717" y2="255" stroke="#94a3b8" stroke-width="1.5" />
        </g>

        <!-- Cửa sổ mặt sau có khung, bóng & bậu cửa -->
        <g>
          <g>
            <rect x="300" y="226" width="44" height="36" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
            <path d="M304 238 L318 229" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
            <line x1="322" y1="226" x2="322" y2="262" stroke="#0f172a" stroke-width="2" />
            <rect x="296" y="262" width="52" height="5" rx="1" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
          </g>
          <g>
            <rect x="380" y="226" width="44" height="36" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
            <path d="M384 238 L398 229" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
            <line x1="402" y1="226" x2="402" y2="262" stroke="#0f172a" stroke-width="2" />
            <rect x="376" y="262" width="52" height="5" rx="1" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
          </g>
          <g>
            <rect x="780" y="226" width="44" height="36" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
            <path d="M784 238 L798 229" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
            <line x1="802" y1="226" x2="802" y2="262" stroke="#0f172a" stroke-width="2" />
            <rect x="776" y="262" width="52" height="5" rx="1" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
          </g>
          <g>
            <rect x="860" y="226" width="44" height="36" rx="3" fill="#7dd3fc" stroke="#0f172a" stroke-width="3" />
            <path d="M864 238 L878 229" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
            <line x1="882" y1="226" x2="882" y2="262" stroke="#0f172a" stroke-width="2" />
            <rect x="856" y="262" width="52" height="5" rx="1" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
          </g>
        </g>

        <!-- Ống thoát nước có đai kẹp -->
        <g>
          <polygon points="604,192 630,192 624,204 610,204" fill="#64748b" stroke="#0f172a" stroke-width="2.5" />
          <rect x="610" y="192" width="14" height="210" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
          <line x1="614" y1="194" x2="614" y2="398" stroke="#e2e8f0" stroke-width="2" opacity="0.65" />
          <rect x="607" y="236" width="20" height="5" rx="1" fill="#475569" stroke="#0f172a" stroke-width="1.5" />
          <rect x="607" y="302" width="20" height="5" rx="1" fill="#475569" stroke="#0f172a" stroke-width="1.5" />
          <rect x="607" y="366" width="20" height="5" rx="1" fill="#475569" stroke="#0f172a" stroke-width="1.5" />
        </g>
      </g>

      <!-- Cây xanh sau tường -->
      <g id="back-trees">
        <path d="M148 394 L152 356 M204 394 L204 362" stroke="#78350f" stroke-width="10" stroke-linecap="round" />
        <circle cx="150" cy="348" r="56" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
        <circle cx="144" cy="340" r="44" fill="#16a34a" />
        <path d="M114 322 A38 38 0 0 1 178 314" fill="none" stroke="#4ade80" stroke-width="7" stroke-linecap="round" opacity="0.55" />

        <circle cx="205" cy="360" r="42" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
        <circle cx="200" cy="354" r="32" fill="#22c55e" />

        <path d="M1130 394 L1130 356" stroke="#78350f" stroke-width="10" stroke-linecap="round" />
        <circle cx="1130" cy="352" r="52" fill="#15803d" stroke="#0f172a" stroke-width="3.5" />
        <circle cx="1125" cy="344" r="40" fill="#22c55e" />
        <path d="M1098 326 A34 34 0 0 1 1156 320" fill="none" stroke="#4ade80" stroke-width="6.5" stroke-linecap="round" opacity="0.55" />
      </g>

      <!-- Bức tường sau cũ kỹ có vết nứt, gạch lộ, dây leo & rêu -->
      <rect id="left-wall" role="button" aria-label="Bức tường trái" x="-6" y="392" width="760" height="150" fill="url(#back-wall-grad)" stroke="#0f172a" stroke-width="4" />
      <rect x="-4" y="396" width="756" height="10" fill="#b45309" opacity="0.28" pointer-events="none" />
      <rect x="-6" y="380" width="760" height="16" fill="#d97706" stroke="#0f172a" stroke-width="3.5" />

      <rect x="1030" y="392" width="256" height="150" fill="url(#back-wall-grad)" stroke="#0f172a" stroke-width="4" />
      <rect x="1032" y="396" width="252" height="10" fill="#b45309" opacity="0.28" pointer-events="none" />
      <rect x="1030" y="380" width="256" height="16" fill="#d97706" stroke="#0f172a" stroke-width="3.5" />

      <!-- Mảng gạch bong tróc, vết nứt, rêu & dây leo rủ xuống -->
      <g pointer-events="none">
        <!-- Gạch lộ cũ -->
        <g fill="#d97706" stroke="#92400e" stroke-width="1.5" opacity="0.45">
          <rect x="52" y="424" width="24" height="11" />
          <rect x="80" y="424" width="24" height="11" />
          <rect x="66" y="438" width="24" height="11" />
          <rect x="580" y="468" width="24" height="11" />
          <rect x="608" y="468" width="24" height="11" />
          <rect x="594" y="482" width="24" height="11" />
          <rect x="1140" y="446" width="24" height="11" />
          <rect x="1154" y="460" width="24" height="11" />
        </g>
        <!-- Vết nứt tường -->
        <path d="M510 396 L500 422 L516 440 L506 468 L514 484" fill="none" stroke="#92400e" stroke-width="2.8" stroke-linecap="round" opacity="0.7" />
        <path d="M500 422 L486 430" fill="none" stroke="#92400e" stroke-width="2" stroke-linecap="round" opacity="0.6" />
        <path d="M1088 396 L1096 420 L1086 444" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round" opacity="0.6" />
        <!-- Rêu xanh chân tường -->
        <path d="M180 540 Q190 505 225 515 Q248 498 265 540 Z" fill="#15803d" opacity="0.7" />
        <path d="M620 540 Q638 522 664 530 Q686 516 706 540 Z" fill="#16a34a" opacity="0.55" />
        <path d="M1120 540 Q1142 518 1170 528 Q1190 515 1212 540 Z" fill="#15803d" opacity="0.6" />
        <!-- Dây leo rủ qua gờ tường -->
        <g stroke="#0f172a" stroke-width="1.8">
          <path d="M242 380 Q250 406 244 432" fill="none" stroke="#15803d" stroke-width="3" />
          <ellipse cx="238" cy="396" rx="7" ry="4" transform="rotate(-25 238 396)" fill="#22c55e" />
          <ellipse cx="252" cy="408" rx="7" ry="4" transform="rotate(20 252 408)" fill="#16a34a" />
          <ellipse cx="240" cy="422" rx="6.5" ry="3.8" transform="rotate(-20 240 422)" fill="#22c55e" />
          <ellipse cx="248" cy="434" rx="5.5" ry="3.2" transform="rotate(15 248 434)" fill="#16a34a" />

          <path d="M1108 380 Q1116 402 1106 426" fill="none" stroke="#15803d" stroke-width="3" />
          <ellipse cx="1102" cy="394" rx="7" ry="4" transform="rotate(-20 1102 394)" fill="#22c55e" />
          <ellipse cx="1116" cy="408" rx="6.5" ry="3.8" transform="rotate(22 1116 408)" fill="#16a34a" />
          <ellipse cx="1104" cy="422" rx="6" ry="3.5" transform="rotate(-18 1104 422)" fill="#22c55e" />
        </g>
      </g>

      <!-- Biển CẤM TRÈO TƯỜNG có băng dính & ốc gỉ -->
      <g>
        <rect x="334" y="428" width="150" height="58" rx="4" fill="#0f172a" opacity="0.2" />
        <rect x="330" y="424" width="150" height="58" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />
        <rect x="336" y="430" width="138" height="17" rx="2" fill="#f97316" />
        <text x="405" y="442" text-anchor="middle" fill="#fff" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">CẤM TRÈO TƯỜNG</text>
        <text x="405" y="466" text-anchor="middle" fill="#475569" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="800">(CÓ CHÓ DỮ... CHẮC VẬY)</text>
        <!-- Băng dính dán góc & đinh gỉ -->
        <rect x="322" y="422" width="22" height="8" transform="rotate(-28 333 426)" fill="#fde047" stroke="#0f172a" stroke-width="1.5" opacity="0.85" />
        <rect x="464" y="472" width="22" height="8" transform="rotate(-28 475 476)" fill="#fde047" stroke="#0f172a" stroke-width="1.5" opacity="0.85" />
        <circle cx="473" cy="431" r="2.2" fill="#92400e" stroke="#0f172a" stroke-width="1" />
        <circle cx="337" cy="475" r="2.2" fill="#92400e" stroke="#0f172a" stroke-width="1" />
      </g>

      <!-- CỔNG SAU SẮT CÔNG NGHIỆP -->
      <g id="gate-doors">
        <g id="gate-left">
          <rect x="782" y="352" width="108" height="188" fill="#94a3b8" stroke="#0f172a" stroke-width="4" />
          <rect x="784" y="484" width="104" height="54" fill="#64748b" stroke="#0f172a" stroke-width="2.5" />
          <g stroke="#334155" stroke-width="5">
            <line x1="802" y1="356" x2="802" y2="484" />
            <line x1="826" y1="356" x2="826" y2="484" />
            <line x1="850" y1="356" x2="850" y2="484" />
            <line x1="874" y1="356" x2="874" y2="484" />
          </g>
          <rect x="784" y="392" width="104" height="7" fill="#475569" stroke="#0f172a" stroke-width="2" />
          <!-- Đinh tán -->
          <g fill="#cbd5e1" stroke="#0f172a" stroke-width="1">
            <circle cx="792" cy="492" r="2.2" />
            <circle cx="880" cy="492" r="2.2" />
            <circle cx="792" cy="530" r="2.2" />
            <circle cx="880" cy="530" r="2.2" />
          </g>
        </g>

        <g id="gate-right">
          <rect x="890" y="352" width="108" height="188" fill="#94a3b8" stroke="#0f172a" stroke-width="4" />
          <rect x="892" y="484" width="104" height="54" fill="#64748b" stroke="#0f172a" stroke-width="2.5" />
          <g stroke="#334155" stroke-width="5">
            <line x1="906" y1="356" x2="906" y2="484" />
            <line x1="930" y1="356" x2="930" y2="484" />
            <line x1="954" y1="356" x2="954" y2="484" />
            <line x1="978" y1="356" x2="978" y2="484" />
          </g>
          <rect x="892" y="392" width="104" height="7" fill="#475569" stroke="#0f172a" stroke-width="2" />
          <g fill="#cbd5e1" stroke="#0f172a" stroke-width="1">
            <circle cx="900" cy="492" r="2.2" />
            <circle cx="988" cy="492" r="2.2" />
            <circle cx="900" cy="530" r="2.2" />
            <circle cx="988" cy="530" r="2.2" />
          </g>
        </g>

        <g id="gate-lock">
          <path d="M876 440 C876 418, 904 418, 904 440" fill="none" stroke="#0f172a" stroke-width="10" stroke-linecap="round" />
          <path d="M876 440 C876 418, 904 418, 904 440" fill="none" stroke="#94a3b8" stroke-width="5.5" stroke-linecap="round" />
          <rect x="870" y="440" width="40" height="34" rx="6" fill="#facc15" stroke="#0f172a" stroke-width="3.5" />
          <rect x="874" y="443" width="8" height="26" rx="2" fill="#fef08a" opacity="0.7" />
          <circle cx="890" cy="454" r="5" fill="#0f172a" />
          <line x1="890" y1="454" x2="890" y2="466" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
        </g>
      </g>

      <!-- Hai trụ cổng bê tông có mũ trụ -->
      <g>
        <rect x="752" y="310" width="30" height="232" fill="#eab308" stroke="#0f172a" stroke-width="4" />
        <rect x="756" y="320" width="8" height="216" fill="#fef08a" opacity="0.35" />
        <rect x="747" y="302" width="40" height="12" rx="2" fill="#ca8a04" stroke="#0f172a" stroke-width="3" />

        <rect x="998" y="310" width="30" height="232" fill="#eab308" stroke="#0f172a" stroke-width="4" />
        <rect x="1002" y="320" width="8" height="216" fill="#fef08a" opacity="0.35" />
        <rect x="993" y="302" width="40" height="12" rx="2" fill="#ca8a04" stroke="#0f172a" stroke-width="3" />
      </g>

      <!-- Biển CỔNG SAU -->
      <g>
        <rect x="766" y="274" width="248" height="40" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="4" />
        <rect x="772" y="279" width="236" height="30" rx="4" fill="none" stroke="#facc15" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.65" />
        <text x="890" y="300" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="900">
          CỔNG SAU (LỐI PHỤ)
        </text>
      </g>

      <!-- Camera giám sát cổng sau (gắn bên trái biển, chĩa xuống quan sát sân sau) -->
      <g id="back-camera">
        <path d="M766 291 L754 291 L750 286" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M765 296 Q756 303 752 293" fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round" />
        <g transform="rotate(-22 740 286)">
          <rect x="723" y="278" width="33" height="16" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2.8" />
          <path d="M719 278 L758 278 L755 273 L722 273 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
          <rect x="717" y="281" width="6" height="10" rx="1.5" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
          <circle cx="720" cy="285" r="1.5" fill="#38bdf8" />
          <circle cx="730" cy="283" r="2.2" fill="#ef4444" stroke="#0f172a" stroke-width="0.9" />
        </g>
      </g>

      <!-- Khu vực tập kết rác -->
      <g id="back-trash-area">
        <g id="trash-can">
          <ellipse cx="97" cy="544" rx="26" ry="5" fill="#0f172a" opacity="0.24" />
          <rect x="75" y="490" width="44" height="52" rx="4" fill="#16a34a" stroke="#0f172a" stroke-width="3" />
          <rect x="78" y="494" width="10" height="44" rx="2" fill="#22c55e" opacity="0.55" />
          <line x1="87" y1="500" x2="87" y2="534" stroke="#14532d" stroke-width="2.5" stroke-linecap="round" />
          <line x1="97" y1="500" x2="97" y2="534" stroke="#14532d" stroke-width="2.5" stroke-linecap="round" />
          <line x1="107" y1="500" x2="107" y2="534" stroke="#14532d" stroke-width="2.5" stroke-linecap="round" />
          <rect x="71" y="482" width="52" height="12" rx="3" fill="#22c55e" stroke="#0f172a" stroke-width="3" />
          <rect x="89" y="476" width="16" height="6" rx="2" fill="#15803d" stroke="#0f172a" stroke-width="2.5" />
        </g>
        <!-- Thùng rác xám -->
        <g>
          <ellipse cx="152" cy="544" rx="26" ry="5" fill="#0f172a" opacity="0.24" />
          <rect x="130" y="492" width="44" height="50" rx="4" fill="#475569" stroke="#0f172a" stroke-width="3" />
          <rect x="133" y="496" width="10" height="42" rx="2" fill="#64748b" opacity="0.6" />
          <line x1="143" y1="502" x2="143" y2="534" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
          <line x1="152" y1="502" x2="152" y2="534" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
          <line x1="161" y1="502" x2="161" y2="534" stroke="#334155" stroke-width="2.5" stroke-linecap="round" />
          <rect x="126" y="484" width="52" height="12" rx="3" fill="#64748b" stroke="#0f172a" stroke-width="3" />
          <rect x="144" y="478" width="16" height="6" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
        </g>
        <!-- Túi rác buộc túm -->
        <g>
          <ellipse cx="205" cy="544" rx="22" ry="4.5" fill="#0f172a" opacity="0.25" />
          <path d="M185 542 Q182 514 202 510 L196 502 L205 505 L213 501 L208 510 Q228 514 225 542 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M194 520 Q198 516 202 528" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round" />
          <line x1="199" y1="510" x2="211" y2="510" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" />
        </g>
      </g>

      <!-- Mặt hẻm bê tông nứt nhẹ, rãnh nước & nắp cống -->
      <rect x="0" y="542" width="1280" height="178" fill="url(#back-alley-grad)" stroke="#0f172a" stroke-width="3.5" />
      <!-- Gờ chân tường & bóng -->
      <rect x="0" y="542" width="1280" height="12" fill="#64748b" stroke="#0f172a" stroke-width="2" />
      <!-- Mạch bê tông & vết nứt -->
      <g stroke="#475569" stroke-width="2.2" opacity="0.75">
        <line x1="0" y1="600" x2="1280" y2="600" />
        <line x1="0" y1="660" x2="1280" y2="660" />
        <line x1="260" y1="554" x2="210" y2="720" />
        <line x1="680" y1="554" x2="690" y2="720" />
        <line x1="1040" y1="554" x2="1095" y2="720" />
      </g>
      <g fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round" opacity="0.6">
        <path d="M310 578 L334 588 L326 600" />
        <path d="M880 618 L908 626 L922 622" />
      </g>

      <!-- Vũng nước mưa phản chiếu bầu trời -->
      <g opacity="0.72">
        <ellipse cx="385" cy="632" rx="68" ry="13" fill="#7dd3fc" stroke="#475569" stroke-width="2" />
        <ellipse cx="378" cy="630" rx="44" ry="6" fill="#e0f2fe" opacity="0.7" />
        <line x1="348" y1="628" x2="394" y2="628" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.8" />
      </g>

      <!-- Nắp cống gang có gân nổi -->
      <g id="back-manhole">
        <ellipse cx="590" cy="632" rx="50" ry="16" fill="#334155" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="590" cy="630" rx="44" ry="13" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
        <ellipse cx="590" cy="630" rx="34" ry="9" fill="none" stroke="#1e293b" stroke-width="2" />
        <line x1="556" y1="627" x2="624" y2="627" stroke="#1e293b" stroke-width="2.2" />
        <line x1="560" y1="633" x2="620" y2="633" stroke="#1e293b" stroke-width="2.2" />
        <line x1="576" y1="620" x2="576" y2="640" stroke="#1e293b" stroke-width="2" />
        <line x1="590" y1="619" x2="590" y2="641" stroke="#1e293b" stroke-width="2" />
        <line x1="604" y1="620" x2="604" y2="640" stroke="#1e293b" stroke-width="2" />
        <path d="M558 623 A40 11 0 0 1 612 621" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" opacity="0.65" />
      </g>

      <!-- Bụi cây mép dưới -->
      <g id="foreground-bushes" stroke="#0f172a" stroke-width="3.5">
        <circle cx="40" cy="714" r="48" fill="#15803d" />
        <circle cx="105" cy="720" r="38" fill="#16a34a" />
        <circle cx="34" cy="706" r="28" fill="#22c55e" stroke="none" />
        <circle cx="102" cy="714" r="22" fill="#4ade80" stroke="none" opacity="0.45" />

        <circle cx="1165" cy="716" r="46" fill="#15803d" />
        <circle cx="1235" cy="710" r="50" fill="#16a34a" />
        <circle cx="1162" cy="708" r="26" fill="#22c55e" stroke="none" />
        <circle cx="1230" cy="702" r="30" fill="#22c55e" stroke="none" />
      </g>
    </svg>
  `,

  initialState: {
    gateOpen: false
  },

  states: {
    gateOpen(el, isOpen) {
      const leftDoor = el.querySelector('#gate-left');
      const rightDoor = el.querySelector('#gate-right');
      const lock = el.querySelector('#gate-lock');
      if (isOpen) {
        if (leftDoor) leftDoor.style.transform = 'scaleX(0.18)';
        if (rightDoor) rightDoor.style.transform = 'scaleX(0.18)';
        if (lock) lock.style.display = 'none';
      } else {
        if (leftDoor) leftDoor.style.transform = '';
        if (rightDoor) rightDoor.style.transform = '';
        if (lock) lock.style.display = 'block';
      }
    },
    nightMode(el, isNight) {
      const skyBg = el.querySelector('#sky-bg');
      if (skyBg) skyBg.setAttribute('fill', isNight ? '#1e293b' : 'url(#sky-grad)');
    },
    gloomyMode(el, isGloomy) {
      const skyBg = el.querySelector('#sky-bg');
      const sun = el.querySelector('#sky-sun');
      if (skyBg) skyBg.setAttribute('fill', isGloomy ? '#475569' : 'url(#sky-grad)');
      if (sun) sun.style.opacity = isGloomy ? '0.22' : '1';
    }
  }
};
