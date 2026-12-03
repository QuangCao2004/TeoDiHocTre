export const id = "male_student";

export const template = {
  defaultText: { vi: 'Nay tui vô sớm nè, lêu lêu!', en: 'Got here early today, bleh!' },
  moods: {
    normal: { faceId: 'male_student-normal', text: { vi: 'Nay tui vô sớm nè, lêu lêu!', en: 'Got here early today, bleh!' } },
    shock: { faceId: 'male_student-shock', text: { vi: 'Ủa khoan! Sao nó vô được hay vậy trời?!', en: 'Wait what?! How did he get in?!' } },
    troll: { faceId: 'male_student-troll', text: { vi: 'Hehe, đứng ngoài phơi nắng vui hông Tèo? 🤡', en: 'Hehe, enjoying the sun outside the gate, Tèo? 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 140 195" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="70" cy="185" rx="34" ry="7.5" fill="rgba(0,0,0,0.22)" />

      <!-- Cặp sách sau lưng -->
      <rect x="26" y="88" width="28" height="44" rx="7" fill="#0d9488" stroke="#0f172a" stroke-width="3.2" />
      <rect x="30" y="95" width="18" height="13" rx="3.5" fill="#2dd4bf" stroke="#0f172a" stroke-width="2.2" />

      <!-- Chân & Giày thể thao -->
      <path d="M58 142 L54 176" stroke="#1e3a8a" stroke-width="12" stroke-linecap="round" />
      <path d="M82 142 L86 176" stroke="#1e3a8a" stroke-width="12" stroke-linecap="round" />
      <ellipse cx="52" cy="179" rx="12.5" ry="5.8" fill="#f8fafc" stroke="#0f172a" stroke-width="2.8" />
      <path d="M44 179 Q52 176 60 179" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" />
      <ellipse cx="88" cy="179" rx="12.5" ry="5.8" fill="#f8fafc" stroke="#0f172a" stroke-width="2.8" />
      <path d="M80 179 Q88 176 96 179" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round" />

      <!-- Quần tây xanh & Áo sơ mi trắng -->
      <path d="M48 124 L92 124 L90 150 L75 150 L70 137 L65 150 L50 150 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <path d="M46 86 Q70 80 94 86 L92 127 L48 127 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />

      <!-- Quai cặp & Phù hiệu trường -->
      <path d="M52 86 L50 116" stroke="#0f766e" stroke-width="4" stroke-linecap="round" />
      <rect x="76" y="102" width="11" height="12" rx="2.5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
      <line x1="79" y1="106" x2="84" y2="106" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round" />
      <line x1="79" y1="110" x2="84" y2="110" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round" />

      <!-- Khăn quàng đỏ & Cổ áo -->
      <polygon points="60,84 70,96 80,84" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M66 90 L74 90 L77 114 L70 120 L63 114 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />

      <!-- Tay trái -->
      <path d="M47 92 Q32 108 38 124" fill="none" stroke="#fed7aa" stroke-width="9.5" stroke-linecap="round" />
      <path d="M47 92 Q32 108 38 124" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      <path d="M46 88 L37 101 L47 105 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />

      <!-- Tay phải cầm vở -->
      <path d="M93 92 Q108 106 102 122" fill="none" stroke="#fed7aa" stroke-width="9.5" stroke-linecap="round" />
      <path d="M93 92 Q108 106 102 122" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      <path d="M94 88 L103 101 L93 105 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
      <rect x="97" y="110" width="21" height="27" rx="3" transform="rotate(10 107 123)" fill="#3b82f6" stroke="#0f172a" stroke-width="2.6" />
      <rect x="101" y="116" width="12" height="6" rx="1.5" transform="rotate(10 107 119)" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5" />
      <circle cx="101" cy="122" r="5" fill="#fed7aa" stroke="#0f172a" stroke-width="2.4" />

      <!-- Đầu, Tai & Tóc -->
      <circle cx="38" cy="56" r="6.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="102" cy="56" r="6.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <path d="M39 51 C38 21, 102 21, 101 51 C101 74, 88 86, 70 86 C52 86, 39 74, 39 51 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.5" />
      <path d="M38 44 C38 18, 60 12, 74 17 C83 9, 96 16, 94 26 C104 26, 106 38, 101 45 C88 32, 52 32, 38 44 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M56 23 Q66 19 74 23" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" />

      <!-- Các biểu cảm -->
      <g id="male_student-normal">
        <circle cx="58" cy="53" r="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="59.5" cy="53" r="3" fill="#0f172a" />
        <circle cx="60.8" cy="51.5" r="1.1" fill="#ffffff" />
        <circle cx="82" cy="53" r="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="83.5" cy="53" r="3" fill="#0f172a" />
        <circle cx="84.8" cy="51.5" r="1.1" fill="#ffffff" />
        <path d="M51 42 Q58 38 65 42" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M75 42 Q82 38 89 42" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M59 69 Q70 77 81 69" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="male_student-shock" style="display:none;">
        <circle cx="58" cy="53" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="58" cy="53" r="2.2" fill="#0f172a" />
        <circle cx="82" cy="53" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="82" cy="53" r="2.2" fill="#0f172a" />
        <path d="M95 39 Q99 46 95 50 Q91 46 95 39 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="70" cy="72" rx="8.5" ry="9.5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="70" cy="77" rx="4.5" ry="3" fill="#f87171" />
      </g>

      <g id="male_student-troll" style="display:none;">
        <path d="M49 52 Q58 46 67 52 Q58 56 49 52 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="59" cy="51.5" r="2.4" fill="#0f172a" />
        <path d="M73 52 Q82 46 91 52 Q82 56 73 52 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="83" cy="51.5" r="2.4" fill="#0f172a" />
        <path d="M52 65 Q70 82 88 64 Q79 77 52 65 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
        <line x1="63" y1="68" x2="63" y2="74" stroke="#0f172a" stroke-width="1.8" />
        <line x1="70" y1="69" x2="70" y2="76" stroke="#0f172a" stroke-width="1.8" />
        <line x1="77" y1="68" x2="77" y2="74" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
