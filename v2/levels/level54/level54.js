import { createRoadCrossingController, getBackdropMetrics } from '../../assets/roadCrossingGame.js';
import { observeStageLayout } from '../../shared/layout.js';
import { createSceneSwitchBtn } from '../../shared/ui.js';

export const level54 = {
  id: 'level_54',
  styles: [new URL('./level54.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 54: Mưa Tầm Tã & Dù Anh Quốc',
    en: 'Level 54: Rainstorm & British Umbrella'
  },
  hint: {
    vi: 'Trời mưa xối xả ở Trạm Xe mà Tèo quên mang dù! Đợi đúng chuyến xe buýt xin dù từ Mr. John, nhưng cẩn thận đường mưa vẫn có biến... 🌧️☂️',
    en: 'Pouring rain at the Bus Stop and Tèo forgot his umbrella! Catch the right bus for Mr. John\'s umbrella, though the rainy street still holds a trap... 🌧️☂️'
  },
  hints: [
    {
      vi: 'Ở Trạm Xe Buýt, bấm hỏi Chú Tư (#repairman) để biết Mr. John đi tuyến nào! Hãy đợi đúng Tuyến 36 (Xanh lá: P. Mộng Mơ ↔ P. Hết Tiền) dừng ở trạm rồi bấm "👋 Đón Xe!" để xin cây Dù Anh Quốc (đừng đón nhầm tuyến 08, 77 hay 99!).',
      en: 'At the Bus Stop, ask Uncle Tư (#repairman) which bus Mr. John rides! Wait for Green Bus 36 (Dreamy Ward ↔ Broke Ward) and click "👋 Catch Bus!" to get his British Umbrella (do not board 08, 77, or 99!).'
    },
    {
      vi: 'Nếu cầm dù thường bước xuống đường thì vẫn bị Ninja Lead Tập 2 đội mưa tông bay! Hãy chọn ☂️ Dù Anh Quốc dùng lên Máy Bơm Hơi (#air-compressor) ở tiệm Chú Tư để độ thành ☂️ Dù Phản Lực Mary Poppins!',
      en: 'Crossing with a normal umbrella still gets you wiped out by Ninja Lead Part 2! Select ☂️ British Umbrella and use it on Uncle Tư\'s Air Compressor (#air-compressor) to upgrade it into a ☂️ Mary Poppins Jet Umbrella!'
    },
    {
      text: {
        vi: '1) Đợi đúng Tuyến 36 (Xanh lá) dừng ở trạm → bấm "👋 Đón Xe!" để nhận ☂️ Dù Anh Quốc từ Mr. John.\n2) Chọn ☂️ Dù Anh Quốc rồi bấm vào Máy Bơm Hơi (#air-compressor) ở tiệm Chú Tư → nâng cấp thành ☂️ Dù Phản Lực.\n3) Bấm "⬆️ Băng Qua Đường Về Trường" và bấm ⬆️ bước xuống đường để bay Mary Poppins qua đầu Ninja Lead thẳng vào trường!',
        en: '1) Wait for Green Bus 36 to dock → click "👋 Catch Bus!" to get the ☂️ British Umbrella from Mr. John.\n2) Select ☂️ British Umbrella and use it on the Air Compressor (#air-compressor) → upgrade into ☂️ Jet Umbrella.\n3) Click "⬆️ Cross Back to School" and step ⬆️ onto the road to Mary Poppins fly right over Ninja Lead into school!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.inCrossing) {
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ Bước xuống bung Dù bay!', '⬆️ Step out & fly!') }];
        }
        if (!s.gotUmbrella) {
          if (s.dockedRouteId === '36') {
            return [{ el: '#m42-bus-hail-btn', label: ctx.L('1️⃣ Đúng Tuyến 36! Đón Mr. John!', '1️⃣ Bus 36 is here! Greet Mr. John!') }];
          }
          return [{ el: '#m42-bus-skip-btn', label: ctx.L('1️⃣ Đợi đúng Tuyến 36 (Xanh lá)!', '1️⃣ Wait for Green Bus 36!') }];
        }
        if (!s.umbrellaBoosted) {
          if (inv.getSelected()?.id !== 'du_anh_quoc') {
            return [{ selector: '.tk-inv-slot[data-item-id="du_anh_quoc"]', label: ctx.L('2️⃣ Chọn ☂️ Dù Anh Quốc', '2️⃣ Select ☂️ British Umbrella') }];
          }
          return [{ el: '#air-compressor', label: ctx.L('2️⃣ Bơm khí nén tại Máy Bơm Hơi!', '2️⃣ Supercharge at Air Compressor!') }];
        }
        return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Băng qua đường bay vào trường!', '3️⃣ Cross & fly into school!') }];
      }
    }
  ],
  scene: 'opposite_street',
  showInventory: true,
  actors: {
    teo: {
      left: '25%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Trời mưa xối xả mà quên mang dù rồi!! Nghe bảo thầy Mr. John ở Anh mưa quanh năm lúc nào cũng thủ dù — đợi bắt đúng tuyến xe buýt của thầy thử coi! 🌧️☂️',
        en: 'Pouring rain and I forgot my umbrella!! Mr. John is British so he ALWAYS carries one—let\'s catch the right bus to meet him! 🌧️☂️'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict'
    },
    guard: {
      mood: 'blank'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    principal.setVisible(false);
    guard.setVisible(false);

    const mrJohn = ctx.spawn('mr_john', {
      left: '24%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    const repairman = ctx.spawn('repairman', {
      left: '74%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    mrJohn.setVisible(false);

    let gotUmbrella = false;
    let umbrellaBoosted = false;
    let inCrossing = false;
    let dockedRouteId = null;
    let busCycleToken = 0;
    let skipWaitRequested = false;
    let busy = false;

    ctx.state.getHintState = () => ({
      gotUmbrella,
      umbrellaBoosted,
      inCrossing,
      dockedRouteId
    });

    ctx.scene.setState('gloomyMode', true);
    ctx.scene.setState('oilSpillVisible', true);
    ctx.scene.setState('airPumpRunning', false);
    hud.setBadge(L('⏰ 07:10 (MƯA TO!)', '⏰ 07:10 (RAINY!)'), {
      variant: 'danger',
      date: L('Thứ 5, 23/04/20XX', 'Thu, 23/04/20XX')
    });

    const rainFxEl = document.createElement('div');
    rainFxEl.id = 'm54-rain-fx';
    ctx.overlay(rainFxEl);

    // Dù Mary Poppins gắn trên đầu Tèo lúc đáp cánh vào sân trường
    const maryUmbrellaEl = document.createElement('div');
    maryUmbrellaEl.id = 'm54-mary-umbrella';
    maryUmbrellaEl.innerHTML = `
      <svg viewBox="0 0 96 76" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <line x1="48" y1="10" x2="48" y2="72" stroke="#0f172a" stroke-width="4" stroke-linecap="round" />
        <path d="M48 68 Q48 74 55 74" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" />
        <path d="M8 44 C10 12, 86 12, 88 44 Q74 36 60 44 Q48 36 36 44 Q22 36 8 44 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <path d="M32 42 C34 15, 62 15, 64 42 Q48 35 32 42 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        <circle cx="48" cy="11" r="4" fill="#facc15" stroke="#0f172a" stroke-width="2" />
      </svg>
    `;
    teo.el.appendChild(maryUmbrellaEl);

    const BUS_ROUTES = [
      {
        id: '08',
        color: '#0284c7',
        label: L('08 • P. TRỄ HỌC', '08 • TARDY WARD'),
        routeText: L('08: P. Ngủ Nướng ↔ P. Trễ Học', '08: Sleepy Ward ↔ Tardy Ward'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 08: P. NGỦ NƯỚNG!', '🚌 BOARDED BUS 08 TO SLEEPY WARD!'),
        loseDesc: L(
          'Mr. John không đi xe này! Tuyến 08 chở thẳng một chiều về P. Ngủ Nướng luôn rồi 🤡🚌',
          'Wrong bus! Route 08 speeds one-way back to Sleepy Ward—no umbrella for you 🤡🚌'
        )
      },
      {
        id: '77',
        color: '#ea580c',
        label: L('77 • H. VÔ ĐỊNH', '77 • NOWHERE DIST.'),
        routeText: L('77: H. Kẹt Xe ↔ H. Vô Định', '77: Gridlock ↔ Nowhere Dist.'),
        loseTitle: L('🚌 LÊN NHẦM TUYẾN 77: H. VÔ ĐỊNH!', '🚌 BOARDED BUS 77 TO NOWHERE!'),
        loseDesc: L(
          'Sai xe rồi! Tuyến 77 chở thẳng một chiều tới H. Vô Định giữa trời mưa tầm tã 🤡🚌',
          'Wrong bus! Route 77 drives one-way into Nowhere District in pouring rain 🤡🚌'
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
          'Sai xe rồi! Tuyến 99 chở một chiều về H. Gãy Cánh gặp toàn đồng đội AFK 🤡🚌',
          'Wrong bus! Route 99 heads one-way to Losing-Streak District full of AFK teammates 🤡🚌'
        )
      }
    ];

    const crossingCtrl = createRoadCrossingController(ctx);

    const crossBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School'),
      onClick: () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        if (!gotUmbrella) {
          teo.say(
            L(
              'Mưa xối xả thế này chưa có dù bước ra là ướt sũng cảm lạnh liền! Đợi đúng Tuyến 36 xin dù Mr. John đã! 🌧️☂️',
              'It\'s pouring cats and dogs—no stepping out without an umbrella! Wait for Bus 36 to get Mr. John\'s umbrella first! 🌧️☂️'
            )
          );
          return;
        }
        startRoadCrossing();
      }
    });
    const crossBtn = crossBtnCtrl.el;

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
        <div class="m42-bus-status" id="m42-hud-status">${L('Hỏi Chú Tư xem Mr. John đi tuyến nào!', 'Ask Uncle Tư which bus Mr. John rides!')}</div>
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

    const syncBusPosition = () => {
      const m = getBackdropMetrics(stageEl);
      busFgEl.style.left = `${m.offsetX}px`;
      busFgEl.style.top = `${m.offsetY}px`;
      busFgEl.style.width = `${1280 * m.scale}px`;
      busFgEl.style.height = `${720 * m.scale}px`;
    };
    observeStageLayout(ctx, syncBusPosition);

    const hailBusRoute = route => {
      if (inCrossing || ctx.isFinished() || busy || gotUmbrella || !route) return;
      busy = true;
      const myToken = ++busCycleToken;
      dockedRouteId = null;
      busHudEl.classList.remove('show');
      crossBtn.style.display = 'none';

      if (!route.isCorrect) {
        ctx.finish();
        sfx.clock();
        teo.setMood(
          'troll',
          L(`Xe ${route.id} tới rồi! Lên tìm Mr. John thôi nào 🚌🤡`, `Bus ${route.id} is here! Hopping on to look for Mr. John 🚌🤡`)
        );
        ctx.run(async () => {
          await teo.moveTo({ left: '24%', bottom: '13%', duration: 550 });
          await teo.fadeOut(220);
          teo.say(L('Ủa Mr. John đâu?! Khoan sao cửa đóng cái RẦM rồi phóng thẳng luôn vậy?! 😭', 'Wait where\'s Mr. John?! Why did the doors lock and speed off?! 😭'));
          busFgGroup?.classList.add('bus-out');
          await ctx.wait(850);
          ctx.lose(route.loseTitle, route.loseDesc);
        });
        return;
      }

      // ĐÚNG TUYẾN 36 -> MR. JOHN BƯỚC XUỐNG CHO CÂY DÙ ANH QUỐC!
      gotUmbrella = true;
      sfx.combine();
      ctx.run(async () => {
        if (ctx.isFinished()) return;
        mrJohn.setPos({ left: '20%', bottom: '13%', zIndex: 10 });
        mrJohn.el.style.opacity = '0';
        mrJohn.setVisible(true);
        mrJohn.setMood('normal', 'Blimey! Pouring like a Tuesday in London! Take my British Umbrella, Tèo—stay dry, cheerio! 🇬🇧☂️');
        await mrJohn.fadeIn(350);

        busFgGroup?.classList.add('bus-out');
        await ctx.wait(850);
        busFgEl.style.display = 'none';
        busFgGroup?.classList.remove('bus-in', 'bus-out');
        if (busCycleToken !== myToken) return;

        teo.setMood(
          'troll',
          L(
            'Yeah xin được cây ☂️ Dù Anh Quốc từ Mr. John rồi!! Giờ băng qua đường về trường thôi 🤡☂️',
            'Scored Mr. John\'s ☂️ British Umbrella!! Time to cross back to school 🤡☂️'
          )
        );
        await ctx.wait(1100);
        if (ctx.isFinished()) return;

        mrJohn.setMood('troll', 'Watch out for speeding scooters in the rain, cheerio! ☂️☕');
        await ctx.wait(900);
        if (ctx.isFinished()) return;

        await mrJohn.fadeOut(380);
        mrJohn.setVisible(false);
        mrJohn.el.style.opacity = '1';

        inventory.add({
          id: 'du_anh_quoc',
          name: L('Dù Anh Quốc', 'British Umbrella'),
          icon: '☂️',
          desc: L(
            'Dù xịn của Mr. John — che mưa cực tốt, nhưng hình như có thể bơm thêm khí nén cho nó bung siêu to?!',
            'Mr. John\'s classic umbrella—great for rain, maybe an Air Compressor can supercharge it?!'
          )
        });
        busy = false;
        crossBtn.style.display = 'inline-flex';
        await ctx.wait(60);
      });
    };

    const startBusCycle = () => {
      if (inCrossing || gotUmbrella || ctx.isFinished()) return;
      const myToken = ++busCycleToken;
      let routeIdx = 0;

      const bgBus = ctx.backdropEl?.querySelector('#passing-bus');
      if (bgBus) bgBus.style.display = 'none';
      syncBusPosition();
      busHudEl.classList.add('show');

      const waitInterruptible = async totalMs => {
        const step = 100;
        let elapsed = 0;
        while (elapsed < totalMs) {
          if (ctx.isFinished() || busCycleToken !== myToken || gotUmbrella || inCrossing) return 'stop';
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
        while (!ctx.isFinished() && busCycleToken === myToken && !gotUmbrella && !inCrossing) {
          const route = BUS_ROUTES[routeIdx];
          dockedRouteId = null;
          hailBtn.disabled = true;
          hudPillEl.textContent = '--';
          hudPillEl.style.background = '#334155';
          hudRouteEl.textContent = L('⏳ Xe buýt sắp tới trạm...', '⏳ Next bus approaching...');
          hudStatusEl.textContent = L('Đợi đúng Tuyến 36 (Xanh lá) nhé!', 'Wait for Green Bus 36!');
          ctx.scene.setState('busArriving', false);

          const waitRes = await waitInterruptible(1000);
          if (waitRes === 'stop' || busCycleToken !== myToken || gotUmbrella || inCrossing) break;

          dockedRouteId = route.id;
          busBodyEl?.setAttribute('fill', route.color);
          if (busSignEl) busSignEl.textContent = route.label;
          busFgEl.style.display = 'block';
          busFgGroup?.classList.remove('bus-out');
          void busFgEl.offsetWidth;
          busFgGroup?.classList.add('bus-in');

          const led = ctx.backdropEl?.querySelector('#bus-led-text');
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
            if (ctx.isFinished() || busCycleToken !== myToken || gotUmbrella || inCrossing) break;
            hudStatusEl.textContent = L(
              `Xe ${route.id} đang dừng (${sec}s) — Bấm xe hoặc nút để đón!`,
              `Bus ${route.id} docked (${sec}s) — Click bus or button to board!`
            );
            const secRes = await waitInterruptible(900);
            if (secRes === 'stop' || secRes === 'skip' || busCycleToken !== myToken || gotUmbrella || inCrossing) break;
            if (dockedRouteId === null) break;
          }
          if (ctx.isFinished() || busCycleToken !== myToken || gotUmbrella || inCrossing) break;

          dockedRouteId = null;
          hailBtn.disabled = true;
          busFgGroup?.classList.add('bus-out');
          hudStatusEl.textContent = L(`Xe ${route.id} rời trạm rồi...`, `Bus ${route.id} departed...`);
          await ctx.wait(700);
          if (ctx.isFinished() || busCycleToken !== myToken || gotUmbrella || inCrossing) break;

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
      hailBusRoute(route);
    });
    ctx.on(skipBtn, 'click', e => {
      e.stopPropagation();
      if (busy || gotUmbrella || inCrossing || ctx.isFinished()) return;
      sfx.click();
      skipWaitRequested = true;
    });
    ctx.on(busFgGroup, 'click', e => {
      e.stopPropagation();
      if (!dockedRouteId) return;
      const route = BUS_ROUTES.find(r => r.id === dockedRouteId);
      hailBusRoute(route);
    });

    const repairmanLines = [
      L(
        'Mỗi sáng mưa là thầy Mr. John người Anh lại đi Tuyến 36 (Xanh lá) ngang trạm này — thầy ấy lúc nào cũng mang cây dù xịn đó! 🇬🇧☂️',
        'Every rainy morning Mr. John rides Green Bus 36 past this stop—he ALWAYS carries a proper British umbrella! 🇬🇧☂️'
      ),
      L(
        'Cẩn thận làn trong vẫn có bà Ninja Lead đội mưa phóng tốc độ bàn thờ như tên lửa dù đi thuận chiều đó nha!! Muốn bay vọt qua đầu bả thì mang dù lại Máy Bơm Hơi của chú 🤡🔧💨',
        'Careful—even riding the right direction, Ninja Lead STILL blasts down the inner lane like a rocket in the rain!! Bring an umbrella to my Air Compressor to soar over her 🤡🔧💨'
      )
    ];
    let repairmanIdx = 0;
    repairman.onClick(
      () => {
        if (inCrossing || busy || ctx.isFinished()) return;
        sfx.blip();
        repairman.say(repairmanLines[repairmanIdx]);
        repairmanIdx = (repairmanIdx + 1) % repairmanLines.length;
      },
      { allowWithItem: true }
    );
    repairman.onUse(
      'du_anh_quoc',
      () => {
        repairman.setMood(
          'troll',
          L(
            'Đem cây dù gắn thẳng vào Máy Bơm Hơi màu cam bên cạnh chú ấy — thổi cái vèo là bay như Mary Poppins liền! 💨☂️',
            'Hook that umbrella onto my orange Air Compressor right beside me—you\'ll launch like Mary Poppins! 💨☂️'
          )
        );
        return false;
      },
      { consume: false }
    );

    function wireOppositeHotspots() {
      const airCompSpot = ctx.scene.hotspot('#air-compressor');
      airCompSpot.onClick(() => {
        if (inCrossing || busy || ctx.isFinished()) return;
        sfx.click();
        ctx.scene.setState('airPumpRunning', true);
        if (umbrellaBoosted) {
          teo.say(L('Dù Phản Lực Mary Poppins bơm căng rồi, bấm Băng Qua Đường thử bay thôi! 🎈☂️', 'Mary Poppins Jet Umbrella is fully charged—time to cross and fly! 🎈☂️'));
        } else if (inventory.has('du_anh_quoc')) {
          teo.say(L('Chọn ☂️ Dù Anh Quốc trong túi rồi bấm vào Máy Bơm Hơi thử bơm áp suất cao coi! 💨☂️', 'Select ☂️ British Umbrella and click the Air Compressor to supercharge it! 💨☂️'));
        } else {
          teo.say(L('Máy bơm hơi áp suất cực mạnh của Chú Tư! Giá mà có cây dù gắn vào đây... 💨', 'Uncle Tư\'s high-pressure Air Compressor! If only I had an umbrella to hook up to it... 💨'));
        }
        ctx.run(async () => {
          await ctx.wait(700);
          if (!ctx.isFinished() && !inCrossing) ctx.scene.setState('airPumpRunning', false);
        });
      });

      airCompSpot.onUse(
        'du_anh_quoc',
        () => {
          if (inCrossing || busy || ctx.isFinished() || umbrellaBoosted) return false;
          busy = true;
          umbrellaBoosted = true;
          inventory.remove('du_anh_quoc');
          sfx.combine();
          ctx.scene.setState('airPumpRunning', true);
          teo.setMood(
            'troll',
            L(
              'Bơm khí nén áp suất cao vào ☂️ Dù Anh Quốc!! Thành 🎈☂️ Dù Phản Lực Mary Poppins luôn rồi!! 🤡💨',
              'Supercharged the ☂️ British Umbrella with compressed air!! It\'s a 🎈☂️ Mary Poppins Jet Umbrella now!! 🤡💨'
            )
          );
          repairman.setMood(
            'troll',
            L(
              'Hết nước chấm!! Bung dù này bước xuống đường là bay thẳng qua đầu Ninja Lead luôn nha cháu 🤡☂️',
              'Pure genius!! Open that bad boy on the road and you\'ll soar straight over Ninja Lead\'s head 🤡☂️'
            )
          );
          ctx.run(async () => {
            await ctx.wait(900);
            if (!ctx.isFinished() && !inCrossing) ctx.scene.setState('airPumpRunning', false);
            inventory.add({
              id: 'du_tang_ap',
              name: L('Dù Phản Lực', 'Jet Umbrella'),
              icon: '🎈',
              desc: L(
                'Dù Anh Quốc đã bơm khí nén Mary Poppins — bấm "⬆️ Băng Qua Đường Về Trường" để bay qua đầu Ninja Lead!',
                'Air-boosted Mary Poppins Umbrella—click "⬆️ Cross Back to School" to soar over Ninja Lead!'
              )
            });
            busy = false;
          });
          return false;
        },
        { consume: false }
      );

      const onBusStopClick = () => {
        if (inCrossing || busy || ctx.isFinished()) return;
        sfx.blip();
        teo.say(
          gotUmbrella
            ? L('Đã lấy được dù từ Mr. John rồi! ☂️', 'Already got Mr. John\'s umbrella! ☂️')
            : L('Đợi đúng Tuyến 36 (Xanh lá) có Mr. John mang dù tới nhé! 🚌☂️', 'Wait for Green Bus 36—Mr. John is bringing an umbrella! 🚌☂️')
        );
      };
      ctx.scene.hotspot('#bus-stop-pole').onClick(onBusStopClick, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(onBusStopClick, { allowWithItem: true });

      ctx.scene.hotspot('#bus-bench').onClick(
        () => {
          if (inCrossing || busy || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Ghế mới sơn còn ướt thêm nước mưa nữa, ngồi là ướt nhẹp luôn! 🪑🌧️', 'Wet paint PLUS rainwater—definitely not sitting there! 🪑🌧️'));
        },
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#oil-spill').onClick(
        () => {
          if (inCrossing || busy || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Dầu nhớt loang ra vũng nước mưa lấp lánh luôn, trơn lắm đó! 🛢️🌧️', 'Oil mixed with rainwater makes a rainbow slick—super slippery! 🛢️🌧️'));
        },
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#tire-stack').onClick(
        () => {
          if (inCrossing || busy || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Chồng lốp xe ngập nước mưa rồi, không che đầu được đâu 🛞', 'Those old tires are full of rainwater—not great rain gear 🛞'));
        },
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#repair-a-sign').onClick(
        () => {
          if (inCrossing || busy || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Biển "Vá Ép 5K" — hôm nay trời mưa vắng khách quá Chú Tư ế luôn rồi 🪧', '"5K Tire Patch" sign—rainy day means zero customers for Uncle Tư 🪧'));
        },
        { allowWithItem: true }
      );
    }

    function startRoadCrossing() {
      crossingCtrl.start({
        direction: 'to_front',
        carryingUmbrella: gotUmbrella,
        scriptedNinjaLead: {
          mode: 'inner_empty',
          reverseDir: false,
          speed: 1200,
          flyOverAmbush: () => umbrellaBoosted
        },
        onBeforeStart: () => {
          inCrossing = true;
          busCycleToken++;
          dockedRouteId = null;
          busHudEl.classList.remove('show');
          busFgEl.style.display = 'none';
          teo.setVisible(false);
          repairman.setVisible(false);
          mrJohn.setVisible(false);
          crossBtn.style.display = 'none';
        },
        onBack: () => {
          inCrossing = false;
          crossingCtrl.hideUI();
          ctx.setScene('opposite_street');
          ctx.scene.setState('gloomyMode', true);
          ctx.scene.setState('oilSpillVisible', true);
          ctx.scene.setState('airPumpRunning', false);
          teo.setVisible(true);
          repairman.setVisible(true);
          crossBtn.style.display = 'block';
          wireOppositeHotspots();
          startBusCycle();
        },
        onCrash: isNinjaLead => {
          if (isNinjaLead) {
            ctx.lose(
              L('🛵 NINJA LEAD TẬP 2!', '🛵 NINJA LEAD PART 2!'),
              L(
                'Bung dù Anh Quốc bước xuống đường tưởng ngon — ai ngờ trời mưa tầm tã bà Ninja Lead vẫn trùm áo mưa bật xi-nhan trái phóng tốc độ bàn thờ lao tới tông bay cả người lẫn dù!! ☂️💥🤡',
                'Thought opening a British umbrella on the road made you safe? Ninja Lead Part 2 STILL rocketed down the lane in a raincoat with her left blinker on and launched you AND the umbrella!! ☂️💥🤡'
              )
            );
            return;
          }
          ctx.lose(
            L('💥 ĐỤNG XE TRONG MƯA!', '💥 CRASHED IN THE RAIN!'),
            L(
              'Trời mưa trơn trượt quá Tèo ơi — thử bơm thêm khí nén vào cây dù xem sao 🤡🌧️',
              'Slippery rainy road—maybe try supercharging that umbrella with compressed air 🤡🌧️'
            )
          );
        },
        onSuccess: () => {
          inCrossing = false;
          ctx.finish();
          crossingCtrl.hideUI();
          inventory.remove('du_tang_ap');
          ctx.setScene('school_front');
          ctx.scene.setState('gateOpen', false);
          ctx.scene.setState('gloomyMode', true);
          hud.setBadge(L('⏰ 07:12 (BAY DÙ!)', '⏰ 07:12 (AIRBORNE!)'), {
            variant: 'success',
            date: L('Thứ 5, 23/04/20XX', 'Thu, 23/04/20XX')
          });

          repairman.setVisible(false);
          mrJohn.setVisible(false);
          guard.setVisible(true);
          guard.setMood(
            'blank',
            L(
              '... (Bay vọt qua tường chui thẳng vô lớp luôn rồi... khỏi mở cổng giùm luôn 🗿☂️)',
              '... (Soared right over the wall straight into class... guess I don\'t need to unlock the gate 🗿☂️)'
            )
          );

          principal.setVisible(true);
          principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
          principal.setMood(
            'dizzy',
            L(
              'Ủa khoan?! Mới bay ngang cổng mà đáp thẳng qua nóc chui vô trong trường luôn rồi hả?! 🤯☂️',
              'Hold on?! He glided past the gate and dropped straight over the roof into the school?! 🤯☂️'
            )
          );

          teo.setVisible(true);
          teo.el.style.transition = '';
          teo.el.style.opacity = '1';
          teo.el.style.transform = '';
          maryUmbrellaEl.style.display = 'block';
          teo.setPos({ left: '24%', bottom: '50%', zIndex: 24 });
          teo.setMood(
            'troll',
            L(
              'Weeeee!! Gió phản lực đẩy thẳng qua tường chui vô sân trường luôn rồi thầy ơi!! 🤡☂️🌬️',
              'Weeeee!! Jet wind carried me right over the roof straight into school!! 🤡☂️🌬️'
            )
          );

          ctx.run(async () => {
            await ctx.wait(650);
            teo.el.style.transition =
              'left 1.3s ease-in, bottom 1.3s ease-in, transform 1.3s ease-in, opacity 0.45s ease-out 0.85s';
            void teo.el.offsetWidth;
            teo.el.style.left = '90%';
            teo.el.style.bottom = '102%';
            teo.el.style.transform = 'scale(0.16) rotate(14deg)';
            teo.el.style.opacity = '0';
            await ctx.wait(1400);
            maryUmbrellaEl.style.display = 'none';
            teo.setVisible(false);
            ctx.win(
              L('🎉 QUA MÀN 54!', '🎉 LEVEL 54 CLEARED!'),
              L(
                'Đón đúng Tuyến 36 xin dù Anh Quốc của Mr. John, bơm khí nén thành Dù Phản Lực Mary Poppins bay vèo qua đầu Ninja Lead Tập 2 rồi đáp thẳng qua nóc chui tọt vào trường 🤡☂️🌪️',
                'Caught Bus 36 for Mr. John\'s British Umbrella, supercharged it into a Mary Poppins Jet Umbrella, soared over Ninja Lead Part 2, and dropped straight over the roof into school 🤡☂️🌪️'
              )
            );
          });
        }
      });
    }

    wireOppositeHotspots();
    startBusCycle();
  }
};
