/**
 * Author Fox (Cáo Tác Giả / Anti-Tamper mascot) actor blueprint for TrollKit v2.
 */
export const authorFoxActor = {
  defaultPos: { left: '50%', bottom: '12%' },
  defaultSize: {
    width: 'clamp(150px, 16vw, 220px)',
    height: 'clamp(200px, 21vw, 290px)'
  },
  defaultZ: 60,
  defaultMood: 'smug',

  moods: {
    smug: { faceId: 'fox-smug', text: { vi: 'Á à! Bắt quả tang mở DevTools rồi nha bạn ơi 🦊🤡', en: 'Aha! Caught you opening DevTools red-handed 🦊🤡' } },
    caught: { faceId: 'fox-caught', text: { vi: 'Tưởng xoá đồ là qua được game của tui hả?! 🦊🚨', en: 'Think deleting elements gets you past my game?! 🦊🚨' } },
    rage: { faceId: 'fox-rage', text: { vi: 'ĐỪNG CÓ HÒNG HACK DEVTOOLS!! RESET MÀN NGAY!! 🦊🔥', en: 'DON\'T EVEN THINK ABOUT HACKING DEVTOOLS!! RESETTING LEVEL!! 🦊🔥' }, animClass: 'tk-rage' }
  },

  svg: `
    <svg viewBox="0 0 180 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng dưới chân -->
      <ellipse cx="92" cy="228" rx="44" ry="8" fill="rgba(0,0,0,0.26)" />

      <!-- Đuôi cáo trắng viền xanh dương bồng bềnh phía sau -->
      <g id="fox-tail">
        <path d="M64 166 C28 164, 14 140, 22 114 C30 124, 38 122, 46 116 C38 134, 48 144, 68 148 Z" fill="#0ea5e9" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
        <path d="M64 172 C24 176, 12 152, 22 122 C28 134, 38 134, 46 130 C44 144, 52 154, 70 156 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
        <path d="M22 122 C28 112, 38 112, 46 116 C36 122, 28 128, 22 122 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
      </g>

      <!-- Quần jean đen / xám đậm -->
      <path d="M62 162 L120 162 L124 214 L98 214 L92 184 L84 214 L58 214 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.8" stroke-linejoin="round" />
      <line x1="72" y1="170" x2="70" y2="210" stroke="#334155" stroke-width="2.2" stroke-linecap="round" />
      <line x1="110" y1="170" x2="112" y2="210" stroke="#334155" stroke-width="2.2" stroke-linecap="round" />

      <!-- Giày sneaker đỏ đô đế trắng -->
      <g id="fox-shoes">
        <!-- Chân trái -->
        <path d="M56 212 L84 212 L86 222 C86 225, 82 227, 76 227 L54 227 C50 227, 48 224, 50 220 Z" fill="#7f1d1d" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M50 223 L86 223 L85 227 L52 227 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="62" y1="215" x2="72" y2="215" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
        <line x1="60" y1="219" x2="71" y2="219" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
        <!-- Chân phải -->
        <path d="M98 212 L126 212 L132 220 C134 224, 132 227, 128 227 L102 227 C98 227, 96 225, 96 222 Z" fill="#7f1d1d" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M96 223 L132 223 L130 227 L98 227 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="110" y1="215" x2="120" y2="215" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
        <line x1="111" y1="219" x2="122" y2="219" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" />
      </g>

      <!-- Áo thun trắng bên trong -->
      <path d="M72 106 L110 106 L112 164 L70 164 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.2" />

      <!-- Áo khoác denim xanh dương mở khuy -->
      <path d="M52 106 Q70 98 82 106 L80 166 L54 164 Z" fill="#3b6998" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <path d="M130 106 Q112 98 100 106 L102 166 L128 164 Z" fill="#3b6998" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <!-- Khuy áo & đường may -->
      <circle cx="107" cy="130" r="2.2" fill="#0f172a" />
      <circle cx="107" cy="144" r="2.2" fill="#0f172a" />
      <circle cx="107" cy="157" r="2.2" fill="#0f172a" />
      <!-- Quai balo đen hai bên vai -->
      <path d="M62 104 L60 134 L67 136 L70 104 Z" fill="#0f172a" />
      <path d="M118 104 L120 134 L113 136 L110 104 Z" fill="#0f172a" />

      <!-- Tay trái chống nạnh (áo denim + cổ tay xanh nhạt + tay cáo trắng) -->
      <path d="M54 110 Q32 128 46 150" fill="none" stroke="#3b6998" stroke-width="18" stroke-linecap="round" />
      <path d="M54 110 Q32 128 46 150" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
      <rect x="36" y="140" width="17" height="10" rx="3" transform="rotate(-24 44 145)" fill="#7dd3fc" stroke="#0f172a" stroke-width="2.6" />
      <circle cx="50" cy="152" r="7.5" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />

      <!-- Tay phải giơ lên chỉ trỏ bắt quả tang -->
      <path d="M128 112 Q152 124 148 100" fill="none" stroke="#3b6998" stroke-width="18" stroke-linecap="round" />
      <path d="M128 112 Q152 124 148 100" fill="none" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
      <rect x="139" y="96" width="17" height="10" rx="3" transform="rotate(14 147 101)" fill="#7dd3fc" stroke="#0f172a" stroke-width="2.6" />
      <!-- Bàn tay cáo chỉ ngón tay -->
      <circle cx="149" cy="91" r="7.5" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />
      <path d="M150 85 L154 71" stroke="#f8fafc" stroke-width="6" stroke-linecap="round" />
      <path d="M150 85 L154 71" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />

      <!-- Khăn choàng caro xanh cyan - đen đặc trưng -->
      <g id="fox-scarf">
        <!-- Dải khăn thả xuống ngực + tua rua -->
        <path d="M74 112 L94 114 L90 156 L70 154 Z" fill="#06b6d4" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <!-- Họa tiết caro trên dải khăn -->
        <line x1="80" y1="113" x2="76" y2="154" stroke="#0f172a" stroke-width="2.4" />
        <line x1="87" y1="114" x2="83" y2="155" stroke="#0f172a" stroke-width="2.4" />
        <line x1="72" y1="126" x2="92" y2="128" stroke="#0f172a" stroke-width="2.4" />
        <line x1="71" y1="138" x2="91" y2="140" stroke="#0f172a" stroke-width="2.4" />
        <line x1="70" y1="149" x2="90" y2="151" stroke="#0f172a" stroke-width="2" />
        <!-- Tua rua khăn -->
        <line x1="72" y1="154" x2="71" y2="164" stroke="#0891b2" stroke-width="2.4" stroke-linecap="round" />
        <line x1="77" y1="155" x2="76" y2="165" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
        <line x1="82" y1="155" x2="81" y2="165" stroke="#0891b2" stroke-width="2.4" stroke-linecap="round" />
        <line x1="87" y1="156" x2="86" y2="165" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />

        <!-- Vòng khăn quấn cổ -->
        <path d="M60 98 Q92 108 122 96 Q126 112 114 122 Q90 128 66 118 Q56 110 60 98 Z" fill="#06b6d4" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round" />
        <path d="M64 106 Q92 115 119 104" fill="none" stroke="#0f172a" stroke-width="3" />
        <path d="M68 114 Q92 122 115 113" fill="none" stroke="#0891b2" stroke-width="2.6" />
        <line x1="78" y1="101" x2="72" y2="118" stroke="#0f172a" stroke-width="2.8" />
        <line x1="94" y1="103" x2="89" y2="123" stroke="#0f172a" stroke-width="2.8" />
        <line x1="110" y1="100" x2="105" y2="120" stroke="#0f172a" stroke-width="2.8" />
      </g>

      <!-- Tai cáo nhọn (viền xanh dương - trong trắng) -->
      <g id="fox-ears">
        <!-- Tai trái -->
        <path d="M58 46 L52 10 L82 32 Z" fill="#0284c7" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M60 42 L57 18 L76 34 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
        <!-- Sọc xanh cyan đặc trưng cạnh tai trái -->
        <path d="M54 38 Q44 50 50 64" fill="none" stroke="#0ea5e9" stroke-width="5.5" stroke-linecap="round" />
        <!-- Tai phải -->
        <path d="M104 32 L130 12 L124 48 Z" fill="#0284c7" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M108 34 L125 20 L121 44 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
      </g>

      <!-- Đầu cáo trắng + chỏm lông má -->
      <path d="M50 62 C48 28, 128 28, 128 62 C132 70, 138 78, 130 86 C122 98, 108 104, 90 104 C70 104, 56 96, 48 84 L42 78 L49 72 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.8" stroke-linejoin="round" />
      <!-- Lông má xù nhẹ -->
      <path d="M46 74 L38 79 L48 84" fill="#f8fafc" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />

      <!-- Mõm cáo + mũi đen -->
      <path d="M104 72 C122 72, 136 76, 135 83 C134 90, 120 93, 104 91" fill="#ffffff" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <ellipse cx="132" cy="77" rx="5.5" ry="4" fill="#0f172a" />
      <ellipse cx="131" cy="75.8" rx="1.6" ry="1" fill="#94a3b8" />

      <!-- Tóc mái trắng xù vuốt ngang -->
      <path d="M46 58 C44 36, 62 24, 86 24 C106 24, 126 32, 129 54 C118 46, 110 42, 104 49 C96 40, 82 38, 72 48 C64 42, 54 46, 46 58 Z" fill="#f1f5f9" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
      <path d="M68 32 Q86 28 102 38" fill="none" stroke="#cbd5e1" stroke-width="2.4" stroke-linecap="round" />

      <!-- Các biểu cảm khuôn mặt (mắt xanh băng + kính gọng đen) -->
      <g id="fox-smug">
        <!-- Mắt xanh cyan -->
        <ellipse cx="78" cy="65" rx="9" ry="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="80" cy="65" r="5" fill="#0ea5e9" />
        <circle cx="81" cy="65" r="2.6" fill="#0f172a" />
        <circle cx="78.5" cy="63" r="1.6" fill="#ffffff" />

        <ellipse cx="111" cy="65" rx="8.5" ry="7.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="113" cy="65" r="5" fill="#0ea5e9" />
        <circle cx="114" cy="65" r="2.6" fill="#0f172a" />
        <circle cx="111.5" cy="63" r="1.6" fill="#ffffff" />

        <!-- Lông mày nhướng kiểu biết tỏng -->
        <path d="M66 54 Q78 49 88 55" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" />
        <path d="M102 55 Q112 52 121 55" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round" />

        <!-- Kính gọng đen chữ nhật -->
        <rect x="65" y="57" width="26" height="16" rx="4" fill="rgba(224,242,254,0.28)" stroke="#0f172a" stroke-width="3" />
        <rect x="99" y="57" width="25" height="16" rx="4" fill="rgba(224,242,254,0.28)" stroke="#0f172a" stroke-width="3" />
        <line x1="91" y1="64" x2="99" y2="64" stroke="#0f172a" stroke-width="3" />
        <line x1="56" y1="62" x2="65" y2="63" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />

        <!-- Nụ cười nhếch mép tự tin -->
        <path d="M98 86 Q114 91 126 84" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>

      <g id="fox-caught" style="display:none;">
        <!-- Mắt sắc lẹm bắt quả tang -->
        <path d="M69 65 Q78 58 87 65 Q78 72 69 65 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="80" cy="65" r="4.2" fill="#0ea5e9" />
        <circle cx="81" cy="65" r="2.2" fill="#0f172a" />
        <circle cx="79" cy="63.5" r="1.4" fill="#ffffff" />

        <path d="M102 65 Q111 58 120 65 Q111 72 102 65 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="113" cy="65" r="4.2" fill="#0ea5e9" />
        <circle cx="114" cy="65" r="2.2" fill="#0f172a" />
        <circle cx="112" cy="63.5" r="1.4" fill="#ffffff" />

        <path d="M67 52 L89 57" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M122 52 L100 57" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />

        <!-- Kính gọng đen lóe sáng -->
        <rect x="65" y="57" width="26" height="16" rx="4" fill="rgba(56,189,248,0.22)" stroke="#0f172a" stroke-width="3" />
        <rect x="99" y="57" width="25" height="16" rx="4" fill="rgba(56,189,248,0.22)" stroke="#0f172a" stroke-width="3" />
        <line x1="91" y1="64" x2="99" y2="64" stroke="#0f172a" stroke-width="3" />
        <line x1="70" y1="60" x2="77" y2="70" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />
        <line x1="104" y1="60" x2="111" y2="70" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" />

        <!-- Cười nhe răng troll -->
        <path d="M96 84 Q112 94 127 83 Q112 90 96 84 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
      </g>

      <g id="fox-rage" style="display:none;">
        <ellipse cx="78" cy="65" rx="9" ry="7.5" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="80" cy="65" r="4.5" fill="#0284c7" />
        <circle cx="80" cy="65" r="2" fill="#0f172a" />

        <ellipse cx="111" cy="65" rx="8.5" ry="7.5" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="113" cy="65" r="4.5" fill="#0284c7" />
        <circle cx="113" cy="65" r="2" fill="#0f172a" />

        <path d="M65 50 L89 58" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />
        <path d="M123 50 L100 58" stroke="#0f172a" stroke-width="3.6" stroke-linecap="round" />

        <rect x="65" y="57" width="26" height="16" rx="4" fill="rgba(14,165,233,0.22)" stroke="#0f172a" stroke-width="3" />
        <rect x="99" y="57" width="25" height="16" rx="4" fill="rgba(14,165,233,0.22)" stroke="#0f172a" stroke-width="3" />
        <line x1="91" y1="64" x2="99" y2="64" stroke="#0f172a" stroke-width="3" />

        <ellipse cx="112" cy="87" rx="11" ry="6" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
      </g>
    </svg>
  `
};
