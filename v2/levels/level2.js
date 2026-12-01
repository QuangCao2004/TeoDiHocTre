export const level2 = {
  id: 'level_2',
  title: 'Màn 2: Không Có Thầy Nhưng...',
  hint: 'Cổng vẫn khóa, Thầy đi vắng rồi. Leo vào bằng cách nào?',
  hints: [
    'Cổng sắt vẫn có điện 220V nên đừng đụng vào! Không vào qua cổng được thì chỉ có cách trèo bức tường bên trái thôi.',
    'Tìm một chữ cái trên tấm biển "TRƯỜNG THCS TROLL" trông giống hệt cái thang để kéo xuống!',
    {
      text: 'Nhấn giữ và kéo chữ "H" trong chữ "THCS" trên biển trường, rồi thả vào Bức Tường Trái để biến thành thang trèo vào!',
      getTargets: () => [
        { el: '#ladder-h', label: '1️⃣ Kéo chữ H này' },
        { el: '#left-wall', label: '2️⃣ Thả vào tường trái!' }
      ]
    }
  ],
  scene: 'school_front',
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
    const { scene, hud, sfx, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    hud.setBadge('⏰ 07:10 (TRỄ!)', { variant: 'danger' });

    const leftWallEl = scene.hotspot('#left-wall').el;
    const signH = scene.hotspot('#sign-letter-h').el;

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

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    // 2. Bác Bảo Vệ: Kệ bảo vệ (chỉ để cho vui)
    guard.onClick(() => {
      guard.say('... (Vô tri)');
    });

    // 3. Tạo chữ "H" có thể kéo từ biển "TRƯỜNG THCS TROLL"
    const ladderEl = document.createElement('div');
    ladderEl.id = 'ladder-h';
    ladderEl.textContent = 'H';
    ladderEl.title = 'Kéo thử xem?';
    ctx.overlay(ladderEl);

    const placeHOnSign = () => {
      if (!signH || !ladderEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const hRect = signH.getBoundingClientRect();
      const scale = Math.max(stageRect.width / 1280, stageRect.height / 720);

      ladderEl.classList.remove('as-ladder', 'dragging');
      ladderEl.style.left = `${hRect.left - stageRect.left}px`;
      ladderEl.style.top = `${hRect.top - stageRect.top}px`;
      ladderEl.style.width = `${hRect.width}px`;
      ladderEl.style.height = `${hRect.height}px`;
      ladderEl.style.fontSize = `${20 * scale}px`;
      signH.style.opacity = '1';
    };

    requestAnimationFrame(() => {
      if (!ctx.isFinished()) placeHOnSign();
    });
    ctx.on(window, 'resize', () => {
      if (!ctx.isFinished()) placeHOnSign();
    });

    // Kéo-thả chữ H
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    ctx.on(ladderEl, 'pointerdown', e => {
      if (ctx.isFinished()) return;
      isDragging = true;
      if (signH) signH.style.opacity = '0';
      ladderEl.classList.add('dragging');
      ladderEl.setPointerCapture(e.pointerId);

      const rect = ladderEl.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      sfx.click();
      teo.say('Ơ chữ H bóc ra được kìa?!');
    });

    ctx.on(ladderEl, 'pointermove', e => {
      if (!isDragging || ctx.isFinished()) return;
      const stageRect = stageEl.getBoundingClientRect();
      const x = e.clientX - stageRect.left - offsetX;
      const y = e.clientY - stageRect.top - offsetY;
      ladderEl.style.left = `${x}px`;
      ladderEl.style.top = `${y}px`;
    });

    ctx.on(ladderEl, 'pointerup', () => {
      if (!isDragging || ctx.isFinished()) return;
      isDragging = false;
      ladderEl.classList.remove('dragging');

      const stageRect = stageEl.getBoundingClientRect();
      const hRect = ladderEl.getBoundingClientRect();
      const wallRect = leftWallEl.getBoundingClientRect();

      const hCenterX = hRect.left + hRect.width / 2;
      const hCenterY = hRect.top + hRect.height / 2;

      // Kiểm tra xem chữ H có được thả vào khu vực Bức Tường Trái không
      const hitWall =
        hCenterX >= wallRect.left + 20 &&
        hCenterX <= wallRect.right - 30 &&
        hCenterY >= wallRect.top - 60 &&
        hCenterY <= wallRect.bottom + 40;

      if (hitWall) {
        ctx.finish();
        sfx.combine();

        // Biến chữ H thành cái thang bắc lên tường
        const ladderLeft = Math.max(
          80,
          Math.min(wallRect.right - stageRect.left - 80, hCenterX - stageRect.left - 24)
        );
        const wallTopRel = wallRect.top - stageRect.top;
        const wallHeight = wallRect.height;

        ladderEl.classList.add('as-ladder');
        ladderEl.style.left = `${ladderLeft}px`;
        ladderEl.style.top = `${wallTopRel - 14}px`;
        ladderEl.style.width = '54px';
        ladderEl.style.height = `${wallHeight + 22}px`;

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
            'Bóc chữ H từ "THCS" làm thang trèo tường — đỉnh cao tư duy 🤡'
          );
        });
      } else {
        placeHOnSign();
        teo.say('Hôm nay không có thầy... nhưng cổng vẫn khóa!', { silent: true });
      }
    });
  }
};
