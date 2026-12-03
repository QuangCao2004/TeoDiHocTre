export const level20 = {
  id: 'level_20',
  title: 'Màn 20: Ngày Thi Cuối Kỳ (Part 1 Finale)',
  hint: '06:30 đi siêu sớm, cổng mở toang, Thầy cũng cho vào... vô thi thôi!',
  hints: [
    'Khi bấm cổng lần đầu, Tèo sẽ nhớ ra mình QUÊN mang máy tính Casio! Đừng cố đi thi tay không ở lần bấm thứ hai.',
    'Máy trong thùng rác (fx-CG50) và bụi cây (fx-9860GIII) bị cấm vì vẽ được đồ thị; máy của Cô Canteen (DJ-120D) chỉ có + - × ÷! Ai đang giữ máy fx-580VN X hợp lệ?',
    {
      text: '1) Bấm vào Bác Bảo Vệ để mượn máy tính Casio fx-580VN X.\n2) Bấm thẳng vào cổng (hoặc chọn fx-580VN X đưa cho Tèo/Thầy) để vào phòng thi!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.tookCasio) {
          return [{ el: ctx.actor('guard')?.el, label: '1️⃣ Mượn fx-580VN X từ Bác Bảo Vệ' }];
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
      speech: 'Chúc thi tốt nha... (Vô tri)'
    },
    principal: {
      left: '67%',
      mood: 'troll',
      speech: 'Ồ nay đi sớm thế Tèo! Cổng mở đó, vào phòng thi luôn đi em!'
    },
    teo: {
      left: '15%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: 'Haha 06:30 siêu sớm ngày thi cuối kỳ! Vào thẳng cổng thôi 🤡'
    }
  },

  setup(ctx) {
    const { scene, hud, inventory } = ctx;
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

    hud.setBadge('⏰ 06:30 (SỚM!)', { variant: 'success', date: 'Thứ 2, 22/12/20XX' });

    // 2 bạn học sinh & Cô Canteen đứng trước cổng (gọn trên vỉa hè an toàn)
    const maleStudent = ctx.spawn('male_student', {
      left: '33%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: 'Nay thi cuối kỳ rồi, run quá!'
    });
    const femaleStudent = ctx.spawn('female_student', {
      left: '45%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: 'Chúc Tèo thi may mắn nha 🤭'
    });
    const canteenAunt = ctx.spawn('canteen_aunt', {
      left: '79%',
      bottom: '12.5%',
      zIndex: 12,
      width: 'clamp(92px, 9.2vw, 128px)',
      height: 'clamp(134px, 13.4vw, 186px)',
      speech: 'Sáng sớm ăn gì hôn con?'
    });

    maleStudent.onClick(
      () => maleStudent.say('Tui có đúng 1 cái để thi thôi, không cho mượn đâu!'),
      { allowWithItem: true }
    );
    femaleStudent.onClick(
      () => femaleStudent.say('Đừng hỏi tui, tui cũng đang ôn bài nè!'),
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
          desc: 'Máy tính Casio fx-CG50'
        });
        teo.setMood('troll', 'Nhặt được cái Casio fx-CG50 trong thùng rác nè 🧮');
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
            desc: 'Máy tính Casio fx-9860GIII'
          });
          teo.setMood('troll', 'Trong bụi cây có cái Casio fx-9860GIII nè 🧮');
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
          desc: 'Máy tính Casio fx-580VN X'
        });
        guard.say('Nè cầm đỡ đi... (Vô tri)');
        teo.setMood('troll', 'Mượn được con fx-580VN X của Bác Bảo Vệ rồi 🧮');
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
          desc: 'Máy tính Casio DJ-120D'
        });
        canteenAunt.say('Cô chỉ có cái máy này thôi, cầm tạm nha con!');
        teo.setMood('troll', 'Mượn được con Casio DJ-120D của Cô Canteen nè 🧮');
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
        'Đủ Casio rồi! Tèo đi thi cuối kỳ đây — hẹn gặp lại ở Part 2!! 🧮🤡🎉'
      );
      principal.setMood(
        'troll',
        'Chúc em thi tốt nha Tèo! Sang Part 2 nhớ đi đúng giờ tiếp đó!'
      );

      ctx.run(async () => {
        await ctx.wait(650);
        await teo.moveTo({ left: '76%', duration: 1900 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          '🏆 PHÁ ĐẢO PART 1 (20/20)!',
          'Ngày thi cuối kỳ Tèo đi học siêu sớm lúc 06:30... nhưng lại quên mang máy tính Casio! May mà mượn kịp của Bác Bảo Vệ vô tri. Chúc mừng bạn đã hoàn thành trọn vẹn Part 1 của Tèo Đi Học Trễ! 🤡🎉'
        );
      });
    };

    // Bẫy Troll: Mang fx-CG50 hoặc fx-9860GIII vào thi -> Vi phạm quy chế thi, bị đình chỉ!
    const triggerGraphCalcTrap = item => {
      if (ctx.isFinished()) return;
      ctx.finish();

      teo.setMood('troll', `Cầm con ${item.name} xịn xò vào phòng thi thôi 🧮🤡`);

      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood(
          'rage',
          `ĐỨNG LẠI!! Con ${item.name} có chức năng vẽ đồ thị — CẤM mang vào phòng thi!! Đình chỉ thi ngay!!`
        );
        teo.setMood('cry', 'Á em tưởng mã càng lạ càng xịn chứ hu hu!! 😭');

        await ctx.wait(1250);
        ctx.lose(
          '🚫 VI PHẠM QUY CHẾ THI!',
          `${item.name} là dòng máy tính vẽ đồ thị bị CẤM mang vào phòng thi (chỉ có fx-580VN X mới hợp lệ thôi em ơi) 🤡`
        );
      });
    };

    // Bẫy Troll: Mang DJ-120D (máy tính bán bánh tráng) vào thi -> Hợp lệ nhưng chỉ có + - x :, thua!
    const triggerWeakCalcTrap = () => {
      if (ctx.isFinished()) return;
      ctx.finish();

      teo.setMood('troll', 'Con DJ-120D này hợp lệ 100%, vô thi thôi! 🧮');
      principal.setMood('troll', 'Ừ con này hợp lệ nè, vô phòng thi đi em!');

      ctx.run(async () => {
        await teo.moveTo({ left: '76%', duration: 1600 });
        await teo.fadeOut(500);
        teo.setMood(
          'cry',
          'Á đề thi toàn sin, cos, tích phân mà máy chỉ có + - × ÷ thôi!! 😭'
        );
        await ctx.wait(900);
        ctx.lose(
          '🧮 MÁY TÍNH BÁN BÁNH TRÁNG!',
          'DJ-120D không bị cấm thật, nhưng chỉ bấm được + - × ÷ để tính tiền bánh tráng thôi — gặp sin/cos là tịt ngòi 🤡'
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
          'Á KHOAN ĐÃ!! Nay thi Toán cuối kỳ mà em QUÊN MANG MÁY TÍNH CASIO ở nhà rồi!! 😱🧮'
        );
      } else {
        // Cố tình bấm đi thi chay không có máy tính -> Trượt thẳng cẳng!
        ctx.finish();
        ctx.run(async () => {
          await teo.moveTo({ left: '76%', duration: 1450 });
          await teo.fadeOut(450);
          teo.setMood('cry', '1 + 1 = 3... Ôi toang bài thi cuối kỳ rồi!! 😭');
          await ctx.wait(750);
          ctx.lose(
            '🧮 QUÊN MÁY TÍNH CASIO!',
            'Ráng đi sớm 06:30 ngày thi cuối kỳ mà quên mang máy tính — vô phòng thi tính nhẩm sai bét luôn 🤡'
          );
        });
      }
    };

    gateHotspot.onClick(handleGateClick);
    principal.onClick(handleGateClick);
  }
};
