export const level22 = {
  id: 'level_22',
  category: 'craft',
  title: {
    vi: 'Màn 22: Ngoại Giao Trà Tắc',
    en: 'Level 22: Kumquat Tea Diplomacy'
  },
  hint: {
    vi: 'Thầy cạch đồ của Tèo rồi! Thử nhờ thầy Tây tóc bạch kim giúp một tay coi...',
    en: 'The Principal refuses anything from Tèo! Try asking the platinum-haired foreign teacher for a hand...'
  },
  hints: [
    {
      vi: 'Tèo tự mang Trà Tắc mời là bị Thầy Hiệu Trưởng đuổi thẳng! Hãy sang "⬅️ Phố Cổng Trường" tìm Mr. John (thầy giáo người Anh tóc bạch kim).',
      en: 'If Tèo brings Kumquat Tea himself, The Principal kicks him straight out! Head to "⬅️ School Street" and find Mr. John (the platinum-haired English teacher).'
    },
    {
      vi: 'Nếu đưa Trà Tắc thường cho Mr. John, Thầy Hiệu Trưởng uống xong... khen ngon rồi vẫn đuổi Tèo! Hãy lấy cả Trà Tắc và Chai Tương Ớt trên xe đẩy, rồi GHÉP 2 món đó trong túi đồ.',
      en: 'If you give regular Kumquat Tea to Mr. John, The Principal drinks it, loves it... and still kicks Tèo out! Grab both Kumquat Tea and Chili Sauce from the cart, then COMBINE them in your inventory.'
    },
    {
      text: {
        vi: '1) Sang "⬅️ Phố Cổng Trường".\n2) Lấy Trà Tắc (#kumquat-tea) và Tương Ớt (#chili-bottle) trên xe đẩy.\n3) Trong túi đồ, bấm chọn 1 món rồi bấm món kia để ghép thành "Trà Tắc Cam Sả".\n4) Chọn "Trà Tắc Cam Sả" đưa cho Mr. John để thầy mang mời Thầy Hiệu Trưởng!',
        en: '1) Go to "⬅️ School Street".\n2) Grab Kumquat Tea (#kumquat-tea) and Chili Sauce (#chili-bottle) from the food cart.\n3) In your inventory, select one and click the other to craft "Orange Lemongrass Kumquat Tea".\n4) Select "Orange Lemongrass Kumquat Tea" and give it to Mr. John to serve The Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene !== 'street') {
          return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
        }
        if (!ctx.inventory.has('tra_tac_cam_sa')) {
          if (!ctx.inventory.has('tra_tac')) {
            return [{ el: '#kumquat-tea', label: ctx.L('2️⃣ Lấy Trà Tắc 10k', '2️⃣ Take 10k Kumquat Tea') }];
          }
          if (!ctx.inventory.has('tuong_ot')) {
            return [{ el: '#chili-bottle', label: ctx.L('2️⃣ Lấy Chai Tương Ớt', '2️⃣ Take Chili Sauce') }];
          }
          if (ctx.inventory.getSelected()?.id === 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tuong_ot"]', label: ctx.L('3️⃣ Bấm ghép với Tương Ớt!', '3️⃣ Combine with Chili Sauce!') }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: ctx.L('3️⃣ Chọn Trà Tắc để ghép', '3️⃣ Select Kumquat Tea') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'tra_tac_cam_sa') {
          return [{ selector: '.tk-inv-slot[data-item-id="tra_tac_cam_sa"]', label: ctx.L('4️⃣ Chọn Trà Tắc Cam Sả', '4️⃣ Select Special Tea') }];
        }
        return [{ el: s.mrJohnEl, label: ctx.L('4️⃣ Dụ Mr. John mang mời sếp!', '4️⃣ Trick Mr. John into serving it!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Thầy Tây tóc bạch kim bên Phố Cổng Trường đang hỏi cách lấy lòng sếp kìa...',
        en: 'That platinum-haired foreign teacher on School Street is asking how to win over the boss...'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Mình mời nước là Thầy cạch mặt không uống... phải nhờ "ngoại giao" thôi! 🤔',
        en: 'He refuses any drink I offer... guess I need some "diplomacy"! 🤔'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Đừng hòng đưa đồ ăn thức uống gì cho thầy nữa nha Tèo! Đứng ngoài đó!',
        en: 'Don\'t even think about handing me any food or drinks, Tèo! Stay right outside!'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let tookTea = false;
    let tookChili = false;
    let tookSkewer = false;

    // Cô Xiên Bẩn (tương tác vô tri bên Phố Cổng Trường)
    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    vendor.setVisible(false);

    const vendorLines = [
      L('Xiên bẩn 5k, trà tắc 10k... cô chỉ đứng bán vô tri thôi nha con 🍢', '5k skewers, 10k kumquat tea... I\'m just vibing and selling snacks here, kiddo 🍢'),
      L('Thầy Tây tóc bạch kim kia nãy giờ cứ hỏi cô "What is respect?"... cô tưởng hỏi mua xiên 🤡', 'That platinum-haired foreign teacher kept asking me "What is respect?"... I thought he wanted skewers 🤡'),
      L('Trà tắc để sẵn trên xe, tương ớt ngay bên cạnh đó... mà đừng có quậy nha.', 'Kumquat tea is right on the cart, chili sauce next to it... don\'t cause trouble now.'),
      L('Từ vụ Màn 18 tới giờ cô vẫn bán bình thường, chỉ có ông Hiệu trưởng là sợ thôi.', 'Business has been normal since Level 18—only The Principal is traumatized.')
    ];
    let vendorIdx = 0;
    vendor.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        vendor.say(vendorLines[vendorIdx]);
        vendorIdx = (vendorIdx + 1) % vendorLines.length;
      },
      { allowWithItem: true }
    );
    vendor.onWrongItem(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      vendor.say(L('Đừng đưa cô cái đó, cô chỉ đứng bán xiên que vô tri thôi...', 'Don\'t hand me that, I\'m just a clueless street skewer vendor...'));
    });

    // Mr. John — Thầy giáo người Anh tóc bạch kim, da trắng
    const mrJohn = ctx.spawn('mr_john', {
      left: '27%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(108px, 10.8vw, 152px)',
      height: 'clamp(148px, 14.8vw, 208px)',
      mood: 'normal',
      speech: ''
    });
    mrJohn.setVisible(false);

    const johnLines = [
      "Cheerio Tèo! I'm Mr. John from London 🇬🇧. How do I show respect to the Principal in Vietnam?",
      'I heard offering a special local drink is a great way to impress the boss! ☕',
      'If you have something respectful for the Principal, let me bring it to him!'
    ];
    let johnIdx = 0;
    mrJohn.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      mrJohn.say(johnLines[johnIdx]);
      johnIdx = (johnIdx + 1) % johnLines.length;
    });

    ctx.state.getHintState = () => ({
      currentScene,
      mrJohnEl: mrJohn.el
    });

    // Công thức ghép đồ: Trà Tắc + Tương Ớt -> Trà Tắc "Cam Sả" (Fake!)
    inventory.registerRecipe(
      'tra_tac',
      'tuong_ot',
      {
        id: 'tra_tac_cam_sa',
        name: L('Trà Tắc "Cam Sả"', 'Kumquat Tea "Peach Lemongrass"'),
        icon: '🍹',
        desc: L('Trà tắc pha tương ớt đỏ au — nhìn y như Trà Đào Cam Sả cao cấp 🤡', 'Kumquat tea spiked with bright red chili sauce — looks just like fancy Peach Lemongrass Tea 🤡')
      },
      () => {
        teo.setMood(
          'troll',
          L('Pha tương ớt vô trà tắc nhìn y như Trà Đào Cam Sả luôn! Giờ dụ Mr. John bưng mời Thầy thôi 🍹🤡', 'Chili sauce in kumquat tea looks just like gourmet Peach Lemongrass Tea! Time to trick Mr. John into serving it 🍹🤡')
        );
      }
    );

    ctx.scene.setState('gateOpen', false);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);
    hud.setBadge(L('⏰ 07:12 (TRỄ!)', '⏰ 07:12 (LATE!)'), { variant: 'danger', date: L('Thứ 3, 04/02/20XX', 'Tue, 04/02/20XX') });

    // Bác Bảo Vệ luôn ngồi ở chốt
    const guardLines = [
      L('Thầy Tây tóc bạch kim bên Phố Cổng Trường đang muốn lấy lòng Hiệu Trưởng á...', 'The platinum-haired foreign teacher on School Street wants to impress The Principal...'),
      L('Ông Hiệu trưởng sĩ diện ngoại giao lắm, người nước ngoài mời gì cũng ráng nhận 🤡', 'The Principal cares way too much about diplomacy—he\'ll force himself to accept anything from a foreigner 🤡'),
      L('Trà tắc thường uống ngon lắm, nhưng muốn Hiệu Trưởng chạy WC thì thiếu chút "gia vị" á...', 'Regular kumquat tea tastes great, but to send The Principal running to the restroom it needs a little "spice"...')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front') return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front') return;
      guard.say(L('Tui không uống đâu, mang sang Phố Cổng Trường nhờ Mr. John kìa...', 'I\'m not drinking that—take it to School Street and ask Mr. John...'));
    });

    // Nút chuyển map bên tay trái UI
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    function prepareFrontCutscene() {
      switchBtn.style.display = 'none';
      vendor.setVisible(false);
      ctx.setScene('school_front');
      ctx.scene.setState('gateOpen', false);
      guard.setVisible(true);
      principal.setVisible(true);
      principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
      teo.setPos({ left: '14%', bottom: '13%', zIndex: 10 });
      mrJohn.setVisible(true);
      mrJohn.setPos({ left: '28%', bottom: '13%', zIndex: 11 });
    }

    // Bẫy: Tèo tự đưa đồ cho Thầy Hiệu Trưởng -> Bị từ chối thẳng!
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      principal.setMood('rage', L('7h12 rồi còn đứng trước cổng?! Về ngay!!', '7:12 and still loitering at the gate?! Go home!!'));
      teo.setMood('cry', L('Chưa kịp mời gì đã bị đuổi rồi 😭', 'Got kicked out before I could even offer anything 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('🤬 THẦY ĐANG CẢNH GIÁC!', '🤬 HIGH ALERT PRINCIPAL!'),
          L('Đi tay không tới xin Thầy thì chắc chắn bị đuổi về rồi 🤡', 'Walking up empty-handed guarantees an instant kick-out 🤡')
        );
      });
    });

    principal.onUse(['tra_tac', 'tra_tac_cam_sa', 'xien_que'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood(
        'rage',
        L(`Tưởng thầy quên vụ Trà Đá & Xiên Bẩn Part 1 hả?! ${item.name} của em thầy KHÔNG UỐNG ĐÂU!!`, `Think I forgot the Iced Tea & Skewer disasters from Part 1?! I'm NOT touching your ${item.name}!!`)
      );
      teo.setMood('cry', L('Á thầy cảnh giác với em 100% luôn rồi 😭', 'Whoa, his suspicion level toward me is at 100% 😭'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('🚫 THẦY TỪ CHỐI THẲNG THỪNG!', '🚫 FLATLY REJECTED!'),
          L('Tèo tự tay mang ra thì Thầy nghi ngay lập tức! Phải nhờ một nhân vật mà Thầy KHÔNG THỂ TỪ CHỐI bưng hộ 🤡', 'When Tèo brings it himself, The Principal suspects a trap immediately! You need someone he CANNOT refuse to deliver it 🤡')
        );
      });
    });

    principal.onUse(
      'tuong_ot',
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        principal.setMood('rage', L('Cầm nguyên chai tương ớt dí thầy làm gì?! Cất ngay!!', 'Why are you shoving a whole chili bottle in my face?! Put it away!!'));
        return false;
      },
      { consume: false }
    );

    // Tương tác đưa đồ cho Mr. John trên Phố Cổng Trường
    mrJohn.onUse(
      'tuong_ot',
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        mrJohn.setMood('shock', 'Blimey! A whole bottle of chili sauce?! Nobody drinks that straight! 😱');
        teo.say(L('Quên mất, phải ghép Tương Ớt với Trà Tắc trong túi đồ trước đã! 🧋🌶️', 'Oops, gotta combine Chili Sauce with Kumquat Tea in the inventory first! 🧋🌶️'));
        return false;
      },
      { consume: false }
    );

    mrJohn.onUse('xien_que', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      teo.setMood('troll', L('Mr. John ơi, mời sếp Xiên Bẩn là chuẩn bài respect ở Việt Nam ạ! 🍢🤡', 'Mr. John! Offering the boss a street skewer is peak Vietnamese respect! 🍢🤡'));
      mrJohn.setMood('troll', 'Street skewers = maximum respect! Jolly good, I will bring it right now!');

      ctx.run(async () => {
        await ctx.wait(1100);
        prepareFrontCutscene();
        await mrJohn.moveTo({ left: '48%', duration: 1000 });
        mrJohn.say('Good morning Principal! To show respect in Vietnam, please eat this skewer! 🍢');
        await ctx.wait(1100);
        principal.setMood('rage', L('Á à Mr. John... xin lỗi thầy nhưng xiên bẩn thì KHÔNG!! Còn Tèo dám xúi thầy Tây hả?!', 'Oh Mr. John... apologies, but street skewers are a NO!! And Tèo, did you put him up to this?!'));
        teo.setMood('cry', L('Á lộ bài rồi huhu!! 😭', 'Uh oh, blown cover!! 😭'));
        await ctx.wait(1100);
        ctx.lose(
          L('🍢 KHÔNG PHẢI MÓN ĐÓ!', '🍢 WRONG DIPLOMATIC GIFT!'),
          L('Đem xiên bẩn làm quà ngoại giao khiến Thầy Hiệu Trưởng từ chối thẳng và phát hiện Tèo đứng sau xúi giục 🤡', 'Using street skewers for diplomacy made The Principal refuse immediately and catch Tèo red-handed 🤡')
        );
      });
    });

    // Bẫy lầy: Đưa Trà Tắc thường cho Mr. John -> Thầy uống thấy NGON quá và vẫn đuổi Tèo!
    mrJohn.onUse('tra_tac', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      teo.setMood('troll', L('Ở Việt Nam muốn respect cấp trên là phải mời Trà Tắc đó thầy John! 🧋🤡', 'In Vietnam, showing respect to your boss means serving Kumquat Tea, Mr. John! 🧋🤡'));
      mrJohn.setMood('troll', 'Brilliant! To show respect to the boss! Let me serve him right now! 🇬🇧');

      ctx.run(async () => {
        await ctx.wait(1150);
        prepareFrontCutscene();
        await mrJohn.moveTo({ left: '48%', duration: 1050 });
        mrJohn.say('Dear Principal! In Vietnam, offering kumquat tea shows deep respect. Please drink! 🧋');
        await ctx.wait(1050);

        principal.setMood('dizzy', L('Ủa... có thầy nước ngoài đứng đây từ chối mất mặt trường lắm... Thôi cảm ơn Mr. John! *ực ực*', 'Uh... refusing a foreign colleague here would embarrass the school... Thank you, Mr. John! *gulp gulp*'));
        await ctx.wait(1250);

        principal.setMood('troll', L('Chà... trà tắc mát và ngon phết!! Thank you Mr. John! Còn Tèo thì... VẪN ĐỨNG NGOÀI NHA EM 🤡', 'Mmm... refreshing and delicious!! Thank you Mr. John! As for Tèo... STAY OUTSIDE 🤡'));
        teo.setMood('cry', L('Á quên bỏ "gia vị" vào ly rồi, thầy uống khen ngon luôn!! 😭🧋', 'Oh no, forgot the "secret spice"—he actually loved it!! 😭🧋'));
        await ctx.wait(1150);

        ctx.lose(
          L('🧋 TRÀ TẮC NGON QUÁ!', '🧋 TOO DELICIOUS!'),
          L('Dụ được Mr. John mời trà và Thầy Hiệu Trưởng không thể từ chối thật... nhưng trà tắc nguyên chất ngon quá nên Thầy tỉnh táo canh cổng tiếp luôn 🤡', 'You got Mr. John to serve the tea and The Principal couldn\'t refuse... but pure kumquat tea was so refreshing he kept guarding the gate 🤡')
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Đưa Trà Tắc "Cam Sả" (Trà Tắc + Tương Ớt) cho Mr. John!
    mrJohn.onUse('tra_tac_cam_sa', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();

      teo.setMood(
        'troll',
        L('Mr. John ơi! Ở Việt Nam muốn respect cấp trên tối đa là phải mời ly "Trà Đào Cam Sả" này — sếp không bao giờ từ chối được đâu! 🍹🤡', 'Mr. John! For maximum respect in Vietnam, you gotta serve this "Peach Lemongrass Tea"—the boss can NEVER say no! 🍹🤡')
      );
      mrJohn.setMood(
        'troll',
        'Oh! Royal Vietnamese Tea for utmost respect?! How cultured! Let me bring it to him immediately! 🇬🇧✨'
      );

      ctx.run(async () => {
        await ctx.wait(1350);
        prepareFrontCutscene();
        await mrJohn.moveTo({ left: '47%', duration: 1100 });
        mrJohn.say('Dear Principal! To show my highest respect in Vietnam, please accept this special tea! 🍹');
        await ctx.wait(1150);

        principal.setMood(
          'dizzy',
          L('Hả?! Lại đồ uống cổng trường... nhưng thầy giáo Anh mới về mời trước mặt học trò, không uống mất mặt quá... *ực ực* 😰', 'Huh?! Another street drink... but our new British teacher offered it in front of students—refusing would be humiliating... *gulp gulp* 😰')
        );
        await ctx.wait(1350);

        principal.setMood(
          'rage',
          L('KHẸC... SAO TRÀ ĐÀO CAM SẢ MÀ TOÀN TƯƠNG ỚT CAY XÉ HỌNG THẾ NÀY?! 🔥🌶️ NHÀ VỆ SINH ĐÂU!!', 'COUGH... WHY DOES PEACH LEMONGRASS TEA TASTE LIKE PURE SCORCHING CHILI SAUCE?! 🔥🌶️ WHERE\'S THE RESTROOM!!')
        );
        await principal.shake(420);
        await ctx.shakeStage(360);
        mrJohn.setMood('shock', 'Blimey!! Is Vietnamese respect always this... explosive?! 😱');

        ctx.scene.setState('gateOpen', true);
        await principal.moveTo({ left: '84%', duration: 950 });
        await principal.fadeOut(480);

        teo.setMood('troll', L('Cảm ơn Mr. John nha, 10 điểm ngoại giao văn hóa Việt Nam luôn 🤡🍹', 'Thanks Mr. John! 10/10 Vietnamese cultural diplomacy right there 🤡🍹'));
        await teo.moveTo({ left: '76%', duration: 1550 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(600);

        ctx.win(
          L('🎉 QUA MÀN 22!', '🎉 LEVEL 22 CLEARED!'),
          L('Dụ Mr. John rằng mời trà là phép lịch sự tối thượng với cấp trên ở Việt Nam — Thầy Hiệu Trưởng sĩ diện không thể từ chối, uống trọn ly Trà Tắc pha Tương Ớt và bay thẳng vào WC 🍹🌶️🤡', 'Convinced Mr. John that serving tea is peak Vietnamese etiquette—too proud to refuse, The Principal downed the chili-spiked kumquat tea and rocketed to the restroom 🍹🌶️🤡')
        );
      });
    });

    function wireFrontScene() {
      guard.setVisible(true);
      principal.setVisible(true);
      vendor.setVisible(false);
      mrJohn.setVisible(false);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });

      const triggerGateTrap = () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', L('Á á cổng trường vẫn có điện 220V!! ⚡', 'Ow! The school gate is still rigged with 220V!! ⚡'));
        ctx.run(async () => {
          await ctx.wait(650);
          ctx.lose(
            L('⚡ VẪN GIẬT NHƯ THƯỜNG!', '⚡ SHOCKED AS USUAL!'),
            L('Cổng chưa mở mà đụng vào là ăn điện 220V liền nha em 🤡', 'Touch a locked gate, get 220V straight to the hair 🤡')
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      mrJohn.setVisible(true);
      mrJohn.setPos({ left: '27%', bottom: '12%', zIndex: 10 });
      teo.setPos({ left: '49%', bottom: '12%', zIndex: 10 });

      ctx.scene.setState('chiliVisible', !tookChili);

      // 1. Cybernet Hỏa Long — Bẫy nghiện game
      ctx.scene.hotspot('#net-glass-door').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          ctx.finish();
          teo.setMood('troll', L('Thôi vô Cybernet làm ván game chờ thầy John tự xử... 🎮', 'Screw it, I\'ll play a match in the Cybernet while Mr. John handles it... 🎮'));
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 950 });
            await teo.fadeOut(450);
            await ctx.wait(450);
            ctx.lose(
              L('🎮 LẠI TRỐN VÀO CYBERNET!', '🎮 SNUCK INTO THE CYBERNET AGAIN!'),
              L('Bỏ mặc Mr. John ngoài phố để chui vô máy lạnh 16°C chơi game — tới trưa luôn 🤡', 'Ditched Mr. John outside to game in 16°C AC until noon 🤡')
            );
          });
        },
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#net-led-sign').onClick(
        () => teo.say(L('Cybernet Hỏa Long... đừng có nhìn nữa Tèo ơi!', 'Hỏa Long Cybernet... stop staring at it, Tèo!')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#net-ac-unit').onClick(
        () => teo.say(L('Cục nóng điều hòa thổi ù ù... không liên quan tới trà tắc đâu!', 'AC unit humming away... nothing to do with kumquat tea!')),
        { allowWithItem: true }
      );

      // 2. Tiệm Photo & Nhà Sách — thoại đánh lạc hướng
      ctx.scene.hotspot('#photocopier').onClick(
        () => teo.say(L('Màn này Thầy không bắt chép phạt nữa, khỏi cần photo đâu! 🖨️', 'No penalty lines this level—no need for the photocopier! 🖨️')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => teo.say(L('Sách vở ở đây không có đồ uống ngoại giao đâu, nhìn qua xe đẩy kìa! 📚', 'No diplomatic drinks on these bookshelves—check the food cart! 📚')),
        { allowWithItem: true }
      );

      // 3. Xe đẩy hàng rong: Trà Tắc + Tương Ớt + Xiên Que
      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookTea) {
            teo.say(L('Lấy Trà Tắc rồi! Thử xem có món gì ghép chung cho "đậm đà" hơn không 🧋', 'Got the Kumquat Tea! See if anything can spice it up 🧋'));
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: L('Trà Tắc 10k', '10k Kumquat Tea'),
            icon: '🧋',
            desc: L('Ly trà tắc mát lạnh (cần thêm chút "gia vị" mới hạ gục được Thầy!)', 'Chilled kumquat tea (needs extra "spice" to take down The Principal!)')
          });
          teo.say(L('Lấy được ly Trà Tắc 10k! Nhưng đưa thẳng cho Mr. John chắc Thầy khen ngon mất... 🤔', 'Got a 10k Kumquat Tea! Though if I give it plain to Mr. John, The Principal might actually enjoy it... 🤔'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookChili) return;
          tookChili = true;
          ctx.scene.setState('chiliVisible', false);
          inventory.add({
            id: 'tuong_ot',
            name: L('Tương Ớt', 'Chili Sauce'),
            icon: '🌶️',
            desc: L('Chai tương ớt đỏ au siêu cay — ghép với Trà Tắc thử xem? ✨', 'Fiery red chili sauce bottle — combine it with Kumquat Tea? ✨')
          });
          teo.setMood('troll', L('Chôm được chai Tương Ớt rồi! Thử ghép với Trà Tắc trong túi đồ xem 🌶️✨', 'Snagged the Chili Sauce! Try combining it with Kumquat Tea in the inventory 🌶️✨'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookSkewer) {
            teo.say(L('Lấy 1 xiên que rồi!', 'Already took 1 skewer!'));
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: L('Xiên Que 5k', '5k Street Skewer'),
            icon: '🍢',
            desc: L('Xiên cá viên chiên vàng ruộm', 'Golden fried fishball skewer')
          });
          teo.say(L('Mua xiên que 5k... không biết Mr. John có dám mời sếp ăn xiên không ta? 🍢', 'Bought a 5k skewer... wonder if Mr. John would serve street skewers to the boss? 🍢'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#red-stool').onClick(
        () => teo.say(L('Ghế nhựa đỏ của Cô Xiên Bẩn, ngồi đây uống trà tắc thì hết bài 🪑', 'The vendor\'s red plastic stool—prime spot for sipping tea 🪑')),
        { allowWithItem: true }
      );
    }

    wireFrontScene();

    ctx.on(switchBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      sfx.click();
      currentScene = currentScene === 'front' ? 'street' : 'front';

      if (currentScene === 'street') {
        ctx.setScene('school_street');
        ctx.scene.setState('copierRunning', false);
        switchBtn.classList.remove('is-left');
        switchBtn.classList.add('is-street-return');
        switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to School Gate');
        wireStreetScene();
        teo.setMood(
          'confused',
          L('Kìa Mr. John thầy giáo người Anh mới về! Dụ thầy bưng ly trà đặc biệt mời sếp thôi 🤡', 'Look, it\'s Mr. John the new English teacher! Let\'s trick him into serving a special tea to the boss 🤡')
        );
      } else {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', false);
        switchBtn.classList.remove('is-street-return');
        switchBtn.classList.add('is-left');
        switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        wireFrontScene();
        teo.setMood('confused', L('Quay lại Cổng Trường rồi!', 'Back at the School Gate!'));
      }
    });
  }
};
