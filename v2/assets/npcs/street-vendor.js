export const id = "street_vendor";

export const template = {
  defaultText: { vi: 'Xiên bẩn nóng hổi vừa thổi vừa ăn đây!', en: 'Piping hot street skewers right here!' },
  moods: {
    normal: { faceId: 'street_vendor-normal', text: { vi: 'Xiên bẩn nóng hổi vừa thổi vừa ăn đây!', en: 'Piping hot street skewers right here!' } },
    shock: { faceId: 'street_vendor-shock', text: { vi: 'Ối giời ơi! Công an tới hả?! Để cô dọn gánh lẹ!!', en: 'Oh heavens! Is that the police?! Let me pack my stall fast!!' } },
    troll: { faceId: 'street_vendor-troll', text: { vi: 'Mua 5 xiên cô chỉ đường trèo tường bao uy tín luôn 🤡', en: 'Buy 5 skewers and I\'ll show you the best wall-climbing spot 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 180 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Bóng đổ dưới chân -->
      <ellipse cx="88" cy="208" rx="56" ry="8" fill="rgba(0,0,0,0.24)" />

      <!-- Đòn gánh tre vắt ngang vai -->
      <path d="M12 104 Q72 86 156 106" fill="none" stroke="#0f172a" stroke-width="9" stroke-linecap="round" />
      <path d="M12 104 Q72 86 156 106" fill="none" stroke="#d97706" stroke-width="4.5" stroke-linecap="round" />
      <!-- Dây quang gánh treo mẹt xiên -->
      <line x1="146" y1="105" x2="122" y2="137" stroke="#78350f" stroke-width="2.2" />
      <line x1="146" y1="105" x2="162" y2="137" stroke="#78350f" stroke-width="2.2" />

      <!-- Quần lụa đen & Dép lê xanh -->
      <rect x="46" y="150" width="19" height="48" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <rect x="74" y="150" width="19" height="48" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
      <ellipse cx="54" cy="200" rx="13.5" ry="5.8" fill="#38bdf8" stroke="#0f172a" stroke-width="2.6" />
      <path d="M49 199 L54 196 L59 199" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" />
      <ellipse cx="84" cy="200" rx="13.5" ry="5.8" fill="#38bdf8" stroke="#0f172a" stroke-width="2.6" />
      <path d="M79 199 L84 196 L89 199" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-linecap="round" />

      <!-- Áo bà ba tím nhạt chi tiết -->
      <path d="M35 96 Q69 87 103 96 L99 155 L39 155 Z" fill="#c084fc" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <!-- Hàng nút áo bà ba & hai túi dưới -->
      <line x1="69" y1="95" x2="69" y2="152" stroke="#7e22ce" stroke-width="2.2" />
      <circle cx="69" cy="105" r="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.2" />
      <circle cx="69" cy="116" r="2" fill="#ffffff" stroke="#0f172a" stroke-width="1.2" />
      <rect x="43" y="136" width="17" height="14" rx="3" fill="#a855f7" stroke="#0f172a" stroke-width="2.2" />
      <rect x="78" y="136" width="17" height="14" rx="3" fill="#a855f7" stroke="#0f172a" stroke-width="2.2" />
      <!-- Tạp dề buộc ngang eo -->
      <path d="M47 124 L91 124 L94 160 L44 160 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <rect x="58" y="134" width="22" height="14" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="2" />

      <!-- Tay trái & Tay phải đỡ mẹt xiên -->
      <path d="M36 102 Q18 122 28 140" fill="none" stroke="#c084fc" stroke-width="11" stroke-linecap="round" />
      <path d="M36 102 Q18 122 28 140" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <circle cx="29" cy="141" r="6" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <path d="M102 102 Q122 117 119 135" fill="none" stroke="#c084fc" stroke-width="11" stroke-linecap="round" />
      <path d="M102 102 Q122 117 119 135" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <circle cx="119" cy="136" r="6" fill="#fed7aa" stroke="#0f172a" stroke-width="2.6" />

      <!-- Mẹt tre đan đầy ắp xiên bẩn & chén tương ớt -->
      <g>
        <ellipse cx="142" cy="141" rx="31" ry="13" fill="#d97706" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="142" cy="139" rx="26" ry="9" fill="#f59e0b" stroke="#92400e" stroke-width="1.8" />
        <!-- Xiên 1 -->
        <line x1="125" y1="138" x2="129" y2="110" stroke="#78350f" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="128" cy="115" r="5" fill="#ef4444" stroke="#0f172a" stroke-width="2" />
        <circle cx="127" cy="124" r="5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
        <circle cx="126" cy="133" r="4.8" fill="#fb923c" stroke="#0f172a" stroke-width="2" />
        <!-- Xiên 2 -->
        <line x1="142" y1="139" x2="146" y2="109" stroke="#78350f" stroke-width="2.8" stroke-linecap="round" />
        <circle cx="145" cy="114" r="5" fill="#f97316" stroke="#0f172a" stroke-width="2" />
        <circle cx="144" cy="123" r="5" fill="#ef4444" stroke="#0f172a" stroke-width="2" />
        <circle cx="143" cy="132" r="4.8" fill="#fde047" stroke="#0f172a" stroke-width="2" />
        <!-- Chén tương ớt đỏ -->
        <ellipse cx="158" cy="136" rx="7" ry="4" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
      </g>

      <!-- Đầu, Tai & Tóc búi thấp -->
      <circle cx="42" cy="70" r="9" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="40" cy="61" r="6.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <circle cx="98" cy="61" r="6.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.8" />
      <path d="M40 57 C40 27, 98 27, 98 57 C98 81, 87 94, 69 94 C51 94, 40 81, 40 57 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />
      <!-- Má hồng -->
      <ellipse cx="51" cy="69" rx="5" ry="3" fill="#fda4af" opacity="0.6" />
      <ellipse cx="87" cy="69" rx="5" ry="3" fill="#fda4af" opacity="0.6" />

      <!-- Quai nón lụa tím dưới cằm -->
      <path d="M43 49 Q47 93 69 96 Q91 93 95 49" fill="none" stroke="#9333ea" stroke-width="3" stroke-linecap="round" />

      <!-- Nón lá Việt Nam chi tiết với gân lá & vòng cước -->
      <polygon points="18,50 69,11 120,50" fill="#fde047" stroke="#0f172a" stroke-width="3.6" stroke-linejoin="round" />
      <line x1="69" y1="13" x2="42" y2="49" stroke="#ca8a04" stroke-width="1.8" />
      <line x1="69" y1="13" x2="69" y2="49" stroke="#ca8a04" stroke-width="1.8" />
      <line x1="69" y1="13" x2="96" y2="49" stroke="#ca8a04" stroke-width="1.8" />
      <path d="M43 31 Q69 36 95 31" fill="none" stroke="#ca8a04" stroke-width="1.8" />
      <path d="M30 41 Q69 47 108 41" fill="none" stroke="#ca8a04" stroke-width="1.8" />

      <!-- Biểu cảm 1: Bình thường (Tươi cười rao hàng) -->
      <g id="street_vendor-normal">
        <circle cx="57" cy="61" r="6.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="58.5" cy="61" r="2.8" fill="#0f172a" />
        <circle cx="81" cy="61" r="6.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="82.5" cy="61" r="2.8" fill="#0f172a" />
        <path d="M56 76 Q69 86 82 76" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <!-- Biểu cảm 2: Sốc -->
      <g id="street_vendor-shock" style="display:none;">
        <circle cx="57" cy="60" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="57" cy="60" r="2.2" fill="#0f172a" />
        <circle cx="81" cy="60" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="81" cy="60" r="2.2" fill="#0f172a" />
        <path d="M93 52 Q98 58 93 63 Q88 58 93 52 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <ellipse cx="69" cy="80" rx="8.5" ry="9" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="69" cy="84.5" rx="4.6" ry="3" fill="#f87171" />
      </g>

      <!-- Biểu cảm 3: Troll -->
      <g id="street_vendor-troll" style="display:none;">
        <path d="M48 60 Q57 54 66 60 Q57 64 48 60 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="59" cy="59.5" r="2.3" fill="#0f172a" />
        <path d="M72 60 Q81 54 90 60 Q81 64 72 60 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="83" cy="59.5" r="2.3" fill="#0f172a" />
        <path d="M53 73 Q69 90 85 72 Q76 84 53 73 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <line x1="62" y1="75" x2="62" y2="82" stroke="#0f172a" stroke-width="1.8" />
        <line x1="69" y1="76" x2="69" y2="83" stroke="#0f172a" stroke-width="1.8" />
        <line x1="76" y1="75" x2="76" y2="82" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
