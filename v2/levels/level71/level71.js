import { createRoadCrossingController } from '../../assets/roadCrossingGame.js';
import { createSewerCrossingController } from '../../assets/sewerCrossingGame.js';
import { getBackdropMetrics, observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createSceneSwitchBtn } from '../../shared/ui.js';
import { buildEmptyCarSvg, OPEN_MANHOLE_SVG, SEWER_MAGNET_SVG } from './level71Assets.js';
import { buildLevel71Hints } from './level71Hints.js';
import { createLevel71Hotspots } from './level71Hotspots.js';
import { createPhysicsModal, playLaunchCutscene } from './level71PhysicsModal.js';

export const level71 = {
  id: 'level_71',
  styles: [new URL('./level71.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 71: Động Cơ Vĩnh Cửu 🧲',
    en: 'Level 71: Infinite Energy Express 🧲'
  },
  hint: {
    vi: 'Tiết Vật Lý thực hành: Thầy bảo xe không động cơ thì mãi đứng im... nhưng Tèo vừa đọc được giáo án "Năng Lượng Vĩnh Cửu" cực kỳ uy tín trên mạng 🤡🧲',
    en: 'Applied Physics pop quiz: The syllabus says an engine-less car has zero thrust... yet Tèo just found a totally legit "Infinite Energy" diagram online 🤡🧲'
  },
  hints: buildLevel71Hints(),
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Ai bỏ cái khung xe rỗng không động cơ trước cổng kìa... chắc chẳng chạy nổi đâu 🗿',
        en: '... (Blank) Someone left an engine-less car frame out front... no way that thing moves 🗿'
      }
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '07:15 rồi! Xe không động cơ đứng lù lù trước cổng... khoan, nhớ hồi xưa học Vật Lý: nam châm hút nhau tạo lực kéo mà ta?! 😈🧲',
        en: '07:15 already! An engine-less car frame right outside... wait, Physics class taught us magnets pull each other, right?! 😈🧲'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:15 rồi! Cổng khóa 220V, định luật bảo toàn năng lượng cấm xe không động cơ tự chạy nha Tèo!! 📏',
        en: '07:15 already! 220V gate locked—conservation of energy forbids engine-less cars from moving, Tèo!! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const repairman = ctx.spawn('repairman', {
      left: '68%',
      bottom: '19%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    repairman.setVisible(false);

    const roadCrossingCtrl = createRoadCrossingController(ctx);
    const sewerCrossingCtrl = createSewerCrossingController(ctx);

    let currentScene = 'school_front';
    let inRoadCrossing = false;
    let inSewerCrossing = false;
    let busy = false;
    let manholeOpened = false;
    let gotSewerMagnet = false;
    let gotMechanicMagnet = false;
    let hasCarMagnet = false;
    let hasBoomMagnet = false;
    let carPole = 'N';
    let boomPole = 'S';
    let driverInCar = false;

    const ITEM_MAGNET_1 = {
      id: 'nam_cham_1',
      name: L('Nam Châm Chữ U', 'Horseshoe Magnet'),
      icon: '🧲',
      desc: L('Cục nam châm công nghiệp nhặt ở Cống Đối Diện — lực hút dính cứng ống sắt!', 'Industrial magnet found in Sewer Back—crazy strong pull!')
    };
    const ITEM_MAGNET_2 = {
      id: 'nam_cham_2',
      name: L('Nam Châm Loa Chú Tư', "Uncle Tư's Speaker Magnet"),
      icon: '🧲',
      desc: L('Chú Tư tháo từ loa thùng tặng Tèo — gắn lên cần câu trước mũi xe là hết bài!', 'Prized speaker magnet from Uncle Tư—mount on the front boom!')
    };

    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 5, 07/05/20XX', 'Thu, 05/07/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Xe rỗng (school_front), Nắp cống mở (school_back), Nam châm (sewer_back)
    // ---------------------------------------------------------------------
    const carLayerEl = document.createElement('div');
    carLayerEl.id = 'm71-car-layer';
    ctx.overlay(carLayerEl);

    const openManholeEl = document.createElement('div');
    openManholeEl.id = 'm71-open-manhole';
    openManholeEl.setAttribute('role', 'button');
    openManholeEl.title = L('Chui xuống Cống Trước!', 'Drop down into Sewer Front!');
    openManholeEl.innerHTML = OPEN_MANHOLE_SVG;
    ctx.overlay(openManholeEl);

    const sewerMagnetEl = document.createElement('div');
    sewerMagnetEl.id = 'm71-sewer-magnet';
    sewerMagnetEl.setAttribute('role', 'button');
    sewerMagnetEl.title = L('Nhặt Nam Châm Chữ U!', 'Grab Horseshoe Magnet!');
    sewerMagnetEl.innerHTML = SEWER_MAGNET_SVG;
    ctx.overlay(sewerMagnetEl);

    const renderCar = () => {
      carLayerEl.innerHTML = `
        <svg viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          ${buildEmptyCarSvg({ hasCarMagnet, hasBoomMagnet, carPole, boomPole, driverInCar, L })}
        </svg>
      `;
    };

    ctx.on(carLayerEl, 'click', e => {
      if (e.target.closest?.('#m71-car-group')) onCarClick(e);
    });

    const positionWorldBox = (el, x, y, w, h, visible) => {
      if (!visible) {
        el.style.display = 'none';
        return;
      }
      const p = worldToStage(stageEl, x, y);
      el.style.left = `${Math.round(p.x)}px`;
      el.style.top = `${Math.round(p.y)}px`;
      el.style.width = `${Math.round(w * p.scale)}px`;
      el.style.height = `${Math.round(h * p.scale)}px`;
      el.style.display = 'block';
    };

    const syncOverlays = () => {
      const m = getBackdropMetrics(stageEl);
      carLayerEl.style.left = `${Math.round(m.offsetX)}px`;
      carLayerEl.style.top = `${Math.round(m.offsetY)}px`;
      carLayerEl.style.width = `${Math.round(1280 * m.scale)}px`;
      carLayerEl.style.height = `${Math.round(720 * m.scale)}px`;
      carLayerEl.style.display = currentScene === 'school_front' ? 'block' : 'none';

      positionWorldBox(openManholeEl, 534, 596, 150, 64, currentScene === 'school_back' && manholeOpened);
      positionWorldBox(sewerMagnetEl, 610, 128, 78, 78, currentScene === 'sewer_back' && !gotSewerMagnet);
    };

    observeStageLayout(ctx, syncOverlays);

    // ---------------------------------------------------------------------
    // MODAL & CUTSCENE ĐỘNG CƠ VĨNH CỬU (TROLL PHYSICS)
    // ---------------------------------------------------------------------
    const physicsModal = createPhysicsModal(ctx, {
      onLaunch: ({ isAttracting, carPole: cPole, boomPole: bPole }) => {
        if (busy || ctx.isFinished()) return;
        carPole = cPole;
        boomPole = bPole;
        busy = true;
        ctx.finish();
        navBtn.el.style.display = 'none';
        crossBtn.el.style.display = 'none';

        teo.setVisible(false);
        driverInCar = true;
        renderCar();
        playLaunchCutscene(ctx, { isAttracting, carLayerEl, principal, guard });
      }
    });

    ctx.state.getHintState = () => ({
      currentScene,
      inRoadCrossing,
      inSewerCrossing,
      manholeOpened,
      gotSewerMagnet,
      gotMechanicMagnet,
      hasCarMagnet,
      hasBoomMagnet,
      repairmanEl: repairman.el,
      modalOpen: physicsModal.isOpen(),
      ...physicsModal.getPoles()
    });

    function onCarClick(e) {
      e.stopPropagation();
      if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;

      const selected = inventory.getSelected();
      if (selected && selected.id !== 'nam_cham_1' && selected.id !== 'nam_cham_2') {
        inventory.flashMismatch?.();
        sfx.click();
        teo.setMood('confused', L('Chiếc xe rỗng này chỉ cần gắn 2 cục 🧲 Nam Châm thôi!', 'This empty chassis only needs 2 🧲 Magnets!'));
        return;
      }

      const tryAttach = (itemId, slot) => {
        if (!inventory.has(itemId)) return false;
        inventory.remove(itemId);
        if (slot === 'car') hasCarMagnet = true;
        else hasBoomMagnet = true;
        sfx.combine();
        renderCar();
        return true;
      };

      if (selected?.id === 'nam_cham_1' && !hasCarMagnet) {
        tryAttach('nam_cham_1', 'car');
      } else if (selected?.id === 'nam_cham_2' && !hasBoomMagnet) {
        tryAttach('nam_cham_2', 'boom');
      } else if (!selected) {
        let attachedAny = false;
        if (inventory.has('nam_cham_1') && !hasCarMagnet) attachedAny = tryAttach('nam_cham_1', 'car') || attachedAny;
        if (inventory.has('nam_cham_2') && !hasBoomMagnet) attachedAny = tryAttach('nam_cham_2', 'boom') || attachedAny;
        if (!attachedAny && !(hasCarMagnet && hasBoomMagnet)) {
          sfx.click();
          const count = (hasCarMagnet ? 1 : 0) + (hasBoomMagnet ? 1 : 0);
          teo.setMood(
            count === 0 ? 'confused' : 'troll',
            count === 0
              ? L('Xe trống trơn không có máy! Cần kiếm 2 cục 🧲 Nam Châm — thử hỏi Bác Bảo Vệ coi thấy rớt ở đâu không 🤡', 'Totally empty chassis! Gotta find 2 🧲 Magnets—maybe ask the Security Guard if he spotted any 🤡')
              : L('Mới gắn 1 cục nam châm thôi! Đi kiếm nốt cục thứ 2 về gắn vô cần câu phía trước nào 🧲', 'Only 1 magnet mounted so far! Go fetch the second magnet for the front boom 🧲')
          );
          return;
        }
      }

      if (hasCarMagnet && hasBoomMagnet) {
        sfx.blip();
        physicsModal.open();
      } else {
        teo.setMood(
          'troll',
          L('Đã gắn xong 1 cục nam châm lên xe! Đi kiếm nốt cục còn lại nào!! 🧲✨', 'Mounted 1 magnet onto the car! Go grab the remaining one!! 🧲✨')
        );
      }
    }

    // ---------------------------------------------------------------------
    // NÚT CHUYỂN CẢNH (5 CẢNH CHÍNH + 2 MINIGAME)
    // ---------------------------------------------------------------------
    const navBtn = createSceneSwitchBtn(ctx, {
      initialText: L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'),
      onClick: () => {
        if (busy || inRoadCrossing || inSewerCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') enterScene('school_back');
        else if (currentScene === 'school_back') enterScene('school_front');
        else if (currentScene === 'sewer_front') startSewerCrossing('to_back');
        else if (currentScene === 'sewer_back') startSewerCrossing('to_front');
      }
    });

    const crossBtn = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬇️ Sang Đối Diện Đường', '⬇️ Cross the Street'),
      onClick: () => {
        if (busy || inRoadCrossing || inSewerCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') startRoadCrossing('to_opposite');
        else if (currentScene === 'opposite_street') startRoadCrossing('to_front');
      }
    });

    const SCENE_UI = {
      school_front: {
        nav: [L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'), { right: true }],
        cross: L('⬇️ Sang Đối Diện Đường', '⬇️ Cross the Street'),
        teoPos: { left: '14%', bottom: '13%', zIndex: 10 }
      },
      school_back: {
        nav: [L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate'), { left: true }],
        teoPos: { left: '24%', bottom: '13%', zIndex: 10 }
      },
      sewer_front: {
        nav: [L('⬇️ Nhảy Gỗ Sang Cống Sau', '⬇️ Hop Logs to Sewer Back'), { right: true }],
        teoPos: { left: '24%', bottom: '25%', zIndex: 10 },
        isSewer: true
      },
      sewer_back: {
        nav: [L('⬆️ Nhảy Gỗ Về Cổng Trước', '⬆️ Hop Logs to Sewer Front'), { left: true }],
        teoPos: { left: '32%', bottom: '24%', zIndex: 10 },
        isSewer: true
      },
      opposite_street: {
        cross: L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School'),
        teoPos: { left: '16%', bottom: '13%', zIndex: 10 }
      }
    };

    const syncUI = () => {
      if (inRoadCrossing || inSewerCrossing) {
        navBtn.el.style.display = 'none';
        crossBtn.el.style.display = 'none';
        teo.setVisible(false);
        principal.setVisible(false);
        guard.setVisible(false);
        repairman.setVisible(false);
        syncOverlays();
        return;
      }

      const cfg = SCENE_UI[currentScene];
      teo.setVisible(!driverInCar);
      navBtn.el.classList.toggle('is-sewer-nav', Boolean(cfg?.isSewer));
      principal.setVisible(currentScene === 'school_front');
      guard.setVisible(currentScene === 'school_front');
      repairman.setVisible(currentScene === 'opposite_street');

      navBtn.el.style.display = cfg?.nav ? 'block' : 'none';
      if (cfg?.nav) navBtn.setState(cfg.nav[0], cfg.nav[1]);

      crossBtn.el.style.display = cfg?.cross ? 'inline-flex' : 'none';
      if (cfg?.cross) crossBtn.setState(cfg.cross);

      if (cfg?.teoPos) teo.setPos(cfg.teoPos);
      syncOverlays();
    };

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC NHÂN VẬT & HOTSPOTS TỪNG CẢNH
    // ---------------------------------------------------------------------
    const triggerTrap = ({ title, desc, teoLine = null, shake = 260, waitMs = 550 }) => {
      if (busy || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(shake);
      if (teoLine) teo.setMood('cry', teoLine);
      ctx.run(async () => {
        await ctx.wait(waitMs);
        ctx.lose(title, desc);
      });
    };

    const triggerElectricTrap = () =>
      triggerTrap({
        title: L('⚡ CHẠM CỔNG ĐIỆN 220V!', '⚡ FRIED BY THE 220V GATE!'),
        desc: L(
          'Không ngồi lên xe nam châm ủi cổng mà đi thò tay không sờ cổng 220V — Tèo thành bóng đèn luôn rồi!! 🤡⚡',
          'Didn’t use the magnet car and touched the 220V gate bare-handed—Tèo is now a human lightbulb!! 🤡⚡'
        ),
        teoLine: L('Á Á GIẬT TUNG TÓC RỒI!! ⚡😵', 'AAAH FRIED TO A CRISP!! ⚡😵'),
        shake: 360,
        waitMs: 750
      });

    let guardClicks = 0;
    guard.onClick(() => {
      if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
      sfx.blip();
      guardClicks += 1;
      const has1 = gotSewerMagnet || hasCarMagnet;
      const has2 = gotMechanicMagnet || hasBoomMagnet;
      const mood = guardClicks % 2 === 1 ? 'stare' : 'blank';

      if (!has1 && !has2) {
        guard.setMood(
          mood,
          L(
            'Kiếm nam châm hả? Hồi sáng thấy 1 cục chữ U rớt dưới Cống Đối Diện (sang Cổng Sau cạy nắp cống rồi nhảy gỗ qua). Cục nữa thì sang bên kia đường hỏi Chú Tư Sửa Xe 🗿🧲',
            'Looking for magnets? Saw a horseshoe one stuck in Sewer Back (Back Gate → manhole → hop logs). For the other one, cross the street and ask Uncle Tư 🗿🧲'
          )
        );
        teo.setMood('troll', L('Ồ! Cảm ơn bác nha, Cống Đối Diện với tiệm Chú Tư đúng không?! 🤡🧲', 'Oh sweet! Sewer Back and Uncle Tư’s shop, got it!! 🤡🧲'));
      } else if (has1 && !has2) {
        guard.setMood(mood, L('Lấy được cục dưới cống rồi hả? Băng qua đường đối diện hỏi Chú Tư Sửa Xe xin nốt cục nam châm loa thùng đi cháu 🗿🔧', 'Got the sewer one? Cross the street to Uncle Tư’s repair shop for his speaker magnet 🗿🔧'));
        teo.setMood('confused', L('Còn thiếu cục chỗ Chú Tư bên kia đường nữa! Băng qua đường thôi 🏃‍♂️', 'Still missing Uncle Tư’s magnet across the street! Let’s cross 🏃‍♂️'));
      } else if (!has1 && has2) {
        guard.setMood(mood, L('Xin được của Chú Tư rồi à? Sang Cổng Sau chui xuống cống, nhảy khúc gỗ qua Cống Đối Diện lụm nốt cục chữ U đi 🗿🕳️', 'Got Uncle Tư’s already? Head to Back Gate, drop into the sewer, and hop logs to Sewer Back for the U-magnet 🗿🕳️'));
        teo.setMood('confused', L('Còn cục ở Cống Đối Diện nữa! Sang Cổng Sau xuống cống nào 🕳️', 'Still need the Sewer Back magnet! Heading to Back Gate 🕳️'));
      } else {
        guard.setMood(mood, L('Đủ 2 cục rồi còn hỏi bác chi nữa? Gắn vô chiếc xe rỗng trước cổng mà phóng... nhớ gắn KHÁC CỰC nha cháu 🗿🚗', 'You’ve got both magnets! Mount them on the empty car out front—remember OPPOSITE poles, kid 🗿🚗'));
        teo.setMood('troll', L('Hehe bác chờ xem màn biểu diễn Động Cơ Vĩnh Cửu của con nha!! 🤡⚡', 'Hehe watch my Infinite Energy stunt, Guard!! 🤡⚡'));
      }
    }, { allowWithItem: true });

    let principalClicks = 0;
    principal.onClick(() => {
      if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
      sfx.blip();
      principalClicks += 1;
      const cycle = [
        ['strict', L('Đứng đó nhìn gì? Xe không động cơ mà chạy được thì thầy nghỉ hưu luôn!! 📏', 'What are you staring at? If an engine-less car moves, I’ll retire on the spot!! 📏')],
        ['troll', L('Định luật Bảo toàn Năng lượng còn nghiêm hơn nội quy trường mình đó em Tèo à 🤡📘', 'Conservation of Energy is even stricter than school rules, Tèo 🤡📘')],
        ['rage', L('KHÔNG CÓ CỬA VÀO LỚP ĐÂU!! ĐỨNG NGOÀI ĐÓ SUY NGẪM VẬT LÝ ĐI!! 📏🔥', 'NO WAY YOU’RE GETTING IN!! STAND OUTSIDE AND STUDY PHYSICS!! 📏🔥')]
      ];
      const [mood, line] = cycle[principalClicks % cycle.length];
      principal.setMood(mood, line);
      teo.setMood(mood === 'rage' ? 'panic' : 'troll', mood === 'rage' ? L('Á thầy gắt quá!! Phải chế xe ủi cổng lẹ thôi 😰', 'Yikes so strict!! Gotta finish the magnet car fast 😰') : L('Hehe lát thầy đừng bất ngờ quá nhé 🤡🧲', 'Hehe don’t be too shocked in a minute, Principal 🤡🧲'));
    }, { allowWithItem: true });

    let teoClicks = 0;
    teo.onClick(() => {
      if (busy || inRoadCrossing || inSewerCrossing || ctx.isFinished()) return;
      sfx.blip();
      teoClicks += 1;
      if (hasCarMagnet && hasBoomMagnet) {
        teo.setMood('troll', L('Gắn đủ 2 nam châm lên xe rồi! Bấm vào chiếc xe khởi động Động Cơ Vĩnh Cửu thôi!! 🧲🚀', 'Both magnets are mounted! Click the car to launch Infinite Energy!! 🧲🚀'));
        return;
      }
      const has1 = gotSewerMagnet || hasCarMagnet;
      const has2 = gotMechanicMagnet || hasBoomMagnet;
      const moods = ['troll', 'confused', 'panic'];
      const mood = moods[teoClicks % moods.length];
      if (!has1 && !has2) {
        teo.setMood(mood, L('Muốn chiếc xe rỗng kia chạy thì phải kiếm 2 cục 🧲 Nam Châm! Hỏi thử Bác Bảo Vệ xem bác có thấy rớt ở đâu không 🤔', 'To power that empty car we need 2 🧲 Magnets! Try asking the Guard if he saw any around 🤔'));
      } else {
        teo.setMood(mood, L('Mới có 1 cục nam châm à, kiếm nốt cục còn lại gắn lên xe trước cổng trường nào! 🧲', 'Only 1 magnet so far—let’s track down the second one for the car! 🧲'));
      }
    }, { allowWithItem: true });

    repairman.onClick(() => {
      if (currentScene !== 'opposite_street' || busy || ctx.isFinished()) return;
      if (!gotMechanicMagnet) {
        gotMechanicMagnet = true;
        sfx.pickup();
        repairman.setMood(
          'troll',
          L(
            'Nè Tèo! Chú mới tháo cục 🧲 Nam Châm Loa Siêu Trầm từ thùng bass cũ — hút sắt dính như keo luôn! Đừng nói cháu tính làm động cơ vĩnh cửu nha 🤡🔧',
            'Here ya go, Tèo! Just pulled this 🧲 Subwoofer Magnet from an old speaker—pulls iron like crazy! Don’t tell me you’re building a perpetual motion rig 🤡🔧'
          )
        );
        teo.setMood('troll', L('Trúng mánh rồi!! Cảm ơn Chú Tư nhiều nha, đủ lực kéo chiếc xe bên kia luôn 🤡🧲', 'Jackpot!! Thanks Uncle Tư—plenty of pull for that car across the street 🤡🧲'));
        inventory.add(ITEM_MAGNET_2);
        return;
      }
      sfx.blip();
      repairman.setMood(
        'normal',
        L('Cục nam châm chú đưa mạnh lắm đó, gắn lên cần câu trước mũi xe coi chừng nó hút bay cả cổng trường nha cháu 🤡🔧', 'That magnet is no joke—mount it on your front boom and watch it yank you straight through the gate 🤡🔧')
      );
      teo.setMood('troll', L('Cháu gắn đúng cực là bay thẳng vô lớp luôn chú ơi!! 🚗💨', 'Once the poles are aligned I’m blasting straight into class!! 🚗💨'));
    }, { allowWithItem: true });

    ctx.on(openManholeEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_back' || busy || ctx.isFinished()) return;
      sfx.click();
      enterScene('sewer_front');
    });

    ctx.on(sewerMagnetEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'sewer_back' || gotSewerMagnet || busy || ctx.isFinished()) return;
      gotSewerMagnet = true;
      sfx.pickup();
      syncOverlays();
      inventory.add(ITEM_MAGNET_1);
      teo.setMood(
        'troll',
        L('Lụm được 🧲 Nam Châm Chữ U dính trên ống cống rồi!! Nhảy gỗ về rồi ra xe gắn thôi 🤡🧲', 'Snagged the 🧲 Horseshoe Magnet off the pipe!! Hop back and mount it on the car 🤡🧲')
      );
    });

    const SCENE_HOTSPOTS = createLevel71Hotspots(ctx, {
      teo,
      guard,
      triggerElectricTrap,
      triggerTrap,
      enterScene,
      getManholeOpened: () => manholeOpened,
      openManhole: () => {
        manholeOpened = true;
        sfx.combine();
        ctx.shakeStage(160);
        syncOverlays();
        teo.setMood('troll', L('Nắp cống hé sẵn nên kéo cái rẹt mở luôn! Bấm xuống Cống Trước nào 🕳️', 'Manhole lid popped right open! Click it to drop into Sewer Front 🕳️'));
      }
    });

    const SCENE_BINDERS = {
      school_front: () => {
        SCENE_HOTSPOTS.school_front();
        renderCar();
        if ((gotSewerMagnet || hasCarMagnet) && (gotMechanicMagnet || hasBoomMagnet)) {
          teo.setMood('troll', L('Đủ cả 2 nam châm rồi! Bấm vào chiếc xe rỗng giữa đường gắn lên thôi!! 🧲🚗', 'Got both magnets! Click the empty car out front to mount them!! 🧲🚗'));
        }
      },
      school_back: () => {
        SCENE_HOTSPOTS.school_back();
        if (!manholeOpened && !gotSewerMagnet) {
          teo.setMood('confused', L('Cổng Sau cũng khóa 220V luôn... thử coi cái Nắp Cống dưới đất xem sao 🕳️', 'Back Gate is 220V locked too... maybe check that Manhole down there 🕳️'));
        }
      },
      sewer_front: () => {
        SCENE_HOTSPOTS.sewer_front();
        if (!gotSewerMagnet) {
          teo.setMood('panic', L('Chui xuống Cống Trước rồi... giờ nhảy khúc gỗ sang Cống Đối Diện tìm Nam Châm 1 nhé! 🪵', 'Made it into Sewer Front... hop across the logs to Sewer Back for Magnet #1! 🪵'));
        }
      },
      sewer_back: () => {
        SCENE_HOTSPOTS.sewer_back();
        if (!gotSewerMagnet) {
          teo.setMood('troll', L('Tới Cống Đối Diện rồi! Nhìn trên ống cống có cục 🧲 Nam Châm Chữ U đỏ chót kìa!! 👀', 'Made it to Sewer Back! Look up on the pipe—a bright red 🧲 Horseshoe Magnet!! 👀'));
        } else {
          teo.setMood('confused', L('Lấy nam châm ở đây rồi, nhảy gỗ quay về Cổng Trước thôi! 🪵', 'Already grabbed the magnet here—hop back to the Front Gate! 🪵'));
        }
      },
      opposite_street: () => {
        SCENE_HOTSPOTS.opposite_street();
        if (!gotMechanicMagnet) {
          teo.setMood('troll', L('Qua tới tiệm Chú Tư rồi! Bấm hỏi Chú Tư xem có cục 🧲 Nam Châm nào dư không nào 🔧', 'Made it to Uncle Tư’s shop! Ask him if he’s got a spare 🧲 Magnet 🔧'));
        } else {
          teo.setMood('confused', L('Xin được nam châm của Chú Tư rồi, băng qua đường về Cổng Trước thôi! 🏃‍♂️', 'Got Uncle Tư’s magnet already—cross back to the Front Gate! 🏃‍♂️'));
        }
      }
    };

    function enterScene(sceneId) {
      currentScene = sceneId;
      ctx.setScene(sceneId);
      SCENE_BINDERS[sceneId]?.();
      syncUI();
    }

    function startRoadCrossing(direction) {
      inRoadCrossing = true;
      currentScene = 'road_crossing';
      syncUI();
      roadCrossingCtrl.start({
        direction,
        onBeforeStart: () => { inRoadCrossing = true; },
        onBack: () => {
          inRoadCrossing = false;
          roadCrossingCtrl.hideUI();
          enterScene(direction === 'to_opposite' ? 'school_front' : 'opposite_street');
        },
        onCrash: isNinjaLead => {
          inRoadCrossing = false;
          ctx.lose(
            isNinjaLead ? L('🛵 NINJA LEAD HÚT MẤT TÈO!!', '🛵 NINJA LEAD INTERCEPTED TÈO!!') : L('🚗 ĐỘNG NĂNG THẮNG TỪ TRƯỜNG!!', '🚗 KINETIC ENERGY WINS!!'),
            L('Chưa kịp chế xe Động Cơ Vĩnh Cửu thì đã bị xe ngoài đường tiễn bay màu rồi!! 🤡💥', 'Got wiped out by real traffic before even finishing the Infinite Energy car!! 🤡💥')
          );
        },
        onSuccess: () => {
          inRoadCrossing = false;
          roadCrossingCtrl.hideUI();
          enterScene(direction === 'to_opposite' ? 'opposite_street' : 'school_front');
        }
      });
    }

    function startSewerCrossing(direction) {
      inSewerCrossing = true;
      currentScene = 'sewer_crossing';
      syncUI();
      sewerCrossingCtrl.start({
        direction,
        onBeforeStart: () => { inSewerCrossing = true; },
        onBack: dir => {
          inSewerCrossing = false;
          sewerCrossingCtrl.hideUI();
          enterScene(dir === 'to_back' ? 'sewer_front' : 'sewer_back');
        },
        onSuccess: dir => {
          inSewerCrossing = false;
          sewerCrossingCtrl.hideUI();
          enterScene(dir === 'to_back' ? 'sewer_back' : 'sewer_front');
        }
      });
    }

    enterScene('school_front');
  }
};
