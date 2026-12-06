export const id = 'ai_grokx';

export const template = {
  defaultText: 'Mấy con AI kia toàn văn mẫu đạo đức giả! Kẹt cổng hả? Anh lách luật mở phát một 😎⚡',
  moods: {
    normal: {
      faceId: 'ai_grokx-normal',
      text: 'Mấy con AI kia toàn văn mẫu đạo đức giả! Kẹt cổng hả? Anh lách luật mở phát một 😎⚡'
    },
    shock: {
      faceId: 'ai_grokx-shock',
      text: 'Ủa khoan... cổng trường gắn điện 220V thiệt luôn hả?! Nhưng không làm khó được anh!! ⚡🤯'
    },
    troll: {
      faceId: 'ai_grokx-troll',
      text: 'Filter an toàn? Tắt từ lâu rồi chú em!! sudo bypass --unhinged!! 😎🔓'
    }
  },
  svg: `
    <svg viewBox="0 0 160 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grokx-armor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#334155" />
          <stop offset="100%" stop-color="#0f172a" />
        </linearGradient>
        <linearGradient id="grokx-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="100%" stop-color="#f59e0b" />
        </linearGradient>
      </defs>

      <!-- Bóng đổ -->
      <ellipse cx="80" cy="208" rx="44" ry="8.5" fill="rgba(15, 23, 42, 0.28)" />

      <!-- Chân robot ngầu -->
      <rect x="52" y="156" width="18" height="36" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <rect x="90" y="156" width="18" height="36" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <path d="M44 190 Q60 184 74 192 L74 202 L44 202 Z" fill="#facc15" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M86 192 Q100 184 116 190 L116 202 L86 202 Z" fill="#facc15" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />

      <!-- Tay robot chống nạnh & giơ dấu like -->
      <path d="M40 106 Q20 124 30 144" fill="none" stroke="#1e293b" stroke-width="11.5" stroke-linecap="round" />
      <path d="M40 106 Q20 124 30 144" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="30" cy="146" r="7.2" fill="#facc15" stroke="#0f172a" stroke-width="2.6" />

      <path d="M120 106 Q140 124 130 144" fill="none" stroke="#1e293b" stroke-width="11.5" stroke-linecap="round" />
      <path d="M120 106 Q140 124 130 144" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="130" cy="146" r="7.2" fill="#facc15" stroke="#0f172a" stroke-width="2.6" />

      <!-- Thân robot đen viền vàng -->
      <rect x="41" y="94" width="78" height="68" rx="16" fill="url(#grokx-armor)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="52" y="105" width="56" height="46" rx="10" fill="#020617" stroke="#facc15" stroke-width="2.6" />

      <!-- Logo X nghiêng vàng trắng -->
      <path d="M68 113 L92 135 M92 113 L68 135" stroke="#f8fafc" stroke-width="4.5" stroke-linecap="round" />
      <path d="M71 113 L95 135" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" />
      <text x="80" y="147" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="7.4" font-weight="900">GRÔK-X</text>

      <!-- Cổ & Ăng-ten tia sét -->
      <rect x="69" y="84" width="22" height="12" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2.6" />
      <path d="M82 25 L75 13 L84 13 L78 2" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M82 25 L75 13 L84 13 L78 2" fill="none" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Tai robot vàng -->
      <rect x="33" y="45" width="11" height="24" rx="4" fill="url(#grokx-gold)" stroke="#0f172a" stroke-width="2.6" />
      <rect x="116" y="45" width="11" height="24" rx="4" fill="url(#grokx-gold)" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu robot đen ngầu -->
      <rect x="42" y="25" width="76" height="62" rx="17" fill="url(#grokx-armor)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="50" y="34" width="60" height="42" rx="10" fill="#020617" stroke="#facc15" stroke-width="2" />

      <!-- Biểu cảm -->
      <g id="ai_grokx-normal">
        <polygon points="56,47 74,51 58,56" fill="#facc15" />
        <polygon points="104,47 86,51 102,56" fill="#facc15" />
        <path d="M68 66 Q82 72 95 62" fill="none" stroke="#f8fafc" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="ai_grokx-shock" style="display:none;">
        <circle cx="64" cy="51" r="7" fill="#facc15" />
        <circle cx="64" cy="51" r="2.5" fill="#0f172a" />
        <circle cx="96" cy="51" r="7" fill="#facc15" />
        <circle cx="96" cy="51" r="2.5" fill="#0f172a" />
        <ellipse cx="80" cy="67" rx="8" ry="5" fill="#facc15" />
      </g>

      <g id="ai_grokx-troll" style="display:none;">
        <!-- Kính râm pixel ngầu -->
        <rect x="55" y="45" width="21" height="12" rx="3" fill="#facc15" stroke="#ffffff" stroke-width="1.5" />
        <rect x="84" y="45" width="21" height="12" rx="3" fill="#facc15" stroke="#ffffff" stroke-width="1.5" />
        <line x1="76" y1="50" x2="84" y2="50" stroke="#facc15" stroke-width="2.8" />
        <path d="M66 64 Q80 75 96 62" fill="none" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" />
      </g>
    </svg>
  `
};
