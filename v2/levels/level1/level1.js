export const level1 = {
  id: 'level_1',
  category: 'meta',
  title: {
    vi: 'Màn 1: Cổng Đóng Rồi!',
    en: 'Level 1: The Gate Is Shut!'
  },
  hint: {
    vi: 'Tìm cách giúp Tèo vào trường khi đã 07:05...',
    en: "Find a way to get Tèo into school when it's already 07:05..."
  },
  hints: [
    {
      vi: 'Đừng bấm vào cổng điện, Thầy hay bảng nội quy! Thử nghe Bác Bảo Vệ nói rồi nhìn lên các góc màn hình xem.',
      en: "Don't click the electric gate, The Principal, or the rules board! Listen to the Security Guard and check the corners of the screen."
    },
    {
      vi: 'Bác Bảo Vệ gợi ý: "Đồng hồ trên góc kia chạy hơi nhanh hay sao á 🤔". Chuyện gì xảy ra nếu mình chỉnh lại giờ?',
      en: 'Security Guard hints: "Is that clock in the corner running a bit fast 🤔". What happens if you adjust the time?'
    },
    {
      text: {
        vi: 'Bấm thẳng vào ô đồng hồ "⏰ 07:05 (TRỄ!)" ở góc trên bên phải để tua ngược 10 phút thành 06:55!',
        en: 'Click directly on the "⏰ 07:05 (LATE!)" clock badge at the top right to rewind 10 minutes back to 06:55!'
      },
      getTargets: ctx => [{ el: ctx.badgeEl, label: ctx.L('👇 Bấm đồng hồ này!', '👇 Click this clock!') }]
    }
  ],
  scene: 'school_front',
  actors: {
    guard: { mood: 'blank' },
    teo: { mood: 'confused' },
    principal: { mood: 'strict' }
  },

  setup(ctx) {
    const { scene, hud, sfx, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:05 (TRỄ!)', '⏰ 07:05 (LATE!)'), {
      variant: 'danger',
      title: L('Đồng hồ báo giờ vào lớp', 'School bell clock'),
      date: L('Thứ 2, 05/09/20XX', 'Mon, 05/09/20XX')
    });

    // 1. Bẫy Troll: Cổng / ổ khóa giật điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng có điện!! ⚡', 'Ow ow the gate is electrified!! ⚡'));
      principal.setMood('rage', L('Định phá cổng hả?! Vào sổ đầu bài!', 'Trying to break the gate?! Straight to detention!'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ BỊ TROLL RỒI!', '⚡ YOU GOT TROLLED!'),
          L(
            'Cổng trường có điện 220V đó em, lay là giật tung tóc luôn 🤡',
            "The school gate packs 220V, kid—touch it and your hair's gonna fry 🤡"
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    // 2. Bẫy Troll: Năn nỉ Thầy Hiệu Trưởng
    principal.onClick(() => {
      ctx.finish();
      principal.setMood('troll');
      teo.setMood('cry', L('Thầy ơi cho em vô đi mà 😭', 'Please Principal, let me in 😭'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('🤡 THẦY KHÔNG NHẬN HỐI LỘ!', '🤡 NO MERCY FROM THE PRINCIPAL!'),
          L(
            'Thầy Hiệu Trưởng: "Đóng cổng rồi, về ngủ tiếp đi em 🤡"',
            'The Principal: "Gate’s closed. Go back to bed, kiddo 🤡"'
          )
        );
      });
    });

    // 3. Bẫy Troll: Bấm vào Bảng Nội Quy
    scene.hotspot('#rules-board').onClick(() => {
      ctx.finish();
      teo.setMood('cry', L('Nội quy ghi: Trễ 1 phút ở nhà 😭', 'The rules say: 1 minute late = stay home 😭'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('📜 ĐỌC KỸ NỘI QUY!', '📜 READ THE RULES CAREFULLY!'),
          L(
            'Điều 1: Đi học trễ thì quay xe về nhà cho khỏe 🤡',
            'Rule #1: If you’re late, just turn around and go back to sleep 🤡'
          )
        );
      });
    });

    // 4. Đánh lạc hướng: Bụi cây & Bác Bảo Vệ
    scene.hotspot('#foreground-bushes').onClick(() => {
      teo.say(
        L(
          'Trong bụi cây có con mèo thôi, không chui qua được đâu!',
          "There's just a cat in those bushes, no way to squeeze through!"
        )
      );
    });

    const guardLines = [
      L('Đừng nhìn tui, tui chỉ là bảo vệ vô tri...', "Don't look at me, I'm just a deadpan security guard..."),
      L('Đồng hồ trên góc kia chạy hơi nhanh hay sao á 🤔', 'Is that clock up in the corner running a bit fast or what 🤔'),
      L('Hết giờ rồi, cổng khóa cứng ngắc.', 'Time’s up, the gate is locked tight.')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    // 5. ĐÁP ÁN TROLL: Bấm đồng hồ góc trên bên phải để tua ngược giờ!
    hud.onBadgeClick(() => {
      ctx.finish();
      sfx.clock();
      hud.setBadge(L('⏰ 06:55 (SỚM!)', '⏰ 06:55 (EARLY!)'), {
        variant: 'success',
        title: L('Sớm hẳn 10 phút!', '10 whole minutes early!'),
        date: L('Thứ 2, 05/09/20XX', 'Mon, 05/09/20XX')
      });

      principal.setMood('dizzy', L('Ủa... mới 6h55 mà?! Thầy nhìn nhầm à?', "Wait... it's only 6:55?! Did my eyes deceive me?"));
      scene.setState('gateOpen', true);
      teo.setMood('troll', L('Hehe, giờ mới là chân ái 🤡', 'Hehe, time is on my side 🤡'));

      ctx.run(async () => {
        await ctx.wait(900);
        await teo.moveTo({ left: '76%', duration: 1350 });
        await teo.fadeOut(650);
        ctx.win(
          L('🎉 QUA MÀN 1!', '🎉 LEVEL 1 CLEARED!'),
          L(
            'Tua ngược đồng hồ 10 phút — Thầy Hiệu Trưởng lú luôn 🤡',
            'Rewound the clock by 10 minutes — The Principal got totally bamboozled 🤡'
          )
        );
      });
    });
  }
};
