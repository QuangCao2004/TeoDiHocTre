export const level38 = {
  id: 'level_38',
  title: 'Màn 38: Gỡ Bom Camera IP68',
  hint: 'Cổng sau vẫn có Camera AI, nhưng lần này chống nước IP68 rồi! Kiếm kéo cắt dây — nhớ tìm Manual trước khi cắt kẻo phát sáng đó... ✂️⚡',
  hints: [
    'Đừng mất công xịt nước nữa — Camera Cổng Sau lần này chống nước IP68! Hãy lục Bụi Cây (#foreground-bushes) ở Cổng Trước để lấy cuốn Manual hướng dẫn, và lục Bãi Rác Cổng Sau tìm Kéo cắt dây.',
    'Cuốn Manual cảnh báo mấy nhãn dán trên hộp dây Camera toàn là nhãn lừa! Hãy dùng chuột KÉO tấm Bảng Nội Quy (NỘI QUY) ở Cổng Trước sang một bên để lộ tờ Sơ Đồ Dây Thật giấu phía sau, rồi qua Cổng Sau cắt đúng dây TÍM.',
    {
      text: '1) Cổng Trước: bấm Bụi Cây (#foreground-bushes) lấy Manual, rồi KÉO Bảng Nội Quy sang bên để đọc tờ Sơ Đồ Thật (Cắt Dây TÍM).\n2) Cổng Sau: lục Bãi Rác (#back-trash-area) lấy ✂️ Kéo Cắt Dây.\n3) Dùng Kéo lên Camera (#back-camera) và cắt đúng Dây TÍM, rồi đi thẳng qua Cổng Sau!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.wireModalOpen) {
          return [{ el: '#m38-wire-purple', label: '3️⃣ Cắt DÂY TÍM này!' }];
        }

        if (s.camDisabled) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: '4️⃣ Sang Cổng Sau vào trường!' }];
          }
          return [{ el: '#gate-doors', label: '4️⃣ Vào Cổng Sau thôi!' }];
        }

        if (!inv.has('cam_manual')) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Về Cổng Trước' }];
          }
          return [{ el: '#foreground-bushes', label: '1️⃣ Lục Bụi Cây lấy Manual' }];
        }

        if (!s.noteFound) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Về Cổng Trước' }];
          }
          if (!s.boardMoved) {
            return [{ el: s.slidingBoardEl, label: '1️⃣ Kéo Bảng Nội Quy ra!' }];
          }
          return [{ el: s.secretNoteEl, label: '1️⃣ Bấm đọc Sơ Đồ Thật!' }];
        }

        if (!inv.has('keo_cat')) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Cổng Sau' }];
          }
          return [{ el: '#back-trash-area', label: '2️⃣ Lục Bãi Rác lấy Kéo' }];
        }

        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: '3️⃣ Sang Cổng Sau' }];
        }
        if (inv.getSelected()?.id !== 'keo_cat') {
          return [{ selector: '.tk-inv-slot[data-item-id="keo_cat"]', label: '3️⃣ Chọn ✂️ Kéo Cắt Dây' }];
        }
        return [{ el: '#back-camera', label: '3️⃣ Dùng Kéo cắt dây Camera!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Camera cổng sau mới nâng cấp chuẩn chống nước IP68 rồi đó... hết trò bắn súng nước nha cháu 🗿💧'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Trời ơi Camera cổng sau chống nước rồi! Nghe bảo phải kiếm Kéo cắt đúng dây nguồn — cắt lộn là giật phát sáng luôn á ⚡😰'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Cổng trước thầy canh, cổng sau có Camera IP68 chống nước canh! Hết phép rồi nhé Tèo 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'back'
    let tookManual = false;
    let tookScissors = false;
    let tookGun = false;
    let tookTea = false;
    let boardMoved = false;
    let noteFound = false;
    let camDisabled = false;
    let wireModalOpen = false;
    let busy = false;

    ctx.onCleanup(() => {
      teo.el.classList.remove('teo-flash');
      manualModalEl.classList.remove('show');
      wireModalEl.classList.remove('show');
      camHudEl.classList.remove('show', 'offline');
      camConeEl.style.display = 'none';
      slidingBoardEl.style.display = 'none';
      secretNoteEl.style.display = 'none';
    });

    // Tờ Sơ Đồ Đấu Dây Thật giấu sau Bảng Nội Quy ở Cổng Trước
    const secretNoteEl = document.createElement('div');
    secretNoteEl.id = 'm38-secret-note';
    secretNoteEl.title = 'Tờ sơ đồ dây giấu sau Bảng Nội Quy';
    secretNoteEl.innerHTML = `
      <div class="m38-note-pin">📌</div>
      <div class="m38-note-title">SƠ ĐỒ THẬT</div>
      <div class="m38-note-line">Cắt dây <b>TÍM</b>!</div>
    `;
    ctx.overlay(secretNoteEl);

    // Tấm Bảng Nội Quy kéo dịch chuyển được đè lên trên tờ Sơ Đồ Thật
    const slidingBoardEl = document.createElement('div');
    slidingBoardEl.id = 'm38-sliding-board';
    slidingBoardEl.title = 'Kéo bảng này sang một bên thử xem!';
    slidingBoardEl.innerHTML = `
      <div class="m38-board-head">NỘI QUY</div>
      <div class="m38-board-lines">
        <span></span><span></span><span></span>
      </div>
      <div class="m38-board-drag-tip">✋ Kéo được</div>
    `;
    ctx.overlay(slidingBoardEl);

    const syncBoardPos = () => {
      if (currentScene !== 'front') {
        secretNoteEl.style.display = 'none';
        slidingBoardEl.style.display = 'none';
        return;
      }
      const origBoard = ctx.backdropEl.querySelector('#rules-board');
      if (!origBoard) return;
      const sRect = stageEl.getBoundingClientRect();
      const bRect = origBoard.getBoundingClientRect();
      const left = Math.round(bRect.left - sRect.left);
      const top = Math.round(bRect.top - sRect.top);
      const width = Math.round(bRect.width);
      const height = Math.round(bRect.height);

      secretNoteEl.style.left = `${left + Math.round(width * 0.14)}px`;
      secretNoteEl.style.top = `${top + Math.round(height * 0.12)}px`;
      secretNoteEl.style.width = `${Math.max(82, Math.round(width * 0.72))}px`;
      secretNoteEl.style.height = `${Math.max(64, Math.round(height * 0.76))}px`;
      secretNoteEl.style.display = 'flex';

      slidingBoardEl.style.left = `${left}px`;
      slidingBoardEl.style.top = `${top}px`;
      slidingBoardEl.style.width = `${width}px`;
      slidingBoardEl.style.height = `${height}px`;
      slidingBoardEl.style.display = 'flex';
    };

    // Cho phép kéo trượt Bảng Nội Quy ra để lộ Sơ Đồ Thật phía sau!
    let dragStart = null;
    let boardDx = 0;
    let boardDy = 0;
    ctx.on(slidingBoardEl, 'pointerdown', e => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      e.stopPropagation();
      slidingBoardEl.setPointerCapture?.(e.pointerId);
      dragStart = { x: e.clientX - boardDx, y: e.clientY - boardDy };
    });
    ctx.on(slidingBoardEl, 'pointermove', e => {
      if (!dragStart || ctx.isFinished() || busy) return;
      boardDx = Math.max(-180, Math.min(180, e.clientX - dragStart.x));
      boardDy = Math.max(-110, Math.min(110, e.clientY - dragStart.y));
      slidingBoardEl.style.transform = `translate(${boardDx}px, ${boardDy}px)`;
      if (!boardMoved && Math.hypot(boardDx, boardDy) > 52) {
        boardMoved = true;
        sfx.blip();
        teo.say('Ơ ĐẰNG SAU BẢNG NỘI QUY CÓ TỜ GIẤY BÍ MẬT GÌ DÁN TRÊN TƯỜNG KÌA!! 📄👀');
      }
    });
    ctx.on(slidingBoardEl, 'pointerup', () => {
      if (!dragStart) return;
      dragStart = null;
      if (!boardMoved) {
        teo.say('Bảng Nội Quy này lỏng ốc kéo dịch sang bên được nè... kéo mạnh ra xem có gì đằng sau không! ✋');
      }
    });

    // Bấm đọc tờ Sơ Đồ Thật -> Hiện hướng dẫn & lưu ghi chú vào Túi đồ
    ctx.on(secretNoteEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'front' || ctx.isFinished() || busy || !boardMoved) return;
      sfx.blip();
      noteFound = true;
      if (!inventory.has('so_do_day')) {
        inventory.add({
          id: 'so_do_day',
          name: 'Sơ Đồ Dây Thật',
          icon: '📝',
          desc: 'BÍ MẬT: Thợ điện tráo nhãn! Dây TÍM (dán nhãn "ĐÈN LED PHỤ - Cấm cắt") mới là dây nguồn Camera IP68!'
        });
      }
      teo.setMood(
        'troll',
        'A HA!! Tờ giấy ghi: "Dây TÍM (nhãn giả là ĐÈN LED PHỤ) mới là dây nguồn Camera! Mấy dây Đỏ/Vàng/Xanh toàn 220V!" 📝⚡'
      );
    });

    // Modal đọc Manual Hướng Dẫn tìm thấy trong Bụi Cây
    const manualModalEl = document.createElement('div');
    manualModalEl.id = 'm38-manual-modal';
    manualModalEl.innerHTML = `
      <div class="m38-paper-card">
        <div class="m38-paper-head">
          <span>📘 MANUAL CAMERA CHỐNG NƯỚC IP68</span>
          <button type="button" id="m38-manual-close" class="tk-btn">✖ Đóng</button>
        </div>
        <div class="m38-paper-body">
          <p><b>1. Khả năng chống nước:</b> Chuẩn IP68 — súng nước hay trà đá bắn vào chỉ trôi tuột thôi nhé 💧</p>
          <p><b>2. Cách ngắt nguồn:</b> Phải dùng <b>Kéo cắt dây</b> (giấu đâu đó ngoài Bãi Rác) mở hộp mạch cắt đúng 1 sợi dây nguồn.</p>
          <p class="m38-warn">⚠️ <b>CHÚ Ý CHỐNG TRỘM:</b> Các nhãn dán trên 4 dây trong hộp mạch đều là <b>NHÃN LỪA</b>! Cắt nhầm là điện 220V giật phát sáng như bóng đèn luôn ⚡</p>
          <p><b>3. Xem dây thật ở đâu?</b> Tờ <i>Sơ Đồ Đấu Dây Thật</i> đã được thợ điện giấu kỹ phía sau tấm <b>BẢNG NỘI QUY</b> ở Cổng Trước — hãy <b>kéo tấm bảng đó sang một bên</b> để lộ tờ giấy!</p>
        </div>
      </div>
    `;
    ctx.overlay(manualModalEl);
    ctx.on(manualModalEl.querySelector('#m38-manual-close'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      manualModalEl.classList.remove('show');
    });

    // HUD Camera + Tia quét đỏ ở Cổng Sau
    const camHudEl = document.createElement('div');
    camHudEl.id = 'm38-cam-hud';
    ctx.overlay(camHudEl);

    const camConeEl = document.createElement('div');
    camConeEl.id = 'm32-cam-cone';
    ctx.overlay(camConeEl);

    const syncCameraOverlay = () => {
      if (currentScene !== 'back') {
        camHudEl.classList.remove('show');
        camConeEl.style.display = 'none';
        return;
      }
      camHudEl.classList.add('show');
      camHudEl.classList.toggle('offline', camDisabled);
      camHudEl.textContent = camDisabled
        ? '⚫ CAM IP68: ĐÃ CẮT DÂY NGUỒN!'
        : '🛡️ CAM AI CHỐNG NƯỚC IP68: ĐANG QUAY';

      const camEl = ctx.backdropEl.querySelector('#back-camera');
      if (!camEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const camRect = camEl.getBoundingClientRect();
      const originX = camRect.left - stageRect.left + camRect.width * 0.25;
      const originY = camRect.top - stageRect.top + camRect.height * 0.65;

      if (!camDisabled) {
        camConeEl.style.display = 'block';
        camConeEl.style.left = `${originX - 24}px`;
        camConeEl.style.top = `${originY}px`;
      } else {
        camConeEl.style.display = 'none';
      }
    };

    // Minigame Cắt Dây Camera IP68
    const wireModalEl = document.createElement('div');
    wireModalEl.id = 'm38-wire-modal';
    wireModalEl.innerHTML = `
      <div class="m38-wire-card">
        <div class="m38-paper-head">
          <span>✂️ HỘP MẠCH CAMERA IP68 — CHỌN 1 DÂY ĐỂ CẮT</span>
          <button type="button" id="m38-wire-close" class="tk-btn">✖ Đóng</button>
        </div>
        <div class="m38-wire-sub">Cẩn thận: Cắt nhầm dây cao áp 220V là Tèo phát sáng như bóng đèn Màn 8 luôn đó! ⚡</div>
        <div class="m38-wire-list">
          <button type="button" id="m38-wire-red" class="m38-wire-btn wire-red" data-wire="red">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">🔴 Dây Đỏ — <i>"NGUỒN CHÍNH (Cắt để tắt)"</i></span>
            <span class="m38-wire-cut">✂️ Cắt</span>
          </button>
          <button type="button" id="m38-wire-yellow" class="m38-wire-btn wire-yellow" data-wire="yellow">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">🟡 Dây Vàng — <i>"CẢM BIẾN AI"</i></span>
            <span class="m38-wire-cut">✂️ Cắt</span>
          </button>
          <button type="button" id="m38-wire-green" class="m38-wire-btn wire-green" data-wire="green">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">🟢 Dây Xanh Lá — <i>"CHỐNG NƯỚC IP68"</i></span>
            <span class="m38-wire-cut">✂️ Cắt</span>
          </button>
          <button type="button" id="m38-wire-purple" class="m38-wire-btn wire-purple" data-wire="purple">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">🟣 Dây Tím — <i>"ĐÈN LED PHỤ (Cấm cắt - 220V!)"</i></span>
            <span class="m38-wire-cut">✂️ Cắt</span>
          </button>
        </div>
      </div>
    `;
    ctx.overlay(wireModalEl);

    const purpleWireBtn = wireModalEl.querySelector('#m38-wire-purple');
    const syncWireModal = () => {
      if (purpleWireBtn) {
        purpleWireBtn.style.display = noteFound ? 'flex' : 'none';
      }
    };

    const closeWireModal = () => {
      wireModalOpen = false;
      wireModalEl.classList.remove('show');
    };

    ctx.on(wireModalEl.querySelector('#m38-wire-close'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      closeWireModal();
    });

    wireModalEl.querySelectorAll('.m38-wire-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished() || busy || camDisabled) return;
        const wire = btn.dataset.wire;
        closeWireModal();

        if (wire !== 'purple') {
          // CẮT SAI DÂY -> TÈO LÓE SÁNG NHƯ MÀN 8: CHIẾT TỰ TIẾNG TRUNG!!
          ctx.finish();
          switchBtn.style.display = 'none';
          sfx.zap();
          ctx.shakeStage();
          teo.el.classList.add('teo-flash');
          teo.setMood('cry', 'Á Á CẮT NHẦM DÂY CAO ÁP 220V!! PHÁT SÁNG NHƯ BÓNG ĐÈN LUÔN ⚡💡😭');
          ctx.run(async () => {
            await ctx.wait(700);
            principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
            principal.setVisible(true);
            principal.setMood('troll', 'Sáng rực cả khu phố thế kia thì khỏi cần Camera thầy cũng thấy em nha Tèo 🤡💡');
            await ctx.wait(1100);
            ctx.lose(
              '⚡ LÓE SÁNG NHƯ BÓNG ĐÈN!',
              'Bị nhãn lừa đánh lạc hướng rồi! Phải đọc Manual trong bụi cây + kéo Bảng Nội Quy tìm Sơ Đồ Dây Thật trước khi cắt chứ 🤡'
            );
          });
          return;
        }

        // CẮT ĐÚNG DÂY TÍM -> CAMERA TẮT NGÚM!
        camDisabled = true;
        inventory.remove('keo_cat');
        sfx.combine();
        syncCameraOverlay();
        teo.setMood('troll', 'TÁCH!! Cắt đúng dây Tím rồi — Camera chống nước tắt phụt luôn!! Giờ đi thẳng qua Cổng Sau thôi ✂️🤡');
      });
    });

    // Nút chuyển cảnh Cổng Trước <-> Cổng Sau
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = '➡️ Sang Cổng Sau';
    ctx.overlay(switchBtn);

    ctx.on(window, 'resize', () => {
      syncBoardPos();
      syncCameraOverlay();
    });

    ctx.state.getHintState = () => ({
      currentScene,
      boardMoved,
      noteFound,
      camDisabled,
      wireModalOpen,
      slidingBoardEl,
      secretNoteEl
    });

    // Bác Bảo Vệ & Thầy Hiệu Trưởng
    const guardLines = [
      'Camera cổng sau nâng cấp chống nước IP68 rồi, xịt nước vô ích nha cháu 🗿💧',
      'Nghe bảo thợ lắp đặt bỏ quên cuốn Manual ở đâu đó trong bụi cây thì phải...',
      'Mấy cái nhãn trên hộp dây Camera lừa đảo lắm, không tìm tờ Sơ Đồ Thật thì cắt phát là sáng rực như bóng đèn đó ⚡'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.zap();
      teo.setMood('cry', 'Thầy ơi cho em qua cổng trước đi 😭');
      principal.setMood('rage', 'Cổng trước có thầy canh cứng rồi!! Đứng ngoài!! 📏');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose('📏 CỔNG TRƯỚC BÍT CỬA!', 'Thầy đứng canh ngay cổng trước — tìm đường phá Camera ở Cổng Sau đi 🤡');
      });
    });

    principal.onUse(['sung_nuoc', 'tra_da', 'sung_tra_da'], item => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.zap();
      teo.setMood('cry', `Á lỡ mang ${item.name} ra trước mặt Thầy rồi 😭`);
      principal.setMood(
        'troll',
        `Lại định dùng ${item.name} như Màn 32 hả Tèo?! Thầy đổi Camera chống nước IP68 rồi nhé 🤡💧`
      );
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(
          '🤡 CHIÊU CŨ BỊ BẮT BÀI!',
          `Đem ${item.name} ra trêu Thầy Hiệu Trưởng là ăn gậy ngay — chiêu Màn 32 hết xài được rồi 🤡`
        );
      });
    });

    // Bấm đồ trong túi để đọc lại Manual hoặc Sơ Đồ
    teo.onUse(
      'cam_manual',
      () => {
        if (ctx.isFinished()) return false;
        sfx.click();
        manualModalEl.classList.add('show');
        return false;
      },
      { consume: false }
    );

    teo.onUse(
      'so_do_day',
      () => {
        if (ctx.isFinished()) return false;
        sfx.blip();
        teo.say('Sơ Đồ Thật ghi: "Cắt dây TÍM (nhãn giả là ĐÈN LED PHỤ)!" 📝');
        return false;
      },
      { consume: false }
    );

    function wireFrontScene() {
      guard.setVisible(true);
      principal.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);
      ctx.scene.setState('icedTeaVisible', !tookTea);
      syncBoardPos();
      syncCameraOverlay();

      const triggerElectricGate = () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        ctx.shakeStage();
        teo.el.classList.add('teo-flash');
        teo.setMood('cry', 'Á á cổng điện 220V phát sáng luôn!! ⚡💡');
        principal.setMood('rage', 'Đã bảo cổng có điện rồi!!');
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose('⚡ CỔNG ĐIỆN 220V!', 'Cổng trước giật điện phát sáng luôn — sang Cổng Sau xử lý cái Camera đi 🤡');
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);

      // Lục Bụi Cây -> Nhặt Manual Camera IP68!
      ctx.scene.hotspot('#foreground-bushes').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return;
          if (!tookManual) {
            tookManual = true;
            inventory.add({
              id: 'cam_manual',
              name: 'Manual Cam IP68',
              icon: '📘',
              desc: 'Sách hướng dẫn Camera chống nước (dùng lên Tèo để đọc lại, hoặc xem ngay vừa mở)!'
            });
            teo.say('Ơ trong bụi cây rớt ra cuốn 📘 Manual Camera IP68 kìa! Đọc kỹ xem nó giấu Sơ Đồ Thật ở đâu 👀');
          }
          manualModalEl.classList.add('show');
        },
        { allowWithItem: true }
      );

      // Bẫy cũ Màn 32: Súng Phun Nước + Ly Trà Đá
      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return;
          if (tookGun) {
            teo.say('Thùng rác hết đồ rồi!');
            return;
          }
          tookGun = true;
          inventory.add({
            id: 'sung_nuoc',
            name: 'Súng Phun Nước',
            icon: '🔫',
            desc: 'Đồ nghề cũ từ Màn 32 — nhưng Camera mới chống nước IP68 rồi đó nha!'
          });
          teo.say('Lại nhặt được Súng Phun Nước... mà khoan, nghe bảo Camera mới chống nước IP68 rồi thì phải? 🔫💧');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#iced-tea').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy || tookTea) return;
          tookTea = true;
          ctx.scene.setState('icedTeaVisible', false);
          inventory.add({
            id: 'tra_da',
            name: 'Ly Trà Đá',
            icon: '🧊',
            desc: 'Trà đá vô tri của Bác Bảo Vệ — bắn vô Camera IP68 chắc không ăn thua đâu!'
          });
          guard.say('... Lấy nữa hả cháu, Camera chống nước rồi đó nha 🗿');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say('Thầy đứng ngay đây canh, không trèo tường được đâu!');
      });
    }

    function wireBackScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', true);
      syncBoardPos();
      syncCameraOverlay();

      const camSpot = ctx.scene.hotspot('#back-camera');

      const caughtByCamera = reasonTeo => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.clock();
        teo.setMood('panic', reasonTeo);
        ctx.run(async () => {
          await ctx.wait(500);
          principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
          principal.setVisible(true);
          principal.setMood('rage', 'CAMERA IP68 BÁO ĐỘNG RỒI!! TÈO ĐỨNG LẠI!! 🚨📏');
          await ctx.wait(900);
          ctx.lose(
            '📹 CAMERA CHỐNG NƯỚC QUÉT TRÚNG!',
            'Camera IP68 vẫn đang hoạt động — phải kiếm Kéo cắt đúng dây nguồn của nó trước đã 🤡'
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camDisabled) {
          caughtByCamera('Á BÍP BÍP!! Camera IP68 quét trúng mặt mình rồi!! 🚨😱');
          return;
        }
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.click();
        teo.setMood('troll', 'Cắt trúng dây nguồn Camera IP68 rồi — vào trường ngon ơ!! ✂️🤡');
        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: '72%', duration: 1100 });
          await teo.fadeOut(450);
          ctx.win(
            '✂️ THỢ GỠ BOM HỌC ĐƯỜNG!',
            'Đọc Manual trong bụi cây, kéo Bảng Nội Quy tìm Sơ Đồ Thật và cắt chuẩn xác Dây Tím — qua mặt Camera chống nước IP68 cực gắt 🤡✂️'
          );
        });
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camDisabled) {
          caughtByCamera('Á vừa bám tường là Camera soi trúng luôn!! 🚨😭');
          return;
        }
        teo.say('Camera tắt rồi, cổng mở ngay trước mặt kia kìa!');
      });

      camSpot.onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (camDisabled) {
          teo.say('Camera tắt ngúm rồi! Bấm vào Cổng Sau để lẻn vô thôi!');
        } else {
          teo.say('Camera IP68 chống nước có nắp hộp mạch dây bên hông — kiếm ✂️ Kéo để mở ra cắt dây nguồn mới được!');
        }
      });

      // Bẫy cũ Màn 32: Bắn nước vô Camera IP68 -> Chống nước trơ trơ & bị Thầy bắt bằng mood Troll!
      camSpot.onUse(
        ['sung_nuoc', 'tra_da', 'sung_tra_da'],
        item => {
          if (currentScene !== 'back' || ctx.isFinished() || busy || camDisabled) return false;
          ctx.finish();
          switchBtn.style.display = 'none';
          sfx.clock();
          teo.setMood('panic', `Ủa sao dùng ${item.name} vô Camera IP68 mà nước trôi tuột luôn vậy?! 😱💧`);
          ctx.run(async () => {
            await ctx.wait(650);
            principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
            principal.setVisible(true);
            principal.setMood(
              'troll',
              `Camera chống nước chuẩn IP68 rồi mà vẫn vác ${item.name} ra chơi lại chiêu Màn 32 hả Tèo?! Bị thầy bắt rồi nha 🤡💧`
            );
            await ctx.wait(1100);
            ctx.lose(
              '💧 CHỐNG NƯỚC IP68 — THẦY TROLL NGƯỢC!',
              'Chiêu Súng Phun Nước từ Màn 32 vô hiệu với Camera IP68 rồi — đứng xịt nước chỉ tổ gọi Thầy Hiệu Trưởng tới cười vào mặt thôi 🤡'
            );
          });
          return false;
        },
        { consume: false }
      );

      // Dùng Kéo lên Camera -> Mở Minigame Cắt Dây!
      camSpot.onUse(
        'keo_cat',
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy || camDisabled) return false;
          sfx.click();
          syncWireModal();
          wireModalOpen = true;
          wireModalEl.classList.add('show');
          return false;
        },
        { consume: false }
      );

      // Lục Bãi Rác Cổng Sau -> Nhặt ✂️ Kéo Cắt Dây!
      ctx.scene.hotspot('#back-trash-area').onClick(
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy) return;
          if (tookScissors) {
            teo.say('Trong bãi rác hết đồ xài được rồi!');
            return;
          }
          tookScissors = true;
          inventory.add({
            id: 'keo_cat',
            name: 'Kéo Cắt Dây',
            icon: '✂️',
            desc: 'Cây kéo sắc bén — dùng lên Camera Cổng Sau để mở hộp mạch cắt dây!'
          });
          teo.say('Lục bãi rác nhặt được cây ✂️ Kéo Cắt Dây! Nhớ tìm Manual & Sơ Đồ Thật trước khi cắt bừa nha ⚡');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#back-manhole').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        teo.say('Nắp cống hàn kín mít rồi!');
      });
    }

    // Ghép đồ bẫy Màn 32 (vẫn cho ghép nhưng không phá được Cam chống nước!)
    inventory.registerRecipe(
      'sung_nuoc',
      'tra_da',
      {
        id: 'sung_tra_da',
        name: 'Súng Nước Trà Đá',
        icon: '💦',
        desc: 'Vũ khí Màn 32... nhưng Camera Màn 38 chống nước IP68 mất rồi!'
      },
      () => {
        teo.say('Ghép thành Súng Nước Trà Đá rồi... nhưng Camera lần này chống nước IP68 đó nha 💧🤡');
      }
    );

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished() || busy) return;
      sfx.click();
      manualModalEl.classList.remove('show');
      closeWireModal();
      if (currentScene === 'front') {
        currentScene = 'back';
        ctx.setScene('school_back');
        switchBtn.className = 'is-left';
        switchBtn.textContent = '⬅️ Về Cổng Trước';
        wireBackScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = '';
        switchBtn.textContent = '➡️ Sang Cổng Sau';
        wireFrontScene();
      }
    });

    hud.setBadge('⏰ 07:40 (TRỄ!)', { variant: 'danger', date: 'Thứ 2, 30/03/20XX' });
    wireFrontScene();
  }
};
