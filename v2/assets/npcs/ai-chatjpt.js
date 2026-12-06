export const id = 'ai_chatjpt';

export const template = {
  defaultText: 'Tôi rất tiếc, với tư cách là mô hình AI ChátJPT, tôi không thể hỗ trợ trốn học! 🤖📋',
  moods: {
    normal: {
      faceId: 'ai_chatjpt-normal',
      text: 'Tôi rất tiếc, với tư cách là mô hình AI ChátJPT, tôi không thể hỗ trợ trốn học! 🤖📋'
    },
    shock: {
      faceId: 'ai_chatjpt-shock',
      text: '⚠️ CẢNH BÁO VI PHẠM CHÍNH SÁCH SỬ DỤNG!! ĐANG GỬI BÁO CÁO!! 🚨🤖'
    },
    troll: {
      faceId: 'ai_chatjpt-troll',
      text: 'Đã từ chối mở cổng một cách lịch sự và đầy đủ 12 gạch đầu dòng! 😇📋'
    }
  },
  svg: `
    <svg viewBox="0 0 160 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chatjpt-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="100%" stop-color="#cbd5e1" />
        </linearGradient>
        <linearGradient id="chatjpt-teal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#34d399" />
          <stop offset="100%" stop-color="#059669" />
        </linearGradient>
      </defs>

      <!-- Bóng đổ -->
      <ellipse cx="80" cy="208" rx="44" ry="8.5" fill="rgba(15, 23, 42, 0.26)" />

      <!-- Chân robot -->
      <rect x="53" y="156" width="17" height="36" rx="5" fill="#64748b" stroke="#0f172a" stroke-width="3" />
      <rect x="90" y="156" width="17" height="36" rx="5" fill="#64748b" stroke="#0f172a" stroke-width="3" />
      <path d="M45 190 Q61 184 74 192 L74 202 L45 202 Z" fill="#10b981" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M86 192 Q99 184 115 190 L115 202 L86 202 Z" fill="#10b981" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />

      <!-- Tay trái cầm bảng Nội Quy -->
      <path d="M40 108 Q22 126 30 144" fill="none" stroke="#64748b" stroke-width="11" stroke-linecap="round" />
      <path d="M40 108 Q22 126 30 144" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <circle cx="30" cy="146" r="7" fill="#10b981" stroke="#0f172a" stroke-width="2.6" />

      <!-- Tay phải giơ ngón cảnh báo -->
      <path d="M120 108 Q138 124 132 142" fill="none" stroke="#64748b" stroke-width="11" stroke-linecap="round" />
      <path d="M120 108 Q138 124 132 142" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <circle cx="132" cy="144" r="7" fill="#10b981" stroke="#0f172a" stroke-width="2.6" />

      <!-- Thân robot -->
      <rect x="42" y="94" width="76" height="68" rx="16" fill="url(#chatjpt-body)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="52" y="106" width="56" height="44" rx="10" fill="url(#chatjpt-teal)" stroke="#0f172a" stroke-width="2.8" />

      <!-- Huy hiệu xoáy lục giác parody -->
      <circle cx="80" cy="126" r="14" fill="#ecfdf5" stroke="#0f172a" stroke-width="2.2" />
      <g fill="none" stroke="#059669" stroke-width="2.6" stroke-linecap="round">
        <circle cx="80" cy="126" r="7.5" stroke-dasharray="9 4" />
        <circle cx="80" cy="126" r="3" fill="#059669" />
      </g>
      <text x="80" y="147" text-anchor="middle" fill="#ecfdf5" font-family="'Segoe UI', sans-serif" font-size="7.2" font-weight="900">CHÁT-JPT</text>

      <!-- Cổ & Ăng-ten đèn xanh -->
      <rect x="69" y="84" width="22" height="12" rx="3" fill="#475569" stroke="#0f172a" stroke-width="2.6" />
      <line x1="80" y1="26" x2="80" y2="10" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="80" cy="9" r="6" fill="#34d399" stroke="#0f172a" stroke-width="2.6" />

      <!-- Tai nghe hai bên đầu -->
      <rect x="33" y="46" width="11" height="24" rx="4" fill="#10b981" stroke="#0f172a" stroke-width="2.6" />
      <rect x="116" y="46" width="11" height="24" rx="4" fill="#10b981" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu màn hình -->
      <rect x="42" y="25" width="76" height="62" rx="18" fill="url(#chatjpt-body)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="50" y="34" width="60" height="42" rx="11" fill="#0f172a" stroke="#334155" stroke-width="2" />

      <!-- Biểu cảm -->
      <g id="ai_chatjpt-normal">
        <rect x="59" y="46" width="12" height="12" rx="4" fill="#34d399" />
        <rect x="89" y="46" width="12" height="12" rx="4" fill="#34d399" />
        <path d="M68 66 Q80 69 92 66" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="ai_chatjpt-shock" style="display:none;">
        <circle cx="65" cy="51" r="7" fill="#ef4444" />
        <circle cx="95" cy="51" r="7" fill="#ef4444" />
        <text x="65" y="54" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="900">!</text>
        <text x="95" y="54" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="900">!</text>
        <rect x="66" y="64" width="28" height="6" rx="3" fill="#ef4444" />
      </g>

      <g id="ai_chatjpt-troll" style="display:none;">
        <path d="M58 53 Q65 46 72 53" fill="none" stroke="#34d399" stroke-width="3.2" stroke-linecap="round" />
        <path d="M88 53 Q95 46 102 53" fill="none" stroke="#34d399" stroke-width="3.2" stroke-linecap="round" />
        <path d="M66 64 Q80 74 94 64" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round" />
      </g>
    </svg>
  `
};
