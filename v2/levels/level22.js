export const level22 = {
  id: 'level_22',
  title: 'Màn 22: Ngoại Giao Trà Tắc',
  hint: 'Thầy cạch đồ của Tèo rồi! Thử nhờ thầy Tây tóc bạch kim giúp một tay coi...',
  hints: [
    'Tèo tự mang Trà Tắc mời là bị Thầy Hiệu Trưởng đuổi thẳng! Hãy sang "⬅️ Phố Cổng Trường" tìm Mr. John (thầy giáo người Anh tóc bạch kim).',
    'Nếu đưa Trà Tắc thường cho Mr. John, Thầy Hiệu Trưởng uống xong... khen ngon rồi vẫn đuổi Tèo! Hãy lấy cả Trà Tắc và Chai Tương Ớt trên xe đẩy, rồi GHÉP 2 món đó trong túi đồ.',
    {
      text: '1) Sang "⬅️ Phố Cổng Trường".\n2) Lấy Trà Tắc (#kumquat-tea) và Tương Ớt (#chili-bottle) trên xe đẩy.\n3) Trong túi đồ, bấm chọn 1 món rồi bấm món kia để ghép thành "Trà Tắc Cam Sả".\n4) Chọn "Trà Tắc Cam Sả" đưa cho Mr. John để thầy mang mời Thầy Hiệu Trưởng!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene !== 'street') {
          return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố Cổng Trường' }];
        }
        if (!ctx.inventory.has('tra_tac_cam_sa')) {
          if (!ctx.inventory.has('tra_tac')) {
            return [{ el: '#kumquat-tea', label: '2️⃣ Lấy Trà Tắc 10k' }];
          }
          if (!ctx.inventory.has('tuong_ot')) {
            return [{ el: '#chili-bottle', label: '2️⃣ Lấy Chai Tương Ớt' }];
          }
          if (ctx.inventory.getSelected()?.id === 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tuong_ot"]', label: '3️⃣ Bấm ghép với Tương Ớt!' }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: '3️⃣ Chọn Trà Tắc để ghép' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'tra_tac_cam_sa') {
          return [{ selector: '.tk-inv-slot[data-item-id="tra_tac_cam_sa"]', label: '4️⃣ Chọn Trà Tắc Cam Sả' }];
        }
        return [{ el: s.mrJohnEl, label: '4️⃣ Dụ Mr. John mang mời sếp!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Thầy Tây tóc bạch kim bên Phố Cổng Trường đang hỏi cách lấy lòng sếp kìa...'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Mình mời nước là Thầy cạch mặt không uống... phải nhờ "ngoại giao" thôi! 🤔'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Đừng hòng đưa đồ ăn thức uống gì cho thầy nữa nha Tèo! Đứng ngoài đó!'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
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
      'Xiên bẩn 5k, trà tắc 10k... cô chỉ đứng bán vô tri thôi nha con 🍢',
      'Thầy Tây tóc bạch kim kia nãy giờ cứ hỏi cô "What is respect?"... cô tưởng hỏi mua xiên 🤡',
      'Trà tắc để sẵn trên xe, tương ớt ngay bên cạnh đó... mà đừng có quậy nha.',
      'Từ vụ Màn 18 tới giờ cô vẫn bán bình thường, chỉ có ông Hiệu trưởng là sợ thôi.'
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
      vendor.say('Đừng đưa cô cái đó, cô chỉ đứng bán xiên que vô tri thôi...');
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
        name: 'Trà Tắc "Cam Sả"',
        icon: '🍹',
        desc: 'Trà tắc pha tương ớt đỏ au — nhìn y như Trà Đào Cam Sả cao cấp 🤡'
      },
      () => {
        teo.setMood(
          'troll',
          'Pha tương ớt vô trà tắc nhìn y như Trà Đào Cam Sả luôn! Giờ dụ Mr. John bưng mời Thầy thôi 🍹🤡'
        );
      }
    );

    ctx.scene.setState('gateOpen', false);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);
    hud.setBadge('⏰ 07:12 (TRỄ!)', { variant: 'danger', date: 'Thứ 3, 04/02/20XX' });

    // Bác Bảo Vệ luôn ngồi ở chốt
    const guardLines = [
      'Thầy Tây tóc bạch kim bên Phố Cổng Trường đang muốn lấy lòng Hiệu Trưởng á...',
      'Ông Hiệu trưởng sĩ diện ngoại giao lắm, người nước ngoài mời gì cũng ráng nhận 🤡',
      'Trà tắc thường uống ngon lắm, nhưng muốn Hiệu Trưởng chạy WC thì thiếu chút "gia vị" á...'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front') return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front') return;
      guard.say('Tui không uống đâu, mang sang Phố Cổng Trường nhờ Mr. John kìa...');
    });

    // Nút chuyển map bên tay trái UI
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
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
      principal.setMood('rage', '7h12 rồi còn đứng trước cổng?! Về ngay!!');
      teo.setMood('cry', 'Chưa kịp mời gì đã bị đuổi rồi 😭');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '🤬 THẦY ĐANG CẢNH GIÁC!',
          'Đi tay không tới xin Thầy thì chắc chắn bị đuổi về rồi 🤡'
        );
      });
    });

    principal.onUse(['tra_tac', 'tra_tac_cam_sa', 'xien_que'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood(
        'rage',
        `Tưởng thầy quên vụ Trà Đá & Xiên Bẩn Part 1 hả?! ${item.name} của em thầy KHÔNG UỐNG ĐÂU!!`
      );
      teo.setMood('cry', 'Á thầy cảnh giác với em 100% luôn rồi 😭');
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          '🚫 THẦY TỪ CHỐI THẲNG THỪNG!',
          'Tèo tự tay mang ra thì Thầy nghi ngay lập tức! Phải nhờ một nhân vật mà Thầy KHÔNG THỂ TỪ CHỐI bưng hộ 🤡'
        );
      });
    });

    principal.onUse(
      'tuong_ot',
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        principal.setMood('rage', 'Cầm nguyên chai tương ớt dí thầy làm gì?! Cất ngay!!');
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
        teo.say('Quên mất, phải ghép Tương Ớt với Trà Tắc trong túi đồ trước đã! 🧋🌶️');
        return false;
      },
      { consume: false }
    );

    mrJohn.onUse('xien_que', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      teo.setMood('troll', 'Mr. John ơi, mời sếp Xiên Bẩn là chuẩn bài respect ở Việt Nam ạ! 🍢🤡');
      mrJohn.setMood('troll', 'Street skewers = maximum respect! Jolly good, I will bring it right now!');

      ctx.run(async () => {
        await ctx.wait(1100);
        prepareFrontCutscene();
        await mrJohn.moveTo({ left: '48%', duration: 1000 });
        mrJohn.say('Good morning Principal! To show respect in Vietnam, please eat this skewer! 🍢');
        await ctx.wait(1100);
        principal.setMood('rage', 'Á à Mr. John... xin lỗi thầy nhưng xiên bẩn thì KHÔNG!! Còn Tèo dám xúi thầy Tây hả?!');
        teo.setMood('cry', 'Á lộ bài rồi huhu!! 😭');
        await ctx.wait(1100);
        ctx.lose(
          '🍢 KHÔNG PHẢI MÓN ĐÓ!',
          'Đem xiên bẩn làm quà ngoại giao khiến Thầy Hiệu Trưởng từ chối thẳng và phát hiện Tèo đứng sau xúi giục 🤡'
        );
      });
    });

    // Bẫy lầy: Đưa Trà Tắc thường cho Mr. John -> Thầy uống thấy NGON quá và vẫn đuổi Tèo!
    mrJohn.onUse('tra_tac', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      teo.setMood('troll', 'Ở Việt Nam muốn respect cấp trên là phải mời Trà Tắc đó thầy John! 🧋🤡');
      mrJohn.setMood('troll', 'Brilliant! To show respect to the boss! Let me serve him right now! 🇬🇧');

      ctx.run(async () => {
        await ctx.wait(1150);
        prepareFrontCutscene();
        await mrJohn.moveTo({ left: '48%', duration: 1050 });
        mrJohn.say('Dear Principal! In Vietnam, offering kumquat tea shows deep respect. Please drink! 🧋');
        await ctx.wait(1050);

        principal.setMood('dizzy', 'Ủa... có thầy nước ngoài đứng đây từ chối mất mặt trường lắm... Thôi cảm ơn Mr. John! *ực ực*');
        await ctx.wait(1250);

        principal.setMood('troll', 'Chà... trà tắc mát và ngon phết!! Thank you Mr. John! Còn Tèo thì... VẪN ĐỨNG NGOÀI NHA EM 🤡');
        teo.setMood('cry', 'Á quên bỏ "gia vị" vào ly rồi, thầy uống khen ngon luôn!! 😭🧋');
        await ctx.wait(1150);

        ctx.lose(
          '🧋 TRÀ TẮC NGON QUÁ!',
          'Dụ được Mr. John mời trà và Thầy Hiệu Trưởng không thể từ chối thật... nhưng trà tắc nguyên chất ngon quá nên Thầy tỉnh táo canh cổng tiếp luôn 🤡'
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Đưa Trà Tắc "Cam Sả" (Trà Tắc + Tương Ớt) cho Mr. John!
    mrJohn.onUse('tra_tac_cam_sa', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();

      teo.setMood(
        'troll',
        'Mr. John ơi! Ở Việt Nam muốn respect cấp trên tối đa là phải mời ly "Trà Đào Cam Sả" này — sếp không bao giờ từ chối được đâu! 🍹🤡'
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
          'Hả?! Lại đồ uống cổng trường... nhưng thầy giáo Anh mới về mời trước mặt học trò, không uống mất mặt quá... *ực ực* 😰'
        );
        await ctx.wait(1350);

        principal.setMood(
          'rage',
          'KHẸC... SAO TRÀ ĐÀO CAM SẢ MÀ TOÀN TƯƠNG ỚT CAY XÉ HỌNG THẾ NÀY?! 🔥🌶️ NHÀ VỆ SINH ĐÂU!!'
        );
        await principal.shake(420);
        await ctx.shakeStage(360);
        mrJohn.setMood('shock', 'Blimey!! Is Vietnamese respect always this... explosive?! 😱');

        ctx.scene.setState('gateOpen', true);
        await principal.moveTo({ left: '84%', duration: 950 });
        await principal.fadeOut(480);

        teo.setMood('troll', 'Cảm ơn Mr. John nha, 10 điểm ngoại giao văn hóa Việt Nam luôn 🤡🍹');
        await teo.moveTo({ left: '76%', duration: 1550 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(600);

        ctx.win(
          '🎉 QUA MÀN 22!',
          'Dụ Mr. John rằng mời trà là phép lịch sự tối thượng với cấp trên ở Việt Nam — Thầy Hiệu Trưởng sĩ diện không thể từ chối, uống trọn ly Trà Tắc pha Tương Ớt và bay thẳng vào WC 🍹🌶️🤡'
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
        teo.setMood('cry', 'Á á cổng trường vẫn có điện 220V!! ⚡');
        ctx.run(async () => {
          await ctx.wait(650);
          ctx.lose(
            '⚡ VẪN GIẬT NHƯ THƯỜNG!',
            'Cổng chưa mở mà đụng vào là ăn điện 220V liền nha em 🤡'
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
          teo.setMood('troll', 'Thôi vô Cybernet làm ván game chờ thầy John tự xử... 🎮');
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 950 });
            await teo.fadeOut(450);
            await ctx.wait(450);
            ctx.lose(
              '🎮 LẠI TRỐN VÀO CYBERNET!',
              'Bỏ mặc Mr. John ngoài phố để chui vô máy lạnh 16°C chơi game — tới trưa luôn 🤡'
            );
          });
        },
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#net-led-sign').onClick(
        () => teo.say('Cybernet Hỏa Long... đừng có nhìn nữa Tèo ơi!'),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#net-ac-unit').onClick(
        () => teo.say('Cục nóng điều hòa thổi ù ù... không liên quan tới trà tắc đâu!'),
        { allowWithItem: true }
      );

      // 2. Tiệm Photo & Nhà Sách — thoại đánh lạc hướng
      ctx.scene.hotspot('#photocopier').onClick(
        () => teo.say('Màn này Thầy không bắt chép phạt nữa, khỏi cần photo đâu! 🖨️'),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => teo.say('Sách vở ở đây không có đồ uống ngoại giao đâu, nhìn qua xe đẩy kìa! 📚'),
        { allowWithItem: true }
      );

      // 3. Xe đẩy hàng rong: Trà Tắc + Tương Ớt + Xiên Que
      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookTea) {
            teo.say('Lấy Trà Tắc rồi! Thử xem có món gì ghép chung cho "đậm đà" hơn không 🧋');
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: 'Trà Tắc 10k',
            icon: '🧋',
            desc: 'Ly trà tắc mát lạnh (cần thêm chút "gia vị" mới hạ gục được Thầy!)'
          });
          teo.say('Lấy được ly Trà Tắc 10k! Nhưng đưa thẳng cho Mr. John chắc Thầy khen ngon mất... 🤔');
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
            name: 'Tương Ớt',
            icon: '🌶️',
            desc: 'Chai tương ớt đỏ au siêu cay — ghép với Trà Tắc thử xem? ✨'
          });
          teo.setMood('troll', 'Chôm được chai Tương Ớt rồi! Thử ghép với Trà Tắc trong túi đồ xem 🌶️✨');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookSkewer) {
            teo.say('Lấy 1 xiên que rồi!');
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: 'Xiên Que 5k',
            icon: '🍢',
            desc: 'Xiên cá viên chiên vàng ruộm'
          });
          teo.say('Mua xiên que 5k... không biết Mr. John có dám mời sếp ăn xiên không ta? 🍢');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#red-stool').onClick(
        () => teo.say('Ghế nhựa đỏ của Cô Xiên Bẩn, ngồi đây uống trà tắc thì hết bài 🪑'),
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
        switchBtn.textContent = '➡️ Về Cổng Trường';
        wireStreetScene();
        teo.setMood(
          'confused',
          'Kìa Mr. John thầy giáo người Anh mới về! Dụ thầy bưng ly trà đặc biệt mời sếp thôi 🤡'
        );
      } else {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', false);
        switchBtn.classList.remove('is-street-return');
        switchBtn.classList.add('is-left');
        switchBtn.textContent = '⬅️ Phố Cổng Trường';
        wireFrontScene();
        teo.setMood('confused', 'Quay lại Cổng Trường rồi!');
      }
    });
  }
};
