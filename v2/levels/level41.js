import { createRoadCrossingController, getBackdropMetrics, worldToStage } from '../assets/roadCrossingGame.js';

export const level41 = {
  id: 'level_41',
  category: 'craft',
  title: {
    vi: 'Màn 41: Băng Qua Đường Xịt Sơn',
    en: 'Level 41: Crosswalk Spray Trick'
  },
  hint: {
    vi: 'Cổng khóa cứng rồi! Băng qua đường sang tiệm sửa xe tìm đồ lách cổng nhé 🚦🎨',
    en: 'Gate locked tight! Cross the street to the repair shop for a sneaky tool 🚦🎨'
  },
  hints: [
    {
      vi: 'Cổng trường có điện 220V và Thầy bảo chỉ chịu thua nếu Tèo "đi xuyên tường như phim hoạt hình"! Hãy bấm "⬇️ Băng Qua Đường" ở góc dưới bên phải để sang Vỉa Hè Bên Đường (dùng ⬆️ / ⬇️ để né xe).',
      en: 'The gate is 220V and The Principal says he only gives up if you "walk through a brick wall like a cartoon"! Click "⬇️ Cross the Street" at the bottom-right to reach the Opposite Sidewalk (use ⬆️ / ⬇️ to dodge traffic).'
    },
    {
      vi: 'Ở Vỉa Hè Bên Đường, hãy nhặt 🎨 Bình Xịt Sơn Đen ở Tiệm Sửa Xe Chú Tư (bên phải). Sau đó bấm "⬆️ Băng Qua Đường Về Trường", né xe an toàn rồi dùng Bình Xịt Sơn lên Bức Tường Trái (#left-wall)!',
      en: 'On the Opposite Sidewalk, pick up 🎨 Black Spray Paint at Uncle Tư\'s Repair Shop (right side). Then click "⬆️ Cross Back to School", dodge traffic safely, and spray the Left Wall (#left-wall)!'
    },
    {
      text: {
        vi: '1) Bấm "⬇️ Băng Qua Đường", dùng phím ⬆️ / ⬇️ né xe sang Vỉa Hè Bên Đường.\n2) Nhặt 🎨 Bình Xịt Sơn ở Sửa Xe Chú Tư.\n3) Bấm "⬆️ Băng Qua Đường Về Trường" và né xe về lại Cổng Trường.\n4) Chọn 🎨 Bình Xịt Sơn rồi xịt lên Bức Tường Trái (#left-wall) để vẽ hầm chui vào lớp!',
        en: '1) Click "⬇️ Cross the Street" and use ⬆️ / ⬇️ to dodge cars onto the Opposite Sidewalk.\n2) Grab 🎨 Black Spray Paint at Uncle Tư\'s Repair Shop.\n3) Click "⬆️ Cross Back to School" and dodge cars back to the Gate.\n4) Select 🎨 Black Spray Paint and spray the Left Wall (#left-wall) to paint a cartoon tunnel!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.currentScene === 'crossing') {
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ / ⬇️ Né xe qua đường!', '⬆️ / ⬇️ Dodge traffic!') }];
        }

        if (!inv.has('binh_xit_son')) {
          if (s.currentScene !== 'opposite') {
            return [{ el: '#m41-cross-btn', label: ctx.L('1️⃣ Băng qua đường đối diện!', '1️⃣ Cross to opposite street!') }];
          }
          return [{ el: '#m41-spray-can', label: ctx.L('2️⃣ Nhặt Bình Xịt Sơn!', '2️⃣ Pick up Spray Paint!') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Băng qua đường về trường!', '3️⃣ Cross back to school!') }];
        }
        if (inv.getSelected()?.id !== 'binh_xit_son') {
          return [{ selector: '.tk-inv-slot[data-item-id="binh_xit_son"]', label: ctx.L('4️⃣ Chọn 🎨 Bình Xịt Sơn', '4️⃣ Select 🎨 Spray Paint') }];
        }
        return [{ el: '#left-wall', label: ctx.L('4️⃣ Xịt sơn vẽ hầm lên Tường Trái!', '4️⃣ Spray a tunnel on Left Wall!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Đối diện cổng mới mở Vỉa Hè Bên Đường với tiệm Sửa Xe Chú Tư... mà qua đường nhớ nhìn xe hai chiều nha cháu 🗿🚦',
        en: 'They just opened the Opposite Sidewalk with Uncle Tư\'s Repair Shop... look both ways before crossing the street, kiddo 🗿🚦'
      }
    },
    teo: {
      left: '9.5%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '07:15 cổng khóa cứng rồi! Hay băng qua đường đối diện coi tiệm sửa xe có đồ gì xài được không nhỉ 🤔',
        en: '07:15 and the gate is locked tight! Maybe I should cross the street and check that repair shop opposite 🤔'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Cổng khóa điện 220V rồi! Trừ khi em đi xuyên tường được như phim hoạt hình thì thầy chịu thua 📏',
        en: 'The gate is 220V locked! Unless you can walk straight through a brick wall like a cartoon, I give up 📏'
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

    const repairmanLines = [
      L(
        'Vá ép 5k, bơm hơi miễn phí nếu chú vui... nay vui nên cho cháu mượn luôn bình xịt sơn đen ở cạnh máy bơm đó 🤡🔧',
        '5k tire patch, free air if I\'m in a good mood... feeling generous today, so borrow that black spray paint by the compressor 🤡🔧'
      ),
      L(
        'Đừng xịt lên mặt Thầy Hiệu Trưởng nha cháu, xịt lên tường hay cửa gì đó cho đỡ kẹt thôi 🎨',
        'Just don\'t spray The Principal\'s face, kiddo—stick to walls or whatever helps you sneak in 🎨'
      ),
      L(
        'Băng qua đường nhớ nhìn xe hai chiều nhé, tuyến buýt 08 chạy ẩu lắm đó 🚌',
        'Look both ways when crossing the street—Bus 08 drives like a maniac 🚌'
      )
    ];
    let repairmanIdx = 0;
    repairman.onClick(
      () => {
        if (currentScene !== 'opposite' || ctx.isFinished()) return;
        repairman.say(repairmanLines[repairmanIdx]);
        repairmanIdx = (repairmanIdx + 1) % repairmanLines.length;
      },
      { allowWithItem: true }
    );
    repairman.onUse(
      'binh_xit_son',
      () => {
        if (currentScene !== 'opposite' || ctx.isFinished()) return false;
        repairman.setMood(
          'troll',
          L(
            'Chú cho cháu mượn bình sơn rồi mà, mang qua đường về trường trổ tài đi cháu 🤡🎨',
            'I already lent you the spray paint, kiddo—take it back across the street and work your magic 🤡🎨'
          )
        );
        return false;
      },
      { consume: false }
    );

    let currentScene = 'front'; // 'front' | 'crossing' | 'opposite'
    let tookSpray = false;
    let busTrapped = false;
    let pumpRunning = false;

    ctx.state.getHintState = () => ({ currentScene, tookSpray });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 4, 08/04/20XX', 'Wed, 08/04/20XX')
    });

    const crossingCtrl = createRoadCrossingController(ctx);

    // ---------------------------------------------------------------------
    // OVERLAYS: Nút băng qua đường, Bình xịt sơn, Canvas & HUD Minigame, Hầm tường
    // ---------------------------------------------------------------------
    const crossBtn = document.createElement('button');
    crossBtn.id = 'm41-cross-btn';
    crossBtn.type = 'button';
    crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
    ctx.overlay(crossBtn);

    const sprayCanEl = document.createElement('div');
    sprayCanEl.id = 'm41-spray-can';
    sprayCanEl.setAttribute('role', 'button');
    sprayCanEl.setAttribute('aria-label', L('Bình xịt sơn đen', 'Black spray paint can'));
    sprayCanEl.title = L('Bình Xịt Sơn Đen — Bấm để nhặt!', 'Black Spray Paint — Click to pick up!');
    sprayCanEl.innerHTML = `
      <svg viewBox="0 0 64 88" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="82" rx="18" ry="4.5" fill="rgba(15,23,42,0.32)" />
        <!-- Nắp xịt trắng & vòi đen -->
        <rect x="23" y="10" width="18" height="14" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="3" />
        <rect x="29" y="13" width="6" height="6" rx="1.5" fill="#0f172a" />
        <!-- Vai chai kim loại -->
        <path d="M18 32 Q18 24 26 24 L38 24 Q46 24 46 32 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <!-- Thân bình sơn đen-vàng nổi bật -->
        <rect x="16" y="32" width="32" height="48" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
        <rect x="19" y="42" width="26" height="24" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="2" />
        <circle cx="32" cy="54" r="7" fill="#0f172a" />
        <path d="M22 36 L22 74" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />
      </svg>
    `;
    ctx.overlay(sprayCanEl);

    const wallTunnelEl = document.createElement('div');
    wallTunnelEl.id = 'm41-wall-tunnel';
    wallTunnelEl.innerHTML = `
      <svg viewBox="0 0 130 150" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Vệt sơn lem ngoài vòm -->
        <path d="M16 146 L16 66 C16 20, 114 20, 114 66 L114 146 Z" fill="#020617" stroke="#0f172a" stroke-width="4" />
        <path d="M24 146 L24 68 C24 30, 106 30, 106 68 L106 146 Z" fill="#0f172a" />
        <!-- Chiều sâu đường hầm giả hoạt hình -->
        <path d="M36 146 L36 74 C36 44, 94 44, 94 74 L94 146 Z" fill="#1e293b" opacity="0.65" />
        <path d="M48 146 L48 84 C48 62, 82 62, 82 84 L82 146 Z" fill="#020617" />
        <!-- Giọt sơn chảy xuống -->
        <path d="M22 44 L22 58 M108 46 L108 62 M65 24 L65 34" stroke="#020617" stroke-width="4" stroke-linecap="round" />
        <text x="65" y="102" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">LỐI VÀO</text>
        <text x="65" y="118" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">→ LỚP HỌC</text>
      </svg>
    `;
    ctx.overlay(wallTunnelEl);

    const sprayFxEl = document.createElement('div');
    sprayFxEl.id = 'm41-spray-fx';
    sprayFxEl.textContent = '💨🎨';
    ctx.overlay(sprayFxEl);

    // Xe buýt 08 layer tiền cảnh (z-index > .tk-actors-layer để xe chạy PHÍA TRƯỚC Tèo)
    const busFgEl = document.createElement('div');
    busFgEl.id = 'm41-bus-fg';
    busFgEl.innerHTML = `
      <svg viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g id="m41-passing-bus">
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
    const busFgGroup = busFgEl.querySelector('#m41-passing-bus');

    const syncOverlayPositions = () => {
      if (currentScene === 'opposite' && !tookSpray) {
        const p = worldToStage(stageEl, 834, 488);
        sprayCanEl.style.left = `${Math.round(p.x)}px`;
        sprayCanEl.style.top = `${Math.round(p.y)}px`;
        sprayCanEl.style.width = `${Math.round(48 * p.scale)}px`;
        sprayCanEl.style.height = `${Math.round(66 * p.scale)}px`;
        sprayCanEl.style.display = 'block';
      } else {
        sprayCanEl.style.display = 'none';
      }

      if (currentScene === 'front' && wallTunnelEl.dataset.painted === '1') {
        const p = worldToStage(stageEl, 196, 408);
        wallTunnelEl.style.left = `${Math.round(p.x)}px`;
        wallTunnelEl.style.top = `${Math.round(p.y)}px`;
        wallTunnelEl.style.width = `${Math.round(114 * p.scale)}px`;
        wallTunnelEl.style.height = `${Math.round(134 * p.scale)}px`;
        wallTunnelEl.style.display = 'block';
      } else {
        wallTunnelEl.style.display = 'none';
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

    ctx.onCleanup(() => {
      sprayCanEl.style.display = 'none';
      wallTunnelEl.style.display = 'none';
      sprayFxEl.style.display = 'none';
      busFgEl.style.display = 'none';
      busFgGroup?.classList.remove('bus-in', 'bus-out');
      teo.el.style.transform = '';
      teo.el.style.opacity = '';
    });

    ctx.on(window, 'resize', syncOverlayPositions);

    // ---------------------------------------------------------------------
    // CẢNH 1: CỔNG TRƯỚC (school_front)
    // ---------------------------------------------------------------------
    const triggerGateTrap = () => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng vẫn giật điện 220V!! ⚡', 'Ow ow the gate is STILL 220V!! ⚡'));
      principal.setMood('rage', L('Vẫn định phá cổng hả Tèo?! Đứng ngoài luôn đi!', 'Still trying to break the gate, Tèo?! Stay outside!'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('⚡ CỔNG VẪN GIẬT 220V!', '⚡ STILL ELECTRIFIED AT 220V!'),
          L('41 màn rồi mà vẫn chưa chừa thói sờ tay vào cổng khóa điện à Tèo 🤡', '41 levels in and you STILL touch the electric gate bare-handed, Tèo 🤡')
        );
      });
    };

    const guardLines = [
      L('Đối diện trường mới mở Vỉa Hè Bên Đường với tiệm Sửa Xe Chú Tư đó... 🗿', 'Across the street they just opened the Opposite Sidewalk with Uncle Tư\'s Repair Shop... 🗿'),
      L('Chú Tư có mấy bình xịt sơn đen kịt, xịt đâu cũng thành hố đen vũ trụ luôn...', 'Uncle Tư has cans of pitch-black spray paint—spray it anywhere and it looks like a black hole...'),
      L('Qua đường nhớ nhìn xe hai chiều nhé, xe buýt 08 chạy ẩu lắm 🚌', 'Look both ways before crossing, Bus 08 drives like a maniac 🚌')
    ];
    let guardIdx = 0;

    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    guard.onUse(
      'binh_xit_son',
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        guard.say(L('Đừng xịt sơn lên chốt bảo vệ, mới quét vôi tháng trước đó cháu 🗿', 'Don\'t spray paint on my guard booth, we just repainted it last month kiddo 🗿'));
        return false;
      },
      { consume: false }
    );

    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      principal.setMood('rage', L('Tay không mà đòi vô à?! Về nhà ngay!! 📏', 'Showing up empty-handed?! Go straight home!! 📏'));
      teo.setMood('cry', L('Thầy ơi cho em vô đi mà 😭', 'Please let me in, sir 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('📏 THẦY CANH CỔNG QUÁ GẮT!', '📏 STRICT GATEKEEPING!'),
          L('Thầy Hiệu Trưởng bảo chỉ chịu thua nếu Tèo đi xuyên tường được như phim hoạt hình — thử sang đường đối diện tìm đồ đi 🤡', 'The Principal said he\'ll only yield if you can walk through walls like a cartoon—cross the street to find something useful 🤡')
        );
      });
    });

    principal.onUse('binh_xit_son', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      principal.setMood('rage', L('Á Á ĐỊNH XỊT SƠN ĐEN VÔ MẶT THẦY À?! ĐÌNH CHỈ HỌC NGAY!! 🤬🎨', 'HEY!! TRYING TO SPRAY MY FACE BLACK?! INSTANT SUSPENSION!! 🤬🎨'));
      teo.setMood('panic', L('Á em trượt tay thầy ơi!! 😱', 'Ack my finger slipped, sir!! 😱'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('🎨 XỊT NHẦM MẶT HIỆU TRƯỞNG!', '🎨 WRONG TARGET: THE PRINCIPAL!'),
          L('Cầm bình xịt sơn xịt thẳng vào Thầy Hiệu Trưởng là tự hủy cấp độ vũ trụ rồi Tèo ơi 🤡', 'Spraying black paint straight at The Principal is cosmic-level self-sabotage, Tèo 🤡')
        );
      });
    });

    teo.onClick(
      () => {
        if (ctx.isFinished()) return;
        if (currentScene === 'front') {
          teo.say(
            inventory.has('binh_xit_son')
              ? L('Có 🎨 Bình Xịt Sơn rồi! Thử xịt lên Bức Tường Trái vẽ một cánh cửa xuyên tường xem 🤡', 'Got 🎨 Black Spray Paint! Try spraying a cartoon doorway onto the Left Wall 🤡')
              : L('Bấm "⬇️ Băng Qua Đường" ở góc dưới bên phải để sang Tiệm Sửa Xe đối diện tìm đồ!', 'Click "⬇️ Cross the Street" at the bottom-right to check the Repair Shop across the road!')
          );
        } else if (currentScene === 'opposite') {
          teo.say(
            inventory.has('binh_xit_son')
              ? L('Nhặt được bình xịt sơn rồi! Bấm "⬆️ Băng Qua Đường Về Trường" thôi 🏃', 'Got the spray paint! Click "⬆️ Cross Back to School" now 🏃')
              : L('Tìm xem quanh Tiệm Sửa Xe Chú Tư có bình xịt sơn nào không! 🎨', 'Look around Uncle Tư\'s Repair Shop for a spray paint can! 🎨')
          );
        }
      },
      { allowWithItem: true }
    );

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
      teo.setPos({ left: '9.5%', bottom: '13%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
      syncOverlayPositions();

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: false });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: false });

      ctx.scene.hotspot('#gate-doors').onUse(
        'binh_xit_son',
        () => {
          teo.say(L('Xịt sơn lên cổng sắt chỉ làm cổng đen thui thôi chứ điện 220V vẫn giật tung tóc!', 'Spraying the iron gate just turns it black—the 220V lock will still fry me!'));
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#rules-board').onClick(() => {
        teo.say(L('Nội quy: "Cấm học sinh vẽ bậy lên tường trường"... nhưng hôm nay ngoại lệ nha 🤡', 'Rulebook: "No graffiti on school walls"... today calls for an exception 🤡'));
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        teo.say(L('Thùng rác trống trơn, chẳng có đồ nghề nào đâu!', 'Trash can is empty—nothing useful in here!'));
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        teo.say(L('Chỉ có bụi cây thôi, không giấu bình sơn ở đây đâu!', 'Just bushes—no spray paint hidden here!'));
      });

      const leftWall = ctx.scene.hotspot('#left-wall');
      leftWall.onClick(() => {
        if (ctx.isFinished()) return;
        teo.say(
          inventory.has('binh_xit_son')
            ? L('Chọn 🎨 Bình Xịt Sơn trong túi rồi bấm vào Bức Tường Trái này thử coi! 🎨', 'Select 🎨 Black Spray Paint from your bag and click this Left Wall! 🎨')
            : L('Bức tường gạch vàng dày cộm... Thầy bảo chỉ có phim hoạt hình mới đi xuyên tường được 🧱', 'Thick yellow brick wall... The Principal said only cartoons can walk through walls 🧱')
        );
      });

      // ĐÁP ÁN QUA MÀN: Xịt sơn đen vẽ Đường Hầm Looney Tunes lên Bức Tường Trái và chui tọt vào!
      leftWall.onUse('binh_xit_son', () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        ctx.finish();
        crossBtn.style.display = 'none';

        ctx.run(async () => {
          const p = worldToStage(stageEl, 196, 408);
          sprayFxEl.style.left = `${Math.round(p.x + 28 * p.scale)}px`;
          sprayFxEl.style.top = `${Math.round(p.y + 34 * p.scale)}px`;
          sprayFxEl.style.display = 'block';

          sfx.combine();
          teo.setMood('troll', L('Xì xì xì... Vẽ xong cánh cửa bí mật chuẩn hoạt hình luôn!! 🎨🕳️', 'Psshhh... Secret cartoon tunnel painted to perfection!! 🎨🕳️'));
          await ctx.wait(420);

          wallTunnelEl.dataset.painted = '1';
          syncOverlayPositions();
          await ctx.wait(700);

          principal.setMood(
            'troll',
            L('Haha vẽ cái vòm đen lên tường gạch mà tưởng chui qua được như phim hoạt hình à Tèo?! 🤡', 'Haha, painting a black arch on a brick wall won\'t let you walk through it like a cartoon, Tèo?! 🤡')
          );
          await ctx.wait(1100);

          teo.say(L('Tạm biệt thầy, em chui vô lớp đây 🤡💨', 'Catch ya later sir, walking straight into class 🤡💨'));
          await teo.moveTo({ left: '16.5%', bottom: '18.5%', duration: 750 });
          teo.el.style.transition = 'transform 0.55s ease-in, opacity 0.55s ease-in';
          void teo.el.offsetWidth;
          teo.el.style.transform = 'scale(0.52)';
          teo.el.style.opacity = '0';
          await ctx.wait(600);

          sfx.zap();
          await ctx.shakeStage(260);
          principal.setMood(
            'dizzy',
            L('KHOAN ĐÃ... TƯỜNG GẠCH THẬT MÀ SAO NÓ CHUI LỌT VÔ LUÔN VẬY?! VẬT LÝ ĐÂU RỒI?! 😱🧱', 'WAIT A SECOND... THAT\'S A SOLID BRICK WALL! HOW DID HE JUST WALK INSIDE?! WHERE IS PHYSICS?! 😱🧱')
          );
          await ctx.wait(1250);

          ctx.win(
            L('🎨 QUA MÀN 41!', '🎨 LEVEL 41 CLEARED!'),
            L(
              'Băng qua đường chôm bình xịt sơn của Chú Tư về vẽ đường hầm hoạt hình lên tường — Tèo chui tọt vào lớp bỏ lại Thầy Hiệu Trưởng sang chấn tâm lý 🤡🧱',
              'Dodged traffic to grab Uncle Tư\'s spray paint and painted a Looney Tunes tunnel right onto the brick wall—Tèo walked straight into class while The Principal questioned reality 🤡🧱'
            )
          );
        });
      });
    };

    // ---------------------------------------------------------------------
    // CẢNH 2: VỈA HÈ BÊN ĐƯỜNG (opposite_street)
    // ---------------------------------------------------------------------
    const wireOppositeScene = () => {
      currentScene = 'opposite';
      ctx.setScene('opposite_street');
      ctx.scene.setState('busArriving', false);
      ctx.scene.setState('airPumpRunning', pumpRunning);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(false);
      principal.setVisible(false);
      repairman.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '44%', bottom: '12%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School');
      syncOverlayPositions();

      // Bẫy Xe Buýt 08 khi bấm vào trụ/bảng LED trạm xe buýt
      const triggerBusTrap = () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busTrapped) return;
        busTrapped = true;
        ctx.finish();
        crossBtn.style.display = 'none';
        sfx.clock();
        // Ẩn xe buýt nền để chỉ dùng layer tiền cảnh (nằm trước Tèo)
        const bgBus = ctx.backdropEl.querySelector('#passing-bus');
        if (bgBus) bgBus.style.display = 'none';
        ctx.scene.setState('busArriving', true);
        busFgEl.style.display = 'block';
        busFgGroup?.classList.remove('bus-out');
        void busFgEl.offsetWidth;
        busFgGroup?.classList.add('bus-in');
        teo.setMood('troll', L('Ồ xe buýt 08 tới trạm kìa! Lên xe đi cho đỡ mỏi chân 🚌🤡', 'Ooh Bus 08 is pulling up! Might as well hop on to save my legs 🚌🤡'));

        ctx.run(async () => {
          await ctx.wait(750);
          await teo.moveTo({ left: '24%', bottom: '13%', duration: 600 });
          await teo.fadeOut(220);
          busFgGroup?.classList.add('bus-out');
          await ctx.wait(700);
          ctx.lose(
            L('🚌 LÊN NHẦM TUYẾN 08: P. NGỦ NƯỚNG!', '🚌 BOARDED BUS 08 TO SLEEPY WARD!'),
            L('Tuyến 08 chỉ chở từ P. Trễ Học thẳng về P. Ngủ Nướng thôi — Tèo ngồi xe đi luôn khỏi về trường nữa 🤡', 'Bus 08 is a one-way express straight back to Sleepy Ward—Tèo skipped school entirely 🤡')
          );
        });
      };

      ctx.scene.hotspot('#bus-stop-pole').onClick(triggerBusTrap, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(triggerBusTrap, { allowWithItem: true });

      ctx.scene.hotspot('#tutor-poster').onClick(
        () => teo.say(L('Học thêm Thầy Bảy "Bao Đậu"... mà cổng trường còn chưa vô nổi đây này 😭', 'Tutoring with Mr. Bảy "Guaranteed Pass"... I can\'t even pass the school gate yet 😭')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#bus-route-board').onClick(
        () => teo.say(L('Tuyến 99: P. Lên Rank ↔ H. Gãy Cánh... nghe giống trận MOBA tối qua quá 🎮', 'Route 99: Rank-Up Ward ↔ Losing-Streak District... sounds just like my MOBA games last night 🎮')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#bus-bench').onClick(
        () => teo.say(L('Ghế dán giấy "SƠN CHƯA KHÔ!" — ngồi xuống là dính đầy quần, không lấy xịt tường được đâu 🖌️', 'Sign says "WET PAINT!"—sitting down ruins my pants, and I need spray paint anyway 🖌️')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#utility-pole').onClick(
        () => teo.say(L('Toàn tờ rơi khoan cắt bê tông với hút hầm cầu số XXXX-XXXX... vô dụng!', 'Just concrete-drilling flyers with XXXX-XXXX phone numbers... useless!')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#air-compressor').onClick(
        () => {
          pumpRunning = !pumpRunning;
          ctx.scene.setState('airPumpRunning', pumpRunning);
          sfx.blip();
          teo.say(
            pumpRunning
              ? L('Xì xì xì!! Máy bơm hơi rung bần bật — bơm bánh xe thì được chứ không thổi bay Thầy nổi đâu 💨', 'Psshh!! Air compressor is buzzing hard—great for tires, useless against The Principal 💨')
              : L('Tắt máy bơm hơi cho đỡ ồn rồi!', 'Turned off the air compressor!')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#oil-spill').onClick(
        () => teo.say(L('Vũng nhớt đen thui trước tiệm Chú Tư — bước lên là trượt chân té dập mông luôn 🛢️', 'Black oil puddle outside Uncle Tư\'s shop—step on it and I\'ll wipe out flat on my butt 🛢️')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#water-basin').onClick(
        () => teo.say(L('Thau nước thử lỗ thủng săm xe sủi bọt ùng ục!', 'Water basin for checking tire punctures—bubbling away!')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#tire-stack').onClick(
        () => teo.say(L('Chồng lốp xe cũ nặng trịch, không khiêng băng qua đường nổi đâu!', 'Stack of heavy old tires—no way I\'m lugging these across traffic!')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#repair-a-sign').onClick(
        () => teo.say(L('"Vá ép 5k, bơm hơi miễn phí nếu vui"... hôm nay Chú Tư đang vui kìa! 🤡', '"5k patch, free air if in a good mood"... Uncle Tư looks pretty chill today! 🤡')),
        { allowWithItem: true }
      );
    };

    ctx.on(sprayCanEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'opposite' || ctx.isFinished() || tookSpray) return;
      tookSpray = true;
      sprayCanEl.style.display = 'none';
      inventory.add({
        id: 'binh_xit_son',
        name: L('Bình Xịt Sơn Đen', 'Black Spray Paint'),
        icon: '🎨',
        desc: L('Bình xịt sơn đen kịt lấy ở Sửa Xe Chú Tư — xịt lên đâu cũng đen như hố sâu hoạt hình!', 'Pitch-black spray paint from Uncle Tư\'s Repair Shop—paints cartoon-grade black holes!')
      });
      teo.setMood(
        'troll',
        L('Chôm được 🎨 Bình Xịt Sơn của Chú Tư rồi! Băng qua đường về trường vẽ đường hầm thôi 🤡', 'Snagged 🎨 Uncle Tư\'s Black Spray Paint! Time to cross back and paint a tunnel 🤡')
      );
      repairman.setMood('troll');
    });

    // ---------------------------------------------------------------------
    // CẢNH 3: MINIGAME BĂNG QUA ĐƯỜNG (road_crossing)
    // ---------------------------------------------------------------------
    const startRoadCrossing = direction => {
      crossingCtrl.start({
        direction,
        carryingSpray: tookSpray,
        onBeforeStart: () => {
          currentScene = 'crossing';
          crossBtn.blur?.();
          crossBtn.style.display = 'none';
          sprayCanEl.style.display = 'none';
          wallTunnelEl.style.display = 'none';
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
            teo.setMood(
              'confused',
              L('Quên kiểm tra kỹ cổng trường, quay lại một xíu! 🏃', 'Wait, let me double-check the School Gate first! 🏃')
            );
          } else {
            wireOppositeScene();
            teo.setMood(
              'confused',
              L('Thôi quay lại Vỉa Hè Bên Đường xem còn sót gì không! 🏃', 'Heading back to the Opposite Sidewalk to check again! 🏃')
            );
          }
        },
        onSuccess: dir => {
          if (dir === 'to_opposite') {
            wireOppositeScene();
            if (inventory.has('binh_xit_son')) {
              teo.setMood(
                'troll',
                L(
                  'Quay lại Vỉa Hè Bên Đường rồi — có sẵn 🎨 Bình Xịt Sơn trong túi, quay về trường xài thôi 🤡',
                  'Back on the Opposite Sidewalk—already got 🎨 Black Spray Paint in the bag, let\'s head back to school! 🤡'
                )
              );
            } else {
              teo.setMood(
                'confused',
                L(
                  'Hú hồn! Sang tới Vỉa Hè Bên Đường an toàn rồi — kiếm đồ ở tiệm Sửa Xe Chú Tư thôi! 🔧',
                  'Phew! Made it across safely—let\'s see what\'s at Uncle Tư\'s Repair Shop! 🔧'
                )
              );
            }
          } else {
            wireFrontScene();
            if (inventory.has('binh_xit_son')) {
              teo.setMood(
                'troll',
                L(
                  'Về tới Cổng Trường an toàn cùng 🎨 Bình Xịt Sơn rồi! Vẽ hầm lên Bức Tường Trái thôi 🤡',
                  'Made it back to the School Gate with 🎨 Black Spray Paint! Time to spray the Left Wall 🤡'
                )
              );
            } else {
              teo.setMood(
                'confused',
                L(
                  'Về tới Cổng Trường rồi... ủa khoan quên nhặt 🎨 Bình Xịt Sơn bên tiệm Chú Tư mất tiêu!! 🤦',
                  'Made it back to the School Gate... wait, I forgot to pick up 🎨 Black Spray Paint at Uncle Tư\'s shop!! 🤦'
                )
              );
            }
          }
        }
      });
    };

    ctx.on(crossBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || crossingCtrl.isActive()) return;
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
