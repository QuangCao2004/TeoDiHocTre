export const level11 = {
  id: 'level_11',
  title: 'Màn 11: Đi Tìm Cổng Sau',
  hint: 'Cổng trước khóa cứng không có ai... tìm cách "chuyển cảnh" sang chỗ khác thử xem?',
  hints: [
    'Cổng trước khóa điện và vắng tanh không có ai! Hãy lục Thùng Rác xanh xem có món đồ nào giúp chuyển sang cảnh khác không.',
    'Nhặt được Mũi Tên ➡️ trong thùng rác rồi thì đừng gắn lên cổng sắt — hãy gắn ra mép ngoài cùng bên phải màn hình!',
    {
      text: '1) Bấm Thùng Rác xanh để nhặt Mũi Tên ➡️.\n2) Chọn Mũi Tên trong túi rồi bấm vào mép phải màn hình để chuyển sang Cổng Sau!',
      getTargets: ctx => {
        if (!ctx.state.searchedTrash) {
          return [{ el: '#trash-can', label: '1️⃣ Lục thùng rác' }];
        }
        if (ctx.inventory.getSelected()?.id === 'mui_ten') {
          return [{ el: '#right-edge-zone', label: '2️⃣ Gắn vào mép phải!' }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="mui_ten"]', label: '2️⃣ Chọn Mũi Tên' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: { mood: 'blank' },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Ủa vắng tanh không có ai hết... mà cổng trước khóa cứng có điện rồi! 🤔'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    // Màn 11: Cổng trước đóng sầm, không có Bảo vệ hay Hiệu trưởng
    scene.setState('gateOpen', false);
    guard.setVisible(false);
    hud.setBadge('⏰ 07:50 (TRỄ!)', { variant: 'danger', date: 'Thứ 6, 16/09/20XX' });

    // Vùng mép phải để gắn Mũi Tên chuyển cảnh
    const rightZoneEl = document.createElement('div');
    rightZoneEl.id = 'right-edge-zone';
    rightZoneEl.title = 'Mép phải màn hình';
    rightZoneEl.innerHTML = `<span class="edge-arrow-badge">➡️</span>`;
    ctx.overlay(rightZoneEl);

    // 1. Lục Thùng rác xanh -> Tìm thấy Mũi Tên chuyển cảnh!
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) return;
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'mui_ten',
          name: 'Mũi Tên',
          icon: '➡️',
          desc: 'Mũi tên chuyển cảnh! Gắn thử lên mép màn hình xem?'
        });
        teo.setMood('troll', 'Ối giời ơi! Nhặt được cái Mũi Tên chuyển cảnh trong thùng rác nè ➡️🤡');
      },
      { allowWithItem: true }
    );

    // 2. Bẫy nhẹ: Bụi cây chỉ để đánh lạc hướng
    scene.hotspot('#foreground-bushes').onClick(
      () => {
        teo.say('Bụi cây trống trơn à, kiếm chỗ khác thử coi!');
      },
      { allowWithItem: true }
    );

    // 3. Bẫy Troll: Dùng Mũi Tên lên Cổng trước -> Vẫn giật điện!
    scene.hotspot('#gate-doors').onUse('mui_ten', () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á gắn mũi tên lên cổng sắt vẫn bị giật điện 220V!! ⚡');
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          '⚡ MŨI TÊN KHÔNG XUYÊN CỔNG!',
          'Cổng trước vẫn có điện 220V, gắn mũi tên lên cổng là giật tung nóc 🤡'
        );
      });
    });

    // 4. ĐÁP ÁN QUA MÀN: Gắn Mũi Tên vào mép phải màn hình -> Chuyển cảnh sang Cổng Sau!
    ctx.on(rightZoneEl, 'click', e => {
      if (ctx.isFinished()) return;
      if (inventory.getSelected()?.id !== 'mui_ten') return;
      e.stopPropagation();

      inventory.remove('mui_ten');
      ctx.finish();
      rightZoneEl.classList.add('pinned');
      teo.setMood('troll', 'Gắn mũi tên vô mép màn hình rồi! Đi vòng ra Cổng Sau thôi 🤡➡️');

      ctx.run(async () => {
        // Bước 1: Tèo chạy ra mép phải màn hình
        await ctx.wait(650);
        await teo.moveTo({ left: '96%', duration: 1750 });

        // Bước 2: Chuyển cảnh sang CỔNG SAU -> Thấy Bác Bảo Vệ đang trốn gặm bánh mì!
        rightZoneEl.style.display = 'none';
        ctx.setScene('school_back');
        ctx.scene.setState('gateOpen', true);

        guard.setVisible(true);
        guard.setPos({ left: '44%' });
        guard.setMood('blank', 'Ngoàm ngoàm... Ra cổng sau gặm ổ bánh mì cho yên tĩnh... 🥖');
        guard.setState('outsideMode', true);
        guard.setState('hasRadio', false);
        guard.setState('hasBread', true);

        teo.el.style.transition = 'none';
        teo.setPos({ left: '-14%' });
        void teo.el.offsetHeight;
        teo.say('Ủa bác bảo vệ cũng trốn ra cổng sau ăn sáng luôn hả?! Em vô lớp đây 🤡');

        await teo.moveTo({ left: '66%', duration: 2200 });

        // Bước 3: Tèo tọt qua Cổng Sau vào trường
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);
        ctx.win(
          '🎉 QUA MÀN 11!',
          'Gắn Mũi Tên chuyển cảnh sang Cổng Sau — gặp luôn Bác Bảo Vệ đang trốn gặm bánh mì 🥖🤡'
        );
      });
    });

    // 5. Bẫy: Bấm cổng / ổ khóa khi không cầm mũi tên -> Giật điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á cổng trước vẫn có điện 220V!! ⚡');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '⚡ CỔNG VẪN CÓ ĐIỆN!',
          'Không có ai canh nhưng cổng trước vẫn chích điện 220V đó em 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });
  }
};
