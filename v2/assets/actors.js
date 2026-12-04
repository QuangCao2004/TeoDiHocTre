/**
 * Character actor blueprints for TrollKit v2.
 * Ported from js/characters/teo.js, principal.js, and guard.js.
 */

export const teoActor = {
  defaultPos: { left: '16%', bottom: '13%' },
  defaultSize: {
    width: 'clamp(110px, 11vw, 160px)',
    height: 'clamp(145px, 14.5vw, 210px)'
  },
  defaultZ: 10,
  defaultMood: 'confused',

  moods: {
    confused: { faceId: 'teo-confused', text: { vi: 'Ủa cổng đóng rồi hả?!', en: 'Wait, the gate is shut already?!' } },
    panic: { faceId: 'teo-panic', text: { vi: 'Á! Thầy hiệu trưởng kìa!!', en: 'Yikes! The Principal!!' }, animClass: 'tk-panic' },
    troll: { faceId: 'teo-troll', text: { vi: 'Hehe, kế hoạch hoàn hảo 🤡', en: 'Hehe, flawless plan 🤡' } },
    cry: { faceId: 'teo-cry', text: { vi: 'Huhu bị lừa nữa rồi!!', en: 'Boohoo, trolled again!!' } },
    sleep: { faceId: 'teo-sleep', text: { vi: 'Zzz... Ngủ luôn khỏi học... Khò...', en: 'Zzz... Skipping class to sleep... Snore...' } }
  },

  states: {
    hideBackpack(el, hidden) {
      const bp = el.querySelector('#teo-backpack');
      if (bp) bp.style.display = hidden ? 'none' : 'block';
    }
  },

  svg: `
    <svg viewBox="0 0 160 210" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="82" cy="198" rx="36" ry="8" fill="rgba(0,0,0,0.22)" />

      <!-- Cặp sách -->
      <g id="teo-backpack">
        <rect x="30" y="96" width="32" height="48" rx="8" fill="#ea580c" stroke="#0f172a" stroke-width="3.5" />
        <rect x="34" y="102" width="22" height="14" rx="4" fill="#fb923c" stroke="#0f172a" stroke-width="2.5" />
      </g>

      <!-- Chân & Giày -->
      <path d="M68 152 L64 188" stroke="#1e3a8a" stroke-width="13" stroke-linecap="round" />
      <path d="M94 152 L100 188" stroke="#1e3a8a" stroke-width="13" stroke-linecap="round" />
      <ellipse cx="62" cy="192" rx="13" ry="6" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />
      <ellipse cx="102" cy="192" rx="13" ry="6" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />

      <!-- Quần xanh & Áo sơ mi trắng -->
      <path d="M56 135 L106 135 L104 162 L86 162 L81 148 L76 162 L58 162 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M54 94 Q81 88 108 94 L106 138 L56 138 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />

      <!-- Khăn quàng đỏ THCS -->
      <polygon points="71,92 81,105 91,92" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" />
      <path d="M77 98 L85 98 L88 124 L81 130 L74 124 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />

      <!-- Tay -->
      <path d="M55 100 Q36 116 44 134" fill="none" stroke="#fed7aa" stroke-width="10" stroke-linecap="round" />
      <path d="M55 100 Q36 116 44 134" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <path d="M107 100 Q126 114 118 134" fill="none" stroke="#fed7aa" stroke-width="10" stroke-linecap="round" />
      <path d="M107 100 Q126 114 118 134" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />

      <!-- Đầu & Tai & Tóc -->
      <path d="M44 54 C42 22, 118 20, 118 55 C118 82, 102 96, 81 96 C58 96, 45 80, 44 54 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.8" />
      <circle cx="43" cy="60" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <circle cx="119" cy="60" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <path d="M46 42 C46 18, 70 10, 84 18 C92 6, 108 12, 104 24 C118 20, 122 36, 116 44 C104 32, 62 30, 46 42 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />

      <!-- Các biểu cảm -->
      <g id="teo-confused">
        <circle cx="67" cy="56" r="10" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <circle cx="69" cy="56" r="3.5" fill="#0f172a" />
        <circle cx="96" cy="56" r="7" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <circle cx="97" cy="56" r="2.8" fill="#0f172a" />
        <path d="M56 42 Q67 36 76 43" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M89 45 Q97 45 104 43" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M68 78 Q80 74 92 80" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <g id="teo-panic" style="display:none;">
        <circle cx="66" cy="55" r="11" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <circle cx="66" cy="55" r="2.2" fill="#0f172a" />
        <circle cx="97" cy="55" r="11" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <circle cx="97" cy="55" r="2.2" fill="#0f172a" />
        <path d="M111 40 Q116 48 111 53 Q106 48 111 40 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <ellipse cx="81" cy="79" rx="11" ry="12" fill="#7f1d1d" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="81" cy="86" rx="6" ry="4" fill="#f87171" />
      </g>

      <g id="teo-troll" style="display:none;">
        <path d="M56 54 Q66 48 76 54 Q66 58 56 54 Z" fill="#fff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="68" cy="53" r="2.8" fill="#0f172a" />
        <path d="M88 54 Q98 48 108 54 Q98 58 88 54 Z" fill="#fff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="100" cy="53" r="2.8" fill="#0f172a" />
        <path d="M58 70 Q82 92 106 68 Q94 86 58 70 Z" fill="#fff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <line x1="70" y1="73" x2="70" y2="81" stroke="#0f172a" stroke-width="2" />
        <line x1="81" y1="75" x2="81" y2="84" stroke="#0f172a" stroke-width="2" />
        <line x1="92" y1="73" x2="92" y2="81" stroke="#0f172a" stroke-width="2" />
      </g>

      <g id="teo-cry" style="display:none;">
        <path d="M57 50 L73 56 L57 62" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M105 50 L89 56 L105 62" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M62 63 L57 90" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" />
        <path d="M100 63 L105 90" stroke="#38bdf8" stroke-width="6" stroke-linecap="round" />
        <path d="M68 82 Q81 68 94 82 Z" fill="#991b1b" stroke="#0f172a" stroke-width="3" />
      </g>

      <g id="teo-sleep" style="display:none;">
        <path d="M57 57 Q66 63 75 57" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M87 57 Q96 63 105 57" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <circle cx="81" cy="79" rx="5" ry="5" r="5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="93" cy="82" r="8" fill="#bae6fd" stroke="#0f172a" stroke-width="2.2" opacity="0.88" />
        <text x="108" y="34" fill="#38bdf8" stroke="#0f172a" stroke-width="1" font-family="'Segoe UI', sans-serif" font-size="14" font-weight="900">Z</text>
        <text x="118" y="22" fill="#38bdf8" stroke="#0f172a" stroke-width="1" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">z</text>
      </g>
    </svg>
  `
};

export const principalActor = {
  defaultPos: { left: '66%', bottom: '13%' },
  defaultSize: {
    width: 'clamp(130px, 13vw, 185px)',
    height: 'clamp(180px, 18vw, 255px)'
  },
  defaultZ: 11,
  defaultMood: 'strict',

  moods: {
    strict: { faceId: 'boss-strict', text: { vi: 'Trò Tèo! Mấy giờ rồi?!', en: 'Tèo! Do you know what time it is?!' }, headColor: '#fed7aa' },
    rage: { faceId: 'boss-rage', text: { vi: 'VÀO PHÒNG HỘI ĐỒNG NGAY!!', en: 'TO THE PRINCIPAL\'S OFFICE NOW!!' }, animClass: 'tk-rage', headColor: '#fca5a5' },
    troll: { faceId: 'boss-troll', text: { vi: 'Đóng cổng rồi, về ngủ đi em 🤡', en: 'Gate\'s closed, go back to bed kid 🤡' }, headColor: '#fed7aa' },
    dizzy: { faceId: 'boss-dizzy', text: { vi: 'Ơ... sao nó vào được hay vậy?!', en: 'Wait... how did he get in?!' }, headColor: '#fed7aa' }
  },

  onMoodChange(el, moodKey, cfg) {
    const head = el.querySelector('#boss-head');
    if (head && cfg.headColor) {
      head.setAttribute('fill', cfg.headColor);
    }
  },

  svg: `
    <svg viewBox="0 0 180 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="238" rx="46" ry="9" fill="rgba(0,0,0,0.28)" />

      <!-- Chân & Giày tây -->
      <rect x="64" y="182" width="18" height="48" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
      <rect x="98" y="182" width="18" height="48" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
      <ellipse cx="70" cy="232" rx="16" ry="7" fill="#0f172a" />
      <ellipse cx="110" cy="232" rx="16" ry="7" fill="#0f172a" />

      <!-- Áo vest Hiệu trưởng -->
      <path d="M44 106 Q90 96 136 106 L132 190 L48 190 Z" fill="#334155" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
      <polygon points="72,102 90,145 108,102" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" />
      <path d="M85 106 L95 106 L97 148 L90 158 L83 148 Z" fill="#b91c1c" stroke="#0f172a" stroke-width="2.5" />
      <rect x="102" y="124" width="24" height="10" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="2" />

      <!-- Tay chống nạnh & Tay cầm thước gỗ -->
      <path d="M46 112 Q22 135 48 154" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="round" />
      <path d="M46 112 Q22 135 48 154" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="48" cy="154" r="7" fill="#fed7aa" stroke="#0f172a" stroke-width="3" />

      <path d="M134 112 Q156 128 144 146" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="round" />
      <path d="M134 112 Q156 128 144 146" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
      <rect x="140" y="76" width="10" height="86" rx="2" transform="rotate(14 145 119)" fill="#d97706" stroke="#0f172a" stroke-width="3" />
      <circle cx="144" cy="146" r="7" fill="#fed7aa" stroke="#0f172a" stroke-width="3" />

      <!-- Đầu hói & Tóc hai bên -->
      <path id="boss-head" d="M52 54 C52 16, 128 16, 128 54 C128 88, 114 104, 90 104 C66 104, 52 88, 52 54 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="4" />
      <circle cx="50" cy="64" r="8" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <circle cx="130" cy="64" r="8" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <path d="M50 56 C44 40, 52 32, 60 38 C56 46, 56 54, 54 60 Z" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
      <path d="M130 56 C136 40, 128 32, 120 38 C124 46, 124 54, 126 60 Z" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
      <path d="M84 26 L88 30 L94 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />

      <!-- Ria mép -->
      <path d="M72 78 Q90 71 108 78 Q98 83 90 79 Q82 83 72 78 Z" fill="#334155" stroke="#0f172a" stroke-width="2.2" />

      <!-- Các biểu cảm -->
      <g id="boss-strict">
        <rect x="59" y="50" width="26" height="16" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
        <rect x="95" y="50" width="26" height="16" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
        <line x1="85" y1="57" x2="95" y2="57" stroke="#0f172a" stroke-width="3" />
        <line x1="64" y1="53" x2="72" y2="63" stroke="#ffffff" stroke-width="3" />
        <line x1="100" y1="53" x2="108" y2="63" stroke="#ffffff" stroke-width="3" />
        <path d="M58 43 L82 48" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
        <path d="M122 43 L98 48" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
        <path d="M76 89 L104 89" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <g id="boss-rage" style="display:none;">
        <rect x="59" y="50" width="26" height="16" rx="3" fill="#fef2f2" stroke="#0f172a" stroke-width="3" />
        <circle cx="72" cy="58" r="4.5" fill="#dc2626" />
        <rect x="95" y="50" width="26" height="16" rx="3" fill="#fef2f2" stroke="#0f172a" stroke-width="3" />
        <circle cx="108" cy="58" r="4.5" fill="#dc2626" />
        <line x1="85" y1="57" x2="95" y2="57" stroke="#0f172a" stroke-width="3" />
        <path d="M56 38 L84 49" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <path d="M124 38 L96 49" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="90" cy="91" rx="14" ry="8" fill="#7f1d1d" stroke="#0f172a" stroke-width="3" />
        <path d="M108 32 L113 37 L108 42 M116 32 L111 37 L116 42" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />
      </g>

      <g id="boss-troll" style="display:none;">
        <path d="M62 54 Q72 48 82 54" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M98 54 Q108 48 118 54" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <rect x="59" y="58" width="26" height="14" rx="3" fill="rgba(255,255,255,0.4)" stroke="#0f172a" stroke-width="2.5" />
        <rect x="95" y="58" width="26" height="14" rx="3" fill="rgba(255,255,255,0.4)" stroke="#0f172a" stroke-width="2.5" />
        <line x1="85" y1="64" x2="95" y2="64" stroke="#0f172a" stroke-width="2.5" />
        <path d="M70 84 Q90 100 110 84 Q98 95 70 84 Z" fill="#fff" stroke="#0f172a" stroke-width="2.8" />
      </g>

      <g id="boss-dizzy" style="display:none;">
        <circle cx="72" cy="58" r="10" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <path d="M72 58 m-5,0 a5,5 0 1,0 10,0 a3,3 0 1,0 -6,0" fill="none" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="108" cy="58" r="10" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <path d="M108 58 m-5,0 a5,5 0 1,0 10,0 a3,3 0 1,0 -6,0" fill="none" stroke="#0f172a" stroke-width="2.5" />
        <rect x="59" y="54" width="26" height="15" rx="3" transform="rotate(-12 72 60)" fill="rgba(255,255,255,0.3)" stroke="#0f172a" stroke-width="2.5" />
        <rect x="95" y="56" width="26" height="15" rx="3" transform="rotate(8 108 62)" fill="rgba(255,255,255,0.3)" stroke="#0f172a" stroke-width="2.5" />
        <path d="M75 91 Q85 84 92 91 Q100 96 106 88" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>
    </svg>
  `
};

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

export const authorFoxActor = {
  defaultPos: { left: '50%', bottom: '12%' },
  defaultSize: {
    width: 'clamp(150px, 16vw, 220px)',
    height: 'clamp(200px, 21vw, 290px)'
  },
  defaultZ: 60,
  defaultMood: 'smug',

  moods: {
    smug: { faceId: 'fox-smug', text: { vi: 'Á à! Bắt quả tang mở DevTools rồi nha bạn ơi 🦊🤡', en: 'Aha! Caught you opening DevTools red-handed 🦊🤡' } },
    caught: { faceId: 'fox-caught', text: { vi: 'Tưởng xoá đồ là qua được game của tui hả?! 🦊🚨', en: 'Think deleting elements gets you past my game?! 🦊🚨' } },
    rage: { faceId: 'fox-rage', text: { vi: 'ĐỪNG CÓ HÒNG HACK DEVTOOLS!! RESET MÀN NGAY!! 🦊🔥', en: 'DON\'T EVEN THINK ABOUT HACKING DEVTOOLS!! RESETTING LEVEL!! 🦊🔥' }, animClass: 'tk-rage' }
  },

  svg: `
    <svg viewBox="0 0 180 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng dưới chân -->
      <ellipse cx="92" cy="228" rx="44" ry="8" fill="rgba(0,0,0,0.26)" />

      <!-- Đuôi cáo trắng viền xanh dương bồng bềnh phía sau -->
      <g id="fox-tail">
        <path d="M64 166 C28 164, 14 140, 22 114 C30 124, 38 122, 46 116 C38 134, 48 144, 68 148 Z" fill="#0ea5e9" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
        <path d="M64 172 C24 176, 12 152, 22 122 C28 134, 38 134, 46 130 C44 144, 52 154, 70 156 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
        <path d="M22 122 C28 112, 38 112, 46 116 C36 122, 28 128, 22 122 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      </g>

      <!-- Quần jean đen / xám đậm -->
      <path d="M62 162 L120 162 L124 214 L98 214 L92 184 L84 214 L58 214 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.8" stroke-linejoin="round" />
      <line x1="72" y1="170" x2="70" y2="210" stroke="#334155" stroke-width="2.2" stroke-linecap="round" />
      <line x1="110" y1="170" x2="112" y2="210" stroke="#334155" stroke-width="2.2" stroke-linecap="round" />

      <!-- Giày sneaker đỏ đô đế trắng -->
      <g id="fox-shoes">
        <!-- Chân trái -->
        <path d="M56 212 L84 212 L86 222 C86 225, 82 227, 76 227 L54 227 C50 227, 48 224, 50 220 Z" fill="#7f1d1d" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M50 223 L86 223 L85 227 L52 227 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="62" y1="215" x2="72" y2="215" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
        <line x1="60" y1="219" x2="71" y2="219" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
        <!-- Chân phải -->
        <path d="M98 212 L126 212 L132 220 C134 224, 132 227, 128 227 L102 227 C98 227, 96 225, 96 222 Z" fill="#7f1d1d" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M96 223 L132 223 L130 227 L98 227 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="110" y1="215" x2="120" y2="215" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
        <line x1="111" y1="219" x2="122" y2="219" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
      </g>

      <!-- Áo thun trắng bên trong -->
      <path d="M72 106 L110 106 L112 164 L70 164 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.2" />

      <!-- Áo khoác denim xanh dương mở khuy -->
      <path d="M52 106 Q70 98 82 106 L80 166 L54 164 Z" fill="#3b6998" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <path d="M130 106 Q112 98 100 106 L102 166 L128 164 Z" fill="#3b6998" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <!-- Khuy áo & đường may -->
      <circle cx="107" cy="130" r="2.2" fill="#0f172a" />
      <circle cx="107" cy="144" r="2.2" fill="#0f172a" />
      <circle cx="107" cy="157" r="2.2" fill="#0f172a" />
      <!-- Quai balo đen hai bên vai -->
      <path d="M62 104 L60 134 L67 136 L70 104 Z" fill="#0f172a" />
      <path d="M118 104 L120 134 L113 136 L110 104 Z" fill="#0f172a" />

      <!-- Tay trái chống nạnh (áo denim + cổ tay xanh nhạt + tay cáo trắng) -->
      <path d="M54 110 Q32 128 46 150" fill="none" stroke="#3b6998" stroke-width="18" stroke-linecap="round" />
      <path d="M54 110 Q32 128 46 150" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
      <rect x="36" y="140" width="17" height="10" rx="3" transform="rotate(-24 44 145)" fill="#7dd3fc" stroke="#0f172a" stroke-width="2.6" />
      <circle cx="50" cy="152" r="7.5" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />

      <!-- Tay phải giơ lên chỉ trỏ bắt quả tang -->
      <path d="M128 112 Q152 124 148 100" fill="none" stroke="#3b6998" stroke-width="18" stroke-linecap="round" />
      <path d="M128 112 Q152 124 148 100" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
      <rect x="139" y="96" width="17" height="10" rx="3" transform="rotate(14 147 101)" fill="#7dd3fc" stroke="#0f172a" stroke-width="2.6" />
      <!-- Bàn tay cáo chỉ ngón tay -->
      <circle cx="149" cy="91" r="7.5" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />
      <path d="M150 85 L154 71" stroke="#f8fafc" stroke-width="6" stroke-linecap="round" />
      <path d="M150 85 L154 71" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />

      <!-- Khăn choàng caro xanh cyan - đen đặc trưng -->
      <g id="fox-scarf">
        <!-- Dải khăn thả xuống ngực + tua rua -->
        <path d="M74 112 L94 114 L90 156 L70 154 Z" fill="#06b6d4" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <!-- Họa tiết caro trên dải khăn -->
        <line x1="80" y1="113" x2="76" y2="154" stroke="#0f172a" stroke-width="2.4" />
        <line x1="87" y1="114" x2="83" y2="155" stroke="#0f172a" stroke-width="2.4" />
        <line x1="72" y1="126" x2="92" y2="128" stroke="#0f172a" stroke-width="2.4" />
        <line x1="71" y1="138" x2="91" y2="140" stroke="#0f172a" stroke-width="2.4" />
        <line x1="70" y1="149" x2="90" y2="151" stroke="#0f172a" stroke-width="2" />
        <!-- Tua rua khăn -->
        <line x1="72" y1="154" x2="71" y2="164" stroke="#0891b2" stroke-width="2.4" stroke-linecap="round" />
        <line x1="77" y1="155" x2="76" y2="165" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
        <line x1="82" y1="155" x2="81" y2="165" stroke="#0891b2" stroke-width="2.4" stroke-linecap="round" />
        <line x1="87" y1="156" x2="86" y2="165" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />

        <!-- Vòng khăn quấn cổ -->
        <path d="M60 98 Q92 108 122 96 Q126 112 114 122 Q90 128 66 118 Q56 110 60 98 Z" fill="#06b6d4" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round" />
        <path d="M64 106 Q92 115 119 104" fill="none" stroke="#0f172a" stroke-width="3" />
        <path d="M68 114 Q92 122 115 113" fill="none" stroke="#0891b2" stroke-width="2.6" />
        <line x1="78" y1="101" x2="72" y2="118" stroke="#0f172a" stroke-width="2.8" />
        <line x1="94" y1="103" x2="89" y2="123" stroke="#0f172a" stroke-width="2.8" />
        <line x1="110" y1="100" x2="105" y2="120" stroke="#0f172a" stroke-width="2.8" />
      </g>

      <!-- Tai cáo nhọn (viền xanh dương - trong trắng) -->
      <g id="fox-ears">
        <!-- Tai trái -->
        <path d="M58 46 L52 10 L82 32 Z" fill="#0284c7" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M60 42 L57 18 L76 34 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
        <!-- Sọc xanh cyan đặc trưng cạnh tai trái -->
        <path d="M54 38 Q44 50 50 64" fill="none" stroke="#0ea5e9" stroke-width="5.5" stroke-linecap="round" />
        <!-- Tai phải -->
        <path d="M104 32 L130 12 L124 48 Z" fill="#0284c7" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M108 34 L125 20 L121 44 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
      </g>

      <!-- Đầu cáo trắng + chỏm lông má -->
      <path d="M50 62 C48 28, 128 28, 128 62 C132 70, 138 78, 130 86 C122 98, 108 104, 90 104 C70 104, 56 96, 48 84 L42 78 L49 72 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.8" stroke-linejoin="round" />
      <!-- Lông má xù nhẹ -->
      <path d="M46 74 L38 79 L48 84" fill="#f8fafc" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />

      <!-- Mõm cáo + mũi đen -->
      <path d="M104 72 C122 72, 136 76, 135 83 C134 90, 120 93, 104 91" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <ellipse cx="132" cy="77" rx="5.5" ry="4" fill="#0f172a" />
      <ellipse cx="131" cy="75.8" rx="1.6" ry="1" fill="#94a3b8" />

      <!-- Tóc mái trắng xù vuốt ngang -->
      <path d="M46 58 C44 36, 62 24, 86 24 C106 24, 126 32, 129 54 C118 46, 110 42, 104 49 C96 40, 82 38, 72 48 C64 42, 54 46, 46 58 Z" fill="#f1f5f9" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <path d="M68 32 Q86 28 102 38" fill="none" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round" />

      <!-- Các biểu cảm khuôn mặt (mắt xanh băng + kính gọng đen) -->
      <g id="fox-smug">
        <!-- Mắt xanh cyan -->
        <ellipse cx="78" cy="65" rx="9" ry="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="80" cy="65" r="5" fill="#0ea5e9" />
        <circle cx="81" cy="65" r="2.6" fill="#0f172a" />
        <circle cx="78.5" cy="63" r="1.6" fill="#ffffff" />

        <ellipse cx="111" cy="65" rx="8.5" ry="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="113" cy="65" r="5" fill="#0ea5e9" />
        <circle cx="114" cy="65" r="2.6" fill="#0f172a" />
        <circle cx="111.5" cy="63" r="1.6" fill="#ffffff" />

        <!-- Lông mày nhướng kiểu biết tỏng -->
        <path d="M66 54 Q78 49 88 55" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" />
        <path d="M102 55 Q112 52 121 55" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" />

        <!-- Kính gọng đen chữ nhật -->
        <rect x="65" y="57" width="26" height="16" rx="4" fill="rgba(224,242,254,0.28)" stroke="#0f172a" stroke-width="3" />
        <rect x="99" y="57" width="25" height="16" rx="4" fill="rgba(224,242,254,0.28)" stroke="#0f172a" stroke-width="3" />
        <line x1="91" y1="64" x2="99" y2="64" stroke="#0f172a" stroke-width="3" />
        <line x1="56" y1="62" x2="65" y2="63" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />

        <!-- Nụ cười nhếch mép tự tin -->
        <path d="M98 86 Q114 91 126 84" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="fox-caught" style="display:none;">
        <!-- Mắt sắc lẹm bắt quả tang -->
        <path d="M69 65 Q78 58 87 65 Q78 72 69 65 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="80" cy="65" r="4.2" fill="#0ea5e9" />
        <circle cx="81" cy="65" r="2.2" fill="#0f172a" />
        <circle cx="79" cy="63.5" r="1.4" fill="#ffffff" />

        <path d="M102 65 Q111 58 120 65 Q111 72 102 65 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="113" cy="65" r="4.2" fill="#0ea5e9" />
        <circle cx="114" cy="65" r="2.2" fill="#0f172a" />
        <circle cx="112" cy="63.5" r="1.4" fill="#ffffff" />

        <path d="M67 52 L89 57" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M122 52 L100 57" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />

        <!-- Kính gọng đen lóe sáng -->
        <rect x="65" y="57" width="26" height="16" rx="4" fill="rgba(56,189,248,0.22)" stroke="#0f172a" stroke-width="3" />
        <rect x="99" y="57" width="25" height="16" rx="4" fill="rgba(56,189,248,0.22)" stroke="#0f172a" stroke-width="3" />
        <line x1="91" y1="64" x2="99" y2="64" stroke="#0f172a" stroke-width="3" />
        <line x1="70" y1="60" x2="77" y2="70" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
        <line x1="104" y1="60" x2="111" y2="70" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />

        <!-- Cười nhe răng troll -->
        <path d="M96 84 Q112 94 127 83 Q112 90 96 84 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
      </g>

      <g id="fox-rage" style="display:none;">
        <ellipse cx="78" cy="65" rx="9" ry="7.5" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="80" cy="65" r="4.5" fill="#0284c7" />
        <circle cx="80" cy="65" r="2" fill="#0f172a" />

        <ellipse cx="111" cy="65" rx="8.5" ry="7.5" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="113" cy="65" r="4.5" fill="#0284c7" />
        <circle cx="113" cy="65" r="2" fill="#0f172a" />

        <path d="M65 50 L89 58" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
        <path d="M123 50 L100 58" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />

        <rect x="65" y="57" width="26" height="16" rx="4" fill="rgba(14,165,233,0.22)" stroke="#0f172a" stroke-width="3" />
        <rect x="99" y="57" width="25" height="16" rx="4" fill="rgba(14,165,233,0.22)" stroke="#0f172a" stroke-width="3" />
        <line x1="91" y1="64" x2="99" y2="64" stroke="#0f172a" stroke-width="3" />

        <ellipse cx="112" cy="87" rx="11" ry="6" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
      </g>
    </svg>
  `
};
