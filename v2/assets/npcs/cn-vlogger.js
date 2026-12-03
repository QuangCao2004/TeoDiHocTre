export const id = "cn_vlogger";

export const template = {
  defaultText: '哈喽家人们！今天拍越南校园日常Vlog！🎥🇨🇳',
  moods: {
    normal: {
      faceId: 'cn_vlogger-normal',
      text: '哈喽家人们！今天拍越南校园日常Vlog！🎥🇨🇳'
    },
    shock: {
      faceId: 'cn_vlogger-shock',
      text: '卧槽！！这也太离谱了吧？！直播间炸了！！😱📱'
    },
    troll: {
      faceId: 'cn_vlogger-troll',
      text: '家人们把666打在公屏上！大瓜现场直播中！！🔴🤡'
    }
  },
  svg: `
    <svg viewBox="0 0 160 225" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng đổ dưới chân -->
      <ellipse cx="80" cy="213" rx="44" ry="8.5" fill="rgba(0,0,0,0.25)" />

      <!-- Quần jogger đen & Giày sneaker đỏ-trắng -->
      <rect x="52" y="148" width="21" height="52" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <rect x="87" y="148" width="21" height="52" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <line x1="56" y1="158" x2="56" y2="192" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round" />
      <line x1="104" y1="158" x2="104" y2="192" stroke="#ef4444" stroke-width="2.4" stroke-linecap="round" />
      <!-- Sneaker -->
      <ellipse cx="61" cy="204" rx="16" ry="7" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />
      <path d="M49 203 Q61 198 73 203" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" />
      <ellipse cx="99" cy="204" rx="16" ry="7" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />
      <path d="M87 203 Q99 198 111 203" fill="none" stroke="#dc2626" stroke-width="3" stroke-linecap="round" />

      <!-- Áo khoác bomber đỏ streetwear + Áo thun đen bên trong -->
      <path d="M40 94 Q80 85 120 94 L115 152 L45 152 Z" fill="#dc2626" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <!-- Phần áo thun đen ở giữa -->
      <path d="M66 91 L94 91 L92 151 L68 151 Z" fill="#0f172a" />
      <!-- Bo gấu áo sọc trắng -->
      <rect x="46" y="144" width="68" height="8" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" />
      <line x1="50" y1="148" x2="110" y2="148" stroke="#f8fafc" stroke-width="1.6" />
      <!-- Chữ VLOG trên ngực + Mic cài áo phát sáng -->
      <text x="80" y="118" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">VLOG</text>
      <rect x="94" y="102" width="7" height="10" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="97.5" cy="105" r="1.5" fill="#4ade80" />
      <!-- Huy hiệu nhỏ REC bên ngực trái -->
      <rect x="49" y="108" width="15" height="9" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="1.6" />
      <circle cx="53.5" cy="112.5" r="2" fill="#dc2626" />
      <text x="59.5" y="114.5" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="4.6" font-weight="900">LIVE</text>

      <!-- Tay trái cầm Gậy Selfie + Điện thoại & Ring Light -->
      <path d="M41 99 Q24 118 33 134" fill="none" stroke="#dc2626" stroke-width="13" stroke-linecap="round" />
      <path d="M41 99 Q24 118 33 134" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <!-- Gậy gimbal -->
      <line x1="33" y1="136" x2="18" y2="80" stroke="#334155" stroke-width="4.5" stroke-linecap="round" />
      <line x1="33" y1="136" x2="18" y2="80" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" />
      <!-- Ring light + Điện thoại quay livestream -->
      <circle cx="17" cy="70" r="11" fill="none" stroke="#fef08a" stroke-width="3.5" />
      <circle cx="17" cy="70" r="11" fill="none" stroke="#0f172a" stroke-width="1.5" />
      <rect x="10" y="61" width="14" height="20" rx="2.5" transform="rotate(-12 17 71)" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" />
      <rect x="12" y="64" width="10" height="14" rx="1" transform="rotate(-12 17 71)" fill="#38bdf8" />
      <circle cx="14.5" cy="65.5" r="1.8" fill="#ef4444" />
      <circle cx="33" cy="134" r="5.8" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Tay phải cầm Micro phỏng vấn bông lọc gió -->
      <path d="M119 99 Q138 117 128 135" fill="none" stroke="#dc2626" stroke-width="13" stroke-linecap="round" />
      <path d="M119 99 Q138 117 128 135" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <g transform="rotate(18 134 120)">
        <rect x="131" y="106" width="6" height="32" rx="2.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" />
        <ellipse cx="134" cy="100" rx="8.5" ry="10.5" fill="#475569" stroke="#0f172a" stroke-width="2.6" />
        <path d="M129 96 Q134 94 139 96 M128 102 Q134 100 140 102" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round" />
      </g>
      <circle cx="128" cy="135" r="5.8" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu, Tai & Tóc đen style Vlogger + Kính râm cài trên trán -->
      <circle cx="46" cy="59" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="114" cy="59" r="6.8" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <path d="M47 55 C47 21, 113 21, 113 55 C113 80, 100 91, 80 91 C60 91, 47 80, 47 55 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />

      <!-- Tóc đen vuốt bồng -->
      <path d="M44 48 C42 20, 64 10, 84 12 C106 12, 118 24, 116 48 C107 35, 95 31, 83 36 C73 28, 57 32, 44 48 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <!-- Kính râm vàng trendy gài trên tóc -->
      <g>
        <rect x="53" y="21" width="22" height="12" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="2.4" />
        <rect x="85" y="21" width="22" height="12" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="2.4" />
        <line x1="75" y1="26" x2="85" y2="26" stroke="#0f172a" stroke-width="2.6" />
        <line x1="57" y1="24" x2="64" y2="30" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" />
        <line x1="89" y1="24" x2="96" y2="30" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" />
      </g>

      <!-- Các biểu cảm -->
      <g id="cn_vlogger-normal">
        <path d="M55 47 Q64 42 72 47" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <path d="M88 47 Q96 42 105 47" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <circle cx="64" cy="57" r="6.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="65" cy="57" r="3" fill="#0f172a" />
        <circle cx="63.5" cy="55.5" r="1.1" fill="#ffffff" />
        <circle cx="96" cy="57" r="6.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="97" cy="57" r="3" fill="#0f172a" />
        <circle cx="95.5" cy="55.5" r="1.1" fill="#ffffff" />
        <path d="M67 74 Q80 83 93 74" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="cn_vlogger-shock" style="display:none;">
        <circle cx="64" cy="57" r="8.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="64" cy="57" r="2.2" fill="#0f172a" />
        <circle cx="96" cy="57" r="8.8" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="96" cy="57" r="2.2" fill="#0f172a" />
        <path d="M107 44 Q111 50 107 54 Q103 50 107 44 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="80" cy="77" rx="8.5" ry="9" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="80" cy="82" rx="4.5" ry="2.8" fill="#f87171" />
      </g>

      <g id="cn_vlogger-troll" style="display:none;">
        <path d="M55 57 Q64 51 73 57 Q64 61 55 57 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="66" cy="56.5" r="2.3" fill="#0f172a" />
        <path d="M87 57 Q96 51 105 57 Q96 61 87 57 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="98" cy="56.5" r="2.3" fill="#0f172a" />
        <path d="M64 72 Q80 87 96 71 Q88 82 64 72 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="74" y1="74" x2="74" y2="80" stroke="#0f172a" stroke-width="1.8" />
        <line x1="86" y1="74" x2="86" y2="80" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
