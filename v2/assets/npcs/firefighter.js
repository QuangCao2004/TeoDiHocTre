export const id = "firefighter";

export const template = {
  defaultText: { vi: 'Ủa không có cháy à? Thôi anh đứng hóng!', en: 'Wait, no fire? Guess I\'ll just watch the drama!' },
  moods: {
    normal: { faceId: 'firefighter-normal', text: { vi: 'Ủa không có cháy à? Thôi anh đứng hóng!', en: 'Wait, no fire? Guess I\'ll just watch the drama!' } },
    shock: { faceId: 'firefighter-shock', text: { vi: 'Á!! Cháy sổ đầu bài hay cháy trường vậy trời?!', en: 'Whoa!! Is the logbook on fire or the whole school?!' } },
    troll: { faceId: 'firefighter-troll', text: { vi: 'Không có lửa anh xịt nước luôn cho mát nha em 🤡', en: 'No fire? I\'ll hose you down anyway to cool off 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 160 225" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng đổ dưới chân -->
      <ellipse cx="80" cy="213" rx="42" ry="8" fill="rgba(0,0,0,0.25)" />

      <!-- Quần bảo hộ cam + Vạch phản quang ống chân + Ủng cứu hỏa -->
      <rect x="54" y="150" width="21" height="54" rx="5" fill="#c2410c" stroke="#0f172a" stroke-width="3.4" />
      <rect x="85" y="150" width="21" height="54" rx="5" fill="#c2410c" stroke="#0f172a" stroke-width="3.4" />
      <rect x="54" y="178" width="21" height="8" fill="#fde047" stroke="#0f172a" stroke-width="2" />
      <rect x="85" y="178" width="21" height="8" fill="#fde047" stroke="#0f172a" stroke-width="2" />
      <ellipse cx="63" cy="206" rx="15" ry="6.5" fill="#0f172a" />
      <ellipse cx="97" cy="206" rx="15" ry="6.5" fill="#0f172a" />
      <path d="M51 206 Q57 202 64 205" fill="none" stroke="#facc15" stroke-width="2.6" stroke-linecap="round" />
      <path d="M96 205 Q103 202 109 206" fill="none" stroke="#facc15" stroke-width="2.6" stroke-linecap="round" />

      <!-- Áo bảo hộ cứu hỏa cam + Vạch phản quang vàng -->
      <path d="M42 96 Q80 87 118 96 L114 155 L46 155 Z" fill="#ea580c" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <!-- Cổ áo bảo hộ dựng cao -->
      <path d="M60 92 Q80 100 100 92 L96 104 Q80 109 64 104 Z" fill="#c2410c" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      <!-- Nẹp khóa kéo giữa -->
      <rect x="76" y="102" width="8" height="52" fill="#9a3412" stroke="#0f172a" stroke-width="2" />
      <!-- Vạch phản quang ngực & gấu áo -->
      <rect x="47" y="117" width="66" height="9" fill="#fde047" stroke="#0f172a" stroke-width="2.2" />
      <line x1="50" y1="121.5" x2="110" y2="121.5" stroke="#fef9c3" stroke-width="2.2" />
      <rect x="46" y="142" width="68" height="8" fill="#fde047" stroke="#0f172a" stroke-width="2.2" />
      <!-- Túi hông & Dây đeo bộ đàm -->
      <rect x="52" y="129" width="16" height="10" rx="2" fill="#c2410c" stroke="#0f172a" stroke-width="2" />
      <rect x="92" y="129" width="16" height="10" rx="2" fill="#c2410c" stroke="#0f172a" stroke-width="2" />
      <path d="M55 96 L65 116" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" />

      <!-- Tay trái cầm vòi phun mini -->
      <path d="M43 102 Q23 122 36 142" fill="none" stroke="#ea580c" stroke-width="12" stroke-linecap="round" />
      <path d="M43 102 Q23 122 36 142" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <rect x="24" y="126" width="11" height="8" rx="2" fill="#fde047" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="37" cy="143" r="6.5" fill="#334155" stroke="#0f172a" stroke-width="2.8" />
      <!-- Đầu vòi phun nước bằng đồng -->
      <path d="M22 135 L35 141 L32 148 L19 144 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />

      <!-- Tay phải & Bình cứu hỏa mini chi tiết -->
      <path d="M117 102 Q135 119 124 139" fill="none" stroke="#ea580c" stroke-width="12" stroke-linecap="round" />
      <path d="M117 102 Q135 119 124 139" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <rect x="122" y="125" width="11" height="8" rx="2" fill="#fde047" stroke="#0f172a" stroke-width="1.8" />
      <g>
        <!-- Thân bình cứu hỏa -->
        <rect x="120" y="129" width="22" height="40" rx="7" fill="#dc2626" stroke="#0f172a" stroke-width="2.8" />
        <rect x="124" y="140" width="14" height="10" rx="2" fill="#fef08a" stroke="#0f172a" stroke-width="1.8" />
        <!-- Cổ van, cò bóp & loa phun -->
        <rect x="127" y="122" width="8" height="8" rx="1.5" fill="#334155" stroke="#0f172a" stroke-width="2" />
        <path d="M128 122 L140 118" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <path d="M127 125 Q114 126 115 142" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <polygon points="111,141 119,141 121,149 109,149" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
      </g>
      <circle cx="124" cy="138" r="6.5" fill="#334155" stroke="#0f172a" stroke-width="2.8" />

      <!-- Đầu & Tai -->
      <circle cx="48" cy="61" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <circle cx="112" cy="61" r="7" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <path d="M49 54 C49 24, 111 24, 111 54 C111 80, 99 95, 80 95 C61 95, 49 80, 49 54 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />
      <!-- Quai mũ dưới cằm -->
      <path d="M51 67 Q55 91 80 94 Q105 91 109 67" fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round" />

      <!-- Mũ bảo hộ cứu hỏa có kính chắn -->
      <path d="M42 44 C44 12, 116 12, 118 44 Z" fill="#dc2626" stroke="#0f172a" stroke-width="3.4" />
      <!-- Sống mũ nổi -->
      <path d="M74 14 Q80 10 86 14 L85 36 L75 36 Z" fill="#b91c1c" stroke="#0f172a" stroke-width="2.4" />
      <!-- Khiên huy hiệu vàng -->
      <path d="M71 23 L89 23 L87 35 L80 40 L73 35 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
      <!-- Vành mũ vàng -->
      <path d="M35 42 Q80 49 125 42 L123 49 Q80 56 37 49 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <!-- Kính chắn bảo hộ trong suốt -->
      <path d="M50 46 Q80 51 110 46 L108 55 Q80 60 52 55 Z" fill="rgba(186, 230, 253, 0.55)" stroke="#0f172a" stroke-width="2.2" />
      <line x1="60" y1="49" x2="66" y2="54" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
      <line x1="68" y1="49" x2="72" y2="53" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />

      <!-- Biểu cảm 1: Bình thường (Nhiệt tình) -->
      <g id="firefighter-normal">
        <circle cx="67" cy="63" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="68.5" cy="63" r="3" fill="#0f172a" />
        <circle cx="93" cy="63" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="94.5" cy="63" r="3" fill="#0f172a" />
        <path d="M67 79 Q80 87 93 79" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <!-- Biểu cảm 2: Sốc -->
      <g id="firefighter-shock" style="display:none;">
        <circle cx="66" cy="62" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="66" cy="62" r="2.2" fill="#0f172a" />
        <circle cx="94" cy="62" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="94" cy="62" r="2.2" fill="#0f172a" />
        <path d="M107 52 Q112 59 107 64 Q102 59 107 52 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <ellipse cx="80" cy="81" rx="9" ry="9.5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="80" cy="86" rx="5" ry="3.2" fill="#f87171" />
      </g>

      <!-- Biểu cảm 3: Troll -->
      <g id="firefighter-troll" style="display:none;">
        <path d="M57 62 Q67 56 77 62 Q67 66 57 62 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="69" cy="61.5" r="2.5" fill="#0f172a" />
        <path d="M83 62 Q93 56 103 62 Q93 66 83 62 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="95" cy="61.5" r="2.5" fill="#0f172a" />
        <path d="M62 75 Q80 92 98 74 Q88 86 62 75 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="72" y1="77" x2="72" y2="84" stroke="#0f172a" stroke-width="1.8" />
        <line x1="80" y1="78" x2="80" y2="85" stroke="#0f172a" stroke-width="1.8" />
        <line x1="88" y1="77" x2="88" y2="84" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
