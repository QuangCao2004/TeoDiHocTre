export const id = "pe_teacher";

export const template = {
  defaultText: { vi: 'Chạy 10 vòng sân cho thầy!', en: 'Give me 10 laps around the yard!' },
  moods: {
    normal: { faceId: 'pe_teacher-normal', text: { vi: 'Chạy 10 vòng sân cho thầy!', en: 'Give me 10 laps around the yard!' } },
    shock: { faceId: 'pe_teacher-shock', text: { vi: 'Ớ?! Tốc độ gì mà nhanh hơn cả vận động viên vậy?!', en: 'Whoa?! How is he running faster than an Olympic sprinter?!' } },
    troll: { faceId: 'pe_teacher-troll', text: { vi: 'Khởi động nhẹ 20 vòng sân rồi hẵng vào lớp nhé 🤡', en: 'Quick warm-up of 20 laps before you enter class, okay? 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 160 225" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="213" rx="44" ry="8.5" fill="rgba(0,0,0,0.25)" />

      <!-- Quần thể thao sọc trắng đôi -->
      <rect x="53" y="148" width="21" height="54" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <rect x="86" y="148" width="21" height="54" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <line x1="57" y1="153" x2="57" y2="196" stroke="#ffffff" stroke-width="2.4" />
      <line x1="61" y1="153" x2="61" y2="196" stroke="#ffffff" stroke-width="1.8" />
      <line x1="103" y1="153" x2="103" y2="196" stroke="#ffffff" stroke-width="2.4" />
      <line x1="99" y1="153" x2="99" y2="196" stroke="#ffffff" stroke-width="1.8" />

      <!-- Giày chạy bộ đỏ trắng -->
      <ellipse cx="62" cy="205" rx="15" ry="6.5" fill="#ef4444" stroke="#0f172a" stroke-width="2.8" />
      <path d="M50 207 Q62 210 74 207" fill="none" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round" />
      <ellipse cx="98" cy="205" rx="15" ry="6.5" fill="#ef4444" stroke="#0f172a" stroke-width="2.8" />
      <path d="M86 207 Q98 210 110 207" fill="none" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round" />

      <!-- Áo khoác thể dục cam sọc vai -->
      <path d="M40 94 Q80 85 120 94 L115 152 L45 152 Z" fill="#f97316" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <line x1="80" y1="92" x2="80" y2="152" stroke="#0f172a" stroke-width="2.6" />
      <path d="M44 97 L58 93" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" />
      <path d="M116 97 L102 93" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" />
      <!-- Cổ áo thể thao & Huy hiệu -->
      <path d="M64 88 L80 100 L96 88" fill="#1e293b" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
      <circle cx="99" cy="112" r="5.5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
      <path d="M97 112 L99 114 L102 110" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" />

      <!-- Dây đeo & Còi trọng tài -->
      <path d="M68 92 L80 124 L92 92" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <rect x="75" y="122" width="12" height="7" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2" />
      <circle cx="80" cy="127" r="5.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" />
      <circle cx="79" cy="126" r="1.8" fill="#f8fafc" />

      <!-- Tay trái chống nạnh cơ bắp -->
      <path d="M41 99 Q20 119 42 138" fill="none" stroke="#fed7aa" stroke-width="12.5" stroke-linecap="round" />
      <path d="M41 99 Q20 119 42 138" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <path d="M42 94 L27 110 L40 116 Z" fill="#f97316" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <circle cx="43" cy="138" r="6.2" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Tay phải cầm đồng hồ bấm giờ -->
      <path d="M119 99 Q140 118 128 136" fill="none" stroke="#fed7aa" stroke-width="12.5" stroke-linecap="round" />
      <path d="M119 99 Q140 118 128 136" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <path d="M118 94 L133 110 L120 116 Z" fill="#f97316" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <!-- Đồng hồ bấm giờ -->
      <rect x="132" y="114" width="6" height="5" rx="1.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2" />
      <circle cx="135" cy="130" r="12" fill="#facc15" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="135" cy="130" r="8.5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" />
      <line x1="135" y1="130" x2="135" y2="124" stroke="#0f172a" stroke-width="2" stroke-linecap="round" />
      <line x1="135" y1="130" x2="140" y2="132" stroke="#ef4444" stroke-width="2" stroke-linecap="round" />
      <circle cx="126" cy="135" r="6" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu, Tai & Tóc thể thao -->
      <circle cx="46" cy="58" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="114" cy="58" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <path d="M47 54 C47 20, 113 20, 113 54 C113 79, 100 90, 80 90 C60 90, 47 79, 47 54 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />
      <path d="M47 41 C49 17, 111 17, 113 41 C100 33, 60 33, 47 41 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <!-- Băng đô thể thao -->
      <path d="M47 37 Q80 31 113 37" fill="none" stroke="#ef4444" stroke-width="5.5" stroke-linecap="round" />
      <path d="M48 37 Q80 31 112 37" fill="none" stroke="#0f172a" stroke-width="1.8" />

      <!-- Các biểu cảm -->
      <g id="pe_teacher-normal">
        <rect x="51" y="45" width="25" height="15" rx="4" fill="#0f172a" stroke="#0f172a" stroke-width="2.2" />
        <rect x="84" y="45" width="25" height="15" rx="4" fill="#0f172a" stroke="#0f172a" stroke-width="2.2" />
        <line x1="76" y1="51" x2="84" y2="51" stroke="#0f172a" stroke-width="3.2" />
        <line x1="56" y1="48" x2="62" y2="56" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" />
        <line x1="89" y1="48" x2="95" y2="56" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" />
        <path d="M66 74 Q80 71 94 74" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <g id="pe_teacher-shock" style="display:none;">
        <!-- Kính râm văng lên trán -->
        <rect x="53" y="29" width="22" height="11" rx="3" transform="rotate(-8 64 34)" fill="#0f172a" stroke="#0f172a" stroke-width="2" />
        <rect x="85" y="29" width="22" height="11" rx="3" transform="rotate(8 96 34)" fill="#0f172a" stroke="#0f172a" stroke-width="2" />
        <circle cx="64" cy="54" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="64" cy="54" r="2.3" fill="#0f172a" />
        <circle cx="96" cy="54" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="96" cy="54" r="2.3" fill="#0f172a" />
        <path d="M107 42 Q111 49 107 53 Q103 49 107 42 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="80" cy="76" rx="10" ry="9.5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="80" cy="81" rx="5.5" ry="3.2" fill="#f87171" />
      </g>

      <g id="pe_teacher-troll" style="display:none;">
        <path d="M55 48 Q64 43 73 48" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M87 48 Q96 43 105 48" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <rect x="51" y="51" width="25" height="13" rx="4" fill="#0f172a" stroke="#0f172a" stroke-width="2" />
        <rect x="84" y="51" width="25" height="13" rx="4" fill="#0f172a" stroke="#0f172a" stroke-width="2" />
        <line x1="76" y1="56" x2="84" y2="56" stroke="#0f172a" stroke-width="3" />
        <path d="M62 71 Q80 87 98 70 Q89 82 62 71 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="73" y1="73" x2="73" y2="80" stroke="#0f172a" stroke-width="2" />
        <line x1="87" y1="73" x2="87" y2="80" stroke="#0f172a" stroke-width="2" />
      </g>
    </svg>
  `
};
