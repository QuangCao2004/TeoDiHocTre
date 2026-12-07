import { createSewerCrossingController } from '../../assets/sewerCrossingGame.js';
import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createModal, createSceneSwitchBtn } from '../../shared/ui.js';

export const level62 = {
  id: 'level_62',
  styles: [new URL('./level62.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 62: Đường Cũ Ta Đi',
    en: 'Level 62: The Usual Route'
  },
  hint: {
    vi: 'Hôm nay Thầy lại khóa cứng cả Cổng Trước lẫn Cổng Sau rồi! Xuống cống kiếm mật mã như hôm qua thử xem? 🕳️🔐',
    en: 'Both gates are locked tight again today! Head down into the sewer for the passcode like yesterday? 🕳️🔐'
  },
  hints: [
    {
      vi: 'Cứ mượn 🛠️ Cây Xà Beng của Bác Bảo Vệ sang Cổng Sau cạy Nắp Cống (#back-manhole) rồi chui xuống Cống Trước. Nhưng KHOAN nhảy khúc gỗ sang Cống Sau kẻo bị tông bay màu đó!',
      en: 'Borrow the Guard’s 🛠️ Crowbar, pry open the Manhole (#back-manhole) at the Back Gate and drop into Sewer Front. Just DO NOT try to hop logs across the canal!'
    },
    {
      vi: 'Ở Cống Trước, đừng thèm quan tâm cái Bảng Mã hay Cửa Thép nữa! Hãy để ý con vật đang thò đầu trong Hang Chuột (#sewer-rat-hole) và bấm vào nó!',
      en: 'In Sewer Front, ignore the Keypad and Steel Door completely! Look at the little critter peeking out of the Rat Hole (#sewer-rat-hole) and click it!'
    },
    {
      text: {
        vi: '1) Mượn 🛠️ Xà Beng từ Bác Bảo Vệ ở Cổng Trước.\n2) Sang Cổng Sau cạy #back-manhole rồi chui xuống Cống Trước.\n3) Bấm vào Hang Chuột (#sewer-rat-hole) cho chuột chạy lên cắn đứt dây điện Cổng Sau.\n4) Leo thang (#sewer-ladder) lên lại Cổng Sau — cổng đã mở toang, bấm vào để vào lớp!',
        en: '1) Borrow 🛠️ Crowbar from the Guard at Front Gate.\n2) Go to Back Gate, pry #back-manhole and drop down.\n3) Click the Rat Hole (#sewer-rat-hole) so the rat chews the Back Gate power cable.\n4) Climb back up (#sewer-ladder)—the Back Gate is wide open!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.currentScene === 'sewer_crossing') {
          return [{ el: '#sewer-crossing-hud', label: ctx.L('😱 Quay lại Cống Trước mau!!', '😱 Go back to Sewer Front!!') }];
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

        if (!s.backGateOpen) {
          if (s.currentScene === 'school_back') {
            return [{ el: '#m62-open-manhole', label: ctx.L('Chui xuống Cống Trước!', 'Climb into Sewer Front!') }];
          }
          if (s.currentScene === 'school_front') {
            return [{ el: '#scene-switch-btn', label: ctx.L('Sang Cổng Sau!', 'Go to Back Gate!') }];
          }
          return [{ el: '#sewer-rat-hole', label: ctx.L('3️⃣ Bấm vào Hang Chuột!!', '3️⃣ Click the Rat Hole!!') }];
        }

        if (s.currentScene === 'sewer_front') {
          return [{ el: '#sewer-ladder', label: ctx.L('4️⃣ Leo thang lên Cổng Sau!', '4️⃣ Climb up to Back Gate!') }];
        }
        if (s.currentScene === 'school_front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Sang Cổng Sau!', '4️⃣ Go to Back Gate!') }];
        }
        return [{ el: '#m62-open-gate-zone', label: ctx.L('4️⃣ Chui qua Cổng Sau vào trường!', '4️⃣ Walk through open Back Gate!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Nay lại khóa cổng nữa rồi hả... thôi đừng làm phiền bác.',
        en: '... (Blank) Gates locked again today... just leave me in peace.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: {
        vi: 'Hehe tưởng gì, bài cũ soạn lại như Màn 61 chứ gì!! Chuẩn bị mượn xà beng xuống cống thôi 🤡',
        en: 'Hehe easy, same old Level 61 playbook!! Time to grab the crowbar and hit the sewer 🤡'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Cổng Trước vẫn 220V và Thầy vẫn đứng đây canh từng giây nha Tèo! Cổng Sau cũng khóa cứng rồi 📏',
        en: 'Front Gate is still 220V and I’m guarding every second, Tèo! Back Gate is locked tight too 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');
    const sewerCrossingCtrl = createSewerCrossingController(ctx);

    let currentScene = 'school_front'; // 'school_front' | 'school_back' | 'sewer_front' | 'sewer_crossing'
    let borrowedCrowbar = false;
    let manholeOpened = false;
    let backGateOpen = false;
    let keypadInput = '';

    const sewerFrontState = {
      lightOn: true,
      valveOpen: false,
      ratPeeking: true,
      doorOpen: false
    };

    ctx.state.getHintState = () => ({
      currentScene,
      guardEl: guard.el,
      manholeOpened,
      backGateOpen
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 4, 06/05/20XX', 'Wed, 06/05/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Nắp cống đã cạy mở & Vùng bấm Cổng Sau mở toang
    // ---------------------------------------------------------------------
    const openManholeEl = document.createElement('div');
    openManholeEl.id = 'm62-open-manhole';
    openManholeEl.setAttribute('role', 'button');
    openManholeEl.setAttribute('aria-label', L('Hố cống đã mở', 'Opened manhole'));
    openManholeEl.title = L('Chui xuống Cống Trước!', 'Drop down into Sewer Front!');
    openManholeEl.innerHTML = `
      <svg viewBox="0 0 150 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="122" cy="40" rx="28" ry="10" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="122" cy="40" rx="19" ry="6" fill="none" stroke="#1e293b" stroke-width="1.8" />
        <ellipse cx="56" cy="36" rx="48" ry="16" fill="#334155" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="56" cy="36" rx="41" ry="13" fill="#020617" />
        <path d="M40 28 L40 44 M72 28 L72 44 M40 34 L72 34 M40 41 L72 41" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" />
      </svg>
    `;
    ctx.overlay(openManholeEl);

    const openGateZoneEl = document.createElement('div');
    openGateZoneEl.id = 'm62-open-gate-zone';
    openGateZoneEl.setAttribute('role', 'button');
    openGateZoneEl.setAttribute('aria-label', L('Cổng sau đã mở toang', 'Wide open back gate'));
    openGateZoneEl.title = L('Chui qua Cổng Sau vào trường!', 'Walk through the open Back Gate!');
    ctx.overlay(openGateZoneEl);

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

      if (currentScene === 'school_back' && backGateOpen) {
        const p = worldToStage(stageEl, 790, 352);
        openGateZoneEl.style.left = `${Math.round(p.x)}px`;
        openGateZoneEl.style.top = `${Math.round(p.y)}px`;
        openGateZoneEl.style.width = `${Math.round(200 * p.scale)}px`;
        openGateZoneEl.style.height = `${Math.round(188 * p.scale)}px`;
        openGateZoneEl.style.display = 'block';
      } else {
        openGateZoneEl.style.display = 'none';
      }
    };

    observeStageLayout(ctx, syncOverlays);

    // ---------------------------------------------------------------------
    // MODAL BÀN PHÍM MỒI BẪY OVERTHINK
    // ---------------------------------------------------------------------
    const keypadModal = createModal(ctx, {
      id: 'm62-keypad-modal',
      title: L('🔐 KHÓA SỐ CỬA NGẦM • NHÀ KHO', '🔐 BUNKER KEYPAD • WAREHOUSE'),
      bodyHtml: `
        <div class="m62-pin-screen" id="m62-pin-screen">----</div>
        <div style="font-size:0.82rem;color:#475569;font-weight:700;margin-top:6px;text-align:center;">
          ${L('Nhập mật khẩu 4 chữ số mới (chắc lại dán ở đối diện cống? 🤡):', 'Enter today’s new 4-digit code (probably taped across the canal again? 🤡):')}
        </div>
        <div class="m62-keypad-grid">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
            .map(n => `<button type="button" class="m62-key-btn" data-key="${n}">${n}</button>`)
            .join('')}
          <button type="button" class="m62-key-btn is-clear" data-key="C">${L('Xóa', 'CLR')}</button>
          <button type="button" class="m62-key-btn" data-key="0">0</button>
          <button type="button" class="m62-key-btn is-ok" data-key="OK">OK</button>
        </div>
      `,
      closeOnBackdrop: true
    });
    const pinScreenEl = keypadModal.bodyEl.querySelector('#m62-pin-screen');

    const renderPinScreen = () => {
      pinScreenEl.textContent = keypadInput.padEnd(4, '-');
    };

    const handleKeypadKey = key => {
      if (ctx.isFinished()) return;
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
        if (keypadInput.length < 4) {
          sfx.clock();
          return;
        }
        sfx.zap();
        ctx.shakeStage(200);
        keypadInput = '';
        renderPinScreen();
        teo.setMood(
          'confused',
          L(
            'Sai mã rồi! Hay là thử nhảy khúc gỗ sang Cống Sau tìm mã như Màn 61 xem... 🤔🪵',
            'Wrong code! Maybe try hopping logs to Sewer Back like Level 61... 🤔🪵'
          )
        );
        return;
      }
      if (/^[0-9]$/.test(key) && keypadInput.length < 4) {
        sfx.blip();
        keypadInput += key;
        renderPinScreen();
      }
    };

    keypadModal.bodyEl.querySelectorAll('.m62-key-btn').forEach(btn => {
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
          startCrossingTrap();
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
      navBtn.el.classList.toggle('is-sewer-nav', currentScene === 'sewer_front');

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
      }

      syncOverlays();
    };

    // ---------------------------------------------------------------------
    // CÁC HÀM THUA & THẮNG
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

    const winThroughBackGate = () => {
      if (ctx.isFinished() || !backGateOpen) return;
      ctx.finish();
      navBtn.el.style.display = 'none';
      sfx.win();
      teo.setMood(
        'troll',
        L(
          'Cổng Sau mở toang rồi!! Cảm ơn anh Chuột Cống, Tèo vô lớp trước đây 🤡🎉',
          'Back Gate is wide open!! Thanks Mr. Sewer Rat, heading into class 🤡🎉'
        )
      );
      ctx.run(async () => {
        await ctx.wait(450);
        await teo.moveTo({ left: '64%', bottom: '24%', duration: 850 });
        await teo.fadeOut(420);
        ctx.win(
          L('🐀 CHUỘT CẮN DÂY ĐIỆN!', '🐀 RAT CHEWED THE CABLE!'),
          L(
            'Không thèm overthink nhảy qua cống làm gì — chỉ cần bấm con chuột dưới cống cắn đứt dây điện là Cổng Sau tự mở toang luôn! 🤡⚡',
            'Skipped overthinking the sewer crossing—one tap on the sewer rat chewed the power cable and popped the Back Gate wide open! 🤡⚡'
          )
        );
      });
    };

    // ---------------------------------------------------------------------
    // HOTSPOTS
    // ---------------------------------------------------------------------
    guard.onClick(
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return;
        if (borrowedCrowbar) {
          guard.say(
            L(
              '... (Vô tri) Cầm cây xà beng rồi thì xuống cống đi... mà đừng có đi qua giữa cống nha 🗿',
              '... (Blank) You got the crowbar—just watch out in the middle of the sewer 🗿'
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
            'Xà beng sắt Bác Bảo Vệ cho mượn — dùng để cạy nắp cống sau trường.',
            'Iron crowbar lent by the Guard—use it to pry open the Back Gate manhole.'
          )
        });
        guard.setMood(
          'stare',
          L(
            '... (Vô tri) Xà beng đây nè... nay dưới cống coi chừng có biến đó cháu 🗿🛠️',
            '... (Blank) Here’s the crowbar... watch your step down in the sewer today, kid 🗿🛠️'
          )
        );
        teo.setMood(
          'troll',
          L(
            'Hehe lấy được 🛠️ Xà Beng rồi! Y bài Màn 61 thẳng tiến Cổng Sau cạy nắp cống thôi 🤡🛠️',
            'Hehe got the 🛠️ Crowbar! Same Level 61 strat—let’s pry open the Back Gate manhole 🤡🛠️'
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
            'Cổng Trước có điện 220V và thầy canh sát ván luôn! Đừng mơ qua được cửa này nha Tèo 📏⚡',
            'Front Gate is 220V live and I’m watching every second! Don’t even think about it, Tèo 📏⚡'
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
          'Thầy Hiệu Trưởng đang canh và cổng vẫn có điện 220V giật cháy tóc đó Tèo 🤡⚡',
          'The Principal is guarding and the Front Gate is still wired to 220V 🤡⚡'
        );
      });

      s.hotspot('#gate-lock').onClick(() => {
        triggerElectricFail(
          '⚡ KHÓA CỔNG 220V!',
          '⚡ 220V GATE LOCK!',
          'Ổ khóa Cổng Trước vẫn giật 220V không chừa phát nào! ⚡',
          'Front Gate padlock still shocks at 220V! ⚡'
        );
      });

      s.hotspot('#gate-doors').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });
      s.hotspot('#gate-lock').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });

      s.hotspot('#iced-tea').onClick(
        () => {
          sfx.click();
          guard.say(L('Ly rỗng rồi cháu ơi, đừng nhìn nữa 🗿', 'Empty cup, kid—nothing in there 🗿'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#trash-can').onClick(
        () => {
          sfx.click();
          teo.say(L('Thùng rác trống trơn không có gì hết 🗑️', 'Trash can is completely empty 🗑️'));
        },
        { allowWithItem: true }
      );
    };

    const bindSchoolBackHotspots = () => {
      const s = ctx.scene;
      s.setState('gateOpen', backGateOpen);
      s.hotspot('#back-manhole').setVisible(!manholeOpened);

      s.hotspot('#gate-doors').onClick(() => {
        if (backGateOpen) {
          winThroughBackGate();
          return;
        }
        sfx.click();
        teo.say(L('Cổng Sau khóa Inox kết nối dây điện tự động cứng ngắc rồi! 🔒', 'Back Gate is locked tight by an electric bolt! 🔒'));
      });

      s.hotspot('#gate-lock').onClick(() => {
        if (backGateOpen) return;
        sfx.click();
        teo.say(L('Ổ khóa điện từ Cổng Sau nối dây xuống tận dưới cống luôn... ⚡', 'This electric lock’s power cable runs all the way down into the sewer... ⚡'));
      });

      s.hotspot('#gate-doors').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });
      s.hotspot('#gate-lock').onUse('xa_beng', triggerCrowbarCaughtFail, { consume: false });

      s.hotspot('#left-wall').onClick(
        () => {
          sfx.click();
          teo.say(L('Chó dữ sau tường vẫn gầm gừ đó, khỏi trèo! 🐕', 'Guard dog behind the wall is still growling—no climbing! 🐕'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#back-manhole').onClick(() => {
        if (manholeOpened) {
          sfx.click();
          enterSewerFront();
          return;
        }
        sfx.click();
        teo.setMood(
          'confused',
          L(
            'Nắp cống kẹt cứng! Quay lại Cổng Trước mượn 🛠️ Xà Beng của Bác Bảo Vệ cạy lên mới chui xuống được 🛠️',
            'Manhole cover is jammed! Borrow the 🛠️ Crowbar from the Guard at the Front Gate to pry it open 🛠️'
          )
        );
      });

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
              'CẠCH!! Bật nắp cống rồi!! Bấm xuống hố để vào Cống Trước thôi 🕳️🤡',
              'CRACK!! Pried open the manhole!! Click the shaft to drop into Sewer Front 🕳️🤡'
            )
          );
          return true;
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

    ctx.on(openGateZoneEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_back' || ctx.isFinished() || !backGateOpen) return;
      winThroughBackGate();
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
      });

      s.hotspot('#sewer-valve').onClick(() => {
        sewerFrontState.valveOpen = !sewerFrontState.valveOpen;
        s.setState('valveOpen', sewerFrontState.valveOpen);
        sfx.blip();
        teo.say(
          sewerFrontState.valveOpen
            ? L('Xả van nước rồi — dưới kênh chảy xiết hơn đó 🌊', 'Opened the valve—current got faster 🌊')
            : L('Đóng van lại rồi!', 'Closed the valve!')
        );
      });

      // ĐÁP ÁN CHÍNH: Bấm vào con chuột ở Hang Chuột -> Chuột cắn đứt dây điện mở toang Cổng Sau!
      s.hotspot('#sewer-rat-hole').onClick(() => {
        if (backGateOpen) {
          sfx.click();
          teo.say(L('Con chuột chạy lên Cổng Sau cắn đứt dây điện rồi! Leo thang lên kiểm tra lẹ!! 🐀⚡', 'The rat already chewed the Back Gate cable! Climb the ladder to check!! 🐀⚡'));
          return;
        }
        backGateOpen = true;
        sewerFrontState.ratPeeking = false;
        s.setState('ratPeeking', false);
        sfx.zap();
        ctx.shakeStage(280);

        // Chớp đèn cống 1 nhịp cho kịch tính
        s.setState('lightOn', false);
        ctx.run(async () => {
          await ctx.wait(220);
          if (currentScene === 'sewer_front' && !ctx.isFinished()) {
            ctx.scene.setState('lightOn', sewerFrontState.lightOn);
          }
        });

        teo.setMood(
          'troll',
          L(
            'ỦAAA?! Con chuột giật mình phóng tuốt lên ống dây điện cắn đứt cái PHỤT!! Hình như Cổng Sau vừa mở toang rồi!! Leo thang lên xem ngay!! 🐀⚡🚪',
            'WHOA?! The rat bolted up the conduit and chewed the power cable in HALF!! Sounds like the Back Gate just popped wide open!! Climb the ladder now!! 🐀⚡🚪'
          )
        );
      });

      s.hotspot('#sewer-sign').onClick(() => {
        sfx.click();
        teo.say(L('"Cấm bơi — có cá sấu... chắc vậy"... nghe uy tín ghê 🐊🤡', '"No swimming — crocodiles... probably"... sounds super legit 🐊🤡'));
      });

      s.hotspot('#sewer-junk-pile').onClick(() => {
        sfx.click();
        teo.say(L('Vịt cao su vô tri nhìn chằm chằm vào con chuột trong hang kìa... 👀🐥', 'The deadpan rubber duck is staring straight at the rat hole... 👀🐥'));
      });

      s.hotspot('#sewer-floating-log').onClick(() => {
        sfx.click();
        startCrossingTrap();
      });

      s.hotspot('#sewer-door-keypad').onClick(() => {
        sfx.click();
        keypadInput = '';
        renderPinScreen();
        keypadModal.open();
      });

      s.hotspot('#sewer-steel-door').onClick(() => {
        sfx.click();
        teo.setMood(
          'confused',
          L(
            'Cửa Nhà Kho lại đổi mật mã 4 số rồi! Không lẽ lại phải nhảy khúc gỗ sang Cống Sau tìm mã?! 🤔🪵',
            'Warehouse door changed its 4-digit PIN again! Surely we gotta hop logs across to Sewer Back to find it?! 🤔🪵'
          )
        );
      });

      s.hotspot('#sewer-ladder').onClick(() => {
        sfx.click();
        enterSchoolBack();
      });
    };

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
      if (backGateOpen) {
        teo.setMood(
          'troll',
          L(
            'Á ĐÙ!! CỔNG SAU MỞ TOANG THẬT LUÔN KÌA!! Con chuột cống gánh còng lưng!! Bấm vô cổng vào lớp thôi!! 🐀⚡🎉',
            'NO WAY!! THE BACK GATE IS WIDE OPEN!! Sewer Rat MVP!! Click the gate to sneak in!! 🐀⚡🎉'
          )
        );
      }
    }

    function enterSewerFront() {
      currentScene = 'sewer_front';
      ctx.setScene('sewer_front');
      bindSewerFrontHotspots();
      syncUI();
    }

    function startCrossingTrap() {
      currentScene = 'sewer_crossing';
      syncUI();
      sewerCrossingCtrl.start({
        direction: 'to_back',
        fastCurrent: sewerFrontState.valveOpen,
        darkMode: !sewerFrontState.lightOn,
        ninjaLeadAmbush: {
          triggerStep: 3,
          dir: -1,
          speed: 1020,
          speech: L('Đường tắt dưới cống cũng của cô nha!! 🛵💨', 'Sewer shortcut is MY lane too!! 🛵💨'),
          onCrash: () => {
            ctx.lose(
              L('🛵 NINJA LEAD ĐỘN THỔ!!', '🛵 UNDERGROUND NINJA LEAD!!'),
              L(
                'Ai bảo overthink nhảy khúc gỗ qua cống chi! Mới ra tới đảo nghỉ giữa cống thì bị Ninja Lead phóng 100km/h tông bay màu luôn — game troll mà đòi hỏi gì 🤡🛵💨',
                'That’s what you get for overthinking! Reached the middle sewer island only to get T-boned at 100 km/h by an underground Ninja Lead—it’s a troll game, what did you expect 🤡🛵💨'
              )
            );
          }
        },
        onBeforeStart: () => {
          teo.setVisible(false);
        },
        onBack: () => {
          sewerCrossingCtrl.hideUI();
          enterSewerFront();
        },
        onSuccess: () => {
          sewerCrossingCtrl.hideUI();
          enterSewerFront();
        }
      });
    }

    bindSchoolFrontHotspots();
    syncUI();
  }
};
