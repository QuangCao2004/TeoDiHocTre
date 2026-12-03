export const id = "police";

export const template = {
  defaultText: { vi: 'Có chuyện gì mà ồn ào trước cổng trường?', en: 'What\'s all this commotion at the school gate?' },
  moods: {
    normal: { faceId: 'police-normal', text: { vi: 'Có chuyện gì mà ồn ào trước cổng trường?', en: 'What\'s all this commotion at the school gate?' } },
    shock: { faceId: 'police-shock', text: { vi: 'Ủa khoan!! Học sinh gì mà bay qua cổng vậy?!', en: 'Hold on!! Did a student just fly over the gate?!' } },
    troll: { faceId: 'police-troll', text: { vi: 'Tưởng trốn được chú à? Lên phường uống trà nhé 🤡', en: 'Think you can outrun the law? Come down to the station for tea 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 160 225" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng đổ dưới chân -->
      <ellipse cx="80" cy="213" rx="42" ry="8" fill="rgba(0,0,0,0.25)" />

      <!-- Quần tây & Giày da bóng -->
      <rect x="55" y="150" width="20" height="54" rx="5" fill="#14532d" stroke="#0f172a" stroke-width="3.4" />
      <rect x="85" y="150" width="20" height="54" rx="5" fill="#14532d" stroke="#0f172a" stroke-width="3.4" />
      <line x1="65" y1="158" x2="65" y2="196" stroke="#166534" stroke-width="2" stroke-linecap="round" />
      <line x1="95" y1="158" x2="95" y2="196" stroke="#166534" stroke-width="2" stroke-linecap="round" />
      <ellipse cx="63" cy="206" rx="15" ry="6.5" fill="#0f172a" />
      <ellipse cx="97" cy="206" rx="15" ry="6.5" fill="#0f172a" />
      <path d="M55 204 Q60 202 65 203" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />
      <path d="M90 204 Q95 202 100 203" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />

      <!-- Dùi cui cầm tay phải (nằm sau tay) -->
      <g transform="rotate(18 130 132)">
        <rect x="126" y="92" width="9" height="56" rx="4.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
        <rect x="124" y="132" width="13" height="5" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="2" />
        <line x1="129" y1="98" x2="129" y2="124" stroke="#475569" stroke-width="2" stroke-linecap="round" />
      </g>

      <!-- Quân phục xanh lá Công an -->
      <path d="M43 97 Q80 88 117 97 L113 154 L47 154 Z" fill="#15803d" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <!-- Cổ áo & Cà vạt -->
      <polygon points="68,94 80,115 92,94" fill="#dcfce7" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M77 99 L83 99 L84 128 L80 134 L76 128 Z" fill="#14532d" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
      <!-- Phù hiệu cổ áo đỏ -->
      <polygon points="62,96 71,100 68,106 60,102" fill="#dc2626" stroke="#0f172a" stroke-width="1.8" />
      <polygon points="98,96 89,100 92,106 100,102" fill="#dc2626" stroke="#0f172a" stroke-width="1.8" />
      <!-- Cầu vai đỏ viền vàng -->
      <rect x="46" y="94" width="18" height="7" rx="2" fill="#dc2626" stroke="#0f172a" stroke-width="2.2" />
      <line x1="51" y1="97.5" x2="59" y2="97.5" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" />
      <rect x="96" y="94" width="18" height="7" rx="2" fill="#dc2626" stroke="#0f172a" stroke-width="2.2" />
      <line x1="101" y1="97.5" x2="109" y2="97.5" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" />
      <!-- Hai túi ngực & Bảng tên -->
      <rect x="52" y="114" width="19" height="16" rx="2.5" fill="#166534" stroke="#0f172a" stroke-width="2.2" />
      <path d="M52 118 L61.5 122 L71 118" fill="none" stroke="#0f172a" stroke-width="2" />
      <circle cx="61.5" cy="121" r="1.6" fill="#facc15" />
      <rect x="89" y="114" width="19" height="16" rx="2.5" fill="#166534" stroke="#0f172a" stroke-width="2.2" />
      <path d="M89 118 L98.5 122 L108 118" fill="none" stroke="#0f172a" stroke-width="2" />
      <circle cx="98.5" cy="121" r="1.6" fill="#facc15" />
      <rect x="90" y="106" width="18" height="5.5" rx="1.5" fill="#facc15" stroke="#0f172a" stroke-width="1.6" />
      <!-- Dây còi bạc -->
      <path d="M62 103 Q55 112 58 117" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" />
      <circle cx="58" cy="118" r="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6" />
      <!-- Thắt lưng & Khóa vàng -->
      <rect x="46" y="142" width="68" height="9" rx="2" fill="#0f172a" />
      <rect x="72" y="140.5" width="16" height="12" rx="2.5" fill="#facc15" stroke="#0f172a" stroke-width="2.2" />
      <polygon points="80,143.5 81.5,146 84,146 82,147.8 82.8,150 80,148.6 77.2,150 78,147.8 76,146 78.5,146" fill="#dc2626" />

      <!-- Bộ đàm đeo bên hông trái -->
      <g>
        <line x1="42" y1="120" x2="42" y2="136" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <rect x="37" y="134" width="15" height="24" rx="3.5" fill="#334155" stroke="#0f172a" stroke-width="2.4" />
        <rect x="40" y="138" width="9" height="6" rx="1.5" fill="#4ade80" stroke="#0f172a" stroke-width="1.4" />
        <circle cx="44.5" cy="151" r="2.2" fill="#facc15" />
      </g>

      <!-- Tay trái chống hông & Tay phải cầm dùi cui -->
      <path d="M44 102 Q24 122 39 141" fill="none" stroke="#15803d" stroke-width="12" stroke-linecap="round" />
      <path d="M44 102 Q24 122 39 141" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="40" cy="142" r="6.5" fill="#fed7aa" stroke="#0f172a" stroke-width="2.8" />

      <path d="M116 102 Q136 119 125 139" fill="none" stroke="#15803d" stroke-width="12" stroke-linecap="round" />
      <path d="M116 102 Q136 119 125 139" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="124" cy="140" r="6.5" fill="#fed7aa" stroke="#0f172a" stroke-width="2.8" />

      <!-- Đầu, Tai & Tóc mai -->
      <circle cx="48" cy="61" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <circle cx="112" cy="61" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <path d="M49 54 C49 24, 111 24, 111 54 C111 80, 99 95, 80 95 C61 95, 49 80, 49 54 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />
      <path d="M49 46 L54 46 L53 58 L49 56 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
      <path d="M111 46 L106 46 L107 58 L111 56 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" />

      <!-- Mũ kê-pi Công an chi tiết -->
      <path d="M38 38 L122 38 L113 15 Q80 8 47 15 Z" fill="#166534" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <path d="M44 33 L116 33 L114 39 L46 39 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.2" />
      <path d="M42 38 Q80 43 118 38 L116 46 Q80 51 44 46 Z" fill="#0f172a" />
      <path d="M52 41 Q80 44 108 41" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" />
      <!-- Quân hiệu ngôi sao vàng -->
      <circle cx="80" cy="25" r="7.5" fill="#dc2626" stroke="#facc15" stroke-width="2.4" />
      <polygon points="80,20 81.6,23.6 85.5,24 82.5,26.6 83.4,30.2 80,28.3 76.6,30.2 77.5,26.6 74.5,24 78.4,23.6" fill="#facc15" />

      <!-- Biểu cảm 1: Bình thường (Nghiêm nghị) -->
      <g id="police-normal">
        <circle cx="67" cy="60" r="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="68.5" cy="60" r="3.2" fill="#0f172a" />
        <circle cx="93" cy="60" r="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="94.5" cy="60" r="3.2" fill="#0f172a" />
        <path d="M58 50 L76 53" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M102 50 L84 53" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M69 78 Q80 76 91 78" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <!-- Biểu cảm 2: Sốc (Mắt trố + Mồ hôi) -->
      <g id="police-shock" style="display:none;">
        <circle cx="66" cy="59" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="66" cy="59" r="2.2" fill="#0f172a" />
        <circle cx="94" cy="59" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="94" cy="59" r="2.2" fill="#0f172a" />
        <path d="M106 47 Q111 54 106 59 Q101 54 106 47 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <ellipse cx="80" cy="80" rx="9" ry="10" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="80" cy="85.5" rx="5" ry="3.5" fill="#f87171" />
      </g>

      <!-- Biểu cảm 3: Troll (Mắt híp + Cười nham hiểm) -->
      <g id="police-troll" style="display:none;">
        <path d="M57 59 Q67 53 77 59 Q67 63 57 59 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="69" cy="58.5" r="2.5" fill="#0f172a" />
        <path d="M83 59 Q93 53 103 59 Q93 63 83 59 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="95" cy="58.5" r="2.5" fill="#0f172a" />
        <path d="M58 51 Q67 48 75 52" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
        <path d="M85 52 Q93 47 102 51" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
        <path d="M62 73 Q80 91 98 72 Q88 85 62 73 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="72" y1="75" x2="72" y2="82" stroke="#0f172a" stroke-width="1.8" />
        <line x1="80" y1="76" x2="80" y2="84" stroke="#0f172a" stroke-width="1.8" />
        <line x1="88" y1="75" x2="88" y2="82" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
