export const level38 = {
  id: 'level_38',
  category: 'meta',
  title: { vi: 'Màn 38: Gỡ Bom Camera IP68', en: 'Level 38: IP68 Camera Bomb Defusal' },
  hint: {
    vi: 'Cổng sau vẫn có Camera AI, nhưng lần này chống nước IP68 rồi! Kiếm kéo cắt dây — nhớ tìm Manual trước khi cắt kẻo phát sáng đó... ✂️⚡',
    en: 'The Back Gate still has an AI Camera, except now it is IP68 waterproof! Find wire cutters—and check the Manual before snipping or you will light up like a bulb... ✂️⚡'
  },
  hints: [
    {
      vi: 'Đừng mất công xịt nước nữa — Camera Cổng Sau lần này chống nước IP68! Hãy lục Bụi Cây (#foreground-bushes) ở Cổng Trước để lấy cuốn Manual hướng dẫn, và lục Bãi Rác Cổng Sau tìm Kéo cắt dây.',
      en: "Don't bother spraying water—the Back Gate Camera is IP68 waterproof this time! Search the Bushes (#foreground-bushes) at the Front Gate for the Manual, and check the Back Gate Trash Area for Wire Cutters."
    },
    {
      vi: 'Cuốn Manual cảnh báo mấy nhãn dán trên hộp dây Camera toàn là nhãn lừa! Hãy dùng chuột KÉO tấm Bảng Nội Quy (NỘI QUY) ở Cổng Trước sang một bên để lộ tờ Sơ Đồ Dây Thật giấu phía sau, rồi qua Cổng Sau cắt đúng dây TÍM.',
      en: 'The Manual warns that all wire labels inside the Camera box are fakes! DRAG the Ruleboard (RULES) at the Front Gate aside with your mouse to uncover the True Wiring Diagram hidden behind it, then cut the PURPLE wire at the Back Gate.'
    },
    {
      text: {
        vi: '1) Cổng Trước: bấm Bụi Cây (#foreground-bushes) lấy Manual, rồi KÉO Bảng Nội Quy sang bên để đọc tờ Sơ Đồ Thật (Cắt Dây TÍM).\n2) Cổng Sau: lục Bãi Rác (#back-trash-area) lấy ✂️ Kéo Cắt Dây.\n3) Dùng Kéo lên Camera (#back-camera) và cắt đúng Dây TÍM, rồi đi thẳng qua Cổng Sau!',
        en: '1) Front Gate: click the Bushes (#foreground-bushes) for the Manual, then DRAG the Ruleboard aside to read the True Wiring Diagram (Cut PURPLE).\n2) Back Gate: search Trash Area (#back-trash-area) for ✂️ Wire Cutters.\n3) Use Wire Cutters on the Camera (#back-camera), cut the PURPLE wire, and walk through the Back Gate!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.wireModalOpen) {
          return [{ el: '#m38-wire-purple', label: ctx.L('3️⃣ Cắt DÂY TÍM này!', '3️⃣ Cut THIS PURPLE wire!') }];
        }

        if (s.camDisabled) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Sang Cổng Sau vào trường!', '4️⃣ Go to Back Gate & enter!') }];
          }
          return [{ el: '#gate-doors', label: ctx.L('4️⃣ Vào Cổng Sau thôi!', '4️⃣ Enter Back Gate!') }];
        }

        if (!inv.has('cam_manual')) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trước', '1️⃣ Back to Front Gate') }];
          }
          return [{ el: '#foreground-bushes', label: ctx.L('1️⃣ Lục Bụi Cây lấy Manual', '1️⃣ Search Bushes for Manual') }];
        }

        if (!s.noteFound) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trước', '1️⃣ Back to Front Gate') }];
          }
          if (!s.boardMoved) {
            return [{ el: s.slidingBoardEl, label: ctx.L('1️⃣ Kéo Bảng Nội Quy ra!', '1️⃣ Drag the Ruleboard aside!') }];
          }
          return [{ el: s.secretNoteEl, label: ctx.L('1️⃣ Bấm đọc Sơ Đồ Thật!', '1️⃣ Click to read True Wiring!') }];
        }

        if (!inv.has('keo_cat')) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Cổng Sau', '2️⃣ Go to Back Gate') }];
          }
          return [{ el: '#back-trash-area', label: ctx.L('2️⃣ Lục Bãi Rác lấy Kéo', '2️⃣ Search Trash for Cutters') }];
        }

        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Sang Cổng Sau', '3️⃣ Go to Back Gate') }];
        }
        if (inv.getSelected()?.id !== 'keo_cat') {
          return [{ selector: '.tk-inv-slot[data-item-id="keo_cat"]', label: ctx.L('3️⃣ Chọn ✂️ Kéo Cắt Dây', '3️⃣ Select ✂️ Wire Cutters') }];
        }
        return [{ el: '#back-camera', label: ctx.L('3️⃣ Dùng Kéo cắt dây Camera!', '3️⃣ Cut Camera wires!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Camera cổng sau mới nâng cấp chuẩn chống nước IP68 rồi đó... hết trò bắn súng nước nha cháu 🗿💧',
        en: 'Back Gate Camera got upgraded to IP68 waterproof... no more water gun tricks, kiddo 🗿💧'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Trời ơi Camera cổng sau chống nước rồi! Nghe bảo phải kiếm Kéo cắt đúng dây nguồn — cắt lộn là giật phát sáng luôn á ⚡😰',
        en: 'Oh man, the Back Gate Camera is waterproof now! Gotta find cutters and snip the right power wire—cut wrong and I glow like a lightbulb ⚡😰'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Cổng trước thầy canh, cổng sau có Camera IP68 chống nước canh! Hết phép rồi nhé Tèo 📏',
        en: "I'm guarding the front, and an IP68 waterproof Camera guards the back! Out of tricks now, Tèo 📏"
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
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
    secretNoteEl.title = L('Tờ sơ đồ dây giấu sau Bảng Nội Quy', 'Wiring diagram hidden behind the Ruleboard');
    secretNoteEl.innerHTML = `
      <div class="m38-note-pin">📌</div>
      <div class="m38-note-title">${L('SƠ ĐỒ THẬT', 'TRUE WIRING')}</div>
      <div class="m38-note-line">${L('Cắt dây <b>TÍM</b>!', 'Cut <b>PURPLE</b> wire!')}</div>
    `;
    ctx.overlay(secretNoteEl);

    // Tấm Bảng Nội Quy kéo dịch chuyển được đè lên trên tờ Sơ Đồ Thật
    const slidingBoardEl = document.createElement('div');
    slidingBoardEl.id = 'm38-sliding-board';
    slidingBoardEl.title = L('Kéo bảng này sang một bên thử xem!', 'Try dragging this board aside!');
    slidingBoardEl.innerHTML = `
      <div class="m38-board-head">${L('NỘI QUY', 'RULES')}</div>
      <div class="m38-board-lines">
        <span></span><span></span><span></span>
      </div>
      <div class="m38-board-drag-tip">${L('✋ Kéo được', '✋ Draggable')}</div>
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
        teo.say(
          L(
            'Ơ ĐẰNG SAU BẢNG NỘI QUY CÓ TỜ GIẤY BÍ MẬT GÌ DÁN TRÊN TƯỜNG KÌA!! 📄👀',
            "HEY, THERE'S A SECRET NOTE TAPED TO THE WALL BEHIND THE RULEBOARD!! 📄👀"
          )
        );
      }
    });
    ctx.on(slidingBoardEl, 'pointerup', () => {
      if (!dragStart) return;
      dragStart = null;
      if (!boardMoved) {
        teo.say(
          L(
            'Bảng Nội Quy này lỏng ốc kéo dịch sang bên được nè... kéo mạnh ra xem có gì đằng sau không! ✋',
            'The screws on this Ruleboard are loose—drag it harder to see what is behind it! ✋'
          )
        );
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
          name: L('Sơ Đồ Dây Thật', 'True Wiring Diagram'),
          icon: '📝',
          desc: L(
            'BÍ MẬT: Thợ điện tráo nhãn! Dây TÍM (dán nhãn "ĐÈN LED PHỤ - Cấm cắt") mới là dây nguồn Camera IP68!',
            'SECRET: The electrician swapped the labels! The PURPLE wire (labeled "AUX LED - Do Not Cut") is the real IP68 Camera power line!'
          )
        });
      }
      teo.setMood(
        'troll',
        L(
          'A HA!! Tờ giấy ghi: "Dây TÍM (nhãn giả là ĐÈN LED PHỤ) mới là dây nguồn Camera! Mấy dây Đỏ/Vàng/Xanh toàn 220V!" 📝⚡',
          'AHA!! It says: "The PURPLE wire (fake label: AUX LED) is the real Camera power line! Red/Yellow/Green are all 220V!" 📝⚡'
        )
      );
    });

    // Modal đọc Manual Hướng Dẫn tìm thấy trong Bụi Cây
    const manualModalEl = document.createElement('div');
    manualModalEl.id = 'm38-manual-modal';
    manualModalEl.innerHTML = `
      <div class="m38-paper-card">
        <div class="m38-paper-head">
          <span>${L('📘 MANUAL CAMERA CHỐNG NƯỚC IP68', '📘 IP68 WATERPROOF CAMERA MANUAL')}</span>
          <button type="button" id="m38-manual-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m38-paper-body">
          <p>${L('<b>1. Khả năng chống nước:</b> Chuẩn IP68 — súng nước hay trà đá bắn vào chỉ trôi tuột thôi nhé 💧', '<b>1. Waterproofing:</b> IP68 rated — water guns or iced tea will slide right off harmlessly 💧')}</p>
          <p>${L('<b>2. Cách ngắt nguồn:</b> Phải dùng <b>Kéo cắt dây</b> (giấu đâu đó ngoài Bãi Rác) mở hộp mạch cắt đúng 1 sợi dây nguồn.', '<b>2. Power Shutoff:</b> Use <b>Wire Cutters</b> (tossed somewhere in the Trash Area) to open the junction box and cut the 1 true power wire.')}</p>
          <p class="m38-warn">${L('⚠️ <b>CHÚ Ý CHỐNG TRỘM:</b> Các nhãn dán trên 4 dây trong hộp mạch đều là <b>NHÃN LỪA</b>! Cắt nhầm là điện 220V giật phát sáng như bóng đèn luôn ⚡', '⚠️ <b>ANTI-TAMPER NOTICE:</b> All 4 wire labels inside the box are <b>DECOYS</b>! Cut the wrong wire and 220V will light you up like a bulb ⚡')}</p>
          <p>${L('<b>3. Xem dây thật ở đâu?</b> Tờ <i>Sơ Đồ Đấu Dây Thật</i> đã được thợ điện giấu kỹ phía sau tấm <b>BẢNG NỘI QUY</b> ở Cổng Trước — hãy <b>kéo tấm bảng đó sang một bên</b> để lộ tờ giấy!', '<b>3. Where is the real schematic?</b> The <i>True Wiring Diagram</i> was hidden by the electrician behind the <b>RULEBOARD</b> at the Front Gate — <b>drag that board aside</b> to reveal it!')}</p>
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
        ? L('⚫ CAM IP68: ĐÃ CẮT DÂY NGUỒN!', '⚫ IP68 CAM: POWER WIRE CUT!')
        : L('🛡️ CAM AI CHỐNG NƯỚC IP68: ĐANG QUAY', '🛡️ IP68 WATERPROOF AI CAM: RECORDING');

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
          <span>${L('✂️ HỘP MẠCH CAMERA IP68 — CHỌN 1 DÂY ĐỂ CẮT', '✂️ IP68 CAMERA JUNCTION BOX — PICK 1 WIRE TO CUT')}</span>
          <button type="button" id="m38-wire-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m38-wire-sub">${L('Cẩn thận: Cắt nhầm dây cao áp 220V là Tèo phát sáng như bóng đèn Màn 8 luôn đó! ⚡', 'Careful: Snip the wrong 220V high-voltage wire and Tèo glows like a Level 8 lightbulb! ⚡')}</div>
        <div class="m38-wire-list">
          <button type="button" id="m38-wire-red" class="m38-wire-btn wire-red" data-wire="red">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">${L('🔴 Dây Đỏ — <i>"NGUỒN CHÍNH (Cắt để tắt)"</i>', '🔴 Red Wire — <i>"MAIN POWER (Cut to disable)"</i>')}</span>
            <span class="m38-wire-cut">${L('✂️ Cắt', '✂️ Cut')}</span>
          </button>
          <button type="button" id="m38-wire-yellow" class="m38-wire-btn wire-yellow" data-wire="yellow">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">${L('🟡 Dây Vàng — <i>"CẢM BIẾN AI"</i>', '🟡 Yellow Wire — <i>"AI SENSOR"</i>')}</span>
            <span class="m38-wire-cut">${L('✂️ Cắt', '✂️ Cut')}</span>
          </button>
          <button type="button" id="m38-wire-green" class="m38-wire-btn wire-green" data-wire="green">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">${L('🟢 Dây Xanh Lá — <i>"CHỐNG NƯỚC IP68"</i>', '🟢 Green Wire — <i>"IP68 WATERPROOF SEAL"</i>')}</span>
            <span class="m38-wire-cut">${L('✂️ Cắt', '✂️ Cut')}</span>
          </button>
          <button type="button" id="m38-wire-purple" class="m38-wire-btn wire-purple" data-wire="purple">
            <span class="m38-wire-bar"></span>
            <span class="m38-wire-label">${L('🟣 Dây Tím — <i>"ĐÈN LED PHỤ (Cấm cắt - 220V!)"</i>', '🟣 Purple Wire — <i>"AUX LED (Do Not Cut - 220V!)"</i>')}</span>
            <span class="m38-wire-cut">${L('✂️ Cắt', '✂️ Cut')}</span>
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
          teo.setMood(
            'cry',
            L('Á Á CẮT NHẦM DÂY CAO ÁP 220V!! PHÁT SÁNG NHƯ BÓNG ĐÈN LUÔN ⚡💡😭', 'AAAH CUT THE WRONG 220V WIRE!! GLOWING LIKE A LIGHTBULB ⚡💡😭')
          );
          ctx.run(async () => {
            await ctx.wait(700);
            principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
            principal.setVisible(true);
            principal.setMood(
              'troll',
              L(
                'Sáng rực cả khu phố thế kia thì khỏi cần Camera thầy cũng thấy em nha Tèo 🤡💡',
                "Lit up the whole block like a beacon—I don't even need a Camera to spot you, Tèo 🤡💡"
              )
            );
            await ctx.wait(1100);
            ctx.lose(
              L('⚡ LÓE SÁNG NHƯ BÓNG ĐÈN!', '⚡ GLOWING LIKE A LIGHTBULB!'),
              L(
                'Bị nhãn lừa đánh lạc hướng rồi! Phải đọc Manual trong bụi cây + kéo Bảng Nội Quy tìm Sơ Đồ Dây Thật trước khi cắt chứ 🤡',
                'Fooled by the decoy labels! Read the Manual in the bushes + drag the Ruleboard for the True Wiring Diagram first 🤡'
              )
            );
          });
          return;
        }

        // CẮT ĐÚNG DÂY TÍM -> CAMERA TẮT NGÚM!
        camDisabled = true;
        inventory.remove('keo_cat');
        sfx.combine();
        syncCameraOverlay();
        teo.setMood(
          'troll',
          L(
            'TÁCH!! Cắt đúng dây Tím rồi — Camera chống nước tắt phụt luôn!! Giờ đi thẳng qua Cổng Sau thôi ✂️🤡',
            'SNIP!! Cut the right Purple wire — the waterproof Camera just died!! Now stroll right through the Back Gate ✂️🤡'
          )
        );
      });
    });

    // Nút chuyển cảnh Cổng Trước <-> Cổng Sau
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate');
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
      L(
        'Camera cổng sau nâng cấp chống nước IP68 rồi, xịt nước vô ích nha cháu 🗿💧',
        'Back Gate Camera got upgraded to IP68 waterproof—water sprays are useless now, kiddo 🗿💧'
      ),
      L(
        'Nghe bảo thợ lắp đặt bỏ quên cuốn Manual ở đâu đó trong bụi cây thì phải...',
        'Heard the installer dropped the Manual somewhere in the bushes...'
      ),
      L(
        'Mấy cái nhãn trên hộp dây Camera lừa đảo lắm, không tìm tờ Sơ Đồ Thật thì cắt phát là sáng rực như bóng đèn đó ⚡',
        'Those labels inside the Camera box are total traps—without the True Wiring Diagram, one snip lights you up like a bulb ⚡'
      )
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
      teo.setMood('cry', L('Thầy ơi cho em qua cổng trước đi 😭', 'Sir, please let me through the front gate 😭'));
      principal.setMood('rage', L('Cổng trước có thầy canh cứng rồi!! Đứng ngoài!! 📏', "I'm locking down the front gate!! Stay outside!! 📏"));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('📏 CỔNG TRƯỚC BÍT CỬA!', '📏 FRONT GATE LOCKDOWN!'),
          L(
            'Thầy đứng canh ngay cổng trước — tìm đường phá Camera ở Cổng Sau đi 🤡',
            'The Principal is camping the front gate—go disable the Back Gate Camera instead 🤡'
          )
        );
      });
    });

    principal.onUse(['sung_nuoc', 'tra_da', 'sung_tra_da'], item => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.zap();
      teo.setMood('cry', L(`Á lỡ mang ${item.name} ra trước mặt Thầy rồi 😭`, `Oops, I brought ${item.name} right in front of the Principal 😭`));
      principal.setMood(
        'troll',
        L(
          `Lại định dùng ${item.name} như Màn 32 hả Tèo?! Thầy đổi Camera chống nước IP68 rồi nhé 🤡💧`,
          `Trying ${item.name} again like Level 32, Tèo?! I upgraded to an IP68 waterproof Camera 🤡💧`
        )
      );
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(
          L('🤡 CHIÊU CŨ BỊ BẮT BÀI!', '🤡 OLD TRICK COUNTERED!'),
          L(
            `Đem ${item.name} ra trêu Thầy Hiệu Trưởng là ăn gậy ngay — chiêu Màn 32 hết xài được rồi 🤡`,
            `Waving ${item.name} at the Principal gets you busted immediately—Level 32 tactics are obsolete 🤡`
          )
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
        teo.say(
          L(
            'Sơ Đồ Thật ghi: "Cắt dây TÍM (nhãn giả là ĐÈN LED PHỤ)!" 📝',
            'True Wiring Diagram says: "Cut the PURPLE wire (fake label: AUX LED)!" 📝'
          )
        );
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
        teo.setMood('cry', L('Á á cổng điện 220V phát sáng luôn!! ⚡💡', 'Ow ow, the 220V gate lit me up!! ⚡💡'));
        principal.setMood('rage', L('Đã bảo cổng có điện rồi!!', 'I told you the gate is electrified!!'));
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'),
            L(
              'Cổng trước giật điện phát sáng luôn — sang Cổng Sau xử lý cái Camera đi 🤡',
              'The front gate shocked you bright as a lamp—go deal with the Back Gate Camera 🤡'
            )
          );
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
              name: L('Manual Cam IP68', 'IP68 Cam Manual'),
              icon: '📘',
              desc: L(
                'Sách hướng dẫn Camera chống nước (dùng lên Tèo để đọc lại, hoặc xem ngay vừa mở)!',
                'Waterproof Camera handbook (use on Tèo to re-read anytime)!'
              )
            });
            teo.say(
              L(
                'Ơ trong bụi cây rớt ra cuốn 📘 Manual Camera IP68 kìa! Đọc kỹ xem nó giấu Sơ Đồ Thật ở đâu 👀',
                'Ooh, an 📘 IP68 Camera Manual dropped out of the bushes! Read carefully to find the True Wiring Diagram 👀'
              )
            );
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
            teo.say(L('Thùng rác hết đồ rồi!', 'Trash can is empty now!'));
            return;
          }
          tookGun = true;
          inventory.add({
            id: 'sung_nuoc',
            name: L('Súng Phun Nước', 'Water Gun'),
            icon: '🔫',
            desc: L(
              'Đồ nghề cũ từ Màn 32 — nhưng Camera mới chống nước IP68 rồi đó nha!',
              'Old gear from Level 32 — except the new Camera is IP68 waterproof!'
            )
          });
          teo.say(
            L(
              'Lại nhặt được Súng Phun Nước... mà khoan, nghe bảo Camera mới chống nước IP68 rồi thì phải? 🔫💧',
              "Found a Water Gun again... wait, didn't they say the new Camera is IP68 waterproof? 🔫💧"
            )
          );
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
            name: L('Ly Trà Đá', 'Iced Tea'),
            icon: '🧊',
            desc: L(
              'Trà đá vô tri của Bác Bảo Vệ — bắn vô Camera IP68 chắc không ăn thua đâu!',
              "The Guard's clueless iced tea — splashing an IP68 Camera probably won't do squat!"
            )
          });
          guard.say(
            L(
              '... Lấy nữa hả cháu, Camera chống nước rồi đó nha 🗿',
              '...Taking it again kiddo? The Camera is waterproof now, just saying 🗿'
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(L('Thầy đứng ngay đây canh, không trèo tường được đâu!', "He's standing right here—no climbing the wall!"));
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
          principal.setMood('rage', L('CAMERA IP68 BÁO ĐỘNG RỒI!! TÈO ĐỨNG LẠI!! 🚨📏', 'IP68 CAMERA SOUNDED THE ALARM!! TÈO, FREEZE!! 🚨📏'));
          await ctx.wait(900);
          ctx.lose(
            L('📹 CAMERA CHỐNG NƯỚC QUÉT TRÚNG!', '📹 CAUGHT BY THE WATERPROOF CAM!'),
            L(
              'Camera IP68 vẫn đang hoạt động — phải kiếm Kéo cắt đúng dây nguồn của nó trước đã 🤡',
              'The IP68 Camera is still online—find Wire Cutters and cut its true power wire first 🤡'
            )
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camDisabled) {
          caughtByCamera(
            L('Á BÍP BÍP!! Camera IP68 quét trúng mặt mình rồi!! 🚨😱', 'ACK, BEEP BEEP!! The IP68 Camera scanned my face!! 🚨😱')
          );
          return;
        }
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.click();
        teo.setMood('troll', L('Cắt trúng dây nguồn Camera IP68 rồi — vào trường ngon ơ!! ✂️🤡', 'Snipped the IP68 Camera power wire—smooth sailing inside!! ✂️🤡'));
        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: '72%', duration: 1100 });
          await teo.fadeOut(450);
          ctx.win(
            L('✂️ THỢ GỠ BOM HỌC ĐƯỜNG!', '✂️ CAMPUS BOMB SQUAD!'),
            L(
              'Đọc Manual trong bụi cây, kéo Bảng Nội Quy tìm Sơ Đồ Thật và cắt chuẩn xác Dây Tím — qua mặt Camera chống nước IP68 cực gắt 🤡✂️',
              'Found the Manual in the bushes, dragged the Ruleboard for the True Wiring Diagram, and snipped the Purple wire—outsmarting the IP68 Camera in style 🤡✂️'
            )
          );
        });
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camDisabled) {
          caughtByCamera(L('Á vừa bám tường là Camera soi trúng luôn!! 🚨😭', 'Ack, touched the wall and the Camera locked onto me!! 🚨😭'));
          return;
        }
        teo.say(L('Camera tắt rồi, cổng mở ngay trước mặt kia kìa!', 'Camera is dead and the gate is wide open right there!'));
      });

      camSpot.onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (camDisabled) {
          teo.say(L('Camera tắt ngúm rồi! Bấm vào Cổng Sau để lẻn vô thôi!', 'Camera is dead! Click the Back Gate to sneak in!'));
        } else {
          teo.say(
            L(
              'Camera IP68 chống nước có nắp hộp mạch dây bên hông — kiếm ✂️ Kéo để mở ra cắt dây nguồn mới được!',
              'This IP68 waterproof Camera has a side junction box—I need ✂️ Wire Cutters to open it and cut the power!'
            )
          );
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
          teo.setMood(
            'panic',
            L(`Ủa sao dùng ${item.name} vô Camera IP68 mà nước trôi tuột luôn vậy?! 😱💧`, `Whoa, why did ${item.name} just roll right off the IP68 Camera?! 😱💧`)
          );
          ctx.run(async () => {
            await ctx.wait(650);
            principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
            principal.setVisible(true);
            principal.setMood(
              'troll',
              L(
                `Camera chống nước chuẩn IP68 rồi mà vẫn vác ${item.name} ra chơi lại chiêu Màn 32 hả Tèo?! Bị thầy bắt rồi nha 🤡💧`,
                `It's IP68 waterproof and you still brought ${item.name} expecting Level 32 to work again, Tèo?! Gotcha 🤡💧`
              )
            );
            await ctx.wait(1100);
            ctx.lose(
              L('💧 CHỐNG NƯỚC IP68 — THẦY TROLL NGƯỢC!', '💧 IP68 WATERPROOF — REVERSE TROLLED!'),
              L(
                'Chiêu Súng Phun Nước từ Màn 32 vô hiệu với Camera IP68 rồi — đứng xịt nước chỉ tổ gọi Thầy Hiệu Trưởng tới cười vào mặt thôi 🤡',
                'The Level 32 Water Gun trick is useless on an IP68 Camera—spraying it just summons the Principal to laugh at you 🤡'
              )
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
            teo.say(L('Trong bãi rác hết đồ xài được rồi!', 'Nothing else useful in the trash!'));
            return;
          }
          tookScissors = true;
          inventory.add({
            id: 'keo_cat',
            name: L('Kéo Cắt Dây', 'Wire Cutters'),
            icon: '✂️',
            desc: L(
              'Cây kéo sắc bén — dùng lên Camera Cổng Sau để mở hộp mạch cắt dây!',
              'Sharp cutters — use on the Back Gate Camera to open the junction box!'
            )
          });
          teo.say(
            L(
              'Lục bãi rác nhặt được cây ✂️ Kéo Cắt Dây! Nhớ tìm Manual & Sơ Đồ Thật trước khi cắt bừa nha ⚡',
              'Found ✂️ Wire Cutters in the trash! Make sure to check the Manual & True Wiring Diagram before snipping blindly ⚡'
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#back-manhole').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        teo.say(L('Nắp cống hàn kín mít rồi!', 'The manhole cover is welded shut!'));
      });
    }

    // Ghép đồ bẫy Màn 32 (vẫn cho ghép nhưng không phá được Cam chống nước!)
    inventory.registerRecipe(
      'sung_nuoc',
      'tra_da',
      {
        id: 'sung_tra_da',
        name: L('Súng Nước Trà Đá', 'Iced Tea Water Gun'),
        icon: '💦',
        desc: L(
          'Vũ khí Màn 32... nhưng Camera Màn 38 chống nước IP68 mất rồi!',
          'Level 32 weapon... except the Level 38 Camera is IP68 waterproof!'
        )
      },
      () => {
        teo.say(
          L(
            'Ghép thành Súng Nước Trà Đá rồi... nhưng Camera lần này chống nước IP68 đó nha 💧🤡',
            'Crafted the Iced Tea Water Gun... though this Camera is IP68 waterproof 💧🤡'
          )
        );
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
        switchBtn.textContent = L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate');
        wireBackScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = '';
        switchBtn.textContent = L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate');
        wireFrontScene();
      }
    });

    hud.setBadge(L('⏰ 07:40 (TRỄ!)', '⏰ 07:40 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 30/03/20XX', 'Mon, 30/03/20XX')
    });
    wireFrontScene();
  }
};
