export const id = "repairman";

export const template = {
  defaultText: {
    vi: 'Vá vỏ, bơm hơi, xịt sơn xe máy đây! Nay chú vui nên cho mượn đồ miễn phí 🤡🔧',
    en: 'Tire patching, air pumping, bike spray painting! Feeling generous today—free tool loans 🤡🔧'
  },
  moods: {
    normal: {
      faceId: 'repairman-normal',
      text: {
        vi: 'Vá vỏ, bơm hơi, xịt sơn xe máy đây! Nay chú vui nên cho mượn đồ miễn phí 🤡🔧',
        en: 'Tire patching, air pumping, bike spray painting! Feeling generous today—free tool loans 🤡🔧'
      }
    },
    shock: {
      faceId: 'repairman-shock',
      text: {
        vi: 'Ối giời ơi! Coi chừng trượt vũng nhớt bây giờ cháu ơi!! 🛢️😱',
        en: 'Whoa there! Watch out for that oil spill, kiddo!! 🛢️😱'
      }
    },
    troll: {
      faceId: 'repairman-troll',
      text: {
        vi: 'Cầm bình xịt sơn về vẽ đường hầm qua trường hả? Hợp lý phết đấy cháu 🤡🎨',
        en: 'Taking the spray paint to draw a tunnel into school? Sounds legit, kiddo 🤡🎨'
      }
    }
  },
  svg: `
    <svg viewBox="0 0 180 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng đổ dưới chân -->
      <ellipse cx="90" cy="208" rx="44" ry="8" fill="rgba(0,0,0,0.24)" />

      <!-- Giày bảo hộ đen & Quần yếm xanh thợ sửa xe -->
      <rect x="64" y="150" width="21" height="48" rx="5" fill="#1e3a8a" stroke="#0f172a" stroke-width="3.2" />
      <rect x="95" y="150" width="21" height="48" rx="5" fill="#1e3a8a" stroke="#0f172a" stroke-width="3.2" />
      <ellipse cx="73" cy="200" rx="14" ry="6.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
      <ellipse cx="107" cy="200" rx="14" ry="6.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
      <path d="M64 198 L82 198 M98 198 L116 198" stroke="#475569" stroke-width="2" stroke-linecap="round" />

      <!-- Áo thun xám bên trong + Áo yếm bảo hộ xanh dương -->
      <path d="M55 96 Q90 88 125 96 L121 155 L59 155 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <!-- Dây yếm & thân quần yếm -->
      <rect x="65" y="96" width="11" height="30" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.5" />
      <rect x="104" y="96" width="11" height="30" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.5" />
      <path d="M61 118 L119 118 L121 156 L59 156 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <!-- Khóa đồng dây yếm -->
      <circle cx="70.5" cy="121" r="2.8" fill="#facc15" stroke="#0f172a" stroke-width="1.5" />
      <circle cx="109.5" cy="121" r="2.8" fill="#facc15" stroke="#0f172a" stroke-width="1.5" />
      <!-- Túi ngực đựng tua-vít & vết nhớt trên yếm -->
      <rect x="76" y="126" width="28" height="18" rx="3" fill="#2563eb" stroke="#0f172a" stroke-width="2.2" />
      <rect x="81" y="116" width="5" height="11" rx="1" fill="#ef4444" stroke="#0f172a" stroke-width="1.5" />
      <rect x="92" y="114" width="4" height="13" rx="1" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5" />
      <ellipse cx="108" cy="144" rx="6" ry="3.5" fill="#0f172a" opacity="0.55" />

      <!-- Tay trái chống nạnh / thả lỏng -->
      <path d="M56 102 Q36 122 48 142" fill="none" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round" />
      <path d="M56 102 Q36 122 48 142" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="49" cy="144" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />

      <!-- Tay phải giơ cờ-lê thép sáng bóng -->
      <path d="M124 102 Q144 116 142 134" fill="none" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round" />
      <path d="M124 102 Q144 116 142 134" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />

      <!-- Cờ-lê to bản trên tay phải -->
      <g transform="rotate(-18 144 120)">
        <rect x="139" y="82" width="10" height="52" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.6" />
        <path d="M134 74 C134 64, 154 64, 154 74 C154 81, 149 84, 144 84 C139 84, 134 81, 134 74 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.6" />
        <rect x="141" y="65" width="6" height="9" fill="#0f172a" />
      </g>
      <circle cx="142" cy="134" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />

      <!-- Khăn lau cổ màu đỏ -->
      <path d="M72 91 Q90 103 108 91 L102 99 Q90 106 78 99 Z" fill="#ef4444" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />

      <!-- Đầu, Tai & Nón kết thợ sửa xe -->
      <circle cx="56" cy="60" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="124" cy="60" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <path d="M57 56 C57 25, 123 25, 123 56 C123 82, 110 95, 90 95 C70 95, 57 82, 57 56 Z" fill="#fdba74" stroke="#0f172a" stroke-width="3.6" />

      <!-- Vệt nhớt nhỏ trên má -->
      <path d="M64 70 L72 68" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round" opacity="0.65" />

      <!-- Mũ lưỡi trai xanh dương + huy hiệu cờ-lê vàng -->
      <path d="M55 45 C56 20, 124 20, 125 45 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <path d="M53 45 Q90 38 134 48 Q112 52 53 47 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <rect x="81" y="26" width="18" height="12" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="2" />
      <text x="90" y="35" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">TƯ</text>

      <!-- Biểu cảm 1: Bình thường -->
      <g id="repairman-normal">
        <path d="M68 51 Q76 47 84 51" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M96 51 Q104 47 112 51" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <circle cx="76" cy="60" r="6.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="77.5" cy="60" r="2.8" fill="#0f172a" />
        <circle cx="104" cy="60" r="6.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="105.5" cy="60" r="2.8" fill="#0f172a" />
        <!-- Ria mép chú thợ -->
        <path d="M77 74 Q90 69 103 74" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
        <path d="M79 80 Q90 88 101 80" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>

      <!-- Biểu cảm 2: Sốc -->
      <g id="repairman-shock" style="display:none;">
        <circle cx="76" cy="59" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="76" cy="59" r="2.2" fill="#0f172a" />
        <circle cx="104" cy="59" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="104" cy="59" r="2.2" fill="#0f172a" />
        <path d="M117 49 Q122 55 117 60 Q112 55 117 49 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <path d="M78 72 Q90 68 102 72" fill="none" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round" />
        <ellipse cx="90" cy="82" rx="8.5" ry="7.5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.6" />
      </g>

      <!-- Biểu cảm 3: Troll -->
      <g id="repairman-troll" style="display:none;">
        <path d="M66 59 Q76 53 85 59 Q76 63 66 59 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="78" cy="58.5" r="2.3" fill="#0f172a" />
        <path d="M95 59 Q104 53 114 59 Q104 63 95 59 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="106" cy="58.5" r="2.3" fill="#0f172a" />
        <path d="M75 70 Q90 66 105 70" fill="none" stroke="#1e293b" stroke-width="3.6" stroke-linecap="round" />
        <path d="M72 75 Q90 92 108 74 Q98 86 72 75 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="82" y1="77" x2="82" y2="84" stroke="#0f172a" stroke-width="1.8" />
        <line x1="90" y1="78" x2="90" y2="85" stroke="#0f172a" stroke-width="1.8" />
        <line x1="98" y1="77" x2="98" y2="84" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
