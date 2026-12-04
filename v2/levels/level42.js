import { createRoadCrossingController, getBackdropMetrics } from '../assets/roadCrossingGame.js';

export const level42 = {
  id: 'level_42',
  category: 'craft',
  title: {
    vi: 'Màn 42: Đợi Đúng Xe Tìm A Kiệt',
    en: 'Level 42: Catch the Right Bus for A Jie'
  },
  hint: {
    vi: 'Tường chống vẽ bậy rồi! Sang trạm xe buýt đối diện đợi đúng xe đón A Kiệt 🚌🎥',
    en: 'Wall is anti-graffiti now! Cross over and catch the right bus for A Jie 🚌🎥'
  },
  hints: [
    {
      vi: 'Ở Cổng Trường không có đồ gì đâu — hãy bấm "⬇️ Băng Qua Đường" (né xe bằng ⬆️ / ⬇️) sang Vỉa Hè Bên Đường, rồi hỏi Chú Tư (#repairman) xem A Kiệt đang đi tuyến xe buýt số mấy!',
      en: 'Nothing useful at the School Gate—click "⬇️ Cross the Street" (dodge cars with ⬆️ / ⬇️) to the Opposite Sidewalk, then ask Uncle Tư (the mechanic) which bus route A Jie is riding!'
    },
    {
      vi: 'Chú Tư tiết lộ A Kiệt bị rớt ví hết sạch tiền nên bắt đúng tuyến màu XANH LÁ: Tuyến 36 (P. Mộng Mơ ↔ P. Hết Tiền)! Đừng vẫy nhầm xe 08, 77 hay 99 kẻo bị chở 1 chiều luôn đó — hãy đợi đúng Tuyến 36 dừng ở trạm rồi bấm "👋 Đón Xe Này!".',
      en: 'Uncle Tư reveals A Jie lost his wallet and is broke, so he took the GREEN route: Bus 36 (Dreamy Ward ↔ Broke Ward)! Do not board 08, 77, or 99 or you get shipped one-way—wait for Bus 36 to dock, then click "👋 Catch Bus!"'
    },
    {
      text: {
        vi: '1) Bấm "⬇️ Băng Qua Đường", né xe sang Vỉa Hè Bên Đường.\n2) Đợi đúng Tuyến 36 (xe xanh lá: P. Mộng Mơ ↔ P. Hết Tiền) dừng ở trạm rồi bấm "👋 Đón Xe Này!" để gặp A Kiệt.\n3) Băng qua đường quay về Cổng Trường, chọn 🎥 A Kiệt dùng lên Thầy Hiệu Trưởng.\n4) Chọn "🏆 Trao Cúp Hiệu Trưởng Thân Thiện Nhất ĐNÁ" để áp lực 2 triệu mắt xem khiến Thầy phải mở cổng!',
        en: '1) Click "⬇️ Cross the Street" and dodge cars onto the Opposite Sidewalk.\n2) Wait for Bus 36 (green bus: Dreamy Ward ↔ Broke Ward) to stop and click "👋 Catch Bus!" to meet A Jie.\n3) Cross back to the School Gate, select 🎥 A Jie, and use him on The Principal.\n4) Pick "🏆 Award Gentlest Principal in SEA" so 2M viewers pressure him into opening the gate!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.currentScene === 'crossing') {
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ / ⬇️ Né xe qua đường!', '⬆️ / ⬇️ Dodge traffic!') }];
        }
        if (s.panelOpen) {
          return [{ el: '#m42-btn-award', label: ctx.L('4️⃣ Chọn trao Cúp Thân Thiện LIVE!', '4️⃣ Award Gentlest Principal LIVE!') }];
        }

        if (!inv.has('a_kiet')) {
          if (s.currentScene !== 'opposite') {
            return [{ el: '#m41-cross-btn', label: ctx.L('1️⃣ Băng qua đường tìm A Kiệt!', '1️⃣ Cross street to find A Jie!') }];
          }
          if (s.dockedRouteId === '36') {
            return [{ el: '#m42-bus-hail-btn', label: ctx.L('2️⃣ Đúng Tuyến 36 rồi! Bấm Đón Xe!', '2️⃣ Bus 36 is here! Hail it!') }];
          }
          return [{ el: '#m42-bus-skip-btn', label: ctx.L('2️⃣ Đợi đúng Tuyến 36 (Xanh lá)!', '2️⃣ Wait for Green Bus 36!') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Đưa A Kiệt về Cổng Trường!', '3️⃣ Bring A Jie back to Gate!') }];
        }
        if (inv.getSelected()?.id !== 'a_kiet') {
          return [{ selector: '.tk-inv-slot[data-item-id="a_kiet"]', label: ctx.L('3️⃣ Chọn 🎥 A Kiệt trong túi!', '3️⃣ Select 🎥 A Jie in bag!') }];
        }
        return [{ el: ctx.actor('principal')?.el, label: ctx.L('3️⃣ Dùng A Kiệt lên Thầy!', '3️⃣ Use A Jie on Principal!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Nghe đồn idol A Kiệt sắp bắt xe buýt tới Vỉa Hè Bên Đường... mà trạm có 4 tuyến, lên nhầm xe là đi 1 chiều luôn đó cháu 🗿🚌',
        en: 'Word is A Jie is taking a bus to the Opposite Sidewalk... 4 routes stop there—board the wrong one and it\'s a one-way trip, kiddo 🗿🚌'
      }
    },
    teo: {
      left: '11%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Tường gạch chống vẽ bậy rồi! Nghe bảo idol A Kiệt sắp đi xe buýt tới bên kia đường, qua đón ảnh về troll Thầy tiếp thôi 🚌🎥',
        en: 'They anti-graffiti\'d the wall! Heard A Jie is riding a bus to the opposite street—let\'s catch his bus and troll The Principal again 🚌🎥'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Thầy xây tường chống vẽ bậy rồi nhé Tèo! Đừng hòng vẽ cửa hầm như Màn 41 nữa 📏🧱',
        en: 'I upgraded the wall with anti-graffiti coating, Tèo! No more Level 41 cartoon tunnels today 📏🧱'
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
    const vlogger = ctx.spawn('cn_vlogger', {
      left: '28%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    repairman.setVisible(false);
    vlogger.setVisible(false);

    let currentScene = 'front'; // 'front' | 'crossing' | 'opposite'
    let aKietFound = false;
    let dockedRouteId = null;
    let busCycleToken = 0;
    let skipWaitRequested = false;
    let busy = false;
    let panelOpen = false;

    ctx.state.getHintState = () => ({ currentScene, aKietFound, dockedRouteId, panelOpen });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:20 (TRỄ!)', '⏰ 07:20 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 5, 09/04/20XX', 'Thu, 09/04/20XX')
    });

    const crossingCtrl = createRoadCrossingController(ctx);

    const BUS_ROUTES = [
      {
        id: '08',
        color: '#0284c7',
        label: L('08 • P. TRỄ HỌC', '08 • TARDY WARD'),
        routeText: L('08: P. Ngủ Nướng ↔ P. Trễ Học', '08: Sleepy Ward ↔ Tardy Ward'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 08: P. NGỦ NƯỚNG!', '🚌 BOARDED BUS 08 TO SLEEPY WARD!'),
        loseDesc: L(
          'Sai xe rồi! Tuyến 08 phóng thẳng một chiều về P. Ngủ Nướng — A Kiệt chẳng thấy đâu còn Tèo ngủ bù tới mai luôn 🤡🚌',
          'Wrong bus! Route 08 speeds one-way to Sleepy Ward—no A Jie onboard and Tèo sleeps straight till tomorrow 🤡🚌'
        )
      },
      {
        id: '77',
        color: '#ea580c',
        label: L('77 • H. VÔ ĐỊNH', '77 • NOWHERE DIST.'),
        routeText: L('77: H. Kẹt Xe ↔ H. Vô Định', '77: Gridlock ↔ Nowhere Dist.'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 77: H. VÔ ĐỊNH!', '🚌 BOARDED BUS 77 TO NOWHERE!'),
        loseDesc: L(
          'Sai xe rồi! Tuyến 77 chở thẳng một chiều tới H. Vô Định mất sóng 4G, Tèo lạc trôi khỏi về trường luôn 🤡🚌',
          'Wrong bus! Route 77 drives one-way into Nowhere District with zero signal—lost forever 🤡🚌'
        )
      },
      {
        id: '36',
        color: '#16a34a',
        label: L('36 • P. HẾT TIỀN', '36 • BROKE WARD'),
        routeText: L('36: P. Mộng Mơ ↔ P. Hết Tiền', '36: Dreamy Ward ↔ Broke Ward'),
        isCorrect: true
      },
      {
        id: '99',
        color: '#9333ea',
        label: L('99 • H. GÃY CÁNH', '99 • LOSING STREAK'),
        routeText: L('99: P. Lên Rank ↔ H. Gãy Cánh', '99: Rank-Up ↔ Losing Streak'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 99: H. GÃY CÁNH!', '🚌 BOARDED BUS 99 TO LOSING STREAK!'),
        loseDesc: L(
          'Sai xe rồi! Tuyến 99 chở thẳng một chiều về H. Gãy Cánh gặp toàn đồng đội AFK, khỏi vào lớp luôn 🤡🚌',
          'Wrong bus! Route 99 heads one-way to Losing-Streak District full of AFK teammates 🤡🚌'
        )
      }
    ];

    // ---------------------------------------------------------------------
    // OVERLAYS
    // ---------------------------------------------------------------------
    const crossBtn = document.createElement('button');
    crossBtn.id = 'm41-cross-btn';
    crossBtn.type = 'button';
    crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
    ctx.overlay(crossBtn);

    const busFgEl = document.createElement('div');
    busFgEl.id = 'm42-bus-fg';
    busFgEl.innerHTML = `
      <svg viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g id="m42-passing-bus">
          <g stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85">
            <line x1="654" y1="572" x2="742" y2="572" />
            <line x1="668" y1="606" x2="778" y2="606" />
            <line x1="658" y1="648" x2="730" y2="648" />
          </g>
          <ellipse cx="425" cy="706" rx="235" ry="12" fill="rgba(15,23,42,0.45)" />
          <path id="m42-bus-body" d="M196 544 Q196 520 228 520 L634 520 Q652 520 652 538 L652 678 Q652 688 640 688 L204 688 Q192 688 192 676 Z" fill="#0284c7" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <rect x="195" y="616" width="454" height="32" fill="#f8fafc" />
          <rect x="195" y="644" width="454" height="10" fill="#facc15" />
          <rect x="210" y="530" width="166" height="24" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2" />
          <text id="m42-bus-sign" x="293" y="546" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">08 • P. TRỄ HỌC</text>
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
    const busFgGroup = busFgEl.querySelector('#m42-passing-bus');
    const busBodyEl = busFgEl.querySelector('#m42-bus-body');
    const busSignEl = busFgEl.querySelector('#m42-bus-sign');

    const busHudEl = document.createElement('div');
    busHudEl.id = 'm42-bus-hud';
    busHudEl.innerHTML = `
      <span class="m42-bus-pill" id="m42-hud-pill">--</span>
      <div class="m42-bus-meta">
        <div class="m42-bus-route" id="m42-hud-route">${L('⏳ Đang đợi xe buýt...', '⏳ Waiting for bus...')}</div>
        <div class="m42-bus-status" id="m42-hud-status">${L('Hỏi Chú Tư xem A Kiệt đi tuyến nào!', 'Ask Uncle Tư which route A Jie is on!')}</div>
      </div>
      <div class="m42-bus-actions">
        <button type="button" class="m42-bus-btn hail" id="m42-bus-hail-btn" disabled>${L('👋 Đón Xe!', '👋 Catch Bus!')}</button>
        <button type="button" class="m42-bus-btn skip" id="m42-bus-skip-btn">${L('⏩ Chuyến Sau', '⏩ Next Bus')}</button>
      </div>
    `;
    ctx.overlay(busHudEl);
    const hudPillEl = busHudEl.querySelector('#m42-hud-pill');
    const hudRouteEl = busHudEl.querySelector('#m42-hud-route');
    const hudStatusEl = busHudEl.querySelector('#m42-hud-status');
    const hailBtn = busHudEl.querySelector('#m42-bus-hail-btn');
    const skipBtn = busHudEl.querySelector('#m42-bus-skip-btn');

    const liveHudEl = document.createElement('div');
    liveHudEl.id = 'm42-live-hud';
    liveHudEl.innerHTML = `<span class="m31-live-dot"></span> ${L('🔴 LIVE • 2,000,000 Đang xem', '🔴 LIVE • 2,000,000 Watching')}`;
    ctx.overlay(liveHudEl);

    const danmakuLayerEl = document.createElement('div');
    danmakuLayerEl.id = 'm42-danmaku-layer';
    const danmakuMsgs = [
      { text: '36路公交车太稳了哈哈 😂', top: '17%', delay: '0s', dur: '5.3s', color: '#fef08a' },
      { text: '这就是东南亚最温柔校长吗？！🏆', top: '25%', delay: '0.6s', dur: '6.0s', color: '#4ade80' },
      { text: '两百万人看着呢快开门！！🚀', top: '34%', delay: '1.3s', dur: '5.5s', color: '#38bdf8' },
      { text: '666666 榜一大哥刷火箭了！！', top: '21%', delay: '2.0s', dur: '5.7s', color: '#ffffff' },
      { text: '校长笑得好勉强哈哈哈 🤡', top: '40%', delay: '2.7s', dur: '6.1s', color: '#fda4af' }
    ];
    danmakuLayerEl.innerHTML = danmakuMsgs
      .map(
        d =>
          `<span class="m31-danmaku" style="top:${d.top};animation-delay:${d.delay};animation-duration:${d.dur};color:${d.color};">${d.text}</span>`
      )
      .join('');
    ctx.overlay(danmakuLayerEl);

    const prankPanelEl = document.createElement('div');
    prankPanelEl.id = 'm42-prank-panel';
    prankPanelEl.innerHTML = `
      <div class="m31-panel-header">
        <span>${L('🎬 PHÒNG LIVE CỔNG TRƯỜNG 2.0 (CÙNG A KIỆT)', '🎬 GATE LIVESTREAM 2.0 (WITH A JIE)')}</span>
        <button type="button" id="m42-panel-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
      </div>
      <div class="m31-panel-sub">${L('A Kiệt đã bật đèn livestream 2 triệu người xem! Chọn chiêu troll Thầy Hiệu Trưởng:', 'A Jie lit up the 2M-viewer livestream! Pick how to troll The Principal:')}</div>
      <div class="m31-prank-grid">
        <button type="button" id="m42-btn-remix" class="m31-prank-btn">
          <span class="m31-prank-cn">🎛️ 电音鬼畜！</span>
          <b>${L('Remix Giọng Thầy Thành Nhạc Sàn', 'Remix Principal Voice to EDM')}</b>
          <small>${L('Cắt ghép câu "Đứng lại!" phát loa kẹo kéo LIVE', 'Auto-tune "Stop right there!" on loud speakers')}</small>
        </button>
        <button type="button" id="m42-btn-gift" class="m31-prank-btn">
          <span class="m31-prank-cn">🎁 神秘盲盒！</span>
          <b>${L('Tặng Hộp Quà Tài Trợ Của Chú Tư', 'Gift Uncle Tư\'s Mystery Box')}</b>
          <small>${L('Mở hộp quà bí mật trên sóng trực tiếp', 'Unbox a mystery repair-shop gift LIVE')}</small>
        </button>
        <button type="button" id="m42-btn-award" class="m31-prank-btn" style="grid-column: 1 / -1;">
          <span class="m31-prank-cn">🏆 国际颁奖！</span>
          <b>${L('Trao Cúp "Hiệu Trưởng Thân Thiện Nhất ĐNÁ" Trước 2M Khán Giả', 'Award "Gentlest Principal in SEA" Before 2M Viewers')}</b>
          <small>${L('Khen nức nở trên sóng quốc tế khiến Thầy ngại quá phải mở cổng!', 'Praise him internationally until peer pressure forces the gate open!')}</small>
        </button>
      </div>
    `;
    ctx.overlay(prankPanelEl);

    const syncBusPosition = () => {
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

    const stopBusLoop = () => {
      busCycleToken++;
      dockedRouteId = null;
      busHudEl.classList.remove('show');
      busFgEl.style.display = 'none';
      busFgGroup?.classList.remove('bus-in', 'bus-out');
    };

    const closePrankPanel = (hideVlogger = true) => {
      panelOpen = false;
      prankPanelEl.classList.remove('show');
      if (hideVlogger) {
        liveHudEl.classList.remove('show');
        danmakuLayerEl.classList.remove('show');
        if (currentScene === 'front') vlogger.setVisible(false);
      }
    };

    ctx.onCleanup(() => {
      stopBusLoop();
      closePrankPanel(true);
    });

    ctx.on(window, 'resize', syncBusPosition);

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC NHÂN VẬT
    // ---------------------------------------------------------------------
    const guardLines = [
      L('A Kiệt sắp đi xe buýt tới trạm Vỉa Hè Bên Đường đối diện đó... nhớ đợi đúng xe ảnh đi nha 🗿🚌', 'A Jie is arriving by bus at the Opposite Sidewalk... wait for the exact bus he rides 🗿🚌'),
      L('Lên nhầm tuyến xe khác là chở thẳng 1 chiều đi luôn khỏi về trường đó cháu...', 'Board the wrong bus and it ships you one-way out of town, kiddo...'),
      L('Qua bên đường hỏi Chú Sửa Xe thử xem ảnh đặt tuyến nào!', 'Ask the Mechanic across the street which route A Jie booked!')
    ];
    let guardIdx = 0;

    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    guard.onUse(
      'a_kiet',
      () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
        guard.say(L('Đừng quay tui, tui ngồi chốt bảo vệ vô tri ăn ảnh kém lắm... chĩa máy qua Thầy Hiệu Trưởng kìa 🗿🎥', 'Don\'t film me, I\'m not photogenic sitting in this booth... point the camera at The Principal 🗿🎥'));
        return false;
      },
      { consume: false }
    );

    const repairmanLines = [
      L(
        'Hồi nãy cậu Vlogger Trung Quốc A Kiệt nhắn WeChat bảo mới rớt ví hết sạch tiền, phải đi đúng tuyến xe XANH LÁ: Tuyến 36 (P. Mộng Mơ ↔ P. Hết Tiền) tới đây đó! 🚌💸',
        'A Jie texted me earlier—he lost his wallet and is flat broke, so he\'s riding the GREEN bus: Route 36 (Dreamy Ward ↔ Broke Ward) right here! 🚌💸'
      ),
      L(
        'Đừng vẫy nhầm xe 08, 77 hay 99 nha cháu! Lên sai xe là bị chở đi 1 chiều tới phường khác luôn á 🤡',
        'Don\'t wave down 08, 77, or 99! Wrong bus means a one-way ticket out of here 🤡'
      ),
      L(
        'Cứ ngồi ở trạm đợi Tuyến 36 màu XANH LÁ cập bến rồi bấm đón là gặp A Kiệt liền!',
        'Just wait at the stop until the GREEN Route 36 bus docks, then catch it to meet A Jie!'
      )
    ];
    let repairmanIdx = 0;
    repairman.onClick(
      () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busy) return;
        repairman.say(repairmanLines[repairmanIdx]);
        repairmanIdx = (repairmanIdx + 1) % repairmanLines.length;
      },
      { allowWithItem: true }
    );

    repairman.onUse(
      'a_kiet',
      () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busy) return false;
        repairman.setMood('troll', L('A Kiệt quay tiệm chú nhớ PR vá ép 5k giùm chú nha!! 🤡🔧', 'Hey A Jie, shout out my 5k tire patches on your stream!! 🤡🔧'));
        return false;
      },
      { consume: false }
    );

    teo.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (currentScene === 'front') {
          teo.say(
            inventory.has('a_kiet')
              ? L('Có 🎥 A Kiệt rồi! Chọn A Kiệt trong túi rồi bấm vô Thầy Hiệu Trưởng để bật livestream! 🤡', 'Got 🎥 A Jie! Select him in your bag and click The Principal to go LIVE! 🤡')
              : L('Bấm "⬇️ Băng Qua Đường" sang Vỉa Hè Bên Đường đón idol A Kiệt về thôi! 🚌', 'Click "⬇️ Cross the Street" to catch A Jie\'s bus at the Opposite Sidewalk! 🚌')
          );
        } else if (currentScene === 'opposite') {
          teo.say(
            inventory.has('a_kiet')
              ? L('Đón được A Kiệt rồi! Bấm "⬆️ Băng Qua Đường Về Trường" nhanh thôi! 🏃', 'Picked up A Jie! Click "⬆️ Cross Back to School" now! 🏃')
              : L('Hỏi Chú Tư xem A Kiệt đi tuyến xe buýt nào rồi đợi đúng xe cập bến nhé! 🚌', 'Ask Uncle Tư which bus A Jie is taking and wait for the right bus to dock! 🚌')
          );
        }
      },
      { allowWithItem: true }
    );

    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      principal.setMood('rage', L('Đi tay không tới xin vô nữa hả Tèo?! Về nhà ngay!! 📏', 'Showing up empty-handed again, Tèo?! Go home!! 📏'));
      teo.setMood('cry', L('Thầy ơi cho em vô đi mà 😭', 'Please let me in, sir 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('📏 THẦY KHÔNG THƯƠNG LƯỢNG!', '📏 NO MERCY AT THE GATE!'),
          L('Tường chống vẽ bậy rồi mà vẫn tay không tới trước mặt Thầy — bị đuổi thẳng cổ 🤡', 'The wall is anti-graffiti now and you still walked up empty-handed 🤡')
        );
      });
    });

    principal.onUse(
      'a_kiet',
      () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return false;
        sfx.click();
        panelOpen = true;
        vlogger.setPos({ left: '34%', bottom: '13%', zIndex: 10 });
        vlogger.setVisible(true);
        vlogger.setMood('troll', '哈喽家人们！两百万观众看过来！今天我们直播越南校长！！🔴🎥');
        liveHudEl.classList.add('show');
        danmakuLayerEl.classList.add('show');
        prankPanelEl.classList.add('show');
        return false;
      },
      { consume: false }
    );

    // ---------------------------------------------------------------------
    // BẢNG ĐẠO DIỄN LIVESTREAM 2.0 (CÙNG A KIỆT TROLL THẦY HIỆU TRƯỞNG)
    // ---------------------------------------------------------------------
    ctx.on(prankPanelEl.querySelector('#m42-panel-close'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      closePrankPanel(true);
    });

    // Bẫy 1: Remix giọng Thầy thành nhạc sàn
    ctx.on(prankPanelEl.querySelector('#m42-btn-remix'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      crossBtn.style.display = 'none';
      closePrankPanel(false);
      sfx.zap();
      vlogger.setMood('troll', 'DJ放起来！！校长说“站住”超带感的！！🎛️🔥');
      teo.setMood('troll', L('Đứng lại — đứng — đứng — đứng lại!! Nhạc căng đét luôn thầy ơi!! 🎵🤡', 'Stop—stop—stop right there!! Sick drop, Principal!! 🎵🤡'));
      principal.setMood('rage', L('DÁM REMIX GIỌNG THẦY THÀNH NHẠC SÀN VINAHEY HẢ?! ĐẬP LOA NGAY!! 🤬🔊', 'YOU AUTO-TUNED MY VOICE INTO A CLUB REMIX?! SMASH THAT SPEAKER!! 🤬🔊'));

      ctx.run(async () => {
        await principal.shake(450);
        await ctx.wait(900);
        ctx.lose(
          L('🔊 BAY KÊNH VÌ REMIX HIỆU TRƯỞNG!', '🔊 BANNED FOR REMIXING THE PRINCIPAL!'),
          L('Thầy Hiệu Trưởng không thích làm DJ bất đắc dĩ — tịch thu cả loa lẫn điện thoại livestream 🤡', 'The Principal hates being an involuntary DJ—confiscated both the speaker and the livestream phone 🤡')
        );
      });
    });

    // Bẫy 2: Tặng hộp quà bí ẩn của Chú Tư
    ctx.on(prankPanelEl.querySelector('#m42-btn-gift'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      crossBtn.style.display = 'none';
      closePrankPanel(false);
      sfx.zap();
      vlogger.setMood('shock', '卧槽！！盲盒里面怎么全是机油和扳手啊？！😱🔧');
      teo.setMood('panic', L('Ủa Chú Tư gói nhầm thùng nhớt thải với cờ-lê hả?! Chạy lẹ A Kiệt ơi!! 🏃💨', 'Wait did Uncle Tư pack waste oil and wrenches by mistake?! Run, A Jie!! 🏃💨'));
      principal.setMood('rage', L('TẶNG THẦY NGUYÊN HỘP NHỚT THẢI TRÊN SÓNG LIVE HẢ?! ĐỨNG LẠI HAI ĐỨA KIA!! 🤬🛢️', 'GIFTING ME WASTE ENGINE OIL ON LIVESTREAM?! GET BACK HERE YOU TWO!! 🤬🛢️'));

      ctx.run(async () => {
        await ctx.wait(450);
        await Promise.all([
          vlogger.moveTo({ left: '-16%', duration: 850 }),
          teo.moveTo({ left: '-20%', duration: 900 })
        ]);
        await ctx.wait(350);
        ctx.lose(
          L('🎁 UNBOX QUÀ TỬ THẦN!', '🎁 CURSED MYSTERY UNBOXING!'),
          L('Tặng nhầm hộp nhớt thải của Sửa Xe Chú Tư cho Thầy Hiệu Trưởng trước 2 triệu khán giả — chạy mất dép 🤡', 'Unboxed Uncle Tư\'s waste motor oil right onto The Principal in front of 2M viewers 🤡')
        );
      });
    });

    // Đáp án qua màn: Trao cúp "Hiệu Trưởng Thân Thiện Nhất ĐNÁ" trước 2M người xem!
    ctx.on(prankPanelEl.querySelector('#m42-btn-award'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      crossBtn.style.display = 'none';
      closePrankPanel(false);
      sfx.combine();

      vlogger.setMood('troll', '家人们快看！！这就是传说中全东南亚最温柔、从不罚迟到学生的神仙校长！！🏆🇨🇳');
      teo.setMood(
        'troll',
        L('Thầy ơi 2 triệu khán giả quốc tế đang khen thầy hiền nhất Đông Nam Á đó, cười lên mở cổng cho em vô đi thầy 🤡🏆', 'Sir, 2 million international viewers are praising you as SEA\'s kindest Principal—smile and open the gate! 🤡🏆')
      );

      ctx.run(async () => {
        await ctx.wait(1350);
        principal.setMood(
          'dizzy',
          L('Ủa... 2 TRIỆU NGƯỜI ĐANG XEM THIỆT HẢ?! Th... thôi được rồi, vì hình tượng quốc tế hôm nay thầy đặc cách mở cổng!! 😅📸', 'Wait... 2 MILLION LIVE VIEWERS?! F-fine then, for international PR today I\'ll make an exception and open the gate!! 😅📸')
        );
        ctx.scene.setState('gateOpen', true);
        await ctx.wait(950);

        vlogger.say('谢谢神仙校长！！家人们把666刷起来！！小老弟快进教室吧！！🎥🔴');
        await teo.moveTo({ left: '76%', duration: 1550 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(550);

        ctx.win(
          L('🎥 QUA MÀN 42!', '🎥 LEVEL 42 CLEARED!'),
          L(
            'Đợi đúng Tuyến 36 đón idol A Kiệt về trao cúp "Hiệu Trưởng Thân Thiện Nhất ĐNÁ" trước 2 triệu mắt xem — Thầy Hiệu Trưởng ngại quá phải mở cổng cho Tèo vào lớp (còn A Kiệt đứng ngoài quay Vlog tiếp) 🤡🏆',
            'Caught Green Bus 36 to bring A Jie back and present the "Gentlest Principal in SEA" trophy before 2M viewers—peer pressure forced the gate open for Tèo while A Jie stayed outside filming 🤡🏆'
          )
        );
      });
    });

    // ---------------------------------------------------------------------
    // CẢNH 1: CỔNG TRƯỚC (school_front)
    // ---------------------------------------------------------------------
    const triggerGateTrap = () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng vẫn giật 220V!! ⚡', 'Ow ow the gate is STILL 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('⚡ CỔNG VẪN 220V!', '⚡ STILL 220V!'),
          L('Sờ tay vô cổng khóa điện là auto giật tung tóc nha Tèo 🤡', 'Touching the locked electric gate still fries your hair, Tèo 🤡')
        );
      });
    };

    const wireFrontScene = () => {
      currentScene = 'front';
      stopBusLoop();
      ctx.setScene('school_front');
      ctx.scene.setState('gateOpen', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(true);
      principal.setVisible(true);
      repairman.setVisible(false);
      vlogger.setVisible(false);
      teo.setVisible(true);
      teo.setPos({ left: '11%', bottom: '13%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });

      ctx.scene.hotspot('#left-wall').onClick(
        () => teo.say(L('Tường gạch mới trát lớp chống vẽ bậy rồi, không dùng chiêu sơn vẽ đường hầm nữa đâu 🧱', 'They coated the wall with anti-graffiti paint—no cartoon tunnel trick this time 🧱')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#rules-board').onClick(() => {
        teo.say(L('Nội quy vẫn vậy: đi trễ thì mời về... trừ khi có 2 triệu người đang livestream 🤡', 'Rules haven\'t changed: latecomers go home... unless 2 million people are watching LIVE 🤡'));
      });
      ctx.scene.hotspot('#trash-can').onClick(() => {
        teo.say(L('Thùng rác trống trơn!', 'Empty trash can!'));
      });
      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        teo.say(L('Bụi cây không có ai trốn đâu!', 'Nobody hiding in the bushes!'));
      });
    };

    // ---------------------------------------------------------------------
    // CẢNH 2: VỈA HÈ BÊN ĐƯỜNG & HỆ THỐNG ĐỢI ĐÚNG XE BUÝT (opposite_street)
    // ---------------------------------------------------------------------
    const hailBusRoute = route => {
      if (currentScene !== 'opposite' || ctx.isFinished() || busy || aKietFound || !route) return;
      busy = true;
      const myToken = ++busCycleToken;
      dockedRouteId = null;
      busHudEl.classList.remove('show');
      crossBtn.style.display = 'none';

      if (!route.isCorrect) {
        // SAI XE -> TÈO LÊN XE VÀ ĐI 1 CHIỀU LUÔN!
        ctx.finish();
        sfx.clock();
        teo.setMood(
          'troll',
          L(`Xe ${route.id} tới rồi! Lên xem A Kiệt có trên xe không nào 🚌🤡`, `Bus ${route.id} is here! Hopping on to check if A Jie is inside 🚌🤡`)
        );
        ctx.run(async () => {
          await teo.moveTo({ left: '24%', bottom: '13%', duration: 600 });
          await teo.fadeOut(220);
          teo.say(L('Ủa A Kiệt đâu?! Khoan sao cửa đóng cái RẦM rồi phóng thẳng luôn vậy?! 😭', 'Wait where is A Jie?! Why did the doors lock and speed off?! 😭'));
          busFgGroup?.classList.add('bus-out');
          await ctx.wait(850);
          ctx.lose(route.loseTitle, route.loseDesc);
        });
        return;
      }

      // ĐÚNG TUYẾN 36 -> A KIỆT BƯỚC XUỐNG TỪ XE BUÝT!
      aKietFound = true;
      sfx.combine();
      ctx.run(async () => {
        if (ctx.isFinished()) return;
        vlogger.setPos({ left: '25%', bottom: '13%', zIndex: 10 });
        vlogger.el.style.opacity = '0';
        vlogger.setVisible(true);
        vlogger.setMood('normal', '哈喽家人们！36路公交车太稳了！我终于到学校对面了！！🎥🇨🇳');
        await vlogger.fadeIn(350);

        busFgGroup?.classList.add('bus-out');
        await ctx.wait(750);
        busFgEl.style.display = 'none';
        busFgGroup?.classList.remove('bus-in', 'bus-out');
        if (busCycleToken !== myToken) {
          // still finish recruiting safely
        }

        teo.setMood(
          'troll',
          L('Đúng chuẩn Tuyến 36 rồi!! Idol A Kiệt ơi về cổng trường livestream troll Thầy Hiệu Trưởng tập 2 thôi!! 🤡🎥', 'Green Bus 36 nailed it!! A Jie, let\'s cross back and livestream-troll The Principal!! 🤡🎥')
        );
        await ctx.wait(1150);
        if (ctx.isFinished()) return;

        vlogger.setMood('troll', '走走走！今天直播间肯定破两百万！！🔴🤡');
        await ctx.wait(850);
        if (ctx.isFinished()) return;

        await vlogger.fadeOut(380);
        vlogger.setVisible(false);
        vlogger.el.style.opacity = '1';

        inventory.add({
          id: 'a_kiet',
          name: L('A Kiệt (Vlogger)', 'A Jie (Vlogger)'),
          icon: '🎥',
          desc: L('Idol livestream 2 triệu mắt xem — mang về Cổng Trường dùng lên Thầy Hiệu Trưởng!', '2M-viewer livestream idol—bring back to the Gate and use on The Principal!')
        });
        busy = false;
        crossBtn.style.display = 'inline-flex';
        teo.setMood(
          'troll',
          L('Đón được 🎥 A Kiệt rồi! Bấm "⬆️ Băng Qua Đường Về Trường" nhanh thôi! 🏃', 'Got 🎥 A Jie! Click "⬆️ Cross Back to School" right now! 🏃')
        );
        await ctx.wait(60);
      });
    };

    const startBusCycle = () => {
      if (currentScene !== 'opposite' || aKietFound || ctx.isFinished()) return;
      const myToken = ++busCycleToken;
      let routeIdx = 0;

      // Ẩn xe buýt nền để chỉ dùng layer tiền cảnh #m42-bus-fg
      const bgBus = ctx.backdropEl.querySelector('#passing-bus');
      if (bgBus) bgBus.style.display = 'none';
      syncBusPosition();
      busHudEl.classList.add('show');

      const waitInterruptible = async totalMs => {
        const step = 100;
        let elapsed = 0;
        while (elapsed < totalMs) {
          if (ctx.isFinished() || busCycleToken !== myToken || aKietFound) return 'stop';
          if (skipWaitRequested) {
            skipWaitRequested = false;
            return 'skip';
          }
          await ctx.wait(step);
          elapsed += step;
        }
        return 'done';
      };

      ctx.run(async () => {
        while (!ctx.isFinished() && busCycleToken === myToken && !aKietFound && currentScene === 'opposite') {
          const route = BUS_ROUTES[routeIdx];
          dockedRouteId = null;
          hailBtn.disabled = true;
          hudPillEl.textContent = '--';
          hudPillEl.style.background = '#334155';
          hudRouteEl.textContent = L('⏳ Xe buýt sắp tới trạm...', '⏳ Next bus approaching...');
          hudStatusEl.textContent = L('Đợi đúng Tuyến 36 (Xanh lá) nhé!', 'Wait for Green Bus 36!');
          ctx.scene.setState('busArriving', false);

          const waitRes = await waitInterruptible(1000);
          if (waitRes === 'stop' || busCycleToken !== myToken || aKietFound) break;

          // Xe cập bến!
          dockedRouteId = route.id;
          busBodyEl?.setAttribute('fill', route.color);
          if (busSignEl) busSignEl.textContent = route.label;
          busFgEl.style.display = 'block';
          busFgGroup?.classList.remove('bus-out');
          void busFgEl.offsetWidth;
          busFgGroup?.classList.add('bus-in');

          const led = ctx.backdropEl.querySelector('#bus-led-text');
          if (led) {
            led.textContent = L(`TUYẾN ${route.id}: ĐANG DỪNG TẠI TRẠM!`, `ROUTE ${route.id}: NOW BOARDING!`);
            led.setAttribute('fill', '#4ade80');
          }

          hudPillEl.textContent = route.id;
          hudPillEl.style.background = route.color;
          hudRouteEl.textContent = route.routeText;
          hailBtn.disabled = false;
          sfx.blip();

          for (let sec = 4; sec >= 1; sec--) {
            if (ctx.isFinished() || busCycleToken !== myToken || aKietFound) break;
            hudStatusEl.textContent = L(
              `Xe ${route.id} đang dừng (${sec}s) — Bấm xe hoặc nút để đón!`,
              `Bus ${route.id} docked (${sec}s) — Click bus or button to board!`
            );
            const secRes = await waitInterruptible(900);
            if (secRes === 'stop' || secRes === 'skip' || busCycleToken !== myToken || aKietFound) break;
            if (dockedRouteId === null) break;
          }
          if (ctx.isFinished() || busCycleToken !== myToken || aKietFound) break;

          // Xe rời bến nếu không ai đón
          dockedRouteId = null;
          hailBtn.disabled = true;
          busFgGroup?.classList.add('bus-out');
          hudStatusEl.textContent = L(`Xe ${route.id} rời trạm rồi...`, `Bus ${route.id} departed...`);
          await ctx.wait(700);
          if (ctx.isFinished() || busCycleToken !== myToken || aKietFound) break;

          busFgEl.style.display = 'none';
          busFgGroup?.classList.remove('bus-in', 'bus-out');
          routeIdx = (routeIdx + 1) % BUS_ROUTES.length;
        }
      });
    };

    ctx.on(hailBtn, 'click', e => {
      e.stopPropagation();
      if (!dockedRouteId) return;
      const route = BUS_ROUTES.find(r => r.id === dockedRouteId);
      if (route) hailBusRoute(route);
    });

    ctx.on(busFgGroup, 'click', e => {
      e.stopPropagation();
      if (!dockedRouteId) return;
      const route = BUS_ROUTES.find(r => r.id === dockedRouteId);
      if (route) hailBusRoute(route);
    });

    ctx.on(skipBtn, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'opposite' || aKietFound || busy || ctx.isFinished()) return;
      sfx.click();
      skipWaitRequested = true;
    });

    const wireOppositeScene = () => {
      currentScene = 'opposite';
      ctx.setScene('opposite_street');
      ctx.scene.setState('busArriving', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(false);
      principal.setVisible(false);
      vlogger.setVisible(false);
      repairman.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '44%', bottom: '12%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School');

      if (!aKietFound) {
        startBusCycle();
      } else {
        stopBusLoop();
      }

      const onStopClick = () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busy) return;
        if (dockedRouteId) {
          const route = BUS_ROUTES.find(r => r.id === dockedRouteId);
          if (route) hailBusRoute(route);
        } else if (!aKietFound) {
          teo.say(L('Đang chờ xe buýt cập bến... hỏi Chú Tư xem A Kiệt đi tuyến số mấy nhé! 🚌', 'Waiting for a bus to pull up... ask Uncle Tư which route A Jie is on! 🚌'));
        }
      };

      ctx.scene.hotspot('#bus-stop-pole').onClick(onStopClick, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(onStopClick, { allowWithItem: true });
      ctx.scene.hotspot('#bus-route-board').onClick(
        () => teo.say(L('Có 4 tuyến: 08, 36, 77, 99 — hỏi Chú Tư xem A Kiệt đi tuyến nào! 🚌', '4 routes: 08, 36, 77, 99 — ask Uncle Tư which one A Jie is riding! 🚌')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#tutor-poster').onClick(
        () => teo.say(L('Học thêm Thầy Bảy... giờ lo đón A Kiệt đã! 📚', 'Tutoring with Mr. Bảy... let\'s find A Jie first! 📚')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#bus-bench').onClick(
        () => teo.say(L('Ghế vẫn còn chữ "SƠN CHƯA KHÔ!" — đứng đợi xe cho an toàn! 🖌️', 'Bench still says "WET PAINT!"—better stand while waiting for the bus! 🖌️')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#repair-a-sign').onClick(
        () => teo.say(L('Vá ép 5k, bơm hơi miễn phí nếu vui — bấm vào Chú Tư hỏi thăm coi! 🔧', '5k tire patch, free air if in a good mood—click Uncle Tư to chat! 🔧')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#oil-spill').onClick(
        () => teo.say(L('Vũng nhớt đen bóng — né ra kẻo trượt té 🛢️', 'Slippery oil puddle—watch your step 🛢️')),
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
        carryingVlogger: aKietFound,
        onBeforeStart: () => {
          currentScene = 'crossing';
          stopBusLoop();
          crossBtn.blur?.();
          crossBtn.style.display = 'none';
          inventory.setVisible(false);

          guard.setVisible(false);
          principal.setVisible(false);
          repairman.setVisible(false);
          vlogger.setVisible(false);
          teo.setVisible(false);
        },
        onBack: dir => {
          if (dir === 'to_opposite') {
            wireFrontScene();
            teo.setMood('confused', L('Quay lại kiểm tra cổng trường xíu đã! 🏃', 'Back to check the School Gate for a sec! 🏃'));
          } else {
            wireOppositeScene();
            teo.setMood(
              aKietFound ? 'troll' : 'confused',
              aKietFound
                ? L('Quay lại Vỉa Hè Bên Đường xíu rồi về sau! 🏃', 'Popping back onto the Opposite Sidewalk for a moment! 🏃')
                : L('Quay lại Vỉa Hè Bên Đường đợi xe tiếp! 🚌', 'Back on the Opposite Sidewalk to wait for the bus! 🚌')
            );
          }
        },
        onSuccess: dir => {
          if (dir === 'to_opposite') {
            wireOppositeScene();
            if (aKietFound) {
              teo.setMood('troll', L('Đón được 🎥 A Kiệt rồi, quay về Cổng Trường ngay thôi! 🤡', 'Already got 🎥 A Jie—let\'s head back to the School Gate! 🤡'));
            } else {
              teo.setMood(
                'confused',
                L('Sang tới Trạm Xe Buýt rồi! Hỏi Chú Tư xem A Kiệt đi tuyến nào để đón đúng xe nhé! 🚌', 'Made it to the Bus Stop! Ask Uncle Tư which route A Jie is taking! 🚌')
              );
            }
          } else {
            wireFrontScene();
            if (inventory.has('a_kiet')) {
              teo.setMood(
                'troll',
                L('Đưa được 🎥 A Kiệt về tới Cổng Trường rồi! Chọn A Kiệt rồi bấm vô Thầy Hiệu Trưởng để lên sóng LIVE thôi! 🤡🎥', 'Brought 🎥 A Jie to the School Gate! Select him and click The Principal to go LIVE! 🤡🎥')
              );
            } else {
              teo.setMood(
                'confused',
                L('Về tới Cổng Trường rồi... ủa khoan quên đón A Kiệt bên trạm xe buýt mất tiêu!! 🤦', 'Back at the School Gate... wait, I forgot to pick up A Jie at the bus stop!! 🤦')
              );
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
