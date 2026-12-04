export const level38 = {
  id: 'level_38',
  category: 'craft',
  title: { vi: 'Màn 38: Camera Chống Nước IP68', en: 'Level 38: Waterproof AI Cam' },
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
        vi: '1) Cổng Trước: bấm Bụi Cây (#foreground-bushes) lấy Manual, rồi KÉO Bảng Nội Quy sang bên để đọc tờ Sơ Đồ Thật (Cắt Dây TÍM).\n2) Cổng Sau: lục Bãi Rác (#back-trash-area) lấy ✂️ Kéo Cắt Dây.\n3) Dùng Kéo lên Camera (#back-camera), lột Tem Bảo Hành trong hộp mạch rồi cắt đúng Dây TÍM, sau đó đi thẳng qua Cổng Sau!',
        en: '1) Front Gate: click the Bushes (#foreground-bushes) for the Manual, then DRAG the Ruleboard aside to read the True Wiring Diagram (Cut PURPLE).\n2) Back Gate: search Trash Area (#back-trash-area) for ✂️ Wire Cutters.\n3) Use Wire Cutters on the Camera (#back-camera), peel the Warranty Seal inside the box, cut the PURPLE wire, and walk through the Back Gate!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.wireModalOpen) {
          if (!s.sealPeeled) {
            return [{ el: '#m38-warranty-seal', label: ctx.L('3️⃣ Lột Tem Bảo Hành!', '3️⃣ Peel Warranty Seal!') }];
          }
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
    let sealPeeled = false;
    let cutLocked = false;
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

    // Minigame Cắt Dây Camera IP68 (Hộp mạch SVG + Tem Bảo Hành che Dây Tím)
    const wireModalEl = document.createElement('div');
    wireModalEl.id = 'm38-wire-modal';
    wireModalEl.innerHTML = `
      <div class="m38-wire-card">
        <div class="m38-paper-head">
          <span>${L('✂️ HỘP MẠCH CAMERA IP68 — CHỌN 1 DÂY ĐỂ CẮT', '✂️ IP68 CAMERA JUNCTION BOX — PICK 1 WIRE TO CUT')}</span>
          <button type="button" id="m38-wire-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m38-wire-sub">${L('Cẩn thận: Cắt nhầm dây cao áp 220V là Tèo phát sáng như bóng đèn Màn 8 luôn đó! ⚡', 'Careful: Snip the wrong 220V high-voltage wire and Tèo glows like a Level 8 lightbulb! ⚡')}</div>
        <div class="m38-box-stage">
          <svg id="m38-box-svg" viewBox="0 0 640 370" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="m38-alu-body" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#64748b" />
                <stop offset="50%" stop-color="#475569" />
                <stop offset="100%" stop-color="#334155" />
              </linearGradient>
              <linearGradient id="m38-cavity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1e293b" />
                <stop offset="100%" stop-color="#0f172a" />
              </linearGradient>
              <linearGradient id="m38-pcb-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#15803d" />
                <stop offset="100%" stop-color="#14532d" />
              </linearGradient>
              <linearGradient id="m38-cap-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#334155" />
                <stop offset="35%" stop-color="#1e293b" />
                <stop offset="100%" stop-color="#020617" />
              </linearGradient>
              <radialGradient id="m38-led-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ef4444" stop-opacity="0.95" />
                <stop offset="100%" stop-color="#ef4444" stop-opacity="0" />
              </radialGradient>
              <pattern id="m38-tape-tex" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                <rect width="12" height="12" fill="#18181b" />
                <line x1="0" y1="0" x2="0" y2="12" stroke="#27272a" stroke-width="4" />
              </pattern>
            </defs>

            <rect x="8" y="8" width="624" height="354" rx="18" fill="url(#m38-alu-body)" stroke="#0f172a" stroke-width="4" />
            <rect x="22" y="22" width="596" height="326" rx="12" fill="none" stroke="#06b6d4" stroke-width="7" />
            <rect x="22" y="22" width="596" height="326" rx="12" fill="none" stroke="#67e8f9" stroke-width="2" opacity="0.7" />
            <rect x="30" y="30" width="580" height="310" rx="8" fill="url(#m38-cavity)" stroke="#0f172a" stroke-width="3" />

            <g fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2">
              <polygon points="18,13 24,16 24,22 18,25 12,22 12,16" />
              <circle cx="18" cy="19" r="2.2" fill="#475569" />
              <polygon points="622,13 628,16 628,22 622,25 616,22 616,16" />
              <circle cx="622" cy="19" r="2.2" fill="#475569" />
              <polygon points="18,345 24,348 24,354 18,357 12,354 12,348" />
              <circle cx="18" cy="351" r="2.2" fill="#475569" />
              <polygon points="622,345 628,348 628,354 622,357 616,354 616,348" />
              <circle cx="622" cy="351" r="2.2" fill="#475569" />
            </g>

            <g fill="#38bdf8" stroke="#0f172a" stroke-width="1.6">
              <path d="M52 12 Q57 20 52 24 Q47 20 52 12 Z" />
              <circle cx="68" cy="16" r="3.5" />
              <path d="M582 346 Q587 354 582 358 Q577 354 582 346 Z" />
              <circle cx="566" cy="355" r="3" />
            </g>

            <g transform="translate(216, 12)">
              <rect x="0" y="0" width="208" height="22" rx="6" fill="#0284c7" stroke="#0f172a" stroke-width="2.5" />
              <text x="104" y="14.5" text-anchor="middle" fill="#e0f2fe" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">${L('IP68 — CHỐNG TRÀ ĐÁ 100% 💧', 'IP68 — 100% ICED-TEA PROOF 💧')}</text>
            </g>

            <g>
              <rect x="610" y="148" width="28" height="74" rx="4" fill="#334155" stroke="#0f172a" stroke-width="3" />
              <rect x="618" y="142" width="10" height="86" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="2" />
            </g>

            <g id="m38-pcb-board">
              <rect x="44" y="48" width="188" height="274" rx="8" fill="url(#m38-pcb-grad)" stroke="#0f172a" stroke-width="3.2" />
              <g fill="none" stroke="#4ade80" stroke-width="2" opacity="0.45" stroke-linecap="round" stroke-linejoin="round">
                <path d="M72 74 L106 74 L120 98" />
                <path d="M72 260 L108 260 L124 232" />
                <path d="M168 114 L208 114 L218 96" />
                <path d="M168 158 L218 158" />
                <path d="M168 208 L218 218" />
                <path d="M150 252 L202 284 L218 284" />
              </g>
              <g fill="#facc15" stroke="#0f172a" stroke-width="1.2">
                <circle cx="72" cy="74" r="3.5" />
                <circle cx="72" cy="260" r="3.5" />
                <circle cx="62" cy="150" r="3" />
                <circle cx="62" cy="170" r="3" />
              </g>

              <g transform="translate(56, 58)">
                <rect x="0" y="0" width="46" height="58" rx="8" fill="url(#m38-cap-grad)" stroke="#0f172a" stroke-width="2.6" />
                <rect x="34" y="2" width="10" height="54" rx="3" fill="#94a3b8" opacity="0.85" />
                <text x="18" y="27" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">220V</text>
                <text x="18" y="44" text-anchor="middle" fill="#facc15" font-size="13">⚡</text>
              </g>

              <g transform="translate(108, 128)">
                <g fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4">
                  <rect x="-8" y="10" width="10" height="6" />
                  <rect x="-8" y="24" width="10" height="6" />
                  <rect x="-8" y="38" width="10" height="6" />
                  <rect x="-8" y="52" width="10" height="6" />
                  <rect x="74" y="10" width="10" height="6" />
                  <rect x="74" y="24" width="10" height="6" />
                  <rect x="74" y="38" width="10" height="6" />
                  <rect x="74" y="52" width="10" height="6" />
                </g>
                <rect x="0" y="0" width="76" height="70" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
                <text x="38" y="22" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">AI-CAM v2</text>

                <circle id="m38-led-halo" cx="22" cy="40" r="14" fill="url(#m38-led-glow)" class="m38-led-blink" />
                <circle id="m38-led-dot" cx="22" cy="40" r="5.5" fill="#ef4444" stroke="#0f172a" stroke-width="1.6" class="m38-led-blink" />
                <text id="m38-led-text" x="49" y="44" text-anchor="middle" fill="#f87171" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">REC ●</text>
                <text id="m38-chip-dead" x="38" y="62" text-anchor="middle" fill="#94a3b8" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" style="display: none;">X_X</text>
              </g>

              <g id="m38-reset-btn" role="button" aria-label="${L('Nút Reset Camera', 'Camera Reset Button')}">
                <rect x="56" y="230" width="78" height="58" rx="6" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
                <circle cx="95" cy="250" r="11" fill="#ef4444" stroke="#0f172a" stroke-width="2.2" />
                <path d="M76 244 Q88 232 106 239 Q120 246 112 258 Q96 266 80 258 Q70 252 76 244 Z" fill="#e2e8f0" fill-opacity="0.72" stroke="#94a3b8" stroke-width="1.5" />
                <text x="95" y="274" text-anchor="middle" fill="#f8fafc" font-family="'Segoe UI', sans-serif" font-size="7.5" font-weight="900">RESET</text>
                <text x="95" y="284" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="7.2" font-weight="900">${L('Keo 502 🤡', 'Super Glue 🤡')}</text>
              </g>

              <g fill="#facc15" stroke="#0f172a" stroke-width="2">
                <circle cx="222" cy="94" r="6" />
                <circle cx="222" cy="154" r="6" />
                <circle cx="222" cy="218" r="6" />
                <circle cx="222" cy="284" r="6" />
              </g>
            </g>

            <g id="m38-domino-block">
              <rect x="532" y="66" width="64" height="242" rx="8" fill="#334155" stroke="#0f172a" stroke-width="3.2" />
              <g stroke="#0f172a" stroke-width="2">
                <rect x="540" y="78" width="48" height="32" rx="4" fill="#475569" />
                <circle cx="556" cy="94" r="5" fill="#fde047" />
                <text x="576" y="98" text-anchor="middle" fill="#f8fafc" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">1</text>

                <rect x="540" y="138" width="48" height="32" rx="4" fill="#475569" />
                <circle cx="556" cy="154" r="5" fill="#fde047" />
                <text x="576" y="158" text-anchor="middle" fill="#f8fafc" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">2</text>

                <rect x="540" y="202" width="48" height="32" rx="4" fill="#475569" />
                <circle cx="556" cy="218" r="5" fill="#fde047" />
                <text x="576" y="222" text-anchor="middle" fill="#f8fafc" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">3</text>

                <rect x="540" y="268" width="48" height="32" rx="4" fill="#475569" />
                <circle cx="556" cy="284" r="5" fill="#fde047" />
                <text x="576" y="288" text-anchor="middle" fill="#f8fafc" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">4</text>
              </g>
              <text x="564" y="324" text-anchor="middle" fill="#38bdf8" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">TO CAM →</text>
            </g>

            <!-- DÂY 1: ĐỎ -->
            <g id="m38-wire-red" class="m38-wire-btn wire-red" data-wire="red" role="button" aria-label="${L('Cắt dây Đỏ', 'Cut Red Wire')}">
              <path d="M228 94 C298 70, 434 118, 550 94" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round" />
              <g class="wire-intact">
                <path d="M228 94 C298 70, 434 118, 550 94" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path class="wire-core" d="M228 94 C298 70, 434 118, 550 94" fill="none" stroke="#ef4444" stroke-width="8.5" stroke-linecap="round" />
                <path d="M228 94 C298 70, 434 118, 550 94" fill="none" stroke="#fca5a5" stroke-width="2" stroke-linecap="round" opacity="0.6" />
                <g transform="translate(278, 66) rotate(-2)">
                  <rect x="0" y="0" width="166" height="22" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
                  <text x="83" y="14.5" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">${L('NGUỒN CHÍNH (Cắt để tắt)', 'MAIN POWER (Cut to disable)')}</text>
                </g>
                <g class="wire-scissors-badge">
                  <circle cx="480" cy="100" r="15" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
                  <text x="480" y="105.5" text-anchor="middle" font-size="14">✂️</text>
                </g>
              </g>
              <g class="wire-cut">
                <path d="M228 94 C280 78, 322 84, 364 92" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M228 94 C280 78, 322 84, 364 92" fill="none" stroke="#ef4444" stroke-width="8.5" stroke-linecap="round" />
                <line x1="366" y1="92" x2="378" y2="89" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="366" y1="94" x2="377" y2="98" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
                <path d="M416 100 C458 106, 502 104, 550 94" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M416 100 C458 106, 502 104, 550 94" fill="none" stroke="#ef4444" stroke-width="8.5" stroke-linecap="round" />
                <line x1="414" y1="100" x2="402" y2="97" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="414" y1="102" x2="403" y2="106" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              </g>
            </g>

            <!-- DÂY 2: VÀNG -->
            <g id="m38-wire-yellow" class="m38-wire-btn wire-yellow" data-wire="yellow" role="button" aria-label="${L('Cắt dây Vàng', 'Cut Yellow Wire')}">
              <path d="M228 154 C308 180, 424 132, 550 154" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round" />
              <g class="wire-intact">
                <path d="M228 154 C308 180, 424 132, 550 154" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path class="wire-core" d="M228 154 C308 180, 424 132, 550 154" fill="none" stroke="#facc15" stroke-width="8.5" stroke-linecap="round" />
                <path d="M228 154 C308 180, 424 132, 550 154" fill="none" stroke="#fef9c3" stroke-width="2" stroke-linecap="round" opacity="0.65" />
                <g transform="translate(320, 140) rotate(2)">
                  <rect x="0" y="0" width="98" height="22" rx="4" fill="#fef9c3" stroke="#0f172a" stroke-width="2" />
                  <text x="49" y="14.5" text-anchor="middle" fill="#92400e" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">${L('CẢM BIẾN AI', 'AI SENSOR')}</text>
                </g>
                <g class="wire-scissors-badge">
                  <circle cx="480" cy="150" r="15" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
                  <text x="480" y="155.5" text-anchor="middle" font-size="14">✂️</text>
                </g>
              </g>
              <g class="wire-cut">
                <path d="M228 154 C282 170, 322 166, 364 156" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M228 154 C282 170, 322 166, 364 156" fill="none" stroke="#facc15" stroke-width="8.5" stroke-linecap="round" />
                <line x1="366" y1="156" x2="378" y2="153" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="366" y1="158" x2="377" y2="161" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
                <path d="M416 150 C458 144, 502 146, 550 154" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M416 150 C458 144, 502 146, 550 154" fill="none" stroke="#facc15" stroke-width="8.5" stroke-linecap="round" />
                <line x1="414" y1="150" x2="402" y2="147" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="414" y1="152" x2="403" y2="155" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              </g>
            </g>

            <!-- DÂY 3: XANH LÁ -->
            <g id="m38-wire-green" class="m38-wire-btn wire-green" data-wire="green" role="button" aria-label="${L('Cắt dây Xanh Lá', 'Cut Green Wire')}">
              <path d="M228 218 C304 196, 434 242, 550 218" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round" />
              <g class="wire-intact">
                <path d="M228 218 C304 196, 434 242, 550 218" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path class="wire-core" d="M228 218 C304 196, 434 242, 550 218" fill="none" stroke="#22c55e" stroke-width="8.5" stroke-linecap="round" />
                <path d="M228 218 C304 196, 434 242, 550 218" fill="none" stroke="#86efac" stroke-width="2" stroke-linecap="round" opacity="0.6" />
                <g transform="translate(290, 204) rotate(-1.5)">
                  <rect x="0" y="0" width="142" height="22" rx="4" fill="#fef9c3" stroke="#0f172a" stroke-width="2" />
                  <text x="71" y="14.5" text-anchor="middle" fill="#166534" font-family="'Segoe UI', sans-serif" font-size="8.6" font-weight="900">${L('CHỐNG NƯỚC IP68', 'IP68 WATERPROOF SEAL')}</text>
                </g>
                <g class="wire-scissors-badge">
                  <circle cx="480" cy="224" r="15" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
                  <text x="480" y="229.5" text-anchor="middle" font-size="14">✂️</text>
                </g>
              </g>
              <g class="wire-cut">
                <path d="M228 218 C280 204, 322 208, 364 216" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M228 218 C280 204, 322 208, 364 216" fill="none" stroke="#22c55e" stroke-width="8.5" stroke-linecap="round" />
                <line x1="366" y1="216" x2="378" y2="213" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="366" y1="218" x2="377" y2="222" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
                <path d="M416 224 C458 228, 502 226, 550 218" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M416 224 C458 228, 502 226, 550 218" fill="none" stroke="#22c55e" stroke-width="8.5" stroke-linecap="round" />
                <line x1="414" y1="224" x2="402" y2="221" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="414" y1="226" x2="403" y2="229" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              </g>
            </g>

            <!-- DÂY 4: TÍM (ĐÁP ÁN ĐÚNG, nằm dưới tem!) -->
            <g id="m38-wire-purple" class="m38-wire-btn wire-purple" data-wire="purple" role="button" aria-label="${L('Cắt dây Tím', 'Cut Purple Wire')}">
              <path d="M228 284 C310 306, 434 264, 550 284" fill="none" stroke="transparent" stroke-width="26" stroke-linecap="round" />
              <g class="wire-intact">
                <path d="M228 284 C310 306, 434 264, 550 284" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path class="wire-core" d="M228 284 C310 306, 434 264, 550 284" fill="none" stroke="#a855f7" stroke-width="8.5" stroke-linecap="round" />
                <path d="M228 284 C310 306, 434 264, 550 284" fill="none" stroke="#d8b4fe" stroke-width="2" stroke-linecap="round" opacity="0.65" />
                <g transform="translate(268, 272) rotate(1.2)">
                  <rect x="0" y="0" width="188" height="22" rx="4" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
                  <text x="94" y="14.5" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="8.2" font-weight="900">${L('ĐÈN LED PHỤ (Cấm cắt - 220V!)', 'AUX LED (Do Not Cut - 220V!)')}</text>
                </g>
                <g class="wire-scissors-badge">
                  <circle cx="484" cy="278" r="15" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
                  <text x="484" y="283.5" text-anchor="middle" font-size="14">✂️</text>
                </g>
              </g>
              <g class="wire-cut">
                <path d="M228 284 C282 296, 322 294, 364 286" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M228 284 C282 296, 322 294, 364 286" fill="none" stroke="#a855f7" stroke-width="8.5" stroke-linecap="round" />
                <line x1="366" y1="286" x2="378" y2="283" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="366" y1="288" x2="377" y2="291" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
                <path d="M416 278 C458 274, 502 276, 550 284" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
                <path d="M416 278 C458 274, 502 276, 550 284" fill="none" stroke="#a855f7" stroke-width="8.5" stroke-linecap="round" />
                <line x1="414" y1="278" x2="402" y2="275" stroke="#fbbf24" stroke-width="3.5" stroke-linecap="round" />
                <line x1="414" y1="280" x2="403" y2="283" stroke="#d97706" stroke-width="2.5" stroke-linecap="round" />
              </g>
            </g>

            <!-- BĂNG KEO ĐEN & TEM BẢO HÀNH CHE DÂY TÍM -->
            <g id="m38-warranty-seal" role="button" aria-label="${L('Tem Bảo Hành che dây Tím', 'Warranty Seal covering Purple Wire')}">
              <rect x="210" y="256" width="352" height="58" rx="6" fill="rgba(0,0,0,0.45)" />
              <path d="M208 256 L556 254 L562 308 L206 310 Z" fill="url(#m38-tape-tex)" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
              <line x1="216" y1="262" x2="548" y2="260" stroke="#3f3f46" stroke-width="2" opacity="0.65" />

              <g transform="rotate(-1.2 384 282)">
                <path d="M242 260 L512 260 L512 288 L494 304 L242 304 Z" fill="#facc15" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
                <rect x="248" y="266" width="244" height="32" rx="3" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
                <text x="370" y="286" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900" letter-spacing="0.2">${L('🚫 TEM BẢO HÀNH — RÁCH ĐỀN 5 TRIỆU!', '🚫 WARRANTY SEAL — 5M FINE IF TORN!')}</text>
                <g class="seal-dogear-pulse">
                  <polygon points="494,304 494,288 512,288" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
                  <path d="M496 290 L508 290 L496 301 Z" fill="#fde047" />
                </g>
              </g>

              <g id="m38-seal-peel-hint" style="display: none;">
                <rect x="440" y="232" width="114" height="22" rx="11" fill="#0f172a" stroke="#facc15" stroke-width="2" />
                <text x="497" y="246.5" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">${L('👆 Bấm lột tem!', '👆 Click to peel!')}</text>
              </g>
            </g>

            <!-- Tia sét chớp lóe trên mạch khi cắt nhầm dây 220V -->
            <g id="m38-zap-bolt" style="display: none;">
              <path d="M388 76 L356 150 L390 150 L362 232 L434 136 L396 136 Z" fill="#fef08a" stroke="#dc2626" stroke-width="4" stroke-linejoin="round" />
              <circle cx="352" cy="114" r="8" fill="#38bdf8" />
              <circle cx="438" cy="186" r="6" fill="#fef08a" />
            </g>
          </svg>
        </div>
      </div>
    `;
    ctx.overlay(wireModalEl);

    const wireCardEl = wireModalEl.querySelector('.m38-wire-card');
    const pcbEl = wireModalEl.querySelector('#m38-pcb-board');
    const ledHalo = wireModalEl.querySelector('#m38-led-halo');
    const ledDot = wireModalEl.querySelector('#m38-led-dot');
    const ledText = wireModalEl.querySelector('#m38-led-text');
    const chipDead = wireModalEl.querySelector('#m38-chip-dead');
    const zapBolt = wireModalEl.querySelector('#m38-zap-bolt');
    const warrantySealEl = wireModalEl.querySelector('#m38-warranty-seal');
    const sealPeelHintEl = wireModalEl.querySelector('#m38-seal-peel-hint');
    const resetBtnSvg = wireModalEl.querySelector('#m38-reset-btn');

    const syncWireModal = () => {
      warrantySealEl?.classList.toggle('can-peel', noteFound && !sealPeeled);
      warrantySealEl?.classList.toggle('peeled', sealPeeled);
      if (sealPeelHintEl) {
        sealPeelHintEl.style.display = noteFound && !sealPeeled ? 'block' : 'none';
      }
    };

    const closeWireModal = () => {
      wireModalOpen = false;
      wireModalEl.classList.remove('show');
    };

    ctx.on(wireModalEl.querySelector('#m38-wire-close'), 'click', e => {
      e.stopPropagation();
      if (busy || cutLocked) return;
      sfx.click();
      closeWireModal();
    });

    // Tương tác lột Tem Bảo Hành che Dây Tím
    ctx.on(warrantySealEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy || sealPeeled || cutLocked) return;
      if (!noteFound) {
        sfx.blip();
        warrantySealEl.classList.remove('seal-wiggle');
        void warrantySealEl.offsetWidth;
        warrantySealEl.classList.add('seal-wiggle');
        teo.say(
          L(
            "Tem bảo hành của Thầy ghi 'Rách đền 5 triệu'! Chưa đọc Sơ Đồ Thật tui không dám lột bậy đâu 😰",
            "The warranty seal says '5M fine if torn'! Not peeling it without reading the True Wiring Diagram first 😰"
          )
        );
        return;
      }
      sealPeeled = true;
      sfx.pickup();
      syncWireModal();
      teo.say(
        L(
          'ROẸT!! Lột phăng tem bảo hành — lộ ra sợi Dây Tím giấu bên dưới kìa!! 🤡✂️',
          'RIP!! Peeled off the warranty seal — there is the hidden PURPLE wire underneath!! 🤡✂️'
        )
      );
    });

    // Nút RESET troll đổ keo 502
    ctx.on(resetBtnSvg, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      sfx.click();
      resetBtnSvg.classList.remove('m38-btn-shake');
      void resetBtnSvg.offsetWidth;
      resetBtnSvg.classList.add('m38-btn-shake');
      teo.say(
        L(
          'Nút Reset bị đổ đầy Keo 502 cứng ngắc rồi, khỏi bấm! 🤡',
          'The Reset button is drowned in Super Glue 502—totally stuck! 🤡'
        )
      );
    });

    wireModalEl.querySelectorAll('.m38-wire-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished() || busy || camDisabled || cutLocked) return;
        const wire = btn.dataset.wire;
        if (wire === 'purple' && !sealPeeled) return;

        cutLocked = true;
        btn.classList.add('is-cut');

        if (wire !== 'purple') {
          // CẮT SAI DÂY -> TÈO LÓE SÁNG NHƯ MÀN 8: CHIẾT TỰ TIẾNG TRUNG!!
          ctx.finish();
          switchBtn.style.display = 'none';
          if (zapBolt) zapBolt.style.display = 'block';
          if (wireCardEl) {
            wireCardEl.classList.remove('m38-shaking');
            void wireCardEl.offsetWidth;
            wireCardEl.classList.add('m38-shaking');
          }
          sfx.zap();
          ctx.shakeStage();
          teo.el.classList.add('teo-flash');
          teo.setMood(
            'cry',
            L('Á Á CẮT NHẦM DÂY CAO ÁP 220V!! PHÁT SÁNG NHƯ BÓNG ĐÈN LUÔN ⚡💡😭', 'AAAH CUT THE WRONG 220V WIRE!! GLOWING LIKE A LIGHTBULB ⚡💡😭')
          );
          ctx.run(async () => {
            await ctx.wait(550);
            closeWireModal();
            await ctx.wait(350);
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
        busy = true;
        camDisabled = true;
        inventory.remove('keo_cat');
        sfx.combine();
        pcbEl?.classList.add('powered-off');
        if (ledHalo) ledHalo.style.display = 'none';
        if (ledDot) {
          ledDot.setAttribute('fill', '#64748b');
          ledDot.classList.remove('m38-led-blink');
        }
        if (ledText) {
          ledText.textContent = 'OFF';
          ledText.setAttribute('fill', '#94a3b8');
        }
        if (chipDead) chipDead.style.display = 'block';

        ctx.run(async () => {
          await ctx.wait(700);
          closeWireModal();
          busy = false;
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
      sealPeeled,
      camDisabled,
      wireModalOpen,
      slidingBoardEl,
      secretNoteEl
    });

    // Bác Bảo Vệ & Thầy Hiệu Trưởng
    const guardLines = [
      L(
        'Camera cổng sau mới thay loại chống nước IP68 rồi... xịt nước vô chắc chỉ tốn nước thôi 🗿💧',
        'Back Gate Camera got swapped to IP68 waterproof... spraying water probably just wastes water 🗿💧'
      ),
      L(
        'Sáng thấy ông thợ lắp đặt làm rớt cuốn sổ gì vô bụi cây trước cổng á... tui ngồi trong chốt nên lười ra nhặt 🗿',
        'Saw the installer drop some booklet into the bushes earlier... I\'m inside the booth so I couldn\'t be bothered 🗿'
      ),
      L(
        'Nghe ông thợ lầm bầm mấy cái nhãn dây trong hộp Camera dán lừa đảo hết á... thật giả sao tui biết, tui vô tri 🗿⚡',
        'Overheard the tech mutter that all wire labels in that Camera box are fake... beats me though, I\'m clueless 🗿⚡'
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
            L('🎉 QUA MÀN 38!', '🎉 LEVEL 38 CLEARED!'),
            L(
              'Lật bảng Nội Quy đọc sơ đồ thật rồi cắt chuẩn dây tím của Camera IP68 — quá mượt 🤡',
              'Found the real diagram behind the Ruleboard and snipped the Purple wire on the IP68 Camera 🤡'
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
