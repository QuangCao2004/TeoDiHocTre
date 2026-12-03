export const level13 = {
  id: 'level_13',
  title: 'Màn 13: Thứ 6 Ngày 13',
  hint: 'Trời âm u quá... Thứ 6 ngày 13 có thứ gì mang lại "vận xui" cho Thầy không ta?',
  hints: [
    'Gương Vỡ trong thùng rác là bẫy xui 7 năm đó! Hãy tìm sinh vật gắn liền với Thứ 6 ngày 13 đang trốn trong bụi cây.',
    'Bác Bảo Vệ gợi ý trong bụi cây có Mèo Đen 🐈‍⬛! Hãy bắt nó rồi thả chạy ngang mặt Thầy Hiệu Trưởng (đừng thả cho Tèo hay Bác Bảo Vệ).',
    {
      text: '1) Bấm vào bụi cây dưới đất để bắt Mèo Đen 🐈‍⬛.\n2) Chọn Mèo Đen trong túi rồi bấm vào Thầy Hiệu Trưởng để gọi sét đánh bay ổ khóa!',
      getTargets: ctx => {
        if (!ctx.state.searchedBush) {
          return [{ el: '#foreground-bushes', label: '1️⃣ Bắt Mèo Đen trong bụi' }];
        }
        if (ctx.inventory.getSelected()?.id === 'meo_den') {
          return [{ el: ctx.actor('principal')?.el, label: '2️⃣ Thả qua mặt Thầy!' }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="meo_den"]', label: '2️⃣ Chọn Mèo Đen' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Thứ 6 ngày 13... trời âm u ớn lạnh quá...'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Trời âm u ghê quá... Thứ 6 ngày 13 mà cổng lại khóa nữa! 🕯️'
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: 'Thứ 6 ngày 13 thì càng không cho trễ học nha em!'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    ctx.stageEl.classList.add('gloomy-mode');
    ctx.onCleanup(() => ctx.stageEl.classList.remove('gloomy-mode'));

    scene.setState('gloomyMode', true);
    scene.setState('gateOpen', false);
    hud.setBadge('⏰ 07:13 (TRỄ!)', {
      variant: 'danger',
      date: 'Thứ 6, 13/06/20XX'
    });

    const lightningEl = document.createElement('div');
    lightningEl.id = 'lightning-overlay';
    ctx.overlay(lightningEl);

    const flashLightning = () => {
      lightningEl.classList.remove('flash');
      void lightningEl.offsetWidth;
      lightningEl.classList.add('flash');
      sfx.zap();
    };

    // 1. Lục bụi cây -> Tìm thấy Mèo Đen!
    const bushesSpot = scene.hotspot('#foreground-bushes');
    bushesSpot.onClick(
      () => {
        if (ctx.state.searchedBush) return;
        ctx.state.searchedBush = true;
        bushesSpot.el?.classList.add('bush-rustle');

        ctx.run(async () => {
          await ctx.wait(480);
          bushesSpot.el?.classList.remove('bush-rustle');
          inventory.add({
            id: 'meo_den',
            name: 'Mèo Đen',
            icon: '🐈‍⬛',
            desc: 'Chú mèo đen Thứ 6 ngày 13 — chạy ngang mặt ai là người đó xui!'
          });
          teo.say('Ối! Mèo Đen trong bụi cây nè 🐈‍⬛ Nghe bảo mang lại vận xui...');
        });
      },
      { allowWithItem: true }
    );

    // 2. Lục thùng rác -> Tìm thấy Gương Vỡ (món bẫy troll!)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) return;
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'guong_vo',
          name: 'Gương Vỡ',
          icon: '🪞',
          desc: 'Mảnh gương vỡ — xui xẻo 7 năm!'
        });
        teo.say('Nhặt được mảnh Gương Vỡ trong thùng rác nè 🪞');
      },
      { allowWithItem: true }
    );

    // 3. Bẫy Troll với Gương Vỡ
    teo.onUse('guong_vo', () => {
      ctx.finish();
      teo.setMood('cry', 'Á tự soi gương vỡ rồi! Xui 7 năm luôn huhu!! 😭🪞');
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          '🪞 XUI 7 NĂM LIỀN!',
          'Soi gương vỡ ngay Thứ 6 ngày 13 — vận xui gõ cửa Tèo luôn 🤡'
        );
      });
    });

    principal.onUse('guong_vo', () => {
      ctx.finish();
      principal.setMood('rage', 'Đưa gương vỡ cho thầy hả?! Muốn thầy xui lây à?! Lên phòng hội đồng!!');
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          '🤬 THẦY KHÔNG NHẬN ĐỒ XUI!',
          'Tặng gương vỡ cho Thầy Hiệu Trưởng là ăn ngay cái biên bản 🤡'
        );
      });
    });

    // 4. Bẫy Troll: Dùng Mèo Đen lên Tèo -> Tèo lãnh đủ vận xui!
    teo.onUse('meo_den', () => {
      ctx.finish();
      flashLightning();
      ctx.shakeStage();
      teo.setMood('cry', 'Á mèo đen chạy ngang mặt em rồi! Sét đánh xém trúng đầu!! ⚡😭');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '🐈‍⬛ VẬN XUI TỚI SỐ!',
          'Thả Mèo Đen chạy ngang mặt mình chi cho sét đánh suýt cháy tóc vậy Tèo 🤡'
        );
      });
    });

    // 5. Bẫy Troll: Dùng Mèo Đen lên Bác Bảo Vệ -> Bác ôm mèo nuôi luôn, mất mèo!
    guard.onUse('meo_den', () => {
      ctx.finish();
      guard.say('Meow dễ thương quá... tui giữ nuôi luôn nha. (Vô tri)');
      teo.setMood('cry', 'Bác ơi!! Con mèo đó để phá Thầy mà sao bác giữ luôn rồi 😭');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '🐈‍⬛ MẤT BÉ MÈO ĐEN!',
          'Đưa Mèo Đen cho Bác Bảo Vệ vô tri là bác ôm nuôi luôn — hết đồ qua màn 🤡'
        );
      });
    });

    // 6. ĐÁP ÁN QUA MÀN: Thả Mèo Đen chạy ngang mặt Thầy Hiệu Trưởng!
    principal.onUse('meo_den', () => {
      ctx.finish();
      teo.setMood('troll', 'Bé mèo đen ơi, chạy ngang mặt Thầy giùm em cái nha 🐈‍⬛🤡');

      ctx.run(async () => {
        await ctx.wait(900);
        // Sét Thứ 6 ngày 13 đánh trúng ổ khóa cổng, cổng bật mở toang!
        flashLightning();
        ctx.shakeStage();
        scene.setState('gateOpen', true);
        principal.setMood(
          'dizzy',
          'Á ĐÙ!! Mèo đen chạy ngang xui tới mức sét đánh bay ổ khóa cổng luôn hả?! 🤯⚡'
        );

        await ctx.wait(1300);
        teo.say('Xui thầy mà hên em! Chúc thầy Thứ 6 ngày 13 vui vẻ 🤡');
        await teo.moveTo({ left: '76%', duration: 1850 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          '🎉 QUA MÀN 13!',
          'Thả Mèo Đen chạy ngang mặt Thầy ngay Thứ 6 ngày 13 — sét đánh bay luôn ổ khóa cổng mở đường cho Tèo 🤡'
        );
      });
    });

    // 7. Bẫy: Bấm Cổng hoặc Thầy khi không cầm đồ
    const triggerCaught = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á cổng có điện + thầy đứng canh ngay đó!! ⚡');
      principal.setMood('rage');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '⚡ XUI TẬN MẠNG!',
          'Thứ 6 ngày 13 mà cứ đâm đầu vào cổng điện với Thầy là xui nhân đôi 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    scene.hotspot('#gate-lock').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);

    guard.onClick(
      () => {
        guard.say('Thứ 6 ngày 13... nghe bảo trong bụi cây có mèo đen á.');
      },
      { allowWithItem: true }
    );
  }
};
