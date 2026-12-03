export const level2 = {
  id: 'level_2',
  title: 'Màn 2: Không Có Thầy Nhưng...',
  hint: 'Cổng vẫn khóa, Thầy đi vắng rồi. Leo vào bằng cách nào?',
  hints: [
    'Cổng sắt vẫn có điện 220V nên đừng đụng vào! Không vào qua cổng được thì chỉ có cách trèo bức tường bên trái thôi.',
    'Tìm một chữ cái trên tấm biển "TRƯỜNG THCS TROLL" trông giống hệt cái thang, bấm để bóc bỏ vào túi đồ!',
    {
      text: '1) Bấm vào chữ "H" trong chữ "THCS" trên biển trường để nhặt Thang Chữ H vào túi.\n2) Chọn Thang Chữ H trong túi rồi bấm lên Bức Tường Trái (#left-wall) để bắc thang trèo vào!',
      getTargets: ctx => {
        if (!ctx.state.pickedLadder && !ctx.inventory.has('thang_h')) {
          return [{ el: '#sign-letter-h', label: '1️⃣ Bấm lấy chữ H' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'thang_h') {
          return [{ selector: '.tk-inv-slot[data-item-id="thang_h"]', label: '2️⃣ Chọn Thang Chữ H' }];
        }
        return [{ el: '#left-wall', label: '2️⃣ Bắc lên tường trái!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: { mood: 'blank' },
    teo: {
      left: '14%',
      bottom: '13%',
      mood: 'confused',
      speech: 'Hôm nay không có thầy... nhưng cổng vẫn khóa!'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl, inventory } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    ctx.state.pickedLadder = false;

    scene.setState('gateOpen', false);
    hud.setBadge('⏰ 07:10 (TRỄ!)', { variant: 'danger', date: 'Thứ 3, 06/09/20XX' });

    const leftWallSpot = scene.hotspot('#left-wall');
    const leftWallEl = leftWallSpot.el;
    const signHSpot = scene.hotspot('#sign-letter-h');
    const signH = signHSpot.el;
    if (signH) signH.style.opacity = '1';

    // 1. Bẫy Troll: Bấm vào cổng / ổ khóa vẫn bị giật điện như Màn 1
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á cổng vẫn có điện 220V!! ⚡');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '⚡ VẪN BỊ GIẬT!',
          'Đã bảo cổng có điện mà cứ bấm hoài, kiếm đường khác đi em 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
    scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });

    // 2. Bác Bảo Vệ: Kệ bảo vệ (chỉ để cho vui)
    guard.onClick(
      () => {
        guard.say('... (Vô tri)');
      },
      { allowWithItem: true }
    );

    // 3. Bấm chữ "H" trên biển "TRƯỜNG THCS TROLL" -> Bỏ Thang Chữ H vào Túi đồ!
    signHSpot.onClick(
      () => {
        if (ctx.state.pickedLadder || ctx.isFinished()) return;
        ctx.state.pickedLadder = true;
        if (signH) signH.style.opacity = '0';
        inventory.add({
          id: 'thang_h',
          name: 'Thang Chữ H',
          icon: '🪜',
          desc: 'Chữ H bóc từ biển trường, đặt lên tường để trèo!'
        });
        teo.say('Ơ chữ H bóc ra bỏ túi được kìa?! Dùng lên đâu bây giờ ta 🪜');
      },
      { allowWithItem: true }
    );

    // 4. Bấm tường tay không -> Gợi ý nhẹ; Dùng Thang Chữ H lên Bức Tường Trái -> Qua màn!
    leftWallSpot.onClick(() => {
      teo.say('Tường cao quá không trèo tay không được! Kiếm cái gì làm thang xem 🤔');
    });

    leftWallSpot.onUse('thang_h', () => {
      if (ctx.isFinished() || !leftWallEl) return;
      ctx.finish();
      sfx.combine();

      const stageRect = stageEl.getBoundingClientRect();
      const wallRect = leftWallEl.getBoundingClientRect();
      const ladderLeft = Math.max(
        80,
        Math.min(wallRect.right - stageRect.left - 80, wallRect.left - stageRect.left + wallRect.width * 0.45)
      );

      const ladderEl = document.createElement('div');
      ladderEl.id = 'ladder-h';
      ladderEl.classList.add('as-ladder');
      ladderEl.style.left = `${ladderLeft}px`;
      ladderEl.style.top = `${wallRect.top - stageRect.top - 14}px`;
      ladderEl.style.width = '54px';
      ladderEl.style.height = `${wallRect.height + 22}px`;
      ctx.overlay(ladderEl);

      teo.setMood('troll', 'Chữ H làm thang quá hợp lý 🤡');

      // Tèo cười troll một nhịp -> Đi tới chân thang -> Leo từ từ lên tường -> Nhảy vào sân trường!
      ctx.run(async () => {
        await ctx.wait(600);
        await teo.moveTo({ left: `${ladderLeft - 45}px`, duration: 1050 });
        await teo.moveTo({ bottom: '36%', duration: 950 });

        teo.setPos({ zIndex: 0 });
        teo.el.style.transition = 'bottom 650ms ease-in-out, opacity 650ms ease';
        void teo.el.offsetWidth;
        teo.setPos({ bottom: '24%' });
        teo.el.style.opacity = '0';
        await ctx.wait(700);

        ctx.win(
          '🎉 QUA MÀN 2!',
          'Bóc chữ H từ "THCS" bỏ túi làm thang trèo tường — đỉnh cao tư duy 🤡'
        );
      });
    });
  }
};
