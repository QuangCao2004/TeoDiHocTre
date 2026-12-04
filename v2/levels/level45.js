import { createRoadCrossingController, getBackdropMetrics, worldToStage } from '../assets/roadCrossingGame.js';

export const level45 = {
  id: 'level_45',
  category: 'craft',
  title: {
    vi: 'Màn 45: Cổng Khóa Chủ Nhật',
    en: 'Level 45: Sunday Locked Gate'
  },
  hint: {
    vi: 'Cổng trường đóng kín mà Thầy Hiệu Trưởng đâu mất rồi?! Kiểm tra lịch rồi tìm đường qua màn 🤡🗓️',
    en: 'Gate is locked shut and The Principal is nowhere in sight?! Check the calendar and figure it out 🤡🗓️'
  },
  hints: [
    {
      vi: 'Nhìn kỹ đồng hồ góc trên bên phải xem hôm nay là THỨ MẤY?! Trường đóng cổng, Thầy Hiệu Trưởng cũng nghỉ ở nhà — đừng dại trèo tường vào kẻo bị bắt tội đột nhập ngày Chủ Nhật!',
      en: 'Check the clock in the top-right corner—WHAT DAY IS IT?! School is closed and The Principal isn\'t even here—don\'t climb the wall unless you want a Sunday trespassing bust!'
    },
    {
      vi: 'Thử sang "⬅️ Phố Cổng Trường" ghé Cybernet Hỏa Long? Xui rồi: Chủ Nhật quán Net bảo trì nguyên ngày! Thôi quay lại Cổng Trường rồi bấm "⬇️ Băng Qua Đường" ra Trạm Xe Buýt bắt đúng tuyến về P. Ngủ Nướng!',
      en: 'Tried heading to "⬅️ School Street" for Cybernet Fire Dragon? Tough luck: closed all Sunday for maintenance! Cross the street to the Bus Stop and catch the right bus back to Sleepy Ward!'
    },
    {
      text: {
        vi: '1) Nếu đang ở Phố Cổng Trường, bấm "➡️ Cổng Trường" quay lại.\n2) Bấm "⬇️ Băng Qua Đường", né xe sang Vỉa Hè Bên Đường.\n3) Đọc bảng lộ trình ở Trạm Xe Buýt rồi đợi đón đúng Tuyến 08 (Xanh dương: P. Ngủ Nướng ↔ P. Trễ Học) để về nhà ngủ bù!',
        en: '1) If on School Street, click "➡️ School Gate" to go back.\n2) Click "⬇️ Cross the Street" and dodge traffic to the Opposite Sidewalk.\n3) Check the route board at the Bus Stop and catch Bus 08 (Blue: Sleepy Ward ↔ Tardy Ward) to go home and sleep in!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene === 'crossing') {
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ / ⬇️ Né xe qua đường!', '⬆️ / ⬇️ Dodge traffic!') }];
        }
        if (s.currentScene === 'street') {
          return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Quay về Cổng Trường!', '1️⃣ Back to School Gate!') }];
        }
        if (s.currentScene !== 'opposite') {
          return [{ el: '#m41-cross-btn', label: ctx.L('2️⃣ Băng qua đường ra Trạm Xe Buýt!', '2️⃣ Cross street to Bus Stop!') }];
        }
        if (s.dockedRouteId === '08') {
          return [{ el: '#m42-bus-hail-btn', label: ctx.L('3️⃣ Đón ngay Tuyến 08 về nhà!', '3️⃣ Catch Bus 08 home!') }];
        }
        return [{ el: '#m42-bus-skip-btn', label: ctx.L('3️⃣ Đợi đúng Tuyến 08 (P. Ngủ Nướng)!', '3️⃣ Wait for Bus 08 (Sleepy Ward)!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'sleep',
      speech: {
        vi: 'Khò... nay Chủ Nhật trường đóng cửa nghỉ mà... cháu tới chi sớm vậy 🗿💤',
        en: 'Zzz... it\'s Sunday and school\'s closed... why\'d you come so early, kiddo 🗿💤'
      }
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ủa cổng khóa im lìm, Thầy Hiệu Trưởng cũng chẳng thấy đâu luôn... chẳng lẽ trèo tường vào hay sang Phố chơi Net nhỉ? 🏫🤔',
        en: 'Huh, the gate is dead quiet and The Principal isn\'t even here... climb the wall or hit the Cyber Cafe on School Street? 🏫🤔'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    const repairman = ctx.spawn('repairman', {
      left: '74%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    vendor.setVisible(false);
    repairman.setVisible(false);

    let currentScene = 'front'; // 'front' | 'street' | 'crossing' | 'opposite'
    let pickedLadder = false;
    let wallWarned = false;
    let dockedRouteId = null;
    let busCycleToken = 0;
    let skipWaitRequested = false;
    let busy = false;

    ctx.state.getHintState = () => ({ currentScene, dockedRouteId });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:30 (SỚM)', '⏰ 07:30 (EARLY!)'), {
      variant: 'danger',
      date: L('Chủ Nhật, 12/04/20XX', 'Sunday, 12/04/20XX')
    });

    const crossingCtrl = createRoadCrossingController(ctx);

    // ---------------------------------------------------------------------
    // DANH SÁCH CÁC TUYẾN XE BUÝT (ĐÚNG: 08 VỀ P. NGỦ NƯỚNG)
    // Xếp 08 ở vị trí thứ 3 để người chơi đọc bảng lộ trình thay vì bấm bừa chuyến đầu.
    // ---------------------------------------------------------------------
    const BUS_ROUTES = [
      {
        id: '77',
        color: '#ea580c',
        label: L('77 • H. VÔ ĐỊNH', '77 • NOWHERE DIST.'),
        routeText: L('77: H. Kẹt Xe ↔ H. Vô Định', '77: Gridlock ↔ Nowhere Dist.'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 77: H. VÔ ĐỊNH!', '🚌 BOARDED BUS 77 TO NOWHERE!'),
        loseDesc: L(
          'Sai tuyến rồi! Tuyến 77 kẹt cứng cả Chủ Nhật rồi thả Tèo giữa H. Vô Định mất sạch sóng 4G, khỏi về nhà ngủ luôn 🤡🚌',
          'Wrong route! Bus 77 got stuck in Sunday gridlock and dropped Tèo in Nowhere District with zero signal 🤡🚌'
        )
      },
      {
        id: '36',
        color: '#16a34a',
        label: L('36 • P. HẾT TIỀN', '36 • BROKE WARD'),
        routeText: L('36: P. Mộng Mơ ↔ P. Hết Tiền', '36: Dreamy Ward ↔ Broke Ward'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 36: P. HẾT TIỀN!', '🚌 BOARDED BUS 36 TO BROKE WARD!'),
        loseDesc: L(
          'Sai tuyến rồi! Hôm nay đâu có A Kiệt ở Tuyến 36 — leo lên bị chở thẳng tới P. Hết Tiền với cái ví rỗng tuếch 🤡🚌',
          'Wrong route! No A Jie on Route 36 today—this bus dropped you broke in Broke Ward 🤡🚌'
        )
      },
      {
        id: '08',
        color: '#0284c7',
        label: L('08 • P. NGỦ NƯỚNG', '08 • SLEEPY WARD'),
        routeText: L('08: P. Ngủ Nướng ↔ P. Trễ Học', '08: Sleepy Ward ↔ Tardy Ward'),
        isCorrect: true
      },
      {
        id: '99',
        color: '#9333ea',
        label: L('99 • H. GÃY CÁNH', '99 • LOSING STREAK'),
        routeText: L('99: P. Lên Rank ↔ H. Gãy Cánh', '99: Rank-Up ↔ Losing Streak'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 99: H. GÃY CÁNH!', '🚌 BOARDED BUS 99 TO LOSING STREAK!'),
        loseDesc: L(
          'Sai tuyến rồi! Cybernet đã bảo trì mà còn ham lên Tuyến 99 P. Lên Rank — xe phóng thẳng tới H. Gãy Cánh chuỗi thua 10 trận 🤡🚌',
          'Wrong route! Cybernet\'s closed yet you hopped on Route 99—straight to Losing-Streak District 🤡🚌'
        )
      }
    ];

    // ---------------------------------------------------------------------
    // OVERLAYS: Nút Phố Cổng Trường, Nút Qua Đường, Biển Bảo Trì Net, Xe Buýt & HUD
    // ---------------------------------------------------------------------
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.className = 'tk-scene-nav-btn is-left';
    switchBtn.type = 'button';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    const crossBtn = document.createElement('button');
    crossBtn.id = 'm41-cross-btn';
    crossBtn.type = 'button';
    crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
    ctx.overlay(crossBtn);

    const netClosedEl = document.createElement('div');
    netClosedEl.id = 'm45-cybernet-closed';
    netClosedEl.setAttribute('role', 'button');
    netClosedEl.innerHTML = `
      <div class="m45-closed-tape">${L('🔧 CHỦ NHẬT BẢO TRÌ', '🔧 SUNDAY MAINTENANCE')}</div>
      <div class="m45-closed-sub">${L('NGHỈ HẾT HÔM NAY!', 'CLOSED ALL DAY!')}</div>
    `;
    ctx.overlay(netClosedEl);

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
          <text id="m42-bus-sign" x="293" y="546" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">08 • P. NGỦ NƯỚNG</text>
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
        <div class="m42-bus-status" id="m42-hud-status">${L('Xem bảng lộ trình rồi đón đúng tuyến về nhà!', 'Check the route board & catch the right bus home!')}</div>
      </div>
      <div class="m42-bus-actions">
        <button type="button" class="m42-bus-btn hail" id="m42-bus-hail-btn" disabled>${L('👋 Lên Xe!', '👋 Board Bus!')}</button>
        <button type="button" class="m42-bus-btn skip" id="m42-bus-skip-btn">${L('⏩ Chuyến Sau', '⏩ Next Bus')}</button>
      </div>
    `;
    ctx.overlay(busHudEl);
    const hudPillEl = busHudEl.querySelector('#m42-hud-pill');
    const hudRouteEl = busHudEl.querySelector('#m42-hud-route');
    const hudStatusEl = busHudEl.querySelector('#m42-hud-status');
    const hailBtn = busHudEl.querySelector('#m42-bus-hail-btn');
    const skipBtn = busHudEl.querySelector('#m42-bus-skip-btn');

    const syncOverlays = () => {
      if (currentScene === 'street') {
        const p = worldToStage(stageEl, 180, 452);
        netClosedEl.style.left = `${Math.round(p.x)}px`;
        netClosedEl.style.top = `${Math.round(p.y)}px`;
        netClosedEl.style.transform = `translate(-50%, -50%) rotate(-5deg) scale(${p.scale.toFixed(3)})`;
        netClosedEl.style.display = 'block';
      } else {
        netClosedEl.style.display = 'none';
      }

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
      busCycleToken++;
      dockedRouteId = null;
      busHudEl.classList.remove('show');
      busFgEl.style.display = 'none';
      busFgGroup?.classList.remove('bus-in', 'bus-out');
      netClosedEl.style.display = 'none';
    });

    const hideNavButtons = () => {
      switchBtn.style.display = 'none';
      crossBtn.style.display = 'none';
    };

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CÁC NHÂN VẬT
    // ---------------------------------------------------------------------
    const guardLines = [
      L('Khò... nay Chủ Nhật trường đóng cửa nghỉ mà... cháu vác cặp tới chi sớm vậy 🗿💤', 'Zzz... it\'s Sunday and school is closed... why\'d you bring a backpack so early 🗿💤'),
      L('Thầy Hiệu Trưởng cũng đang ngủ ở nhà rồi! Đừng có dại trèo tường vô trường ngày Chủ Nhật nha cháu 🗿', 'The Principal is sleeping at home too! Don\'t climb into school on a Sunday, kiddo 🗿')
    ];
    let guardIdx = 0;
    guard.onClick(
      () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        guard.say(guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      },
      { allowWithItem: true }
    );

    const vendorLines = [
      L('Chủ Nhật mát trời ngồi bán chơi... Ủa Tèo, tính vô Cybernet cày game hả con? Xui rồi, quán đóng cửa BẢO TRÌ nguyên ngày! 🍢🤡', 'Lovely Sunday... Hey Tèo, hoping to game at Cybernet? Bad luck—closed all day for MAINTENANCE! 🍢🤡'),
      L('Trường thì nghỉ, quán Net cũng bảo trì — ra Trạm Xe Buýt bên kia đường bắt đúng xe về P. Ngủ Nướng ngủ bù đi con ơi! 🚌💤', 'School\'s off and Cybernet\'s down—cross the street and catch the right bus back to Sleepy Ward! 🚌💤')
    ];
    let vendorIdx = 0;
    vendor.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        vendor.say(vendorLines[vendorIdx]);
        vendorIdx = (vendorIdx + 1) % vendorLines.length;
      },
      { allowWithItem: true }
    );

    const repairmanLines = [
      L('Ủa Tèo, nay Chủ Nhật trường đóng cửa mà vẫn chạy qua tận đây làm gì thế cháu? 🔧🗿', 'Hey Tèo, school is closed on Sunday—why\'d you cross all the way over here? 🔧🗿'),
      L('Quán Cybernet bên kia đường nay bảo trì rồi! Muốn về nhà ở P. Ngủ Nướng thì đọc kỹ bảng lộ trình ở trạm kẻo lên nhầm xe lạc luôn đó nha 🚌🤡', 'Cybernet across the street is under maintenance! Read that bus route board carefully before hopping on a bus back to Sleepy Ward 🚌🤡')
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

    teo.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (currentScene === 'front') {
          teo.say(
            L(
              'Ủa nay Chủ Nhật cổng đóng, Thầy Hiệu Trưởng không có ở đây... sang Phố coi Net hay qua đường bắt xe buýt về nhỉ? 🤔',
              'Wait, today is Sunday—gate\'s shut and The Principal isn\'t here... check Cybernet on the Street or take the bus home? 🤔'
            )
          );
        } else if (currentScene === 'street') {
          teo.say(
            L(
              'Cybernet Hỏa Long Chủ Nhật đóng cửa bảo trì mất tiêu rồi... quay lại Cổng Trường rồi băng qua đường bắt xe buýt về thôi! 😭🚌',
              'Cybernet Fire Dragon is closed for Sunday maintenance... back to the Gate and across to the Bus Stop! 😭🚌'
            )
          );
        } else if (currentScene === 'opposite') {
          teo.say(
            L(
              'Tới Trạm Xe Buýt rồi! Nhìn kỹ bảng lộ trình coi tuyến nào chạy về P. Ngủ Nướng để đón về ngủ bù nào 🚌💤',
              'Made it to the Bus Stop! Check the route board for which bus goes to Sleepy Ward and head home to sleep in 🚌💤'
            )
          );
        }
      },
      { allowWithItem: true }
    );

    // ---------------------------------------------------------------------
    // CẢNH 1: CỔNG TRƯỚC (school_front) — ĐÓNG CỔNG CHỦ NHẬT, TRÈO TƯỜNG = THUA
    // ---------------------------------------------------------------------
    const triggerWallClimbLose = useLadder => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      const leftWallEl = ctx.scene.hotspot('#left-wall').el;
      if (!leftWallEl) return;
      busy = true;
      ctx.finish();
      hideNavButtons();

      let climbTargetX = '28%';
      if (useLadder) {
        sfx.combine();
        const stageRect = stageEl.getBoundingClientRect();
        const wallRect = leftWallEl.getBoundingClientRect();
        const ladderLeft = Math.max(
          80,
          Math.min(wallRect.right - stageRect.left - 80, wallRect.left - stageRect.left + wallRect.width * 0.45)
        );
        const ladderEl = document.createElement('div');
        ladderEl.id = 'ladder-h';
        ladderEl.classList.add('as-ladder');
        ladderEl.style.left = `${ladderLeft}px`;
        ladderEl.style.top = `${wallRect.top - stageRect.top - 14}px`;
        ladderEl.style.width = '54px';
        ladderEl.style.height = `${wallRect.height + 22}px`;
        ctx.overlay(ladderEl);
        climbTargetX = `${ladderLeft - 45}px`;
        teo.setMood('troll', L('Chữ H vẫn bắc ngon lành! Vào lớp thôi... 🪜🤡', 'H-Ladder works every time! Into the schoolyard... 🪜🤡'));
      } else {
        sfx.blip();
        teo.setMood('troll', L('Khỏi thang luôn! Đu tường parkour vào trường nè!! 🤸🤡', 'Who needs a ladder?! Parkouring straight over the wall!! 🤸🤡'));
      }

      ctx.run(async () => {
        await ctx.wait(550);
        await teo.moveTo({ left: climbTargetX, duration: 850 });
        await teo.moveTo({ bottom: '36%', duration: 750 });

        teo.setPos({ zIndex: 0 });
        teo.el.style.transition = 'bottom 600ms ease-in-out, opacity 600ms ease';
        void teo.el.offsetWidth;
        teo.setPos({ bottom: '24%' });
        teo.el.style.opacity = '0';
        await ctx.wait(700);

        teo.say(L('Ủa... sân trường vắng tanh, phòng học khóa hết, Thầy Hiệu Trưởng đâu rồi?! 🏫😶', 'Wait... the yard is empty, classrooms are locked, where is The Principal?! 🏫😶'));
        await ctx.wait(950);

        sfx.clock();
        guard.setMood(
          'stare',
          L(
            'CHÁU KIA!! HÔM NAY LÀ CHỦ NHẬT TRƯỜNG NGHỈ MÀ TRÈO TƯỜNG ĐỘT NHẬP LÀM GÌ?! TƯỞNG TRỘM RỒI — ĐỨNG YÊN ĐÓ CHÚ BÁO PHỤ HUYNH!! 🚨🗿',
            'HEY KIDDO!! TODAY IS SUNDAY—SCHOOL IS CLOSED! WHY ARE YOU BREAKING IN?! STAY RIGHT THERE WHILE I CALL YOUR PARENTS!! 🚨🗿'
          )
        );
        await ctx.shakeStage(320);
        await ctx.wait(1100);
        ctx.lose(
          L('🚨 TRÈO TƯỜNG VÀO TRƯỜNG NGÀY CHỦ NHẬT!', '🚨 SUNDAY SCHOOL TRESPASSING!'),
          L(
            'Hôm nay là CHỦ NHẬT trường đóng cửa nghỉ học — chẳng có Thầy Hiệu Trưởng hay tiết học nào cả, trèo tường chui vô bị Chú Bảo Vệ tưởng trộm tóm gọn 🤡🚨',
            'Today is SUNDAY—school is completely closed with no Principal or classes! Climbing over the wall got you busted for trespassing 🤡🚨'
          )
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
      vendor.setVisible(false);
      repairman.setVisible(false);
      teo.setVisible(true);
      teo.setPos({ left: '14%', bottom: '13%', zIndex: 10 });

      const signH = ctx.scene.hotspot('#sign-letter-h').el;
      if (signH) signH.style.opacity = pickedLadder ? '0' : '1';

      switchBtn.style.display = 'inline-flex';
      switchBtn.className = 'tk-scene-nav-btn is-left';
      switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
      syncOverlays();

      const onLockedGate = () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        sfx.click();
        teo.say(
          L(
            'Cổng khóa xích Chủ Nhật rồi! Mà bên trong cũng chẳng có Thầy Hiệu Trưởng đâu mà đòi vào học 🤡🔒',
            'Gate is padlocked for Sunday! Besides, The Principal isn\'t even inside 🤡🔒'
          )
        );
      };
      ctx.scene.hotspot('#gate-doors').onClick(onLockedGate, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(onLockedGate, { allowWithItem: true });

      ctx.scene.hotspot('#rules-board').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return;
          teo.say(
            L(
              'Nội quy: "Thứ 2 – Thứ 7 học chính khóa. CHỦ NHẬT NGHỈ TOÀN TRƯỜNG!" — Ủa thế mình đi bộ tới trường làm gì nhỉ?! 📜🤡',
              'Rulebook: "Mon–Sat regular classes. CLOSED ALL SUNDAY!" — Wait why did I even walk to school today?! 📜🤡'
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#sign-letter-h').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy || pickedLadder) return;
          pickedLadder = true;
          if (signH) signH.style.opacity = '0';
          sfx.blip();
          inventory.add({
            id: 'thang_h',
            name: L('Thang Chữ H', 'H-Ladder'),
            icon: '🪜',
            desc: L(
              'Chữ H bóc từ biển trường — quen tay muốn trèo tường, nhưng mà hôm nay thứ mấy ta?',
              'H-Letter peeled from the sign—muscle memory wants to climb, wait what day is it?'
            )
          });
          teo.say(
            L(
              'Lại bóc được 🪜 Thang Chữ H như Màn 2 nè! Nhưng khoan... Chủ Nhật bắc thang trèo vô trường làm gì?! 🤔',
              'Snatched the 🪜 H-Ladder just like Level 2! Wait... why climb into school on a Sunday?! 🤔'
            )
          );
        },
        { allowWithItem: true }
      );

      const leftWall = ctx.scene.hotspot('#left-wall');
      leftWall.onUse(
        'thang_h',
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
          triggerWallClimbLose(true);
        },
        { consume: true }
      );
      leftWall.onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        if (!wallWarned) {
          wallWarned = true;
          teo.say(
            L(
              'Bức tường quen thuộc ghê... mà nay Chủ Nhật, trèo vào làm gì? (Bấm lần nữa hoặc bắc Thang Chữ H là Tèo leo thiệt á! 🤔)',
              'Familiar wall... wait it\'s Sunday, why climb in? (Click again or use H-Ladder and Tèo will actually climb! 🤔)'
            )
          );
          return;
        }
        triggerWallClimbLose(false);
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        teo.say(L('Thùng rác Chủ Nhật sạch tinh tươm — bác lao công cũng nghỉ cuối tuần rồi!', 'Sunday trash can is spotless—even the janitor took the weekend off!'));
      });
      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        teo.say(L('Bụi cây im re, chẳng có Thầy Hiệu Trưởng nào núp đâu 🌿', 'Empty bushes—no Principal hiding in here today 🌿'));
      });
    };

    // ---------------------------------------------------------------------
    // CẢNH 2: PHỐ CỔNG TRƯỜNG (school_street) — CYBERNET CHỦ NHẬT BẢO TRÌ!
    // ---------------------------------------------------------------------
    const triggerCybernetMaintenance = () => {
      if (currentScene !== 'street' || ctx.isFinished() || busy) return;
      sfx.clock();
      teo.setMood(
        'cry',
        L(
          'CÁI GÌ?! "CYBERNET HỎA LONG — CHỦ NHẬT BẢO TRÌ DÀN MÁY, NGHỈ HẾT HÔM NAY"?! Phá sản kèo Màn 33 rồi!! Thôi về Cổng Trường bắt xe buýt về nhà ngủ bù!! 😭🖥️',
          'WHAT?! "CYBERNET FIRE DRAGON — SUNDAY SYSTEM MAINTENANCE, CLOSED ALL DAY"?! My Level 33 backup plan is dead!! Guess I gotta cross the street and take the bus home to sleep!! 😭🖥️'
        )
      );
    };

    const wireStreetScene = () => {
      currentScene = 'street';
      ctx.setScene('school_street');
      ctx.scene.setState('nightMode', false);
      ctx.scene.setState('gloomyMode', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(false);
      repairman.setVisible(false);
      vendor.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });

      switchBtn.style.display = 'inline-flex';
      switchBtn.className = 'tk-scene-nav-btn is-right is-street-return';
      switchBtn.textContent = L('➡️ Cổng Trường', '➡️ School Gate');

      crossBtn.style.display = 'none';
      syncOverlays();

      ctx.scene.hotspot('#net-glass-door').onClick(triggerCybernetMaintenance, { allowWithItem: true });
      ctx.scene.hotspot('#net-led-sign').onClick(triggerCybernetMaintenance, { allowWithItem: true });
      ctx.scene.hotspot('#net-ac-unit').onClick(() => {
        teo.say(L('Cục nóng điều hòa tắt im re — quán Net bảo trì Chủ Nhật thật rồi! 🔧❄️', 'The A/C unit is completely dead silent—yup, Cybernet really IS closed for Sunday maintenance! 🔧❄️'));
      });
      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        teo.say(L('Nhà sách Chủ Nhật toàn truyện tranh, mà Tèo không mang xu nào 📚💸', 'Sunday bookstore is full of manga, and Tèo has zero cash 📚💸'));
      });
      ctx.scene.hotspot('#photocopier').onClick(() => {
        teo.say(L('Máy photo rút phích cắm nghỉ cuối tuần luôn rồi 🖨️💤', 'Photocopier is unplugged for the weekend 🖨️💤'));
      });
      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        teo.say(L('Trà tắc giải nhiệt Chủ Nhật — mà khát cũng đâu có tiền mua 🤡🥤', 'Sunday kumquat tea—though Tèo is flat broke 🤡🥤'));
      });
      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        teo.say(L('Cô bán xiên bảo quán Net bên cạnh cúp điện bảo trì nguyên ngày rồi 🍢', 'The skewer lady says Cybernet next door is closed all day for maintenance 🍢'));
      });
      ctx.scene.hotspot('#chili-bottle').onClick(() => {
        teo.say(L('Chai tương ớt nằm im vì nay đâu có ai để troll 🌶️', 'Chili bottle stays put—no Principal to prank today 🌶️'));
      });
    };

    ctx.on(netClosedEl, 'click', e => {
      e.stopPropagation();
      triggerCybernetMaintenance();
    });

    // ---------------------------------------------------------------------
    // CẢNH 3: VỈA HÈ BÊN ĐƯỜNG & BẮT ĐÚNG TUYẾN XE BUÝT VỀ (opposite_street)
    // ---------------------------------------------------------------------
    const hailBusRoute = route => {
      if (currentScene !== 'opposite' || ctx.isFinished() || busy || !route) return;
      busy = true;
      busCycleToken++;
      dockedRouteId = null;
      busHudEl.classList.remove('show');
      crossBtn.style.display = 'none';
      ctx.finish();

      if (!route.isCorrect) {
        sfx.clock();
        teo.setMood(
          'troll',
          L(`Xe ${route.id} tới rồi! Leo lên về nhà ngủ bù nào... khoan đúng tuyến không ta?! 🚌🤡`, `Bus ${route.id} is here! Hopping on to go home... wait is this the right route?! 🚌🤡`)
        );
        ctx.run(async () => {
          await teo.moveTo({ left: '24%', bottom: '13%', duration: 600 });
          await teo.fadeOut(220);
          teo.say(L(`Ủa sao xe ${route.id} phóng đi đâu lạ hoắc vậy bác tài ơiii?! 😭`, `Wait why is Bus ${route.id} going somewhere totally different, driver?! 😭`));
          busFgGroup?.classList.add('bus-out');
          await ctx.wait(850);
          ctx.lose(route.loseTitle, route.loseDesc);
        });
        return;
      }

      // ĐÁP ÁN ĐÚNG: LÊN ĐÚNG TUYẾN 08 (P. NGỦ NƯỚNG ↔ P. TRỄ HỌC) VỀ NHÀ NGỦ BÙ CHỦ NHẬT!
      sfx.combine();
      teo.setMood(
        'troll',
        L(
          'CHUẨN BÀI TUYẾN 08 (P. NGỦ NƯỚNG) RỒI!! Chủ Nhật trường đóng cửa, Net bảo trì thì về nhà đắp chăn ngủ bù tới mai thôi bác tài ơiii 🚌💤🤡',
          'NAILED IT—ROUTE 08 TO SLEEPY WARD!! School\'s closed and Cybernet\'s under maintenance, so I\'m riding straight home to sleep in 🚌💤🤡'
        )
      );
      ctx.run(async () => {
        await ctx.wait(700);
        await teo.moveTo({ left: '24%', bottom: '13%', duration: 650 });
        await teo.fadeOut(220);
        busFgGroup?.classList.add('bus-out');
        await ctx.wait(850);
        ctx.win(
          L('🚌 VỀ THẲNG P. NGỦ NƯỚNG — QUA MÀN 45!', '🚌 BUS 08 BACK TO SLEEPY WARD — LEVEL 45 CLEARED!'),
          L(
            'Hôm nay là CHỦ NHẬT: cổng khóa không có Thầy Hiệu Trưởng (trèo tường vô là dính tội đột nhập), Cybernet Hỏa Long cũng nghỉ bảo trì! Đón đúng Tuyến 08 về P. Ngủ Nướng đánh một giấc ngon lành là đỉnh cao tư duy Chủ Nhật 🤡💤',
            'Today is SUNDAY: school\'s locked with no Principal (climbing over gets you busted for trespassing) and Cybernet is closed for maintenance! Catching Bus 08 back to Sleepy Ward to sleep in is peak Sunday wisdom 🤡💤'
          )
        );
      });
    };

    const startBusCycle = () => {
      if (currentScene !== 'opposite' || ctx.isFinished() || busy) return;
      const myToken = ++busCycleToken;
      let routeIdx = 0;

      const bgBus = ctx.backdropEl.querySelector('#passing-bus');
      if (bgBus) bgBus.style.display = 'none';
      syncOverlays();
      busHudEl.classList.add('show');

      const waitInterruptible = async totalMs => {
        const step = 100;
        let elapsed = 0;
        while (elapsed < totalMs) {
          if (ctx.isFinished() || busCycleToken !== myToken) return 'stop';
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
        while (!ctx.isFinished() && busCycleToken === myToken && currentScene === 'opposite') {
          const route = BUS_ROUTES[routeIdx];
          dockedRouteId = null;
          hailBtn.disabled = true;
          hudPillEl.textContent = '--';
          hudPillEl.style.background = '#334155';
          hudRouteEl.textContent = L('⏳ Xe buýt sắp tới trạm...', '⏳ Next bus approaching...');
          hudStatusEl.textContent = L('Coi bảng lộ trình coi tuyến nào về nhà nhé!', 'Check the route board for the right bus home!');
          ctx.scene.setState('busArriving', false);

          const waitRes = await waitInterruptible(950);
          if (waitRes === 'stop' || busCycleToken !== myToken) break;

          dockedRouteId = route.id;
          busBodyEl?.setAttribute('fill', route.color);
          if (busSignEl) busSignEl.textContent = route.label;
          busFgEl.style.display = 'block';
          busFgGroup?.classList.remove('bus-out');
          void busFgEl.offsetWidth;
          busFgGroup?.classList.add('bus-in');

          const led = ctx.backdropEl.querySelector('#bus-led-text');
          if (led) {
            led.textContent = L(`TUYẾN ${route.id}: ĐANG ĐÓN KHÁCH TẠI TRẠM!`, `ROUTE ${route.id}: NOW BOARDING!`);
            led.setAttribute('fill', '#4ade80');
          }

          hudPillEl.textContent = route.id;
          hudPillEl.style.background = route.color;
          hudRouteEl.textContent = route.routeText;
          hailBtn.disabled = false;
          sfx.blip();

          for (let sec = 4; sec >= 1; sec--) {
            if (ctx.isFinished() || busCycleToken !== myToken) break;
            hudStatusEl.textContent = L(
              `Xe ${route.id} đang dừng (${sec}s) — Bấm xe hoặc nút để lên!`,
              `Bus ${route.id} docked (${sec}s) — Click bus or button to board!`
            );
            const secRes = await waitInterruptible(900);
            if (secRes === 'stop' || secRes === 'skip' || busCycleToken !== myToken) break;
            if (dockedRouteId === null) break;
          }
          if (ctx.isFinished() || busCycleToken !== myToken) break;

          dockedRouteId = null;
          hailBtn.disabled = true;
          busFgGroup?.classList.add('bus-out');
          hudStatusEl.textContent = L(`Xe ${route.id} rời trạm rồi...`, `Bus ${route.id} departed...`);
          await ctx.wait(700);
          if (ctx.isFinished() || busCycleToken !== myToken) break;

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

    ctx.on(skipBtn, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'opposite' || ctx.isFinished() || busy) return;
      sfx.click();
      skipWaitRequested = true;
    });

    ctx.on(busFgGroup, 'click', e => {
      e.stopPropagation();
      if (!dockedRouteId) return;
      const route = BUS_ROUTES.find(r => r.id === dockedRouteId);
      if (route) hailBusRoute(route);
    });

    const wireOppositeScene = () => {
      currentScene = 'opposite';
      ctx.setScene('opposite_street');
      ctx.scene.setState('busArriving', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(false);
      vendor.setVisible(false);
      repairman.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '44%', bottom: '12%', zIndex: 10 });

      switchBtn.style.display = 'none';
      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School');

      const readRouteBoard = () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Bảng lộ trình: 08 (P. Ngủ Nướng ↔ P. Trễ Học) • 36 (P. Mộng Mơ ↔ P. Hết Tiền) • 77 (H. Kẹt Xe ↔ H. Vô Định) • 99 (P. Lên Rank ↔ H. Gãy Cánh)... Nhà Tèo ở P. Ngủ Nướng nè!! 👀🚌',
            'Routes: 08 (Sleepy Ward ↔ Tardy Ward) • 36 (Dreamy ↔ Broke) • 77 (Gridlock ↔ Nowhere) • 99 (Rank-Up ↔ Losing Streak)... My house is in Sleepy Ward!! 👀🚌'
          )
        );
      };

      ctx.scene.hotspot('#bus-route-board').onClick(readRouteBoard, { allowWithItem: true });
      ctx.scene.hotspot('#bus-stop-pole').onClick(readRouteBoard, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(readRouteBoard, { allowWithItem: true });
      ctx.scene.hotspot('#bus-bench').onClick(
        () => teo.say(L('Giấy ghi "SƠN CHƯA KHÔ!" — ngồi xuống là dính sơn vô quần luôn á 🖌️', 'Sign says "WET PAINT!" — sitting down will ruin my shorts 🖌️')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#tutor-poster').onClick(
        () => teo.say(L('Lớp học thêm Thầy Bảy Chủ Nhật cũng nghỉ luôn rồi 📜', 'Even Mr. Bảy\'s extra tutoring class is off on Sunday 📜')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#repair-a-sign').onClick(
        () => teo.say(L('Vá ép 5k, bơm hơi miễn phí nếu vui — mà nay mình đi xe buýt về nhà cơ 🔧', '5k tire patch, free air—though today I\'m taking the bus home 🔧')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#oil-spill').onClick(
        () => teo.say(L('Vũng nhớt đen thui — tránh xa kẻo ngã 🛢️', 'Slippery oil puddle—stay clear 🛢️')),
        { allowWithItem: true }
      );

      startBusCycle();
    };

    // ---------------------------------------------------------------------
    // CẢNH 4: MINIGAME BĂNG QUA ĐƯỜNG (road_crossing)
    // ---------------------------------------------------------------------
    const startRoadCrossing = direction => {
      if (busy) return;
      crossingCtrl.start({
        direction,
        onBeforeStart: () => {
          busCycleToken++;
          dockedRouteId = null;
          busHudEl.classList.remove('show');
          busFgEl.style.display = 'none';
          netClosedEl.style.display = 'none';

          currentScene = 'crossing';
          switchBtn.blur?.();
          crossBtn.blur?.();
          hideNavButtons();
          inventory.setVisible(false);

          guard.setVisible(false);
          vendor.setVisible(false);
          repairman.setVisible(false);
          teo.setVisible(false);
        },
        onBack: dir => {
          if (dir === 'to_opposite') {
            wireFrontScene();
            teo.setMood('confused', L('Quay lại kiểm tra Cổng Trường xíu đã! 🏃', 'Back to check the School Gate for a sec! 🏃'));
          } else {
            wireOppositeScene();
            teo.setMood('confused', L('Chưa đón được xe buýt về P. Ngủ Nướng mà đã chạy qua lại chi vậy trời 🏃', 'Still need to catch the bus to Sleepy Ward—why\'d I turn back! 🏃'));
          }
        },
        onCrash: () => {
          ctx.lose(
            L('💥 ĐỤNG XE NGÀY CHỦ NHẬT!', '💥 HIT BY SUNDAY TRAFFIC!'),
            L(
              'Hôm nay là CHỦ NHẬT được nghỉ học cả ngày chứ có đi học trễ đâu mà lao ra đường ẩu thế — vừa mất giấc ngủ nướng vừa bay thẳng lên nóc tủ luôn rồi Tèo ơi 🤡🚗💤',
              'Today is SUNDAY—you aren\'t even late for school, why sprint blindly into traffic?! Lost both your Sunday nap and your dignity 🤡🚗💤'
            )
          );
        },
        onSuccess: dir => {
          if (dir === 'to_opposite') {
            wireOppositeScene();
            teo.setMood(
              'troll',
              L('Sang tới Trạm Xe Buýt rồi! Đọc bảng lộ trình coi tuyến nào về nhà ở P. Ngủ Nướng rồi lên xe thôi 🚌💤', 'Made it to the Bus Stop! Check the route board and catch the right bus back to Sleepy Ward 🚌💤')
            );
          } else {
            wireFrontScene();
            teo.setMood('confused', L('Về lại Cổng Trường rồi... vẫn đóng im lìm ngày Chủ Nhật! 🏫', 'Back at the School Gate... still shut tight for Sunday! 🏫'));
          }
        }
      });
    };

    ctx.on(switchBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy || crossingCtrl.isActive()) return;
      sfx.click();
      if (currentScene === 'front') {
        wireStreetScene();
      } else if (currentScene === 'street') {
        wireFrontScene();
      }
    });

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
