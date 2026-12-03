export const level40 = {
  id: 'level_40',
  title: 'Màn 40: Ngày Thi Học Kỳ 2 (Part 2 Finale)',
  hint: '06:30 đi siêu sớm ngày thi Học Kỳ 2, cổng mở toang, Thầy cũng mời vào... vô thi thôi! ✏️',
  hints: [
    'Khi bấm cổng lần đầu, Tèo mới nhớ mình mang đủ Casio rồi nhưng lại QUÊN BÚT TÔ TRẮC NGHIỆM! Đừng cố đi thi tay không ở lần bấm thứ hai nhé.',
    'Máy quét phiếu trắc nghiệm OMR rất kén bút: Bút Lông Dầu (thùng rác) lem giấy, Bút Chì Kim (bụi cây) dễ gãy ngòi, Bút Bi (Nhà Sách) không tẩy/quét được, còn Bút Chì 4H (Thầy KHTN) thì quá nhạt! Ai bên Phố đang giữ cây Bút Chì 2B chuẩn?',
    {
      text: '1) Sang Phố Cổng Trường: bấm vào Mr. John để mượn cây ✏️ Bút Chì 2B chuẩn.\n2) Về Cổng Trường rồi bấm thẳng vào Cổng (hoặc dùng Bút Chì 2B lên Tèo/Thầy) để vào phòng thi phá đảo Part 2!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.took2B) {
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố tìm Bút Chì 2B' }];
          }
          return [{ el: s.johnEl, label: '1️⃣ Mượn Bút Chì 2B từ Mr. John' }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '2️⃣ Về Cổng Trường đi thi!' }];
        }
        return [{ el: '#gate-doors', label: '2️⃣ Bấm vào cổng đi thi!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Chúc thi Học Kỳ 2 tốt nha... cây 2B của tui hồi sáng cho Mr. John bên Phố mượn rồi 🗿✏️'
    },
    principal: {
      left: '67%',
      mood: 'troll',
      speech: 'Ồ nay đi sớm thế Tèo! Thi Học Kỳ 2 môn Trắc Nghiệm đó, cổng mở rồi vô phòng thi luôn đi em!'
    },
    teo: {
      left: '15%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: 'Haha 06:30 siêu sớm ngày thi Học Kỳ 2! Lần này cầm sẵn Casio fx-580VN X rồi, vào thẳng cổng thôi 🤡'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let warnedNoPen = false;
    let took2B = false;
    let took4H = false;
    let tookBallpoint = false;
    let tookMechPencil = false;
    let tookMarker = false;

    // Bạn bè đứng chúc thi ở Cổng Trường
    const maleStudent = ctx.spawn('male_student', {
      left: '33%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: 'Nay thi Trắc Nghiệm Học Kỳ 2 đó, run quá!'
    });
    const femaleStudent = ctx.spawn('female_student', {
      left: '45%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: 'Nhớ tô bằng đúng chuẩn bút chì cho máy OMR quét nha Tèo 🤭'
    });

    // Dàn NPC ở Phố Cổng Trường (giữ các loại bút thật & bẫy)
    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    const scienceTeacher = ctx.spawn('science_teacher', {
      left: '26%',
      bottom: '12.5%',
      zIndex: 10,
      width: 'clamp(96px, 9.6vw, 134px)',
      height: 'clamp(136px, 13.6vw, 190px)',
      mood: 'normal',
      speech: ''
    });
    const mrJohn = ctx.spawn('mr_john', {
      left: '49%',
      bottom: '12.5%',
      zIndex: 10,
      width: 'clamp(98px, 9.8vw, 138px)',
      height: 'clamp(138px, 13.8vw, 194px)',
      mood: 'normal',
      speech: ''
    });
    [vendor, scienceTeacher, mrJohn].forEach(n => n.setVisible(false));

    maleStudent.onClick(
      () => maleStudent.say('Tui mang có đúng 1 cây 2B dự phòng cũng không cho mượn đâu!'),
      { allowWithItem: true }
    );
    femaleStudent.onClick(
      () => femaleStudent.say('Đừng hỏi tui! Nghe nói ngoài Phố có thầy cô cầm đủ loại bút lắm đó 🤭'),
      { allowWithItem: true }
    );

    vendor.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        vendor.say('Sáng sớm cô bán xiên cho sĩ tử ăn lấy sức thôi, đừng lấy que xiên vô phòng thi tô giấy nha con 🍢');
      },
      { allowWithItem: true }
    );

    // Thầy KHTN ở Phố -> Bút Chì 4H (quá cứng/nhạt!)
    scienceTeacher.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        if (took4H) {
          scienceTeacher.say('Cây 4H đó thầy dùng kẻ đồ thị Vật lý sắc nét lắm luôn!');
          return;
        }
        took4H = true;
        inventory.add({
          id: 'but_4h',
          name: 'Bút Chì 4H',
          icon: '✏️',
          desc: 'Bút chì kỹ thuật độ cứng 4H — nét mảnh và cứng!'
        });
        scienceTeacher.say('Thầy có cây bút chì 4H siêu cứng chuyên vẽ hình nè, em cầm tạm đi thi nhé! ✏️');
        teo.setMood('troll', 'Xin được cây Bút Chì 4H từ Thầy KHTN rồi ✏️');
      },
      { allowWithItem: true }
    );

    // Mr. John ở Phố -> ĐÁP ÁN: Bút Chì 2B chuẩn tô trắc nghiệm!
    mrJohn.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        if (took2B) {
          mrJohn.say('Good luck in your Semester 2 exam, Tèo! 🇬🇧✏️');
          return;
        }
        took2B = true;
        inventory.add({
          id: 'but_2b',
          name: 'Bút Chì 2B',
          icon: '✏️',
          desc: 'Bút chì 2B chuẩn bộ GD&ĐT để tô phiếu trắc nghiệm OMR!'
        });
        mrJohn.setMood('troll', 'Oh! The Guard lent me this 2B pencil! Here, take it for your exam! 🇬🇧✏️');
        teo.setMood('troll', 'Mượn được cây Bút Chì 2B xịn từ Mr. John rồi!! Về cổng vào thi thôi ✏️🤡');
      },
      { allowWithItem: true }
    );

    // Nút chuyển cảnh Cổng Trường <-> Phố Cổng Trường
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
    ctx.overlay(switchBtn);

    ctx.state.getHintState = () => ({
      currentScene,
      took2B,
      johnEl: mrJohn.el
    });

    // ĐÁP ÁN: Dùng Bút Chì 2B vào phòng thi -> PHÁ ĐẢO PART 2!
    const winPart2 = () => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      inventory.remove('but_2b');

      teo.setMood(
        'troll',
        'Đủ Bút Chì 2B + Casio rồi!! Tèo vào thi Học Kỳ 2 đây — hẹn gặp lại ở Part 3 nhé!! ✏️🤡🏆'
      );
      principal.setMood(
        'troll',
        'Chuẩn bị kỹ lắm Tèo! Chúc em thi Học Kỳ 2 đạt điểm cao — sang Part 3 nhớ tiếp tục đi sớm nha!'
      );

      ctx.run(async () => {
        await ctx.wait(700);
        await teo.moveTo({ left: '76%', duration: 1850 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(750);

        ctx.win(
          '🏆 PHÁ ĐẢO PART 2 (40/40)!',
          'Ngày thi Học Kỳ 2 Tèo đi siêu sớm 06:30... nhưng lại quên Bút Chì 2B tô trắc nghiệm! May mà mượn kịp từ Mr. John giữa rừng bút bẫy. Chúc mừng bạn đã hoàn thành trọn vẹn Part 2 của Tèo Đi Học Trễ! 🤡🎉'
        );
      });
    };

    // Các bẫy bút sai quy chế / hỏng bài thi
    const triggerWrongPenTrap = (item, teoWalkLine, failTeoLine, bossMood, bossLine, loseTitle, loseDesc) => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('troll', teoWalkLine);

      ctx.run(async () => {
        await teo.moveTo({ left: '76%', duration: 1500 });
        await teo.fadeOut(450);
        sfx.zap();
        principal.setMood(bossMood, bossLine);
        teo.setMood('cry', failTeoLine);
        await ctx.wait(1000);
        ctx.lose(loseTitle, loseDesc);
      });
    };

    // Bẫy 1: Bút Lông Dầu (Thùng rác Cổng Trước)
    const trapMarker = () =>
      triggerWrongPenTrap(
        null,
        'Cầm cây Bút Lông Dầu tô cho đậm nét nổi bật luôn nè 🖍️🤡',
        'Á mực bút lông thấm nát bét sang mặt sau làm kẹt máy chấm luôn rồi!! 😭',
        'rage',
        'AI LẤY BÚT LÔNG DẦU TÔ PHIẾU TRẮC NGHIỆM VẬY HẢ?! HỦY BÀI THI!! 🤬',
        '🖤 LEM LUỐC CẢ PHIẾU THI!',
        'Dùng Bút Lông Dầu tô trắc nghiệm làm mực thấm nát sang mặt sau, máy quét OMR kẹt giấy luôn 🤡'
      );

    // Bẫy 2: Bút Chì Kim 0.3mm (Bụi cây Cổng Trước)
    const trapMechPencil = () =>
      triggerWrongPenTrap(
        null,
        'Bút Chì Kim 0.3mm nét nhỏ xinh, vô phòng thi tô nhẹ nhàng thôi ✏️',
        'Á ngòi chì gãy rắc liên tục, hết giờ mới tô được đúng 5 câu!! 😭',
        'troll',
        'Ngòi mảnh như sợi tóc thế kia tô tới sang năm mới xong 50 câu nhé Tèo 🤡',
        '💔 GÃY NGÒI SUỐT BUỔI!',
        'Bút Chì Kim 0.3mm ngòi quá mảnh, vừa ấn là gãy rắc khiến Tèo tô không kịp giờ nộp bài 🤡'
      );

    // Bẫy 3: Bút Bi Mực Xanh (Nhà sách Phố)
    const trapBallpoint = () =>
      triggerWrongPenTrap(
        null,
        'Bút bi viết chữ đẹp sẵn tiện lấy tô đáp án A B C D luôn 🖊️🤡',
        'Á lỡ tô nhầm câu 12 bằng bút bi không tẩy được, máy chấm OMR cũng không đọc mực bi!! 😭',
        'rage',
        'PHIẾU TRẮC NGHIỆM MÀ TÔ BÚT BI HẢ TÈO?! 0 ĐIỂM VỀ CHỖ!! 📏',
        '🖊️ BÚT BI KHÔNG QUÉT ĐƯỢC!',
        'Máy quét phiếu trắc nghiệm chỉ đọc than chì và bút bi thì tô nhầm không tẩy được — phải dùng Bút Chì 2B chuẩn chứ 🤡'
      );

    // Bẫy 4: Bút Chì 4H (Thầy KHTN ở Phố)
    const trap4H = () =>
      triggerWrongPenTrap(
        null,
        'Bút Chì 4H của Thầy KHTN uy tín 100%, vô phòng thi thôi!! ✏️',
        'Ơ sao tô hết sức mà nét chì 4H mờ tịt, máy chấm OMR quét ra 0.0 điểm vậy trời?! 😭',
        'troll',
        '4H cứng như đá thế kia máy quét không thấy vết chì đâu em ơi — 0 điểm tròn nhé 🤡',
        '✏️ CHÌ 4H QUÁ NHẠT!',
        'Bút Chì 4H ruột quá cứng và nhạt màu — máy quét trắc nghiệm đọc không ra chấm luôn 0 điểm (chỉ có 2B mới chuẩn!) 🤡'
      );

    const bindPenReactions = () => {
      const gateSpot = ctx.scene.hotspot('#gate-doors');

      [teo, principal, gateSpot].forEach(target => {
        target.onUse('but_long', trapMarker);
        target.onUse('but_chi_kim', trapMechPencil);
        target.onUse('but_bi', trapBallpoint);
        target.onUse('but_4h', trap4H);
        target.onUse('but_2b', winPart2);
      });
    };

    const handleGateClick = () => {
      if (currentScene !== 'front' || ctx.isFinished()) return;

      if (took2B && inventory.has('but_2b')) {
        winPart2();
        return;
      }

      if (!warnedNoPen) {
        warnedNoPen = true;
        teo.setMood(
          'panic',
          'Á KHOAN ĐÃ!! Đem Casio rồi nhưng nay thi Trắc Nghiệm mà em QUÊN MANG BÚT CHÌ 2B ở nhà mất tiêu!! 😱✏️'
        );
      } else {
        ctx.finish();
        switchBtn.style.display = 'none';
        ctx.run(async () => {
          await teo.moveTo({ left: '76%', duration: 1450 });
          await teo.fadeOut(450);
          sfx.zap();
          teo.setMood('cry', 'Không có bút tô phiếu trắc nghiệm, ngồi nhìn giấy trắng tới hết giờ luôn!! 😭');
          await ctx.wait(750);
          ctx.lose(
            '✏️ QUÊN BÚT TÔ TRẮC NGHIỆM!',
            'Ráng đi sớm 06:30 ngày thi Học Kỳ 2 mà quên mang Bút Chì 2B — nộp tờ phiếu trắng tinh luôn 🤡'
          );
        });
      }
    };

    guard.onClick(
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        guard.say(
          took2B
            ? 'Mượn được cây 2B từ Mr. John rồi hả? Vô thi tốt nha cháu 🗿'
            : 'Cây Bút Chì 2B của tui hồi sáng cho thầy Tây Mr. John bên Phố mượn vẽ rồi á... 🗿✏️'
        );
      },
      { allowWithItem: true }
    );

    principal.onClick(handleGateClick);

    function wireFrontScene() {
      [vendor, scienceTeacher, mrJohn].forEach(n => n.setVisible(false));
      [guard, principal, maleStudent, femaleStudent].forEach(n => n.setVisible(true));
      teo.setPos({ left: '15%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', true);
      bindPenReactions();

      ctx.scene.hotspot('#gate-doors').onClick(handleGateClick);

      // Thùng rác -> Bút Lông Dầu (bẫy)
      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || tookMarker) return;
          tookMarker = true;
          inventory.add({
            id: 'but_long',
            name: 'Bút Lông Dầu',
            icon: '🖍️',
            desc: 'Bút lông dầu nét to đậm đen thui — tô trắc nghiệm coi chừng thấm qua mặt sau!'
          });
          teo.setMood('troll', 'Nhặt được cây Bút Lông Dầu trong thùng rác nè 🖍️');
        },
        { allowWithItem: true }
      );

      // Bụi cây -> Bút Chì Kim 0.3mm (bẫy)
      const bushesSpot = ctx.scene.hotspot('#foreground-bushes');
      bushesSpot.onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || tookMechPencil) return;
          tookMechPencil = true;
          bushesSpot.el?.classList.add('bush-rustle');
          ctx.run(async () => {
            await ctx.wait(420);
            bushesSpot.el?.classList.remove('bush-rustle');
            inventory.add({
              id: 'but_chi_kim',
              name: 'Chì Kim 0.3mm',
              icon: '✏️',
              desc: 'Bút chì kim ngòi 0.3mm siêu mảnh — cẩn thận dễ gãy!'
            });
            teo.setMood('troll', 'Trong bụi cây có cây Chì Kim 0.3mm nè ✏️');
          });
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Nội quy phòng thi: "Thí sinh chỉ được tô phiếu OMR bằng Bút Chì 2B chuẩn!" 📜👀');
      });
    }

    function wireStreetScene() {
      [guard, principal, maleStudent, femaleStudent].forEach(n => n.setVisible(false));
      [vendor, scienceTeacher, mrJohn].forEach(n => n.setVisible(true));
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });
      bindPenReactions();

      // Nhà Sách -> Bút Bi Mực Xanh (bẫy)
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookBallpoint) return;
          tookBallpoint = true;
          inventory.add({
            id: 'but_bi',
            name: 'Bút Bi Xanh',
            icon: '🖊️',
            desc: 'Bút bi mực xanh viết bài tự luận — không tẩy được trên phiếu OMR!'
          });
          teo.setMood('troll', 'Mua được cây Bút Bi Mực Xanh ở Nhà Sách nè 🖊️');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Sắp vào phòng thi rồi, uống nhiều nước lát buồn đi vệ sinh lắm!');
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Thi xong rồi ăn xiên bẩn ăn mừng sau! 🍢');
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood('troll', 'Thôi bỏ thi vô Quán Net gánh team MOBA luôn... 🤡🎮');
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 900 });
          await teo.fadeOut(350);
          ctx.lose(
            '🎮 BỎ THI ĐI NET!',
            'Ngày thi Học Kỳ 2 đi sớm lúc 06:30 xong lại chui vào Quán Net — trượt thẳng cẳng luôn nhé Tèo 🤡'
          );
        });
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        switchBtn.className = 'is-right is-street-return';
        switchBtn.textContent = '➡️ Về Cổng Trường';
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = 'is-left';
        switchBtn.textContent = '⬅️ Phố Cổng Trường';
        wireFrontScene();
      }
    });

    hud.setBadge('⏰ 06:30 (SỚM!)', { variant: 'success', date: 'Thứ 2, 18/05/20XX' });
    wireFrontScene();
  }
};
