import { createSewerCrossingController } from '../../assets/sewerCrossingGame.js';
import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createModal, createSceneSwitchBtn } from '../../shared/ui.js';

export const level61 = {
  id: 'level_61',
  styles: [new URL('./level61.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 61: Mật Mã Đường Cống',
    en: 'Level 61: Sewer Passcode'
  },
  hint: {
    vi: 'Cổng trước lẫn Cổng sau khóa cứng rồi! Mượn đồ Bác Bảo Vệ để bật nắp cống, rồi tìm mật mã hầm ở đối diện cống 🕳️🔐',
    en: 'Both gates are locked tight! Borrow a tool from the Guard to pry open the manhole, then find the bunker passcode across the sewer 🕳️🔐'
  },
  hints: [
    {
      vi: 'Ở Cổng Trước, bấm vào Bác Bảo Vệ để mượn 🛠️ Cây Xà Beng. Sau đó sang Cổng Sau, dùng xà beng cạy Nắp Cống (#back-manhole) để chui xuống dưới.',
      en: 'At the Front Gate, click the Security Guard to borrow a 🛠️ Crowbar. Then go to the Back Gate and use it on the Manhole (#back-manhole) to climb down.'
    },
    {
      vi: 'Dưới Cống Trước, Cửa Ngầm vào Nhà Kho Trường bị khóa mã 4 số! Nhảy khúc gỗ sang Cống Sau (đối diện cống) để tìm tờ giấy note ghi mật mã dán trên tường, rồi quay lại nhập vào bảng mã (#sewer-door-keypad).',
      en: 'In Sewer Front, the Warehouse door is locked with a 4-digit code! Hop logs across to Sewer Back to read the sticky note on the wall, then come back and enter it on the keypad (#sewer-door-keypad).'
    },
    {
      text: {
        vi: '1) Bấm Bác Bảo Vệ ở Cổng Trước để lấy 🛠️ Xà Beng.\n2) Sang Cổng Sau, chọn Xà Beng cạy #back-manhole rồi chui xuống.\n3) Nhảy gỗ sang Cống Sau đọc mật mã 4 số dán trên tường.\n4) Nhảy gỗ về Cống Trước, nhập mã vào #sewer-door-keypad rồi chui qua Cửa Ngầm!',
        en: '1) Click the Guard at Front Gate for the 🛠️ Crowbar.\n2) Go to Back Gate, use Crowbar on #back-manhole and climb down.\n3) Hop logs to Sewer Back and read the 4-digit passcode on the wall.\n4) Hop back to Sewer Front, enter the code on #sewer-door-keypad and sneak through!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.currentScene === 'sewer_crossing') {
          return [{ el: '#sewer-crossing-hud', label: ctx.L('⬆️⬇️⬅️➡️ Nhảy khúc gỗ qua cống!', '⬆️⬇️⬅️➡️ Hop logs across!') }];
        }

        if (!inv.has('xa_beng') && !s.manholeOpened) {
          if (s.currentScene !== 'school_front') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trước!', '1️⃣ Back to Front Gate!') }];
          }
          return [{ el: s.guardEl, label: ctx.L('1️⃣ Mượn 🛠️ Xà Beng từ Bác Bảo Vệ!', '1️⃣ Borrow 🛠️ Crowbar from Guard!') }];
        }

        if (!s.manholeOpened) {
          if (s.currentScene !== 'school_back') {
            return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Cổng Sau!', '2️⃣ Go to Back Gate!') }];
          }
          if (inv.getSelected()?.id !== 'xa_beng') {
            return [{ selector: '.tk-inv-slot[data-item-id="xa_beng"]', label: ctx.L('2️⃣ Chọn 🛠️ Xà Beng', '2️⃣ Select 🛠️ Crowbar') }];
          }
          return [{ el: '#back-manhole', label: ctx.L('2️⃣ Cạy Nắp Cống!', '2️⃣ Pry open Manhole!') }];
        }

        if (!s.doorOpen) {
          if (s.currentScene === 'school_back') {
            return [{ el: '#m61-open-manhole', label: ctx.L('Chui xuống Cống Trước!', 'Climb into Sewer Front!') }];
          }
          if (s.currentScene === 'sewer_front') {
            if (!s.foundPin) {
              return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Nhảy gỗ sang Cống Sau tìm mã!', '3️⃣ Hop to Sewer Back for PIN!') }];
            }
            return [{ el: '#sewer-door-keypad', label: ctx.L(`4️⃣ Nhập mã ${s.sewerPin}!`, `4️⃣ Enter PIN ${s.sewerPin}!`) }];
          }
          if (s.currentScene === 'sewer_back') {
            if (!s.foundPin) {
              return [{ el: '#m61-wall-note', label: ctx.L('3️⃣ Đọc tờ note mật mã!', '3️⃣ Read the passcode note!') }];
            }
            return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Nhảy gỗ về Cống Trước!', '4️⃣ Hop back to Sewer Front!') }];
          }
        }

        if (s.currentScene === 'sewer_back') {
          return [{ el: '#scene-switch-btn', label: ctx.L('Về Cống Trước!', 'Back to Sewer Front!') }];
        }
        if (s.currentScene === 'school_back') {
          return [{ el: '#m61-open-manhole', label: ctx.L('Xuống Cống Trước!', 'Down to Sewer Front!') }];
        }
        return [{ el: '#sewer-steel-door', label: ctx.L('5️⃣ Chui vào Nhà Kho Trường!', '5️⃣ Enter School Warehouse!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Cổng khóa hết rồi... đừng có phá bốt bác nha.',
        en: '... (Blank) Both gates are locked... don’t wreck my booth.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '07:15 rồi! Cổng Trước lẫn Cổng Sau bị thầy khóa cứng ngắc hết luôn... kiếm đường khác thôi 😰',
        en: '07:15 already! Both Front and Back gates are locked tight... gotta find another way in 😰'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Hôm nay thầy khóa cứng cả Cổng Trước 220V lẫn Cổng Sau Inox rồi! Hết đường lách nha Tèo 📏',
        en: 'Today I locked BOTH the 220V Front Gate and the Stainless Back Gate! No sneaking in today, Tèo 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');
    const sewerCrossingCtrl = createSewerCrossingController(ctx);

    const sewerPin = String(Math.floor(1000 + Math.random() * 9000));

    let currentScene = 'school_front'; // 'school_front' | 'school_back' | 'sewer_front' | 'sewer_crossing' | 'sewer_back'
    let borrowedCrowbar = false;
    let manholeOpened = false;
    let foundPin = false;
    let keypadInput = '';

    const sewerFrontState = {
      lightOn: true,
      valveOpen: false,
      ratPeeking: true,
      doorOpen: false
    };
    const sewerBackState = {
      lightOn: true,
      maintenanceActive: true
    };

    ctx.state.getHintState = () => ({
      currentScene,
      guardEl: guard.el,
      manholeOpened,
      foundPin,
      doorOpen: sewerFrontState.doorOpen,
      sewerPin
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 3, 05/05/20XX', 'Tue, 05/05/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Nắp cống đã cạy mở (Cổng Sau) & Tờ note mật mã (Cống Sau cống)
    // ---------------------------------------------------------------------
    const openManholeEl = document.createElement('div');
    openManholeEl.id = 'm61-open-manhole';
    openManholeEl.setAttribute('role', 'button');
    openManholeEl.setAttribute('aria-label', L('Hố cống đã mở', 'Opened manhole'));
    openManholeEl.title = L('Chui xuống Cống Trước!', 'Drop down into Sewer Front!');
    openManholeEl.innerHTML = `
      <svg viewBox="0 0 150 64" xmlns="http://www.w3.org/2000/svg">
        <!-- Nắp cống lật sang một bên -->
        <ellipse cx="122" cy="40" rx="28" ry="10" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="122" cy="40" rx="19" ry="6" fill="none" stroke="#1e293b" stroke-width="1.8" />
        <!-- Miệng hố cống tối sâu -->
        <ellipse cx="56" cy="36" rx="48" ry="16" fill="#334155" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="56" cy="36" rx="41" ry="13" fill="#020617" />
        <!-- Bậc thang vàng thò lên -->
        <path d="M40 28 L40 44 M72 28 L72 44 M40 34 L72 34 M40 41 L72 41" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" />
      </svg>
    `;
    ctx.overlay(openManholeEl);

    const wallNoteEl = document.createElement('div');
    wallNoteEl.id = 'm61-wall-note';
    wallNoteEl.setAttribute('role', 'button');
    wallNoteEl.setAttribute('aria-label', L('Giấy note mật mã cửa hầm', 'Sewer bunker passcode note'));
    wallNoteEl.title = L('Bấm để xem kỹ mật mã!', 'Click to inspect passcode!');
    wallNoteEl.innerHTML = `
      <span class="m61-note-label">${L('MÃ KHO:', 'PIN:')}</span>
      <span class="m61-note-pin">${sewerPin}</span>
    `;
    ctx.overlay(wallNoteEl);

    const syncOverlays = () => {
      if (currentScene === 'school_back' && manholeOpened) {
        const p = worldToStage(stageEl, 534, 596);
        openManholeEl.style.left = `${Math.round(p.x)}px`;
        openManholeEl.style.top = `${Math.round(p.y)}px`;
        openManholeEl.style.width = `${Math.round(150 * p.scale)}px`;
        openManholeEl.style.height = `${Math.round(64 * p.scale)}px`;
        openManholeEl.style.display = 'block';
      } else {
        openManholeEl.style.display = 'none';
      }

      if (currentScene === 'sewer_back') {
        const p = worldToStage(stageEl, 540, 310);
        wallNoteEl.style.left = `${Math.round(p.x)}px`;
        wallNoteEl.style.top = `${Math.round(p.y)}px`;
        wallNoteEl.style.display = 'block';
      } else {
        wallNoteEl.style.display = 'none';
      }
    };

    observeStageLayout(ctx, syncOverlays);

    // ---------------------------------------------------------------------
    // MODAL BÀN PHÍM 4 SỐ MỞ CỬA NHÀ KHO TRƯỜNG
    // ---------------------------------------------------------------------
    const keypadModal = createModal(ctx, {
      id: 'm61-keypad-modal',
      title: L('🔐 KHÓA SỐ CỬA NGẦM • NHÀ KHO', '🔐 BUNKER KEYPAD • WAREHOUSE'),
      bodyHtml: `
        <div class="m61-pin-screen" id="m61-pin-screen">----</div>
        <div style="font-size:0.82rem;color:#475569;font-weight:700;margin-top:6px;text-align:center;">
          ${L('Nhập mật khẩu 4 chữ số để mở Cửa Ngầm vào Nhà Kho Trường:', 'Enter the 4-digit passcode to unlock the School Warehouse door:')}
        </div>
        <div class="m61-keypad-grid">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map(n => `<button type="button" class="m61-key-btn" data-key="${n}">${n}</button>`)
            .join('')}
          <button type="button" class="m61-key-btn is-clear" data-key="C">${L('Xóa', 'CLR')}</button>
          <button type="button" class="m61-key-btn" data-key="0">0</button>
          <button type="button" class="m61-key-btn is-ok" data-key="OK">OK</button>
        </div>
      `,
      closeOnBackdrop: true
    });
    const pinScreenEl = keypadModal.bodyEl.querySelector('#m61-pin-screen');

    const renderPinScreen = () => {
      pinScreenEl.textContent = keypadInput.padEnd(4, '-');
    };

    const winViaWarehouse = () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      navBtn.el.style.display = 'none';
      sfx.win();
      teo.setMood(
        'troll',
        L(
          `ĐÚNG MÃ ${sewerPin} RỒI!! Cửa Nhà Kho Trường mở rồi — lượn thẳng vào trường thôi!! 🤡🚪`,
          `BINGO ${sewerPin}!! School Warehouse door is open—sneaking right inside!! 🤡🚪`
        )
      );
      ctx.run(async () => {
        await ctx.wait(550);
        await teo.moveTo({ left: '76%', bottom: '28.5%', duration: 950 });
        await teo.fadeOut(450);
        ctx.win(
          L('🎉 LÉN VÀO NHÀ KHO TRƯỜNG!', '🎉 SNUCK INTO SCHOOL WAREHOUSE!'),
          L(
            `Mượn xà beng Bác Bảo Vệ cạy nắp cống, nhảy khúc gỗ qua Cống Sau lấy mật mã ${sewerPin} rồi mở cửa ngầm chui thẳng vào Nhà Kho Trường! 🕳️🛠️🤡`,
            `Borrowed the Guard’s crowbar to pry open the manhole, hopped logs to Sewer Back for PIN ${sewerPin}, and snuck straight into the School Warehouse! 🕳️🛠️🤡`
          )
        );
      });
    };

    const submitPasscode = () => {
      if (keypadInput.length < 4) {
        sfx.clock();
        return;
      }
      if (keypadInput !== sewerPin) {
        sfx.zap();
        ctx.shakeStage(220);
        keypadInput = '';
        renderPinScreen();
        teo.setMood(
          'panic',
          L(
            'Sai mật mã 4 số rồi!! Nhảy khúc gỗ sang Cống Sau (đối diện cống) đọc tờ giấy note xem mã là gì! 🔐❌',
            'Wrong 4-digit code!! Hop across the logs to Sewer Back to read the sticky note! 🔐❌'
          )
        );
        return;
      }

      keypadModal.close();
      sewerFrontState.doorOpen = true;
      ctx.scene.setState('doorOpen', true);
      sfx.combine();
      winViaWarehouse();
    };

    const handleKeypadKey = key => {
      if (ctx.isFinished() || sewerFrontState.doorOpen) return;
      if (key === 'C') {
        sfx.click();
        keypadInput = '';
        renderPinScreen();
        return;
      }
      if (key === 'BACK') {
        if (keypadInput.length > 0) {
          sfx.click();
          keypadInput = keypadInput.slice(0, -1);
          renderPinScreen();
        }
        return;
      }
      if (key === 'OK') {
        submitPasscode();
        return;
      }
      if (/^[0-9]$/.test(key) && keypadInput.length < 4) {
        sfx.blip();
        keypadInput += key;
        renderPinScreen();
      }
    };

    keypadModal.bodyEl.querySelectorAll('.m61-key-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        handleKeypadKey(btn.dataset.key);
      });
    });

    ctx.on(window, 'keydown', e => {
      if (!keypadModal.isOpen() || ctx.isFinished()) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleKeypadKey(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKeypadKey('BACK');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleKeypadKey('OK');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        keypadModal.close();
      }
    });

    // ---------------------------------------------------------------------
    // NÚT CHUYỂN CẢNH
    // ---------------------------------------------------------------------
    const navBtn = createSceneSwitchBtn(ctx, {
      initialText: L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'),
      onClick: () => {
        if (sewerCrossingCtrl.isActive() || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') {
          enterSchoolBack();
        } else if (currentScene === 'school_back') {
          enterSchoolFront();
        } else if (currentScene === 'sewer_front') {
          startCrossing('to_back');
        } else if (currentScene === 'sewer_back') {
          startCrossing('to_front');
        }
      }
    });

    const syncUI = () => {
      if (currentScene === 'sewer_crossing') {
        navBtn.el.style.display = 'none';
        navBtn.el.classList.remove('is-sewer-nav');
        teo.setVisible(false);
        principal.setVisible(false);
        guard.setVisible(false);
        syncOverlays();
        return;
      }

      navBtn.el.style.display = 'block';
      teo.setVisible(true);

      const isSewer = currentScene === 'sewer_front' || currentScene === 'sewer_back';
      navBtn.el.classList.toggle('is-sewer-nav', isSewer);

      if (currentScene === 'school_front') {
        navBtn.setState(L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'), { right: true });
        principal.setVisible(true);
        guard.setVisible(true);
        teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      } else if (currentScene === 'school_back') {
        navBtn.setState(L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate'), { left: true });
        principal.setVisible(false);
        guard.setVisible(false);
        teo.setPos({ left: '24%', bottom: '13%', zIndex: 10 });
      } else if (currentScene === 'sewer_front') {
        navBtn.setState(L('⬇️ Nhảy Gỗ Sang Cống Sau', '⬇️ Hop Logs to Sewer Back'), { right: true });
        principal.setVisible(false);
        guard.setVisible(false);
        teo.setPos({ left: '24%', bottom: '25%', zIndex: 10 });
      } else if (currentScene === 'sewer_back') {
        navBtn.setState(L('⬆️ Nhảy Gỗ Về Cống Trước', '⬆️ Hop Logs to Sewer Front'), { left: true });
        principal.setVisible(false);
        guard.setVisible(false);
        teo.setPos({ left: '32%', bottom: '24%', zIndex: 10 });
      }

      syncOverlays();
    };

    // ---------------------------------------------------------------------
    // CÁC HÀM THUA CHUNG (BẪY TROLL)
    // ---------------------------------------------------------------------
    const triggerElectricFail = (titleVi, titleEn, descVi, descEn) => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(360);
      teo.setMood('cry', L('Á Á GIẬT TUNG TÓC RỒI!! ⚡😵', 'AAAH FRIED TO A CRISP!! ⚡😵'));
      ctx.run(async () => {
        await ctx.wait(720);
        ctx.lose(L(titleVi, titleEn), L(descVi, descEn));
      });
    };

    const triggerCrowbarCaughtFail = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(340);
      if (currentScene === 'school_back') {
        principal.setVisible(true);
        principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
      }
      principal.setMood(
        'rage',
        L(
          'Á À!! DÁM CẦM XÀ BENG CẠY CỔNG TRƯỜNG HẢ TÈO?! VÀO PHÒNG HỘI ĐỒNG NGAY!! 📏🔥',
          'CAUGHT RED-HANDED!! PRYING THE SCHOOL GATE WITH A CROWBAR?! PRINCIPAL’S OFFICE NOW!! 📏🔥'
        ),
        { autoHide: false }
      );
      teo.setMood('cry', L('Huhu lỡ tay cạy cổng sắt rồi!! 😭', 'Waaah I pried the wrong iron!! 😭'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('🔨 PHÁ HOẠI TÀI SẢN TRƯỜNG!', '🔨 SCHOOL VANDALISM!'),
          L(
            'Cầm xà beng cạy thẳng cổng sắt trường — Thầy Hiệu Trưởng mời phụ huynh ngay lập tức! 🤡📏',
            'Prying open the school’s iron gate with a crowbar—instant parent conference! 🤡📏'
          )
        );
      });
    };

    // ---------------------------------------------------------------------
    // GẮN HOTSPOT TỪNG CẢNH
    // ---------------------------------------------------------------------
    // Guard & Principal dùng chung instance, ràng buộc hành vi theo scene
    guard.onClick(
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return;
        if (borrowedCrowbar) {
          guard.say(
            L(
              '... (Vô tri) Cầm cây xà beng rồi thì đi chỗ khác nghịch đi cháu 🗿',
              '... (Blank) You already took the crowbar—go mess around elsewhere, kid 🗿'
            )
          );
          return;
        }
        borrowedCrowbar = true;
        sfx.pickup();
        inventory.add({
          id: 'xa_beng',
          name: L('Cây Xà Beng', 'Crowbar'),
          icon: '🛠️',
          desc: L(
            'Xà beng sắt Bác Bảo Vệ cho mượn — dùng để cạy mấy thứ nặng trịch (đừng cạy cổng trường nha!).',
            'Iron crowbar lent by the Guard—great for prying heavy lids (don’t pry the school gate!).'
          )
        });
        guard.setMood(
          'stare',
          L(
            '... (Vô tri) Góc bốt có cây xà beng dư nè, cầm đi... mà đừng cạy cổng trước mặt Thầy đó 🗿🛠️',
            '... (Blank) Spare crowbar by my booth, take it... just don’t pry the gate in front of the Boss 🗿🛠️'
          )
        );
        teo.setMood(
          'troll',
          L(
            'Mượn được 🛠️ Cây Xà Beng rồi!! Chỗ nào khóa hay kẹt thì ra thử sức liền 🤡🛠️',
            'Borrowed a 🛠️ Crowbar!! Time to find something heavy to pry open 🤡🛠️'
          )
        );
      },
      { allowWithItem: true }
    );

    principal.onClick(
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return;
        sfx.click();
        principal.setMood(
          'strict',
          L(
            'Đứng đây canh từng giây! Trừ khi em độn thổ chui dưới đất lên chứ miễn vô lớp nha Tèo 📏',
            'Guarding every second! Unless you tunnel underground, forget getting into class today, Tèo 📏'
          )
        );
      },
      { allowWithItem: true }
    );

    principal.onUse(
      'xa_beng',
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return false;
        triggerCrowbarCaughtFail();
        return false;
      },
      { consume: false }
    );

    const bindSchoolFrontHotspots = () => {
      const s = ctx.scene;
      s.setState('gateOpen', false);

      s.hotspot('#gate-doors').onClick(() => {
        triggerElectricFail(
          '⚡ CỔNG ĐIỆN 220V!',
          '⚡ 220V ELECTRIFIED GATE!',
          'Thầy đã dặn Cổng Trước khóa điện 220V rồi mà vẫn thò tay vô thử 🤡⚡',
          'The Principal literally told you the Front Gate is 220V live—still touched it anyway 🤡⚡'
        );
      });

      s.hotspot('#gate-lock').onClick(() => {
        triggerElectricFail(
          '⚡ KHÓA CỔNG 220V!',
          '⚡ 220V GATE LOCK!',
          'Ổ khóa Cổng Trước nối thẳng nguồn 220V, đụng vô là dựng tóc ngược! ⚡',
          'Front Gate padlock is wired straight to 220V—instant spiked hair! ⚡'
        );
      });

      s.hotspot('#gate-doors').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });
      s.hotspot('#gate-lock').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });

      s.hotspot('#iced-tea').onClick(
        () => {
          sfx.click();
          guard.say(L('Ly nhựa không đó cháu, trà đá bác uống cạn từ 6h sáng rồi 🗿', 'Empty plastic cup, kiddo—drank all the iced tea at 6 AM 🗿'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#trash-can').onClick(
        () => {
          sfx.click();
          teo.say(L('Thùng rác sạch trơn, không có xiên bẩn hay đồ chơi nào hết 🗑️', 'Trash can is spotless—no skewers or gadgets today 🗑️'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#rules-board').onClick(
        () => {
          sfx.click();
          teo.say(L('"Tiên học lễ - Hậu học văn - Cấm cạy cổng trường bằng xà beng!" 📜', '"Manners first—no prying school gates with crowbars!" 📜'));
        },
        { allowWithItem: true }
      );
    };

    const bindSchoolBackHotspots = () => {
      const s = ctx.scene;
      s.setState('gateOpen', false);
      s.hotspot('#back-manhole').setVisible(!manholeOpened);

      s.hotspot('#gate-doors').onClick(() => {
        sfx.click();
        teo.say(L('Cổng sau Inox khóa 3 lớp cứng ngắc rồi! Ngó thử quanh mặt đất xem sao 👀', 'Back Gate is triple-locked! Let’s check around the ground instead 👀'));
      });

      s.hotspot('#gate-lock').onClick(() => {
        sfx.click();
        teo.say(L('Ổ khóa Inox to như bắp tay, tay không mở không nổi đâu!', 'Huge stainless padlock—no opening that bare-handed!'));
      });

      s.hotspot('#gate-doors').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });
      s.hotspot('#gate-lock').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });

      s.hotspot('#left-wall').onClick(
        () => {
          sfx.click();
          teo.say(L('Biển ghi "CÓ CHÓ DỮ... CHẮC VẬY" nên thôi không dám trèo đâu 🐕', 'Sign says "BEWARE OF DOG... PROBABLY"—not climbing that wall 🐕'));
        },
        { allowWithItem: true }
      );

      const handleManholeClick = () => {
        if (manholeOpened) {
          sfx.click();
          enterSewerFront();
          return;
        }
        sfx.click();
        teo.setMood(
          'confused',
          L(
            'Nắp cống gang nặng trịch kẹt cứng ngắc! Phải kiếm cây gì cứng cứng (như Xà Beng) mới bẩy lên được 🛠️',
            'This cast-iron manhole is jammed tight! Need something sturdy like a Crowbar to pry it open 🛠️'
          )
        );
      };

      s.hotspot('#back-manhole').onClick(handleManholeClick);
      s.hotspot('#back-manhole').onUse(
        'xa_beng',
        () => {
          if (manholeOpened) {
            enterSewerFront();
            return false;
          }
          manholeOpened = true;
          s.hotspot('#back-manhole').setVisible(false);
          sfx.combine();
          ctx.shakeStage(220);
          syncOverlays();
          teo.setMood(
            'troll',
            L(
              'CẠCH!! Cạy bật nắp cống rồi!! Bấm vô hố cống tối om này để chui xuống thôi 🕳️🤡',
              'CRACK!! Pried open the manhole!! Click the open shaft to climb down 🕳️🤡'
            )
          );
          return true; // tiêu hao xà beng sau khi cạy xong
        },
        { consume: true }
      );
    };

    ctx.on(openManholeEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_back' || ctx.isFinished() || !manholeOpened) return;
      sfx.click();
      enterSewerFront();
    });

    const bindSewerFrontHotspots = () => {
      const s = ctx.scene;
      s.setState('lightOn', sewerFrontState.lightOn);
      s.setState('valveOpen', sewerFrontState.valveOpen);
      s.setState('ratPeeking', sewerFrontState.ratPeeking);
      s.setState('doorOpen', sewerFrontState.doorOpen);

      s.hotspot('#sewer-lamp').onClick(() => {
        sewerFrontState.lightOn = !sewerFrontState.lightOn;
        s.setState('lightOn', sewerFrontState.lightOn);
        sfx.click();
        teo.say(
          sewerFrontState.lightOn
            ? L('Bật đèn lên sáng hẳn ra 💡', 'Lights back on—much better 💡')
            : L('Tắt đèn tối thui luôn — nhảy khúc gỗ cẩn thận hụt chân nha 🌑', 'Lights out—watch your step in the dark 🌑')
        );
      });

      s.hotspot('#sewer-valve').onClick(() => {
        sewerFrontState.valveOpen = !sewerFrontState.valveOpen;
        s.setState('valveOpen', sewerFrontState.valveOpen);
        sfx.blip();
        teo.say(
          sewerFrontState.valveOpen
            ? L('Úi vặn nhầm van xả rồi! Nước chảy xiết x1.45 luôn 🌊😱', 'Oops opened the discharge valve! Current speed x1.45 now 🌊😱')
            : L('Khóa van lại cho nước êm rồi!', 'Closed the valve—current calmed back down!')
        );
      });

      s.hotspot('#sewer-rat-hole').onClick(() => {
        sewerFrontState.ratPeeking = !sewerFrontState.ratPeeking;
        s.setState('ratPeeking', sewerFrontState.ratPeeking);
        sfx.blip();
        teo.say(
          sewerFrontState.ratPeeking
            ? L('Con chuột thò đầu ra hóng: "Mật khẩu dán bên kia kênh nước kìa chít chít!" 🐀', 'Rat peeks out: "Passcode is taped across the canal, squeak!" 🐀')
            : L('Chuột chui tọt vô hang rồi!', 'Rat ducked back into its hole!')
        );
      });

      s.hotspot('#sewer-sign').onClick(() => {
        sfx.click();
        teo.say(L('"Cấm bơi — có cá sấu... chắc vậy"... thôi nhảy khúc gỗ cho lành 🐊', '"No swimming — crocodiles... probably"... let’s stick to jumping logs 🐊'));
      });

      s.hotspot('#sewer-junk-pile').onClick(() => {
        sfx.click();
        teo.say(L('Con vịt cao su vàng nhìn vô tri giống y Bác Bảo Vệ trên kia 🐥🗿', 'Rubber duck has the exact same deadpan stare as the Guard upstairs 🐥🗿'));
      });

      s.hotspot('#sewer-floating-log').onClick(() => {
        sfx.click();
        startCrossing('to_back');
      });

      const openKeypad = () => {
        if (sewerFrontState.doorOpen) {
          teo.say(L('Cửa Nhà Kho Trường mở rồi, bấm thẳng vô cửa để vào trường luôn! 🚪', 'Warehouse door is already open—click the doorway to sneak in! 🚪'));
          return;
        }
        sfx.click();
        keypadInput = '';
        renderPinScreen();
        keypadModal.open();
      };

      s.hotspot('#sewer-door-keypad').onClick(openKeypad);

      s.hotspot('#sewer-steel-door').onClick(() => {
        if (!sewerFrontState.doorOpen) {
          sfx.click();
          teo.setMood(
            'confused',
            L(
              'Cửa Ngầm vào Nhà Kho Trường khóa mật mã 4 số rồi! Thử nhảy khúc gỗ sang Cống Sau (đối diện cống) tìm mã xem 🔐🪵',
              'School Warehouse door requires a 4-digit PIN! Try hopping logs across to Sewer Back to find the code 🔐🪵'
            )
          );
          return;
        }
        winViaWarehouse();
      });

      s.hotspot('#sewer-ladder').onClick(() => {
        sfx.click();
        enterSchoolBack();
      });
    };

    const bindSewerBackHotspots = () => {
      const s = ctx.scene;
      s.setState('lightOn', sewerBackState.lightOn);
      s.setState('maintenanceActive', sewerBackState.maintenanceActive);

      s.hotspot('#sewer-direction-sign').onClick(() => {
        sfx.click();
        teo.say(
          L(
            'Có mảnh giấy note vàng dán ngay dưới biển chỉ hướng kìa!! 👀📝',
            'Hey, there’s a yellow sticky note taped right below the signpost!! 👀📝'
          )
        );
      });

      s.hotspot('#sewer-maintenance-block').onClick(() => {
        sfx.click();
        teo.say(L('Lối lên Phố Đối Diện đang bảo trì rồi — đọc mã số xong quay về Cống Trước thôi! 🚧', 'Way up to Opposite Street is under maintenance—grab the PIN and head back! 🚧'));
      });

      s.hotspot('#sewer-up-ladder').onClick(() => {
        sfx.click();
        teo.say(L('Rào bảo trì chặn cứng thang rồi! Quay lại cửa ngầm ở Cống Trước đi 🚧', 'Ladder is blocked by maintenance barriers! Head back to Sewer Front 🚧'));
      });
    };

    ctx.on(wallNoteEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'sewer_back' || ctx.isFinished()) return;
      foundPin = true;
      sfx.pickup();
      teo.setMood(
        'troll',
        L(
          `Á À!! Giấy note ghi mật mã Nhà Kho Trường là: ${sewerPin}!! Nhảy gỗ về Cống Trước nhập mã liền!! 📝🤡`,
          `AHA!! The sticky note says the Warehouse passcode is: ${sewerPin}!! Hop back to Sewer Front and enter it!! 📝🤡`
        )
      );
    });

    function enterSchoolFront() {
      currentScene = 'school_front';
      ctx.setScene('school_front');
      bindSchoolFrontHotspots();
      syncUI();
    }

    function enterSchoolBack() {
      currentScene = 'school_back';
      ctx.setScene('school_back');
      bindSchoolBackHotspots();
      syncUI();
    }

    function enterSewerFront() {
      currentScene = 'sewer_front';
      ctx.setScene('sewer_front');
      bindSewerFrontHotspots();
      syncUI();
    }

    function enterSewerBack() {
      currentScene = 'sewer_back';
      ctx.setScene('sewer_back');
      bindSewerBackHotspots();
      syncUI();
      if (!foundPin) {
        teo.setMood(
          'confused',
          L(
            'Sang tới Cống Sau rồi! Để ý trên tường xem có mảnh giấy ghi mật mã cửa hầm không nào 👀📝',
            'Made it to Sewer Back! Look around the wall for any note with the bunker passcode 👀📝'
          )
        );
      }
    }

    function startCrossing(direction) {
      currentScene = 'sewer_crossing';
      syncUI();
      sewerCrossingCtrl.start({
        direction,
        fastCurrent: sewerFrontState.valveOpen,
        darkMode: !sewerFrontState.lightOn,
        onBeforeStart: () => {
          teo.setVisible(false);
        },
        onBack: dir => {
          sewerCrossingCtrl.hideUI();
          if (dir === 'to_back') {
            enterSewerFront();
          } else {
            enterSewerBack();
          }
        },
        onSuccess: dir => {
          sewerCrossingCtrl.hideUI();
          if (dir === 'to_back') {
            enterSewerBack();
          } else {
            enterSewerFront();
          }
        }
      });
    }

    bindSchoolFrontHotspots();
    syncUI();
  }
};
