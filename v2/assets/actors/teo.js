/**
 * Tèo (Main protagonist) actor blueprint for TrollKit v2.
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
