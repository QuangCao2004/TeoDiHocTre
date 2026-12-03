export const level15 = {
  id: 'level_15',
  title: 'Màn 15: Đèn Pha Cổng Trường',
  hint: 'Mắt Thầy sáng quá! Đi cả Cổng Trước và Cổng Sau lục đúng cặp kính cho Thầy đeo!',
  hints: [
    'Mắt Thầy sáng quá nên cần loại kính khiến Thầy nhìn GẦN bị mờ tịt (chỉ thấy rõ đằng xa)! Các loại kính ở Cổng Trước đều là bẫy.',
    'Hãy bấm "➡️ Sang Cổng Sau" và lục bãi thùng rác để tìm đúng cặp Kính Viễn Thị 🤓.',
    {
      text: '1) Bấm "➡️ Sang Cổng Sau".\n2) Bấm vào bãi thùng rác Cổng Sau để nhặt Kính Viễn Thị 🤓.\n3) Quay về Cổng Trước, chọn Kính Viễn Thị đưa cho Thầy!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.foundKinhVien) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Cổng Sau' }];
          }
          return [{ el: '#back-trash-area', label: '2️⃣ Lục bãi rác lấy Kính Viễn Thị' }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '3️⃣ Về Cổng Trước' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'kinh_vien') {
          return [{ selector: '.tk-inv-slot[data-item-id="kinh_vien"]', label: '3️⃣ Chọn Kính Viễn Thị' }];
        }
        return [{ el: ctx.actor('principal')?.el, label: '4️⃣ Đưa cho Thầy!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: '... (Mắt tui bình thường, khỏi tìm kính cho tui)'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Mắt Thầy lại sáng như đèn pha! Kiếm cặp kính nào tròng vào cho Thầy mới được 🤓'
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: 'Mắt thầy 10/10 sáng rực! Đừng hòng bước qua!'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    ctx.scene.setState('gateOpen', true);
    hud.setBadge('⏰ 08:00 (TRỄ!)', { variant: 'danger', date: 'Thứ 3, 17/10/20XX' });

    let currentScene = 'front';
    const found = {
      kinh_ram: false,
      kinh_can: false,
      kinh_lup: false,
      kinh_vien: false,
      kinh_loc_mau: false
    };
    ctx.state.getHintState = () => ({ currentScene, foundKinhVien: found.kinh_vien });

    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = '➡️ Sang Cổng Sau';
    ctx.overlay(switchBtn);

    const triggerFrontCaught = () => {
      if (ctx.isFinished() || currentScene !== 'front') return;
      ctx.finish();
      principal.setMood('rage', 'Mắt thầy sáng quắc thế này mà dám đi thẳng vô à?!');
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '👀 MẮT THẦY SÁNG QUÁ!',
          'Phải kiếm đúng loại kính làm Thầy không nhìn thấy Tèo đứng gần chứ 🤡'
        );
      });
    };

    // Các phản ứng khi dùng từng loại kính lên Thầy Hiệu Trưởng
    principal.onUse('kinh_loc_mau', () => {
      ctx.finish();
      principal.setMood('troll', 'Đeo kính lọc màu thấy em đổi sang hệ RGB luôn nè Tèo! Vẫn bắt được nha 🌈🤡');
      teo.setMood('cry');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '🌈 HỆ MÀU RGB VẪN BỊ BẮT!',
          'Kính lọc màu chỉ đổi tone màu cho vui mắt chứ Thầy vẫn nhìn rõ mồn một 🤡'
        );
      });
    });

    principal.onUse('kinh_ram', () => {
      ctx.finish();
      principal.setMood('troll', 'Đeo kính râm ngầu phết! Nhưng thầy vẫn thấy em sờ sờ trước mặt nha Tèo 🕶️🤡');
      teo.setMood('cry');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '🕶️ NGẦU NHƯNG VẪN THẤY!',
          'Kính râm chỉ chống chói thôi chứ Thầy vẫn nhìn rõ Tèo trước cổng 🤡'
        );
      });
    });

    principal.onUse('kinh_can', () => {
      ctx.finish();
      principal.setMood('rage', 'Kính cận giúp nhìn GẦN nét 4K luôn nè Tèo!! Đứng lại!! 👓');
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '👓 NHÌN GẦN NÉT 4K LUÔN!',
          'Đưa Kính Cận Thị cho Thầy là Thầy nhìn gần càng rõ nét hơn nữa 🤡'
        );
      });
    });

    principal.onUse('kinh_lup', () => {
      ctx.finish();
      principal.setMood('rage', 'Soi kính lúp thấy Tèo phóng đại x10 luôn!! Chạy đâu cho thoát!! 🔍');
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '🔍 PHÓNG ĐẠI X10!',
          'Đưa Kính Lúp cho Thầy soi thì Tèo to chà bá luôn rồi 🤡'
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Kính Viễn Thị!
    principal.onUse('kinh_vien', () => {
      ctx.finish();
      teo.setMood('troll', 'Tặng thầy cặp Kính Viễn Thị xịn xò nè 🤓🤡');

      ctx.run(async () => {
        await ctx.wait(950);
        principal.setMood(
          'dizzy',
          'Ủa... nhìn tuốt đằng xa rõ ghê, mà ngay trước cổng sao mờ tịt không thấy Tèo đâu hết vậy?! 🤓😵‍💫'
        );

        await ctx.wait(1250);
        teo.say('Kính viễn thị chỉ thấy xa chứ không thấy gần đâu thầy ơi! Em vô lớp đây 🤡');
        await teo.moveTo({ left: '76%', duration: 1900 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          '🎉 QUA MÀN 15!',
          'Lục Cổng Sau kiếm Kính Viễn Thị cho Thầy đeo — nhìn xa rõ mồn một mà Tèo đứng ngay trước mặt lại mờ tịt 🤡'
        );
      });
    });

    principal.onClick(triggerFrontCaught);

    function setupFrontScene() {
      principal.setVisible(true);
      guard.setVisible(true);

      const bushesSpot = ctx.scene.hotspot('#foreground-bushes');
      const trashSpot = ctx.scene.hotspot('#trash-can');

      // Bụi cây Cổng Trước -> Kính Râm
      bushesSpot.onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'front' || found.kinh_ram) return;
          found.kinh_ram = true;
          bushesSpot.el?.classList.add('bush-rustle');
          ctx.run(async () => {
            await ctx.wait(420);
            bushesSpot.el?.classList.remove('bush-rustle');
            inventory.add({
              id: 'kinh_ram',
              name: 'Kính Râm',
              icon: '🕶️',
              desc: 'Kính râm cực ngầu nhặt trong bụi cây'
            });
            teo.say('Nhặt được Kính Râm trong bụi cây nè 🕶️');
          });
        },
        { allowWithItem: true }
      );

      // Thùng rác Cổng Trước -> Kính Cận Thị
      trashSpot.onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'front' || found.kinh_can) return;
          found.kinh_can = true;
          inventory.add({
            id: 'kinh_can',
            name: 'Kính Cận',
            icon: '👓',
            desc: 'Kính cận thị giúp nhìn gần nét căng'
          });
          teo.say('Lục thùng rác Cổng Trước ra Kính Cận Thị 👓');
        },
        { allowWithItem: true }
      );

      // Bẫy: Chạm Cổng khi chưa che mắt Thầy
      ctx.scene.hotspot('#gate-doors').onClick(triggerFrontCaught, { allowWithItem: true });
    }

    function setupBackScene() {
      principal.setVisible(false);
      guard.setVisible(false);

      // Cổng sau khóa cứng có điện (chỉ sang đây lục đồ thôi!)
      const triggerBackGate = () => {
        if (ctx.isFinished() || currentScene !== 'back') return;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', 'Á á cổng sau khóa có điện 220V!! Chỉ qua đây lục đồ thôi mà!! ⚡');
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            '⚡ CỔNG SAU KHÓA RỒI!',
            'Cổng Sau khóa cứng có điện 220V, chỉ sang lục kính rồi quay về Cổng Trước thôi em 🤡'
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerBackGate, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerBackGate, { allowWithItem: true });

      // Bụi cây Cổng Sau -> Kính Lúp
      const bushesSpot = ctx.scene.hotspot('#foreground-bushes');
      bushesSpot.onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'back' || found.kinh_lup) return;
          found.kinh_lup = true;
          bushesSpot.el?.classList.add('bush-rustle');
          ctx.run(async () => {
            await ctx.wait(420);
            bushesSpot.el?.classList.remove('bush-rustle');
            inventory.add({
              id: 'kinh_lup',
              name: 'Kính Lúp',
              icon: '🔍',
              desc: 'Kính lúp phóng đại x10'
            });
            teo.say('Lục bụi cây Cổng Sau ra cái Kính Lúp 🔍');
          });
        },
        { allowWithItem: true }
      );

      // Bãi thùng rác Cổng Sau -> Kính Viễn Thị (giữ thoại bình thường, không spoil!)
      ctx.scene.hotspot('#back-trash-area').onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'back' || found.kinh_vien) return;
          found.kinh_vien = true;
          inventory.add({
            id: 'kinh_vien',
            name: 'Kính Viễn Thị',
            icon: '🤓',
            desc: 'Cặp kính viễn thị (+2.0 độ)'
          });
          teo.say('Nhặt được cặp Kính Viễn Thị trong bãi rác 🤓');
        },
        { allowWithItem: true }
      );

      // Nắp cống Cổng Sau -> Kính Lọc Màu (mồi nhử vô tri tập N!)
      ctx.scene.hotspot('#back-manhole').onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'back' || found.kinh_loc_mau) return;
          found.kinh_loc_mau = true;
          inventory.add({
            id: 'kinh_loc_mau',
            name: 'Kính Lọc Màu',
            icon: '🌈',
            desc: 'Kính lọc màu RGB vô tri'
          });
          teo.say('Dưới nắp cống cũng có cặp Kính Lọc Màu luôn hả trời 🌈');
        },
        { allowWithItem: true }
      );
    }

    // Chuyển qua lại Cổng Trước <-> Cổng Sau
    ctx.on(switchBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      currentScene = currentScene === 'front' ? 'back' : 'front';
      ctx.setScene(currentScene === 'front' ? 'school_front' : 'school_back');
      ctx.scene.setState('gateOpen', currentScene === 'front');
      switchBtn.textContent = currentScene === 'front' ? '➡️ Sang Cổng Sau' : '⬅️ Về Cổng Trước';
      switchBtn.classList.toggle('is-left', currentScene === 'back');

      if (currentScene === 'front') {
        setupFrontScene();
        teo.say('Về Cổng Trước rồi! Thử kính lên Thầy xem sao!');
      } else {
        setupBackScene();
        teo.say('Sang Cổng Sau lục thùng rác với bụi cây kiếm kính thử coi! 🔍');
      }
    });

    setupFrontScene();
  }
};
