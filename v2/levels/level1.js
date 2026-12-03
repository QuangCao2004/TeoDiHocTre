export const level1 = {
  id: 'level_1',
  title: 'Màn 1: Cổng Đóng Rồi!',
  hint: 'Tìm cách giúp Tèo vào trường khi đã 07:05...',
  hints: [
    'Đừng bấm vào cổng điện, Thầy hay bảng nội quy! Thử nghe Bác Bảo Vệ nói rồi nhìn lên các góc màn hình xem.',
    'Bác Bảo Vệ gợi ý: "Đồng hồ trên góc kia chạy hơi nhanh hay sao á 🤔". Chuyện gì xảy ra nếu mình chỉnh lại giờ?',
    {
      text: 'Bấm thẳng vào ô đồng hồ "⏰ 07:05 (TRỄ!)" ở góc trên bên phải để tua ngược 10 phút thành 06:55!',
      getTargets: ctx => [{ el: ctx.badgeEl, label: '👇 Bấm đồng hồ này!' }]
    }
  ],
  scene: 'school_front',
  actors: {
    guard: { mood: 'blank' },
    teo: { mood: 'confused' },
    principal: { mood: 'strict' }
  },

  setup(ctx) {
    const { scene, hud, sfx } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    hud.setBadge('⏰ 07:05 (TRỄ!)', {
      variant: 'danger',
      title: 'Đồng hồ báo giờ vào lớp',
      date: 'Thứ 2, 05/09/20XX'
    });

    // 1. Bẫy Troll: Cổng / ổ khóa giật điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á cổng có điện!! ⚡');
      principal.setMood('rage', 'Định phá cổng hả?! Vào sổ đầu bài!');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '⚡ BỊ TROLL RỒI!',
          'Cổng trường có điện 220V đó em, lay là giật tung tóc luôn 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    // 2. Bẫy Troll: Năn nỉ Thầy Hiệu Trưởng
    principal.onClick(() => {
      ctx.finish();
      principal.setMood('troll');
      teo.setMood('cry', 'Thầy ơi cho em vô đi mà 😭');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '🤡 THẦY KHÔNG NHẬN HỐI LỘ!',
          'Thầy Hiệu Trưởng: "Đóng cổng rồi, về ngủ tiếp đi em 🤡"'
        );
      });
    });

    // 3. Bẫy Troll: Bấm vào Bảng Nội Quy
    scene.hotspot('#rules-board').onClick(() => {
      ctx.finish();
      teo.setMood('cry', 'Nội quy ghi: Trễ 1 phút ở nhà 😭');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '📜 ĐỌC KỸ NỘI QUY!',
          'Điều 1: Đi học trễ thì quay xe về nhà cho khỏe 🤡'
        );
      });
    });

    // 4. Đánh lạc hướng: Bụi cây & Bác Bảo Vệ
    scene.hotspot('#foreground-bushes').onClick(() => {
      teo.say('Trong bụi cây có con mèo thôi, không chui qua được đâu!');
    });

    const guardLines = [
      'Đừng nhìn tui, tui chỉ là bảo vệ vô tri...',
      'Đồng hồ trên góc kia chạy hơi nhanh hay sao á 🤔',
      'Hết giờ rồi, cổng khóa cứng ngắc.'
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
      hud.setBadge('⏰ 06:55 (SỚM!)', {
        variant: 'success',
        title: 'Sớm hẳn 10 phút!',
        date: 'Thứ 2, 05/09/20XX'
      });

      principal.setMood('dizzy', 'Ủa... mới 6h55 mà?! Thầy nhìn nhầm à?');
      scene.setState('gateOpen', true);
      teo.setMood('troll', 'Hehe, giờ mới là chân ái 🤡');

      ctx.run(async () => {
        await ctx.wait(900);
        await teo.moveTo({ left: '76%', duration: 1350 });
        await teo.fadeOut(650);
        ctx.win(
          '🎉 QUA MÀN 1!',
          'Tua ngược đồng hồ 10 phút — Thầy Hiệu Trưởng lú luôn 🤡'
        );
      });
    });
  }
};
