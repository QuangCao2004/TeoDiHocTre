export const level20 = {
  id: 'level_20',
  category: 'craft',
  title: {
    vi: 'Màn 20: Ngày Thi Cuối Kỳ (Part 1 Finale)',
    en: 'Level 20: Final Exam Day (Part 1 Finale)'
  },
  hint: {
    vi: '06:30 đi siêu sớm, cổng mở toang, Thầy cũng cho vào... vô thi thôi!',
    en: '06:30 super early, gate wide open, The Principal even waves you in... let\'s take the exam!'
  },
  hints: [
    {
      vi: 'Khi bấm cổng lần đầu, Tèo sẽ nhớ ra mình QUÊN mang máy tính Casio! Đừng cố đi thi tay không ở lần bấm thứ hai.',
      en: 'Click the gate once and Tèo realizes he FORGOT his Casio calculator! Don\'t force your way in empty-handed on the second click.'
    },
    {
      vi: 'Máy trong thùng rác (fx-CG50) và bụi cây (fx-9860GIII) bị cấm vì vẽ được đồ thị; máy của Cô Canteen (DJ-120D) chỉ có + - × ÷! Ai đang giữ máy fx-580VN X hợp lệ?',
      en: 'The trash calculator (fx-CG50) and bush calculator (fx-9860GIII) are banned graphing models; the Cafeteria Auntie\'s (DJ-120D) only does + - × ÷! Who has the exam-legal fx-580VN X?'
    },
    {
      text: {
        vi: '1) Bấm vào Bác Bảo Vệ để mượn máy tính Casio fx-580VN X.\n2) Bấm thẳng vào cổng (hoặc chọn fx-580VN X đưa cho Tèo/Thầy) để vào phòng thi!',
        en: '1) Click the Security Guard to borrow the Casio fx-580VN X.\n2) Click the gate directly (or use fx-580VN X on Tèo/Principal) to enter the exam room!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.tookCasio) {
          return [{ el: ctx.actor('guard')?.el, label: ctx.L('1️⃣ Mượn fx-580VN X từ Bác Bảo Vệ', '1️⃣ Borrow fx-580VN X from Guard') }];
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
        vi: 'Chúc thi tốt nha... (Vô tri)',
        en: 'Good luck on the exam... (Clueless)'
      }
    },
    principal: {
      left: '67%',
      mood: 'troll',
      speech: {
        vi: 'Ồ nay đi sớm thế Tèo! Cổng mở đó, vào phòng thi luôn đi em!',
        en: 'Oh, early bird today, Tèo! Gate\'s open, head right into the exam room!'
      }
    },
    teo: {
      left: '15%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: {
        vi: 'Haha 06:30 siêu sớm ngày thi cuối kỳ! Vào thẳng cổng thôi 🤡',
        en: 'Haha 06:30 super early on Final Exam Day! Walking straight in 🤡'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let tookCasio = false;
    let tookRuler = false;
    let tookPencil = false;
    let tookCanteenCalc = false;
    let warnedNoCalc = false;
    ctx.state.getHintState = () => ({ tookCasio });

    // Ngày thi cuối kỳ! Cổng mở toang, Thầy cũng không chặn — nhưng Tèo quên máy tính!
    scene.setState('gateOpen', true);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);

    hud.setBadge(L('⏰ 06:30 (SỚM!)', '⏰ 06:30 (EARLY!)'), {
      variant: 'success',
      date: L('Thứ 2, 22/12/20XX', 'Mon, 22/12/20XX')
    });

    // 2 bạn học sinh & Cô Canteen đứng trước cổng (gọn trên vỉa hè an toàn)
    const maleStudent = ctx.spawn('male_student', {
      left: '33%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: L('Nay thi cuối kỳ rồi, run quá!', 'Finals today, I\'m shaking!')
    });
    const femaleStudent = ctx.spawn('female_student', {
      left: '45%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: L('Chúc Tèo thi may mắn nha 🤭', 'Good luck on the exam, Tèo 🤭')
    });
    const canteenAunt = ctx.spawn('canteen_aunt', {
      left: '79%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(92px, 9.2vw, 128px)',
      height: 'clamp(134px, 13.4vw, 186px)',
      speech: L('Sáng sớm ăn gì hôn con?', 'Want any breakfast, kiddo?')
    });

    maleStudent.onClick(
      () => maleStudent.say(
        L(
          'Tui có đúng 1 cái để thi thôi, không cho mượn đâu!',
          'I only have 1 calculator for myself, no lending!'
        )
      ),
      { allowWithItem: true }
    );
    femaleStudent.onClick(
      () => femaleStudent.say(
        L(
          'Đừng hỏi tui, tui cũng đang ôn bài nè!',
          'Don\'t ask me, I\'m cramming too!'
        )
      ),
      { allowWithItem: true }
    );

    // 1. Thùng rác -> fx-CG50 (mã máy vẽ đồ thị bị cấm, không spoil!)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (tookRuler) return;
        tookRuler = true;
        inventory.add({
          id: 'fx_cg50',
          name: 'fx-CG50',
          icon: '🧮',
          desc: L('Máy tính Casio fx-CG50', 'Casio fx-CG50 calculator')
        });
        teo.setMood(
          'troll',
          L(
            'Nhặt được cái Casio fx-CG50 trong thùng rác nè 🧮',
            'Found a Casio fx-CG50 in the trash can 🧮'
          )
        );
      },
      { allowWithItem: true }
    );

    // 2. Bụi cây -> fx-9860GIII (mã máy vẽ đồ thị bị cấm, không spoil!)
    const bushesHotspot = scene.hotspot('#foreground-bushes');
    bushesHotspot.onClick(
      () => {
        if (tookPencil) return;
        tookPencil = true;
        bushesHotspot.el?.classList.add('bush-rustle');
        ctx.run(async () => {
          await ctx.wait(420);
          bushesHotspot.el?.classList.remove('bush-rustle');
          inventory.add({
            id: 'fx_9860giii',
            name: 'fx-9860GIII',
            icon: '🧮',
            desc: L('Máy tính Casio fx-9860GIII', 'Casio fx-9860GIII calculator')
          });
          teo.setMood(
            'troll',
            L(
              'Trong bụi cây có cái Casio fx-9860GIII nè 🧮',
              'There\'s a Casio fx-9860GIII in the bushes 🧮'
            )
          );
        });
      },
      { allowWithItem: true }
    );

    // 3. Bác Bảo Vệ vô tri -> Đang bấm fx-580VN X (hợp lệ!)
    guard.onClick(
      () => {
        if (tookCasio) return;
        tookCasio = true;
        inventory.add({
          id: 'may_tinh_casio',
          name: 'fx-580VN X',
          icon: '🧮',
          desc: L('Máy tính Casio fx-580VN X', 'Casio fx-580VN X calculator')
        });
        guard.say(L('Nè cầm đỡ đi... (Vô tri)', 'Here, borrow mine... (Clueless)'));
        teo.setMood(
          'troll',
          L(
            'Mượn được con fx-580VN X của Bác Bảo Vệ rồi 🧮',
            'Borrowed the Security Guard\'s fx-580VN X 🧮'
          )
        );
      },
      { allowWithItem: true }
    );

    // 3b. Cô Canteen -> Máy tính DJ-120D
    canteenAunt.onClick(
      () => {
        if (tookCanteenCalc) return;
        tookCanteenCalc = true;
        inventory.add({
          id: 'dj_120d',
          name: 'DJ-120D',
          icon: '🧮',
          desc: L('Máy tính Casio DJ-120D', 'Casio DJ-120D calculator')
        });
        canteenAunt.say(
          L(
            'Cô chỉ có cái máy này thôi, cầm tạm nha con!',
            'I\'ve only got this calculator, borrow it if you want!'
          )
        );
        teo.setMood(
          'troll',
          L(
            'Mượn được con Casio DJ-120D của Cô Canteen nè 🧮',
            'Borrowed the Cafeteria Auntie\'s Casio DJ-120D 🧮'
          )
        );
      },
      { allowWithItem: true }
    );

    // 4. Đưa Casio cho Tèo hoặc bấm thẳng vào Cổng khi đã có Casio -> PHÁ ĐẢO PART 1!
    const winPart1 = () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      inventory.remove('may_tinh_casio');

      teo.setMood(
        'troll',
        L(
          'Đủ Casio rồi! Tèo đi thi cuối kỳ đây — hẹn gặp lại ở Part 2!! 🧮🤡🎉',
          'Got my Casio! Off to ace finals — see you in Part 2!! 🧮🤡🎉'
        )
      );
      principal.setMood(
        'troll',
        L(
          'Chúc em thi tốt nha Tèo! Sang Part 2 nhớ đi đúng giờ tiếp đó!',
          'Good luck on the exam, Tèo! Keep showing up on time in Part 2!'
        )
      );

      ctx.run(async () => {
        await ctx.wait(650);
        await teo.moveTo({ left: '76%', duration: 1900 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          L('🏆 PHÁ ĐẢO PART 1 (20/20)!', '🏆 PART 1 COMPLETE (20/20)!'),
          L(
            'Ngày thi cuối kỳ Tèo đi học siêu sớm lúc 06:30... nhưng lại quên mang máy tính Casio! May mà mượn kịp của Bác Bảo Vệ vô tri. Chúc mừng bạn đã hoàn thành trọn vẹn Part 1 của Tèo Đi Học Trễ! 🤡🎉',
            'On Final Exam Day, Tèo arrived super early at 06:30... and forgot his Casio calculator! Good thing the clueless Security Guard lent him one. Congrats on beating all of Part 1 of Tèo Goes To School Late! 🤡🎉'
          )
        );
      });
    };

    // Bẫy Troll: Mang fx-CG50 hoặc fx-9860GIII vào thi -> Vi phạm quy chế thi, bị đình chỉ!
    const triggerGraphCalcTrap = item => {
      if (ctx.isFinished()) return;
      ctx.finish();

      teo.setMood(
        'troll',
        L(
          `Cầm con ${item.name} xịn xò vào phòng thi thôi 🧮🤡`,
          `Walking into the exam room with this fancy ${item.name} 🧮🤡`
        )
      );

      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood(
          'rage',
          L(
            `ĐỨNG LẠI!! Con ${item.name} có chức năng vẽ đồ thị — CẤM mang vào phòng thi!! Đình chỉ thi ngay!!`,
            `STOP RIGHT THERE!! The ${item.name} has graphing capabilities — BANNED from exams!! Disqualified!!`
          )
        );
        teo.setMood(
          'cry',
          L(
            'Á em tưởng mã càng lạ càng xịn chứ hu hu!! 😭',
            'Aaaah I thought fancier model numbers were better!! 😭'
          )
        );

        await ctx.wait(1250);
        ctx.lose(
          L('🚫 VI PHẠM QUY CHẾ THI!', '🚫 EXAM RULE VIOLATION!'),
          L(
            `${item.name} là dòng máy tính vẽ đồ thị bị CẤM mang vào phòng thi (chỉ có fx-580VN X mới hợp lệ thôi em ơi) 🤡`,
            `${item.name} is a banned graphing calculator (only the fx-580VN X is exam-legal) 🤡`
          )
        );
      });
    };

    // Bẫy Troll: Mang DJ-120D (máy tính bán bánh tráng) vào thi -> Hợp lệ nhưng chỉ có + - x :, thua!
    const triggerWeakCalcTrap = () => {
      if (ctx.isFinished()) return;
      ctx.finish();

      teo.setMood(
        'troll',
        L(
          'Con DJ-120D này hợp lệ 100%, vô thi thôi! 🧮',
          'This DJ-120D is 100% exam-legal, let\'s do this! 🧮'
        )
      );
      principal.setMood(
        'troll',
        L(
          'Ừ con này hợp lệ nè, vô phòng thi đi em!',
          'Yep, that one\'s allowed! Head right in!'
        )
      );

      ctx.run(async () => {
        await teo.moveTo({ left: '76%', duration: 1600 });
        await teo.fadeOut(500);
        teo.setMood(
          'cry',
          L(
            'Á đề thi toàn sin, cos, tích phân mà máy chỉ có + - × ÷ thôi!! 😭',
            'Aaaah the exam is all sin, cos, and integrals, and this only has + - × ÷!! 😭'
          )
        );
        await ctx.wait(900);
        ctx.lose(
          L('🧮 MÁY TÍNH BÁN BÁNH TRÁNG!', '🧮 GROCERY-STORE CALCULATOR!'),
          L(
            'DJ-120D không bị cấm thật, nhưng chỉ bấm được + - × ÷ để tính tiền bánh tráng thôi — gặp sin/cos là tịt ngòi 🤡',
            'The DJ-120D is totally legal, sure — if you\'re ringing up snacks. Against sin/cos it\'s helpless 🤡'
          )
        );
      });
    };

    const gateHotspot = scene.hotspot('#gate-doors');

    teo.onUse('dj_120d', triggerWeakCalcTrap);
    gateHotspot.onUse('dj_120d', triggerWeakCalcTrap);
    principal.onUse('dj_120d', triggerWeakCalcTrap);

    teo.onUse(['fx_cg50', 'fx_9860giii'], triggerGraphCalcTrap);
    gateHotspot.onUse(['fx_cg50', 'fx_9860giii'], triggerGraphCalcTrap);
    principal.onUse(['fx_cg50', 'fx_9860giii'], triggerGraphCalcTrap);

    teo.onUse('may_tinh_casio', winPart1);
    gateHotspot.onUse('may_tinh_casio', winPart1);
    principal.onUse('may_tinh_casio', winPart1);

    // 5. Bấm vào cổng / Thầy
    const handleGateClick = () => {
      if (ctx.isFinished()) return;

      // Nếu đã nhặt Casio trong túi (dù chưa chọn) -> cho qua luôn!
      if (tookCasio) {
        winPart1();
        return;
      }

      // Chưa có máy tính Casio!
      if (!warnedNoCalc) {
        warnedNoCalc = true;
        teo.setMood(
          'panic',
          L(
            'Á KHOAN ĐÃ!! Nay thi Toán cuối kỳ mà em QUÊN MANG MÁY TÍNH CASIO ở nhà rồi!! 😱🧮',
            'WAIT A SECOND!! Today\'s the Math Final and I LEFT MY CASIO CALCULATOR AT HOME!! 😱🧮'
          )
        );
      } else {
        // Cố tình bấm đi thi chay không có máy tính -> Trượt thẳng cẳng!
        ctx.finish();
        ctx.run(async () => {
          await teo.moveTo({ left: '76%', duration: 1450 });
          await teo.fadeOut(450);
          teo.setMood(
            'cry',
            L('1 + 1 = 3... Ôi toang bài thi cuối kỳ rồi!! 😭', '1 + 1 = 3... Rip my final exam!! 😭')
          );
          await ctx.wait(750);
          ctx.lose(
            L('🧮 QUÊN MÁY TÍNH CASIO!', '🧮 FORGOT THE CASIO CALCULATOR!'),
            L(
              'Ráng đi sớm 06:30 ngày thi cuối kỳ mà quên mang máy tính — vô phòng thi tính nhẩm sai bét luôn 🤡',
              'Showed up at 06:30 on Final Exam Day with zero calculator — did mental math and bombed every question 🤡'
            )
          );
        });
      }
    };

    gateHotspot.onClick(handleGateClick);
    principal.onClick(handleGateClick);
  }
};
