export const id = "science_teacher";

export const template = {
  defaultText: { vi: 'Theo định luật Vật lý thì em hết đường vào lớp rồi!', en: 'By the laws of Physics, you have zero path into class!' },
  moods: {
    normal: { faceId: 'science_teacher-normal', text: { vi: 'Theo định luật Vật lý thì em hết đường vào lớp rồi!', en: 'By the laws of Physics, you have zero path into class!' } },
    shock: { faceId: 'science_teacher-shock', text: { vi: 'Ớ?! Định luật Bảo toàn Năng lượng đâu có cho phép chuyện này?!', en: 'Wait?! The Law of Conservation of Energy does NOT allow this!!' } },
    troll: { faceId: 'science_teacher-troll', text: { vi: 'Bỏ qua ma sát và lực cản không khí... em vẫn đứng ngoài cổng nhé 🤡', en: 'Neglecting friction and air resistance... you\'re still stuck outside 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 160 225" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="213" rx="44" ry="8.5" fill="rgba(0,0,0,0.25)" />

      <!-- Quần tây xám đậm & Giày da đen -->
      <rect x="53" y="150" width="21" height="52" rx="5" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
      <rect x="86" y="150" width="21" height="52" rx="5" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
      <line x1="63.5" y1="156" x2="63.5" y2="196" stroke="#475569" stroke-width="1.8" stroke-linecap="round" />
      <line x1="96.5" y1="156" x2="96.5" y2="196" stroke="#475569" stroke-width="1.8" stroke-linecap="round" />
      <ellipse cx="62" cy="205" rx="15" ry="6.5" fill="#0f172a" />
      <ellipse cx="98" cy="205" rx="15" ry="6.5" fill="#0f172a" />
      <path d="M53 203 Q59 201 65 202" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />
      <path d="M89 203 Q95 201 101 202" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />

      <!-- Áo sơ mi xanh ngọc bên trong & Cà vạt -->
      <path d="M52 93 L108 93 L106 154 L54 154 Z" fill="#0d9488" stroke="#0f172a" stroke-width="3.2" />
      <polygon points="67,91 80,114 93,91" fill="#ccfbf1" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M76.5 95 L83.5 95 L85 125 L80 133 L75 125 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />

      <!-- Áo blouse trắng phòng thí nghiệm mở vạt -->
      <path d="M40 94 Q60 88 73 94 L71 164 L43 162 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M120 94 Q100 88 87 94 L89 164 L117 162 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <!-- Ve cổ áo blouse -->
      <polygon points="64,92 73,94 69,116 58,108" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
      <polygon points="96,92 87,94 91,116 102,108" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
      <!-- Túi áo blouse + 2 cây bút bi -->
      <rect x="93" y="121" width="18" height="17" rx="2.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2" />
      <line x1="99" y1="112" x2="99" y2="122" stroke="#2563eb" stroke-width="3" stroke-linecap="round" />
      <line x1="105" y1="113" x2="105" y2="122" stroke="#dc2626" stroke-width="3" stroke-linecap="round" />
      <!-- Biểu tượng nguyên tử trên túi trái -->
      <ellipse cx="57" cy="128" rx="7.5" ry="3.2" transform="rotate(-30 57 128)" fill="none" stroke="#0284c7" stroke-width="1.6" />
      <ellipse cx="57" cy="128" rx="7.5" ry="3.2" transform="rotate(30 57 128)" fill="none" stroke="#0284c7" stroke-width="1.6" />
      <circle cx="57" cy="128" r="2" fill="#0f172a" />

      <!-- Tay trái cầm Ống Nghiệm hóa chất xanh sủi bọt -->
      <path d="M41 99 Q21 120 33 139" fill="none" stroke="#f8fafc" stroke-width="13" stroke-linecap="round" />
      <path d="M41 99 Q21 120 33 139" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <!-- Ống nghiệm -->
      <g transform="rotate(-14 27 129)">
        <rect x="21" y="106" width="12" height="36" rx="6" fill="rgba(224,242,254,0.65)" stroke="#0f172a" stroke-width="2.6" />
        <path d="M22.5 123 L31.5 123 L31.5 136 A4.5 4.5 0 0 1 22.5 136 Z" fill="#22c55e" />
        <ellipse cx="27" cy="106" rx="7.5" ry="2.2" fill="#e0f2fe" stroke="#0f172a" stroke-width="2" />
        <circle cx="25" cy="129" r="1.6" fill="#bbf7d0" />
        <circle cx="29" cy="133" r="1.4" fill="#bbf7d0" />
      </g>
      <circle cx="25" cy="96" r="2.6" fill="#4ade80" stroke="#0f172a" stroke-width="1.4" />
      <circle cx="31" cy="91" r="2" fill="#86efac" stroke="#0f172a" stroke-width="1.2" />
      <circle cx="33" cy="139" r="5.8" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Tay phải cầm Nam Châm Chữ U (đỏ - xanh dương) -->
      <path d="M119 99 Q140 119 128 139" fill="none" stroke="#f8fafc" stroke-width="13" stroke-linecap="round" />
      <path d="M119 99 Q140 119 128 139" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <g transform="rotate(14 134 128)">
        <path d="M126 112 L126 128 A9 9 0 0 0 144 128 L144 112" fill="none" stroke="#0f172a" stroke-width="10.5" stroke-linecap="butt" />
        <path d="M126 112 L126 128 A9 9 0 0 0 135 137" fill="none" stroke="#ef4444" stroke-width="6" />
        <path d="M144 112 L144 128 A9 9 0 0 1 135 137" fill="none" stroke="#2563eb" stroke-width="6" />
        <rect x="122" y="109" width="8" height="6" rx="1" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8" />
        <rect x="140" y="109" width="8" height="6" rx="1" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8" />
      </g>
      <circle cx="127" cy="139" r="5.8" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu, Tai & Tóc bác học hơi bù xù -->
      <circle cx="46" cy="59" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="114" cy="59" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <path d="M47 55 C47 21, 113 21, 113 55 C113 80, 100 91, 80 91 C60 91, 47 80, 47 55 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />

      <!-- Tóc nâu đen xù kiểu giáo sư KHTN -->
      <path d="M43 48 C40 24, 56 12, 74 16 L78 7 L86 15 C100 10, 118 22, 117 48 C108 35, 96 31, 84 36 C74 28, 57 32, 43 48 Z" fill="#334155" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <path d="M58 26 Q78 20 98 27" fill="none" stroke="#64748b" stroke-width="2.2" stroke-linecap="round" />

      <!-- Các biểu cảm (kính tròn khoa học!) -->
      <g id="science_teacher-normal">
        <path d="M54 44 Q64 39 72 44" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M88 44 Q96 39 106 44" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />

        <circle cx="64" cy="56" r="10.5" fill="rgba(224,242,254,0.45)" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="96" cy="56" r="10.5" fill="rgba(224,242,254,0.45)" stroke="#0f172a" stroke-width="2.8" />
        <line x1="74.5" y1="56" x2="85.5" y2="56" stroke="#0f172a" stroke-width="2.8" />

        <circle cx="64" cy="56" r="3.4" fill="#0f172a" />
        <circle cx="96" cy="56" r="3.4" fill="#0f172a" />
        <circle cx="62.5" cy="54.5" r="1.2" fill="#ffffff" />
        <circle cx="94.5" cy="54.5" r="1.2" fill="#ffffff" />

        <path d="M67 75 Q80 82 93 75" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="science_teacher-shock" style="display:none;">
        <circle cx="64" cy="56" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="64" cy="56" r="2.2" fill="#0f172a" />
        <circle cx="96" cy="56" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="96" cy="56" r="2.2" fill="#0f172a" />
        <!-- Kính tròn bị lệch -->
        <g transform="rotate(-11 80 56)">
          <circle cx="64" cy="56" r="10.5" fill="rgba(224,242,254,0.25)" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="96" cy="56" r="10.5" fill="rgba(224,242,254,0.25)" stroke="#0f172a" stroke-width="2.5" />
          <line x1="74.5" y1="56" x2="85.5" y2="56" stroke="#0f172a" stroke-width="2.5" />
        </g>
        <path d="M108 42 Q112 49 108 53 Q104 49 108 42 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="80" cy="77" rx="8.5" ry="9" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="80" cy="82" rx="4.5" ry="2.8" fill="#f87171" />
      </g>

      <g id="science_teacher-troll" style="display:none;">
        <path d="M53 45 L73 48" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M107 45 L87 48" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <!-- Kính lóe sáng trắng che mắt kiểu giáo sư nguy hiểm -->
        <circle cx="64" cy="56" r="10.5" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="96" cy="56" r="10.5" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.8" />
        <line x1="74.5" y1="56" x2="85.5" y2="56" stroke="#0f172a" stroke-width="2.8" />
        <line x1="57" y1="51" x2="67" y2="61" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
        <line x1="89" y1="51" x2="99" y2="61" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />
        <!-- Cười nhe răng gian -->
        <path d="M64 73 Q80 87 96 72 Q88 82 64 73 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="74" y1="75" x2="74" y2="80" stroke="#0f172a" stroke-width="1.8" />
        <line x1="86" y1="75" x2="86" y2="80" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
