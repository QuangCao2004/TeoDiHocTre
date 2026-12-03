export const level23 = {
  id: 'level_23',
  category: 'craft',
  title: {
    vi: 'Màn 23: Trưa Quên Giờ Net',
    en: 'Level 23: Cybernet Lunch Break'
  },
  hint: {
    vi: 'Chơi net quên trễ 30 phút buổi chiều! Kiếm biến cố kéo Thầy ra phố coi...',
    en: 'Gamed at the Cybernet and showed up 30 minutes late for afternoon class! Cause a scene to lure The Principal out to the street...'
  },
  hints: [
    {
      vi: 'Đừng bấm đồng hồ 13:30 — Thầy bắt bài chiêu Màn 1 rồi! Cũng đừng chui ngược vào Cybernet hay lấy đồ ăn.',
      en: 'Don\'t click the 13:30 clock—The Principal already countered the Level 1 trick! Also skip going back inside the Cybernet or grabbing snacks.'
    },
    {
      vi: 'Sang "⬅️ Phố Cổng Trường", nhìn lên Cục Nóng Điều Hòa trên tường Cybernet Hỏa Long! Tèo với tay không tới, nhưng ở Nhà Sách Tri Thức kế bên có cây Thước Kẻ Vàng dài lắm...',
      en: 'Head to "⬅️ School Street" and look up at the AC Condenser on the Cybernet wall! Tèo can\'t reach it by hand, but Tri Thức Bookstore next door has a super long Golden Ruler...'
    },
    {
      text: {
        vi: '1) Bấm "⬅️ Phố Cổng Trường" bên tay trái.\n2) Bấm kệ Nhà Sách Tri Thức lấy Thước Kẻ Vàng 📏.\n3) Chọn Thước Kẻ Vàng rồi chọc vào Cục Nóng Điều Hòa (#net-ac-unit) trên tường Cybernet Hỏa Long để gây khói gọi Cứu Hỏa + Công An & dụ Thầy ra hóng drama!',
        en: '1) Click "⬅️ School Street" on the left.\n2) Click the Tri Thức Bookstore shelves to grab the Golden Ruler 📏.\n3) Select the Golden Ruler and poke the AC Condenser (#net-ac-unit) on Hỏa Long Cybernet\'s wall to start smoke, summon Firefighters + Police, and lure The Principal out for the drama!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene !== 'street') {
          return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
        }
        if (!ctx.inventory.has('thuoc_ke')) {
          return [{ el: '#stationery-shelves', label: ctx.L('2️⃣ Lấy Thước Kẻ Vàng', '2️⃣ Take Golden Ruler') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'thuoc_ke') {
          return [{ selector: '.tk-inv-slot[data-item-id="thuoc_ke"]', label: ctx.L('3️⃣ Chọn Thước Kẻ Vàng', '3️⃣ Select Golden Ruler') }];
        }
        return [{ el: '#net-ac-unit', label: ctx.L('3️⃣ Chọc Cục Nóng Điều Hòa!', '3️⃣ Poke the AC Condenser!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Trưa nắng 13h30 rồi... cục nóng quán Net kêu rè rè nghe ghê ghê.',
        en: '1:30 PM midday heat... that Cybernet AC unit is rattling kinda scary.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'panic',
      speech: {
        vi: 'Toang rồi!! Ngồi Cybernet quên giờ trễ hẳn 30 phút buổi chiều, vừa ra là bị Thầy chặn ngay cổng!! 😱',
        en: 'Busted!! Lost track of time gaming at the Cybernet—I\'m 30 minutes late for afternoon class and The Principal is blocking the gate!! 😱'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Quần áo nồng nặc mùi mì tôm quán Net!! Trễ 30 phút buổi chiều đầu tiên — ĐỨNG NGOÀI ĐÓ!!',
        en: 'Your uniform reeks of Cybernet instant noodles!! 30 minutes late to afternoon class — STAY RIGHT THERE!!'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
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
      L('Trưa nắng chang chang đứng bán xiên que vô tri... 🍢', 'Scorching afternoon sun, just out here selling skewers without a care... 🍢'),
      L('Cục nóng điều hòa quán Net kế bên chạy từ sáng tới trưa kêu rè rè như sắp nổ á...', 'That Cybernet AC unit next door has been roaring since morning like it\'s gonna blow...'),
      L('Thầy Hiệu trưởng nay mê hóng drama lắm, ngoài phố có biến là chạy ra coi liền!', 'The Principal loves street drama lately—any commotion out here and he\'ll sprint right out to gawk!')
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
      vendor.say(L('Cô chỉ bán xiên vô tri thôi, không sửa điều hòa đâu nha con...', 'I just sell street skewers, kiddo—I don\'t fix air conditioners...'));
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
    hud.setBadge(L('⏰ 13:30 (TRỄ!)', '⏰ 13:30 (LATE!)'), {
      variant: 'danger',
      title: L('Đồng hồ gắn keo 502 chống tua giờ!', 'Clock superglued with 502 against time-rewinding!'),
      date: L('Thứ 4, 05/02/20XX', 'Wed, 05/02/20XX')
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
        L('Tưởng thầy quên chiêu tua đồng hồ Màn 1 hả em?! Thầy dán keo 502 cứng ngắc rồi nha 🤡', 'Think I forgot the Level 1 clock-rewind trick?! I superglued it shut with 502 🤡')
      );
      teo.setMood('cry', L('Á thầy rút kinh nghiệm từ Part 1 luôn rồi huhu 😭', 'Oh no, he actually learned from Part 1 😭'));
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          L('⏰ CHIÊU CŨ BỊ BẮT BÀI!', '⏰ OLD TRICK COUNTERED!'),
          L('Đồng hồ đã được Thầy Hiệu Trưởng dán keo 502 sau vụ Màn 1 — không tua ngược được nữa đâu 🤡', 'The Principal superglued the clock after Level 1—no more rewinding time 🤡')
        );
      });
    });

    // Bác Bảo Vệ ngồi chốt
    const guardLines = [
      L('Quán Net chiều bật điều hòa hết công suất, cục nóng treo trên tường kêu ầm ầm kìa...', 'The Cybernet has its AC cranked to max—the condenser on that wall is rattling like crazy...'),
      L('Thầy Hiệu trưởng đứng chắn ngay cổng rồi, chỉ có chuyện lớn ngoài phố mới kéo thầy đi nổi.', 'The Principal is blocking the gate—only some huge commotion on the street could pull him away.'),
      L('Tui bảo vệ vô tri thôi, chiều nóng quá tui buồn ngủ...', 'I\'m just a clueless guard, this afternoon heat makes me sleepy...')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front') return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front') return;
      guard.say(L('Đừng đưa tui, mang sang Phố Cổng Trường xem có dùng làm gì được không...', 'Don\'t give that to me—take it to School Street and see if it\'s useful there...'));
    });

    // Nút chuyển map bên tay trái UI
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    // Tương tác Thầy Hiệu Trưởng ở Cổng Trường
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      principal.setMood('rage', L('Chơi net trễ 30 phút còn dám chạy thẳng vô cổng hả?! Đứng lại!!', '30 minutes late from gaming and you dare dash straight through the gate?! Freeze!!'));
      teo.setMood('cry', L('Á thầy đứng chắn hết cổng rồi 😭', 'Ack, he\'s blocking the whole gate 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('🛑 BỊ TÚM CỔ NGAY CỔNG!', '🛑 CAUGHT AT THE GATE!'),
          L('Thầy đang đứng canh ngay trước cổng trường — phải kéo Thầy rời khỏi cổng trước đã 🤡', 'The Principal is standing guard right at the gate—you have to lure him away first 🤡')
        );
      });
    });

    principal.onUse('thuoc_ke', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', L('Dám cầm thước kẻ nhựa ra so với thước gỗ của thầy hả?! Láo quá!!', 'Challenging my wooden yardstick with a plastic ruler?! How insolent!!'));
      teo.setMood('cry', L('Á múa rìu qua mắt thợ rồi 😭📏', 'Ugh, brought a plastic ruler to a yardstick fight 😭📏'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('📏 MÚA RÌU QUA MẮT THỢ!', '📏 OUTCLASSED!'),
          L('Cầm thước kẻ 30cm tới dọa Thầy Hiệu Trưởng — thước gỗ của Thầy dài gấp đôi em ơi 🤡', 'Threatening The Principal with a 30cm ruler—his wooden ruler is twice as long 🤡')
        );
      });
    });

    principal.onUse(['xien_que', 'tra_tac'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', L(`Chiều 13h30 rồi còn đem ${item.name} ra hối lộ thầy hả?! Về!!`, `1:30 PM and you're trying to bribe me with ${item.name}?! Go home!!`));
      teo.setMood('cry', L('Thầy không nhận đồ ăn nữa rồi huhu 😭', 'He won\'t take snacks anymore 😭'));
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('🍢 KHÔNG NHẬN HỐI LỘ!', '🍢 NO BRIBES ACCEPTED!'),
          L('Thầy cạch mấy món ăn uống vỉa hè từ Part 1 rồi em ơi 🤡', 'The Principal swore off street snacks way back in Part 1 🤡')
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
          principal.setMood('rage', L('Cổng mở nhưng THẦY ĐỨNG ĐÂY!! Định chuồn qua nách thầy à?!', 'The gate\'s open, BUT I\'M RIGHT HERE!! Planning to slip past me?!'));
          teo.setMood('panic', L('Á thầy chụp cổ áo em rồi!! 😱', 'Ack, he grabbed my collar!! 😱'));
          ctx.run(async () => {
            await ctx.wait(750);
            ctx.lose(
              L('🤡 CỔNG MỞ NHƯNG THẦY CANH!', '🤡 OPEN GATE, GUARDED BY BOSS!'),
              L('Cổng không khóa điện thật, nhưng Thầy Hiệu Trưởng đứng án ngữ ngay cửa tóm gọn Tèo tại chỗ 🤡', 'Sure, the gate isn\'t electrified—but The Principal is standing right there and nabbed Tèo on the spot 🤡')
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
          teo.setMood('troll', L('Thôi Thầy canh gắt quá, vô Cybernet làm ván game tới tối cho khỏe... 🎮', 'The Principal\'s guarding too hard—might as well game in the Cybernet till night... 🎮'));
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 950 });
            await teo.fadeOut(450);
            await ctx.wait(450);
            ctx.lose(
              L('🎮 BỎ HỌC ĐI NET LUÔN!', '🎮 DITCHED SCHOOL FOR GAMING!'),
              L('Tèo chui thẳng vào Cybernet cày game, Thầy Hiệu Trưởng cũng chẳng thèm quan tâm... nhưng nhiệm vụ là đưa Tèo VÀO TRƯỜNG mà em ơi 🤡', 'Tèo marched right back into the Cybernet and The Principal didn\'t care... except the goal is getting Tèo INTO SCHOOL 🤡')
            );
          });
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#net-led-sign').onClick(
        () => teo.say(L('Biển LED sáng rực... nhưng nhìn lên cục nóng điều hòa phía trên xem! 👀', 'Bright LED sign... wait, look up at that AC condenser above it! 👀')),
        { allowWithItem: true }
      );

      // 2. Cục nóng điều hòa — ĐÁP ÁN: Chọc bằng Thước Kẻ Vàng để kéo drama ra phố!
      const acHotspot = ctx.scene.hotspot('#net-ac-unit');
      acHotspot.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        if (tookRuler) {
          teo.say(L('Chọn Thước Kẻ Vàng trong túi đồ rồi chọc lên Cục Nóng Điều Hòa xem! 📏', 'Select the Golden Ruler in your inventory and poke the AC Condenser! 📏'));
        } else {
          teo.say(L('Cục nóng điều hòa treo cao quá, với tay không tới! Kiếm cây gì dài dài để chọc thử coi...', 'The AC condenser is mounted too high to reach by hand! Need something long to poke it...'));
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
          teo.setMood('troll', L('Lấy cây thước chọc vô cánh quạt cục nóng coi sao... CHỌC!! 📏🤡', 'Let\'s jam this ruler into the AC fan blades... POKE!! 📏🤡'));
          await teo.moveTo({ left: '15%', duration: 950 });
          sfx.zap();
          await ctx.shakeStage(360);
          smokeEl.classList.add('active');

          vendor.setMood('shock', L('ỐI GIỜI ƠI!! CỤC NÓNG QUÁN NET BỐC KHÓI CHÁY RỒI BÀ CON ƠI!! 🔥😱', 'OH MY GOODNESS!! THE CYBERNET AC IS ON FIRE!! HELP!! 🔥😱'));
          await ctx.wait(700);

          // Chú Cứu Hỏa & Chú Công An cùng lao tới hiện trường!
          firefighter.setVisible(true);
          firefighter.setMood('shock', L('CỨU HỎA ĐÂY!! CHÁY CYBERNET HỎA LONG À?! ĐỨNG LÙI RA!! 🚒', 'FIRE DEPARTMENT!! FIRE AT HỎA LONG CYBERNET?! STEP BACK!! 🚒'));
          await firefighter.moveTo({ left: '6%', duration: 800 });

          police.setVisible(true);
          police.setMood('shock', L('CÔNG AN ĐÂY!! AI PHÁ CỤC NÓNG QUÁN NET THẾ NÀY?! LẬP BIÊN BẢN!! 🚨', 'POLICE!! WHO SABOTAGED THIS CYBERNET AC?! FILING A REPORT!! 🚨'));
          await police.moveTo({ left: '27%', duration: 800 });
          await ctx.wait(550);

          // Thầy Hiệu Trưởng hóng drama chạy tọt từ Cổng Trường sang Phố!
          principal.setVisible(true);
          principal.setPos({ left: '108%', bottom: '12%', zIndex: 11 });
          principal.setMood('dizzy', L('HẢ?! CÓ CẢ CỨU HỎA LẪN CÔNG AN NGOÀI PHỐ À?! ĐỂ THẦY RA HÓNG DRAMA!! 👀🔥🚨', 'WHAT?! FIREFIGHTERS AND POLICE ON THE STREET?! GOTTA SEE THIS DRAMA!! 👀🔥🚨'));
          await principal.moveTo({ left: '56%', duration: 1150 });
          await ctx.wait(900);

          teo.setMood('troll', L('Cứu hỏa, Công an, Hiệu Trưởng tụ tập hết ngoài phố rồi!! Tèo chuồn về Cổng Trường đây 🤡💨', 'Firefighters, Police, AND The Principal are all busy gawking out here!! Time to sneak into school 🤡💨'));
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
          guard.setMood('blank', L('... (Vô tri) Ủa Thầy Hiệu Trưởng chạy đâu mất rồi?', '... (Clueless) Huh, where did The Principal run off to?'));
          teo.el.style.transition = 'none';
          teo.setPos({ left: '-12%', bottom: '13%', zIndex: 10 });
          void teo.el.offsetWidth;

          await teo.moveTo({ left: '76%', duration: 1650 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(550);

          ctx.win(
            L('🎉 QUA MÀN 23!', '🎉 LEVEL 23 CLEARED!'),
            L('Chiều đầu tiên chơi net quên giờ bị Thầy tóm cổ ngay cổng — Tèo chọc cục nóng điều hòa bốc khói gọi cả Chú Cứu Hỏa lẫn Chú Công An tới, kéo Thầy chạy ra phố hóng drama để chuồn thẳng vào lớp 🚒🚨🤡', 'Caught arriving late from the Cybernet—Tèo jammed the AC condenser to trigger smoke, summoning Firefighters & Police so The Principal sprinted out to watch the drama while Tèo strolled straight into class 🚒🚨🤡')
          );
        });
      });

      // 3. Nhà Sách Tri Thức — Lấy Thước Kẻ Vàng
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookRuler) {
            teo.say(L('Lấy cây Thước Kẻ Vàng rồi! Nhìn xem trên tường quán Net có cái gì treo cao không 📏', 'Already got the Golden Ruler! Check what\'s mounted high on the Cybernet wall 📏'));
            return;
          }
          tookRuler = true;
          inventory.add({
            id: 'thuoc_ke',
            name: L('Thước Kẻ Vàng', 'Golden Ruler'),
            icon: '📏',
            desc: L('Cây thước nhựa dài ngoằng của Nhà Sách Tri Thức — đủ tầm với lên tầng 2!', 'An absurdly long plastic ruler from Tri Thức Bookstore — reaches second-floor heights!')
          });
          teo.say(L('Mua được cây Thước Kẻ Vàng dài ngoằng nè! Dùng chọc cái gì trên cao được ta? 📏', 'Scored an extra-long Golden Ruler! What high-up thing could I poke with this? 📏'));
        },
        { allowWithItem: true }
      );

      // 4. Tiệm Photo & Xe Xiên Que (đánh lạc hướng)
      ctx.scene.hotspot('#photocopier').onClick(
        () => teo.say(L('Cô Ba đang nghỉ trưa rồi, máy photo không giải quyết được vụ trễ 30 phút này đâu! 🖨️', 'Ms. Ba is on lunch break—a photocopier won\'t fix being 30 minutes late! 🖨️')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookSkewer) return;
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: L('Xiên Que 5k', '5k Street Skewer'),
            icon: '🍢',
            desc: L('Xiên cá viên chiên buổi trưa', 'Afternoon fried fishball skewer')
          });
          teo.say(L('Lấy xiên que ăn lót dạ... chắc Thầy không tha vì 1 xiên que đâu 🍢', 'Grabbed a quick skewer snack... doubt The Principal will forgive me for one skewer 🍢'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookTea) return;
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: L('Trà Tắc 10k', '10k Kumquat Tea'),
            icon: '🧋',
            desc: L('Ly trà tắc trưa nắng', 'Sunny afternoon kumquat tea')
          });
          teo.say(L('Làm ly trà tắc giải nhiệt... mà không có trò gì đặc biệt đâu 🧋', 'Grabbed a kumquat tea to cool down... nothing special about it though 🧋'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => teo.say(L('Chai tương ớt hết đất diễn rồi, trưa nay chơi hệ drama cơ! 🌶️', 'Chili sauce is retired this level—this afternoon calls for pure drama! 🌶️')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#red-stool').onClick(
        () => teo.say(L('Ghế nhựa đỏ thấp xỉn, đứng lên cũng không với tới cục nóng điều hòa đâu 🪑', 'That tiny red stool is way too short to reach the AC condenser 🪑')),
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
          L('Về lại Phố Cổng Trường nơi vừa trốn học chơi net... làm sao kéo Thầy khỏi cổng bây giờ? 🤔', 'Back on School Street where I just gamed... how do I lure The Principal away from the gate? 🤔')
        );
      } else {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', true);
        switchBtn.classList.remove('is-street-return');
        switchBtn.classList.add('is-left');
        switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        wireFrontScene();
        teo.setMood('panic', L('Thầy vẫn đứng chắn ngay cổng kìa!! 😱', 'The Principal is still blocking the gate!! 😱'));
      }
    });
  }
};
