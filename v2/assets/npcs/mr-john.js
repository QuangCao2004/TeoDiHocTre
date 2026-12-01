export const id = "mr_john";

export const template = {
  defaultText: 'Cheerio! How do I show respect in Vietnam?',
  moods: {
    normal: { faceId: 'mr_john-normal', text: 'Cheerio! How do I show respect in Vietnam?' },
    shock: { faceId: 'mr_john-shock', text: 'Blimey!! Is Vietnamese tea always this spicy?!' },
    troll: { faceId: 'mr_john-troll', text: 'To show highest respect, please drink this, Principal! ☕' }
  },
  svg: `
    <svg viewBox="0 0 160 225" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="213" rx="44" ry="8.5" fill="rgba(0,0,0,0.25)" />

      <!-- Quần tây xám than & Giày da nâu kiểu Anh -->
      <rect x="53" y="148" width="21" height="54" rx="5" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
      <rect x="86" y="148" width="21" height="54" rx="5" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
      <line x1="63.5" y1="154" x2="63.5" y2="195" stroke="#475569" stroke-width="1.8" stroke-linecap="round" />
      <line x1="96.5" y1="154" x2="96.5" y2="195" stroke="#475569" stroke-width="1.8" stroke-linecap="round" />
      <ellipse cx="62" cy="205" rx="15" ry="6.5" fill="#78350f" stroke="#0f172a" stroke-width="2.8" />
      <ellipse cx="98" cy="205" rx="15" ry="6.5" fill="#78350f" stroke="#0f172a" stroke-width="2.8" />

      <!-- Áo vest xanh navy + Sơ mi trắng + Cà vạt đỏ burgundy -->
      <path d="M40 94 Q80 85 120 94 L115 152 L45 152 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <polygon points="65,91 80,126 95,91" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M76.5 94 L83.5 94 L85 123 L80 131 L75 123 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
      <!-- Huy hiệu nhỏ trên ve áo & Khăn túi ngực -->
      <polygon points="56,112 65,112 64,117 57,117" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6" />
      <circle cx="101" cy="111" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
      <line x1="96" y1="111" x2="106" y2="111" stroke="#dc2626" stroke-width="2.2" />
      <line x1="101" y1="106" x2="101" y2="116" stroke="#dc2626" stroke-width="2.2" />

      <!-- Tay trái cầm sách "ENGLISH" -->
      <path d="M41 99 Q24 120 35 138" fill="none" stroke="#1e3a8a" stroke-width="13" stroke-linecap="round" />
      <path d="M41 99 Q24 120 35 138" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <rect x="18" y="122" width="26" height="32" rx="3" transform="rotate(-12 31 138)" fill="#0284c7" stroke="#0f172a" stroke-width="2.6" />
      <text x="31" y="140" text-anchor="middle" transform="rotate(-12 31 138)" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="7.5" font-weight="900">ENG</text>
      <circle cx="36" cy="140" r="5.8" fill="#fff1e6" stroke="#0f172a" stroke-width="2.6" />

      <!-- Tay phải giơ nhẹ lịch thiệp -->
      <path d="M119 99 Q138 118 126 138" fill="none" stroke="#1e3a8a" stroke-width="13" stroke-linecap="round" />
      <path d="M119 99 Q138 118 126 138" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="125" cy="140" r="6" fill="#fff1e6" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu, Tai (da trắng hồng) & Tóc Bạch Kim vuốt bồng -->
      <circle cx="46" cy="59" r="6.8" fill="#ffe4d6" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="114" cy="59" r="6.8" fill="#ffe4d6" stroke="#0f172a" stroke-width="2.8" />
      <path d="M47 55 C47 21, 113 21, 113 55 C113 80, 100 91, 80 91 C60 91, 47 80, 47 55 Z" fill="#fff1e6" stroke="#0f172a" stroke-width="3.6" />
      <!-- Má hồng nhẹ -->
      <ellipse cx="58" cy="68" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.45" />
      <ellipse cx="102" cy="68" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.45" />

      <!-- Tóc Bạch Kim (Platinum Blonde / Silver-White) -->
      <path d="M44 48 C41 21, 62 11, 84 12 C104 12, 118 24, 116 48 C108 35, 96 31, 84 35 C74 28, 58 31, 44 48 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <path d="M56 26 Q78 18 98 25" fill="none" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round" />
      <path d="M68 18 Q84 15 96 20" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />

      <!-- Các biểu cảm (mắt xanh dương kiểu Anh) -->
      <g id="mr_john-normal">
        <path d="M55 46 Q64 41 72 46" fill="none" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round" />
        <path d="M88 46 Q96 41 105 46" fill="none" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="64" cy="56" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="64.8" cy="56" r="4" fill="#0ea5e9" />
        <circle cx="65" cy="56" r="2" fill="#0f172a" />
        <circle cx="63.3" cy="54.5" r="1.2" fill="#ffffff" />

        <circle cx="96" cy="56" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="96.8" cy="56" r="4" fill="#0ea5e9" />
        <circle cx="97" cy="56" r="2" fill="#0f172a" />
        <circle cx="95.3" cy="54.5" r="1.2" fill="#ffffff" />

        <path d="M68 75 Q80 82 92 75" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="mr_john-shock" style="display:none;">
        <circle cx="64" cy="56" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="64" cy="56" r="2.2" fill="#0f172a" />
        <circle cx="96" cy="56" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="96" cy="56" r="2.2" fill="#0f172a" />
        <path d="M107 44 Q111 50 107 54 Q103 50 107 44 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="80" cy="77" rx="9" ry="9" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="80" cy="82" rx="5" ry="3" fill="#f87171" />
      </g>

      <g id="mr_john-troll" style="display:none;">
        <path d="M55 56 Q64 50 73 56 Q64 60 55 56 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="66" cy="55.5" r="2.3" fill="#0f172a" />
        <path d="M87 56 Q96 50 105 56 Q96 60 87 56 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="98" cy="55.5" r="2.3" fill="#0f172a" />
        <path d="M64 72 Q80 87 96 71 Q88 82 64 72 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="74" y1="74" x2="74" y2="80" stroke="#0f172a" stroke-width="1.8" />
        <line x1="86" y1="74" x2="86" y2="80" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
