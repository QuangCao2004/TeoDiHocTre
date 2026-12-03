export const id = "civic_teacher";

export const template = {
  defaultText: { vi: 'Đi học đúng giờ là công dân tốt!', en: 'Arriving on time makes a model citizen!' },
  moods: {
    normal: { faceId: 'civic_teacher-normal', text: { vi: 'Đi học đúng giờ là công dân tốt!', en: 'Arriving on time makes a model citizen!' } },
    shock: { faceId: 'civic_teacher-shock', text: { vi: 'Vi phạm nội quy công khai trước mặt cô luôn hả?!', en: 'Breaking school rules right in front of me?!' } },
    troll: { faceId: 'civic_teacher-troll', text: { vi: 'Chép phạt 100 lần bài Đạo đức nhé em 🤡', en: 'Copy the Ethics chapter 100 times as punishment 🤡' } }
  },
  svg: `
    <svg viewBox="0 0 150 220" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="75" cy="209" rx="39" ry="8" fill="rgba(0,0,0,0.24)" />

      <!-- Chân & Giày công sở -->
      <path d="M62 188 L60 204" stroke="#fed7aa" stroke-width="9" stroke-linecap="round" />
      <path d="M88 188 L90 204" stroke="#fed7aa" stroke-width="9" stroke-linecap="round" />
      <ellipse cx="59" cy="206" rx="11.5" ry="4.8" fill="#0f172a" />
      <ellipse cx="91" cy="206" rx="11.5" ry="4.8" fill="#0f172a" />

      <!-- Váy công sở & Thắt lưng -->
      <polygon points="50,141 100,141 106,193 44,193" fill="#1e293b" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round" />
      <line x1="75" y1="168" x2="75" y2="192" stroke="#334155" stroke-width="2" />
      <rect x="49" y="138" width="52" height="7" rx="2" fill="#0f172a" />
      <rect x="70" y="137" width="10" height="9" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.8" />

      <!-- Áo sơ mi công sở xanh ngọc -->
      <path d="M47 93 Q75 86 103 93 L100 140 L50 140 Z" fill="#14b8a6" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round" />
      <polygon points="62,90 75,106 88,90" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
      <circle cx="75" cy="114" r="2" fill="#0f172a" />
      <circle cx="75" cy="124" r="2" fill="#0f172a" />
      <circle cx="75" cy="133" r="2" fill="#0f172a" />
      <!-- Bảng tên giáo viên -->
      <rect x="82" y="108" width="14" height="8" rx="2" fill="#fef08a" stroke="#0f172a" stroke-width="1.8" />

      <!-- Tay trái cầm sách GDCD -->
      <path d="M47 98 Q28 118 39 138" fill="none" stroke="#14b8a6" stroke-width="11.5" stroke-linecap="round" />
      <path d="M47 98 Q28 118 39 138" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <rect x="17" y="122" width="30" height="36" rx="3.5" fill="#fef08a" stroke="#0f172a" stroke-width="2.8" />
      <rect x="17" y="122" width="6" height="36" rx="2" fill="#f59e0b" stroke="#0f172a" stroke-width="2.2" />
      <text x="35" y="144" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900">GDCD</text>
      <circle cx="40" cy="140" r="5.5" fill="#fed7aa" stroke="#0f172a" stroke-width="2.4" />

      <!-- Tay phải cầm thước chỉ bảng -->
      <path d="M103 98 Q122 116 112 136" fill="none" stroke="#14b8a6" stroke-width="11.5" stroke-linecap="round" />
      <path d="M103 98 Q122 116 112 136" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      <rect x="115" y="76" width="6.5" height="72" rx="3" transform="rotate(16 118 112)" fill="#d97706" stroke="#0f172a" stroke-width="2.6" />
      <circle cx="111" cy="136" r="5.5" fill="#fed7aa" stroke="#0f172a" stroke-width="2.4" />

      <!-- Tóc búi, Tai & Đầu -->
      <circle cx="75" cy="19" r="13" fill="#334155" stroke="#0f172a" stroke-width="3" />
      <path d="M62 24 Q75 29 88 24" fill="none" stroke="#2dd4bf" stroke-width="4" stroke-linecap="round" />
      <circle cx="44" cy="58" r="6" fill="#fdba74" stroke="#0f172a" stroke-width="2.6" />
      <circle cx="106" cy="58" r="6" fill="#fdba74" stroke="#0f172a" stroke-width="2.6" />
      <circle cx="75" cy="55" r="31" fill="#fed7aa" stroke="#0f172a" stroke-width="3.5" />
      <ellipse cx="53" cy="65" rx="4.5" ry="2.5" fill="#fda4af" opacity="0.65" />
      <ellipse cx="97" cy="65" rx="4.5" ry="2.5" fill="#fda4af" opacity="0.65" />
      <path d="M43 47 C45 18, 105 18, 107 47 C93 34, 81 39, 75 32 C69 39, 57 34, 43 47 Z" fill="#334155" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
      <path d="M58 27 Q75 23 92 27" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />

      <!-- Các biểu cảm -->
      <g id="civic_teacher-normal">
        <circle cx="62" cy="54" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="63" cy="54" r="3" fill="#0f172a" />
        <circle cx="64.2" cy="52.6" r="1.1" fill="#ffffff" />
        <circle cx="88" cy="54" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" />
        <circle cx="89" cy="54" r="3" fill="#0f172a" />
        <circle cx="90.2" cy="52.6" r="1.1" fill="#ffffff" />
        <path d="M55 44 Q62 40 69 44" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <path d="M81 44 Q88 40 95 44" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
        <path d="M64 72 Q75 79 86 72" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      </g>

      <g id="civic_teacher-shock" style="display:none;">
        <circle cx="62" cy="54" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="62" cy="54" r="2.2" fill="#0f172a" />
        <circle cx="88" cy="54" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="88" cy="54" r="2.2" fill="#0f172a" />
        <path d="M100 40 Q104 47 100 51 Q96 47 100 40 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="75" cy="74" rx="8" ry="9" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="75" cy="78.5" rx="4.5" ry="2.8" fill="#f87171" />
      </g>

      <g id="civic_teacher-troll" style="display:none;">
        <path d="M54 53 Q62 47 70 53 Q62 57 54 53 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="63" cy="52.5" r="2.3" fill="#0f172a" />
        <path d="M80 53 Q88 47 96 53 Q88 57 80 53 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="89" cy="52.5" r="2.3" fill="#0f172a" />
        <path d="M59 68 Q75 83 91 67 Q83 78 59 68 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
        <line x1="70" y1="70" x2="70" y2="77" stroke="#0f172a" stroke-width="1.8" />
        <line x1="80" y1="70" x2="80" y2="77" stroke="#0f172a" stroke-width="1.8" />
      </g>
    </svg>
  `
};
