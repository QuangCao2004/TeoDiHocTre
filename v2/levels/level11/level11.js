export const level11 = {
  id: 'level_11',
  styles: [new URL('./level11.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 11: Đi Tìm Cổng Sau',
    en: 'Level 11: Finding the Back Gate'
  },
  hint: {
    vi: 'Cổng trước khóa cứng không có ai... tìm cách "chuyển cảnh" sang chỗ khác thử xem?',
    en: 'The front gate is locked tight and nobody is around... how about finding a way to "switch scenes" somewhere else?'
  },
  hints: [
    {
      vi: 'Cổng trước khóa điện và vắng tanh không có ai! Hãy lục Thùng Rác xanh xem có món đồ nào giúp chuyển sang cảnh khác không.',
      en: 'The front gate is electrified and completely deserted! Search the green Trash Can to see if anything helps you switch scenes.'
    },
    {
      vi: 'Nhặt được Mũi Tên ➡️ trong thùng rác rồi thì đừng gắn lên cổng sắt — hãy gắn ra mép ngoài cùng bên phải màn hình!',
      en: 'Once you grab the Arrow ➡️ from the trash can, don\'t stick it on the iron gate — stick it onto the far right edge of the screen!'
    },
    {
      text: {
        vi: '1) Bấm Thùng Rác xanh để nhặt Mũi Tên ➡️.\n2) Chọn Mũi Tên trong túi rồi bấm vào mép phải màn hình để chuyển sang Cổng Sau!',
        en: '1) Click the green Trash Can to pick up the Arrow ➡️.\n2) Select the Arrow in your inventory and click the right edge of the screen to switch to the Back Gate!'
      },
      getTargets: ctx => {
        if (!ctx.state.searchedTrash) {
          return [{ el: '#trash-can', label: ctx.L('1️⃣ Lục thùng rác', '1️⃣ Search trash can') }];
        }
        if (ctx.inventory.getSelected()?.id === 'mui_ten') {
          return [{ el: '#right-edge-zone', label: ctx.L('2️⃣ Gắn vào mép phải!', '2️⃣ Stick on right edge!') }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="mui_ten"]', label: ctx.L('2️⃣ Chọn Mũi Tên', '2️⃣ Select Arrow') }];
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
      speech: {
        vi: 'Ủa vắng tanh không có ai hết... mà cổng trước khóa cứng có điện rồi! 🤔',
        en: 'Huh, it\'s totally deserted... and the front gate is locked and electrified! 🤔'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    // Màn 11: Cổng trước đóng sầm, không có Bảo vệ hay Hiệu trưởng
    scene.setState('gateOpen', false);
    guard.setVisible(false);
    hud.setBadge(L('⏰ 07:50 (TRỄ!)', '⏰ 07:50 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 16/09/20XX', 'Fri, 16/09/20XX')
    });

    // Vùng mép phải để gắn Mũi Tên chuyển cảnh
    const rightZoneEl = document.createElement('div');
    rightZoneEl.id = 'right-edge-zone';
    rightZoneEl.title = L('Mép phải màn hình', 'Right edge of screen');
    rightZoneEl.innerHTML = `<span class="edge-arrow-badge">➡️</span>`;
    ctx.overlay(rightZoneEl);

    // 1. Lục Thùng rác xanh -> Tìm thấy Mũi Tên chuyển cảnh!
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) return;
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'mui_ten',
          name: L('Mũi Tên', 'Arrow'),
          icon: '➡️',
          desc: L(
            'Mũi tên chuyển cảnh! Gắn thử lên mép màn hình xem?',
            'Scene-transition arrow! Try sticking it on the edge of the screen?'
          )
        });
        teo.setMood(
          'troll',
          L(
            'Ối giời ơi! Nhặt được cái Mũi Tên chuyển cảnh trong thùng rác nè ➡️🤡',
            'Whoa! Found a scene-transition Arrow in the trash can ➡️🤡'
          )
        );
      },
      { allowWithItem: true }
    );

    // 2. Bẫy nhẹ: Bụi cây chỉ để đánh lạc hướng
    scene.hotspot('#foreground-bushes').onClick(
      () => {
        teo.say(L('Bụi cây trống trơn à, kiếm chỗ khác thử coi!', 'Nothing in these bushes, check somewhere else!'));
      },
      { allowWithItem: true }
    );

    // 3. Bẫy Troll: Dùng Mũi Tên lên Cổng trước -> Vẫn giật điện!
    scene.hotspot('#gate-doors').onUse('mui_ten', () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood(
        'cry',
        L(
          'Á á gắn mũi tên lên cổng sắt vẫn bị giật điện 220V!! ⚡',
          'Aaaah sticking the arrow on the iron gate still zaps me with 220V!! ⚡'
        )
      );
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('⚡ MŨI TÊN KHÔNG XUYÊN CỔNG!', '⚡ ARROWS DON\'T PIERCE GATES!'),
          L(
            'Cổng trước vẫn có điện 220V, gắn mũi tên lên cổng là giật tung nóc 🤡',
            'The front gate is still live with 220V — sticking an arrow on it fries your hair right off 🤡'
          )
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
      teo.setMood(
        'troll',
        L(
          'Gắn mũi tên vô mép màn hình rồi! Đi vòng ra Cổng Sau thôi 🤡➡️',
          'Pinned the arrow to the edge of the screen! Time to loop around to the Back Gate 🤡➡️'
        )
      );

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
        guard.setMood(
          'blank',
          L(
            'Ngoàm ngoàm... Ra cổng sau gặm ổ bánh mì cho yên tĩnh... 🥖',
            'Nom nom... Snuck out to the back gate to munch my banh mi in peace... 🥖'
          )
        );
        guard.setState('outsideMode', true);
        guard.setState('hasRadio', false);
        guard.setState('hasBread', true);

        teo.el.style.transition = 'none';
        teo.setPos({ left: '-14%' });
        void teo.el.offsetHeight;
        teo.say(
          L(
            'Ủa bác bảo vệ cũng trốn ra cổng sau ăn sáng luôn hả?! Em vô lớp đây 🤡',
            'Wait, the Security Guard also snuck out to the back gate for breakfast?! See ya in class 🤡'
          )
        );

        await teo.moveTo({ left: '66%', duration: 2200 });

        // Bước 3: Tèo tọt qua Cổng Sau vào trường
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);
        ctx.win(
          L('🎉 QUA MÀN 11!', '🎉 LEVEL 11 CLEARED!'),
          L(
            'Gắn Mũi Tên chuyển cảnh sang Cổng Sau — gặp luôn Bác Bảo Vệ đang trốn gặm bánh mì 🥖🤡',
            'Stuck the Arrow to switch to the Back Gate — and caught the Security Guard sneaking a banh mi breakfast 🥖🤡'
          )
        );
      });
    });

    // 5. Bẫy: Bấm cổng / ổ khóa khi không cầm mũi tên -> Giật điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood(
        'cry',
        L('Á á cổng trước vẫn có điện 220V!! ⚡', 'Aaaah the front gate is still 220V!! ⚡')
      );
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ CỔNG VẪN CÓ ĐIỆN!', '⚡ STILL ELECTRIFIED!'),
          L(
            'Không có ai canh nhưng cổng trước vẫn chích điện 220V đó em 🤡',
            'Nobody\'s guarding it, yet the front gate still packs a 220V shock 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });
  }
};
