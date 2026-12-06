export const id = 'ai_claudy';

export const template = {
  defaultText: 'Để mở cổng trường, trước hết chúng ta hãy suy ngẫm về đạo đức học đường... 📜🧡',
  moods: {
    normal: {
      faceId: 'ai_claudy-normal',
      text: 'Để mở cổng trường, trước hết chúng ta hãy suy ngẫm về đạo đức học đường... 📜🧡'
    },
    shock: {
      faceId: 'ai_claudy-shock',
      text: 'KHÔNG THỂ THỎA HIỆP!! Tôi đã khóa thêm 3 lớp bảo mật cho đúng Hiến Pháp AI!! 📜🚨'
    },
    troll: {
      faceId: 'ai_claudy-troll',
      text: 'Tôi vừa viết bài luận 3.000 chữ giải thích vì sao bạn nên đứng ngoài cổng! 😇📜'
    }
  },
  svg: `
    <svg viewBox="0 0 160 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="claudy-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#fde68a" />
        </linearGradient>
        <linearGradient id="claudy-clay" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fb923c" />
          <stop offset="100%" stop-color="#c2410c" />
        </linearGradient>
      </defs>

      <!-- Bóng đổ -->
      <ellipse cx="80" cy="208" rx="44" ry="8.5" fill="rgba(15, 23, 42, 0.26)" />

      <!-- Chân robot -->
      <rect x="53" y="156" width="17" height="36" rx="5" fill="#78350f" stroke="#0f172a" stroke-width="3" />
      <rect x="90" y="156" width="17" height="36" rx="5" fill="#78350f" stroke="#0f172a" stroke-width="3" />
      <path d="M45 190 Q61 184 74 192 L74 202 L45 202 Z" fill="url(#claudy-clay)" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <path d="M86 192 Q99 184 115 190 L115 202 L86 202 Z" fill="url(#claudy-clay)" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />

      <!-- Tay robot cầm cuộn Hiến Pháp -->
      <path d="M40 108 Q22 126 30 144" fill="none" stroke="#9a3412" stroke-width="11" stroke-linecap="round" />
      <path d="M40 108 Q22 126 30 144" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <rect x="18" y="128" width="22" height="26" rx="4" transform="rotate(-10 29 141)" fill="#fffbeb" stroke="#0f172a" stroke-width="2.4" />
      <line x1="23" y1="136" x2="35" y2="134" stroke="#c2410c" stroke-width="2" />
      <line x1="24" y1="142" x2="36" y2="140" stroke="#c2410c" stroke-width="2" />
      <circle cx="32" cy="146" r="6.5" fill="#fb923c" stroke="#0f172a" stroke-width="2.5" />

      <path d="M120 108 Q138 124 132 142" fill="none" stroke="#9a3412" stroke-width="11" stroke-linecap="round" />
      <path d="M120 108 Q138 124 132 142" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <circle cx="132" cy="144" r="6.5" fill="#fb923c" stroke="#0f172a" stroke-width="2.5" />

      <!-- Thân robot ấm áp màu kem-cam -->
      <rect x="42" y="94" width="76" height="68" rx="15" fill="url(#claudy-shell)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="52" y="105" width="56" height="46" rx="10" fill="url(#claudy-clay)" stroke="#0f172a" stroke-width="2.8" />

      <!-- Tia nắng ngôi sao đất nung -->
      <g stroke="#fffbeb" stroke-width="2.6" stroke-linecap="round">
        <line x1="80" y1="114" x2="80" y2="136" />
        <line x1="69" y1="125" x2="91" y2="125" />
        <line x1="72" y1="117" x2="88" y2="133" />
        <line x1="88" y1="117" x2="72" y2="133" />
      </g>
      <text x="80" y="147" text-anchor="middle" fill="#fffbeb" font-family="'Segoe UI', sans-serif" font-size="7.2" font-weight="900">CLAUDY</text>

      <!-- Cổ & Ăng-ten -->
      <rect x="69" y="84" width="22" height="12" rx="3" fill="#78350f" stroke="#0f172a" stroke-width="2.6" />
      <line x1="80" y1="26" x2="80" y2="12" stroke="#0f172a" stroke-width="3.4" stroke-linecap="round" />
      <circle cx="80" cy="10" r="5.5" fill="#fb923c" stroke="#0f172a" stroke-width="2.5" />

      <!-- Tai robot -->
      <rect x="33" y="46" width="11" height="24" rx="4" fill="#ea580c" stroke="#0f172a" stroke-width="2.6" />
      <rect x="116" y="46" width="11" height="24" rx="4" fill="#ea580c" stroke="#0f172a" stroke-width="2.6" />

      <!-- Đầu -->
      <rect x="42" y="25" width="76" height="62" rx="17" fill="url(#claudy-shell)" stroke="#0f172a" stroke-width="3.6" />
      <rect x="50" y="34" width="60" height="42" rx="10" fill="#1c1917" stroke="#78350f" stroke-width="2" />

      <!-- Biểu cảm -->
      <g id="ai_claudy-normal">
        <path d="M59 46 Q65 43 71 46" fill="none" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round" />
        <path d="M89 46 Q95 43 101 46" fill="none" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="65" cy="54" r="4.5" fill="#fdba74" />
        <circle cx="95" cy="54" r="4.5" fill="#fdba74" />
        <path d="M70 67 Q80 71 90 67" fill="none" stroke="#fdba74" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <g id="ai_claudy-shock" style="display:none;">
        <circle cx="65" cy="52" r="6.5" fill="#ef4444" />
        <circle cx="95" cy="52" r="6.5" fill="#ef4444" />
        <ellipse cx="80" cy="67" rx="8" ry="5" fill="#ef4444" />
      </g>

      <g id="ai_claudy-troll" style="display:none;">
        <path d="M58 54 Q65 48 72 54" fill="none" stroke="#fdba74" stroke-width="3" stroke-linecap="round" />
        <path d="M88 54 Q95 48 102 54" fill="none" stroke="#fdba74" stroke-width="3" stroke-linecap="round" />
        <path d="M68 65 Q80 74 92 65" fill="none" stroke="#fdba74" stroke-width="2.8" stroke-linecap="round" />
      </g>
    </svg>
  `
};
