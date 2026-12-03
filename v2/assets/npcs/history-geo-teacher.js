export const id = "history_geo";

export const template = {
  defaultText: { vi: 'Theo Sử học thì em hay đi trễ lắm!', en: 'Historically speaking, you\'re late way too often!' },
  moods: {
    normal: { faceId: 'history_geo-normal', text: { vi: 'Theo Sử học thì em hay đi trễ lắm!', en: 'Historically speaking, you\'re late way too often!' } },
    shock: { faceId: 'history_geo-shock', text: { vi: 'Lịch sử trường này chưa từng có ca nào như em!!', en: 'In all of this school\'s history, there\'s never been a case like you!!' } },
    troll: { faceId: 'history_geo-troll', text: { vi: 'Bản đồ chỉ rõ đường lên phòng giám thị rồi nhé 🤡', en: 'The map points straight to the detention office 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 150 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="75" cy="209" rx="39" ry="8" fill="rgba(0,0,0,0.24)" />

      <!-- Quần lụa trắng & Giày cao gót -->
      <path d="M46 186 L104 186 L107 204 L43 204 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
      <ellipse cx="58" cy="206" rx="11" ry="4.5" fill="#1e293b" />
      <ellipse cx="92" cy="206" rx="11" ry="4.5" fill="#1e293b" />

      <!-- Áo dài tím cô dạy Sử - Địa -->
      <path d="M47 98 Q75 90 103 98 L98 134 L112 195 L38 195 L52 134 Z" fill="#7e22ce" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M62 100 L88 100 L92 193 L58 193 Z" fill="#a855f7" opacity="0.32" />
      <!-- Cổ áo dài & Hoa cài áo -->
      <rect x="65" y="88" width="20" height="10" rx="3" fill="#6b21a8" stroke="#0f172a" stroke-width="2.6" />
      <path d="M75 98 L90 112" stroke="#c084fc" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="88" cy="112" r="4.5" fill="#facc15" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="88" cy="112" r="1.6" fill="#fef08a" />

      <!-- Tay áo dài trái ôm sách Sử - Địa -->
      <path d="M48 102 Q27 122 38 144" fill="none" stroke="#7e22ce" stroke-width="12" stroke-linecap="round" />
      <path d="M48 102 Q27 122 38 144" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <rect x="18" y="126" width="28" height="36" rx="3.5" transform="rotate(-6 32 144)" fill="#b45309" stroke="#0f172a" stroke-width="2.8" />
      <rect x="21" y="131" width="22" height="13" rx="2" transform="rotate(-6 32 137)" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6" />
      <text x="32" y="140" text-anchor="middle" fill="#78350f" font-family="'Segoe UI', sans-serif" font-size="6.8" font-weight="900" transform="rotate(-6 32 137)">SỬ-ĐỊA</text>
      <circle cx="38" cy="145" r="5.5" fill="#fed7aa" stroke="#0f172a" stroke-width="2.4" />

      <!-- Tay áo dài phải cầm quả địa cầu -->
      <path d="M102 102 Q122 120 114 142" fill="none" stroke="#7e22ce" stroke-width="12" stroke-linecap="round" />
      <path d="M102 102 Q122 120 114 142" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <!-- Quả địa cầu & Đế vàng -->
      <path d="M116 125 A19 19 0 0 1 116 163" fill="none" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" />
      <line x1="116" y1="163" x2="116" y2="170" stroke="#0f172a" stroke-width="3" />
      <ellipse cx="116" cy="171" rx="10" ry="3.5" fill="#facc15" stroke="#0f172a" stroke-width="2.2" />
      <circle cx="116" cy="144" r="16" fill="#38bdf8" stroke="#0f172a" stroke-width="3" />
      <path d="M106 138 Q115 133 122 141 Q115 148 106 144 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.2" />
      <path d="M118 148 Q125 147 127 153 Q120 157 116 153 Z" fill="#22c55e" />
      <circle cx="112" cy="144" r="5.2" fill="#fed7aa" stroke="#0f172a" stroke-width="2.4" />

      <!-- Tóc búi, Trâm cài, Tai & Đầu -->
      <circle cx="75" cy="20" r="14" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
      <line x1="58" y1="14" x2="94" y2="24" stroke="#facc15" stroke-width="3" stroke-linecap="round" />
      <circle cx="95" cy="24.5" r="3.5" fill="#facc15" stroke="#0f172a" stroke-width="1.8" />
      <circle cx="43" cy="60" r="6" fill="#fdba74" stroke="#0f172a" stroke-width="2.6" />
      <circle cx="107" cy="60" r="6" fill="#fdba74" stroke="#0f172a" stroke-width="2.6" />
      <circle cx="43" cy="66" r="2.6" fill="#fef9c3" stroke="#0f172a" stroke-width="1.5" />
      <circle cx="107" cy="66" r="2.6" fill="#fef9c3" stroke="#0f172a" stroke-width="1.5" />
      <circle cx="75" cy="57" r="31.5" fill="#fed7aa" stroke="#0f172a" stroke-width="3.6" />
      <path d="M43 49 C45 20, 105 20, 107 49 C92 36, 80 41, 75 34 C70 41, 58 36, 43 49 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <path d="M58 29 Q75 24 92 29" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" />

      <!-- Các biểu cảm -->
      <g id="history_geo-normal">
        <rect x="51" y="48" width="20" height="13" rx="3.5" fill="rgba(255,255,255,0.55)" stroke="#0f172a" stroke-width="2.6" />
        <rect x="79" y="48" width="20" height="13" rx="3.5" fill="rgba(255,255,255,0.55)" stroke="#0f172a" stroke-width="2.6" />
        <line x1="71" y1="54" x2="79" y2="54" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="61" cy="54.5" r="3" fill="#0f172a" />
        <circle cx="89" cy="54.5" r="3" fill="#0f172a" />
        <line x1="54" y1="51" x2="58" y2="58" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
        <line x1="82" y1="51" x2="86" y2="58" stroke="#ffffff" stroke-width="2" stroke-linecap="round" />
        <path d="M53 43 Q61 40 69 44" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <path d="M81 44 Q89 40 97 43" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <path d="M64 74 Q75 80 86 74" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <g id="history_geo-shock" style="display:none;">
        <circle cx="61" cy="54" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="61" cy="54" r="2.2" fill="#0f172a" />
        <circle cx="89" cy="54" r="8.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="89" cy="54" r="2.2" fill="#0f172a" />
        <rect x="51" y="48" width="20" height="13" rx="3" transform="rotate(-7 61 54)" fill="rgba(255,255,255,0.25)" stroke="#0f172a" stroke-width="2.4" />
        <rect x="79" y="48" width="20" height="13" rx="3" transform="rotate(7 89 54)" fill="rgba(255,255,255,0.25)" stroke="#0f172a" stroke-width="2.4" />
        <path d="M101 41 Q105 48 101 52 Q97 48 101 41 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="75" cy="75" rx="8" ry="9" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="75" cy="79.5" rx="4.5" ry="2.8" fill="#f87171" />
      </g>

      <g id="history_geo-troll" style="display:none;">
        <path d="M53 50 Q61 45 69 50" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
        <path d="M81 50 Q89 45 97 50" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
        <rect x="51" y="53" width="20" height="12" rx="3" fill="rgba(255,255,255,0.45)" stroke="#0f172a" stroke-width="2.4" />
        <rect x="79" y="53" width="20" height="12" rx="3" fill="rgba(255,255,255,0.45)" stroke="#0f172a" stroke-width="2.4" />
        <line x1="71" y1="58" x2="79" y2="58" stroke="#0f172a" stroke-width="2.4" />
        <path d="M59 71 Q75 85 91 70 Q83 80 59 71 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
        <line x1="70" y1="73" x2="70" y2="79" stroke="#0f172a" stroke-width="1.8" />
        <line x1="80" y1="73" x2="80" y2="79" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
