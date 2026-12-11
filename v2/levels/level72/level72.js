import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createSceneSwitchBtn } from '../../shared/ui.js';
import { buildGiftBagSvg, GIFT_EXPLOSION_SVG } from './level72Assets.js';
import { createLevel72Hotspots } from './level72Hotspots.js';

export const level72 = {
  id: 'level_72',
  styles: [new URL('./level72.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 72: Quà Tặng Từ Anh Quốc 🎁',
    en: 'Level 72: British Gift Exchange 🎁'
  },
  hint: {
    vi: 'Thầy Hiệu Trưởng đang háo hức chờ quà "tôn trọng cấp trên" từ Mr. John... còn Mr. John thì đang cày Google trong Tiệm Net Hỏa Long chưa chịu ra 🤡🎁',
    en: 'The Principal is eagerly awaiting a "highest respect" gift from Mr. John... while Mr. John is still inside the Cyber Cafe Googling gift ideas 🤡🎁'
  },
  hints: [
    {
      vi: 'Để chế 💣 Hộp Quà Lò Xo Mắm Tôm, cần đủ 3 món: 📦 Hộp Rỗng (lục thùng rác Cổng Sau #back-trash-area), 🌀 Lò Xo Cũ (lục thùng rác Cổng Trước #trash-can), và 🦐 Mắm Tôm (hỏi Cô Xiên Bẩn ở Phố Cổng Trường).',
      en: 'To craft the 💣 Spring Shrimp-Paste Box, collect 3 items: 📦 Empty Box (Back Gate #back-trash-area), 🌀 Old Spring (Front Gate #trash-can), and 🦐 Shrimp Paste (ask the Street Vendor on School Street).'
    },
    {
      vi: 'Ghép 3 món đó trong túi đồ thành 💣 Hộp Quà Lò Xo Mắm Tôm! Sau đó nhìn kỹ 3 chiếc túi ngoài Phố Cổng Trường để tự suy ra túi nào là của Mr. John (2 túi kia đều là bẫy thua đó!).',
      en: 'Combine all 3 items in your bag into the 💣 Spring Shrimp-Paste Box! Then inspect the 3 bags on School Street to deduce which one belongs to Mr. John (the other two are traps!).'
    },
    {
      text: {
        vi: '1) Lục #trash-can (Cổng Trước) lấy 🌀 Lò Xo & #back-trash-area (Cổng Sau) lấy 📦 Hộp Rỗng.\n2) Sang Phố Cổng Trường hỏi Cô Xiên Bẩn xin 🦐 Mắm Tôm, ghép 3 món lại thành 💣 Hộp Quà Lò Xo Mắm Tôm.\n3) Nhìn thiết kế 3 túi để đoán đúng túi của Mr. John rồi bỏ hộp quà bẫy vào!',
        en: '1) Loot #trash-can (Front Gate) for 🌀 Spring & #back-trash-area (Back Gate) for 📦 Empty Box.\n2) On School Street, talk to the Street Vendor for 🦐 Shrimp Paste and craft all 3 into the 💣 Spring Shrimp-Paste Box.\n3) Deduce which bag belongs to Mr. John from its look and plant the prank box!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.gotSpring) {
          if (s.currentScene !== 'school_front') {
            return [{ el: s.currentScene === 'school_street' ? '#scene-switch-right' : '#scene-switch-left', label: ctx.L('1️⃣ Về Cổng Trước!', '1️⃣ Back to Front Gate!') }];
          }
          return [{ el: '#trash-can', label: ctx.L('1️⃣ Lục thùng rác lấy 🌀 Lò Xo!', '1️⃣ Loot #trash-can for 🌀 Spring!') }];
        }
        if (!s.gotEmptyBox) {
          if (s.currentScene === 'school_street') return [{ el: '#scene-switch-right', label: ctx.L('2️⃣ Về Cổng Trước!', '2️⃣ Back to Front Gate!') }];
          if (s.currentScene === 'school_front') return [{ el: '#scene-switch-right', label: ctx.L('2️⃣ Sang Cổng Sau!', '2️⃣ Go to Back Gate!') }];
          return [{ el: '#back-trash-area', label: ctx.L('2️⃣ Lục rác lấy 📦 Hộp Rỗng!', '2️⃣ Loot #back-trash-area for 📦 Empty Box!') }];
        }
        if (!s.gotShrimpPaste) {
          if (s.currentScene === 'school_back') return [{ el: '#scene-switch-left', label: ctx.L('3️⃣ Về Cổng Trước!', '3️⃣ Back to Front Gate!') }];
          if (s.currentScene === 'school_front') return [{ el: '#scene-switch-left', label: ctx.L('3️⃣ Sang Phố Cổng Trường!', '3️⃣ Go to School Street!') }];
          return [{ el: s.vendorEl, label: ctx.L('3️⃣ Hỏi Cô Xiên Bẩn xin 🦐 Mắm Tôm!', '3️⃣ Ask Street Vendor for 🦐 Shrimp Paste!') }];
        }
        if (!s.hasCraftedPrank) {
          return [{ selector: '.tk-inventory', label: ctx.L('4️⃣ Ghép 3 món trong túi đồ!', '4️⃣ Craft all 3 items in bag!') }];
        }
        if (s.currentScene === 'school_back') return [{ el: '#scene-switch-left', label: ctx.L('5️⃣ Về Cổng Trước!', '5️⃣ Back to Front Gate!') }];
        if (s.currentScene === 'school_front') return [{ el: '#scene-switch-left', label: ctx.L('5️⃣ Sang Phố Cổng Trường!', '5️⃣ Go to School Street!') }];
        return [{ el: '#m72-bag-navy', label: ctx.L('5️⃣ Đặt bẫy vào túi của Mr. John!', '5️⃣ Plant prank in Mr. John’s bag!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Hồi nãy thấy thầy Tây Mr. John ôm cặp vô Tiệm Net Hỏa Long ngoài Phố Cổng Trường rồi 🗿',
        en: '... (Blank) Saw Mr. John head into the Cyber Cafe on School Street earlier 🗿'
      }
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '07:15 rồi! Thầy Hiệu Trưởng đang đợi quà từ Mr. John... nghe nói Mr. John còn ngồi trong Tiệm Net ngoài phố chưa ra, qua đó tráo quà chơi khăm thôi!! 😈🎁',
        en: '07:15! Principal is waiting for Mr. John’s gift... heard Mr. John is still inside the Cyber Cafe—time for a little gift swap!! 😈🎁'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:15 rồi! Cổng khóa 220V! Thầy đang đợi Mr. John mang quà cảm ơn trang trọng tới — Tèo em đứng ngoài nhìn đi 📏',
        en: '07:15 already! 220V gate locked! I am awaiting a respectful gift from Mr. John—stay outside, Tèo 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const streetVendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      mood: 'normal',
      speech: ''
    });
    streetVendor.setVisible(false);

    const mrJohn = ctx.spawn('mr_john', {
      left: '18%',
      bottom: '14%',
      zIndex: 11,
      mood: 'normal',
      speech: ''
    });
    mrJohn.setVisible(false);

    const cnVlogger = ctx.spawn('cn_vlogger', {
      left: '34%',
      bottom: '13%',
      zIndex: 12,
      mood: 'troll',
      speech: ''
    });
    cnVlogger.setVisible(false);

    const historyGeo = ctx.spawn('history_geo', {
      left: '58%',
      bottom: '13%',
      zIndex: 12,
      mood: 'shock',
      speech: ''
    });
    historyGeo.setVisible(false);

    let currentScene = 'school_front';
    let busy = false;
    let gotEmptyBox = false;
    let gotSpring = false;
    let gotShrimpPaste = false;
    let bagPranked = false;

    const ITEM_EMPTY_BOX = {
      id: 'hop_rong',
      name: L('Hộp Quà Rỗng', 'Empty Gift Box'),
      icon: '📦',
      desc: L('Hộp quà rỗng lục từ bãi rác Cổng Sau — ghép thêm lò xo & mắm tôm cho đủ bộ!', 'Empty gift box from Back Gate—needs a spring & shrimp paste!')
    };
    const ITEM_SPRING = {
      id: 'lo_xo',
      name: L('Lò Xo Bật Cũ', 'Old Pop Spring'),
      icon: '🌀',
      desc: L('Lò xo siêu nảy lục từ thùng rác Cổng Trước — mở nắp ra là bật thẳng vô mặt!', 'Bouncy spring from Front Gate bin—pops straight into faces!')
    };
    const ITEM_SHRIMP_PASTE = {
      id: 'mam_tom',
      name: L('Hũ Mắm Tôm Cô Xiên', 'Shrimp Paste Jar'),
      icon: '🦐',
      desc: L('Sáng nay Cô Xiên Bẩn ăn bún đậu còn dư — thơm nức mũi từ đầu phố tới cuối phố!', 'Leftover from the Street Vendor’s breakfast—weaponized aroma!')
    };
    const ITEM_PRANK_BOX = {
      id: 'hop_lo_xo',
      name: L('Hộp Quà Lò Xo Mắm Tôm', 'Spring Shrimp-Paste Box'),
      icon: '💣',
      desc: L('Thành phẩm hoàn hảo! Mở ra là lò xo bắn mắm tôm tung tóe khắp mặt!', 'Masterpiece! Pops shrimp paste everywhere on open!')
    };

    const onCraftDone = () => {
      sfx.combine();
      teo.setMood('troll', L('TUYỆT ĐỈNH!! Đã ráp xong 💣 Hộp Quà Lò Xo Mắm Tôm! Giờ chọn đúng túi của Mr. John ở Phố Cổng Trường mà nhét vô thôi!! 🤡🎁', 'MASTERPIECE!! Crafted 💣 Spring Shrimp-Paste Box! Now spot Mr. John’s bag on School Street and slip it in!! 🤡🎁'));
    };

    inventory.registerRecipe('hop_rong', 'lo_xo', {
      id: 'hop_lo_xo_chua_thoi',
      name: L('Hộp Gắn Lò Xo', 'Spring-Loaded Box'),
      icon: '🎁',
      desc: L('Đã gắn lò xo bật! Ghép thêm 🦐 Mắm Tôm nữa là thành bom quà tặng!', 'Spring installed! Combine with 🦐 Shrimp Paste to finish!')
    }, () => {
      sfx.combine();
      teo.setMood('troll', L('Gắn lò xo vô hộp rồi! Kiếm thêm 🦐 Mắm Tôm trộn vô nữa là hết bài 😈', 'Spring’s in! Now add 🦐 Shrimp Paste to complete the trap 😈'));
    });
    inventory.registerRecipe('hop_rong', 'mam_tom', {
      id: 'hop_mam_tom',
      name: L('Hộp Đựng Mắm Tôm', 'Shrimp-Paste Box'),
      icon: '📦',
      desc: L('Đầy ắp mắm tôm rồi! Ghép thêm 🌀 Lò Xo Bật Cũ để nó tự bung nắp!', 'Full of shrimp paste! Combine with 🌀 Old Pop Spring so it explodes!')
    }, () => {
      sfx.combine();
      teo.setMood('troll', L('Đổ mắm tôm vô hộp rồi! Ghép thêm 🌀 Lò Xo cho nó bật tung tóe nào 😈', 'Poured the shrimp paste in! Add 🌀 Old Spring to make it pop 😈'));
    });
    inventory.registerRecipe('lo_xo', 'mam_tom', {
      id: 'lo_xo_mam_tom',
      name: L('Lò Xo Nhúng Mắm Tôm', 'Shrimp-Paste Spring'),
      icon: '🌀',
      desc: L('Nhúng mắm tôm vô lò xo rồi! Bỏ vô 📦 Hộp Quà Rỗng nữa là xong!', 'Dipped the spring in shrimp paste! Put it into 📦 Empty Box!')
    }, () => {
      sfx.combine();
      teo.setMood('troll', L('Nhúng lò xo vô mắm tôm rồi! Nhét vô 📦 Hộp Quà Rỗng nữa là hoàn chỉnh 😈', 'Dipped it! Combine with 📦 Empty Gift Box to finish 😈'));
    });
    inventory.registerRecipe('hop_lo_xo_chua_thoi', 'mam_tom', ITEM_PRANK_BOX, onCraftDone);
    inventory.registerRecipe('hop_mam_tom', 'lo_xo', ITEM_PRANK_BOX, onCraftDone);
    inventory.registerRecipe('lo_xo_mam_tom', 'hop_rong', ITEM_PRANK_BOX, onCraftDone);

    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 08/05/20XX', 'Fri, 05/08/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: 3 Túi Quà (Phố), Hộp Bẫy (Cổng Sau), Hiệu ứng nổ (Cổng Trước)
    // ---------------------------------------------------------------------
    const makeBagEl = (id, kind, title) => {
      const el = document.createElement('div');
      el.id = id;
      el.className = 'm72-gift-bag';
      el.setAttribute('role', 'button');
      el.title = title;
      el.innerHTML = buildGiftBagSvg(kind);
      ctx.overlay(el);
      return el;
    };

    const bagBlackEl = makeBagEl('m72-bag-black', 'black', L('Túi Quà Đen "CYBER"', 'Black "CYBER" Bag'));
    const bagPinkEl = makeBagEl('m72-bag-pink', 'pink', L('Túi Quà Hồng "♥"', 'Pink "♥" Bag'));
    const bagNavyEl = makeBagEl('m72-bag-navy', 'navy', L('Túi Quà Xanh Navy', 'Navy Blue Gift Bag'));

    const explosionEl = document.createElement('div');
    explosionEl.id = 'm72-explosion';
    explosionEl.innerHTML = GIFT_EXPLOSION_SVG;
    ctx.overlay(explosionEl);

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
      const showBags = currentScene === 'school_street' && !busy;
      positionWorldBox(bagBlackEl, 345, 518, 66, 76, showBags);
      positionWorldBox(bagPinkEl, 678, 518, 66, 76, showBags);
      positionWorldBox(bagNavyEl, 838, 518, 66, 76, showBags);
      bagNavyEl.classList.toggle('is-pranked', bagPranked);
    };

    observeStageLayout(ctx, syncOverlays);

    ctx.state.getHintState = () => ({
      currentScene,
      gotEmptyBox,
      gotSpring,
      gotShrimpPaste,
      hasCraftedPrank: inventory.has('hop_lo_xo') || bagPranked,
      vendorEl: streetVendor.el
    });

    // ---------------------------------------------------------------------
    // NÚT CHUYỂN CẢNH (3 MAP: school_street <-> school_front <-> school_back)
    // ---------------------------------------------------------------------
    const leftBtn = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-left',
      initialText: L('⬅️ Phố Cổng Trường', '⬅️ School Street'),
      className: 'tk-scene-nav-btn is-left',
      onClick: () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') enterScene('school_street');
        else if (currentScene === 'school_back') enterScene('school_front');
      }
    });

    const rightBtn = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-right',
      initialText: L('➡️ Sang Cổng Sau', '➡️ Back Gate'),
      className: 'tk-scene-nav-btn is-right',
      onClick: () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') enterScene('school_back');
        else if (currentScene === 'school_street') enterScene('school_front');
      }
    });

    const syncNavAndActors = () => {
      if (busy) {
        leftBtn.el.style.display = 'none';
        rightBtn.el.style.display = 'none';
        syncOverlays();
        return;
      }

      principal.setVisible(currentScene === 'school_front');
      guard.setVisible(currentScene === 'school_front');
      streetVendor.setVisible(currentScene === 'school_street');
      mrJohn.setVisible(false);
      cnVlogger.setVisible(false);
      historyGeo.setVisible(false);

      if (currentScene === 'school_front') {
        leftBtn.el.style.display = 'inline-flex';
        leftBtn.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });
        rightBtn.el.style.display = 'inline-flex';
        rightBtn.setState(L('➡️ Sang Cổng Sau', '➡️ Back Gate'), { right: true });
        teo.setPos({ left: '14%', bottom: '13%', zIndex: 10 });
      } else if (currentScene === 'school_street') {
        leftBtn.el.style.display = 'none';
        rightBtn.el.style.display = 'inline-flex';
        rightBtn.setState(L('➡️ Về Cổng Trước', '➡️ Back to Front Gate'), { right: true, streetReturn: true });
        teo.setPos({ left: '10%', bottom: '13%', zIndex: 10 });
      } else if (currentScene === 'school_back') {
        leftBtn.el.style.display = 'inline-flex';
        leftBtn.setState(L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate'), { left: true });
        rightBtn.el.style.display = 'none';
        teo.setPos({ left: '24%', bottom: '13%', zIndex: 10 });
      }

      syncOverlays();
    };

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC NHÂN VẬT, 3 TÚI QUÀ & CUTSCENE MR. JOHN PHÁ CỔNG
    // ---------------------------------------------------------------------
    const triggerElectricTrap = () => {
      if (busy || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(360);
      teo.setMood('cry', L('Á Á GIẬT TUNG TÓC RỒI!! ⚡😵', 'AAAH FRIED TO A CRISP!! ⚡😵'));
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('⚡ CHẠM CỔNG ĐIỆN 220V!', '⚡ FRIED BY THE 220V GATE!'),
          L(
            'Chưa kịp nhờ Mr. John biếu "quà đặc biệt" mà đã sờ tay không vô cổng 220V rồi!! 🤡⚡',
            'Touched the 220V gate bare-handed instead of letting Mr. John deliver the "special gift"!! 🤡⚡'
          )
        );
      });
    };

    const runDeliveryCutscene = () => {
      if (busy || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      leftBtn.el.style.display = 'none';
      rightBtn.el.style.display = 'none';
      syncOverlays();

      sfx.combine();
      mrJohn.setPos({ left: '18%', bottom: '13%', zIndex: 12 });
      mrJohn.setVisible(true);
      mrJohn.setMood('troll', 'Aha! My Google research is complete! Time to present my Navy Blue gift bag to the Principal! 🇬🇧🎁');
      teo.setMood('troll', L('Chúc thầy biếu quà vui vẻ nha Mr. John!! Hihi 😈🎁', 'Have fun delivering your gift, Mr. John!! Hehe 😈🎁'));

      ctx.run(async () => {
        await ctx.wait(1150);
        await mrJohn.moveTo({ left: '104%', bottom: '13%', duration: 1150 });
        mrJohn.setVisible(false);
        streetVendor.setVisible(false);

        currentScene = 'school_front';
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', false);
        principal.setVisible(true);
        guard.setVisible(true);
        teo.setPos({ left: '14%', bottom: '13%', zIndex: 10 });
        teo.setMood('troll', L('Ngồi xem kịch hay thôi nào!! 🍿🤡', 'Sit back and enjoy the show!! 🍿🤡'));

        mrJohn.el.style.transition = 'none';
        mrJohn.setPos({ left: '-12%', bottom: '13%', zIndex: 12 });
        mrJohn.setVisible(true);
        void mrJohn.el.offsetWidth;
        await ctx.wait(40);
        await mrJohn.moveTo({ left: '46%', bottom: '13%', duration: 1150 });
        mrJohn.setMood('troll', 'Cheerio, Principal! To show the HIGHEST British-Vietnamese respect, please accept this humble gift! 🇬🇧🙇‍♂️');

        await ctx.wait(1400);
        principal.setMood('troll', L('Ồ Mr. John chu đáo quá! Để thầy mở ra xem nào... 🎁✨', 'Oh Mr. John, how thoughtful! Let me open it right now... 🎁✨'));

        await ctx.wait(1200);
        sfx.zap();
        ctx.shakeStage(420);
        positionWorldBox(explosionEl, 735, 395, 220, 180, true);
        principal.setMood('rage', L('Á Á Á!! GIÁN NHỰA VỚI MẮM TÔM BẮN ĐẦY MẶT RỒI!! MỞ CỔNG CHẠY VÀO NHÀ VỆ SINH RỬA MẶT LẸ!! 🪲🌶️🔥', 'AAAHHH!! FAKE ROACHES AND SHRIMP PASTE EVERYWHERE!! OPEN THE GATE—TO THE RESTROOM NOW!! 🪲🌶️🔥'), { autoHide: false });
        mrJohn.setMood('shock', 'BLIMEY!! Did Google betray me?! Oh dear, oh dear!! 😱🇬🇧', { autoHide: false });
        guard.setMood('stare', L('... (Vô tri) Quà tặng văn hóa... đậm đà dữ 🗿', '... (Blank) Cultural gift... quite aromatic 🗿'), { autoHide: false });

        await ctx.wait(1100);
        explosionEl.style.display = 'none';
        ctx.scene.setState('gateOpen', true);
        await principal.moveTo({ left: '75%', bottom: '18%', duration: 900 });
        await principal.fadeOut(380);
        principal.setVisible(false);

        teo.setMood('troll', L('Cảm ơn Mr. John nha!! Cổng mở toang rồi — Tèo vô lớp đây!! 🤡🚪💨', 'Thanks Mr. John!! Gate’s wide open—off to class!! 🤡🚪💨'));
        await ctx.wait(450);
        sfx.win();
        await teo.moveTo({ left: '78%', bottom: '15%', duration: 1050 });
        await teo.fadeOut(420);

        ctx.win(
          L('🎉 QUA MÀN 72: QUÀ TẶNG TỪ ANH QUỐC!', '🎉 LEVEL 72 CLEARED: BRITISH GIFT EXCHANGE!'),
          L(
            'Hỏi manh mối nhận diện đúng túi Xanh Navy của Mr. John rồi tráo hộp lò xo gián & mắm tôm vào — Mr. John vô tình tiễn Thầy Hiệu Trưởng chạy thẳng vào WC rửa mặt! 🤡🎁🇬🇧',
            'Tracked down Mr. John’s Navy UK-tag bag and slipped in a spring roach & shrimp-paste box—Mr. John politely sent the Principal sprinting to the restroom! 🤡🎁🇬🇧'
          )
        );
      });
    };

    const triggerNetCafeTrap = () => {
      if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      leftBtn.el.style.display = 'none';
      rightBtn.el.style.display = 'none';
      sfx.blip();
      teo.setMood('troll', L('Ủa cửa Tiệm Net Hỏa Long mở sẵn nè!! Vô làm ván liên minh 5k/tiếng đã tính sau!! 🤡💻', 'Cybernet Hỏa Long is wide open!! Time for a quick 5k/hr match before class!! 🤡💻'));
      ctx.run(async () => {
        await teo.moveTo({ left: '19%', bottom: '16%', duration: 550 });
        await teo.fadeOut(320);
        sfx.lose();
        ctx.lose(
          L('💻 BỎ HỌC ĐI NET!', '💻 SKIPPED SCHOOL FOR THE CYBER CAFE!'),
          L(
            'Thấy Tiệm Net Hỏa Long là không kìm được — Tèo chui vô cày game quên luôn giờ học lẫn vụ tráo quà cho Mr. John!! 🤡🎮',
            'Couldn’t resist Cybernet Hỏa Long—Tèo snuck in to game and completely forgot about class and Mr. John!! 🤡🎮'
          )
        );
      });
    };

    const triggerCyberBagTrap = () => {
      if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      inventory.remove('hop_lo_xo');
      leftBtn.el.style.display = 'none';
      rightBtn.el.style.display = 'none';
      sfx.zap();
      bagBlackEl.style.display = 'none';
      cnVlogger.setPos({ left: '24%', bottom: '13%', zIndex: 12 });
      cnVlogger.setVisible(true);
      cnVlogger.setMood('troll', '哈哈哈哈！我的CYBER直播道具包在这里！谢谢老铁送的神秘大礼盒！🎥🏃‍♂️', { autoHide: false });
      teo.setMood('cry', L('HUHU VỪA BỎ HỘP BẪY VÔ THÌ A KIỆT GIẬT MẤT TÚI CHẠY LUÔN RỒI!! MẤT SẠCH ĐỒ CHƠI KHĂM RỒI!! 😭😭😭', 'WAAAH JUST DROPPED MY PRANK BOX IN AND A JIE SNATCHED THE BAG AND BOLTED!! 😭😭😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        await cnVlogger.moveTo({ left: '-14%', bottom: '13%', duration: 650 });
        cnVlogger.setVisible(false);
        await ctx.wait(250);
        ctx.lose(
          L('🎥 MẤT LUÔN ĐỒ CHƠI KHĂM!', '🎥 LOST YOUR PRANK GEAR TO A JIE!'),
          L(
            'Tèo bỏ nhầm hộp bẫy vào túi CYBER của A Kiệt — ảnh tưởng quà fan tặng nên giật chạy mất tiêu, Tèo khóc tiếng Mán hết đồ troll Thầy Hiệu Trưởng luôn!! 🤡🎥',
            'Tèo planted the prank box in A Jie’s CYBER bag—he thought it was fan mail and sprinted off with it, leaving Tèo empty-handed and sobbing!! 🤡🎥'
          )
        );
      });
    };

    const triggerPinkBagTrap = () => {
      if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      inventory.remove('hop_lo_xo');
      leftBtn.el.style.display = 'none';
      rightBtn.el.style.display = 'none';
      sfx.zap();
      ctx.shakeStage(260);
      bagPinkEl.style.display = 'none';
      historyGeo.setPos({ left: '58%', bottom: '13%', zIndex: 12 });
      historyGeo.setVisible(true);
      historyGeo.setMood(
        'shock',
        L(
          'TÈO!! EM ĐI HỌC TRỄ CÒN LÉN LÚT ĐẶT ĐỒ CHƠI KHĂM VÀO TÚI CÔ CHỦ NHIỆM HẢ?! LÊN PHÒNG GIÁM THỊ NGAY!! 🗺️🔥',
          'TÈO!! LATE FOR CLASS AND PLANTING PRANKS IN YOUR HOMEROOM TEACHER’S BAG?! DETENTION OFFICE NOW!! 🗺️🔥'
        ),
        { autoHide: false }
      );
      teo.setMood('cry', L('Á ĐÙ TÚI HỒNG LÀ CỦA CÔ SỬ - ĐỊA (CÔ CHỦ NHIỆM)!! BỊ BẮT QUẢ TANG RỒI!! 😭', 'OH NO THE PINK BAG BELONGS TO MY HOMEROOM TEACHER!! BUSTED!! 😭'));
      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          L('🗺️ BỊ CÔ CHỦ NHIỆM BẮT QUẢ TANG!', '🗺️ CAUGHT BY YOUR HOMEROOM TEACHER!'),
          L(
            'Túi hồng trái tim là của Cô Sử - Địa! Cô bước ra lấy túi đúng lúc Tèo đang lén lút nhét đồ chơi khăm, bắt luôn tội đi học trễ!! 🤡🗺️',
            'The pink heart bag belonged to the History & Geo Teacher! She caught Tèo red-handed planting the prank AND late for class!! 🤡🗺️'
          )
        );
      });
    };

    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
      sfx.blip();
      guardIdx += 1;
      guard.setMood(guardIdx % 2 === 1 ? 'stare' : 'blank', L('Thầy Mr. John vô Tiệm Net Hỏa Long ngoài Phố Cổng Trường rồi. Đừng có chui vô đó nha, tự ra coi túi nào của thầy ấy đi 🗿', 'Mr. John went into the Cyber Cafe on School Street. Stay out of there and figure out which bag is his 🗿'));
      teo.setMood('confused', L('Phải chế đồ chơi khăm rồi tự đoán coi túi nào ngoài phố là của Mr. John mới được 🤔', 'Gotta craft a prank item and figure out which bag on the street belongs to Mr. John 🤔'));
    }, { allowWithItem: true });

    let principalIdx = 0;
    principal.onClick(() => {
      if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
      sfx.blip();
      principalIdx += 1;
      const lines = [
        ['strict', L('Mr. John hứa mang quà "tôn trọng cấp trên" tới — thầy đang rất mong chờ! Còn Tèo thì đứng ngoài đi 📏', 'Mr. John promised a "highest respect" gift—I’m waiting! You stay outside, Tèo 📏')],
        ['troll', L('Học hỏi Mr. John cách cư xử lịch thiệp đi nha em Tèo 🤡', 'Learn some manners from Mr. John, Tèo 🤡')]
      ];
      const [mood, line] = lines[principalIdx % lines.length];
      principal.setMood(mood, line);
      teo.setMood('troll', L('Dạ lát thầy nhận quà xong bảo đảm ấn tượng khó phai luôn ạ 😈🎁', 'Oh you’ll never forget this gift, Principal 😈🎁'));
    }, { allowWithItem: true });

    let teoIdx = 0;
    teo.onClick(() => {
      if (busy || ctx.isFinished()) return;
      sfx.blip();
      teoIdx += 1;
      const mood = ['troll', 'confused', 'panic'][teoIdx % 3];
      if (inventory.has('hop_lo_xo')) {
        teo.setMood('troll', L('Có 💣 Hộp Quà Lò Xo Mắm Tôm rồi! Tự nhìn 3 túi ngoài Phố Cổng Trường đoán đúng túi của Mr. John mà nhét vô 🤡', 'Got the 💣 Spring Shrimp-Paste Box! Spot Mr. John’s real bag on School Street and slip it in 🤡'));
      } else {
        teo.setMood(mood, L('Cần kiếm 📦 Hộp Rỗng (Cổng Sau) + 🌀 Lò Xo (Cổng Trước) + 🦐 Mắm Tôm (Cô Xiên Bẩn) rồi ghép lại trong túi đồ! 🤔', 'Need 📦 Empty Box (Back Gate) + 🌀 Spring (Front Gate) + 🦐 Shrimp Paste (Vendor), then combine them in my bag! 🤔'));
      }
    }, { allowWithItem: true });

    streetVendor.onClick(() => {
      if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
      if (!gotShrimpPaste) {
        gotShrimpPaste = true;
        sfx.pickup();
        streetVendor.setMood(
          'troll',
          L(
            'Sáng nay cô mới ăn bún đậu mắm tôm còn dư nguyên hũ 🦐 Mắm Tôm đặc sản nè! Cháu lấy thì cầm đi, nhớ đừng làm đổ lên xe cô nha 🤡',
            'Had shrimp-paste noodles for breakfast and got a whole leftover jar of 🦐 Shrimp Paste! Take it if you want, just don’t spill it on my cart 🤡'
          )
        );
        teo.setMood('troll', L('Á đù 🦐 Mắm Tôm siêu nồng!! Trộn vô hộp lò xo là Thầy Hiệu Trưởng bay màu luôn 😈', 'Whoa 🦐 Weaponized Shrimp Paste!! Combine this with the box & spring and the Principal is toast 😈'));
        inventory.add(ITEM_SHRIMP_PASTE);
        return;
      }
      sfx.blip();
      streetVendor.setMood(
        'normal',
        L('Hết mắm tôm rồi cháu ơi, còn xiên bẩn 5k ăn đỡ hông? 🍢', 'All out of shrimp paste kiddo—want 5k street skewers instead? 🍢')
      );
      teo.setMood('confused', L('Dạ thôi cô ơi, con đang bận nhìn 3 cái túi coi túi nào của Mr. John 🤡', 'No thanks auntie, busy figuring out which bag belongs to Mr. John 🤡'));
    }, { allowWithItem: true });

    ctx.on(bagBlackEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
      const selected = inventory.getSelected();
      if (selected?.id === 'hop_lo_xo' || (!selected && inventory.has('hop_lo_xo'))) {
        triggerCyberBagTrap();
        return;
      }
      sfx.click();
      teo.setMood('confused', L('Túi đen chữ "CYBER"... nhìn ngầu phết, không biết của ai để quên đây ta? 🤔', 'A black "CYBER" bag... looks pretty slick, wonder whose it is? 🤔'));
    });

    ctx.on(bagPinkEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
      const selected = inventory.getSelected();
      if (selected?.id === 'hop_lo_xo' || (!selected && inventory.has('hop_lo_xo'))) {
        triggerPinkBagTrap();
        return;
      }
      sfx.click();
      teo.setMood('confused', L('Túi hồng hình trái tim... không biết của cô giáo nào hay của thầy Tây thích màu hường nữa? 🤔', 'A pink heart bag... could it be a teacher’s, or maybe Mr. John’s secret favorite? 🤔'));
    });

    ctx.on(bagNavyEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
      const selected = inventory.getSelected();
      if (selected && selected.id !== 'hop_lo_xo') {
        inventory.flashMismatch?.();
        sfx.click();
        teo.setMood('confused', L('Phải chế xong 💣 Hộp Quà Lò Xo Mắm Tôm rồi mới nhét vô túi được chứ!', 'Gotta craft the 💣 Spring Shrimp-Paste Box before slipping it into any bag!'));
        return;
      }
      if (!inventory.has('hop_lo_xo')) {
        sfx.click();
        teo.setMood('confused', L('Túi xanh navy có nơ đỏ với cái tag cờ nhỏ... hổng biết có phải của Mr. John không ta? Phải chế xong đồ chơi khăm rồi đoán thử mới biết! 🤔', 'A navy blue bag with a red ribbon and tiny flag tag... is this Mr. John’s? Gotta craft the prank box first and find out! 🤔'));
        return;
      }
      inventory.remove('hop_lo_xo');
      bagPranked = true;
      sfx.combine();
      syncOverlays();
      teo.setMood('troll', L('XONG!! Đã tráo 🎁 Hộp Gián & Mắm Tôm vô túi Mr. John! Ô kìa thầy ấy nghiên cứu Google xong vừa bước ra luôn kìa!! 🤡🎁', 'DONE!! Planted the 🎁 Roach & Shrimp-Paste Box! Oh look, Mr. John just finished Googling and is stepping out!! 🤡🎁'));
      ctx.run(async () => {
        await ctx.wait(700);
        runDeliveryCutscene();
      });
    });

    const SCENE_HOTSPOTS = createLevel72Hotspots(ctx, {
      teo,
      guard,
      triggerElectricTrap,
      triggerNetCafeTrap,
      getGotSpring: () => gotSpring,
      getGotEmptyBox: () => gotEmptyBox,
      collectSpring: () => {
        gotSpring = true;
        sfx.pickup();
        inventory.add(ITEM_SPRING);
        teo.setMood('troll', L('Lụm được 🌀 Lò Xo Bật Cũ trong thùng rác! Ghép với 📦 Hộp Rỗng & 🦐 Mắm Tôm là hết nước chấm 😈', 'Found an 🌀 Old Pop Spring in the bin! Combine with 📦 Empty Box & 🦐 Shrimp Paste 😈'));
      },
      collectEmptyBox: () => {
        gotEmptyBox = true;
        sfx.pickup();
        inventory.add(ITEM_EMPTY_BOX);
        teo.setMood('troll', L('Lục bãi rác thấy 📦 Hộp Quà Rỗng! Kiếm thêm 🌀 Lò Xo với 🦐 Mắm Tôm bỏ vô mới troll được 🤡', 'Found an 📦 Empty Gift Box in the trash! Need a 🌀 Spring & 🦐 Shrimp Paste to rig it 🤡'));
      }
    });

    const SCENE_BINDERS = {
      school_front: () => {
        SCENE_HOTSPOTS.school_front();
      },
      school_street: () => {
        SCENE_HOTSPOTS.school_street();
        if (inventory.has('hop_lo_xo')) {
          teo.setMood('troll', L('Có 💣 Hộp Quà Lò Xo Mắm Tôm rồi! Tự nhìn 3 cái túi kia đoán coi túi nào của Mr. John nhé 🎁', 'Got the 💣 Spring Shrimp-Paste Box! Deduce which of the 3 bags belongs to Mr. John 🎁'));
        } else {
          teo.setMood('confused', L('3 cái túi đặt lù lù ngoài phố... hỏi Cô Xiên Bẩn xem có món gì hay ho không đã 🤔', 'Three bags sitting out here... let’s check if the Street Vendor has anything useful 🤔'));
        }
      },
      school_back: () => {
        SCENE_HOTSPOTS.school_back();
        if (!gotEmptyBox) {
          teo.setMood('troll', L('Ngó quanh bãi rác Cổng Sau xem có 📦 Hộp Quà nào ai bỏ quên không nào 👀', 'Check around the Back Gate trash corner for a spare 📦 Gift Box 👀'));
        }
      }
    };

    function enterScene(sceneId) {
      currentScene = sceneId;
      ctx.setScene(sceneId);
      SCENE_BINDERS[sceneId]?.();
      syncNavAndActors();
    }

    enterScene('school_front');
  }
};
