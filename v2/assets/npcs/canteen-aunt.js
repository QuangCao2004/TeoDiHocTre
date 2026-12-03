export const id = "canteen_aunt";

export const template = {
  defaultText: { vi: 'Ủa bị phát hiện rồi hả?! Mua bánh tráng trộn hôn con?', en: 'Oh, you spotted me?! Wanna buy some rice paper salad, kiddo?' },
  moods: {
    normal: { faceId: 'canteen_aunt-normal', text: { vi: 'Ủa bị phát hiện rồi hả?! Mua bánh tráng trộn hôn con?', en: 'Oh, you spotted me?! Wanna buy some rice paper salad, kiddo?' } },
    shock: { faceId: 'canteen_aunt-shock', text: { vi: 'Trời đất ơi!! Chạy chậm thôi kẻo đổ nồi nước lèo của cô!!', en: 'Goodness me!! Slow down before you spill my soup pot!!' } },
    troll: { faceId: 'canteen_aunt-troll', text: { vi: 'Trễ học rồi, ở đây ăn thiếu cô ghi sổ nha con 🤡', en: 'Too late for class anyway, eat on tab and I\'ll write it down 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 155 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng đổ dưới chân -->
      <ellipse cx="77" cy="208" rx="42" ry="8" fill="rgba(0,0,0,0.24)" />

      <!-- Quần tối màu & Dép hồng -->
      <rect x="53" y="150" width="19" height="48" rx="5" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
      <rect x="83" y="150" width="19" height="48" rx="5" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
      <ellipse cx="61" cy="200" rx="14" ry="5.8" fill="#ec4899" stroke="#0f172a" stroke-width="2.6" />
      <path d="M55 198 Q61 195 67 198" fill="none" stroke="#fbcfe8" stroke-width="2.2" stroke-linecap="round" />
      <ellipse cx="94" cy="200" rx="14" ry="5.8" fill="#ec4899" stroke="#0f172a" stroke-width="2.6" />
      <path d="M88 198 Q94 195 100 198" fill="none" stroke="#fbcfe8" stroke-width="2.2" stroke-linecap="round" />

      <!-- Áo hồng Cô Canteen -->
      <path d="M43 96 Q77 87 111 96 L109 156 L45 156 Z" fill="#f472b6" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <!-- Cổ áo sen dễ thương -->
      <path d="M62 93 Q70 105 77 98 Q84 105 92 93" fill="#fbcfe8" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />

      <!-- Tạp dề vàng có họa tiết chấm bi & túi trước -->
      <path d="M62 96 L62 110 M92 96 L92 110" stroke="#facc15" stroke-width="3.5" stroke-linecap="round" />
      <path d="M54 108 L100 108 L105 164 L49 164 Z" fill="#fef08a" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <!-- Họa tiết sọc & chấm bi nhẹ trên tạp dề -->
      <line x1="51" y1="156" x2="103" y2="156" stroke="#f97316" stroke-width="2.4" stroke-dasharray="5 4" />
      <circle cx="62" cy="118" r="2.2" fill="#fb923c" />
      <circle cx="77" cy="115" r="2.2" fill="#fb923c" />
      <circle cx="92" cy="118" r="2.2" fill="#fb923c" />
      <circle cx="58" cy="146" r="2.2" fill="#fb923c" />
      <circle cx="96" cy="146" r="2.2" fill="#fb923c" />
      <!-- Túi tạp dề + cuốn sổ ghi nợ ló ra -->
      <rect x="67" y="122" width="12" height="10" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" transform="rotate(-10 73 127)" />
      <rect x="64" y="128" width="26" height="19" rx="4" fill="#facc15" stroke="#0f172a" stroke-width="2.4" />
      <line x1="68" y1="133" x2="86" y2="133" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="3 2" />

      <!-- Tay trái bưng khay bánh mì & bánh tráng trộn -->
      <path d="M44 102 Q24 118 33 137" fill="none" stroke="#fed7aa" stroke-width="10" stroke-linecap="round" />
      <path d="M44 102 Q24 118 33 137" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <g>
        <!-- Khay inox -->
        <ellipse cx="29" cy="137" rx="24" ry="7.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.6" />
        <!-- Ổ bánh mì giòn rụm -->
        <ellipse cx="22" cy="131" rx="13" ry="6.5" transform="rotate(-10 22 131)" fill="#f59e0b" stroke="#0f172a" stroke-width="2.3" />
        <path d="M14 132 Q22 128 30 130" fill="none" stroke="#22c55e" stroke-width="2.4" stroke-linecap="round" />
        <line x1="17" y1="128" x2="21" y2="126" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" />
        <line x1="23" y1="127" x2="27" y2="125" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" />
        <!-- Ly trà tắc / bịch bánh tráng -->
        <polygon points="35,120 45,120 43,135 37,135" fill="#fb923c" stroke="#0f172a" stroke-width="2" />
        <line x1="40" y1="112" x2="40" y2="121" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" />
      </g>

      <!-- Tay phải cầm cái vá múc canh inox -->
      <path d="M110 102 Q128 119 121 138" fill="none" stroke="#fed7aa" stroke-width="10" stroke-linecap="round" />
      <path d="M110 102 Q128 119 121 138" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <line x1="121" y1="138" x2="136" y2="103" stroke="#0f172a" stroke-width="6.5" stroke-linecap="round" />
      <line x1="121" y1="138" x2="136" y2="103" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" />
      <ellipse cx="138" cy="100" rx="9" ry="7" transform="rotate(-20 138 100)" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5" />
      <path d="M135 98 Q138 96 141 97" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
      <circle cx="121" cy="138" r="6" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Búi tóc cao & Đầu, Tai -->
      <circle cx="77" cy="18" r="13" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <rect x="65" y="25" width="24" height="6" rx="3" fill="#ec4899" stroke="#0f172a" stroke-width="2" />
      <circle cx="46" cy="60" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="108" cy="60" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="46" cy="65" r="2.2" fill="#facc15" stroke="#0f172a" stroke-width="1.2" />
      <circle cx="108" cy="65" r="2.2" fill="#facc15" stroke="#0f172a" stroke-width="1.2" />

      <path d="M46 56 C46 24, 108 24, 108 56 C108 82, 96 95, 77 95 C58 95, 46 82, 46 56 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />
      <!-- Khăn trùm bếp & Tóc mái -->
      <path d="M45 48 C46 22, 108 22, 109 48 Q77 38 45 48 Z" fill="#fef08a" stroke="#0f172a" stroke-width="3" />
      <path d="M46 48 Q58 40 72 45 Q84 39 108 48 C104 38, 50 38, 46 48 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.4" />
      <!-- Má hồng thân thiện -->
      <ellipse cx="57" cy="68" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.65" />
      <ellipse cx="97" cy="68" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.65" />

      <!-- Biểu cảm 1: Bình thường (Vui vẻ) -->
      <g id="canteen_aunt-normal">
        <circle cx="65" cy="59" r="6.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="66" cy="59" r="3" fill="#0f172a" />
        <circle cx="89" cy="59" r="6.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="90" cy="59" r="3" fill="#0f172a" />
        <path d="M58 49 Q65 45 72 49" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M82 49 Q89 45 96 49" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M64 74 Q77 86 90 74" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <!-- Biểu cảm 2: Sốc -->
      <g id="canteen_aunt-shock" style="display:none;">
        <circle cx="64" cy="58" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="64" cy="58" r="2.2" fill="#0f172a" />
        <circle cx="90" cy="58" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="90" cy="58" r="2.2" fill="#0f172a" />
        <path d="M103 46 Q108 53 103 58 Q98 53 103 46 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <ellipse cx="77" cy="79" rx="8.5" ry="9.5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="77" cy="84" rx="4.8" ry="3.2" fill="#f87171" />
      </g>

      <!-- Biểu cảm 3: Troll -->
      <g id="canteen_aunt-troll" style="display:none;">
        <path d="M55 58 Q65 52 74 58 Q65 62 55 58 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="66" cy="57.5" r="2.4" fill="#0f172a" />
        <path d="M80 58 Q89 52 99 58 Q89 62 80 58 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="91" cy="57.5" r="2.4" fill="#0f172a" />
        <path d="M60 72 Q77 90 94 71 Q85 84 60 72 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="70" y1="74" x2="70" y2="81" stroke="#0f172a" stroke-width="1.8" />
        <line x1="77" y1="75" x2="77" y2="83" stroke="#0f172a" stroke-width="1.8" />
        <line x1="84" y1="74" x2="84" y2="81" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
