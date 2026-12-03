export const level23 = {
  id: 'level_23',
  title: 'Màn 23: Trưa Quên Giờ Net',
  hint: 'Chơi net quên trễ 30 phút buổi chiều! Kiếm biến cố kéo Thầy ra phố coi...',
  hints: [
    'Đừng bấm đồng hồ 13:30 — Thầy bắt bài chiêu Màn 1 rồi! Cũng đừng chui ngược vào Cybernet hay lấy đồ ăn.',
    'Sang "⬅️ Phố Cổng Trường", nhìn lên Cục Nóng Điều Hòa trên tường Cybernet Hỏa Long! Tèo với tay không tới, nhưng ở Nhà Sách Tri Thức kế bên có cây Thước Kẻ Vàng dài lắm...',
    {
      text: '1) Bấm "⬅️ Phố Cổng Trường" bên tay trái.\n2) Bấm kệ Nhà Sách Tri Thức lấy Thước Kẻ Vàng 📏.\n3) Chọn Thước Kẻ Vàng rồi chọc vào Cục Nóng Điều Hòa (#net-ac-unit) trên tường Cybernet Hỏa Long để gây khói gọi Cứu Hỏa + Công An & dụ Thầy ra hóng drama!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene !== 'street') {
          return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố Cổng Trường' }];
        }
        if (!ctx.inventory.has('thuoc_ke')) {
          return [{ el: '#stationery-shelves', label: '2️⃣ Lấy Thước Kẻ Vàng' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'thuoc_ke') {
          return [{ selector: '.tk-inv-slot[data-item-id="thuoc_ke"]', label: '3️⃣ Chọn Thước Kẻ Vàng' }];
        }
        return [{ el: '#net-ac-unit', label: '3️⃣ Chọc Cục Nóng Điều Hòa!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Trưa nắng 13h30 rồi... cục nóng quán Net kêu rè rè nghe ghê ghê.'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'panic',
      speech: 'Toang rồi!! Ngồi Cybernet quên giờ trễ hẳn 30 phút buổi chiều, vừa ra là bị Thầy chặn ngay cổng!! 😱'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Quần áo nồng nặc mùi mì tôm quán Net!! Trễ 30 phút buổi chiều đầu tiên — ĐỨNG NGOÀI ĐÓ!!'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let tookRuler = false;
    let tookSkewer = false;
    let tookTea = false;

    // Cô Xiên Bẩn (vô tri sát xe đẩy)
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
      'Trưa nắng chang chang đứng bán xiên que vô tri... 🍢',
      'Cục nóng điều hòa quán Net kế bên chạy từ sáng tới trưa kêu rè rè như sắp nổ á...',
      'Thầy Hiệu trưởng nay mê hóng drama lắm, ngoài phố có biến là chạy ra coi liền!'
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
      vendor.say('Cô chỉ bán xiên vô tri thôi, không sửa điều hòa đâu nha con...');
    });

    // Chú Cứu Hỏa & Chú Công An (ẩn cho tới khi cục nóng bốc khói!)
    const firefighter = ctx.spawn('firefighter', {
      left: '-18%',
      bottom: '12%',
      zIndex: 12,
      width: 'clamp(112px, 11.2vw, 156px)',
      height: 'clamp(156px, 15.6vw, 218px)',
      mood: 'shock',
      speech: ''
    });
    firefighter.setVisible(false);

    const police = ctx.spawn('police', {
      left: '-18%',
      bottom: '12%',
      zIndex: 12,
      width: 'clamp(112px, 11.2vw, 156px)',
      height: 'clamp(156px, 15.6vw, 218px)',
      mood: 'shock',
      speech: ''
    });
    police.setVisible(false);

    // Hiệu ứng khói bốc lên từ Cục Nóng Điều Hòa
    const smokeEl = document.createElement('div');
    smokeEl.id = 'ac-smoke-fx';
    smokeEl.innerHTML = `
      <span class="smoke-puff" style="left:8%;">💨</span>
      <span class="smoke-puff">🔥</span>
      <span class="smoke-puff">💨</span>
    `;
    ctx.overlay(smokeEl);

    ctx.state.getHintState = () => ({ currentScene });

    // Cổng chiều mở sẵn nhưng Thầy Hiệu Trưởng đứng án ngữ bắt tại trận!
    ctx.scene.setState('gateOpen', true);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);
    hud.setBadge('⏰ 13:30 (TRỄ!)', {
      variant: 'danger',
      title: 'Đồng hồ gắn keo 502 chống tua giờ!',
      date: 'Thứ 4, 05/02/20XX'
    });

    // Bẫy troll 1: Bấm đồng hồ HUD -> Bị Thầy bắt bài Màn 1!
    hud.onBadgeClick(() => {
      if (ctx.isFinished()) return;
      ctx.finish();
      sfx.zap();
      if (currentScene !== 'front') {
        switchBtn.style.display = 'none';
        vendor.setVisible(false);
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', true);
        guard.setVisible(true);
        principal.setVisible(true);
        teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      }
      principal.setMood(
        'troll',
        'Tưởng thầy quên chiêu tua đồng hồ Màn 1 hả em?! Thầy dán keo 502 cứng ngắc rồi nha 🤡'
      );
      teo.setMood('cry', 'Á thầy rút kinh nghiệm từ Part 1 luôn rồi huhu 😭');
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          '⏰ CHIÊU CŨ BỊ BẮT BÀI!',
          'Đồng hồ đã được Thầy Hiệu Trưởng dán keo 502 sau vụ Màn 1 — không tua ngược được nữa đâu 🤡'
        );
      });
    });

    // Bác Bảo Vệ ngồi chốt
    const guardLines = [
      'Quán Net chiều bật điều hòa hết công suất, cục nóng treo trên tường kêu ầm ầm kìa...',
      'Thầy Hiệu trưởng đứng chắn ngay cổng rồi, chỉ có chuyện lớn ngoài phố mới kéo thầy đi nổi.',
      'Tui bảo vệ vô tri thôi, chiều nóng quá tui buồn ngủ...'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front') return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front') return;
      guard.say('Đừng đưa tui, mang sang Phố Cổng Trường xem có dùng làm gì được không...');
    });

    // Nút chuyển map bên tay trái UI
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
    ctx.overlay(switchBtn);

    // Tương tác Thầy Hiệu Trưởng ở Cổng Trường
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      principal.setMood('rage', 'Chơi net trễ 30 phút còn dám chạy thẳng vô cổng hả?! Đứng lại!!');
      teo.setMood('cry', 'Á thầy đứng chắn hết cổng rồi 😭');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '🛑 BỊ TÚM CỔ NGAY CỔNG!',
          'Thầy đang đứng canh ngay trước cổng trường — phải kéo Thầy rời khỏi cổng trước đã 🤡'
        );
      });
    });

    principal.onUse('thuoc_ke', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', 'Dám cầm thước kẻ nhựa ra so với thước gỗ của thầy hả?! Láo quá!!');
      teo.setMood('cry', 'Á múa rìu qua mắt thợ rồi 😭📏');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          '📏 MÚA RÌU QUA MẮT THỢ!',
          'Cầm thước kẻ 30cm tới dọa Thầy Hiệu Trưởng — thước gỗ của Thầy dài gấp đôi em ơi 🤡'
        );
      });
    });

    principal.onUse(['xien_que', 'tra_tac'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', `Chiều 13h30 rồi còn đem ${item.name} ra hối lộ thầy hả?! Về!!`);
      teo.setMood('cry', 'Thầy không nhận đồ ăn nữa rồi huhu 😭');
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          '🍢 KHÔNG NHẬN HỐI LỘ!',
          'Thầy cạch mấy món ăn uống vỉa hè từ Part 1 rồi em ơi 🤡'
        );
      });
    });

    function wireFrontScene() {
      guard.setVisible(true);
      principal.setVisible(true);
      principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
      vendor.setVisible(false);
      firefighter.setVisible(false);
      police.setVisible(false);
      smokeEl.classList.remove('active');
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });

      // Bấm cổng khi Thầy vẫn còn đứng canh -> Bị túm!
      ctx.scene.hotspot('#gate-doors').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished()) return;
          ctx.finish();
          principal.setMood('rage', 'Cổng mở nhưng THẦY ĐỨNG ĐÂY!! Định chuồn qua nách thầy à?!');
          teo.setMood('panic', 'Á thầy chụp cổ áo em rồi!! 😱');
          ctx.run(async () => {
            await ctx.wait(750);
            ctx.lose(
              '🤡 CỔNG MỞ NHƯNG THẦY CANH!',
              'Cổng không khóa điện thật, nhưng Thầy Hiệu Trưởng đứng án ngữ ngay cửa tóm gọn Tèo tại chỗ 🤡'
            );
          });
        },
        { allowWithItem: true }
      );
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      teo.setPos({ left: '48%', bottom: '12%', zIndex: 10 });

      // 1. Cybernet Hỏa Long — Bẫy bỏ học đi net (Thầy mặc kệ, nhưng vẫn thua vì Tèo không vào trường!)
      ctx.scene.hotspot('#net-glass-door').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          ctx.finish();
          switchBtn.style.display = 'none';
          teo.setMood('troll', 'Thôi Thầy canh gắt quá, vô Cybernet làm ván game tới tối cho khỏe... 🎮');
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 950 });
            await teo.fadeOut(450);
            await ctx.wait(450);
            ctx.lose(
              '🎮 BỎ HỌC ĐI NET LUÔN!',
              'Tèo chui thẳng vào Cybernet cày game, Thầy Hiệu Trưởng cũng chẳng thèm quan tâm... nhưng nhiệm vụ là đưa Tèo VÀO TRƯỜNG mà em ơi 🤡'
            );
          });
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#net-led-sign').onClick(
        () => teo.say('Biển LED sáng rực... nhưng nhìn lên cục nóng điều hòa phía trên xem! 👀'),
        { allowWithItem: true }
      );

      // 2. Cục nóng điều hòa — ĐÁP ÁN: Chọc bằng Thước Kẻ Vàng để kéo drama ra phố!
      const acHotspot = ctx.scene.hotspot('#net-ac-unit');
      acHotspot.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        if (tookRuler) {
          teo.say('Chọn Thước Kẻ Vàng trong túi đồ rồi chọc lên Cục Nóng Điều Hòa xem! 📏');
        } else {
          teo.say('Cục nóng điều hòa treo cao quá, với tay không tới! Kiếm cây gì dài dài để chọc thử coi...');
        }
      });

      acHotspot.onUse('thuoc_ke', () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';

        // Đặt hiệu ứng khói ngay vị trí #net-ac-unit
        const stageRect = ctx.stageEl.getBoundingClientRect();
        const acRect = acHotspot.el.getBoundingClientRect();
        smokeEl.style.left = `${acRect.left - stageRect.left + 8}px`;
        smokeEl.style.top = `${acRect.top - stageRect.top - 18}px`;
        smokeEl.style.width = `${acRect.width}px`;
        smokeEl.style.height = `${acRect.height}px`;

        ctx.run(async () => {
          teo.setMood('troll', 'Lấy cây thước chọc vô cánh quạt cục nóng coi sao... CHỌC!! 📏🤡');
          await teo.moveTo({ left: '15%', duration: 950 });
          sfx.zap();
          await ctx.shakeStage(360);
          smokeEl.classList.add('active');

          vendor.setMood('shock', 'ỐI GIỜI ƠI!! CỤC NÓNG QUÁN NET BỐC KHÓI CHÁY RỒI BÀ CON ƠI!! 🔥😱');
          await ctx.wait(700);

          // Chú Cứu Hỏa & Chú Công An cùng lao tới hiện trường!
          firefighter.setVisible(true);
          firefighter.setMood('shock', 'CỨU HỎA ĐÂY!! CHÁY CYBERNET HỎA LONG À?! ĐỨNG LÙI RA!! 🚒');
          await firefighter.moveTo({ left: '6%', duration: 800 });

          police.setVisible(true);
          police.setMood('shock', 'CÔNG AN ĐÂY!! AI PHÁ CỤC NÓNG QUÁN NET THẾ NÀY?! LẬP BIÊN BẢN!! 🚨');
          await police.moveTo({ left: '27%', duration: 800 });
          await ctx.wait(550);

          // Thầy Hiệu Trưởng hóng drama chạy tọt từ Cổng Trường sang Phố!
          principal.setVisible(true);
          principal.setPos({ left: '108%', bottom: '12%', zIndex: 11 });
          principal.setMood('dizzy', 'HẢ?! CÓ CẢ CỨU HỎA LẪN CÔNG AN NGOÀI PHỐ À?! ĐỂ THẦY RA HÓNG DRAMA!! 👀🔥🚨');
          await principal.moveTo({ left: '56%', duration: 1150 });
          await ctx.wait(900);

          teo.setMood('troll', 'Cứu hỏa, Công an, Hiệu Trưởng tụ tập hết ngoài phố rồi!! Tèo chuồn về Cổng Trường đây 🤡💨');
          await teo.moveTo({ left: '106%', duration: 1200 });

          // Chuyển sang Cổng Trường trống trơn -> Tèo đi thẳng vào lớp!
          smokeEl.classList.remove('active');
          vendor.setVisible(false);
          firefighter.setVisible(false);
          police.setVisible(false);
          principal.setVisible(false);
          ctx.setScene('school_front');
          ctx.scene.setState('gateOpen', true);
          guard.setVisible(true);
          guard.setMood('blank', '... (Vô tri) Ủa Thầy Hiệu Trưởng chạy đâu mất rồi?');
          teo.el.style.transition = 'none';
          teo.setPos({ left: '-12%', bottom: '13%', zIndex: 10 });
          void teo.el.offsetWidth;

          await teo.moveTo({ left: '76%', duration: 1650 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(550);

          ctx.win(
            '🎉 QUA MÀN 23!',
            'Chiều đầu tiên chơi net quên giờ bị Thầy tóm cổ ngay cổng — Tèo chọc cục nóng điều hòa bốc khói gọi cả Chú Cứu Hỏa lẫn Chú Công An tới, kéo Thầy chạy ra phố hóng drama để chuồn thẳng vào lớp 🚒🚨🤡'
          );
        });
      });

      // 3. Nhà Sách Tri Thức — Lấy Thước Kẻ Vàng
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookRuler) {
            teo.say('Lấy cây Thước Kẻ Vàng rồi! Nhìn xem trên tường quán Net có cái gì treo cao không 📏');
            return;
          }
          tookRuler = true;
          inventory.add({
            id: 'thuoc_ke',
            name: 'Thước Kẻ Vàng',
            icon: '📏',
            desc: 'Cây thước nhựa dài ngoằng của Nhà Sách Tri Thức — đủ tầm với lên tầng 2!'
          });
          teo.say('Mua được cây Thước Kẻ Vàng dài ngoằng nè! Dùng chọc cái gì trên cao được ta? 📏');
        },
        { allowWithItem: true }
      );

      // 4. Tiệm Photo & Xe Xiên Que (đánh lạc hướng)
      ctx.scene.hotspot('#photocopier').onClick(
        () => teo.say('Cô Ba đang nghỉ trưa rồi, máy photo không giải quyết được vụ trễ 30 phút này đâu! 🖨️'),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookSkewer) return;
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: 'Xiên Que 5k',
            icon: '🍢',
            desc: 'Xiên cá viên chiên buổi trưa'
          });
          teo.say('Lấy xiên que ăn lót dạ... chắc Thầy không tha vì 1 xiên que đâu 🍢');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookTea) return;
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: 'Trà Tắc 10k',
            icon: '🧋',
            desc: 'Ly trà tắc trưa nắng'
          });
          teo.say('Làm ly trà tắc giải nhiệt... mà không có trò gì đặc biệt đâu 🧋');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => teo.say('Chai tương ớt hết đất diễn rồi, trưa nay chơi hệ drama cơ! 🌶️'),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#red-stool').onClick(
        () => teo.say('Ghế nhựa đỏ thấp xỉn, đứng lên cũng không với tới cục nóng điều hòa đâu 🪑'),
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
          'Về lại Phố Cổng Trường nơi vừa trốn học chơi net... làm sao kéo Thầy khỏi cổng bây giờ? 🤔'
        );
      } else {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', true);
        switchBtn.classList.remove('is-street-return');
        switchBtn.classList.add('is-left');
        switchBtn.textContent = '⬅️ Phố Cổng Trường';
        wireFrontScene();
        teo.setMood('panic', 'Thầy vẫn đứng chắn ngay cổng kìa!! 😱');
      }
    });
  }
};
