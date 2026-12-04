import { worldToStage } from '../assets/roadCrossingGame.js';

export const level46 = {
  id: 'level_46',
  category: 'academic',
  title: {
    vi: 'Màn 46: Ngữ Pháp Tiếng Nga',
    en: 'Level 46: Russian Grammar Cases'
  },
  hint: {
    vi: 'Thử bấm nút Tiếng Nga ở trên, đi tìm 6 thẻ số Cách (1–6) giấu quanh map rồi gắn đúng Cách vào câu! 🇷🇺🤡',
    en: 'Click the Russian button at the top, hunt down the 6 hidden Case numbers (1–6) across the map, and plug in the only right case! 🇷🇺🤡'
  },
  hints: [
    {
      vi: 'Bấm "🇷🇺 Biến thành Tiếng Nga" phía trên để xem câu ghép và Sổ Tay 6 Cách! Các thẻ số từ 1 đến 6 bị giấu rải rác khắp Cổng Trước, Phố Cổng Trường và Cổng Sau — hãy nhặt lấy chúng rồi gắn vào ô trống.',
      en: 'Click "🇷🇺 Switch to Russian" at the top to view the sentence and 6-Case Guide! Number tokens 1–6 are hidden across Front Gate, School Street, and Back Gate—collect them and slot one in.'
    },
    {
      vi: 'Coi chừng bẫy ngữ pháp! Câu "Тэо идёт в [ ___ ] (Школа)" dùng động từ chuyển động VÀO TRONG (Куда? = đi đâu), KHÔNG phải đứng yên tại chỗ (Где? = Cách 6), không phải biến thành dụng cụ (Cách 5), càng không phải "không có trường" (нет — Cách 2)! Số 4 nằm ở Phố Cổng Trường...',
      en: 'Watch the grammar trap! "Тэо идёт в [ ___ ] (Школа)" uses a verb of motion INTO a place (Куда? = where to), NOT static location (Где? = Case 6), NOT instrument (Case 5), and NOT absence (нет = Case 2)! Number 4 is hidden on School Street...'
    },
    {
      text: {
        vi: '1) Sang "⬅️ Phố Cổng Trường" nhặt thẻ Số 4 giấu trên kệ sách Nhà Sách Tri Thức.\n2) Bấm "🇷🇺 Biến thành Tiếng Nga" ở phía trên.\n3) Bấm chọn Cách 4 (Винительный — Куда?) để gắn vào câu.\n4) Bấm "🇻🇳 Convert lại Tiếng Việt" để phép màu ngữ pháp đưa Tèo thẳng vào trường!',
        en: '1) Head to "⬅️ School Street" and pick up token #4 hidden on the Bookstore shelf.\n2) Click "🇷🇺 Switch to Russian" at the top.\n3) Click Case 4 (Винительный — Accusative / Куда?) to slot it in.\n4) Click "🔤 Convert back" to let Russian grammar walk Tèo straight into school!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.hasCase4) {
          if (s.currentScene === 'street') {
            return [{ el: '#m46-num-4', label: ctx.L('1️⃣ Nhặt thẻ Số 4 trên kệ sách!', '1️⃣ Grab #4 on Bookstore shelf!') }];
          }
          if (s.currentScene === 'back') {
            return [{ el: '#scene-switch-left', label: ctx.L('1️⃣ Quay về Cổng Trước!', '1️⃣ Back to Front Gate!') }];
          }
          return [{ el: '#scene-switch-left', label: ctx.L('1️⃣ Sang Phố tìm Số 4!', '1️⃣ Check Street for #4!') }];
        }
        if (!s.isRussian && s.attachedCase !== 4) {
          return [{ el: '#russian-toggle-btn', label: ctx.L('2️⃣ Bấm biến Tiếng Nga!', '2️⃣ Switch to Russian!') }];
        }
        if (s.isRussian && s.attachedCase !== 4) {
          return [{ el: '#m46-chip-4', label: ctx.L('3️⃣ Gắn Cách 4 (Куда?)!', '3️⃣ Attach Case 4 (Куда?)!') }];
        }
        return [{ el: '#russian-toggle-btn', label: ctx.L('4️⃣ Convert lại Tiếng Việt!', '4️⃣ Convert back!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Thầy mới cài khóa Ngữ Pháp Tiếng Nga 6 Cách... mà 6 con số bị gió thổi bay rải rác khắp khu trường rồi 🗿🇷🇺',
        en: 'Principal installed a 6-Case Russian lock... and wind scattered all 6 number tokens around campus 🗿🇷🇺'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ối giời ơi Tiếng Trung Màn 8, Tiếng Pháp Màn 24 chưa đủ hay sao nay còn chơi 6 Cách Tiếng Nga nữa?! 🇷🇺😵',
        en: 'Chinese in Lv 8 and French in Lv 24 weren\'t enough—now we have 6 Russian Cases?! 🇷🇺😵'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '6 Cách tiếng Nga chỉ có ĐÚNG 1 Cách giúp em vào được trường thôi! Gắn bậy là thầy cho ăn đòn ngữ pháp ngay!! 📕📏',
        en: 'Out of 6 Russian cases, ONLY ONE gets you inside school! Pick the wrong one and taste the grammar ruler!! 📕📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    vendor.setVisible(false);

    let currentScene = 'front'; // 'front' | 'street' | 'back'
    let isRussian = false;
    let attachedCase = null; // null | 1..6
    const collected = new Set();

    ctx.state.getHintState = () => ({
      currentScene,
      isRussian,
      attachedCase,
      hasCase4: collected.has(4)
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:45 (TRỄ!)', '⏰ 07:45 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 13/04/20XX', 'Mon, 13/04/20XX')
    });

    const CASE_SPECS = [
      {
        num: 1,
        icon: '1️⃣',
        ruName: 'Именительный',
        shortDesc: L('Cách 1 • Ai? Cái gì? (Nguyên thể)', 'Case 1 • Who? What? (Nominative)'),
        scene: 'front',
        wx: 124,
        wy: 514,
        spotNote: L('Giấu sau Thùng Rác Cổng Trước', 'Hidden behind Front Gate Trash Can')
      },
      {
        num: 2,
        icon: '2️⃣',
        ruName: 'Родительный',
        shortDesc: L('Cách 2 • Của ai? Không có / mất... (Нет)', 'Case 2 • Of whom? Absence / No... (Нет)'),
        scene: 'street',
        wx: 250,
        wy: 260,
        spotNote: L('Giấu dưới cục nóng điều hòa Cybernet', 'Hidden under Cybernet A/C Unit')
      },
      {
        num: 3,
        icon: '3️⃣',
        ruName: 'Дательный',
        shortDesc: L('Cách 3 • Cho ai? Hướng tới người (К кому?)', 'Case 3 • To/For whom? (Dative)'),
        scene: 'back',
        wx: 224,
        wy: 526,
        spotNote: L('Giấu cạnh Túi Rác Cổng Sau', 'Hidden beside Back Gate Trash Bag')
      },
      {
        num: 4,
        icon: '4️⃣',
        ruName: 'Винительный',
        shortDesc: L('Cách 4 • Chuyển động VÀO ĐÂU? (Куда?)', 'Case 4 • Motion INTO where? (Куда?)'),
        scene: 'street',
        wx: 815,
        wy: 405,
        spotNote: L('Giấu trên kệ Nhà Sách Tri Thức', 'Hidden on Bookstore Shelf')
      },
      {
        num: 5,
        icon: '5️⃣',
        ruName: 'Творительный',
        shortDesc: L('Cách 5 • Bằng cái gì? Biến thành gì? (Чем?)', 'Case 5 • By what / Become what? (Чем?)'),
        scene: 'back',
        wx: 638,
        wy: 630,
        spotNote: L('Giấu cạnh Nắp Cống Cổng Sau', 'Hidden by Back Gate Manhole')
      },
      {
        num: 6,
        icon: '6️⃣',
        ruName: 'Предложный',
        shortDesc: L('Cách 6 • Vị trí đứng yên Ở ĐÂU? (Где?)', 'Case 6 • Static location WHERE? (Где?)'),
        scene: 'front',
        wx: 1180,
        wy: 462,
        spotNote: L('Giấu dưới Biển Báo Cổng Trước', 'Hidden on Front Warning Sign')
      }
    ];

    // ---------------------------------------------------------------------
    // OVERLAYS: Nút Tiếng Nga, Nút chuyển 3 cảnh, 6 thẻ số ẩn & Bảng ghép Cách
    // ---------------------------------------------------------------------
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'russian-toggle-btn';
    toggleBtn.type = 'button';
    toggleBtn.textContent = L('🇷🇺 Biến thành Tiếng Nga', '🇷🇺 Switch to Russian');
    ctx.overlay(toggleBtn);

    const leftBtn = document.createElement('button');
    leftBtn.id = 'scene-switch-left';
    leftBtn.type = 'button';
    leftBtn.className = 'tk-scene-nav-btn is-left';
    ctx.overlay(leftBtn);

    const rightBtn = document.createElement('button');
    rightBtn.id = 'scene-switch-right';
    rightBtn.type = 'button';
    rightBtn.className = 'tk-scene-nav-btn is-right';
    ctx.overlay(rightBtn);

    const tokenEls = new Map();
    CASE_SPECS.forEach(spec => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `m46-num-${spec.num}`;
      btn.className = 'm46-hidden-num';
      btn.title = L(`Thẻ số ${spec.num} — Bấm để nhặt!`, `Number token ${spec.num} — Click to pick up!`);
      btn.textContent = String(spec.num);
      ctx.overlay(btn);
      tokenEls.set(spec.num, btn);

      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished() || isRussian || currentScene !== spec.scene || collected.has(spec.num)) return;
        collectCaseNumber(spec);
      });
    });

    const russianLayer = document.createElement('div');
    russianLayer.id = 'russian-layer';
    russianLayer.innerHTML = `
      <div class="m46-board">
        <div class="m46-board-head">
          <span>🇷🇺 ${L('NGỮ PHÁP 6 CÁCH TIẾNG NGA (ПАДЕЖИ)', '6 RUSSIAN GRAMMAR CASES (ПАДЕЖИ)')}</span>
          <span class="m46-found-pill" id="m46-found-count">0 / 6</span>
        </div>
        <div class="m46-sentence-box">
          <span>Тэо идёт в</span>
          <button type="button" class="m46-slot" id="m46-case-slot">[ ? ${L('Gắn Cách', 'Pick Case')} ]</button>
          <span>(ШКОЛА)</span>
        </div>
        <div class="m46-sentence-sub" id="m46-sentence-sub">
          ${L('Tạm dịch: "Tèo đi vào [ ___ ] (Ngôi trường)" — Hãy chọn 1 trong 6 Cách đã nhặt rồi Convert lại Tiếng Việt!', 'Meaning: "Tèo goes into [ ___ ] (School)" — Pick 1 collected Case, then Convert back!')}
        </div>
        <div class="m46-tray" id="m46-tray"></div>
        <div class="m46-hint-foot">
          💡 ${L('Còn thiếu số? Đóng chế độ Tiếng Nga để đi săn đủ thẻ số 1–6 ở Cổng Trước, Phố & Cổng Sau!', 'Missing a number? Exit Russian mode and hunt tokens 1–6 across Front Gate, Street & Back Gate!')}
        </div>
      </div>
    `;
    ctx.overlay(russianLayer);

    const foundCountEl = russianLayer.querySelector('#m46-found-count');
    const caseSlotEl = russianLayer.querySelector('#m46-case-slot');
    const trayEl = russianLayer.querySelector('#m46-tray');

    const attachCase = num => {
      if (!collected.has(num)) return;
      sfx.click();
      attachedCase = attachedCase === num ? null : num;
      renderBoard();
    };

    const renderBoard = () => {
      if (foundCountEl) foundCountEl.textContent = `${collected.size} / 6`;

      if (caseSlotEl) {
        if (attachedCase) {
          const spec = CASE_SPECS.find(c => c.num === attachedCase);
          caseSlotEl.classList.add('filled');
          caseSlotEl.textContent = `${spec.icon} ${L(`Cách ${spec.num}`, `Case ${spec.num}`)}: ${spec.ruName}`;
        } else {
          caseSlotEl.classList.remove('filled');
          caseSlotEl.textContent = `[ ? ${L('Gắn Cách', 'Attach Case')} ]`;
        }
      }

      if (!trayEl) return;
      trayEl.innerHTML = '';
      CASE_SPECS.forEach(spec => {
        const has = collected.has(spec.num);
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.id = `m46-chip-${spec.num}`;
        chip.className = 'm46-case-chip';
        if (!has) chip.classList.add('locked');
        if (attachedCase === spec.num) chip.classList.add('selected');
        chip.disabled = !has;
        chip.innerHTML = has
          ? `<div class="m46-chip-top">${spec.icon} <span>${L(`Cách ${spec.num}`, `Case ${spec.num}`)} — ${spec.ruName}</span></div>
             <div class="m46-chip-desc">${spec.shortDesc}</div>`
          : `<div class="m46-chip-top">🔒 <span>${L(`Cách ${spec.num} (Chưa tìm thấy)`, `Case ${spec.num} (Locked)`)}</span></div>
             <div class="m46-chip-desc">${L('Hãy tìm thẻ số này rải rác quanh trường!', 'Find this hidden number token around campus!')}</div>`;
        if (has) {
          chip.addEventListener('click', e => {
            e.stopPropagation();
            if (!isRussian || ctx.isFinished()) return;
            attachCase(spec.num);
          });
        }
        trayEl.appendChild(chip);
      });
    };

    ctx.on(caseSlotEl, 'click', e => {
      e.stopPropagation();
      if (!isRussian || ctx.isFinished()) return;
      const sel = inventory.getSelected?.();
      if (sel && sel.id?.startsWith('cach_')) {
        const num = Number(sel.id.replace('cach_', ''));
        if (collected.has(num)) {
          attachedCase = num;
          sfx.click();
          renderBoard();
          return;
        }
      }
      if (attachedCase !== null) {
        sfx.click();
        attachedCase = null;
        renderBoard();
      } else {
        teo.say(L('Bấm vào 1 thẻ Cách ở bên dưới (hoặc chọn trong túi rồi bấm vô đây) để gắn vào câu!', 'Click one of the Case cards below to slot it in!'));
      }
    });

    const syncTokenPositions = () => {
      CASE_SPECS.forEach(spec => {
        const btn = tokenEls.get(spec.num);
        if (!btn) return;
        if (currentScene === spec.scene && !collected.has(spec.num)) {
          const p = worldToStage(stageEl, spec.wx, spec.wy);
          btn.style.left = `${Math.round(p.x)}px`;
          btn.style.top = `${Math.round(p.y)}px`;
          btn.style.display = 'inline-flex';
        } else {
          btn.style.display = 'none';
        }
      });
    };

    const collectCaseNumber = spec => {
      if (collected.has(spec.num)) return;
      collected.add(spec.num);
      sfx.pickup();
      const btn = tokenEls.get(spec.num);
      if (btn) btn.style.display = 'none';
      inventory.add({
        id: `cach_${spec.num}`,
        name: L(`Cách ${spec.num}`, `Case ${spec.num}`),
        icon: spec.icon,
        desc: `${spec.ruName} — ${spec.shortDesc}`
      });
      renderBoard();
      teo.say(
        L(
          `Nhặt được thẻ ${spec.icon} Cách ${spec.num} (${spec.ruName})! Đã kiếm được ${collected.size}/6 Cách!`,
          `Picked up ${spec.icon} Case ${spec.num} (${spec.ruName})! Found ${collected.size}/6!`
        )
      );
    };

    const updateNavButtons = () => {
      if (isRussian) {
        leftBtn.style.display = 'none';
        rightBtn.style.display = 'none';
        return;
      }
      if (currentScene === 'front') {
        leftBtn.style.display = 'block';
        leftBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        rightBtn.style.display = 'block';
        rightBtn.classList.remove('is-street-return');
        rightBtn.textContent = L('➡️ Cổng Sau', '➡️ Back Gate');
      } else if (currentScene === 'street') {
        leftBtn.style.display = 'none';
        rightBtn.style.display = 'block';
        rightBtn.classList.add('is-street-return');
        rightBtn.textContent = L('➡️ Về Cổng Trước', '➡️ Front Gate');
      } else {
        leftBtn.style.display = 'block';
        leftBtn.textContent = L('⬅️ Về Cổng Trước', '⬅️ Front Gate');
        rightBtn.style.display = 'none';
      }
    };

    const hideAllControls = () => {
      toggleBtn.disabled = true;
      toggleBtn.style.display = 'none';
      leftBtn.style.display = 'none';
      rightBtn.style.display = 'none';
      tokenEls.forEach(btn => {
        btn.style.display = 'none';
      });
    };

    const restoreFrontSvgParts = () => {
      ['#school-building', '#left-wall', '#gate-doors', '#guardhouse', '#rules-board', '#street-props'].forEach(sel => {
        const el = ctx.backdropEl?.querySelector(sel);
        if (el) {
          el.style.transition = '';
          el.style.opacity = '';
        }
      });
    };

    ctx.on(window, 'resize', syncTokenPositions);

    ctx.onCleanup(() => {
      stageEl.classList.remove('russian-mode');
      restoreFrontSvgParts();
      tokenEls.forEach(btn => {
        btn.style.display = 'none';
      });
    });

    // ---------------------------------------------------------------------
    // XỬ LÝ CONVERT TIẾNG NGA -> TIẾNG VIỆT (6 CÁCH, ĐÚNG DUY NHẤT CÁCH 4!)
    // ---------------------------------------------------------------------
    const executeRussianCase = caseNum => {
      ctx.finish();
      hideAllControls();

      // 1) Cách 1: Именительный (Không chia cách!)
      if (caseNum === 1) {
        sfx.zap();
        ctx.shakeStage(320);
        teo.setMood('troll', L('"Тэо идёт в ШКОЛА!" — Giữ nguyên từ gốc khỏi chia luôn thầy ơi!! 🤡🇷🇺', '"Тэо идёт в ШКОЛА!" — Keeping it uninflected, sir!! 🤡🇷🇺'));
        ctx.run(async () => {
          await ctx.wait(850);
          principal.setMood(
            'rage',
            L('CÁI GÌ MÀ "В ШКОЛА"?! KHÔNG THÈM CHIA CÁCH MÀ DÙNG CÁCH 1 NGUYÊN THỂ À?! CHÉP PHẠT 6 CÁCH 100 LẦN NGAY!! 📕🤬', 'WHAT ON EARTH IS "В ШКОЛА"?! YOU DIDN\'T EVEN DECLINE THE NOUN?! WRITE ALL 6 CASES 100 TIMES RIGHT NOW!! 📕🤬')
          );
          teo.setMood('cry', L('Á quên chia đuôi danh từ huhu 😭📕', 'Oops I forgot to decline the noun ending huhu 😭📕'));
          await ctx.wait(1200);
          ctx.lose(
            L('📕 SAI NGỮ PHÁP SƠ ĐẲNG (CÁCH 1)!', '📕 NOMINATIVE SYNTAX ERROR (CASE 1)!'),
            L(
              'Gắn Cách 1 (Именительный — giữ nguyên "школа" sau giới từ "в") là lỗi ngữ pháp nặng! Bị Thầy Hiệu Trưởng bắt đứng ngoài chép phạt luôn 🤡📕',
              'Using Case 1 (Nominative — raw "школа" after "в") is an instant grammar felony! Stuck outside writing grammar lines 🤡📕'
            )
          );
        });
        return;
      }

      // 2) Cách 2: Родительный (Нет школы -> Tòa nhà trường học biến mất!)
      if (caseNum === 2) {
        sfx.clock();
        teo.setMood('panic', L('"Тэо идёт... НЕТ ШКОЛЫ?!" ỦA SAO CHIA CÁCH 2 XONG TÒA NHÀ TRƯỜNG HỌC BAY MÀU RỒI?! 😱🏫💨', '"Тэо идёт... НЕТ ШКОЛЫ?!" WAIT WHY DID THE ENTIRE SCHOOL BUILDING VANISH?! 😱🏫💨'));
        const building = ctx.backdropEl.querySelector('#school-building');
        if (building) {
          building.style.transition = 'opacity 0.65s ease';
          building.style.opacity = '0';
        }
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.scene.setState('gateOpen', true);
          guard.setMood('stare', L('Ủa cổng mở rồi mà... NGÔI TRƯỜNG ĐÂU MẤT TIÊU RỒI?! Nhìn xuyên qua toàn trời xanh kìa!! 🗿💨', 'Wait gate\'s open yet... WHERE DID THE SCHOOL GO?! Nothing behind it but empty sky!! 🗿💨'));
          principal.setMood('dizzy', L('KHOAN ĐÃ?! TÒA TRƯỜNG HỌC CỦA THẦY ĐÂU MẤT TIÊU RỒI?! CÒN MỖI CÁI CỔNG KHÔNG VẬY?! 🤯💨', 'HOLD ON?! WHERE DID MY SCHOOL BUILDING GO?! ONLY THE GATE IS LEFT?! 🤯💨'));
          await ctx.wait(1250);
          ctx.lose(
            L('🏫💨 НЕТ ШКОЛЫ — TRƯỜNG BAY MÀU RỒI!', '🏫💨 НЕТ ШКОЛЫ — NO MORE SCHOOL!'),
            L(
              'Gắn Cách 2 (Родительный — Sinh cách dùng cho sự vắng mặt "нет школы") khiến tòa nhà trường học biến mất sạch bách đằng sau cánh cổng, lấy đâu ra lớp mà học 🤡💨',
              'Slotting Case 2 (Genitive — absence "нет школы") erased the entire school building right behind the gate—nowhere left to study 🤡💨'
            )
          );
        });
        return;
      }

      // 3) Cách 3: Дательный (Tặng cách -> Tèo tự nộp mình cho Thầy Hiệu Trưởng!)
      if (caseNum === 3) {
        sfx.blip();
        teo.setMood('panic', L('"Тэо идёт К ДИРЕКТОРУ!!" Á sao chọn Cách 3 (Tặng cách) xong hai chân tự chạy tới nộp mình cho Thầy luôn vậy?! 😭🎁', '"Тэо идёт К ДИРЕКТОРУ!!" Wait why are my feet walking straight to surrender to The Principal?! 😭🎁'));
        ctx.run(async () => {
          await teo.moveTo({ left: '54%', duration: 1100 });
          principal.setMood(
            'troll',
            L('Cảm ơn Cách 3 Tặng cách! Em tự nguyện dâng thân đến trước mặt thầy để ghi sổ đầu bài luôn hả? Quá ngoan!! 🤡📏', 'Thanks to Dative Case, you delivered yourself gift-wrapped to my ruler! How thoughtful!! 🤡📏')
          );
          await ctx.wait(1100);
          ctx.lose(
            L('🎁 TỰ NỘP MÌNH CHO THẦY (CÁCH 3)!', '🎁 GIFT-WRAPPED YOURSELF TO HIM (CASE 3)!'),
            L(
              'Gắn Cách 3 (Дательный — Tặng cách hướng tới người) khiến Tèo tự giác bước thẳng tới nạp mạng cho Thầy Hiệu Trưởng 🤡🎁',
              'Case 3 (Dative — toward/for a person) made Tèo automatically march straight up to The Principal for detention 🤡🎁'
            )
          );
        });
        return;
      }

      // 5) Cách 5: Творительный (Công cụ cách -> Biến Tèo thành viên phấn trắng!)
      if (caseNum === 5) {
        sfx.zap();
        teo.setMood('cry', L('"Тэо стал МЕЛОМ!!" Á Cách 5 biến em thành... CỤC PHẤN TRẮNG rồi thầy ơiii!! 😱🖍️', '"Тэо стал МЕЛОМ!!" Ack Case 5 turned me into a STICK OF CHALK!! 😱🖍️'));
        ctx.run(async () => {
          await ctx.wait(750);
          await teo.fadeOut(350);
          const chalkEl = document.createElement('div');
          chalkEl.style.position = 'absolute';
          chalkEl.style.left = '17%';
          chalkEl.style.bottom = '14%';
          chalkEl.style.padding = '6px 14px';
          chalkEl.style.background = '#ffffff';
          chalkEl.style.border = '3px solid #0f172a';
          chalkEl.style.borderRadius = '8px';
          chalkEl.style.fontWeight = '900';
          chalkEl.style.boxShadow = '3px 3px 0 #0f172a';
          chalkEl.textContent = '🖍️ МЕЛ (Phấn Tèo)';
          ctx.overlay(chalkEl);

          principal.setMood('troll', L('Tuyệt vời! Chia Cách 5 đỉnh lắm — trên lớp thầy đang thiếu cục phấn trắng viết bảng đây 🤡🖍️', 'Magnificent Instrumental Case! Class actually needed a fresh stick of white chalk today 🤡🖍️'));
          await ctx.wait(1200);
          ctx.lose(
            L('🖍️ BIẾN THÀNH VIÊN PHẤN (CÁCH 5)!', '🖍️ TURNED INTO CHALK (CASE 5)!'),
            L(
              'Gắn Cách 5 (Творительный — Công cụ cách "bằng/biến thành gì") biến Tèo thành viên phấn trắng cho Thầy cầm viết bảng luôn 🤡🖍️',
              'Case 5 (Instrumental — tool/transformation) turned Tèo straight into classroom chalk 🤡🖍️'
            )
          );
        });
        return;
      }

      // 6) Cách 6: Предложный (Где? -> Đứng yên tại chỗ, chôn chân ngoài cổng!)
      if (caseNum === 6) {
        sfx.clock();
        const pinRing = document.createElement('div');
        pinRing.id = 'm46-pin-ring';
        pinRing.textContent = L('📍 ГДЕ? (CHÔN CHÂN TẠI CHỖ!)', '📍 ГДЕ? (LOCKED IN PLACE!)');
        ctx.overlay(pinRing);

        teo.setMood('cry', L('"Тэо В ШКОЛЕ (Где?)" — Á nhầm Cách 6 chỉ VỊ TRÍ ĐỨNG YÊN chứ không CHUYỂN ĐỘNG VÀO ĐÂU (Куда?) được!! Chân dính keo ngoài cổng luôn rồi 😭🗿', '"Тэо В ШКОЛЕ (Где?)" — Wrong! Case 6 is STATIC LOCATION, not MOTION INTO!! Feet glued outside the gate 😭🗿'));
        ctx.run(async () => {
          await ctx.shakeStage(250);
          await ctx.wait(850);
          principal.setMood('troll', L('Đúng rồi đó em: Cách 6 là đứng yên một chỗ "Ở ĐÂU" (Где?), không phải "ĐI VÀO ĐÂU" (Куда?) đâu nhé — đứng đó tới trưa luôn 🤡🗿', 'Classic rookie mistake! Case 6 means standing still WHERE (Где?), not moving INTO (Куда?)—stay glued right there 🤡🗿'));
          await ctx.wait(1200);
          ctx.lose(
            L('📍 CHẾT DÍ BẪY ГДЕ? (CÁCH 6)!', '📍 TRAPPED BY STATIC ГДЕ? (CASE 6)!'),
            L(
              'Cú lừa kinh điển của Tiếng Nga! "в + Cách 6 (в школе)" chỉ vị trí đứng yên (Где?), muốn đi VÀO TRONG trường (Куда?) phải dùng Cách 4 cơ 🤡📍',
              'Classic Russian trap! "в + Case 6 (в школе)" only means static location (Где?)—you need Case 4 for motion INTO school (Куда?) 🤡📍'
            )
          );
        });
        return;
      }

      // 4) ĐÁP ÁN ĐÚNG: Cách 4 — Винительный ("Тэо идёт в школу!" — Куда?!)
      sfx.combine();
      teo.setMood(
        'troll',
        L(
          '"Тэо идёт В ШКОЛУ!!" — Đúng chuẩn Cách 4 (Винительный • Куда?): đi thẳng VÀO TRONG trường!! 🇷🇺🤡🔥',
          '"Тэо идёт В ШКОЛУ!!" — Pure Case 4 (Accusative • Куда?) motion STRAIGHT INTO SCHOOL!! 🇷🇺🤡🔥'
        )
      );
      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood(
          'dizzy',
          L(
            'Ủa... chia đúng chuẩn Cách 4 Винительный ("Куда? → в школу!") không trật một chữ nào luôn hả?! Ngữ pháp thượng thừa quá... cổng tự mở rồi, mời em vô lớp!! 🤯🇷🇺',
            'Wait... flawless Case 4 Accusative ("Куда? → в школу!") without a single typo?! Your Russian grammar is unstoppable... go right in!! 🤯🇷🇺'
          )
        );
        ctx.scene.setState('gateOpen', true);
        await ctx.wait(1100);
        await teo.moveTo({ left: '76%', duration: 1550 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(550);
        ctx.win(
          L('🇷🇺 ĐỈNH CAO TIẾNG NGA — QUA MÀN 46!', '🇷🇺 MASTER OF RUSSIAN CASES — LEVEL 46 CLEARED!'),
          L(
            'Lùng đủ thẻ số 6 Cách quanh trường và chọn đúng Cách 4 (Винительный — "Куда? → в школу!") thay vì mắc bẫy Cách 6 đứng yên (Где?) hay Cách 2 làm bay màu ngôi trường 🤡🇷🇺',
            'Found the hidden Russian Case numbers and slotted Case 4 (Accusative — "Куда? → в школу!") instead of falling for static Case 6 (Где?) or erasing the school with Case 2 🤡🇷🇺'
          )
        );
      });
    };

    ctx.on(toggleBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;
      sfx.click();

      // Đảm bảo chỉ kích hoạt Russian Board khi đang ở Cổng Trước (hoặc tự chuyển về Cổng Trước cho mượt!)
      if (!isRussian && currentScene !== 'front') {
        wireFrontScene();
      }

      isRussian = !isRussian;
      stageEl.classList.toggle('russian-mode', isRussian);
      toggleBtn.classList.toggle('is-russian', isRussian);
      toggleBtn.textContent = isRussian
        ? L('🇻🇳 Convert lại Tiếng Việt', '🔤 Convert back')
        : L('🇷🇺 Biến thành Tiếng Nga', '🇷🇺 Switch to Russian');

      updateNavButtons();
      if (isRussian) {
        renderBoard();
        return;
      }

      if (attachedCase !== null) {
        executeRussianCase(attachedCase);
      }
    });

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC NHÂN VẬT
    // ---------------------------------------------------------------------
    const guardLines = [
      L('Khóa Tiếng Nga đòi 1 trong 6 Cách — mà mấy số 1, 2, 3, 4, 5, 6 bay rải rác ở Cổng Trước, Phố với Cổng Sau rồi! 🗿', 'The Russian lock needs 1 of 6 Cases—numbers 1–6 scattered across Front Gate, Street & Back Gate! 🗿'),
      L('Nghe bảo động từ chuyển động "идёт в..." cần hỏi "Куда?" (Đi VÀO đâu?) chứ không phải "Где?" (Đứng ở đâu?) nha cháu 🗿🇷🇺', 'Heard motion verb "идёт в..." answers "Куда?" (Into where?), NOT "Где?" (Standing where?) 🗿🇷🇺')
    ];
    let guardIdx = 0;
    guard.onClick(
      () => {
        if (currentScene !== 'front' || isRussian || ctx.isFinished()) return;
        guard.say(guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      },
      { allowWithItem: true }
    );

    const vendorLines = [
      L('Chủ Nhật qua rồi nay thứ Hai đi học nha con! Cô thấy có mấy tấm thẻ số bay kẹt quanh cục nóng quán Net với kệ Nhà Sách kìa 🍢', 'Sunday\'s over—back to school! Saw a few number tokens stuck around the Cybernet A/C unit and the Bookstore shelves! 🍢'),
      L('Kiếm đủ số chưa? Bấm nút "🇷🇺 Biến thành Tiếng Nga" ở trên để gắn vô câu nha con!', 'Found the numbers? Click "🇷🇺 Switch to Russian" at the top to plug them in!')
    ];
    let vendorIdx = 0;
    vendor.onClick(
      () => {
        if (currentScene !== 'street' || isRussian || ctx.isFinished()) return;
        vendor.say(vendorLines[vendorIdx]);
        vendorIdx = (vendorIdx + 1) % vendorLines.length;
      },
      { allowWithItem: true }
    );

    const handleUseCaseOutside = () => {
      if (ctx.isFinished() || isRussian) return false;
      teo.say(L('Muốn gắn thẻ Cách vào câu thì bấm "🇷🇺 Biến thành Tiếng Nga" ở phía trên trước nha! 🇷🇺', 'Click "🇷🇺 Switch to Russian" at the top first before attaching a Case token! 🇷🇺'));
      return false;
    };

    const triggerGateTrap = () => {
      if (currentScene !== 'front' || isRussian || ctx.isFinished()) return;
      ctx.finish();
      hideAllControls();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng vẫn khóa điện 220V!! ⚡', 'Ow ow the gate is still 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ VẪN BỊ GIẬT ĐIỆN!', '⚡ ZAPPED AGAIN!'),
          L('Cổng vẫn có điện 220V — đi tìm thẻ số quanh map rồi bật chế độ "🇷🇺 Biến thành Tiếng Nga" đi em 🤡', 'Gate is still 220V—hunt the Case tokens around campus and use "🇷🇺 Switch to Russian" 🤡')
        );
      });
    };

    principal.onClick(
      () => {
        if (currentScene !== 'front' || isRussian || ctx.isFinished()) return;
        ctx.finish();
        hideAllControls();
        principal.setMood('rage', L('Chưa giải được 6 Cách Tiếng Nga mà dám tiến lại gần hả?! VỀ NHÀ!! 📏📕', 'Haven\'t solved the 6 Russian Cases yet and you walk up to me?! GO HOME!! 📏📕'));
        teo.setMood('cry', L('Á em đang đi tìm mấy con số mà thầy ơi 😭', 'Ack I\'m still hunting for the numbers, sir 😭'));
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            L('📕 BỊ BẮT TRƯỚC KHI CHIA CÁCH!', '📕 CAUGHT BEFORE CONJUGATING!'),
            L('Đi tìm thẻ số rải rác quanh trường rồi bật nút Tiếng Nga để vào lớp nha 🤡🇷🇺', 'Find the hidden number tokens around campus and use the Russian toggle to break through 🤡🇷🇺')
          );
        });
      },
      { allowWithItem: true }
    );

    teo.onClick(
      () => {
        if (isRussian || ctx.isFinished()) return;
        teo.say(
          L(
            `Đang có ${collected.size}/6 thẻ Cách! Tìm tiếp ở Cổng Trước, Phố Cổng Trường & Cổng Sau rồi bấm nút Tiếng Nga ở trên nha! 🇷🇺`,
            `Collected ${collected.size}/6 Case tokens! Keep searching Front Gate, School Street & Back Gate, then click Switch to Russian! 🇷🇺`
          )
        );
      },
      { allowWithItem: true }
    );

    // ---------------------------------------------------------------------
    // CÁC CẢNH: CỔNG TRƯỚC <-> PHỐ CỔNG TRƯỜNG <-> CỔNG SAU
    // ---------------------------------------------------------------------
    const wireFrontScene = () => {
      currentScene = 'front';
      ctx.setScene('school_front');
      ctx.scene.setState('gateOpen', false);
      guard.setVisible(true);
      principal.setVisible(true);
      vendor.setVisible(false);
      teo.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      updateNavButtons();
      syncTokenPositions();

      const gate = ctx.scene.hotspot('#gate-doors');
      const lock = ctx.scene.hotspot('#gate-lock');
      gate.onClick(triggerGateTrap);
      lock.onClick(triggerGateTrap);
      CASE_SPECS.forEach(spec => {
        gate.onUse(`cach_${spec.num}`, handleUseCaseOutside, { consume: false });
        lock.onUse(`cach_${spec.num}`, handleUseCaseOutside, { consume: false });
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (!collected.has(1)) {
          teo.say(L('Khoan, có cái thẻ Số 1 lấp ló ngay cạnh Thùng Rác kìa! 👀', 'Wait, there\'s a #1 token peeking out right beside the Trash Can! 👀'));
        } else {
          teo.say(L('Thùng rác trống trơn rồi!', 'Trash can is empty now!'));
        }
      });
      ctx.scene.hotspot('#warning-sign').onClick(() => {
        if (!collected.has(6)) {
          teo.say(L('Có thẻ Số 6 dán dưới Biển Báo kìa! 👀', 'There\'s a #6 token stuck on the Warning Sign! 👀'));
        } else {
          teo.say(L('Biển báo nguy hiểm — đã lấy thẻ số rồi!', 'Warning sign — already grabbed the token!'));
        }
      });
      ctx.scene.hotspot('#rules-board').onClick(() => {
        teo.say(L('Nội quy Tiếng Nga: "Động từ chuyển động vào trong = Куда?"... nhớ kỹ nha! 📜🇷🇺', 'Russian Rule: "Motion into a place = Куда?"... remember that! 📜🇷🇺'));
      });
      ctx.scene.hotspot('#left-wall').onClick(() => {
        teo.say(L('Tường cao vút, chỉ có phép màu Ngữ Pháp Tiếng Nga mới đưa mình vào được thôi!', 'Wall\'s too high—only Russian Grammar magic can get us in!'));
      });
    };

    const wireStreetScene = () => {
      currentScene = 'street';
      ctx.setScene('school_street');
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });
      updateNavButtons();
      syncTokenPositions();

      ctx.scene.hotspot('#net-ac-unit').onClick(() => {
        if (!collected.has(2)) {
          teo.say(L('Có thẻ Số 2 dính ngay dưới cục nóng điều hòa kìa! 👀', 'There\'s a #2 token tucked right under the A/C unit! 👀'));
        } else {
          teo.say(L('Cục nóng quay vù vù mát rượi!', 'A/C unit humming smoothly!'));
        }
      });
      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (!collected.has(4)) {
          teo.say(L('Kệ sách có cuốn Ngữ Pháp Tiếng Nga kèm thẻ Số 4 lấp ló trên tầng trên kìa! 📚👀', 'There\'s a Russian Grammar book and token #4 peeking out on the top shelf! 📚👀'));
        } else {
          teo.say(L('Lấy được thẻ Số 4 trên kệ sách rồi!', 'Already grabbed token #4 from the shelf!'));
        }
      });
      const ditchToCybernet = () => {
        if (currentScene !== 'street' || isRussian || ctx.isFinished()) return;
        ctx.finish();
        hideAllControls();
        sfx.zap();
        teo.setMood(
          'troll',
          L('6 Cách Tiếng Nga đau đầu quá... vô Cybernet Hỏa Long làm vài ván giải stress đã!! 🤡🎮', '6 Russian Cases hurt my brain... sneaking into Cybernet Fire Dragon for a quick match!! 🤡🎮')
        );
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 950 });
          await teo.fadeOut(350);
          ctx.lose(
            L('🎮 CÚP HỌC NGỒI NET!', '🎮 DITCHED FOR THE CYBER CAFE!'),
            L(
              'Hôm nay Thứ Hai chứ có phải Chủ Nhật (Màn 33) đâu mà trốn vô Quán Net!! Thầy Hiệu Trưởng báo phụ huynh tới hốt cổ tại máy luôn rồi 🤡🖥️',
              'It\'s Monday, NOT Sunday (Level 33)!! Tèo got busted red-handed ditching class at the Cyber Cafe 🤡🖥️'
            )
          );
        });
      };
      ctx.scene.hotspot('#net-glass-door').onClick(ditchToCybernet, { allowWithItem: true });
      ctx.scene.hotspot('#net-led-sign').onClick(ditchToCybernet, { allowWithItem: true });
      ctx.scene.hotspot('#photocopier').onClick(() => {
        teo.say(L('Máy photo đang in bảng chia 6 Cách Tiếng Nga... kẹt giấy mất tiêu! 🖨️', 'Photocopier jammed while printing the 6 Russian Cases cheat sheet! 🖨️'));
      });
      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        teo.say(L('Trà tắc thơm phức nhưng nay không giải khát, đi kiếm số 1–6 đã! 🥤', 'Refreshing kumquat tea, though I need those numbers 1–6 first! 🥤'));
      });
      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        teo.say(L('Xiên bẩn nóng hổi — ăn vô lại quên hết 6 Cách bây giờ 🍢', 'Hot street skewers—no time for snacks, gotta solve 6 Cases 🍢'));
      });
    };

    const wireBackScene = () => {
      currentScene = 'back';
      ctx.setScene('school_back');
      ctx.scene.setState('gateOpen', false);
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(false);
      teo.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      updateNavButtons();
      syncTokenPositions();

      ctx.scene.hotspot('#gate-doors').onClick(() => {
        teo.say(L('Cổng Sau khóa xích cứng ngắc — nhìn quanh đống rác với nắp cống coi có thẻ số nào rớt không! 🔍', 'Back Gate is locked shut—check around the trash and manhole for dropped number tokens! 🔍'));
      });
      ctx.scene.hotspot('#back-trash-area').onClick(() => {
        if (!collected.has(3)) {
          teo.say(L('Ủa có thẻ Số 3 rớt ngay cạnh túi rác đen kìa! 👀', 'Hey, there\'s a #3 token sitting next to the black trash bag! 👀'));
        } else {
          teo.say(L('Nhặt thẻ Số 3 ở đây rồi!', 'Already picked up token #3 here!'));
        }
      });
      ctx.scene.hotspot('#back-manhole').onClick(() => {
        if (!collected.has(5)) {
          teo.say(L('Có thẻ Số 5 nằm ngay mép nắp cống kìa! 👀', 'Look, a #5 token is resting on the edge of the manhole! 👀'));
        } else {
          teo.say(L('Nắp cống nặng chịch — lấy thẻ Số 5 rồi!', 'Heavy manhole—already got token #5!'));
        }
      });
      ctx.scene.hotspot('#left-wall').onClick(() => {
        teo.say(L('Tường Cổng Sau cũng cao ngất ngưởng — về Cổng Trước giải Tiếng Nga thôi!', 'Back wall is way too tall too—let\'s solve the Russian lock at Front Gate!'));
      });
    };

    ctx.on(leftBtn, 'click', e => {
      e.stopPropagation();
      if (isRussian || ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        wireStreetScene();
      } else if (currentScene === 'back') {
        wireFrontScene();
      }
    });

    ctx.on(rightBtn, 'click', e => {
      e.stopPropagation();
      if (isRussian || ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        wireBackScene();
      } else if (currentScene === 'street') {
        wireFrontScene();
      }
    });

    wireFrontScene();
  }
};
