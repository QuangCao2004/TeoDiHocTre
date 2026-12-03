export const id = "female_student";

export const template = {
  defaultText: { vi: 'Đi sớm mà vẫn đứng ngoài hả Tèo? 🤭', en: 'Early today and still stuck outside, Tèo? 🤭' },
  moods: {
    normal: { faceId: 'female_student-normal', text: { vi: 'Đi sớm mà vẫn đứng ngoài hả Tèo? 🤭', en: 'Early today and still stuck outside, Tèo? 🤭' } },
    shock: { faceId: 'female_student-shock', text: { vi: 'Trời ơi! Cậu làm cái trò gì trước cổng vậy?!', en: 'Oh my gosh! What stunt are you pulling at the gate?!' } },
    troll: { faceId: 'female_student-troll', text: { vi: 'Ghi tên vào sổ đầu bài cho nhớ nha Tèo 😌', en: 'Writing your name in the disciplinary log so you remember, Tèo 😌' } }
  },
  svg: `
    <svg viewBox="0 0 140 195" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="70" cy="185" rx="34" ry="7.5" fill="rgba(0,0,0,0.22)" />

      <!-- Ba lô hồng sau lưng -->
      <rect x="86" y="88" width="26" height="40" rx="8" fill="#f472b6" stroke="#0f172a" stroke-width="3" />
      <rect x="92" y="96" width="15" height="12" rx="4" fill="#fbcfe8" stroke="#0f172a" stroke-width="2" />

      <!-- Chân, Tất trắng & Giày búp bê -->
      <path d="M58 144 L56 176" stroke="#fed7aa" stroke-width="9.5" stroke-linecap="round" />
      <path d="M82 144 L84 176" stroke="#fed7aa" stroke-width="9.5" stroke-linecap="round" />
      <path d="M57 162 L56 176" stroke="#f8fafc" stroke-width="9.5" stroke-linecap="round" />
      <path d="M83 162 L84 176" stroke="#f8fafc" stroke-width="9.5" stroke-linecap="round" />
      <line x1="52" y1="162" x2="62" y2="162" stroke="#0f172a" stroke-width="2" />
      <line x1="78" y1="162" x2="88" y2="162" stroke="#0f172a" stroke-width="2" />
      <ellipse cx="55" cy="179" rx="11.5" ry="5.5" fill="#0f172a" />
      <ellipse cx="85" cy="179" rx="11.5" ry="5.5" fill="#0f172a" />
      <path d="M50 177 Q55 175 60 177" fill="none" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round" />
      <path d="M80 177 Q85 175 90 177" fill="none" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round" />

      <!-- Tóc dài phía sau -->
      <path d="M31 52 C31 15, 109 15, 109 52 L113 102 Q103 106 94 98 L94 60 L46 60 L46 98 Q37 106 27 102 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />

      <!-- Váy xếp ly xanh & Áo sơ mi trắng -->
      <polygon points="48,124 92,124 102,155 38,155" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <line x1="58" y1="126" x2="53" y2="154" stroke="#1e3a8a" stroke-width="2.2" />
      <line x1="70" y1="126" x2="70" y2="154" stroke="#1e3a8a" stroke-width="2.2" />
      <line x1="82" y1="126" x2="87" y2="154" stroke="#1e3a8a" stroke-width="2.2" />

      <path d="M48 86 Q70 80 92 86 L92 126 L48 126 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <!-- Phù hiệu học sinh -->
      <rect x="76" y="102" width="10" height="11" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.8" />
      <!-- Khăn quàng đỏ & Cổ áo -->
      <polygon points="60,84 70,96 80,84" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round" />
      <path d="M66 90 L74 90 L77 113 L70 119 L63 113 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.3" stroke-linejoin="round" />

      <!-- Tay phải -->
      <path d="M92 92 Q106 108 100 124" fill="none" stroke="#fed7aa" stroke-width="8.5" stroke-linecap="round" />
      <path d="M92 92 Q106 108 100 124" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
      <path d="M92 88 L101 100 L91 104 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />

      <!-- Tay trái ôm sách -->
      <path d="M48 92 Q34 108 42 124" fill="none" stroke="#fed7aa" stroke-width="8.5" stroke-linecap="round" />
      <path d="M48 92 Q34 108 42 124" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
      <path d="M48 88 L39 100 L49 104 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      <rect x="26" y="108" width="22" height="28" rx="3" transform="rotate(-10 37 122)" fill="#a855f7" stroke="#0f172a" stroke-width="2.6" />
      <rect x="31" y="114" width="12" height="6" rx="1.5" transform="rotate(-10 37 117)" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5" />
      <circle cx="42" cy="123" r="4.8" fill="#fed7aa" stroke="#0f172a" stroke-width="2.3" />

      <!-- Đầu, Tóc mái & Nơ hồng -->
      <circle cx="70" cy="54" r="30" fill="#fed7aa" stroke="#0f172a" stroke-width="3.4" />
      <ellipse cx="50" cy="64" rx="4.5" ry="2.5" fill="#fda4af" opacity="0.7" />
      <ellipse cx="90" cy="64" rx="4.5" ry="2.5" fill="#fda4af" opacity="0.7" />
      <path d="M40 43 C48 22, 92 22, 100 43 C88 34, 78 39, 70 33 C62 39, 52 34, 40 43 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M56 26 Q70 22 84 26" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />
      <!-- Nơ kẹp tóc -->
      <polygon points="88,24 98,17 98,31" fill="#ec4899" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
      <polygon points="108,24 98,17 98,31" fill="#ec4899" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
      <circle cx="98" cy="24" r="3.8" fill="#f9a8d4" stroke="#0f172a" stroke-width="2" />

      <!-- Các biểu cảm -->
      <g id="female_student-normal">
        <circle cx="59" cy="54" r="6.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="60" cy="54" r="3" fill="#0f172a" />
        <circle cx="61.2" cy="52.6" r="1.1" fill="#ffffff" />
        <path d="M52 49 L55 51" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="81" cy="54" r="6.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="82" cy="54" r="3" fill="#0f172a" />
        <circle cx="83.2" cy="52.6" r="1.1" fill="#ffffff" />
        <path d="M88 49 L85 51" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
        <path d="M61 69 Q70 76 79 69" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <g id="female_student-shock" style="display:none;">
        <circle cx="59" cy="54" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="59" cy="54" r="2.1" fill="#0f172a" />
        <circle cx="81" cy="54" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="81" cy="54" r="2.1" fill="#0f172a" />
        <path d="M93 41 Q97 48 93 52 Q89 48 93 41 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="70" cy="72" rx="7.5" ry="8.5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.6" />
        <ellipse cx="70" cy="76.5" rx="4" ry="2.6" fill="#f87171" />
      </g>

      <g id="female_student-troll" style="display:none;">
        <path d="M51 54 Q59 48 67 54 Q59 57 51 54 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" />
        <circle cx="60" cy="53.5" r="2.2" fill="#0f172a" />
        <path d="M73 54 Q81 48 89 54 Q81 57 73 54 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" />
        <circle cx="82" cy="53.5" r="2.2" fill="#0f172a" />
        <path d="M55 67 Q70 81 85 66 Q77 77 55 67 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        <line x1="65" y1="69" x2="65" y2="75" stroke="#0f172a" stroke-width="1.8" />
        <line x1="75" y1="69" x2="75" y2="75" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
