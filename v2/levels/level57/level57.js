import { createRoadCrossingController } from '../../assets/roadCrossingGame.js';
import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createSceneSwitchBtn } from '../../shared/ui.js';

export const level57 = {
  id: 'level_57',
  styles: [new URL('./level57.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 57: Cổng Mở Toang Rồi?!',
    en: 'Level 57: Wide Open Today?!'
  },
  hint: {
    vi: 'Cổng trường mở toang mà chẳng thấy Thầy đâu! Dễ thế thật à... hay lại có biến? 🤔🤡',
    en: 'The school gate is wide open and the Principal is nowhere in sight! Free win... or a trap? 🤔🤡'
  },
  hints: [
    {
      vi: 'Coi chừng 2 cái bẫy liên hoàn: (1) Thấy cổng mở mà bước vô luôn là Thầy Hiệu Trưởng phóng xe tới đúng giờ vàng bắt tại trận! (2) Bấm sang đường đối diện thì giữa vạch vàng có Ninja Lead đua tốc độ bàn thờ! Hãy sang Phố Cổng Trường tìm đồng minh.',
      en: 'Watch out for two traps: (1) Walking into the open gate gets you caught by the Principal arriving right on schedule! (2) Crossing the street runs straight into a Ninja Lead racing ON the yellow divider line! Head to School Street for help.'
    },
    {
      vi: 'Trên Phố Cổng Trường, A Kiệt đang buồn vì thiếu drama triệu view! Hãy nhặt Giấy A4 ở xấp dưới đất, nhét vào Máy Photocopy để in Tờ Rơi Xiên Bẩn 0Đ rồi đưa cho A Kiệt.',
      en: 'On School Street, A Jie needs a 1M-view viral stunt! Grab A4 Paper from the stack, feed it into the Photocopier to print 0-Dong Skewer Flyers, and hand them to A Jie.'
    },
    {
      text: {
        vi: '1) Sang Phố Cổng Trường, nhặt Giấy A4 rồi in ở Máy Photocopy thành Tờ Rơi Xiên Bẩn 0Đ.\n2) Đưa Tờ Rơi cho A Kiệt để rủ ảnh ra mặt đường.\n3) Quay về Cổng Trước, chọn A Kiệt thả xuống mép đường trước cổng để gây kẹt xe chặn Thầy Hiệu Trưởng.\n4) Bấm thẳng vào Cổng Trường mở sẵn để vào lớp!',
        en: '1) On School Street, grab A4 Paper and use it on the Photocopier to print 0-Dong Skewer Flyers.\n2) Give the Flyers to A Jie to recruit him.\n3) Return to the Front Gate and use A Jie on the road curb to cause a massive traffic jam.\n4) Walk straight through the wide-open Gate while the Principal is stuck in traffic!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.inCrossing) {
          return [{ el: '#m41-btn-back', label: ctx.L('↩️ Quay lại Cổng Trường đi — vạch vàng có bẫy!', '↩️ Back to Gate — yellow line is a trap!') }];
        }

        if (s.inJamView) {
          return [{ el: '#m57-jam-back-btn', label: ctx.L('↩️ Đường kẹt cứng rồi — về Cổng Trường bước vô thôi!', '↩️ Total gridlock — return to the Gate and walk in!') }];
        }

        if (!s.jamActive) {
          if (!inv.has('to_roi') && !inv.has('a_kiet')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
            }
            if (!inv.has('giay_a4')) {
              return [{ el: '#paper-stack', label: ctx.L('1️⃣ Nhặt xấp Giấy A4', '1️⃣ Grab A4 Paper') }];
            }
            return [{ el: '#photocopier', label: ctx.L('1️⃣ Dùng Giấy A4 in Tờ Rơi!', '1️⃣ Print Flyers on Photocopier!') }];
          }

          if (inv.has('to_roi') && !inv.has('a_kiet')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố Cổng Trường', '2️⃣ Go to School Street') }];
            }
            return [{ el: s.vloggerEl, label: ctx.L('2️⃣ Đưa Tờ Rơi cho A Kiệt!', '2️⃣ Give Flyers to A Jie!') }];
          }

          if (inv.has('a_kiet')) {
            if (s.currentScene !== 'front') {
              return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Quay về Cổng Trước', '3️⃣ Return to Front Gate') }];
            }
            return [{ el: '#m57-street-curb', label: ctx.L('3️⃣ Thả A Kiệt ra mặt đường gây kẹt xe!', '3️⃣ Drop A Jie on curb for gridlock!') }];
          }
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Về Cổng Trước ngay!', '4️⃣ Back to Front Gate!') }];
        }
        return [{ el: '#gate-doors', label: ctx.L('4️⃣ Thầy kẹt xe rồi — bước vào cổng ngay!', '4️⃣ Principal is stuck — enter the gate!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ủa khoan... cổng mở toang sẵn mà không thấy Thầy Hiệu Trưởng đâu?! Hôm nay hên thế nhờ? 🤔',
        en: 'Wait what... the gate is wide open and the Principal is nowhere around?! Am I actually lucky today? 🤔'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street' | 'jam'
    let inCrossing = false;
    let inJamView = false;
    let busy = false;
    let jamActive = false;
    let jamBonkBusy = false;
    let jamToken = 0;
    let jamComplaintIdx = 0;
    let tookPaper = false;
    let printedFlyer = false;
    let recruitedVlogger = false;
    let guardIdx = 0;
    let vloggerIdx = 0;
    let vendorIdx = 0;

    // Cổng mở sẵn ngay từ đầu và không có Thầy Hiệu Trưởng ở trường
    ctx.scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:14 (TRỄ!)', '⏰ 07:14 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 27/04/20XX', 'Mon, 27/04/20XX')
    });

    // Spawn Thầy Hiệu Trưởng (ẩn lúc đầu — chỉ phóng xe tới khi Tèo định bước vô cổng!)
    const principal = ctx.spawn('principal', {
      left: '66%',
      bottom: '13%',
      zIndex: 13,
      mood: 'strict',
      speech: ''
    });
    principal.setVisible(false);

    // Spawn Cô Xiên Bẩn & A Kiệt trên Phố Cổng Trường (ẩn khi ở Cổng Trước)
    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    vendor.setVisible(false);

    const vlogger = ctx.spawn('cn_vlogger', {
      left: '55%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(108px, 10.8vw, 152px)',
      height: 'clamp(148px, 14.8vw, 208px)',
      mood: 'normal',
      speech: ''
    });
    vlogger.setVisible(false);

    ctx.state.getHintState = () => ({
      currentScene,
      inCrossing,
      inJamView,
      jamActive,
      vloggerEl: vlogger.el
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Vùng thả A Kiệt, xe Thầy Hiệu Trưởng, cutscene kẹt xe, nút chuyển cảnh
    // ---------------------------------------------------------------------
    const streetCurbEl = document.createElement('div');
    streetCurbEl.id = 'm57-street-curb';
    streetCurbEl.title = L('Mép đường trước cổng trường', 'Road curb in front of the gate');
    ctx.overlay(streetCurbEl);

    // Vùng bấm khoảng trống giữa hai cánh cổng đang mở toang
    const gateEntryEl = document.createElement('div');
    gateEntryEl.id = 'm57-gate-entry';
    gateEntryEl.setAttribute('role', 'button');
    gateEntryEl.setAttribute('aria-label', L('Bước vào cổng trường', 'Enter school gate'));
    ctx.overlay(gateEntryEl);

    const scooterEl = document.createElement('div');
    scooterEl.id = 'm57-principal-scooter';
    scooterEl.innerHTML = `
      <svg viewBox="0 0 240 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="m57-moto-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ef4444" />
            <stop offset="65%" stop-color="#dc2626" />
            <stop offset="100%" stop-color="#991b1b" />
          </linearGradient>
          <linearGradient id="m57-moto-beam" x1="0" y1="0.5" x2="1" y2="0.5">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.72" />
            <stop offset="100%" stop-color="#fef08a" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- Bóng đổ mặt đường & vệt tốc độ -->
        <ellipse cx="118" cy="137" rx="88" ry="8.5" fill="rgba(15, 23, 42, 0.3)" />
        <g stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.78">
          <line x1="6" y1="74" x2="36" y2="74" />
          <line x1="2" y1="90" x2="28" y2="90" />
          <line x1="12" y1="106" x2="40" y2="106" />
        </g>

        <!-- Luồng ánh sáng đèn pha -->
        <polygon points="195,58 238,44 238,84 195,68" fill="url(#m57-moto-beam)" />

        <!-- Bánh sau chi tiết (lốp, vành 5 chấu, đĩa phanh) -->
        <g id="m57-rear-wheel">
          <circle cx="56" cy="112" r="24" fill="#1e293b" stroke="#0f172a" stroke-width="4" />
          <circle cx="56" cy="112" r="15.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="56" cy="112" r="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8" />
          <g stroke="#475569" stroke-width="2.4" stroke-linecap="round">
            <line x1="56" y1="97" x2="56" y2="127" />
            <line x1="41" y1="112" x2="71" y2="112" />
            <line x1="45" y1="101" x2="67" y2="123" />
          </g>
          <circle cx="56" cy="112" r="5" fill="#334155" stroke="#0f172a" stroke-width="2" />
        </g>

        <!-- Bánh trước chi tiết (lốp, vành, phanh đĩa & ngàm đỏ) -->
        <g id="m57-front-wheel">
          <circle cx="182" cy="112" r="24" fill="#1e293b" stroke="#0f172a" stroke-width="4" />
          <circle cx="182" cy="112" r="15.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="182" cy="112" r="11" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8" />
          <g stroke="#475569" stroke-width="2.4" stroke-linecap="round">
            <line x1="182" y1="97" x2="182" y2="127" />
            <line x1="167" y1="112" x2="197" y2="112" />
            <line x1="171" y1="101" x2="193" y2="123" />
          </g>
          <circle cx="182" cy="112" r="8" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="3 2" />
          <rect x="171" y="99" width="7" height="9" rx="2" fill="#dc2626" stroke="#0f172a" stroke-width="1.6" />
          <circle cx="182" cy="112" r="4.8" fill="#334155" stroke="#0f172a" stroke-width="2" />
        </g>

        <!-- Lốc máy, chân chống & giảm xóc sau -->
        <rect x="78" y="96" width="38" height="20" rx="5" fill="#475569" stroke="#0f172a" stroke-width="3" />
        <circle cx="90" cy="106" r="5" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8" />
        <line x1="102" y1="101" x2="110" y2="101" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
        <line x1="102" y1="107" x2="110" y2="107" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
        <path d="M114 116 L104 134 L112 134" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Phuộc lò xo sau -->
        <line x1="60" y1="106" x2="73" y2="82" stroke="#0f172a" stroke-width="7" stroke-linecap="round" />
        <line x1="60" y1="106" x2="73" y2="82" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round" />
        <path d="M62 101 L68 97 M64 95 L70 91 M66 89 L72 85" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round" />

        <!-- Ống xả inox + ốp chống bỏng -->
        <path d="M96 116 L76 117 L34 106 L30 116 L76 124 L98 122 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <rect x="38" y="109" width="38" height="8" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <line x1="44" y1="113" x2="70" y2="113" stroke="#cbd5e1" stroke-width="1.8" stroke-linecap="round" />

        <!-- Chắn bùn trước-sau & biển số xe 07:15 -->
        <path d="M31 94 Q48 80 72 88" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round" />
        <path d="M31 94 Q48 80 72 88" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round" />
        <rect x="20" y="90" width="22" height="14" rx="2.5" transform="rotate(-12 31 97)" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2" />
        <text x="31" y="99.5" text-anchor="middle" transform="rotate(-12 31 97)" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="6.8" font-weight="900">07:15</text>

        <!-- Phuộc trước & dè chắn bùn trước -->
        <line x1="162" y1="54" x2="181" y2="110" stroke="#0f172a" stroke-width="8.5" stroke-linecap="round" />
        <line x1="162" y1="54" x2="181" y2="110" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round" />
        <path d="M161 92 Q184 78 202 95" fill="url(#m57-moto-body)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />

        <!-- Sàn để chân & khung thân xe tay ga đỏ bóng -->
        <path d="M40 72 Q58 63 106 69 L120 97 L154 96 L158 52 L176 52 Q188 74 176 96 L156 105 L108 106 L82 96 L44 92 Z" fill="url(#m57-moto-body)" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <rect x="108" y="94" width="44" height="10" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2.5" />
        <!-- Đường chỉ sáng trang trí yếm xe & logo THCS -->
        <path d="M52 80 Q82 78 104 84" fill="none" stroke="#fca5a5" stroke-width="2.5" stroke-linecap="round" />
        <path d="M166 58 Q174 74 166 90" fill="none" stroke="#facc15" stroke-width="2.8" stroke-linecap="round" />
        <rect x="64" y="75" width="28" height="9" rx="2" fill="#0f172a" />
        <text x="78" y="81.8" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="6.2" font-weight="900">THCS</text>

        <!-- Đèn hậu đỏ + xi-nhan cam + tay dắt sau -->
        <path d="M36 73 L46 72 L46 82 L37 81 Z" fill="#ef4444" stroke="#0f172a" stroke-width="2" />
        <circle cx="42" cy="84" r="2.8" fill="#f59e0b" stroke="#0f172a" stroke-width="1.5" />
        <path d="M36 69 Q42 59 58 63" fill="none" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round" />
        <path d="M36 69 Q42 59 58 63" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" />

        <!-- Yên xe da 2 tầng có đường chỉ may -->
        <path d="M48 66 Q76 55 114 63 Q118 68 112 72 L48 72 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M56 66 Q80 61 106 66" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3" />

        <!-- Thước gỗ Hiệu Trưởng gài bên hông yên sau -->
        <rect x="44" y="64" width="38" height="6" rx="1.5" transform="rotate(-8 63 67)" fill="#d97706" stroke="#0f172a" stroke-width="2" />

        <!-- Đầu xe, kính chắn gió, đèn pha, ghi đông & gương chiếu hậu -->
        <path d="M156 54 L164 36 L184 42 L188 58 L162 58 Z" fill="url(#m57-moto-body)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round" />
        <path d="M170 36 Q180 24 188 38 Z" fill="#bae6fd" opacity="0.82" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
        <ellipse cx="187" cy="54" rx="6.5" ry="9" fill="#fef08a" stroke="#0f172a" stroke-width="2.6" />
        <ellipse cx="188" cy="52" rx="2.5" ry="4" fill="#ffffff" opacity="0.8" />
        <!-- Tay lái & gương chiếu hậu -->
        <path d="M158 38 L142 34" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" />
        <rect x="136" y="31" width="11" height="6" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
        <path d="M164 37 L158 21" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" />
        <ellipse cx="155" cy="19" rx="7.5" ry="4.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.4" />
      </svg>
    `;
    ctx.overlay(scooterEl);

    const jamPrincipalEl = document.createElement('div');
    jamPrincipalEl.id = 'm57-jam-principal';
    jamPrincipalEl.innerHTML = `
      <div class="m57-jam-tag">${L('🚨 KẸT XE ĐỈNH ĐIỂM — 07:15', '🚨 PEAK GRIDLOCK — 07:15')}</div>
      <div class="m57-jam-line">${L(
        'Thầy Hiệu Trưởng: "CÁI QUÁI GÌ VẬY?! Ai phát xiên 0 đồng mà bu kín đường tới trường thế này?! Nhích 1 mét cũng không nổi luôn!! 🛵🤬"',
        'Principal: "WHAT THE HECK?! Who is giving away 0-dong skewers blocking the whole road?! I cannot move a single inch!! 🛵🤬"'
      )}</div>
      <div class="m57-jam-subline">${L(
        '🛵 Ninja Lead: "Bíp bíp!! Kẹt luôn vạch vàng của tôi rồi mấy cha nội ơi!! 📢"',
        '🛵 Ninja Lead: "HONK HONK!! Even my yellow divider lane is gridlocked now!! 📢"'
      )}</div>
    `;
    ctx.overlay(jamPrincipalEl);

    const curbJamStripEl = document.createElement('div');
    curbJamStripEl.id = 'm57-curb-jam-strip';
    curbJamStripEl.innerHTML = '<span>🚌</span><span>🚕</span><span>🛵</span><span>🚗</span><span>🚌</span><span>🛵</span><span>🚙</span>';
    ctx.overlay(curbJamStripEl);

    // Cảnh đường kẹt xe tương tác khi bấm "Sang Đối Diện Đường" sau khi đã gây kẹt xe
    const jamTeoSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    jamTeoSvg.id = 'm57-jam-teo-svg';
    jamTeoSvg.setAttribute('viewBox', '0 0 1280 720');
    jamTeoSvg.setAttribute('width', '100%');
    jamTeoSvg.setAttribute('height', '100%');
    jamTeoSvg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
    jamTeoSvg.innerHTML = `
      <g id="m57-jam-teo-group" transform="translate(640, 68)">
        <ellipse cx="0" cy="4" rx="21" ry="18" fill="rgba(15,23,42,0.32)" />
        <rect x="-15" y="-24" width="30" height="13" rx="5" fill="#ea580c" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="0" cy="-4" rx="21" ry="13" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
        <polygon points="-7,2 7,2 0,13" fill="#dc2626" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        <circle cx="-15" cy="0" r="4.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="15" cy="0" r="4.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="0" cy="3" r="14" fill="#fed7aa" stroke="#0f172a" stroke-width="3" />
        <path d="M-14.2 1 A14.5 14.5 0 1 1 14.2 1 Q6 5 0 2 Q-6 5 -14.2 1 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
        <text id="m57-bonk-fx" x="0" y="36" text-anchor="middle" fill="#fde047" stroke="#0f172a" stroke-width="4" paint-order="stroke" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" style="display: none;">💥 ${L('CỘC!!', 'BONK!!')}</text>
      </g>
    `;
    ctx.overlay(jamTeoSvg);
    const jamTeoGroup = jamTeoSvg.querySelector('#m57-jam-teo-group');
    const bonkFxEl = jamTeoSvg.querySelector('#m57-bonk-fx');

    const jamSpeechEl = document.createElement('div');
    jamSpeechEl.id = 'm57-jam-speech';
    ctx.overlay(jamSpeechEl);

    const jamHudEl = document.createElement('div');
    jamHudEl.id = 'm57-jam-hud';
    jamHudEl.innerHTML = `
      <button type="button" class="m41-back-btn" id="m57-jam-back-btn">${L('↩️ Về Cổng Trường', '↩️ Back to Gate')}</button>
      <div class="m41-cross-info">
        <div class="m41-cross-title">${L('🚧 Băng qua Vỉa Hè Bên Đường (⬇️)', '🚧 Cross to Opposite Sidewalk (⬇️)')}</div>
        <div class="m41-cross-sub" id="m57-jam-sub">${L('Kẹt cứng 4 làn rồi! Thử bấm ⬇️ coi lách nổi không 🤡', 'All 4 lanes gridlocked! Try pressing ⬇️ to squeeze through 🤡')}</div>
      </div>
      <div class="m41-cross-pad">
        <button type="button" class="m41-pad-btn" id="m57-jam-up" aria-label="${L('Đi lên', 'Move up')}">⬆️</button>
        <button type="button" class="m41-pad-btn" id="m57-jam-down" aria-label="${L('Đi xuống', 'Move down')}">⬇️</button>
      </div>
    `;
    ctx.overlay(jamHudEl);
    const jamSubEl = jamHudEl.querySelector('#m57-jam-sub');
    const jamBackBtn = jamHudEl.querySelector('#m57-jam-back-btn');
    const jamUpBtn = jamHudEl.querySelector('#m57-jam-up');
    const jamDownBtn = jamHudEl.querySelector('#m57-jam-down');

    const switchBtnCtrl = createSceneSwitchBtn(ctx, {
      initialText: L('⬅️ Phố Cổng Trường', '⬅️ School Street'),
      onClick: () => {
        if (busy || inCrossing) return;
        sfx.click();
        switchToScene(currentScene === 'front' ? 'street' : 'front');
      }
    });
    switchBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });

    const crossBtn = document.createElement('button');
    crossBtn.id = 'm41-cross-btn';
    crossBtn.textContent = L('⬇️ Sang Đối Diện Đường', '⬇️ Cross to Opposite Side');
    ctx.overlay(crossBtn);

    const syncStreetCurbState = () => {
      const selected = inventory.getSelected?.()?.id;
      streetCurbEl.classList.toggle('is-targetable', currentScene === 'front' && !jamActive && selected === 'a_kiet');
      streetCurbEl.style.display = currentScene === 'front' && !inCrossing && !jamActive ? 'block' : 'none';
    };

    const syncGateEntryPos = () => {
      if (currentScene !== 'front' || inCrossing) {
        gateEntryEl.style.display = 'none';
        return;
      }
      const p = worldToStage(ctx.stageEl, 838, 290);
      gateEntryEl.style.left = `${Math.round(p.x)}px`;
      gateEntryEl.style.top = `${Math.round(p.y)}px`;
      gateEntryEl.style.width = `${Math.round(248 * p.scale)}px`;
      gateEntryEl.style.height = `${Math.round(252 * p.scale)}px`;
      gateEntryEl.style.display = 'block';
    };
    observeStageLayout(ctx, syncGateEntryPos);

    ctx.on(
      document,
      'click',
      () => {
        queueMicrotask(() => {
          if (!ctx.isFinished()) syncStreetCurbState();
        });
      },
      true
    );

    const crossingCtrl = createRoadCrossingController(ctx);

    const jamComplaints = [
      L(
        'Nhờ A Kiệt livestream Xiên 0Đ mà cả 4 tuyến 08, 36, 77, 99 kẹt cứng ngắc — Thầy cũng kẹt ngoài kia luôn rồi!! 🚌🤡',
        'A Jie’s 0-dong skewer live deadlocked all 4 bus routes (08, 36, 77, 99)—the Principal is stuck out there too!! 🚌🤡'
      ),
      L(
        'Đến bà Ninja Lead đua vạch vàng cũng đứng hình luôn rồi — không lọt nổi con kiến đâu!! 🛵💢',
        'Even the yellow-line Ninja Lead is completely gridlocked—not even an ant can squeeze through!! 🛵💢'
      ),
      L(
        'Thầy Hiệu Trưởng đang kẹt cứng ở làn giữa gào muốn khản cổ — mau quay về Cổng Trường bước vào lớp thôi!! 🤡🏫',
        'The Principal is trapped screaming in the middle lane—head back to the School Gate and walk straight in!! 🤡🏫'
      )
    ];

    const showJamSpeech = text => {
      jamSpeechEl.textContent = text;
      jamSpeechEl.style.display = 'block';
      const token = ++jamToken;
      ctx.run(async () => {
        await ctx.wait(3200);
        if (ctx.isFinished() || jamToken !== token || !inJamView) return;
        jamSpeechEl.style.display = 'none';
      });
    };

    const triggerBlockedJamCross = () => {
      if (ctx.isFinished() || !inJamView || jamBonkBusy) return;
      jamBonkBusy = true;
      sfx.blip();

      ctx.run(async () => {
        jamTeoGroup.setAttribute('transform', 'translate(640, 118)');
        await ctx.wait(120);
        if (ctx.isFinished() || !inJamView) {
          jamBonkBusy = false;
          return;
        }

        sfx.click();
        bonkFxEl.style.display = 'block';
        ctx.shakeStage(320);

        const honksEl = ctx.stageEl.querySelector('#jam-honks');
        if (honksEl) {
          honksEl.classList.remove('m57-honks-jiggle');
          void honksEl.offsetWidth;
          honksEl.classList.add('m57-honks-jiggle');
        }

        const msg = jamComplaints[jamComplaintIdx];
        jamComplaintIdx = (jamComplaintIdx + 1) % jamComplaints.length;
        showJamSpeech(msg);
        jamSubEl.textContent = L('⚠️ Kẹt cứng ngắc rồi — về Cổng Trường vào lớp thôi!', '⚠️ Deadlocked — head back to the Gate to enter class!');

        await ctx.wait(190);
        if (ctx.isFinished()) {
          jamBonkBusy = false;
          return;
        }
        jamTeoGroup.setAttribute('transform', 'translate(640, 68)');
        await ctx.wait(220);
        bonkFxEl.style.display = 'none';
        jamBonkBusy = false;
      });
    };

    const handleJamUp = () => {
      if (ctx.isFinished() || !inJamView) return;
      sfx.blip();
      showJamSpeech(
        L(
          'Đang đứng trên vỉa hè Cổng Trường sẵn rồi còn lên đâu nữa!! Về cổng vào lớp đi! 🗿',
          'Already on the School Gate sidewalk—head back and walk through the open gate! 🗿'
        )
      );
    };

    const enterJamCrossView = () => {
      inJamView = true;
      jamBonkBusy = false;
      jamToken++;
      currentScene = 'jam';
      crossBtn.blur?.();
      switchBtnCtrl.el.blur?.();
      switchBtnCtrl.el.style.display = 'none';
      crossBtn.style.display = 'none';
      streetCurbEl.style.display = 'none';
      gateEntryEl.style.display = 'none';
      curbJamStripEl.classList.remove('show');
      inventory.setVisible(false);
      teo.setVisible(false);
      guard.setVisible(false);
      principal.setVisible(false);
      vlogger.setVisible(false);
      vendor.setVisible(false);

      ctx.setScene('road_traffic_jam');
      ctx.scene.setState('honking', true);
      ctx.scene.setState('brakeLightsOn', true);
      ctx.scene.setState('crosswalkVisible', true);

      jamTeoGroup.setAttribute('transform', 'translate(640, 68)');
      bonkFxEl.style.display = 'none';
      jamTeoSvg.style.display = 'block';
      jamHudEl.classList.add('show');
      jamSubEl.textContent = L('Kẹt cứng 4 làn rồi! Thử bấm ⬇️ coi lách nổi không 🤡', 'All 4 lanes gridlocked! Try pressing ⬇️ to squeeze through 🤡');
      showJamSpeech(
        L(
          'Ảo ma thật!! Nhờ A Kiệt mà cả con đường kẹt cứng ngắc — cả Thầy lẫn Ninja Lead đứng hình luôn rồi!! 🚌🤡',
          'Unreal!! A Jie caused total gridlock—both the Principal and Ninja Lead are stuck out here!! 🚌🤡'
        )
      );
    };

    ctx.on(jamDownBtn, 'click', e => {
      e.stopPropagation();
      triggerBlockedJamCross();
    });
    ctx.on(jamUpBtn, 'click', e => {
      e.stopPropagation();
      handleJamUp();
    });
    ctx.on(jamBackBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || !inJamView) return;
      sfx.click();
      inJamView = false;
      switchToScene('front');
    });
    ctx.on(window, 'keydown', e => {
      if (ctx.isFinished() || !inJamView) return;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        if (!e.repeat) triggerBlockedJamCross();
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        if (!e.repeat) handleJamUp();
      }
    });

    ctx.onCleanup(() => {
      inJamView = false;
      jamToken++;
      jamTeoSvg.style.display = 'none';
      jamSpeechEl.style.display = 'none';
      jamHudEl.classList.remove('show');
    });

    ctx.on(crossBtn, 'click', () => {
      if (busy || inCrossing || inJamView || currentScene !== 'front' || ctx.isFinished()) return;
      if (jamActive) {
        sfx.click();
        enterJamCrossView();
        return;
      }
      sfx.click();
      crossingCtrl.start({
        direction: 'to_opposite',
        scriptedNinjaLead: {
          mode: 'yellow_line',
          triggerStep: 3,
          laneY: 360,
          reverseDir: true,
          speed: 1520,
          chargeText: L(
            '😱 KHOAN ĐÃ!! AI ĐANG ĐUA THẲNG TRÊN VẠCH VÀNG VẬY?! 🛵💨',
            '😱 WAIT A SECOND!! WHO IS RACING ON THE YELLOW LINE?! 🛵💨'
          )
        },
        onBeforeStart: () => {
          inCrossing = true;
          crossBtn.blur?.();
          switchBtnCtrl.el.blur?.();
          switchBtnCtrl.el.style.display = 'none';
          crossBtn.style.display = 'none';
          streetCurbEl.style.display = 'none';
          gateEntryEl.style.display = 'none';
          curbJamStripEl.classList.remove('show');
          inventory.setVisible(false);
          teo.setVisible(false);
          guard.setVisible(false);
          principal.setVisible(false);
          vlogger.setVisible(false);
          vendor.setVisible(false);
        },
        onBack: () => {
          inCrossing = false;
          crossingCtrl.hideUI();
          switchToScene('front');
          teo.setMood(
            'confused',
            L(
              'Thôi quay lại Cổng Trường cho chắc — ngoài đường có điềm lắm! 😰',
              'Back to the School Gate—something feels super sketchy out there! 😰'
            )
          );
        },
        onSuccess: () => {
          inCrossing = false;
          crossingCtrl.hideUI();
          switchToScene('front');
        },
        onCrash: hasNinja => {
          inCrossing = false;
          if (hasNinja) {
            ctx.lose(
              L('🛵 ĐUA XE TRÊN VẠCH VÀNG?!', '🛵 STREET-RACING ON THE YELLOW LINE?!'),
              L(
                'Né trót lọt 2 làn xe tưởng lên vạch vàng giữa đường đứng thở — ai ngờ gặp Ninja Lead phi thẳng dọc vạch vàng tông bay lên nóc tủ! 🤡🛵',
                'Dodged two full lanes to catch your breath on the yellow median—only to get launched by a Ninja Lead racing ON the yellow divider line! 🤡🛵'
              )
            );
            return;
          }
          ctx.lose(
            L('💥 ĐỤNG XE GIỮA ĐƯỜNG!', '💥 HIT BY TRAFFIC!'),
            L(
              'Chưa kịp tới vạch vàng đã lao thẳng vô đầu xe ngoài đường rồi Tèo ơi! 🤡🚗',
              "Didn't even make it to the yellow line before running straight into traffic, Tèo! 🤡🚗"
            )
          );
        }
      });
    });

    // ---------------------------------------------------------------------
    // HOTSPOTS CỔNG TRƯỚC (school_front)
    // ---------------------------------------------------------------------
    const onGateClick = () => {
      if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;

      if (jamActive) {
        busy = true;
        ctx.finish();
        sfx.win();
        hud.setBadge(L('⏰ 07:16 (TRỄ!)', '⏰ 07:16 (LATE!)'), {
          variant: 'danger',
          date: L('Thứ 2, 27/04/20XX', 'Mon, 27/04/20XX')
        });
        ctx.run(async () => {
          teo.setMood(
            'troll',
            L(
              'Kẹt xe đúng lúc quá! Em xin phép đi thẳng vào lớp đây, tạm biệt Thầy ngoài ngã tư nha!! 🤡🏃',
              'What a lifesaving traffic jam! Heading straight into class, catch you at the intersection, sir!! 🤡🏃'
            )
          );
          await teo.moveTo({ left: '69%', bottom: '15%', duration: 650 });
          await teo.fadeOut(280);
          ctx.win(
            L('🎉 QUA MÀN 57!', '🎉 LEVEL 57 CLEARED!'),
            L(
              'Nhờ A Kiệt livestream rải tờ rơi gây đại kẹt xe, Thầy Hiệu Trưởng kẹt cứng ngoài đường còn Tèo thong dong bước qua cánh cổng mở sẵn! 🎥🚦🤡',
              'With A Jie livestreaming viral flyers into a mega traffic jam, the Principal got trapped in gridlock while Tèo strolled straight through the open gate! 🎥🚦🤡'
            )
          );
        });
        return;
      }

      // Chưa kẹt xe -> Tèo hí hửng đi vào đúng lúc Thầy Hiệu Trưởng phóng xe tới bắt!
      busy = true;
      ctx.finish();
      sfx.blip();
      ctx.run(async () => {
        teo.setMood(
          'troll',
          L(
            'Cổng mở trống trơn không có Thầy luôn!! Đúng là trời độ — vào lớp thôi!! 🏃💨',
            'Wide open gate and no Principal anywhere!! Blessed day — straight into class!! 🏃💨'
          )
        );
        await teo.moveTo({ left: '47%', bottom: '14%', duration: 520 });

        sfx.zap();
        hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
          variant: 'danger',
          date: L('Thứ 2, 27/04/20XX', 'Mon, 27/04/20XX')
        });
        scooterEl.classList.add('zoom-in');
        await ctx.wait(420);
        ctx.shakeStage(260);
        principal.setPos({ left: '66%', bottom: '13%', zIndex: 13 });
        principal.setVisible(true);
        principal.setMood(
          'rage',
          L(
            'KÍT!! ĐÚNG 07:15 THẦY TỚI CỔNG!! Tưởng thầy nghỉ phép hả Tèo?! Đứng lại ghi sổ đầu bài!! 🛵📏',
            'SCREECH!! 07:15 SHARP ARRIVAL!! Thought I took the day off, Tèo?! Freeze for detention!! 🛵📏'
          ),
          { autoHide: false }
        );
        teo.setMood(
          'panic',
          L('Á đù... sao Thầy đi xe tới đúng giây Tèo bước vô vậy?! 😭🛵', 'Wait how did he ride up the exact second I stepped in?! 😭🛵')
        );
        await ctx.wait(1450);

        ctx.lose(
          L('🛵 BẮT TẠI TRẬN ĐÚNG 07:15!', '🛵 CAUGHT RIGHT AT 07:15!'),
          L(
            'Cổng trường mở sẵn thật, nhưng Thầy Hiệu Trưởng phóng xe tới cổng chuẩn từng giây — hễ đường thông thoáng là vào lần nào cũng đụng mặt Thầy! 🤡📏',
            'The gate really was wide open, but the Principal rides in right on schedule—as long as traffic is clear, every attempt runs straight into him! 🤡📏'
          )
        );
      });
    };

    const triggerAkieTrafficJam = () => {
      if (currentScene !== 'front' || busy || inCrossing || jamActive || !inventory.has('a_kiet')) return false;
      busy = true;
      inventory.remove('a_kiet');
      recruitedVlogger = false;
      syncStreetCurbState();

      switchBtnCtrl.el.style.display = 'none';
      crossBtn.style.display = 'none';
      streetCurbEl.style.display = 'none';
      gateEntryEl.style.display = 'none';

      ctx.run(async () => {
        sfx.pickup();
        vlogger.setPos({ left: '72%', bottom: '13%', zIndex: 10 });
        vlogger.setVisible(true);
        vlogger.setMood('troll', '家人们快来看！！校门口0元免费烤串现场直播！！大家快堵过来啊！！📣🍢🔥', { autoHide: false });
        teo.setMood('troll', L('Ổng đang gào loa phát Xiên 0Đ rồi — chuẩn bị xem kẹt xe nè!! 🎥👀', 'He’s hyping up 0-dong skewers on live—watch this gridlock unfold!! 🎥👀'));
        await ctx.wait(1400);
        if (ctx.isFinished()) return;

        currentScene = 'jam';
        ctx.setScene('road_traffic_jam');
        ctx.scene.setState('honking', true);
        ctx.scene.setState('brakeLightsOn', true);
        ctx.scene.setState('crosswalkVisible', true);
        inventory.setVisible(false);
        teo.setVisible(false);
        guard.setVisible(false);
        vlogger.setVisible(false);

        sfx.zap();
        ctx.shakeStage(240);
        jamPrincipalEl.classList.add('show');
        await ctx.wait(2800);
        if (ctx.isFinished()) return;

        jamPrincipalEl.classList.remove('show');
        jamActive = true;
        busy = false;
        switchBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });
        switchToScene('front');
        sfx.pickup();
      });
      return true;
    };

    function setupFrontHotspots() {
      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        teo.setMood(
          'confused',
          L(
            'Nội quy ghi: Cổng mở tự do từ 06:45, nhưng Thầy Hiệu Trưởng đi xe máy tới trực cổng lúc 07:15 chuẩn từng giây! 📏🛵',
            'Ruleboard says: Gate stays open from 06:45, and the Principal rides in right at 07:15 sharp to patrol it! 📏🛵'
          )
        );
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        teo.setMood(
          'cry',
          L(
            'Trong thùng rác chỉ có vỏ kẹo mút với đề kiểm tra 0 điểm... không chặn nổi xe Thầy đâu! 🗑️🤡',
            'Just lollipop wrappers and a zero-score quiz inside... nothing here can block a motorbike! 🗑️🤡'
          )
        );
      });

      ctx.scene.hotspot('#gate-lock').onClick(() => {
        if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        teo.setMood(
          'confused',
          L('Hôm nay có khóa cổng đâu, mở toang luôn kìa... mà sao thấy rợn rợn! 😅', "Gate isn't even locked today, it's wide open... weirdly ominous though! 😅")
        );
      });

      ctx.scene.hotspot('#gate-doors').onClick(onGateClick);
      ctx.scene.hotspot('#street-props').onUse('a_kiet', triggerAkieTrafficJam, { consume: false });
      ctx.scene.hotspot('#gate-doors').onUse('a_kiet', triggerAkieTrafficJam, { consume: false });
    }

    ctx.on(gateEntryEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;
      if (inventory.getSelected?.()?.id === 'a_kiet') {
        triggerAkieTrafficJam();
        return;
      }
      onGateClick();
    });

    // ---------------------------------------------------------------------
    // HOTSPOTS PHỐ CỔNG TRƯỜNG (school_street)
    // ---------------------------------------------------------------------
    function setupStreetHotspots() {
      if (tookPaper) {
        ctx.scene.hotspot('#paper-stack').setVisible(false);
      }

      ctx.scene.hotspot('#paper-stack').onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        if (tookPaper || jamActive) {
          sfx.click();
          teo.setMood('confused', L('Lấy đủ Giấy A4 rồi!', 'Already took A4 Paper!'));
          return;
        }
        tookPaper = true;
        ctx.scene.hotspot('#paper-stack').setVisible(false);
        sfx.pickup();
        inventory.add({
          id: 'giay_a4',
          name: L('📄 Giấy A4', '📄 A4 Paper'),
          icon: '📄'
        });
        teo.setMood(
          'troll',
          L(
            'Lụm được xấp 📄 Giấy A4 rồi! Nhét vô Máy Photocopy bên cạnh in tờ rơi câu view thôi! 🖨️',
            'Got 📄 A4 Paper! Let’s feed it into the Photocopier next door to print clickbait flyers! 🖨️'
          )
        );
      });

      const copierSpot = ctx.scene.hotspot('#photocopier');
      copierSpot.onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        if (printedFlyer) {
          teo.setMood('troll', L('Máy photo in xong xấp tờ rơi rồi — mang đưa cho A Kiệt thôi! 📜', 'Already printed the flyers—hand them to A Jie! 📜'));
          return;
        }
        teo.setMood(
          'confused',
          L(
            'Máy Photocopy Cô Ba hết giấy trong khay rồi... lấy 📄 Giấy A4 ở xấp dưới chân máy nhét vô mới in được! 🖨️',
            'The Photocopier tray is empty... grab 📄 A4 Paper from the stack below and feed it in! 🖨️'
          )
        );
      });

      copierSpot.onUse(
        'giay_a4',
        () => {
          if (currentScene !== 'street' || busy || printedFlyer || ctx.isFinished()) return false;
          busy = true;
          inventory.remove('giay_a4');
          sfx.pickup();

          const scanLight = ctx.backdropEl.querySelector('#copier-scan-light');
          const ejectPaper = ctx.backdropEl.querySelector('#copier-eject-paper');
          if (scanLight) scanLight.style.display = 'block';

          ctx.run(async () => {
            teo.setMood(
              'troll',
              L(
                'Đánh máy cái tít thật gắt: "XIÊN BẨN 0 ĐỒNG + GẶP IDOL A KIỆT TRƯỚC CỔNG TRƯỜNG"!! 🖨️🔥',
                'Typing the ultimate clickbait headline: "0-DONG SKEWERS + MEET A JIE AT THE SCHOOL GATE"!! 🖨️🔥'
              )
            );
            await ctx.wait(650);
            if (ejectPaper) ejectPaper.style.display = 'block';
            await ctx.wait(450);
            if (scanLight) scanLight.style.display = 'none';
            if (ejectPaper) ejectPaper.style.display = 'none';
            if (ctx.isFinished()) return;

            printedFlyer = true;
            busy = false;
            sfx.pickup();
            inventory.add({
              id: 'to_roi',
              name: L('📜 Tờ Rơi Xiên 0Đ', '📜 0-Dong Flyer'),
              icon: '📜'
            });
          });
          return true;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Hôm nay A Kiệt không khát Trà Tắc đâu — ảnh đang khát view!! 🍋📱', "A Jie isn't thirsty for Kumquat Tea today—he's thirsty for views!! 🍋📱"));
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        vendor.say(L('Xiên bẩn nhìn thôi đừng bốc nha cưng, chưa trả tiền đó! 🍢👀', "Look don't touch the skewers, kiddo—you haven't paid! 🍢👀"));
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('cry', L('Quán Net đóng cửa bảo trì sáng nay rồi, không trốn học vào cày rank được đâu 🎮😭', 'Cyber Cafe is closed for morning maintenance—no sneaking in to grind ranked today 🎮😭'));
      });
    }

    // ---------------------------------------------------------------------
    // CHUYỂN CẢNH (school_front <-> school_street)
    // ---------------------------------------------------------------------
    function switchToScene(next) {
      currentScene = next;
      inJamView = false;
      jamToken++;
      jamTeoSvg.style.display = 'none';
      jamSpeechEl.style.display = 'none';
      jamHudEl.classList.remove('show');
      if (next === 'front') {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', true);
        inventory.setVisible(true);
        switchBtnCtrl.el.style.display = '';
        switchBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });
        crossBtn.style.display = 'inline-flex';
        vendor.setVisible(false);
        principal.setVisible(false);

        teo.setVisible(true);
        teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
        guard.setVisible(true);

        if (jamActive) {
          vlogger.setVisible(true);
          vlogger.setPos({ left: '78%', bottom: '13%', zIndex: 10 });
          vlogger.setMood('troll', '');
          curbJamStripEl.classList.add('show');
          guard.setMood('blank', '');
          teo.setMood(
            'troll',
            L(
              'Kẹt xe cứu đời!! Thầy kẹt cứng ngoài kia rồi — cổng mở sẵn kìa, vào lớp thôi!! 🤡🏃',
              'Gridlock saves the day!! The Principal is stuck outside—gate is wide open, time for class!! 🤡🏃'
            )
          );
        } else {
          vlogger.setVisible(false);
          curbJamStripEl.classList.remove('show');
        }
        setupFrontHotspots();
        syncStreetCurbState();
        syncGateEntryPos();
        return;
      }

      if (next === 'street') {
        ctx.setScene('school_street');
        inventory.setVisible(true);
        switchBtnCtrl.el.style.display = '';
        switchBtnCtrl.setState(L('➡️ Về Cổng Trước', '➡️ Back to Front Gate'), { left: false, streetReturn: true });
        crossBtn.style.display = 'none';
        streetCurbEl.style.display = 'none';
        gateEntryEl.style.display = 'none';
        curbJamStripEl.classList.remove('show');
        principal.setVisible(false);
        guard.setVisible(false);

        teo.setVisible(true);
        teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });
        vendor.setVisible(true);
        vendor.setPos({ left: '74.5%', bottom: '20%', zIndex: 9 });

        if (!recruitedVlogger && !jamActive) {
          vlogger.setVisible(true);
          vlogger.setPos({ left: '55%', bottom: '12%', zIndex: 10 });
          vlogger.setMood('normal', '哈喽家人们！我是阿杰！最近没流量啊，谁有爆款大瓜帮我冲一百万观看？！🎥😩');
        } else {
          vlogger.setVisible(false);
        }
        setupStreetHotspots();
      }
    }

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC NHÂN VẬT & VÙNG THẢ A KIỆT
    // ---------------------------------------------------------------------
    const guardLines = [
      L('... (Tui chỉ ngồi chốt bảo vệ vô tri thôi, cổng mở hay đóng cũng không liên quan tới tui 🗿)', '... (Just a clueless guard in a booth—open or closed gate is none of my business 🗿)'),
      L('... (Tui chạy thuật toán vô tri O(0), nhìn trời nhìn đất chứ không biết gì đâu 🗿)', '... (Running an O(0) cluelessness algorithm—just staring blankly into space 🗿)'),
      L('... (Hỏi tui cũng vô ích thôi, đầu tui rỗng tuếch rồi 🗿)', '... (No point asking me, my head is completely empty 🗿)')
    ];

    guard.onClick(() => {
      if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;
      sfx.blip();
      if (jamActive) {
        guard.setMood(
          'blank',
          L(
            '... (Ngoài kia kẹt xe hay gì á mà ồn dữ... thôi kệ, việc ai nấy làm 🗿)',
            '... (Sounds noisy out there... whatever, not my problem 🗿)'
          )
        );
        return;
      }
      guard.setMood('blank', guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    guard.onWrongItem(() => {
      if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;
      sfx.click();
      guard.setMood(
        'blank',
        L(
          'Đừng đưa tui, tui chỉ ngồi chốt vô tri chứ có làm gì đâu... 🗿',
          "Don't hand that to me, I'm just a clueless guard sitting in a booth... 🗿"
        )
      );
    });

    ctx.on(streetCurbEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'front' || busy || inCrossing || jamActive || ctx.isFinished()) return;
      const selected = inventory.getSelected?.()?.id;
      if (selected === 'a_kiet') {
        triggerAkieTrafficJam();
        return;
      }
      sfx.click();
      teo.setMood(
        'confused',
        L(
          'Mặt đường trước cổng đây rồi — giá mà có ai ra đây kéo cả đám xe buýt với Ninja Lead kẹt cứng luôn nhỉ! 🤔🚦',
          'The street right outside the gate—if only someone could draw a crowd and jam up every bus and scooter out here! 🤔🚦'
        )
      );
    });

    const vendorLines = [
      L(
        'Cậu Trung Quốc kia nãy giờ xổ tiếng Tàu đòi in tờ rơi phát miễn phí ngoài cổng trường cho nổ view á con! 😵‍💫🖨️',
        'That Chinese guy keeps ranting in Mandarin about handing out free promo flyers outside the gate for views! 😵‍💫🖨️'
      ),
      L(
        'Xiên bẩn cô bán kiếm cơm không cho không đâu — muốn lừa dân bu tới thì qua máy photo bên cạnh tự in tờ rơi 0Đ đi 🤡🍢',
        'No free skewers from me—if you want a huge crowd, print clickbait 0-dong flyers at the copy shop next door 🤡🍢'
      )
    ];

    vendor.onClick(() => {
      if (currentScene !== 'street' || busy || ctx.isFinished()) return;
      sfx.blip();
      vendor.setMood('normal', vendorLines[vendorIdx]);
      vendorIdx = (vendorIdx + 1) % vendorLines.length;
    });

    vendor.onWrongItem(() => {
      if (currentScene !== 'street' || busy || ctx.isFinished()) return;
      sfx.click();
      vendor.setMood(
        'normal',
        L(
          'Đưa cho cậu Vlogger người Trung kia kìa, đừng đưa cô bán xiên! 🍢',
          'Give that to the Chinese vlogger over there, not me! 🍢'
        )
      );
    });

    const vloggerLines = [
      '哈喽家人们！我是阿杰！今天一定要拍到百万流量的大事件！！🎥🔥',
      '谁能给我一叠免费宣传传单？！我直接去校门口发传单搞场大堵车！！📄🚦',
      '只要有爆款传单，兄弟我立马开直播把整条街都堵死！！😎📱'
    ];

    vlogger.onClick(() => {
      if (busy || ctx.isFinished()) return;
      sfx.blip();
      if (currentScene === 'front' && jamActive) {
        vlogger.setMood('troll', '哈哈哈！全街大堵车！直播间破一百万赞了家人们！！🎥🤡');
        return;
      }
      if (currentScene !== 'street' || recruitedVlogger || jamActive) return;
      vlogger.setMood('normal', vloggerLines[vloggerIdx]);
      vloggerIdx = (vloggerIdx + 1) % vloggerLines.length;
      if (vloggerIdx === 2) {
        teo.setMood(
          'confused',
          L(
            'Ủa ổng bắn toàn tiếng Trung... mà tay cứ chỉ vô Máy Photocopy đòi tờ rơi gây kẹt xe kìa!! 🤔🖨️',
            'Whoa he is speaking 100% Mandarin... and pointing straight at the Photocopier wanting flyers!! 🤔🖨️'
          )
        );
      }
    });

    vlogger.onWrongItem(item => {
      if (currentScene !== 'street' || busy || recruitedVlogger || jamActive || ctx.isFinished()) return;
      sfx.click();
      const cnItemName = item?.id === 'giay_a4' ? '📄 A4白纸' : '这玩意儿';
      vlogger.setMood('shock', `这是${cnItemName}吗？！没流量啊兄弟，我要能让人大堵车的传单！！📄😱`);
    });

    vlogger.onUse('to_roi', () => {
      if (currentScene !== 'street' || busy || recruitedVlogger || jamActive || ctx.isFinished()) return false;
      busy = true;
      inventory.remove('to_roi');
      sfx.pickup();

      ctx.run(async () => {
        vlogger.setMood('troll', '哇塞！！“0元烤串大放送”传单！！太绝了兄弟！！走，去校门口开直播！！🎥🔥');
        await ctx.wait(1100);
        if (ctx.isFinished()) return;

        recruitedVlogger = true;
        busy = false;
        vlogger.setVisible(false);
        inventory.add({
          id: 'a_kiet',
          name: L('🎥 A Kiệt', '🎥 A Jie'),
          icon: '🎥'
        });
        syncStreetCurbState();
        teo.setMood(
          'troll',
          L(
            'Chốt đơn!! Về Cổng Trước thả 🎥 A Kiệt ra mép đường ngoài cổng để ổng gây kẹt xe chặn Thầy Hiệu Trưởng luôn!! 🚦🤡',
            'Got him!! Return to the Front Gate and drop 🎥 A Jie on the road curb to gridlock the Principal!! 🚦🤡'
          )
        );
      });
      return true;
    });

    setupFrontHotspots();
    syncStreetCurbState();
    syncGateEntryPos();
  }
};
