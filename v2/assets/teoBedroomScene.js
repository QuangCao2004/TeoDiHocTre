/**
 * Tèo's bedroom backdrop scene blueprint for TrollKit v2 (Level 0: Tiền Truyện).
 * Polished Vietnamese cartoon/comic-book illustration style.
 */
export const teoBedroomScene = {
  template: `
    <svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="room-wall-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef9c3" />
          <stop offset="65%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#fde68a" />
        </linearGradient>
        <linearGradient id="room-floor-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#d97706" />
          <stop offset="45%" stop-color="#b45309" />
          <stop offset="100%" stop-color="#92400e" />
        </linearGradient>
        <linearGradient id="room-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0ea5e9" />
          <stop offset="60%" stop-color="#7dd3fc" />
          <stop offset="100%" stop-color="#fef08a" />
        </linearGradient>
        <!-- Tia nắng trắng nổi bật trên nền tường vàng -->
        <linearGradient id="room-sunbeam-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.42" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </linearGradient>
        <!-- Tia nắng cũ để so sánh A/B -->
        <linearGradient id="room-blanket-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#60a5fa" />
          <stop offset="100%" stop-color="#2563eb" />
        </linearGradient>
        <linearGradient id="room-door-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fbbf24" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
        <linearGradient id="room-outside-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" />
          <stop offset="100%" stop-color="#fef9c3" />
        </linearGradient>
      </defs>

      <!-- 1. Tường phòng phẳng 2D & Sọc giấy dán tường nhẹ -->
      <rect id="room-wall" x="0" y="0" width="1280" height="538" fill="url(#room-wall-grad)" />
      <g fill="#f59e0b" opacity="0.16" pointer-events="none">
        <rect x="64" y="0" width="32" height="520" />
        <rect x="192" y="0" width="32" height="520" />
        <rect x="320" y="0" width="32" height="520" />
        <rect x="448" y="0" width="32" height="520" />
        <rect x="576" y="0" width="32" height="520" />
        <rect x="704" y="0" width="32" height="520" />
        <rect x="832" y="0" width="32" height="520" />
        <rect x="960" y="0" width="32" height="520" />
        <rect x="1088" y="0" width="32" height="520" />
        <rect x="1216" y="0" width="32" height="520" />
      </g>

      <!-- Góc tường cũ (chỉ hiện khi tắt Polish để so sánh) -->
      <!-- Len chân tường & Sàn gỗ -->
      <rect x="0" y="520" width="1280" height="20" fill="#92400e" stroke="#0f172a" stroke-width="3" />
      <rect id="room-floor" x="0" y="538" width="1280" height="182" fill="url(#room-floor-grad)" />
      <g stroke="#78350f" stroke-width="2.2" opacity="0.45">
        <line x1="0" y1="580" x2="1280" y2="580" />
        <line x1="0" y1="628" x2="1280" y2="628" />
        <line x1="0" y1="680" x2="1280" y2="680" />
        <line x1="210" y1="538" x2="180" y2="580" />
        <line x1="560" y1="538" x2="548" y2="580" />
        <line x1="920" y1="538" x2="940" y2="580" />
        <line x1="390" y1="580" x2="365" y2="628" />
        <line x1="780" y1="580" x2="795" y2="628" />
        <line x1="1120" y1="580" x2="1150" y2="628" />
      </g>

      <!-- Thảm tròn giữa phòng -->
      <g id="room-rug">
        <ellipse cx="660" cy="586" rx="185" ry="26" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="660" cy="586" rx="150" ry="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="10 6" />
      </g>

      <!-- 2. Cửa sổ buổi sáng -->
      <g id="room-window" class="interactive-prop">
        <rect x="218" y="176" width="182" height="148" rx="6" fill="url(#room-sky-grad)" stroke="#0f172a" stroke-width="3.8" />
        <circle cx="352" cy="216" r="20" fill="#fde047" stroke="#0f172a" stroke-width="2.4" />
        <path d="M232 252 Q246 234 266 239 Q282 227 298 240 Q314 242 310 256 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="309" y1="176" x2="309" y2="324" stroke="#78350f" stroke-width="7" />
        <line x1="309" y1="176" x2="309" y2="324" stroke="#fef3c7" stroke-width="2.5" />
        <line x1="218" y1="250" x2="400" y2="250" stroke="#78350f" stroke-width="7" />
        <line x1="218" y1="250" x2="400" y2="250" stroke="#fef3c7" stroke-width="2.5" />
        <rect x="210" y="320" width="198" height="14" rx="4" fill="#b45309" stroke="#0f172a" stroke-width="3" />
        <path d="M206 170 L250 170 Q242 248 232 326 L202 326 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <path d="M368 170 L412 170 L416 326 L386 326 Q376 248 368 170 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <rect x="198" y="163" width="222" height="9" rx="4.5" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
      </g>

      <!-- Tia nắng cửa sổ (trắng sáng nổi bật) -->
      <polygon points="222,324 396,324 535,548 275,548" fill="url(#room-sunbeam-grad)" pointer-events="none" />
      <!-- 3. Lịch xé tường (Thứ 2, 05/09) + Bóng đổ nhẹ -->
      <g id="room-calendar" class="interactive-prop">
        <rect x="454" y="192" width="84" height="98" rx="7" fill="rgba(15,23,42,0.14)" />
        <rect x="448" y="186" width="84" height="98" rx="7" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" />
        <path d="M448 193 Q448 186 455 186 L525 186 Q532 186 532 193 L532 214 L448 214 Z" fill="#dc2626" stroke="#0f172a" stroke-width="3.2" />
        <circle cx="490" cy="180" r="4.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" />
        <text x="490" y="205" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">THÁNG 9</text>
        <text x="490" y="248" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="34" font-weight="900">05</text>
        <text x="490" y="272" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="800">THỨ HAI</text>
      </g>

      <!-- 4. Poster MOBA 5v5 + Bóng đổ nhẹ -->
      <g id="room-poster" class="interactive-prop">
        <rect x="578" y="182" width="136" height="142" rx="8" fill="rgba(15,23,42,0.14)" />
        <rect x="572" y="176" width="136" height="142" rx="8" fill="#1e1b4b" stroke="#0f172a" stroke-width="3.5" />
        <rect x="579" y="183" width="122" height="128" rx="4" fill="#312e81" />
        <rect x="625" y="169" width="30" height="11" rx="2" fill="#fde047" stroke="#0f172a" stroke-width="2" />
        <polygon points="640,198 666,210 659,246 640,258 621,246 614,210" fill="#f59e0b" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="619" y1="248" x2="661" y2="203" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round" />
        <line x1="661" y1="248" x2="619" y2="203" stroke="#e2e8f0" stroke-width="4.5" stroke-linecap="round" />
        <text x="640" y="282" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="13" font-weight="900">MOBA 5v5</text>
        <text x="640" y="299" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="800">ĐÊM NAY PHẢI LÊN RANK!</text>
      </g>

      <!-- 5. Giường ngủ + Contact Shadow -->
      <g id="room-bed" class="interactive-prop">
        <ellipse cx="174" cy="560" rx="142" ry="10" fill="rgba(15,23,42,0.22)" />
        <rect x="40" y="382" width="20" height="176" rx="5" fill="#78350f" stroke="#0f172a" stroke-width="3.2" />
        <rect x="56" y="408" width="234" height="58" rx="7" fill="#92400e" stroke="#0f172a" stroke-width="3.2" />
        <rect x="56" y="448" width="242" height="46" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="3.2" />
        <ellipse cx="102" cy="444" rx="36" ry="14" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <path d="M80 443 Q102 449 124 441" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round" />
        <path d="M132 444 Q198 430 286 446 Q302 451 300 490 L126 492 Q121 462 132 444 Z" fill="url(#room-blanket-grad)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M150 461 Q202 453 260 468" fill="none" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" />
        <rect x="40" y="488" width="268" height="36" rx="5" fill="#b45309" stroke="#0f172a" stroke-width="3.2" />
        <rect x="46" y="524" width="16" height="36" rx="4" fill="#78350f" stroke="#0f172a" stroke-width="2.8" />
        <rect x="284" y="524" width="16" height="36" rx="4" fill="#78350f" stroke="#0f172a" stroke-width="2.8" />
      </g>

      <!-- 6. Tủ đầu giường + Contact Shadow & Đồng hồ báo thức -->
      <g id="room-nightstand">
        <ellipse cx="350" cy="555" rx="40" ry="7" fill="rgba(15,23,42,0.22)" />
        <rect x="316" y="472" width="68" height="82" rx="5" fill="#b45309" stroke="#0f172a" stroke-width="3" />
        <rect x="311" y="466" width="78" height="11" rx="3" fill="#d97706" stroke="#0f172a" stroke-width="2.8" />
        <rect x="325" y="485" width="50" height="24" rx="3" fill="#fde68a" stroke="#0f172a" stroke-width="2.2" />
        <circle cx="350" cy="497" r="3.5" fill="#78350f" stroke="#0f172a" stroke-width="1.8" />
        <rect x="325" y="517" width="50" height="26" rx="3" fill="#fde68a" stroke="#0f172a" stroke-width="2.2" />
        <circle cx="350" cy="530" r="3.5" fill="#78350f" stroke="#0f172a" stroke-width="1.8" />
      </g>

      <g id="room-alarm-clock" class="interactive-prop ringing">
        <g id="room-alarm-rings" stroke="#ef4444" stroke-width="3" stroke-linecap="round" fill="none">
          <path d="M323 428 Q317 437 322 445" />
          <path d="M316 424 Q308 437 314 450" />
          <path d="M377 428 Q383 437 378 445" />
          <path d="M384 424 Q392 437 386 450" />
        </g>
        <line x1="338" y1="461" x2="334" y2="466" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <line x1="362" y1="461" x2="366" y2="466" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M330 431 A8 8 0 0 1 343 424 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.4" />
        <path d="M370 431 A8 8 0 0 0 357 424 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.4" />
        <circle cx="350" cy="445" r="19" fill="#ef4444" stroke="#0f172a" stroke-width="3" />
        <circle cx="350" cy="445" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
        <line x1="350" y1="445" x2="350" y2="454" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <line x1="350" y1="445" x2="342" y2="436" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="350" cy="445" r="2.4" fill="#0f172a" />
      </g>

      <!-- 7. Bàn Gaming MOBA + Contact Shadows dưới 2 chân bàn -->
      <g id="room-pc" class="interactive-prop">
        <ellipse cx="583" cy="555" rx="16" ry="5" fill="rgba(15,23,42,0.22)" />
        <ellipse cx="773" cy="555" rx="16" ry="5" fill="rgba(15,23,42,0.22)" />
        <rect x="576" y="460" width="14" height="94" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
        <rect x="766" y="460" width="14" height="94" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
        <rect x="560" y="446" width="236" height="16" rx="4" fill="#78350f" stroke="#0f172a" stroke-width="3.2" />
        <rect x="642" y="425" width="52" height="21" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <rect x="628" y="440" width="80" height="7" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" />
        <rect x="596" y="346" width="146" height="82" rx="7" fill="#0f172a" stroke="#0f172a" stroke-width="3.2" />
        <rect x="603" y="353" width="132" height="66" rx="4" fill="#450a0a" />
        <text x="669" y="384" text-anchor="middle" fill="#ef4444" font-family="'Segoe UI', sans-serif" font-size="20" font-weight="900">DEFEAT!</text>
        <text x="669" y="404" text-anchor="middle" fill="#fca5a5" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="800">Chuỗi thua x8 • 03:12 AM</text>
        <polygon points="610,446 706,446 714,455 602,455" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <line x1="608" y1="450" x2="708" y2="450" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="6 3" />
        <ellipse cx="744" cy="450" rx="12" ry="6" fill="#334155" stroke="#0f172a" stroke-width="2" />
        <rect x="762" y="425" width="16" height="21" rx="3" fill="#22c55e" stroke="#0f172a" stroke-width="2" />
        <line x1="762" y1="431" x2="778" y2="431" stroke="#facc15" stroke-width="2.5" />
      </g>

      <!-- 7b. Ghế Gaming / Học bài đẩy gọn dưới bàn (MỚI) -->
      <g id="room-chair" class="interactive-prop">
        <!-- Bóng đổ dưới chân ghế -->
        <ellipse cx="668" cy="558" rx="44" ry="7" fill="rgba(15,23,42,0.22)" />
        <!-- 3 bánh xe -->
        <circle cx="634" cy="554" r="5" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <circle cx="668" cy="556" r="5" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <circle cx="702" cy="554" r="5" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <!-- Chân xoay 3 nhánh -->
        <path d="M668 542 L634 551 M668 542 L668 553 M668 542 L702 551" stroke="#475569" stroke-width="6" stroke-linecap="round" />
        <path d="M668 542 L634 551 M668 542 L668 553 M668 542 L702 551" stroke="#0f172a" stroke-width="2" stroke-linecap="round" />
        <!-- Trụ nâng hạ -->
        <rect x="663" y="518" width="10" height="26" rx="2" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <!-- Đệm ngồi -->
        <rect x="634" y="510" width="68" height="12" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
        <!-- Tựa lưng ghế gaming (top y=456 không che bàn phím/màn hình) -->
        <rect x="638" y="456" width="60" height="58" rx="12" fill="#1e3a8a" stroke="#0f172a" stroke-width="3" />
        <!-- Sọc racing màu cyan -->
        <rect x="662" y="459" width="12" height="52" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <!-- Gối tựa đầu nhỏ -->
        <rect x="653" y="465" width="30" height="11" rx="4" fill="#0f172a" />
      </g>

      <!-- 8. Cặp sách -->
      <g id="room-backpack" class="interactive-prop">
        <ellipse cx="868" cy="555" rx="30" ry="8" fill="rgba(15,23,42,0.24)" />
        <path d="M858 492 Q868 476 878 492" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" />
        <path d="M858 492 Q868 476 878 492" fill="none" stroke="#fb923c" stroke-width="2" stroke-linecap="round" />
        <rect x="844" y="492" width="48" height="60" rx="11" fill="#ea580c" stroke="#0f172a" stroke-width="3.2" />
        <path d="M847 505 Q868 521 889 505" fill="#f97316" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        <rect x="852" y="522" width="32" height="23" rx="6" fill="#fb923c" stroke="#0f172a" stroke-width="2.5" />
        <line x1="857" y1="529" x2="879" y2="529" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="868" cy="530" r="3" fill="#fde047" stroke="#0f172a" stroke-width="1.6" />
        <rect x="857" y="501" width="22" height="10" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="1.6" />
        <text x="868" y="509" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="7" font-weight="900">TÈO</text>
      </g>

      <!-- 9. Cửa phòng + Bản lề phải xoay mượt -->
      <g id="room-door" class="interactive-prop">
        <rect x="996" y="226" width="152" height="316" rx="5" fill="#78350f" stroke="#0f172a" stroke-width="3.8" />
        <rect id="room-door-outside" x="1009" y="239" width="126" height="301" fill="url(#room-outside-glow)" />
        <path d="M1009 540 L1064 460 L1135 460 L1135 540 Z" fill="#fef08a" opacity="0.7" />
        <g id="room-door-panel" style="transform-box: fill-box; transform-origin: right center; transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);">
          <rect x="1009" y="239" width="126" height="301" fill="url(#room-door-grad)" stroke="#0f172a" stroke-width="3.2" />
          <rect x="1025" y="258" width="94" height="104" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="2.5" />
          <rect x="1025" y="382" width="94" height="132" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="2.5" />
          <rect x="1042" y="276" width="60" height="52" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2" transform="rotate(-4 1072 302)" />
          <text x="1072" y="298" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900" transform="rotate(-4 1072 302)">ĐỪNG</text>
          <text x="1072" y="313" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900" transform="rotate(-4 1072 302)">QUÊN CẶP!</text>
          <circle cx="1025" cy="380" r="8" fill="#fde047" stroke="#0f172a" stroke-width="2.5" />
          <!-- 2 bản lề nhỏ bên mép phải -->
          <rect x="1131" y="280" width="6" height="22" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.8" />
          <rect x="1131" y="468" width="6" height="22" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.8" />
        </g>
      </g>
    </svg>
  `,

  initialState: {
    alarmRinging: true,
    doorOpen: false
  },

  states: {
    alarmRinging(el, ringing) {
      const clock = el.querySelector('#room-alarm-clock');
      const rings = el.querySelector('#room-alarm-rings');
      if (clock) clock.classList.toggle('ringing', Boolean(ringing));
      if (rings) rings.style.display = ringing ? 'block' : 'none';
    },
    doorOpen(el, isOpen) {
      const panel = el.querySelector('#room-door-panel');
      if (!panel) return;
      panel.style.transform = isOpen ? 'scaleX(0.16)' : '';
    }
  }
};
