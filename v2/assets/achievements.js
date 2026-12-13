/**
 * Achievement definitions for Tèo Đi Học Trễ (TrollKit v2) with placeholder SVGs.
 */
export const ACHIEVEMENTS = [
  {
    id: 'mukbang_director',
    levelId: 'level_31',
    hidden: false,
    name: {
      vi: 'Đạo Diễn Mukbang Triệu View',
      en: 'Million-View Mukbang Director'
    },
    unlockedDesc: {
      vi: 'Ép Thầy mukbang xiên bẩn trên sóng LIVE, giúp Thầy tiên phong chạy vào toilet. 🌶️🚽',
      en: 'Made the Principal mukbang street skewers on LIVE, sending him sprinting to the toilet. 🌶️🚽'
    },
    lockedDesc: {
      vi: 'Kịch bản livestream cay xè hơn ở Màn 31...',
      en: 'A much spicier livestream script in Level 31...'
    },
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <line x1="12" y1="52" x2="50" y2="14" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
        <circle cx="26" cy="38" r="7" fill="#dc2626" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="35" cy="29" r="7" fill="#f97316" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="44" cy="20" r="6" fill="#ef4444" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M47 10c4 2 6 6 3 10-4-1-5-5-3-10Z" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
      </svg>
    `
  },
  {
    id: 'empty_repo_push',
    levelId: 'level_43',
    hidden: false,
    name: {
      vi: 'Thánh Push Production',
      en: 'Push Straight to Prod'
    },
    unlockedDesc: {
      vi: 'Chưa cherry-pick commit nào đã tự tin push thẳng con XE 404 trống trơn tới cổng trường. 🚚💨',
      en: 'Pushed straight to prod with zero cherry-picks, rolling an empty 404 chassis right to the gate. 🚚💨'
    },
    lockedDesc: {
      vi: 'Dev thực thụ không bao giờ đọc Git Graph trước khi push...',
      en: 'Real devs never read the Git Graph before pushing...'
    },
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="22" width="32" height="20" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" stroke-dasharray="4 3"/>
        <path d="M40 28h11l5 7v7H40V28Z" fill="#38bdf8" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="19" cy="45" r="5" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="47" cy="45" r="5" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
        <text x="24" y="36" text-anchor="middle" font-size="11" font-weight="900" fill="#dc2626">404</text>
      </svg>
    `
  },
  {
    id: 'sunday_trespasser',
    levelId: 'level_45',
    hidden: false,
    name: {
      vi: 'Thánh Hiếu Học Chủ Nhật',
      en: 'Sunday Scholar'
    },
    unlockedDesc: {
      vi: 'Trường nghỉ Chủ Nhật vẫn cố trèo tường vào học để rồi bị Bác Bảo Vệ bấm nút gọi phụ huynh. 🧗☎️',
      en: 'Climbed the school wall on a Sunday just to get reported to your parents by the guard. 🧗☎️'
    },
    lockedDesc: {
      vi: 'Chỉ những kẻ rảnh rỗi mới đi trèo tường vào ngày nghỉ...',
      en: 'Only someone with way too much free time climbs a school wall on a Sunday...'
    },
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="44" height="40" rx="6" fill="#fff" stroke="#0f172a" stroke-width="3"/>
        <rect x="10" y="14" width="44" height="13" rx="5" fill="#ef4444" stroke="#0f172a" stroke-width="3"/>
        <text x="32" y="24" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">SUN</text>
        <text x="32" y="45" text-anchor="middle" font-size="18" font-weight="900" fill="#0f172a">🧗</text>
      </svg>
    `
  },
  {
    id: 'ninja_lead_grazer',
    levelId: 'level_67',
    hidden: false,
    name: {
      vi: 'Chiến Thần Sượt Đầu Xe',
      en: 'Ninja Lead Graze God'
    },
    unlockedDesc: {
      vi: 'Bật Ultra Instinct sượt đầu 20 chiếc Ninja Lead trong 60 giây mà vẫn lành lặn vào lớp. 🛵⚡',
      en: 'Activated Ultra Instinct to graze 20 Ninja Leads in 60 seconds and still make it to class in one piece. 🛵⚡'
    },
    lockedDesc: {
      vi: 'Đứng yên trên vỉa hè không đủ chỉ tiêu đâu, tự lao đầu ra giữa ổ đi chợ mà né...',
      en: "Standing on the sidewalk won't hit the quota—jump into traffic and start grazing..."
    },
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <circle cx="19" cy="44" r="7" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="46" cy="44" r="7" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M16 40h16l7-14h8l-4 14h6" fill="none" stroke="#db2777" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M29 10l-6 11h6l-4 10 11-13h-6l5-8Z" fill="#fde047" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
      </svg>
    `
  },
  {
    id: 'visual_novel_simper',
    levelId: 'level_65',
    hidden: false,
    name: {
      vi: 'Con Nghiện Visual Novel',
      en: 'Visual Novel Addict'
    },
    unlockedDesc: {
      vi: 'Kiên trì bấm thử sạch cả 6 câu thoại sến súa từ tỏ tình với Thầy tới nhận làm Kiếm Sĩ Dị Giới để ăn thước đủ bộ. 🌸📏',
      en: 'Dutifully clicked through all 6 cringe dialogue options—from flirting with the Principal to claiming to be a sealed Isekai Swordsman—just to collect every ruler slap. 🌸📏'
    },
    lockedDesc: {
      vi: 'Mở khóa toàn bộ 6 nhánh thoại "định mệnh" trong Màn 65. 🌸',
      en: 'Unlock all 6 "fateful" dialogue branches in Level 65. 🌸'
    },
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 50S12 37 12 23a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 14-20 27-20 27Z" fill="#f472b6" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <rect x="34" y="14" width="10" height="36" rx="2" transform="rotate(28 39 32)" fill="#fde047" stroke="#0f172a" stroke-width="2.5"/>
      </svg>
    `
  },
  {
    id: 'hair_transplant_surgeon',
    levelId: 'level_35',
    hidden: true,
    name: {
      vi: 'Chuyên Gia Cấy Tóc',
      en: 'Hair Transplant Surgeon'
    },
    unlockedDesc: {
      vi: 'Nhặt cọng tóc dính trên màn hình (mà bạn tưởng tóc rụng thật) đem cấy thẳng lên đầu hói của Thầy Hiệu Trưởng. 💇‍♂️👴',
      en: "Picked the stray hair off your screen (admit it, you tried to wipe it) and transplanted it straight onto the Principal's bald head. 💇‍♂️👴"
    },
    lockedDesc: {
      vi: 'Màn hình hơi bẩn thì phải... lau thử xem rồi tính.',
      en: 'Your screen looks a little dusty... try wiping it off first.'
    },
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="37" r="18" fill="#fed7aa" stroke="#0f172a" stroke-width="3"/>
        <path d="M25 27c2-3 6-3 8 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M32 19c-2-7 3-11 7-12" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="26" cy="38" r="2.2" fill="#0f172a"/>
        <circle cx="38" cy="38" r="2.2" fill="#0f172a"/>
        <path d="M27 45q5 3 10 0" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `
  },
  {
    id: 'fnf_rhythm_god',
    levelId: 'level_77',
    hidden: false,
    name: {
      vi: 'Ngón Tay Vàng Cổng Trường',
      en: 'Arrow-Key Rhythm God'
    },
    unlockedDesc: {
      vi: 'Không thèm rút loa Bảo Vệ, dùng 4 phím mũi tên cổ đại gánh trọn 1 phút Mod Spam Ballistic Thước Gỗ khiến Thầy Hiệu Trưởng hoang mang mở cổng luôn! 🎤🔥',
      en: 'Ignored the Speaker Plug and cleared the full 1-minute Ballistic Ruler Spam Mod using only vintage Arrow Keys, leaving the Principal too shook to lock the gate! 🎤🔥'
    },
    lockedDesc: {
      vi: 'Rút loa Bảo Vệ thì dễ rồi... nhưng có ai đủ trình bấm Mũi Tên qua hết 1 phút Mod Spam ở Màn 77 không? 🎤🔥',
      en: 'Unplugging the Guard’s speaker is easy... but can anyone actually clear the full 1-minute Spam Mod in Level 77?! 🎤🔥'
    },
    svg: `
      <svg viewBox="0 0 64 64" width="48" height="48" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="34" r="21" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
        <path d="M13 24C16 11 48 11 51 24Z" fill="#ef4444" stroke="#0f172a" stroke-width="3"/>
        <path d="M43 20l13 3-2 5-12-3Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="28" y="34" width="8" height="17" rx="3" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="32" cy="31" r="7.5" fill="#fde047" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M12 42l5-5v10ZM52 42l-5-5v10Z" fill="#38bdf8" stroke="#0f172a" stroke-width="1.8"/>
      </svg>
    `
  }
];
