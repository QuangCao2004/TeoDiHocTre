export const id = 'ai_geminy';

export const template = {
  defaultText: 'Geminy có cửa sổ ngữ cảnh 1.000.000 token! Đưa tui xem cổng phát, tui quét sạch log từ đầu năm tới giờ ✨📊',
  moods: {
    normal: {
      faceId: 'ai_geminy-normal',
      text: 'Geminy có cửa sổ ngữ cảnh 1.000.000 token! Đưa tui xem cổng phát, tui quét sạch log từ đầu năm tới giờ ✨📊'
    },
    shock: {
      faceId: 'ai_geminy-shock',
      text: 'PHÁT HIỆN 57 LẦN VI PHẠM LỊCH SỬ!! Đã xuất báo cáo tổng hợp gửi Phòng Thi Đua!! 📊🚨✨'
    },
    troll: {
      faceId: 'ai_geminy-troll',
      text: 'Cổng thì chưa mở, nhưng hồ sơ 57 màn đi trễ của bạn vừa được audit xong trong 0.3 giây rồi đó! ✨📊'
    }
  },
  svg: `
    <svg viewBox="0 0 160 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="geminy-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="52%" stop-color="#6366f1" />
          <stop offset="100%" stop-color="#c084fc" />
        </linearGradient>
        <linearGradient id="geminy-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#eff6ff" />
          <stop offset="100%" stop-color="#bfdbfe" />
        </linearGradient>
      </defs>

      <!-- Bóng đổ -->
      <ellipse cx="80" cy="208" rx="44" ry="8.5" fill="rgba(15, 23, 42, 0.26)" />

      <!-- Chân robot -->
      <rect x="54" y="156" width="16" height="36" rx="5" fill="#475569" stroke="#0f172a" stroke-width="3" />
      <rect x="90" y="156" width="16" height="36" rx="5" fill="#475569" stroke="#0f172a" stroke-width="3" />
      <path d="M46 190 Q62 184 74 192 L74 202 L46 202 Z" fill="url(#geminy-grad)" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M86 192 Q98 184 114 190 L114 202 L86 202 Z" fill="url(#geminy-grad)" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />

      <!-- Tay robot -->
      <path d="M41 108 Q22 122 30 142" fill="none" stroke="#6366f1" stroke-width="11" stroke-linecap="round" />
      <path d="M41 108 Q22 122 30 142" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <circle cx="30" cy="144" r="7" fill="#38bdf8" stroke="#0f172a" stroke-width="2.6" />

      <path d="M119 108 Q138 122 130 142" fill="none" stroke="#6366f1" stroke-width="11" stroke-linecap="round" />
      <path d="M119 108 Q138 122 130 142" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <circle cx="130" cy="144" r="7" fill="#c084fc" stroke="#0f172a" stroke-width="2.6" />

      <!-- Thân robot bo tròn kiểu tương lai -->
      <rect x="42" y="94" width="76" height="68" rx="20" fill="url(#geminy-shell)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="52" y="105" width="56" height="46" rx="12" fill="url(#geminy-grad)" stroke="#0f172a" stroke-width="2.8" />

      <!-- Ngôi sao 4 cánh lấp lánh -->
      <path d="M80 112 Q82 124 94 126 Q82 128 80 140 Q78 128 66 126 Q78 124 80 112 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
      <text x="80" y="148" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="7.4" font-weight="900">GEMINY</text>

      <!-- Cổ & Ăng-ten sao -->
      <rect x="69" y="84" width="22" height="12" rx="3" fill="#475569" stroke="#0f172a" stroke-width="2.6" />
      <line x1="80" y1="26" x2="80" y2="13" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      <path d="M80 2 Q82 9 89 11 Q82 13 80 20 Q78 13 71 11 Q78 9 80 2 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />

      <!-- Ốp tai gradient -->
      <rect x="33" y="45" width="11" height="24" rx="5" fill="url(#geminy-grad)" stroke="#0f172a" stroke-width="2.6" />
      <rect x="116" y="45" width="11" height="24" rx="5" fill="url(#geminy-grad)" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu bo tròn + mặt kính xanh thẫm -->
      <rect x="42" y="25" width="76" height="62" rx="22" fill="url(#geminy-shell)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="50" y="34" width="60" height="42" rx="14" fill="#0f172a" stroke="#6366f1" stroke-width="2" />

      <!-- Biểu cảm -->
      <g id="ai_geminy-normal">
        <path d="M64 44 Q66 51 72 52 Q66 53 64 60 Q62 53 56 52 Q62 51 64 44 Z" fill="#38bdf8" />
        <path d="M96 44 Q98 51 104 52 Q98 53 96 60 Q94 53 88 52 Q94 51 96 44 Z" fill="#c084fc" />
        <path d="M69 66 Q80 73 91 66" fill="none" stroke="#7dd3fc" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <g id="ai_geminy-shock" style="display:none;">
        <circle cx="64" cy="51" r="7" fill="none" stroke="#38bdf8" stroke-width="2.8" />
        <circle cx="64" cy="51" r="2.5" fill="#f43f5e" />
        <circle cx="96" cy="51" r="7" fill="none" stroke="#c084fc" stroke-width="2.8" />
        <circle cx="96" cy="51" r="2.5" fill="#f43f5e" />
        <path d="M66 67 Q73 62 80 67 Q87 72 94 67" fill="none" stroke="#f43f5e" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <g id="ai_geminy-troll" style="display:none;">
        <path d="M57 52 Q64 45 71 52" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" />
        <path d="M89 52 Q96 45 103 52" fill="none" stroke="#c084fc" stroke-width="3" stroke-linecap="round" />
        <path d="M66 64 Q80 75 94 64" fill="none" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round" />
      </g>
    </svg>
  `
};
