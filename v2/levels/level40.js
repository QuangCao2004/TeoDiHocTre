export const level40 = {
  id: 'level_40',
  category: 'craft',
  title: { vi: 'Màn 40: Ngày Thi Học Kỳ 2 (Part 2 Finale)', en: 'Level 40: Semester 2 Finals (Part 2 Finale)' },
  hint: {
    vi: '06:30 đi siêu sớm ngày thi Học Kỳ 2, cổng mở toang, Thầy cũng mời vào... vô thi thôi! ✏️',
    en: 'Arriving super early at 06:30 on Semester 2 Exam Day—gate is wide open, Principal welcomes you in... let\'s ace this! ✏️'
  },
  hints: [
    {
      vi: 'Khi bấm cổng lần đầu, Tèo mới nhớ mình mang đủ Casio rồi nhưng lại QUÊN BÚT TÔ TRẮC NGHIỆM! Đừng cố đi thi tay không ở lần bấm thứ hai nhé.',
      en: 'Clicking the gate once reminds Tèo he packed his Casio calculator... but FORGOT HIS SCANTRON PENCIL! Do not walk in empty-handed on the second click.'
    },
    {
      vi: 'Máy quét phiếu trắc nghiệm OMR rất kén bút: Bút Lông Dầu (thùng rác) lem giấy, Bút Chì Kim (bụi cây) dễ gãy ngòi, Bút Bi (Nhà Sách) không tẩy/quét được, còn Bút Chì 4H (Thầy KHTN) thì quá nhạt! Ai bên Phố đang giữ cây Bút Chì 2B chuẩn?',
      en: 'The OMR bubble-sheet scanner is super picky: Permanent Marker (trash) bleeds through, Mech Pencil (bushes) snaps easily, Ballpoint Pen (Bookstore) cannot be erased/scanned, and 4H Pencil (Science Teacher) is way too faint! Who on School Street has a standard 2B Pencil?'
    },
    {
      text: {
        vi: '1) Sang Phố Cổng Trường: bấm vào Mr. John để mượn cây ✏️ Bút Chì 2B chuẩn.\n2) Về Cổng Trường rồi bấm thẳng vào Cổng (hoặc dùng Bút Chì 2B lên Tèo/Thầy) để vào phòng thi phá đảo Part 2!',
        en: '1) Go to School Street: click Mr. John to borrow his standard ✏️ 2B Pencil.\n2) Return to the School Gate and click the Gate (or use the 2B Pencil on Tèo/Principal) to enter the exam room and beat Part 2!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.took2B) {
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố tìm Bút Chì 2B', '1️⃣ Go to Street for 2B Pencil') }];
          }
          return [{ el: s.johnEl, label: ctx.L('1️⃣ Mượn Bút Chì 2B từ Mr. John', '1️⃣ Borrow 2B Pencil from Mr. John') }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Về Cổng Trường đi thi!', '2️⃣ Back to Gate for exam!') }];
        }
        return [{ el: '#gate-doors', label: ctx.L('2️⃣ Bấm vào cổng đi thi!', '2️⃣ Click gate to take exam!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Chúc thi Học Kỳ 2 tốt nha... cây 2B của tui hồi sáng cho Mr. John bên Phố mượn rồi 🗿✏️',
        en: 'Good luck on your Semester 2 finals... I lent my 2B pencil to Mr. John out on the street earlier 🗿✏️'
      }
    },
    principal: {
      left: '67%',
      mood: 'troll',
      speech: {
        vi: 'Ồ nay đi sớm thế Tèo! Thi Học Kỳ 2 môn Trắc Nghiệm đó, cổng mở rồi vô phòng thi luôn đi em!',
        en: 'Whoa, early for once, Tèo! Today is the Multiple-Choice Semester 2 exam—gate is open, head right into the exam room!'
      }
    },
    teo: {
      left: '15%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: {
        vi: 'Haha 06:30 siêu sớm ngày thi Học Kỳ 2! Lần này cầm sẵn Casio fx-580VN X rồi, vào thẳng cổng thôi 🤡',
        en: 'Haha 06:30 super early on Semester 2 Exam Day! Got my Casio fx-580VN X ready—straight through the gate we go 🤡'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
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
      speech: L('Nay thi Trắc Nghiệm Học Kỳ 2 đó, run quá!', 'Semester 2 multiple-choice finals today—so nervous!')
    });
    const femaleStudent = ctx.spawn('female_student', {
      left: '45%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: L('Nhớ tô bằng đúng chuẩn bút chì cho máy OMR quét nha Tèo 🤭', 'Make sure to bubble with the right pencil for the OMR scanner, Tèo 🤭')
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
      () =>
        maleStudent.say(
          L(
            'Tui mang có đúng 1 cây 2B dự phòng cũng không cho mượn đâu!',
            "I only brought one spare 2B pencil and I'm NOT lending it out!"
          )
        ),
      { allowWithItem: true }
    );
    femaleStudent.onClick(
      () =>
        femaleStudent.say(
          L(
            'Đừng hỏi tui! Nghe nói ngoài Phố có thầy cô cầm đủ loại bút lắm đó 🤭',
            'Don\'t ask me! Heard teachers out on the Street have all kinds of pens and pencils 🤭'
          )
        ),
      { allowWithItem: true }
    );

    vendor.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        vendor.say(
          L(
            'Sáng sớm cô bán xiên cho sĩ tử ăn lấy sức thôi, đừng lấy que xiên vô phòng thi tô giấy nha con 🍢',
            "I'm just selling morning skewers for exam energy—don't bring skewer sticks to bubble your answer sheet kiddo 🍢"
          )
        );
      },
      { allowWithItem: true }
    );

    // Thầy KHTN ở Phố -> Bút Chì 4H (quá cứng/nhạt!)
    scienceTeacher.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        if (took4H) {
          scienceTeacher.say(
            L(
              'Cây 4H đó thầy dùng kẻ đồ thị Vật lý sắc nét lắm luôn!',
              'That 4H pencil draws razor-sharp Physics graphs!'
            )
          );
          return;
        }
        took4H = true;
        inventory.add({
          id: 'but_4h',
          name: L('Bút Chì 4H', '4H Pencil'),
          icon: '✏️',
          desc: L('Bút chì kỹ thuật độ cứng 4H — nét mảnh và cứng!', '4H technical drafting pencil — ultra-hard and faint!')
        });
        scienceTeacher.say(
          L(
            'Thầy có cây bút chì 4H siêu cứng chuyên vẽ hình nè, em cầm tạm đi thi nhé! ✏️',
            'I have a super-hard 4H drafting pencil here—borrow it for your exam! ✏️'
          )
        );
        teo.setMood(
          'troll',
          L('Xin được cây Bút Chì 4H từ Thầy KHTN rồi ✏️', 'Scored a 4H Pencil from the Science Teacher ✏️')
        );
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
          name: L('Bút Chì 2B', '2B Pencil'),
          icon: '✏️',
          desc: L(
            'Bút chì 2B chuẩn bộ GD&ĐT để tô phiếu trắc nghiệm OMR!',
            'Exam-board standard 2B pencil for OMR multiple-choice bubble sheets!'
          )
        });
        mrJohn.setMood('troll', 'Oh! The Guard lent me this 2B pencil! Here, take it for your exam! 🇬🇧✏️');
        teo.setMood(
          'troll',
          L('Mượn được cây Bút Chì 2B xịn từ Mr. John rồi!! Về cổng vào thi thôi ✏️🤡', 'Borrowed a legit 2B Pencil from Mr. John!! Back to the gate for the exam ✏️🤡')
        );
      },
      { allowWithItem: true }
    );

    // Nút chuyển cảnh Cổng Trường <-> Phố Cổng Trường
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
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
        L(
          'Đủ Bút Chì 2B + Casio rồi!! Tèo vào thi Học Kỳ 2 đây — hẹn gặp lại ở Part 3 nhé!! ✏️🤡🏆',
          'Got my 2B Pencil + Casio!! Off to Semester 2 Finals — see you all in Part 3!! ✏️🤡🏆'
        )
      );
      principal.setMood(
        'troll',
        L(
          'Chuẩn bị kỹ lắm Tèo! Chúc em thi Học Kỳ 2 đạt điểm cao — sang Part 3 nhớ tiếp tục đi sớm nha!',
          'Well prepared, Tèo! Ace those Semester 2 finals—and keep showing up early in Part 3!'
        )
      );

      ctx.run(async () => {
        await ctx.wait(700);
        await teo.moveTo({ left: '76%', duration: 1850 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(750);

        ctx.win(
          L('🏆 PHÁ ĐẢO PART 2 (40/40)!', '🏆 PART 2 CLEARED (40/40)!'),
          L(
            'Ngày thi Học Kỳ 2 Tèo đi siêu sớm 06:30... nhưng lại quên Bút Chì 2B tô trắc nghiệm! May mà mượn kịp từ Mr. John giữa rừng bút bẫy. Chúc mừng bạn đã hoàn thành trọn vẹn Part 2 của Tèo Đi Học Trễ! 🤡🎉',
            'On Semester 2 Exam Day, Tèo arrived super early at 06:30... only to forget his 2B Scantron Pencil! Luckily he borrowed one from Mr. John amidst a sea of decoy pens. Congrats on beating all of Part 2! 🤡🎉'
          )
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
        L('Cầm cây Bút Lông Dầu tô cho đậm nét nổi bật luôn nè 🖍️🤡', 'Gonna bubble with this Permanent Marker so my answers really pop 🖍️🤡'),
        L('Á mực bút lông thấm nát bét sang mặt sau làm kẹt máy chấm luôn rồi!! 😭', 'Ack, marker ink bled straight through the sheet and jammed the scanner!! 😭'),
        'rage',
        L('AI LẤY BÚT LÔNG DẦU TÔ PHIẾU TRẮC NGHIỆM VẬY HẢ?! HỦY BÀI THI!! 🤬', 'WHO USED A PERMANENT MARKER ON A SCANTRON SHEET?! EXAM VOIDED!! 🤬'),
        L('🖤 LEM LUỐC CẢ PHIẾU THI!', '🖤 BLEED-THROUGH DISASTER!'),
        L(
          'Dùng Bút Lông Dầu tô trắc nghiệm làm mực thấm nát sang mặt sau, máy quét OMR kẹt giấy luôn 🤡',
          'Permanent Marker ink bled through the back of the answer sheet and jammed the OMR machine 🤡'
        )
      );

    // Bẫy 2: Bút Chì Kim 0.3mm (Bụi cây Cổng Trước)
    const trapMechPencil = () =>
      triggerWrongPenTrap(
        null,
        L('Bút Chì Kim 0.3mm nét nhỏ xinh, vô phòng thi tô nhẹ nhàng thôi ✏️', 'Nice 0.3mm Mechanical Pencil—light and dainty for bubbling ✏️'),
        L('Á ngòi chì gãy rắc liên tục, hết giờ mới tô được đúng 5 câu!! 😭', 'Ack, the lead keeps snapping—time ran out after bubbling 5 questions!! 😭'),
        'troll',
        L('Ngòi mảnh như sợi tóc thế kia tô tới sang năm mới xong 50 câu nhé Tèo 🤡', 'Hair-thin 0.3mm lead will take you till next year to fill 50 bubbles, Tèo 🤡'),
        L('💔 GÃY NGÒI SUỐT BUỔI!', '💔 BROKEN LEAD ALL EXAM!'),
        L(
          'Bút Chì Kim 0.3mm ngòi quá mảnh, vừa ấn là gãy rắc khiến Tèo tô không kịp giờ nộp bài 🤡',
          '0.3mm Mechanical Pencil lead was way too fragile—snapped on every bubble until time ran out 🤡'
        )
      );

    // Bẫy 3: Bút Bi Mực Xanh (Nhà sách Phố)
    const trapBallpoint = () =>
      triggerWrongPenTrap(
        null,
        L('Bút bi viết chữ đẹp sẵn tiện lấy tô đáp án A B C D luôn 🖊️🤡', 'Smooth ballpoint pen—might as well bubble A B C D with it too 🖊️🤡'),
        L('Á lỡ tô nhầm câu 12 bằng bút bi không tẩy được, máy chấm OMR cũng không đọc mực bi!! 😭', 'Ack, mis-bubbled #12 in permanent ink AND the OMR scanner ignores ballpoint ink!! 😭'),
        'rage',
        L('PHIẾU TRẮC NGHIỆM MÀ TÔ BÚT BI HẢ TÈO?! 0 ĐIỂM VỀ CHỖ!! 📏', 'BALLPOINT INK ON AN OMR SCANTRON?! ZERO POINTS, SIT DOWN!! 📏'),
        L('🖊️ BÚT BI KHÔNG QUÉT ĐƯỢC!', '🖊️ UNSCANNABLE BALLPOINT!'),
        L(
          'Máy quét phiếu trắc nghiệm chỉ đọc than chì và bút bi thì tô nhầm không tẩy được — phải dùng Bút Chì 2B chuẩn chứ 🤡',
          'OMR scanners only read graphite and ballpoint cannot be erased—you need a proper 2B Pencil 🤡'
        )
      );

    // Bẫy 4: Bút Chì 4H (Thầy KHTN ở Phố)
    const trap4H = () =>
      triggerWrongPenTrap(
        null,
        L('Bút Chì 4H của Thầy KHTN uy tín 100%, vô phòng thi thôi!! ✏️', 'Science Teacher\'s 4H Pencil is 100% legit, exam time!! ✏️'),
        L('Ơ sao tô hết sức mà nét chì 4H mờ tịt, máy chấm OMR quét ra 0.0 điểm vậy trời?! 😭', 'Wait, I pressed as hard as I could and the 4H marks were so faint the OMR read 0.0?! 😭'),
        'troll',
        L('4H cứng như đá thế kia máy quét không thấy vết chì đâu em ơi — 0 điểm tròn nhé 🤡', '4H lead is hard as a rock—the scanner saw blank bubbles! Flat zero 🤡'),
        L('✏️ CHÌ 4H QUÁ NHẠT!', '✏️ 4H LEAD TOO FAINT!'),
        L(
          'Bút Chì 4H ruột quá cứng và nhạt màu — máy quét trắc nghiệm đọc không ra chấm luôn 0 điểm (chỉ có 2B mới chuẩn!) 🤡',
          '4H Pencil lead is far too hard and faint—the OMR scanner scored it 0.0 (only 2B works!) 🤡'
        )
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
          L(
            'Á KHOAN ĐÃ!! Đem Casio rồi nhưng nay thi Trắc Nghiệm mà em QUÊN MANG BÚT CHÌ 2B ở nhà mất tiêu!! 😱✏️',
            'HOLD ON!! I packed my Casio, but today is Multiple Choice and I LEFT MY 2B PENCIL AT HOME!! 😱✏️'
          )
        );
      } else {
        ctx.finish();
        switchBtn.style.display = 'none';
        ctx.run(async () => {
          await teo.moveTo({ left: '76%', duration: 1450 });
          await teo.fadeOut(450);
          sfx.zap();
          teo.setMood(
            'cry',
            L('Không có bút tô phiếu trắc nghiệm, ngồi nhìn giấy trắng tới hết giờ luôn!! 😭', 'No pencil to bubble the Scantron—just stared at a blank sheet until time ran out!! 😭')
          );
          await ctx.wait(750);
          ctx.lose(
            L('✏️ QUÊN BÚT TÔ TRẮC NGHIỆM!', '✏️ FORGOT EXAM PENCIL!'),
            L(
              'Ráng đi sớm 06:30 ngày thi Học Kỳ 2 mà quên mang Bút Chì 2B — nộp tờ phiếu trắng tinh luôn 🤡',
              'Woke up early at 06:30 for Semester 2 Finals only to forget a 2B Pencil—handed in a blank sheet 🤡'
            )
          );
        });
      }
    };

    guard.onClick(
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        guard.say(
          took2B
            ? L('Mượn được cây 2B từ Mr. John rồi hả? Vô thi tốt nha cháu 🗿', 'Borrowed that 2B from Mr. John? Good luck on the exam kiddo 🗿')
            : L(
                'Cây Bút Chì 2B của tui hồi sáng cho thầy Tây Mr. John bên Phố mượn vẽ rồi á... 🗿✏️',
                'I lent my 2B Pencil to Mr. John out on the Street earlier for sketching... 🗿✏️'
              )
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
            name: L('Bút Lông Dầu', 'Permanent Marker'),
            icon: '🖍️',
            desc: L(
              'Bút lông dầu nét to đậm đen thui — tô trắc nghiệm coi chừng thấm qua mặt sau!',
              'Thick black permanent marker — careful, it bleeds right through exam paper!'
            )
          });
          teo.setMood('troll', L('Nhặt được cây Bút Lông Dầu trong thùng rác nè 🖍️', 'Found a Permanent Marker in the trash can 🖍️'));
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
              name: L('Chì Kim 0.3mm', '0.3mm Mech Pencil'),
              icon: '✏️',
              desc: L('Bút chì kim ngòi 0.3mm siêu mảnh — cẩn thận dễ gãy!', 'Ultra-thin 0.3mm mechanical pencil — snaps super easily!')
            });
            teo.setMood('troll', L('Trong bụi cây có cây Chì Kim 0.3mm nè ✏️', 'Found a 0.3mm Mech Pencil in the bushes ✏️'));
          });
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Nội quy phòng thi: "Thí sinh chỉ được tô phiếu OMR bằng Bút Chì 2B chuẩn!" 📜👀',
            'Exam rules: "Candidates may only bubble OMR sheets using a standard 2B Pencil!" 📜👀'
          )
        );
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
            name: L('Bút Bi Xanh', 'Blue Ballpoint Pen'),
            icon: '🖊️',
            desc: L(
              'Bút bi mực xanh viết bài tự luận — không tẩy được trên phiếu OMR!',
              'Blue ballpoint pen for essays — cannot be erased on OMR bubble sheets!'
            )
          });
          teo.setMood('troll', L('Mua được cây Bút Bi Mực Xanh ở Nhà Sách nè 🖊️', 'Grabbed a Blue Ballpoint Pen from the Bookstore 🖊️'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(
          L(
            'Sắp vào phòng thi rồi, uống nhiều nước lát buồn đi vệ sinh lắm!',
            "Exam starts soon—drink too much now and I'll need the restroom mid-test!"
          )
        );
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(L('Thi xong rồi ăn xiên bẩn ăn mừng sau! 🍢', "Celebrate with street skewers after the exam's over! 🍢"));
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood('troll', L('Thôi bỏ thi vô Quán Net gánh team MOBA luôn... 🤡🎮', 'Screw finals, gonna carry my MOBA team at the Cyber Cafe... 🤡🎮'));
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 900 });
          await teo.fadeOut(350);
          ctx.lose(
            L('🎮 BỎ THI ĐI NET!', '🎮 DITCHED FINALS FOR GAMING!'),
            L(
              'Ngày thi Học Kỳ 2 đi sớm lúc 06:30 xong lại chui vào Quán Net — trượt thẳng cẳng luôn nhé Tèo 🤡',
              'Showed up at 06:30 on Semester 2 Exam Day only to sneak into the Cyber Cafe—instant fail, Tèo 🤡'
            )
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
        switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to Gate');
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = 'is-left';
        switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        wireFrontScene();
      }
    });

    hud.setBadge(L('⏰ 06:30 (SỚM!)', '⏰ 06:30 (EARLY!)'), {
      variant: 'success',
      date: L('Thứ 2, 18/05/20XX', 'Mon, 18/05/20XX')
    });
    wireFrontScene();
  }
};
