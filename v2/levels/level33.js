export const level33 = {
  id: 'level_33',
  title: 'Màn 33: Cổng Trường Đóng Kín!',
  hint: '07:30 rồi mà Thầy chặn cứng cổng, gắn cả biển Cấm Học Sinh! Tìm cách vào trường xem sao? 🤔',
  hints: [
    'Khoan đã! Trước khi loay hoay nhặt đồ phá cổng hay trèo tường, bạn đã chịu ĐỌC KỸ đồng hồ góc trên bên phải và tờ thông báo trước cổng chưa?! 👀',
    'Hôm nay là CHỦ NHẬT! Trường đang cho mượn địa điểm tổ chức thi chứng chỉ — học sinh được nghỉ học, cố chui vào trường làm gì cho bị Thầy bắt! Hãy sang Phố Cổng Trường tìm chỗ đúng bài Chủ Nhật.',
    {
      text: '1) Bấm "⬅️ Phố Cổng Trường".\n2) Bấm vào cửa kính Quán Net "CYBERNET HỎA LONG" (#net-glass-door) để Tèo vô chơi game — Chủ Nhật đi học làm gì!! 🎮🤡',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene !== 'street') {
          return [{ el: '#scene-switch-left', label: '1️⃣ Sang Phố Cổng Trường' }];
        }
        return [{ el: '#net-glass-door', label: '2️⃣ Chủ Nhật ra Quán Net! 🎮' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Ủa nay Chủ Nhật trường cho mượn tổ chức thi mà... cháu vác cặp tới chi vậy? 🗿'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Ơ sao nay trường dán thông báo gì tùm lum mà Thầy căng thế nhỉ... 🧐'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Hôm nay CHỦ NHẬT trường cho mượn làm điểm thi! Cấm học sinh bén mảng phá phách!! 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'street' | 'front' | 'back'
    let pickedLadder = false;
    let tookTea = false;
    let tookSkewer = false;

    ctx.state.getHintState = () => ({ currentScene });

    // Cô Xiên Bẩn (trên Phố)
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
      'Chủ Nhật mát trời ngồi bán xiên... Ủa Tèo, nay được nghỉ học mà sao mặt ngơ ngác vậy con? 🍢',
      'Thấy mấy anh học sinh kia nãy giờ chui tọt vô Cybernet Hỏa Long hết rồi kìa 🎮',
      'Hôm nay trong trường người ta mượn phòng thi chứng chỉ, đừng có chui vô phá nha con!'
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

    // Chú Công An gác điểm thi ở Cổng Sau
    const police = ctx.spawn('police', {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      width: 'clamp(108px, 10.8vw, 150px)',
      height: 'clamp(150px, 15vw, 210px)',
      mood: 'normal',
      speech: ''
    });
    police.setVisible(false);

    // Rải Nam sinh & Nữ sinh ở Phố Cổng Trường (tụ tập đi chơi Chủ Nhật)
    const male1 = ctx.spawn('male_student', {
      left: '29%',
      bottom: '12.5%',
      zIndex: 10,
      width: 'clamp(86px, 8.6vw, 120px)',
      height: 'clamp(124px, 12.4vw, 172px)',
      speech: ''
    });
    const female1 = ctx.spawn('female_student', {
      left: '52%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(86px, 8.6vw, 120px)',
      height: 'clamp(124px, 12.4vw, 172px)',
      speech: ''
    });
    [male1, female1].forEach(st => st.setVisible(false));

    const male1Lines = [
      'Chủ Nhật ở nhà chán quá, tụi tui rủ nhau ra Cybernet Hỏa Long quẩy vài ván nè! 🎮',
      'Thầy Hiệu Trưởng đang coi thi trong trường á, đừng chui vô đó nha Tèo!'
    ];
    let male1Idx = 0;
    male1.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        male1.say(male1Lines[male1Idx]);
        male1Idx = (male1Idx + 1) % male1Lines.length;
      },
      { allowWithItem: true }
    );

    const female1Lines = [
      'Nay Chủ Nhật trường cho mượn phòng thi rồi, học sinh được nghỉ cả ngày mà Tèo 🤭',
      'Mua truyện tranh ngoài Nhà sách xong vô Quán Net ngồi máy lạnh sướng hơn chứ!'
    ];
    let female1Idx = 0;
    female1.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        female1.say(female1Lines[female1Idx]);
        female1Idx = (female1Idx + 1) % female1Lines.length;
      },
      { allowWithItem: true }
    );

    // Tờ Thông Báo Hội Đồng Thi treo trước cổng (cố tình để người chịu đọc nhìn thấy rõ)
    const noticeEl = document.createElement('div');
    noticeEl.id = 'm33-exam-notice';
    noticeEl.innerHTML = `
      <div class="m33-notice-tag">📢 THÔNG BÁO (CHỦ NHẬT)</div>
      <div class="m33-notice-body">Trường cho mượn địa điểm <b>THI CHỨNG CHỈ</b>.<br>Học sinh <b>ĐƯỢC NGHỈ HỌC</b> — Cấm xâm nhập phá thi!</div>
    `;
    ctx.overlay(noticeEl);

    // Nút điều hướng 3 cảnh: Phố <-> Cổng Trước <-> Cổng Sau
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

    const updateNavButtons = () => {
      if (currentScene === 'front') {
        leftBtn.style.display = 'block';
        leftBtn.textContent = '⬅️ Phố Cổng Trường';
        rightBtn.style.display = 'block';
        rightBtn.classList.remove('is-street-return');
        rightBtn.textContent = '➡️ Cổng Sau';
        noticeEl.style.display = 'block';
      } else if (currentScene === 'street') {
        leftBtn.style.display = 'none';
        rightBtn.style.display = 'block';
        rightBtn.classList.add('is-street-return');
        rightBtn.textContent = '➡️ Về Cổng Trường';
        noticeEl.style.display = 'none';
      } else {
        leftBtn.style.display = 'block';
        leftBtn.textContent = '⬅️ Về Cổng Trường';
        rightBtn.style.display = 'none';
        noticeEl.style.display = 'none';
      }
    };

    const hideNavButtons = () => {
      leftBtn.style.display = 'none';
      rightBtn.style.display = 'none';
    };

    ctx.onCleanup(() => {
      noticeEl.style.display = 'none';
    });

    hud.setBadge('⏰ 07:30 (SỚM!)', {
      variant: 'success',
      title: 'Đọc kỹ thứ ngày tháng đi bạn ơi!',
      date: 'Chủ Nhật, 22/03/20XX'
    });

    // Bẫy troll cho ai thử tua ngược đồng hồ giống Màn 1
    hud.onBadgeClick(() => {
      if (ctx.isFinished()) return;
      ctx.finish();
      hideNavButtons();
      sfx.clock();
      hud.setBadge('⏰ 06:55 (SỚM!)', {
        variant: 'success',
        date: 'Chủ Nhật, 22/03/20XX'
      });
      teo.setMood('cry', 'Ơ tua giờ về 6h55 mà hôm nay VẪN LÀ CHỦ NHẬT à?! 😭');
      if (currentScene === 'front') {
        principal.setMood('troll', 'Tua về 5h sáng thì Chủ Nhật vẫn không có lịch học đâu em 🤡');
      }
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(
          '📅 KHÔNG CHỊU ĐỌC LỊCH À?!',
          'Đồng hồ ghi rành rành là CHỦ NHẬT — có tua ngược giờ thì trường vẫn đang tổ chức thi chứ không có học đâu 🤡'
        );
      });
    });

    // Hàm thua chung khi cố phá trường ngày Chủ Nhật
    const caughtDisturbingExam = (teoLine, bossLine, title, desc) => {
      if (ctx.isFinished()) return;
      ctx.finish();
      hideNavButtons();
      sfx.zap();
      if (currentScene === 'back') {
        police.setMood('troll', bossLine);
      } else if (currentScene === 'front') {
        principal.setMood('rage', bossLine);
      }
      teo.setMood('cry', teoLine);
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(title, desc);
      });
    };

    // Bác Bảo Vệ (chỉ nhắc nhở cực rõ ràng cho ai chịu đọc)
    const guardLines = [
      'Nay Chủ Nhật trường cho mượn tổ chức thi chứng chỉ... học sinh được nghỉ mà cháu tới làm gì? 🗿',
      'Đọc kỹ cái đồng hồ góc trên bên phải với tờ thông báo trước cổng đi kìa 👀',
      'Chủ Nhật thì sang Phố Cổng Trường kiếm quán nào ngồi chill đi, cố vào trường là bị bắt phá thi đó 🎮'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say('Chủ Nhật nghỉ học rồi, tui cũng không cần mấy món này đâu 🗿');
    });

    // Bấm tờ thông báo -> Tèo đọc to lên
    ctx.on(noticeEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;
      sfx.blip();
      teo.say('Ơ... "Hôm nay CHỦ NHẬT, trường cho mượn thi chứng chỉ — học sinh ĐƯỢC NGHỈ HỌC"?! 👀');
    });

    // Thầy Hiệu Trưởng (bất kỳ cách nào chạm tới Thầy đều bị tóm tội phá điểm thi)
    principal.onClick(() => {
      caughtDisturbingExam(
        'Thầy ơi cho em vào lớp học đi mà 😭',
        'CHỦ NHẬT CÓ LỚP NÀO DẠY ĐÂU TÈO?! Trường đang tổ chức thi chứng chỉ, về ngay!! 📏',
        '📅 KHÔNG CHỊU ĐỌC ĐỀ!',
        'Hôm nay là CHỦ NHẬT — trường cho mượn làm điểm thi chứ không có dạy học! Năn nỉ vào trường là bị đuổi thẳng cổ 🤡'
      );
    });

    principal.onWrongItem(item => {
      caughtDisturbingExam(
        `Á định dùng ${item.name} đánh lạc hướng mà quên nay Chủ Nhật 😭`,
        `Dám mang ${item.name} tới quậy Hội đồng thi ngày Chủ Nhật hả?! GHI BIÊN BẢN!! 🤬`,
        '🚨 PHÁ HOẠI ĐIỂM THI!',
        'Mọi mưu hèn kế bẩn vào trường hôm nay đều vô nghĩa — trường đang tổ chức thi ngày Chủ Nhật mà 🤡'
      );
    });

    police.onClick(() => {
      caughtDisturbingExam(
        'Á chú Công an gác thi Cổng Sau luôn rồi 😱',
        'Hôm nay Chủ Nhật trường là điểm thi nghiêm ngặt! Học sinh không phận sự miễn vào! 🚔',
        '🚔 ĐIỂM THI NGHIÊM NGẶT!',
        'Cổng Sau có Công An bảo vệ điểm thi ngày Chủ Nhật — không lọt nổi đâu, sang Phố nghỉ ngơi đi 🤡'
      );
    });

    police.onWrongItem(() => {
      caughtDisturbingExam(
        'Á lỡ đưa đồ cho Chú Công An gác thi rồi 😭',
        'Định hối lộ lực lượng bảo vệ điểm thi ngày Chủ Nhật hả?! Lên phường uống trà!! 🚔',
        '🚔 BẮT TẠI CỔNG SAU!',
        'Chủ Nhật trường đang coi thi, mang đồ ra Cổng Sau là bị hốt liền 🤡'
      );
    });

    function wireFrontScene() {
      vendor.setVisible(false);
      police.setVisible(false);
      [male1, female1].forEach(st => st.setVisible(false));
      guard.setVisible(true);
      principal.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      const signH = ctx.scene.hotspot('#sign-letter-h').el;
      if (signH) signH.style.opacity = pickedLadder ? '0' : '1';

      const triggerFrontGateTrap = () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        ctx.shakeStage();
        caughtDisturbingExam(
          'Á á cổng khóa điện mà hôm nay còn là Chủ Nhật!! ⚡😭',
          'ĐẬP CỔNG ĐỊNH PHÁ PHÒNG THI NGÀY CHỦ NHẬT HẢ?! BẮT LẠI!! 🤬',
          '⚡ PHÁ CỔNG NGÀY THI!',
          'Cổng vừa có điện 220V vừa có Hội đồng thi bên trong — Chủ Nhật nghỉ học mà cứ đòi vào là sao 🤡'
        );
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerFrontGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerFrontGateTrap, { allowWithItem: true });

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Bảng ghi: "Nghỉ học ngày Chủ Nhật — Cấm học sinh làm ồn khu vực thi!" 📜');
      });

      // Bẫy troll quen tay: Bóc chữ H leo tường như Màn 2 -> Bị Thầy bắt tội gián điệp đề thi!
      ctx.scene.hotspot('#sign-letter-h').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || pickedLadder) return;
          pickedLadder = true;
          if (signH) signH.style.opacity = '0';
          inventory.add({
            id: 'thang_h',
            name: 'Thang Chữ H',
            icon: '🪜',
            desc: 'Chiếc thang huyền thoại từ Màn 2 — nhưng khoan, nay thứ mấy nhỉ?'
          });
          teo.say('Lại bóc được Thang Chữ H nè! Nhưng mà trèo vô trường ngày Chủ Nhật làm gì ta... 🤔');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Tường trường đang có bảo vệ điểm thi... mà khoan, nay Chủ Nhật sao mình phải trèo?!');
      });

      ctx.scene.hotspot('#left-wall').onUse('thang_h', () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        caughtDisturbingExam(
          'Á mới leo lên nửa tường bị Thầy túm cổ luôn!! 😱🪜',
          'TRÈO TƯỜNG VÀO ĐIỂM THI NGÀY CHỦ NHẬT ĐỊNH LÀM GIÁN ĐIỆP ĐỀ THI HẢ TÈO?! 🤬📏',
          '🕵️ BỊ TÚM VÌ KHÔNG ĐỌC ĐỀ!',
          'Thấy chữ H là quen tay bắc thang trèo tường, quên luôn hôm nay là CHỦ NHẬT trường đang coi thi 🤡'
        );
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Thùng rác sạch bong — Chủ Nhật lao công cũng nghỉ, chỉ có người không đọc lịch mới tới trường thôi 🤡');
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Bụi cây có tờ rơi quảng cáo: "Cybernet Hỏa Long — Chủ Nhật giảm giá 3k/giờ!" 🎮👀');
      });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      police.setVisible(false);
      vendor.setVisible(true);
      [male1, female1].forEach(st => st.setVisible(true));
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });

      if (tookTea) ctx.scene.hotspot('#kumquat-tea').setVisible(false);
      if (tookSkewer) ctx.scene.hotspot('#skewer-tray').setVisible(false);

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || tookTea) return;
        tookTea = true;
        ctx.scene.hotspot('#kumquat-tea').setVisible(false);
        inventory.add({
          id: 'tra_tac',
          name: 'Trà Tắc',
          icon: '🥤',
          desc: 'Trà tắc giải khát ngày Chủ Nhật — mang về trường hối lộ giám thị là toang!'
        });
        teo.say('Mua ly Trà Tắc uống cho mát! Chủ Nhật rảnh quá không biết làm gì ngoài Phố nữa 🎮');
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || tookSkewer) return;
        tookSkewer = true;
        ctx.scene.hotspot('#skewer-tray').setVisible(false);
        inventory.add({
          id: 'xien_que',
          name: 'Xiên Bẩn',
          icon: '🍢',
          desc: 'Xiên nướng thơm lừng — đừng đem tới phòng thi kẻo bị đuổi!'
        });
        teo.say('Làm cây xiên bẩn ăn sáng Chủ Nhật! 🍢');
      });

      ctx.scene.hotspot('#chili-bottle').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Tương ớt siêu cay — nay không có ai để troll đâu, đừng quậy phá điểm thi!');
      });

      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Nhà sách Chủ Nhật bán toàn truyện tranh, không cần mua bút đi học đâu 📚');
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Máy photo đang in đề thi chứng chỉ cho trường bên cạnh... đừng đụng vô kẻo lên phường!');
      });

      ctx.scene.hotspot('#net-ac-unit').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Cục nóng điều hòa Cybernet Hỏa Long đang chạy phà phà mát rượi! ❄️');
      });

      // ĐÁP ÁN TROLL CHÍNH THỨC: Chủ Nhật nghỉ học -> Vào Quán Net chơi game!
      const enterNetCafe = () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        hideNavButtons();
        sfx.blip();
        teo.setMood(
          'troll',
          'KHOAN ĐÃ!! Hôm nay là CHỦ NHẬT trường mượn phòng thi mà!! Nghỉ học rồi — RA QUÁN NET THÔI!! 🎮🤡'
        );

        ctx.run(async () => {
          await ctx.wait(1100);
          await teo.moveTo({ left: '13%', duration: 1150 });
          await teo.fadeOut(450);
          ctx.win(
            '🎮 CHỦ NHẬT ĐI HỌC LÀM GÌ?!',
            'Chúc mừng bạn đã chịu ĐỌC KỸ thông báo & đồng hồ! Hôm nay là Chủ Nhật (trường cho mượn tổ chức thi chứng chỉ) — Tèo được nghỉ học cả ngày, vào Cybernet Hỏa Long cày MOBA thôi 🤡🖥️'
          );
        });
      };

      ctx.scene.hotspot('#net-glass-door').onClick(enterNetCafe, { allowWithItem: true });
      ctx.scene.hotspot('#net-led-sign').onClick(enterNetCafe, { allowWithItem: true });
    }

    function wireBackScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(false);
      [male1, female1].forEach(st => st.setVisible(false));
      police.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      const triggerBackCaught = () => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        caughtDisturbingExam(
          'Á chú Công An gác Cổng Sau bắt tại trận luôn!! 😭🚔',
          'Cổng Sau khóa bảo vệ Hội Đồng Thi ngày Chủ Nhật! Đứng lại!! 🚔🚨',
          '🚔 CỔNG SAU CŨNG BỊ TÓM!',
          'Hôm nay là CHỦ NHẬT trường cho mượn tổ chức thi — cả Cổng Trước lẫn Cổng Sau đều bị phong tỏa nghiêm ngặt 🤡'
        );
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerBackCaught, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerBackCaught, { allowWithItem: true });
      ctx.scene.hotspot('#left-wall').onUse('thang_h', triggerBackCaught, { consume: false });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        teo.say('Chú Công An đứng ngay kia canh điểm thi Chủ Nhật... không vào được đâu!');
      });

      ctx.scene.hotspot('#back-trash-area').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        teo.say('Không có gì trong bãi rác đâu, mà hôm nay Chủ Nhật mình tới trường làm gì nhỉ... 🤔');
      });

      ctx.scene.hotspot('#back-manhole').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        teo.say('Nắp cống đóng kín bưng!');
      });
    }

    const switchScene = target => {
      if (ctx.isFinished()) return;
      sfx.click();
      currentScene = target;
      if (target === 'street') {
        ctx.setScene('school_street');
        updateNavButtons();
        wireStreetScene();
      } else if (target === 'back') {
        ctx.setScene('school_back');
        updateNavButtons();
        wireBackScene();
      } else {
        ctx.setScene('school_front');
        updateNavButtons();
        wireFrontScene();
      }
    };

    ctx.on(leftBtn, 'click', () => {
      if (currentScene === 'front') switchScene('street');
      else if (currentScene === 'back') switchScene('front');
    });

    ctx.on(rightBtn, 'click', () => {
      if (currentScene === 'front') switchScene('back');
      else if (currentScene === 'street') switchScene('front');
    });

    updateNavButtons();
    wireFrontScene();
  }
};
