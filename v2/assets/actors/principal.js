/**
 * Principal (Thầy Hiệu Trưởng) actor blueprint for TrollKit v2.
 */
export const principalActor = {
  defaultPos: { left: '66%', bottom: '13%' },
  defaultSize: {
    width: 'clamp(130px, 13vw, 185px)',
    height: 'clamp(180px, 18vw, 255px)'
  },
  defaultZ: 11,
  defaultMood: 'strict',

  moods: {
    strict: { faceId: 'boss-strict', text: { vi: 'Trò Tèo! Mấy giờ rồi?!', en: 'Tèo! Do you know what time it is?!' }, headColor: '#fed7aa' },
    rage: { faceId: 'boss-rage', text: { vi: 'VÀO PHÒNG HỘI ĐỒNG NGAY!!', en: 'TO THE PRINCIPAL\'S OFFICE NOW!!' }, animClass: 'tk-rage', headColor: '#fca5a5' },
    troll: { faceId: 'boss-troll', text: { vi: 'Đóng cổng rồi, về ngủ đi em 🤡', en: 'Gate\'s closed, go back to bed kid 🤡' }, headColor: '#fed7aa' },
    dizzy: { faceId: 'boss-dizzy', text: { vi: 'Ơ... sao nó vào được hay vậy?!', en: 'Wait... how did he get in?!' }, headColor: '#fed7aa' }
  },

  onMoodChange(el, moodKey, cfg) {
    const head = el.querySelector('#boss-head');
    if (head && cfg.headColor) {
      head.setAttribute('fill', cfg.headColor);
    }
  },

  svg: `
    <svg viewBox="0 0 180 250" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="90" cy="238" rx="46" ry="9" fill="rgba(0,0,0,0.28)" />

      <!-- Chân & Giày tây -->
      <rect x="64" y="182" width="18" height="48" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
      <rect x="98" y="182" width="18" height="48" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
      <ellipse cx="70" cy="232" rx="16" ry="7" fill="#0f172a" />
      <ellipse cx="110" cy="232" rx="16" ry="7" fill="#0f172a" />

      <!-- Áo vest Hiệu trưởng -->
      <path d="M44 106 Q90 96 136 106 L132 190 L48 190 Z" fill="#334155" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
      <polygon points="72,102 90,145 108,102" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5" />
      <path d="M85 106 L95 106 L97 148 L90 158 L83 148 Z" fill="#b91c1c" stroke="#0f172a" stroke-width="2.5" />
      <rect x="102" y="124" width="24" height="10" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="2" />

      <!-- Tay chống nạnh & Tay cầm thước gỗ -->
      <path d="M46 112 Q22 135 48 154" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="round" />
      <path d="M46 112 Q22 135 48 154" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="48" cy="154" r="7" fill="#fed7aa" stroke="#0f172a" stroke-width="3" />

      <path d="M134 112 Q156 128 144 146" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="round" />
      <path d="M134 112 Q156 128 144 146" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
      <rect x="140" y="76" width="10" height="86" rx="2" transform="rotate(14 145 119)" fill="#d97706" stroke="#0f172a" stroke-width="3" />
      <circle cx="144" cy="146" r="7" fill="#fed7aa" stroke="#0f172a" stroke-width="3" />

      <!-- Đầu hói & Tóc hai bên -->
      <path id="boss-head" d="M52 54 C52 16, 128 16, 128 54 C128 88, 114 104, 90 104 C66 104, 52 88, 52 54 Z" fill="#fed7aa" stroke="#0f172a" stroke-width="4" />
      <circle cx="50" cy="64" r="8" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <circle cx="130" cy="64" r="8" fill="#fdba74" stroke="#0f172a" stroke-width="3" />
      <path d="M50 56 C44 40, 52 32, 60 38 C56 46, 56 54, 54 60 Z" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
      <path d="M130 56 C136 40, 128 32, 120 38 C124 46, 124 54, 126 60 Z" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
      <path d="M84 26 L88 30 L94 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" />

      <!-- Ria mép -->
      <path d="M72 78 Q90 71 108 78 Q98 83 90 79 Q82 83 72 78 Z" fill="#334155" stroke="#0f172a" stroke-width="2.2" />

      <!-- Các biểu cảm -->
      <g id="boss-strict">
        <rect x="59" y="50" width="26" height="16" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
        <rect x="95" y="50" width="26" height="16" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
        <line x1="85" y1="57" x2="95" y2="57" stroke="#0f172a" stroke-width="3" />
        <line x1="64" y1="53" x2="72" y2="63" stroke="#ffffff" stroke-width="3" />
        <line x1="100" y1="53" x2="108" y2="63" stroke="#ffffff" stroke-width="3" />
        <path d="M58 43 L82 48" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
        <path d="M122 43 L98 48" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
        <path d="M76 89 L104 89" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
      </g>

      <g id="boss-rage" style="display:none;">
        <rect x="59" y="50" width="26" height="16" rx="3" fill="#fef2f2" stroke="#0f172a" stroke-width="3" />
        <circle cx="72" cy="58" r="4.5" fill="#dc2626" />
        <rect x="95" y="50" width="26" height="16" rx="3" fill="#fef2f2" stroke="#0f172a" stroke-width="3" />
        <circle cx="108" cy="58" r="4.5" fill="#dc2626" />
        <line x1="85" y1="57" x2="95" y2="57" stroke="#0f172a" stroke-width="3" />
        <path d="M56 38 L84 49" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <path d="M124 38 L96 49" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <ellipse cx="90" cy="91" rx="14" ry="8" fill="#7f1d1d" stroke="#0f172a" stroke-width="3" />
        <path d="M108 32 L113 37 L108 42 M116 32 L111 37 L116 42" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />
      </g>

      <g id="boss-troll" style="display:none;">
        <path d="M62 54 Q72 48 82 54" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <path d="M98 54 Q108 48 118 54" fill="none" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" />
        <rect x="59" y="58" width="26" height="14" rx="3" fill="rgba(255,255,255,0.4)" stroke="#0f172a" stroke-width="2.5" />
        <rect x="95" y="58" width="26" height="14" rx="3" fill="rgba(255,255,255,0.4)" stroke="#0f172a" stroke-width="2.5" />
        <line x1="85" y1="64" x2="95" y2="64" stroke="#0f172a" stroke-width="2.5" />
        <path d="M70 84 Q90 100 110 84 Q98 95 70 84 Z" fill="#fff" stroke="#0f172a" stroke-width="2.8" />
      </g>

      <g id="boss-dizzy" style="display:none;">
        <circle cx="72" cy="58" r="10" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <path d="M72 58 m-5,0 a5,5 0 1,0 10,0 a3,3 0 1,0 -6,0" fill="none" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="108" cy="58" r="10" fill="#fff" stroke="#0f172a" stroke-width="3" />
        <path d="M108 58 m-5,0 a5,5 0 1,0 10,0 a3,3 0 1,0 -6,0" fill="none" stroke="#0f172a" stroke-width="2.5" />
        <rect x="59" y="54" width="26" height="15" rx="3" transform="rotate(-12 72 60)" fill="rgba(255,255,255,0.3)" stroke="#0f172a" stroke-width="2.5" />
        <rect x="95" y="56" width="26" height="15" rx="3" transform="rotate(8 108 62)" fill="rgba(255,255,255,0.3)" stroke="#0f172a" stroke-width="2.5" />
        <path d="M75 91 Q85 84 92 91 Q100 96 106 88" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
      </g>
    </svg>
  `
};
