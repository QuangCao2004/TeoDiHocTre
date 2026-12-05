/**
 * Security Guard (Bác Bảo Vệ) actor blueprint for TrollKit v2.
 */
export const guardActor = {
  defaultPos: { left: '52.5%', bottom: 'max(20.45vw, 36.35vh)' },
  defaultSize: {
    width: 'clamp(78px, 8vw, 112px)',
    height: 'clamp(72px, 7.5vw, 104px)'
  },
  defaultZ: 5,
  defaultMood: 'blank',
  autoHideInitialSpeech: true,

  moods: {
    blank: { faceId: 'guard-blank', text: { vi: '... (Vô tri)', en: '... (Head empty)' } },
    sleep: { faceId: 'guard-sleep', text: { vi: 'Zzz... Khò...', en: 'Zzz... Snore...' } },
    stare: { faceId: 'guard-stare', text: { vi: 'Nhìn gì? Trễ rồi.', en: 'What are you looking at? You\'re late.' } }
  },

  states: {
    outsideMode(el, isOutside) {
      el.classList.toggle('guard-outside', Boolean(isOutside));
      const svg = el.querySelector('#guard-svg');
      const legs = el.querySelector('#guard-outside-legs');
      const arms = el.querySelector('#guard-outside-arms');
      const radio = el.querySelector('#guard-radio');
      if (svg) svg.setAttribute('viewBox', isOutside ? '0 0 120 190' : '0 0 120 110');
      if (legs) legs.style.display = isOutside ? 'block' : 'none';
      if (arms) arms.style.display = isOutside ? 'block' : 'none';
      if (radio) radio.style.display = isOutside ? 'block' : 'none';
      if (isOutside) {
        el.style.left = '44%';
        el.style.bottom = '13%';
        el.style.width = 'clamp(69px, 12.6cqw, 178px)';
        el.style.height = 'clamp(100px, 18.2cqw, 256px)';
        el.style.zIndex = '10';
      } else {
        el.style.left = '52.5%';
        el.style.bottom = 'max(20.45cqw, 36.35cqh)';
        el.style.width = 'clamp(43px, 8cqw, 112px)';
        el.style.height = 'clamp(40px, 7.5cqw, 104px)';
        el.style.zIndex = '5';
      }
    },
    hasRadio(el, hasRadio) {
      const radio = el.querySelector('#guard-radio');
      if (radio) radio.style.display = hasRadio ? 'block' : 'none';
    },
    hasBread(el, hasBread) {
      const bread = el.querySelector('#guard-bread');
      if (bread) bread.style.display = hasBread ? 'block' : 'none';
    },
    faceVisible(el, visible, actor) {
      if (visible) {
        actor.setMood(actor.mood || 'blank');
      } else {
        ['guard-blank', 'guard-sleep', 'guard-stare'].forEach(id => {
          const face = el.querySelector(`#${id}`);
          if (face) face.style.display = 'none';
        });
      }
    }
  },

  svg: `
    <svg id="guard-svg" viewBox="0 0 120 110" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Phần thân dưới & tay áo đầy đủ (chỉ hiện khi Bác Bảo Vệ đứng ngoài chốt) -->
      <g id="guard-outside-legs" style="display:none;">
        <ellipse cx="60" cy="182" rx="35" ry="7" fill="rgba(0,0,0,0.24)" />

        <!-- Quần tây xanh đen có đường ly -->
        <rect x="36" y="138" width="20" height="39" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
        <rect x="64" y="138" width="20" height="39" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
        <line x1="46" y1="144" x2="46" y2="171" stroke="#334155" stroke-width="2" stroke-linecap="round" />
        <line x1="74" y1="144" x2="74" y2="171" stroke="#334155" stroke-width="2" stroke-linecap="round" />

        <!-- Giày da đen bóng -->
        <ellipse cx="44" cy="178" rx="14" ry="6" fill="#0f172a" />
        <ellipse cx="76" cy="178" rx="14" ry="6" fill="#0f172a" />
        <path d="M36 176 Q41 174 46 175" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />
        <path d="M70 176 Q75 174 80 175" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />

        <!-- Thân áo nối liền mạch + hàng cúc + thắt lưng khóa vàng -->
        <rect x="24" y="104" width="72" height="36" rx="4" fill="#60a5fa" stroke="#0f172a" stroke-width="3.2" />
        <line x1="60" y1="106" x2="60" y2="132" stroke="#1d4ed8" stroke-width="1.8" opacity="0.65" />
        <circle cx="60" cy="116" r="1.7" fill="#0f172a" />
        <circle cx="60" cy="126" r="1.7" fill="#0f172a" />
        <rect x="24" y="131" width="72" height="8.5" rx="2" fill="#0f172a" />
        <rect x="52.5" y="129.5" width="15" height="11" rx="2.5" fill="#facc15" stroke="#0f172a" stroke-width="2.1" />
        <rect x="57" y="133" width="6" height="4" rx="1" fill="#0f172a" />
      </g>

      <!-- Áo bảo vệ xanh dương nhạt (hở đáy để nối mượt khi đứng ngoài & kín khung khi ngồi chốt) -->
      <path d="M23 111 C25 80, 95 80, 97 111 Z" fill="#60a5fa" stroke="none" />
      <path d="M23 111 C25 80, 95 80, 97 111" fill="none" stroke="#0f172a" stroke-width="3.3" stroke-linecap="round" />
      <!-- Cổ áo sơ mi & Cà vạt xanh đậm -->
      <polygon points="48,81 60,96 72,81" fill="#eff6ff" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round" />
      <path d="M57 86 L63 86 L64 106 L60 110 L56 106 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
      <!-- Cầu vai bảo vệ sọc vàng -->
      <rect x="27" y="83" width="15" height="6.5" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="2" />
      <line x1="31" y1="86.2" x2="38" y2="86.2" stroke="#facc15" stroke-width="2" stroke-linecap="round" />
      <rect x="78" y="83" width="15" height="6.5" rx="2" fill="#1e3a8a" stroke="#0f172a" stroke-width="2" />
      <line x1="82" y1="86.2" x2="89" y2="86.2" stroke="#facc15" stroke-width="2" stroke-linecap="round" />
      <!-- Hai túi ngực, phù hiệu khiên & bảng tên -->
      <rect x="33" y="96" width="16" height="12" rx="2" fill="#3b82f6" stroke="#0f172a" stroke-width="2" />
      <path d="M33 99.5 L41 103 L49 99.5" fill="none" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="41" cy="102.5" r="1.4" fill="#facc15" />
      <rect x="71" y="96" width="16" height="12" rx="2" fill="#3b82f6" stroke="#0f172a" stroke-width="2" />
      <path d="M71 99.5 L79 103 L87 99.5" fill="none" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="79" cy="102.5" r="1.4" fill="#facc15" />
      <rect x="72" y="90.5" width="14" height="4.5" rx="1.2" fill="#facc15" stroke="#0f172a" stroke-width="1.5" />

      <!-- Hai tay áo sơ mi bảo vệ (vẽ đè mượt lên vai khi đứng ngoài) -->
      <g id="guard-outside-arms" style="display:none;">
        <path d="M25 93 Q10 116 18 140" fill="none" stroke="#60a5fa" stroke-width="11.5" stroke-linecap="round" />
        <path d="M25 93 Q10 116 18 140" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M13 131 L22 129" stroke="#1e3a8a" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="19" cy="142" r="5.8" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

        <path d="M95 93 Q110 116 102 140" fill="none" stroke="#60a5fa" stroke-width="11.5" stroke-linecap="round" />
        <path d="M95 93 Q110 116 102 140" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M98 129 L107 131" stroke="#1e3a8a" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="101" cy="142" r="5.8" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />
      </g>

      <!-- Tai, Đầu bo cằm kiểu cartoon & Tóc mai muối tiêu -->
      <circle cx="33" cy="56" r="6" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="87" cy="56" r="6" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <path d="M34 52 C34 27, 86 27, 86 52 C86 73, 76 83, 60 83 C44 83, 34 73, 34 52 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.3" />
      <path d="M34 44 L39 44 L38 54 L34 52 Z" fill="#475569" stroke="#0f172a" stroke-width="1.8" />
      <path d="M86 44 L81 44 L82 54 L86 52 Z" fill="#475569" stroke="#0f172a" stroke-width="1.8" />

      <!-- Mũ kê-pi bảo vệ chi tiết -->
      <path d="M27 37 L93 37 L87 18 Q60 12 33 18 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M31 32 L89 32 L88 37.5 L32 37.5 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
      <path d="M29 37 Q60 41 91 37 L89 43.5 Q60 47.5 31 43.5 Z" fill="#0f172a" />
      <path d="M38 39 Q60 41.5 82 39" fill="none" stroke="#facc15" stroke-width="2" stroke-linecap="round" />
      <!-- Phù hiệu mũ bảo vệ -->
      <circle cx="60" cy="25.5" r="6" fill="#facc15" stroke="#0f172a" stroke-width="2" />
      <polygon points="60,21.5 61.2,24.2 64,24.5 61.8,26.3 62.5,29 60,27.5 57.5,29 58.2,26.3 56,24.5 58.8,24.2" fill="#1e3a8a" />

      <!-- Biểu cảm 1: Vô tri (mắt chấm đặc trưng + nét mũi & chân mày nhẹ) -->
      <g id="guard-blank">
        <line x1="44" y1="48" x2="53" y2="48" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
        <line x1="67" y1="48" x2="76" y2="48" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="49" cy="55.5" r="2.9" fill="#0f172a" />
        <circle cx="71" cy="55.5" r="2.9" fill="#0f172a" />
        <path d="M58.5 61 Q60 63 61.5 61" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
        <line x1="50" y1="69.5" x2="70" y2="69.5" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <!-- Biểu cảm 2: Ngủ gật -->
      <g id="guard-sleep" style="display:none;">
        <path d="M43 55.5 Q49 60 55 55.5" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
        <path d="M65 55.5 Q71 60 77 55.5" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
        <path d="M58.5 61 Q60 63 61.5 61" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
        <circle cx="60" cy="70.5" r="3.6" fill="#7f1d1d" stroke="#0f172a" stroke-width="1.8" />
        <circle cx="72" cy="73" r="6.8" fill="#bae6fd" stroke="#0f172a" stroke-width="2" opacity="0.9" />
        <path d="M69 70 A3.5 3.5 0 0 1 74 70" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" />
      </g>

      <!-- Biểu cảm 3: Nhìn trừng cảnh giác -->
      <g id="guard-stare" style="display:none;">
        <path d="M42 47 L54 49.5" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M78 47 L66 49.5" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="49" cy="56" r="6.2" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="49" cy="56" r="2.2" fill="#0f172a" />
        <circle cx="71" cy="56" r="6.2" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="71" cy="56" r="2.2" fill="#0f172a" />
        <path d="M58.5 62 Q60 64 61.5 62" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round" opacity="0.65" />
        <line x1="52" y1="70.5" x2="68" y2="70.5" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <!-- Bộ đàm đeo bên hông (hiện khi đứng ngoài ở Màn 6) -->
      <g id="guard-radio" style="display:none; cursor:pointer;">
        <line x1="95" y1="98" x2="95" y2="114" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <circle cx="95" cy="98" r="2" fill="#0f172a" />
        <rect x="83" y="112" width="18" height="28" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <rect x="86.5" y="116" width="11" height="7" rx="1.5" fill="#4ade80" stroke="#0f172a" stroke-width="1.5" />
        <line x1="87" y1="126.5" x2="97" y2="126.5" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" />
        <line x1="87" y1="130" x2="97" y2="130" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" />
        <circle cx="92" cy="135" r="2.4" fill="#facc15" stroke="#0f172a" stroke-width="1.2" />
      </g>

      <!-- Ổ bánh mì Việt Nam (hiện khi Bác Bảo Vệ ăn sáng ở Cổng Sau) -->
      <g id="guard-bread" style="display:none;">
        <ellipse cx="77" cy="75" rx="19" ry="8.5" transform="rotate(-18 77 75)" fill="#f59e0b" stroke="#0f172a" stroke-width="2.6" />
        <path d="M62 79 Q77 75 91 69" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round" />
        <line x1="68" y1="73" x2="73" y2="69" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" />
        <line x1="76" y1="71" x2="81" y2="67" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" />
        <line x1="84" y1="69" x2="89" y2="65" stroke="#fef08a" stroke-width="2.2" stroke-linecap="round" />
      </g>
    </svg>
  `
};
