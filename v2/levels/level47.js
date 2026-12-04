import { createRoadCrossingController, getBackdropMetrics, worldToStage } from '../assets/roadCrossingGame.js';

export const level47 = {
  id: 'level_47',
  category: 'academic',
  title: {
    vi: 'Màn 47: Cắt Điện Cổng Trường',
    en: 'Level 47: Cut the Gate Power'
  },
  hint: {
    vi: 'Cổng trường giật 220V nối từ Hộp Điện trên tường! Đủ đồ nghề rồi hãy cắt đúng dây nhé ⚡✂️🤡',
    en: 'The 220V gate is wired to that Electrical Box on the wall! Suit up with proper gear and cut the right wire ⚡✂️🤡'
  },
  hints: [
    {
      vi: 'Không có Kéo chuyên dụng sao cắt dây, mà có Kéo không có Găng Tay Cách Điện là thành bóng đèn 1000W! Hãy bấm vào Bác Bảo Vệ (vô tri) để xin 🧤 Găng Tay Cách Điện, rồi băng qua đường bấm vào Chú Tư mượn ✂️ Kéo Cắt Điện! (Coi chừng đồ lượm trong Thùng Rác toàn đồ bẫy 🤡)',
      en: 'You can\'t cut thick wire without Insulated Pliers, and cutting without Insulated Gloves turns you into a 1000W lightbulb! Click the Guard to borrow 🧤 Insulated Gloves and cross the street to click Uncle Tư for ✂️ Insulated Pliers! (Beware Trash Can loot—it\'s all traps 🤡)'
    },
    {
      vi: 'Coi chừng bẫy Kỹ Thuật Điện 1 pha 220V! Nếu cắt nhầm Dây Nguội (N) hoặc Dây Tiếp Địa (PE), Dây Pha Nóng (L) vẫn còn nguyên 220V trên cánh cổng sắt — chạm vào là giật nối đất ngay! Hãy cắt Dây Nóng (L).',
      en: 'Watch out for the AC circuit trap! Cutting Neutral (N) or Earth (PE) leaves Live 220V phase (L) energized on the iron gate—touching it completes the circuit through you! Cut the Live Wire (L).'
    },
    {
      text: {
        vi: '1) Bấm thẳng vào Bác Bảo Vệ để xin mượn 🧤 Găng Tay Cách Điện.\n2) Bấm "⬇️ Băng Qua Đường" sang Sửa Xe Chú Tư, bấm vào Chú Tư để mượn ✂️ Kéo Cắt Điện Chuyên Dụng rồi quay lại Cổng Trường.\n3) Bấm mở ⚡ Tủ Điện 220V trên tường trái.\n4) Chọn cắt 🔴 Dây Pha / Nóng (L) để ngắt toàn bộ điện 220V ra cổng!',
        en: '1) Click directly on the Guard to borrow 🧤 Insulated Gloves.\n2) Click "⬇️ Cross the Street", click Uncle Tư to borrow ✂️ Insulated Pliers, and cross back.\n3) Open the ⚡ 220V Electrical Box on the left wall.\n4) Cut the 🔴 Live Wire (L) to kill 220V power completely!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.currentScene === 'crossing') {
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ / ⬇️ Né xe qua đường!', '⬆️ / ⬇️ Dodge traffic!') }];
        }
        if (!inv.has('gang_tay')) {
          if (s.currentScene !== 'front') {
            return [{ el: '#m41-cross-btn', label: ctx.L('1️⃣ Về Cổng Trường mượn Găng Tay!', '1️⃣ Return for Gloves!') }];
          }
          return [{ el: s.guardEl, label: ctx.L('1️⃣ Bấm Bác Bảo Vệ xin 🧤 Găng Tay!', '1️⃣ Click Guard for 🧤 Gloves!') }];
        }
        if (!inv.has('keo_cat_dien')) {
          if (s.currentScene !== 'opposite') {
            return [{ el: '#m41-cross-btn', label: ctx.L('2️⃣ Băng qua đường mượn Kéo!', '2️⃣ Cross street for Pliers!') }];
          }
          return [{ el: s.repairmanEl, label: ctx.L('2️⃣ Bấm Chú Tư mượn ✂️ Kéo Chuyên Dụng!', '2️⃣ Click Uncle Tư for ✂️ Pliers!') }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Mang đồ nghề về Cổng Trường!', '3️⃣ Bring tools back to Gate!') }];
        }
        if (!s.modalOpen) {
          return [{ el: '#m47-elec-box', label: ctx.L('3️⃣ Mở ⚡ Tủ Điện 220V!', '3️⃣ Open ⚡ 220V Box!') }];
        }
        return [{ el: '#m47-cut-live', label: ctx.L('4️⃣ Cắt 🔴 Dây Nóng (L)!', '4️⃣ Cut 🔴 Live Wire (L)!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Tui có giữ đôi găng tay cách điện 1000V trong túi áo nè... đừng có tay không đi sửa điện 220V đó nha 🗿🧤',
        en: 'I keep 1000V rubber gloves in my pocket... don\'t touch 220V lines bare-handed 🗿🧤'
      }
    },
    teo: {
      left: '11%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ổ khóa điện 220V nối thẳng vô Tủ Điện trên tường kia kìa! Phải đủ đồ nghề an toàn rồi mới dám cắt dây... mà cắt dây nào ta? ⚡🤔',
        en: 'That 220V gate lock runs straight from the Electrical Box on the wall! Need proper safety gear first... and which wire to cut? ⚡🤔'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Cổng nối thẳng Tủ Điện 220V công nghiệp! Không có đồ nghề đừng hòng cắt — mà cắt bậy là thành bóng đèn ngay em nhé!! ⚡📏',
        en: 'The gate runs on industrial 220V! You won\'t cut it without proper gear—and cut the wrong wire and you\'ll glow like a bulb!! ⚡📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const repairman = ctx.spawn('repairman', {
      left: '74%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    repairman.setVisible(false);

    let currentScene = 'front'; // 'front' | 'crossing' | 'opposite'
    let tookGloves = false;
    let tookPliers = false;
    let trashLoots = 0;
    let modalOpen = false;
    let busTrapped = false;
    let busy = false;

    ctx.state.getHintState = () => ({
      currentScene,
      tookGloves,
      tookPliers,
      modalOpen,
      guardEl: guard.el,
      repairmanEl: repairman.el
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:20 (TRỄ!)', '⏰ 07:20 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 3, 14/04/20XX', 'Tue, 14/04/20XX')
    });

    const crossingCtrl = createRoadCrossingController(ctx);

    // ---------------------------------------------------------------------
    // OVERLAYS: Nút qua đường, Tủ điện 220V, Găng tay, Kéo cắt điện, Bus & Modal
    // ---------------------------------------------------------------------
    const crossBtn = document.createElement('button');
    crossBtn.id = 'm41-cross-btn';
    crossBtn.type = 'button';
    crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
    ctx.overlay(crossBtn);

    const busFgEl = document.createElement('div');
    busFgEl.id = 'm44-bus-fg';
    busFgEl.innerHTML = `
      <svg viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g id="m44-passing-bus">
          <g stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85">
            <line x1="654" y1="572" x2="742" y2="572" />
            <line x1="668" y1="606" x2="778" y2="606" />
            <line x1="658" y1="648" x2="730" y2="648" />
          </g>
          <ellipse cx="425" cy="706" rx="235" ry="12" fill="rgba(15,23,42,0.45)" />
          <path d="M196 544 Q196 520 228 520 L634 520 Q652 520 652 538 L652 678 Q652 688 640 688 L204 688 Q192 688 192 676 Z" fill="#0284c7" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <rect x="195" y="616" width="454" height="32" fill="#f8fafc" />
          <rect x="195" y="644" width="454" height="10" fill="#facc15" />
          <rect x="210" y="530" width="136" height="24" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2" />
          <text x="278" y="546" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">08 • P. TRỄ HỌC</text>
          <rect x="206" y="560" width="84" height="50" rx="5" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="302" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="396" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="490" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="584" y="560" width="54" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="192" y="656" width="14" height="14" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
          <g stroke="#0f172a" stroke-width="3.5">
            <circle cx="290" cy="686" r="24" fill="#1e293b" />
            <circle cx="290" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
            <circle cx="556" cy="686" r="24" fill="#1e293b" />
            <circle cx="556" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
          </g>
        </g>
      </svg>
    `;
    ctx.overlay(busFgEl);
    const busFgGroup = busFgEl.querySelector('#m44-passing-bus');

    const wireModalEl = document.createElement('div');
    wireModalEl.id = 'm47-wire-modal';
    wireModalEl.innerHTML = `
      <div id="m47-card" class="m47-modal-card">
        <div class="m47-modal-header">
          <div class="m47-modal-title">⚡ ${L('TỦ ĐIỆN CỔNG TRƯỜNG (220V AC)', 'SCHOOL GATE BREAKER BOX (220V AC)')}</div>
          <button type="button" id="m47-modal-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m47-gear-bar">
          <div class="m47-gear-pill missing" id="m47-gear-gloves"></div>
          <div class="m47-gear-pill missing" id="m47-gear-pliers"></div>
        </div>
        <div class="m47-breaker-stage">
          <div id="m47-zap-flash" class="m47-zap-overlay"></div>
          <svg id="m47-breaker-svg" viewBox="0 0 640 380" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="m47-steel-frame" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#cbd5e1" />
                <stop offset="50%" stop-color="#94a3b8" />
                <stop offset="100%" stop-color="#64748b" />
              </linearGradient>
              <linearGradient id="m47-backplate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1e293b" />
                <stop offset="100%" stop-color="#0f172a" />
              </linearGradient>
              <linearGradient id="m47-din-rail" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#e2e8f0" />
                <stop offset="50%" stop-color="#94a3b8" />
                <stop offset="100%" stop-color="#475569" />
              </linearGradient>
              <radialGradient id="m47-pilot-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f87171" stop-opacity="0.95" />
                <stop offset="55%" stop-color="#ef4444" stop-opacity="0.4" />
                <stop offset="100%" stop-color="#ef4444" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="m47-copper-bar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#fdba74" />
                <stop offset="50%" stop-color="#d97706" />
                <stop offset="100%" stop-color="#92400e" />
              </linearGradient>
            </defs>

            <rect x="10" y="10" width="620" height="360" rx="14" fill="url(#m47-steel-frame)" stroke="#0f172a" stroke-width="4" />
            <rect x="26" y="24" width="588" height="332" rx="9" fill="#0f172a" stroke="#334155" stroke-width="2" />
            <rect x="34" y="32" width="572" height="316" rx="6" fill="url(#m47-backplate)" stroke="#0f172a" stroke-width="2.5" />

            <g fill="#475569" stroke="#0f172a" stroke-width="2.5">
              <rect x="4" y="64" width="14" height="44" rx="3" />
              <rect x="4" y="272" width="14" height="44" rx="3" />
            </g>
            <rect x="622" y="166" width="14" height="48" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2.5" />

            <g>
              <rect x="148" y="344" width="76" height="28" rx="4" fill="#334155" stroke="#0f172a" stroke-width="3" />
              <rect x="140" y="352" width="92" height="10" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="2" />
              <rect x="116" y="325" width="140" height="18" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.5" />
              <text x="186" y="337" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">▲ ${L('NGUỒN LƯỚI 220V', '220V GRID INPUT')}</text>
            </g>

            <g>
              <rect x="598" y="158" width="34" height="68" rx="4" fill="#334155" stroke="#0f172a" stroke-width="3" />
              <rect x="606" y="152" width="12" height="80" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="2" />
              <rect x="478" y="316" width="118" height="22" rx="4" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
              <text x="537" y="330.5" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">${L('RA CỔNG TRƯỜNG →', 'TO SCHOOL GATE →')}</text>
            </g>

            <g id="m47-voltmeter">
              <rect x="54" y="44" width="104" height="72" rx="8" fill="#334155" stroke="#0f172a" stroke-width="3" />
              <rect x="62" y="51" width="88" height="54" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2" />
              <path d="M74 92 A34 34 0 0 1 138 92" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" />
              <path d="M116 62 A34 34 0 0 1 138 92" fill="none" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round" />
              <text x="74" y="84" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="7.5" font-weight="900">0</text>
              <text x="106" y="66" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="7.5" font-weight="900">110</text>
              <text x="136" y="82" text-anchor="end" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900">220</text>
              <text x="106" y="85" text-anchor="middle" fill="#475569" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">V ~</text>
              <g id="m47-volt-needle" style="transform: rotate(44deg);">
                <line x1="106" y1="95" x2="106" y2="62" stroke="#dc2626" stroke-width="2.8" stroke-linecap="round" />
              </g>
              <circle cx="106" cy="95" r="5" fill="#0f172a" />
              <rect x="82" y="99" width="48" height="14" rx="3" fill="#0f172a" />
              <text id="m47-volt-readout" x="106" y="109.5" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">220V</text>
            </g>

            <g id="m47-pilot-lamp">
              <circle id="m47-pilot-halo" cx="204" cy="76" r="34" fill="url(#m47-pilot-glow)" />
              <circle cx="204" cy="76" r="18" fill="#475569" stroke="#0f172a" stroke-width="3" />
              <circle id="m47-pilot-bulb" cx="204" cy="76" r="12.5" fill="#ef4444" stroke="#0f172a" stroke-width="2" />
              <ellipse cx="200" cy="72" rx="4" ry="2.5" fill="#fecaca" opacity="0.85" />
              <text x="204" y="108" text-anchor="middle" fill="#cbd5e1" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">${L('NGUỒN', 'POWER')}</text>
            </g>

            <g transform="translate(248, 48)">
              <rect x="0" y="0" width="96" height="62" rx="6" fill="#facc15" stroke="#0f172a" stroke-width="2.8" />
              <polygon points="48,7 32,35 64,35" fill="#fef08a" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
              <path d="M50 13 L44 23 L49 23 L46 31 L54 21 L49 21 Z" fill="#dc2626" />
              <text x="48" y="47" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">⚡ ${L('NGUY HIỂM', 'DANGER')}</text>
              <text x="48" y="57" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">${L('ĐIỆN ÁP 220V', '220V AC')}</text>
            </g>

            <g transform="rotate(3 475 78)">
              <rect x="378" y="45" width="198" height="58" rx="4" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
              <rect x="456" y="38" width="44" height="12" rx="2" fill="#e2e8f0" fill-opacity="0.85" stroke="#0f172a" stroke-width="1.5" />
              <text x="477" y="66" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="800">${L('"Thợ cũ đấu hơi rối,', '"Old wiring is tangled,')}</text>
              <text x="477" y="83" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">${L('tự dò dây nha! 🤡"', 'trace it yourself! 🤡"')}</text>
            </g>

            <rect x="46" y="180" width="548" height="24" rx="3" fill="url(#m47-din-rail)" stroke="#0f172a" stroke-width="2.5" />
            <g fill="#334155">
              <rect x="64" y="188" width="18" height="8" rx="3" />
              <rect x="290" y="188" width="18" height="8" rx="3" />
              <rect x="330" y="188" width="18" height="8" rx="3" />
              <rect x="454" y="188" width="18" height="8" rx="3" />
            </g>

            <g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85">
              <path d="M168 344 L168 258" stroke="#0f172a" stroke-width="11" />
              <path d="M168 344 L168 258" stroke="#ef4444" stroke-width="6.5" />
              <path d="M204 344 L204 258" stroke="#0f172a" stroke-width="11" />
              <path d="M204 344 L204 258" stroke="#3b82f6" stroke-width="6.5" />
              <path d="M148 344 Q100 340 86 296" stroke="#0f172a" stroke-width="10" />
              <path d="M148 344 Q100 340 86 296" stroke="#facc15" stroke-width="6" />
              <path d="M148 344 Q100 340 86 296" stroke="#16a34a" stroke-width="6" stroke-dasharray="9 9" />
            </g>

            <g id="m47-earth-busbar">
              <rect x="50" y="256" width="84" height="44" rx="6" fill="#334155" stroke="#0f172a" stroke-width="2.8" />
              <rect x="56" y="274" width="72" height="18" rx="3" fill="url(#m47-copper-bar)" stroke="#0f172a" stroke-width="2" />
              <circle cx="70" cy="283" r="4.5" fill="#fde047" stroke="#0f172a" stroke-width="1.5" />
              <circle cx="92" cy="283" r="4.5" fill="#fde047" stroke="#0f172a" stroke-width="1.5" />
              <circle cx="114" cy="283" r="4.5" fill="#fde047" stroke="#0f172a" stroke-width="1.5" />
              <text x="92" y="269" text-anchor="middle" fill="#4ade80" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">⏚ PE</text>
            </g>

            <g id="m47-mcb-breaker">
              <rect x="142" y="136" width="88" height="122" rx="7" fill="#f1f5f9" stroke="#0f172a" stroke-width="3.5" />
              <line x1="186" y1="136" x2="186" y2="258" stroke="#94a3b8" stroke-width="2" />
              <rect x="154" y="140" width="22" height="16" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2" />
              <circle cx="165" cy="148" r="4.5" fill="#fde047" stroke="#0f172a" stroke-width="1.5" />
              <rect x="196" y="140" width="22" height="16" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2" />
              <circle cx="207" cy="148" r="4.5" fill="#fde047" stroke="#0f172a" stroke-width="1.5" />
              <text x="165" y="170" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">L</text>
              <text x="207" y="170" text-anchor="middle" fill="#2563eb" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">N</text>
              <text x="186" y="232" text-anchor="middle" fill="#475569" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">MCB 2P • C32</text>
              <rect x="154" y="240" width="22" height="14" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2" />
              <rect x="196" y="240" width="22" height="14" rx="2" fill="#475569" stroke="#0f172a" stroke-width="2" />

              <g id="m47-mcb-switch" role="button" aria-label="${L('Cần gạt Aptomat', 'MCB Switch')}">
                <rect x="152" y="176" width="68" height="42" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2" />
                <rect x="158" y="180" width="56" height="18" rx="4" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.5" />
                <text x="186" y="192.5" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">ON</text>
                <g transform="rotate(-11 186 198)">
                  <rect x="136" y="191" width="100" height="16" rx="2" fill="#ef4444" stroke="#0f172a" stroke-width="2" />
                  <text x="186" y="202" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="7.2" font-weight="900">${L('KEO 502 - CẤM GẠT!', 'GLUE 502 - LOCKED!')}</text>
                </g>
              </g>
            </g>

            <g id="m47-output-terminal">
              <rect x="510" y="138" width="76" height="114" rx="7" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
              <rect x="518" y="148" width="60" height="26" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2" />
              <circle cx="534" cy="161" r="5" fill="#fde047" stroke="#0f172a" stroke-width="1.6" />
              <text x="560" y="165" text-anchor="middle" fill="#f87171" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">L</text>

              <rect x="518" y="182" width="60" height="26" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2" />
              <circle cx="534" cy="195" r="5" fill="#fde047" stroke="#0f172a" stroke-width="1.6" />
              <text x="560" y="199" text-anchor="middle" fill="#60a5fa" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">N</text>

              <rect x="518" y="216" width="60" height="26" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2" />
              <circle cx="534" cy="229" r="5" fill="#fde047" stroke="#0f172a" stroke-width="1.6" />
              <text x="560" y="233" text-anchor="middle" fill="#4ade80" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">⏚</text>

              <line x1="586" y1="161" x2="604" y2="174" stroke="#ef4444" stroke-width="5" stroke-linecap="round" />
              <line x1="586" y1="195" x2="604" y2="195" stroke="#3b82f6" stroke-width="5" stroke-linecap="round" />
              <line x1="586" y1="229" x2="604" y2="216" stroke="#facc15" stroke-width="5" stroke-linecap="round" />
              <line x1="586" y1="229" x2="604" y2="216" stroke="#16a34a" stroke-width="5" stroke-dasharray="5 5" stroke-linecap="round" />
            </g>

            <g id="m47-cut-earth" class="m47-cut-btn m47-wire-group" data-wire="earth" role="button" aria-label="${L('Cắt dây Tiếp Địa PE', 'Cut Earth PE wire')}">
              <path d="M114 283 C165 308, 250 318, 338 286 C410 260, 448 232, 526 229" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round" />
              <g class="wire-intact">
                <path d="M114 283 C165 308, 250 318, 338 286 C410 260, 448 232, 526 229" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path class="wire-core" d="M114 283 C165 308, 250 318, 338 286 C410 260, 448 232, 526 229" fill="none" stroke="#facc15" stroke-width="8.5" stroke-linecap="round" />
                <path d="M114 283 C165 308, 250 318, 338 286 C410 260, 448 232, 526 229" fill="none" stroke="#16a34a" stroke-width="8.5" stroke-dasharray="12 12" stroke-linecap="butt" />
                <g class="wire-scissors-badge">
                  <circle cx="338" cy="286" r="16" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
                  <text x="338" y="292" text-anchor="middle" font-size="15">✂️</text>
                </g>
              </g>
              <g class="wire-cut">
                <path d="M114 283 C165 308, 240 316, 304 298" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M114 283 C165 308, 240 316, 304 298" fill="none" stroke="#facc15" stroke-width="8.5" stroke-linecap="round" />
                <path d="M114 283 C165 308, 240 316, 304 298" fill="none" stroke="#16a34a" stroke-width="8.5" stroke-dasharray="10 10" />
                <line x1="306" y1="297" x2="318" y2="293" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="307" y1="300" x2="316" y2="303" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
                <path d="M366 274 C422 252, 456 232, 526 229" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M366 274 C422 252, 456 232, 526 229" fill="none" stroke="#facc15" stroke-width="8.5" stroke-linecap="round" />
                <path d="M366 274 C422 252, 456 232, 526 229" fill="none" stroke="#16a34a" stroke-width="8.5" stroke-dasharray="10 10" />
                <line x1="364" y1="275" x2="352" y2="279" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="363" y1="272" x2="354" y2="268" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              </g>
            </g>

            <g id="m47-cut-live" class="m47-cut-btn m47-wire-group" data-wire="live" role="button" aria-label="${L('Cắt dây Nóng L', 'Cut Live L wire')}">
              <path d="M165 140 C165 104, 290 112, 336 184 C376 246, 444 162, 526 161" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round" />
              <g class="wire-intact">
                <path d="M165 140 C165 104, 290 112, 336 184 C376 246, 444 162, 526 161" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path class="wire-core" d="M165 140 C165 104, 290 112, 336 184 C376 246, 444 162, 526 161" fill="none" stroke="#ef4444" stroke-width="8.5" stroke-linecap="round" />
                <path d="M165 140 C165 104, 290 112, 336 184 C376 246, 444 162, 526 161" fill="none" stroke="#fca5a5" stroke-width="2.2" stroke-linecap="round" opacity="0.55" />
                <g class="wire-scissors-badge">
                  <circle cx="342" cy="192" r="16" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
                  <text x="342" y="198" text-anchor="middle" font-size="15">✂️</text>
                </g>
              </g>
              <g class="wire-cut">
                <path d="M165 140 C165 104, 278 112, 318 162" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M165 140 C165 104, 278 112, 318 162" fill="none" stroke="#ef4444" stroke-width="8.5" stroke-linecap="round" />
                <line x1="320" y1="164" x2="328" y2="175" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="316" y1="166" x2="322" y2="177" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
                <path d="M372 206 C418 214, 460 162, 526 161" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M372 206 C418 214, 460 162, 526 161" fill="none" stroke="#ef4444" stroke-width="8.5" stroke-linecap="round" />
                <line x1="370" y1="205" x2="358" y2="198" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="368" y1="208" x2="358" y2="210" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              </g>
            </g>

            <g id="m47-cut-neutral" class="m47-cut-btn m47-wire-group" data-wire="neutral" role="button" aria-label="${L('Cắt dây Nguội N', 'Cut Neutral N wire')}">
              <path d="M207 140 C207 120, 266 238, 360 162 C416 116, 454 196, 526 195" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round" />
              <g class="wire-intact">
                <path d="M207 140 C207 120, 266 238, 360 162 C416 116, 454 196, 526 195" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path class="wire-core" d="M207 140 C207 120, 266 238, 360 162 C416 116, 454 196, 526 195" fill="none" stroke="#3b82f6" stroke-width="8.5" stroke-linecap="round" />
                <path d="M207 140 C207 120, 266 238, 360 162 C416 116, 454 196, 526 195" fill="none" stroke="#93c5fd" stroke-width="2.2" stroke-linecap="round" opacity="0.55" />
                <g class="wire-scissors-badge">
                  <circle cx="408" cy="148" r="16" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
                  <text x="408" y="154" text-anchor="middle" font-size="15">✂️</text>
                </g>
              </g>
              <g class="wire-cut">
                <path d="M207 140 C207 120, 266 232, 354 166" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M207 140 C207 120, 266 232, 354 166" fill="none" stroke="#3b82f6" stroke-width="8.5" stroke-linecap="round" />
                <line x1="356" y1="164" x2="366" y2="156" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="358" y1="167" x2="369" y2="165" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
                <path d="M430 156 C462 174, 482 196, 526 195" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M430 156 C462 174, 482 196, 526 195" fill="none" stroke="#3b82f6" stroke-width="8.5" stroke-linecap="round" />
                <line x1="428" y1="155" x2="416" y2="149" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="426" y1="158" x2="416" y2="160" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              </g>
            </g>

            <g id="m47-gate-sparks" style="display: none;">
              <path d="M562 146 L550 162 L564 162 L552 178 L576 158 L562 158 Z" fill="#fef08a" stroke="#dc2626" stroke-width="2" />
              <circle cx="586" cy="158" r="5" fill="#38bdf8" />
              <circle cx="576" cy="176" r="3.5" fill="#fef08a" />
            </g>
          </svg>
        </div>
        <div id="m47-status-banner" class="m47-status-banner">
          <span id="m47-status-text">⚡ ${L('Dò kỹ sơ đồ đấu dây từ Aptomat (L, N) và Thanh Tiếp Địa (⏚) rồi bấm thẳng vào 1 dây để cắt!', 'Trace the wiring from MCB (L, N) & Earth Busbar (⏚) carefully, then click a wire to cut!')}</span>
        </div>
      </div>
    `;
    ctx.overlay(wireModalEl);

    const cardEl = wireModalEl.querySelector('#m47-card');
    const gearGlovesEl = wireModalEl.querySelector('#m47-gear-gloves');
    const gearPliersEl = wireModalEl.querySelector('#m47-gear-pliers');
    const voltNeedleEl = wireModalEl.querySelector('#m47-volt-needle');
    const voltReadoutEl = wireModalEl.querySelector('#m47-volt-readout');
    const pilotBulbEl = wireModalEl.querySelector('#m47-pilot-bulb');
    const pilotHaloEl = wireModalEl.querySelector('#m47-pilot-halo');
    const gateSparksEl = wireModalEl.querySelector('#m47-gate-sparks');
    const zapFlashEl = wireModalEl.querySelector('#m47-zap-flash');
    const statusBannerEl = wireModalEl.querySelector('#m47-status-banner');
    const statusTextEl = wireModalEl.querySelector('#m47-status-text');
    const mcbSwitchEl = wireModalEl.querySelector('#m47-mcb-switch');

    const setModalBanner = (type, text) => {
      if (!statusBannerEl || !statusTextEl) return;
      statusBannerEl.className = `m47-status-banner ${type}`.trim();
      statusTextEl.textContent = text;
    };

    const triggerModalFx = (withZap = true) => {
      if (cardEl) {
        cardEl.classList.remove('m47-shaking');
        void cardEl.offsetWidth;
        cardEl.classList.add('m47-shaking');
      }
      if (withZap && zapFlashEl) {
        zapFlashEl.classList.remove('flash');
        void zapFlashEl.offsetWidth;
        zapFlashEl.classList.add('flash');
      }
    };

    const updateGearHud = () => {
      const hasGloves = inventory.has('gang_tay');
      const hasFakeGloves = inventory.has('gang_tay_nilon');
      const hasPliers = inventory.has('keo_cat_dien');
      const hasFakePliers = inventory.has('keo_ri_set');

      if (gearGlovesEl) {
        if (hasGloves) {
          gearGlovesEl.className = 'm47-gear-pill ok';
          gearGlovesEl.textContent = L('🧤 Găng tay cách điện: ✅ Đã mang', '🧤 Insulated Gloves: ✅ Equipped');
        } else if (hasFakeGloves) {
          gearGlovesEl.className = 'm47-gear-pill trap';
          gearGlovesEl.textContent = L('🧤 Găng tay nilon (Thùng rác): 🟡 Tạm có?', '🧤 Plastic Bag Gloves (Trash): 🟡 Equipped?');
        } else {
          gearGlovesEl.className = 'm47-gear-pill missing';
          gearGlovesEl.textContent = L('🧤 Găng tay cách điện: ❌ Chưa có', '🧤 Insulated Gloves: ❌ Missing');
        }
      }
      if (gearPliersEl) {
        if (hasPliers) {
          gearPliersEl.className = 'm47-gear-pill ok';
          gearPliersEl.textContent = L('✂️ Kéo chuyên dụng: ✅ Đã có', '✂️ Insulated Pliers: ✅ Equipped');
        } else if (hasFakePliers) {
          gearPliersEl.className = 'm47-gear-pill trap';
          gearPliersEl.textContent = L('✂️ Kéo rỉ sét (Thùng rác): 🟡 Tạm có?', '✂️ Rusty Scissors (Trash): 🟡 Equipped?');
        } else {
          gearPliersEl.className = 'm47-gear-pill missing';
          gearPliersEl.textContent = L('✂️ Kéo chuyên dụng: ❌ Chưa có', '✂️ Insulated Pliers: ❌ Missing');
        }
      }
    };

    const openWireModal = () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      sfx.click();
      updateGearHud();
      setModalBanner(
        '',
        L(
          '⚡ Dò kỹ sơ đồ đấu dây từ Aptomat (L, N) và Thanh Tiếp Địa (⏚) rồi bấm thẳng vào 1 dây để cắt!',
          '⚡ Trace the wiring from MCB (L, N) & Earth Busbar (⏚) carefully, then click a wire to cut!'
        )
      );
      modalOpen = true;
      wireModalEl.classList.add('show');
    };

    const syncOverlays = () => {
      if (currentScene === 'opposite') {
        const m = getBackdropMetrics(stageEl);
        busFgEl.style.left = `${Math.round(m.offsetX)}px`;
        busFgEl.style.top = `${Math.round(m.offsetY)}px`;
        busFgEl.style.width = `${Math.round(1280 * m.scale)}px`;
        busFgEl.style.height = `${Math.round(720 * m.scale)}px`;
      } else {
        busFgEl.style.display = 'none';
      }
    };

    ctx.on(window, 'resize', syncOverlays);

    ctx.onCleanup(() => {
      modalOpen = false;
      wireModalEl.classList.remove('show');
      busFgEl.style.display = 'none';
      busFgGroup?.classList.remove('bus-in', 'bus-out');
      teo.el.classList.remove('teo-flash');
      teo.el.querySelector('#m47-bulb-head')?.remove();
    });

    // Helper biến Tèo thành cái bóng đèn 1000W phát sáng!
    const turnTeoIntoLightbulb = () => {
      teo.el.classList.add('teo-flash');
      if (!teo.el.querySelector('#m47-bulb-head')) {
        const bulbEl = document.createElement('div');
        bulbEl.id = 'm47-bulb-head';
        bulbEl.textContent = '💡';
        teo.el.appendChild(bulbEl);
      }
    };

    // ---------------------------------------------------------------------
    // XỬ LÝ CẮT DÂY ĐIỆN & TROLL APTOMAT KEO 502
    // ---------------------------------------------------------------------
    ctx.on(mcbSwitchEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      sfx.click();
      mcbSwitchEl.classList.remove('m47-shaking');
      void mcbSwitchEl.offsetWidth;
      mcbSwitchEl.classList.add('m47-shaking');
      setModalBanner(
        'warn',
        L(
          '🤡 Cần gạt Aptomat bị Thầy Hiệu Trưởng đổ keo 502 cứng ngắc rồi! Không gạt tắt được đâu — tự dò dây cắt thôi!',
          '🤡 The Principal superglued the MCB breaker switch with Glue 502! You\'ll have to trace and cut a wire!'
        )
      );
    });

    const handleCutWire = (wireEl, wireType) => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;

      const hasPliers = inventory.has('keo_cat_dien');
      const hasFakePliers = inventory.has('keo_ri_set');
      const hasGloves = inventory.has('gang_tay');
      const hasFakeGloves = inventory.has('gang_tay_nilon');

      // 1) KHÔNG CÓ KÉO CHUYÊN DỤNG (KỂ CẢ KÉO THẬT LẪN KÉO RỈ THÙNG RÁC) -> SAO CẮT?!
      if (!hasPliers && !hasFakePliers) {
        sfx.blip();
        triggerModalFx(false);
        setModalBanner(
          'warn',
          L(
            '⚠️ Chưa có ✂️ Kéo chuyên dụng sao cắt được dây đồng bọc nhựa cứng ngắc này?! Sang đường hỏi mượn Chú Tư đã!',
            '⚠️ No ✂️ Insulated Pliers yet—can\'t cut this heavy copper wire! Cross the street and ask Uncle Tư!'
          )
        );
        teo.setMood(
          'confused',
          L(
            'Không có ✂️ Kéo Chuyên Dụng thì sao mà cắt được dây đồng bọc nhựa cứng ngắc này?! Phải băng qua đường hỏi mượn Kéo của Chú Tư đã! ✂️🔧',
            'Can\'t cut thick insulated copper wire without ✂️ Insulated Pliers!! Cross the street and ask Uncle Tư for pliers first! ✂️🔧'
          )
        );
        return;
      }

      busy = true;
      crossBtn.style.display = 'none';
      ctx.finish();

      // 1b) DÙNG KÉO THỦ CÔNG RỈ SÉT LƯỢM THÙNG RÁC -> ĐOẢN MẠCH THÀNH BÓNG ĐÈN LUÔN!
      if (!hasPliers && hasFakePliers) {
        sfx.zap();
        triggerModalFx(true);
        setModalBanner(
          'lose',
          L(
            '💡⚡ BẪY THÙNG RÁC! Kéo sắt rỉ cán trần dẫn điện 220V biến Tèo thành bóng đèn 1000W!',
            '💡⚡ TRASH TRAP! Uninsulated rusty scissors conducted 220V straight into Tèo!'
          )
        );
        teo.setMood('troll', L('Đỡ phải qua đường! Lấy cây ✂️ Kéo lượm thùng rác ra cắt đại luôn 🤡✂️', 'Who needs to cross the street! Using these trash-can ✂️ scissors 🤡✂️'));
        ctx.run(async () => {
          await ctx.wait(750);
          modalOpen = false;
          wireModalEl.classList.remove('show');
          await teo.moveTo({ left: '34%', duration: 650 });
          sfx.zap();
          turnTeoIntoLightbulb();
          await ctx.shakeStage(480);
          teo.setMood('cry', L('Á Á KÉO SẮT THÙNG RÁC CÁN KIM LOẠI DẪN ĐIỆN 220V BIẾN EM THÀNH BÓNG ĐÈN RỒI!! 💡⚡😭', 'OWW METAL SCISSORS FROM THE TRASH CONDUCTED 220V STRAIGHT INTO ME!! 💡⚡😭'));
          guard.setMood('stare', L('Đã bảo đồ lượm thùng rác toàn đồ bẫy mà còn ham... sáng rực luôn 🗿💡', 'Trash can loot is nothing but traps—look at you glowing now 🗿💡'));
          await ctx.wait(1200);
          ctx.lose(
            L('💡 BẪY THÙNG RÁC — KÉO DỎM CHÁY ĐÈN!', '💡 TRASH TRAP — CONDUCTIVE SCISSORS!'),
            L(
              'Tin tưởng lượm ✂️ Kéo Thủ Công Rỉ Sét cán sắt trần trong thùng rác đi cắt điện 220V — giật thành bóng đèn 1000W ngay lập tức! Phải qua đường mượn Kéo chuyên dụng của Chú Tư cơ 🤡💡',
              'Used uninsulated ✂️ Rusty Scissors from the trash can on 220V—instant 1000W lightbulb! Should\'ve borrowed Uncle Tư\'s specialized pliers 🤡💡'
            )
          );
        });
        return;
      }

      // 2) CÓ KÉO NHƯNG KHÔNG CÓ GĂNG TAY CÁCH ĐIỆN THẬT (KHÔNG MANG HOẶC MANG GĂNG TAY NILON THÙNG RÁC) -> THÀNH BÓNG ĐÈN!
      if (!hasGloves) {
        sfx.zap();
        triggerModalFx(true);
        setModalBanner(
          'lose',
          hasFakeGloves
            ? L('💡⚡ Găng tay nilon thùng rác tan chảy! 220V giật Tèo sáng như đèn pha 1000W!', '💡⚡ Trash plastic gloves melted! 220V turned Tèo into a 1000W floodlight!')
            : L('💡⚡ QUÊN ĐEO GĂNG TAY CÁCH ĐIỆN! 220V giật Tèo sáng như đèn pha 1000W!', '💡⚡ FORGOT INSULATED GLOVES! 220V lit Tèo up like a 1000W floodlight!')
        );
        teo.setMood(
          'troll',
          hasFakeGloves
            ? L('Có 🧤 găng tay nilon ăn xôi lượm thùng rác rồi, tiết kiệm khỏi xin Bảo vệ!! ✂️🤡', 'Got plastic snack gloves from the trash, good enough!! ✂️🤡')
            : L('Có kéo chuyên dụng rồi, cắt luôn khỏi cần găng tay bảo vệ cho rườm rà!! ✂️🤡', 'Got the pliers—who needs rubber gloves, cutting straight in!! ✂️🤡')
        );
        ctx.run(async () => {
          await ctx.wait(750);
          modalOpen = false;
          wireModalEl.classList.remove('show');
          await teo.moveTo({ left: '34%', duration: 650 });
          sfx.zap();
          turnTeoIntoLightbulb();
          await ctx.shakeStage(460);
          teo.setMood(
            'cry',
            hasFakeGloves
              ? L('Á Á GĂNG TAY NILON THÙNG RÁC TAN CHẢY!! ĐIỆN 220V BIẾN EM THÀNH BÓNG ĐÈN RỒI!! 💡⚡😭', 'OWW TRASH PLASTIC GLOVES MELTED RIGHT THROUGH!! TURNED INTO A 1000W BULB!! 💡⚡😭')
              : L('Á Á QUÊN ĐEO GĂNG TAY CÁCH ĐIỆN!! ĐIỆN 220V CHẠY QUA NGƯỜI EM SÁNG NHƯ CÁI BÓNG ĐÈN RỒI!! 💡⚡😭', 'OWW FORGOT INSULATED GLOVES!! 220V SURGED STRAIGHT THROUGH ME INTO A GIANT LIGHTBULB!! 💡⚡😭')
          );
          guard.setMood('blank', L('Không chịu bấm vô tui mượn găng tay cao su 1000V... giờ đứng sáng như đèn pha luôn 🗿💡', 'Didn\'t ask me for my 1000V rubber gloves... shining like a headlight now 🗿💡'));
          principal.setMood('troll', L('Đứng đó làm bóng đèn đường 1000W luôn đi em!! 🤡💡', 'Stand right there and be a 1000W streetlamp!! 🤡💡'));
          await ctx.wait(1200);
          ctx.lose(
            L('💡 THÀNH CÁI BÓNG ĐÈN LUÔN!', '💡 HUMAN 1000W LIGHTBULB!'),
            hasFakeGloves
              ? L(
                  'Đeo 🧤 Găng Tay Nilon Bốc Xôi lượm từ thùng rác đi cắt 220V — nilon mỏng dính không cách điện biến Tèo thành bóng đèn 1000W! Phải bấm mượn găng cao su thật của Bác Bảo Vệ nha 🤡💡',
                  'Used 🧤 Plastic Trash Gloves instead of borrowing real 1000V rubber gloves from the Guard—220V turned Tèo into a giant lightbulb 🤡💡'
                )
              : L(
                  'Có ✂️ Kéo Chuyên Dụng mà quên bấm mượn 🧤 Găng Tay Cách Điện của Bác Bảo Vệ — dòng 220V chạy thẳng qua người biến Tèo thành bóng đèn sáng chói 🤡💡',
                  'Used ✂️ Pliers without borrowing 🧤 Insulated Gloves from the Guard—220V lit Tèo up like a giant lightbulb 🤡💡'
                )
          );
        });
        return;
      }

      // 3) CÓ ĐỦ KÉO + GĂNG TAY -> CẮT ĐỨT DÂY TRONG TỦ ĐIỆN & PHẢN HỒI MẠCH THẬT!
      wireEl.classList.add('is-cut');

      if (wireType === 'neutral') {
        sfx.zap();
        triggerModalFx(true);
        if (gateSparksEl) {
          gateSparksEl.style.display = 'block';
          gateSparksEl.classList.add('m47-spark-active');
        }
        setModalBanner(
          'lose',
          L(
            '⚡ CẮT NHẦM DÂY NGUỘI (N)! Đồng hồ vẫn 220V — Dây Nóng (L) vẫn cấp điện ra cổng sắt, sờ vào vẫn giật!',
            '⚡ CUT NEUTRAL (N)! Meter STILL reads 220V — Live Phase (L) still feeds the gate!'
          )
        );
        teo.setMood('troll', L('Cắt phăng 🔵 Dây Nguội (N) rồi! Để ra mở cổng vô lớp... 🤡✂️', 'Snipped the 🔵 Neutral Wire (N)! Time to open the gate... 🤡✂️'));
        ctx.run(async () => {
          await ctx.wait(950);
          modalOpen = false;
          wireModalEl.classList.remove('show');
          await teo.moveTo({ left: '34%', duration: 550 });
          await teo.moveTo({ left: '61%', duration: 750 });
          sfx.zap();
          turnTeoIntoLightbulb();
          await ctx.shakeStage(440);
          teo.setMood('cry', L('Ủa cắt Dây Nguội rồi mà sao chạm cổng vẫn giật thành bóng đèn thế này?! 💡⚡😭', 'Wait I cut Neutral so why did touching the gate still turn me into a lightbulb?! 💡⚡😭'));
          principal.setMood('troll', L('Dốt Vật Lý à?! Cắt Dây Nguội (N) thì Dây Nóng (L - 220V) vẫn nằm chình ình trên cổng sắt — chạm vô là nối đất qua người em luôn!! ⚡🤡', 'Failed Physics?! Cutting Neutral (N) leaves Live 220V (L) energized on the iron gate—you became the ground wire!! ⚡🤡'));
          await ctx.wait(1200);
          ctx.lose(
            L('⚡ CẮT NHẦM DÂY NGUỘI (N)!', '⚡ CUT NEUTRAL INSTEAD OF LIVE!'),
            L(
              'Cắt Dây Nguội (N) mà chừa Dây Pha Nóng (L — 220V) nối vào cổng sắt khiến Tèo vừa sờ cổng là thành bóng đèn nối đất ngay tại chỗ 🤡⚡',
              'Cutting Neutral (N) left Live 220V (L) feeding the metal gate—touching it turned Tèo into a grounded human bulb 🤡⚡'
            )
          );
        });
        return;
      }

      if (wireType === 'earth') {
        sfx.zap();
        triggerModalFx(true);
        if (gateSparksEl) {
          gateSparksEl.style.display = 'block';
          gateSparksEl.classList.add('m47-spark-active');
        }
        setModalBanner(
          'lose',
          L(
            '⚡ CẮT NHẦM DÂY TIẾP ĐỊA (PE)! Mất chống giật trong khi đồng hồ vẫn 220V nguyên si — giật gấp đôi!',
            '⚡ CUT EARTH (PE)! Lost safety grounding while 220V remains live — double shock!'
          )
        );
        teo.setMood('troll', L('Cắt 🟡🟢 Dây Tiếp Địa (PE) gọn tủ điện luôn!! Ra mở cổng thôi 🤡✂️', 'Snipping the 🟡🟢 Earth Wire (PE)! Gate should open now 🤡✂️'));
        ctx.run(async () => {
          await ctx.wait(950);
          modalOpen = false;
          wireModalEl.classList.remove('show');
          await teo.moveTo({ left: '34%', duration: 550 });
          await teo.moveTo({ left: '61%', duration: 750 });
          sfx.zap();
          turnTeoIntoLightbulb();
          await ctx.shakeStage(480);
          teo.setMood('cry', L('Á CẮT DÂY TIẾP ĐỊA XONG NÓ GIẬT GẤP ĐÔI THÀNH ĐÈN PHA LUÔN!! 💡⚡😭', 'OWW CUTTING EARTH MADE IT SHOCK TWICE AS HARD!! 💡⚡😭'));
          guard.setMood('stare', L('Nó cắt đứt luôn Dây Tiếp Địa chống giật (PE) trong khi Dây Nóng 220V vẫn cắm kìa trời ơi... 🗿⚡', 'He literally cut the protective Earth wire while Live 220V is still on... 🗿⚡'));
          await ctx.wait(1200);
          ctx.lose(
            L('⚡ CẮT NHẦM DÂY TIẾP ĐỊA (PE)!', '⚡ CUT THE EARTH WIRE (PE)!'),
            L(
              'Cắt đứt Dây Tiếp Địa bảo vệ (PE) làm mất đường thoát dòng rò trong khi Dây Nóng 220V vẫn nguyên si — chạm cổng là giật sáng hơn đèn pha 🤡⚡',
              'Cutting the safety Earth wire while Live 220V remained connected shocked Tèo brighter than a floodlight 🤡⚡'
            )
          );
        });
        return;
      }

      // 4) ĐÁP ÁN ĐÚNG: CẮT 🔴 DÂY NÓNG / DÂY PHA (L) ĐỂ NGẮT HOÀN TOÀN 220V!
      sfx.combine();
      if (voltNeedleEl) voltNeedleEl.style.transform = 'rotate(-52deg)';
      if (voltReadoutEl) {
        voltReadoutEl.textContent = '0V';
        voltReadoutEl.setAttribute('fill', '#4ade80');
      }
      if (pilotBulbEl) pilotBulbEl.setAttribute('fill', '#450a0a');
      if (pilotHaloEl) pilotHaloEl.setAttribute('opacity', '0');
      setModalBanner(
        'win',
        L(
          '✅ NGẮT SẠCH 220V! Cắt đúng Dây Pha Nóng (L) — Kim áp tụt về 0V, khóa cổng tự bung!',
          '✅ 220V KILLED CLEAN! Live Phase (L) severed — Meter dropped to 0V, gate lock popping open!'
        )
      );

      teo.setMood(
        'troll',
        L(
          'Đủ 🧤 Găng Tay + ✂️ Kéo Chuyên Dụng cắt đứt thẳng 🔴 DÂY NÓNG (L) rồi!! Đồng hồ tụt về 0V — khóa điện tự bung luôn nè Thầy ơi!! 🤡⚡✂️',
          '🧤 Gloves + ✂️ Pliers ready—snipped the 🔴 LIVE WIRE (L) clean!! Meter dropped to 0V—electronic lock popped wide open!! 🤡⚡✂️'
        )
      );
      ctx.run(async () => {
        await ctx.wait(1100);
        modalOpen = false;
        wireModalEl.classList.remove('show');
        await teo.moveTo({ left: '34%', duration: 650 });
        sfx.pickup();
        const boxLed = ctx.backdropEl.querySelector('#m47-box-led');
        const boxVolt = ctx.backdropEl.querySelector('#m47-box-volt');
        if (boxLed) boxLed.setAttribute('fill', '#22c55e');
        if (boxVolt) {
          boxVolt.setAttribute('fill', '#4ade80');
          boxVolt.textContent = '0V';
        }
        await ctx.wait(650);
        principal.setMood(
          'dizzy',
          L(
            'Ủa... đeo găng tay mượn kéo dò đúng Dây Pha Nóng (L) giữa mớ dây rối rắm ngắt sạch 220V luôn hả?! Khóa cổng sập rồi... vô lớp đi em!! 🤯📏',
            'Wait... you traced the tangled box, wore gloves & pliers, and cut the Live Phase Wire (L) cleanly?! Lock died... get to class!! 🤯📏'
          )
        );
        guard.setMood('blank', L('Chuẩn bài an toàn điện 10 điểm luôn cháu 🗿👍', '10/10 electrical safety, kiddo 🗿👍'));
        ctx.scene.setState('gateOpen', true);
        await ctx.wait(1000);
        await teo.moveTo({ left: '76%', duration: 1550 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(550);
        ctx.win(
          L('⚡ CẮT CHUẨN DÂY NÓNG (L) — QUA MÀN 47!', '⚡ CUT THE LIVE WIRE (L) — LEVEL 47 CLEARED!'),
          L(
            'Chuẩn kỹ sư điện luôn! Đủ 🧤 Găng Tay Cách Điện + ✂️ Kéo Chuyên Dụng, dò đúng sơ đồ đấu nối cắt 🔴 Dây Nóng (L) để đưa áp về 0V an toàn (thay vì cắt nhầm Dây Nguội N hay Tiếp Địa PE) 🤡⚡',
            'True electrical engineer move! Equipped 🧤 Gloves + ✂️ Pliers, traced the tangled circuit, and severed 🔴 Live Wire (L) down to 0V safely instead of cutting Neutral or Earth 🤡⚡'
          )
        );
      });
    };

    wireModalEl.querySelectorAll('.m47-cut-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        handleCutWire(btn, btn.dataset.wire);
      });
    });

    ctx.on(wireModalEl.querySelector('#m47-modal-close'), 'click', e => {
      e.stopPropagation();
      if (busy) return;
      sfx.click();
      modalOpen = false;
      wireModalEl.classList.remove('show');
    });

    // ---------------------------------------------------------------------
    // MƯỢN GĂNG TAY TỪ BẢO VỆ & KÉO CẮT ĐIỆN TỪ CHÚ TƯ (GIẤU TRONG HỘI THOẠI)
    // ---------------------------------------------------------------------
    const giveGloves = () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy || tookGloves) return;
      tookGloves = true;
      sfx.pickup();
      inventory.add({
        id: 'gang_tay',
        name: L('Găng Tay Cách Điện', 'Insulated Gloves'),
        icon: '🧤',
        desc: L('Găng tay cao su 1000V của Bác Bảo Vệ — thiếu nó đi cắt điện 220V là sáng như bóng đèn ngay!', 'Guard\'s 1000V rubber gloves—cutting 220V without them makes you glow like a bulb!')
      });
      guard.setMood('blank', L('Cho cháu mượn đôi 🧤 Găng Tay Cách Điện 1000V nè — nhớ qua Chú Tư xin thêm cây kéo chuyên dụng nữa nha 🗿', 'Here, borrow my 🧤 1000V Insulated Gloves—ask Uncle Tư across the street for pliers too 🗿'));
      teo.setMood('troll', L('Xin được 🧤 Găng Tay Cách Điện của Bác Bảo Vệ rồi! Giờ qua đường hỏi Chú Tư mượn ✂️ Kéo chuyên dụng thôi 🤡', 'Borrowed 🧤 Insulated Gloves from the Guard! Now across the street to ask Uncle Tư for ✂️ Pliers 🤡'));
    };

    const givePliers = () => {
      if (currentScene !== 'opposite' || ctx.isFinished() || busy || tookPliers) return;
      tookPliers = true;
      sfx.pickup();
      inventory.add({
        id: 'keo_cat_dien',
        name: L('Kéo Cắt Điện', 'Insulated Pliers'),
        icon: '✂️',
        desc: L('Kéo cắt điện chuyên dụng cán bọc nhựa của Chú Tư — dùng chung với 🧤 Găng Tay để cắt dây trong tủ điện!', 'Uncle Tư\'s specialized pliers—pair with 🧤 Gloves to cut inside the electrical box!')
      });
      repairman.setMood('troll', L('Cây ✂️ Kéo Cắt Điện Chuyên Dụng của chú đây! Nhớ mang 🧤 Găng Tay và cắt đúng Dây Pha Nóng (L) kẻo vẫn giật banh nóc đó 🔧⚡', 'Take my ✂️ Insulated Pliers! Wear 🧤 Gloves and cut the Live Phase Wire (L) or the gate still fries you 🔧⚡'));
      teo.setMood(
        'troll',
        L('Chú Tư cho mượn ✂️ Kéo Cắt Điện Chuyên Dụng rồi! Băng qua đường về Cổng Trường xử lý tủ điện 220V thôi 🤡', 'Uncle Tư lent me the ✂️ Insulated Pliers! Back across the street to cut that 220V gate power 🤡')
      );
    };

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC NHÂN VẬT
    // ---------------------------------------------------------------------
    const guardLines = [
      L('Đã đưa đôi 🧤 Găng Tay Cách Điện rồi đó — đừng tay không đi sửa điện kẻo sáng như bóng đèn 🗿🧤', 'Already lent you my 🧤 Insulated Gloves—don\'t turn into a lightbulb 🗿🧤'),
      L('Học Kỹ Thuật Điện nhớ kỹ nha: Dây Nóng (L) mới mang điện 220V ra cổng, cắt nhầm Dây Nguội (N) là cổng vẫn nhiễm điện nóng sờ vô vẫn giật nối đất đó! ⚡', 'Remember Electrical Eng 101: Live (L) feeds 220V to the gate; cut Neutral (N) instead and the metal gate stays hot at 220V! ⚡')
    ];
    let guardIdx = 0;
    guard.onClick(
      () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        if (!tookGloves) {
          giveGloves();
          return;
        }
        guard.say(guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      },
      { allowWithItem: true }
    );

    const repairmanLines = [
      L('Cây ✂️ Kéo Cắt Điện Chuyên Dụng chú đưa rồi đó — cẩn thận đồ rỉ sét trong thùng rác ngoài cổng trường toàn bẫy không à nha 🔧🤡', 'Already gave you my ✂️ Insulated Pliers—watch out for trash can junk, those are pure traps 🔧🤡'),
      L('Dây Đỏ là Pha Nóng (L - 220V), Xanh Dương là Trung Tính/Nguội (N), còn Vàng-Xanh là Tiếp Địa (PE) — chọn kỹ trước khi bấm kéo nha cháu 🤡⚡', 'Red is Live Phase (L - 220V), Blue is Neutral (N), Yellow-Green is Earth (PE)—think before you snip 🤡⚡')
    ];
    let repairmanIdx = 0;
    repairman.onClick(
      () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busy) return;
        if (!tookPliers) {
          givePliers();
          return;
        }
        repairman.say(repairmanLines[repairmanIdx]);
        repairmanIdx = (repairmanIdx + 1) % repairmanLines.length;
      },
      { allowWithItem: true }
    );

    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      crossBtn.style.display = 'none';
      principal.setMood('rage', L('Chưa cắt được nguồn 220V mà dám lảng vảng trước mặt thầy à?! VỀ NHÀ!! 📏⚡', 'Gate is still 220V hot and you walk up to me?! GO HOME!! 📏⚡'));
      teo.setMood('cry', L('Á thầy ơi cho em vô lớp đi mà 😭', 'Please let me in, sir 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('⚡ CỔNG CÒN ĐẦY ĐIỆN!', '⚡ STILL LOCKED & LIVE!'),
          L('Cổng đang chạy điện 220V gắt quá — lo thu thập đủ Găng Tay + Kéo rồi mở Tủ Điện trên tường cắt đúng dây đi 🤡⚡', 'Gather Gloves + Pliers and cut the right wire inside the Electrical Box on the wall first 🤡⚡')
        );
      });
    });

    teo.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (currentScene === 'front') {
          if (!tookGloves) {
            teo.say(L('Hỏi Bác Bảo Vệ xin mượn 🧤 Găng Tay Cách Điện trước đã!', 'Ask the Guard to borrow 🧤 Insulated Gloves first!'));
          } else if (!tookPliers) {
            teo.say(L('Có găng tay rồi! Bấm "⬇️ Băng Qua Đường" sang Sửa Xe Chú Tư hỏi mượn ✂️ Kéo Chuyên Dụng nào!', 'Got gloves! Click "⬇️ Cross the Street" and ask Uncle Tư for ✂️ Pliers!'));
          } else {
            teo.say(L('Đủ 🧤 Găng Tay + ✂️ Kéo Chuyên Dụng rồi! Bấm mở ⚡ Tủ Điện 220V trên tường rồi cắt đúng dây thôi!', 'Got 🧤 Gloves + ✂️ Pliers! Open the ⚡ 220V Electrical Box on the wall!'));
          }
        } else if (currentScene === 'opposite') {
          teo.say(
            tookPliers
              ? L('Mượn được ✂️ Kéo rồi! Băng qua đường về Cổng Trường cắt điện thôi! 🏃', 'Got the ✂️ Pliers! Cross back to the Gate and cut the power! 🏃')
              : L('Bấm vào Chú Tư để hỏi mượn ✂️ Kéo Cắt Điện Chuyên Dụng đi nào!', 'Click Uncle Tư to borrow his ✂️ Insulated Pliers!')
          );
        }
      },
      { allowWithItem: true }
    );

    // ---------------------------------------------------------------------
    // CẢNH 1: CỔNG TRƯỚC (school_front)
    // ---------------------------------------------------------------------
    const triggerGateTrap = () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      crossBtn.style.display = 'none';
      sfx.zap();
      turnTeoIntoLightbulb();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng 220V chưa ngắt!! Sáng thành bóng đèn luôn rồi!! 💡⚡', 'Ow ow the 220V gate isn\'t cut yet!! Turning into a lightbulb!! 💡⚡'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('⚡ CỔNG VẪN 220V!', '⚡ GATE STILL 220V!'),
          L('Chưa cắt đúng dây trong ⚡ Tủ Điện trên tường mà đã sờ cổng — giật sáng như bóng đèn luôn 🤡⚡', 'Shouldn\'t touch the electric gate before cutting the right wire in the ⚡ Electrical Box 🤡⚡')
        );
      });
    };

    const wireFrontScene = () => {
      currentScene = 'front';
      ctx.setScene('school_front');
      ctx.scene.setState('gateOpen', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(true);
      principal.setVisible(true);
      repairman.setVisible(false);
      teo.setVisible(true);
      teo.setPos({ left: '11%', bottom: '13%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
      syncOverlays();

      // Chèn Tủ Điện 220V vào SVG ngay trước #foreground-bushes để nằm sau bụi cây
      const backdropSvg = ctx.backdropEl.querySelector('svg');
      const bushesEl = backdropSvg?.querySelector('#foreground-bushes');
      if (backdropSvg && bushesEl && !backdropSvg.querySelector('#m47-elec-box')) {
        const elecG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        elecG.id = 'm47-elec-box';
        elecG.setAttribute('class', 'interactive-prop');
        elecG.setAttribute('transform', 'translate(499, 434) scale(0.84)');
        elecG.innerHTML = `
          <title>${L('Tủ Điện Cổng Trường 220V — Bấm để kiểm tra!', '220V Gate Electrical Box — Click to inspect!')}</title>
          <path d="M74 48 L98 48" stroke="#0f172a" stroke-width="7" stroke-linecap="round" />
          <rect x="8" y="8" width="68" height="80" rx="7" fill="#cbd5e1" stroke="#0f172a" stroke-width="3.5" />
          <rect x="14" y="14" width="56" height="68" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
          <polygon points="42,20 26,48 58,48" fill="#fde047" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M44 27 L38 37 L44 37 L40 45 L48 35 L42 35 Z" fill="#dc2626" />
          <circle id="m47-box-led" cx="24" cy="60" r="4.5" fill="#ef4444" stroke="#0f172a" stroke-width="1.8" />
          <rect x="33" y="55" width="32" height="12" rx="2.5" fill="#0f172a" />
          <text id="m47-box-volt" x="49" y="64" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="8.2" font-weight="900">220V</text>
          <rect x="61" y="38" width="6" height="18" rx="2" fill="#475569" stroke="#0f172a" stroke-width="1.5" />
        `;
        backdropSvg.insertBefore(elecG, bushesEl);
      }
      ctx.scene.hotspot('#m47-elec-box').onClick(openWireModal, { allowWithItem: true });

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: false });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: false });
      ctx.scene.hotspot('#rules-board').onClick(() => {
        teo.say(L('Nội quy an toàn điện: "Luôn mang găng tay cách điện và ngắt đúng Dây Pha (L) trước khi chạm tải!" ⚡📜', 'Safety Rule: "Always wear insulated gloves and cut the Live Phase (L) before touching the load!" ⚡📜'));
      });
      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        if (trashLoots === 0) {
          trashLoots = 1;
          sfx.pickup();
          inventory.add({
            id: 'gang_tay_nilon',
            name: L('Găng Tay Nilon', 'Plastic Bag Gloves'),
            icon: '🧤',
            desc: L('Găng tay nilon mỏng dính ăn xôi sáng lượm từ thùng rác — nhìn giống găng tay cách điện phết... phải không? 🤡', 'Thin plastic breakfast gloves from the trash can—looks almost insulated... right? 🤡')
          });
          teo.say(L('Ối giời lục thùng rác lượm được đôi 🧤 Găng Tay Nilon ăn xôi nè!! Đỡ phải xin Bảo vệ luôn hihi 🤡', 'Whoa rummaged the trash and found 🧤 Plastic Gloves!! Who needs the Guard now hehe 🤡'));
        } else if (trashLoots === 1) {
          trashLoots = 2;
          sfx.pickup();
          inventory.add({
            id: 'keo_ri_set',
            name: L('Kéo Sắt Rỉ Sét', 'Rusty Scissors'),
            icon: '✂️',
            desc: L('Kéo cắt giấy thủ công bằng sắt rỉ sét lượm từ thùng rác — cán kim loại trần bóng loáng luôn! 🤡', 'Rusty craft scissors from the trash can—bare metal handles and all! 🤡')
          });
          teo.say(L('Lại móc thêm được cây ✂️ Kéo Sắt Rỉ Sét trong thùng rác nè!! Đủ bộ "tự hủy" luôn rồi đó 🤡✂️', 'Fished out some ✂️ Rusty Scissors from the trash too!! Full DIY disaster kit 🤡✂️'));
        } else {
          teo.say(L('Đáy thùng rác sạch bóng rồi — toàn đồ bẫy không đó, coi chừng thành bóng đèn 1000W nha!! 🤡', 'Trash can is empty now—pretty sure all that loot is a 1000W lightbulb trap!! 🤡'));
        }
      });
    };

    // ---------------------------------------------------------------------
    // CẢNH 2: VỈA HÈ BÊN ĐƯỜNG (opposite_street)
    // ---------------------------------------------------------------------
    const wireOppositeScene = () => {
      currentScene = 'opposite';
      ctx.setScene('opposite_street');
      ctx.scene.setState('busArriving', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(false);
      principal.setVisible(false);
      repairman.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '44%', bottom: '12%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School');
      syncOverlays();

      const triggerBusTrap = () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busTrapped || busy) return;
        busTrapped = true;
        ctx.finish();
        crossBtn.style.display = 'none';
        sfx.clock();
        const bgBus = ctx.backdropEl.querySelector('#passing-bus');
        if (bgBus) bgBus.style.display = 'none';
        ctx.scene.setState('busArriving', true);
        busFgEl.style.display = 'block';
        busFgGroup?.classList.remove('bus-out');
        void busFgEl.offsetWidth;
        busFgGroup?.classList.add('bus-in');
        teo.setMood('troll', L('Xe buýt 08 tới kìa! Thôi lên xe về ngủ đỡ suy nghĩ dây Nóng dây Nguội 🚌🤡', 'Bus 08 is here! Skipping electrical engineering to go back to sleep 🚌🤡'));

        ctx.run(async () => {
          await ctx.wait(750);
          await teo.moveTo({ left: '24%', bottom: '13%', duration: 600 });
          await teo.fadeOut(220);
          busFgGroup?.classList.add('bus-out');
          await ctx.wait(700);
          ctx.lose(
            L('🚌 LÊN NHẦM TUYẾN 08: P. NGỦ NƯỚNG!', '🚌 BOARDED BUS 08 TO SLEEPY WARD!'),
            L('Lười cắt điện nên leo lên tuyến 08 đi một chiều về P. Ngủ Nướng luôn rồi 🤡', 'Gave up on electrical wiring and rode one-way to Sleepy Ward 🤡')
          );
        });
      };

      ctx.scene.hotspot('#bus-stop-pole').onClick(triggerBusTrap, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(triggerBusTrap, { allowWithItem: true });
      ctx.scene.hotspot('#repair-a-sign').onClick(
        () => teo.say(L('Vá ép 5k, mượn kéo miễn phí — bấm thẳng vào Chú Tư để xin mượn ✂️ Kéo Cắt Điện nhé!', '5k tire patch, free tool loan—click Uncle Tư directly to borrow ✂️ Pliers!')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#oil-spill').onClick(
        () => teo.say(L('Vũng nhớt đen bóng — né ra kẻo trượt té 🛢️', 'Slippery oil puddle—stay clear 🛢️')),
        { allowWithItem: true }
      );
    };

    // ---------------------------------------------------------------------
    // CẢNH 3: MINIGAME BĂNG QUA ĐƯỜNG (road_crossing)
    // ---------------------------------------------------------------------
    const startRoadCrossing = direction => {
      if (busy) return;
      crossingCtrl.start({
        direction,
        onBeforeStart: () => {
          currentScene = 'crossing';
          crossBtn.blur?.();
          crossBtn.style.display = 'none';
          busFgEl.style.display = 'none';
          inventory.setVisible(false);

          guard.setVisible(false);
          principal.setVisible(false);
          repairman.setVisible(false);
          teo.setVisible(false);
        },
        onBack: dir => {
          if (dir === 'to_opposite') {
            wireFrontScene();
            teo.setMood('confused', L('Quay lại kiểm tra Cổng Trường xíu đã! 🏃', 'Back to check the School Gate for a sec! 🏃'));
          } else {
            wireOppositeScene();
            teo.setMood(
              tookPliers ? 'troll' : 'confused',
              tookPliers
                ? L('Quay lại Vỉa Hè Bên Đường xíu rồi về sau! 🏃', 'Popping back to the Opposite Sidewalk for a sec! 🏃')
                : L('Quay lại Vỉa Hè Bên Đường mượn kéo đã! ✂️', 'Back on the Opposite Sidewalk to borrow the pliers! ✂️')
            );
          }
        },
        onSuccess: dir => {
          if (dir === 'to_opposite') {
            wireOppositeScene();
            if (inventory.has('keo_cat_dien')) {
              teo.setMood('troll', L('Chú Tư cho mượn sẵn ✂️ Kéo rồi, quay về trường cắt dây thôi! 🤡', 'Already borrowed Uncle Tư\'s ✂️ Pliers—let\'s head back and cut power! 🤡'));
            } else {
              teo.setMood('confused', L('Sang tới Tiệm Sửa Xe Chú Tư rồi! Bấm vào Chú Tư để hỏi mượn ✂️ Kéo Cắt Điện Chuyên Dụng ngay thôi!', 'Made it to Uncle Tư\'s Repair Shop! Click Uncle Tư to borrow the ✂️ Insulated Pliers!'));
            }
          } else {
            wireFrontScene();
            if (inventory.has('keo_cat_dien') && inventory.has('gang_tay')) {
              teo.setMood('troll', L('Đủ 🧤 Găng Tay + ✂️ Kéo Chuyên Dụng rồi! Bấm mở ⚡ Tủ Điện 220V trên tường thôi 🤡', 'Got 🧤 Gloves + ✂️ Pliers! Click the ⚡ 220V Electrical Box on the wall 🤡'));
            } else if (inventory.has('keo_cat_dien')) {
              teo.setMood('confused', L('Có ✂️ Kéo rồi... khoan quên mượn 🧤 Găng Tay của Bác Bảo Vệ kìa!! Nhớ mượn kẻo thành bóng đèn á!! 🧤💡', 'Got ✂️ Pliers... wait, don\'t forget the Guard\'s 🧤 Insulated Gloves unless you want to become a lightbulb!! 🧤💡'));
            } else {
              teo.setMood('confused', L('Về tới Cổng Trường rồi... ủa khoan quên mượn ✂️ Kéo bên tiệm Chú Tư mất tiêu!! 🤦', 'Back at the Gate... wait, I forgot to borrow ✂️ Pliers at Uncle Tư\'s!! 🤦'));
            }
          }
        }
      });
    };

    ctx.on(crossBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy || crossingCtrl.isActive()) return;
      sfx.click();
      if (currentScene === 'front') {
        startRoadCrossing('to_opposite');
      } else if (currentScene === 'opposite') {
        startRoadCrossing('to_front');
      }
    });

    wireFrontScene();
  }
};
