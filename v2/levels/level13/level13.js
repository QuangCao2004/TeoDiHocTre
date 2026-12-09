export const level13 = {
  id: 'level_13',
  styles: [new URL('./level13.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 13: Thứ 6 Ngày 13',
    en: 'Level 13: Friday the 13th'
  },
  hint: {
    vi: 'Trời âm u quá... Thứ 6 ngày 13 có thứ gì mang lại "vận xui" cho Thầy không ta?',
    en: 'Such gloomy weather... On Friday the 13th, is there anything that brings "bad luck" to The Principal?'
  },
  hints: [
    {
      vi: 'Gương Vỡ trong thùng rác là bẫy xui 7 năm đó! Hãy tìm sinh vật gắn liền với Thứ 6 ngày 13 đang trốn trong bụi cây.',
      en: 'The Broken Mirror in the trash is a 7-year bad-luck trap! Look in the bushes for the classic Friday the 13th creature.'
    },
    {
      vi: 'Bác Bảo Vệ gợi ý trong bụi cây có Mèo Đen 🐈‍⬛! Hãy bắt nó rồi thả chạy ngang mặt Thầy Hiệu Trưởng (đừng thả cho Tèo hay Bác Bảo Vệ).',
      en: 'The Security Guard hints there\'s a Black Cat 🐈‍⬛ in the bushes! Catch it and let it cross The Principal\'s path (not Tèo\'s or the Guard\'s).'
    },
    {
      text: {
        vi: '1) Bấm vào bụi cây dưới đất để bắt Mèo Đen 🐈‍⬛.\n2) Chọn Mèo Đen trong túi rồi bấm vào Thầy Hiệu Trưởng để gọi sét đánh bay ổ khóa!',
        en: '1) Click the bushes on the ground to catch the Black Cat 🐈‍⬛.\n2) Select the Black Cat in your bag and click The Principal to summon lightning onto the lock!'
      },
      getTargets: ctx => {
        if (!ctx.state.searchedBush) {
          return [{ el: '#foreground-bushes', label: ctx.L('1️⃣ Bắt Mèo Đen trong bụi', '1️⃣ Catch Black Cat in bushes') }];
        }
        if (ctx.inventory.getSelected()?.id === 'meo_den') {
          return [{ el: ctx.actor('principal')?.el, label: ctx.L('2️⃣ Thả qua mặt Thầy!', '2️⃣ Cross Principal\'s path!') }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="meo_den"]', label: ctx.L('2️⃣ Chọn Mèo Đen', '2️⃣ Select Black Cat') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Thứ 6 ngày 13... trời âm u ớn lạnh quá...',
        en: 'Friday the 13th... this gloomy weather gives me the chills...'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Trời âm u ghê quá... Thứ 6 ngày 13 mà cổng lại khóa nữa! 🕯️',
        en: 'Spooky skies... Friday the 13th and the gate is locked too! 🕯️'
      }
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: {
        vi: 'Thứ 6 ngày 13 thì càng không cho trễ học nha em!',
        en: 'Especially on Friday the 13th, no late students allowed!'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    ctx.stageEl.classList.add('gloomy-mode');
    ctx.onCleanup(() => ctx.stageEl.classList.remove('gloomy-mode'));

    scene.setState('gloomyMode', true);
    scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:13 (TRỄ!)', '⏰ 07:13 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 13/06/20XX', 'Fri, 13/06/20XX')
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
            name: L('Mèo Đen', 'Black Cat'),
            icon: '🐈‍⬛',
            desc: L(
              'Chú mèo đen Thứ 6 ngày 13 — chạy ngang mặt ai là người đó xui!',
              'Friday the 13th black cat — whoever\'s path it crosses gets cursed with bad luck!'
            )
          });
          teo.say(
            L(
              'Ối! Mèo Đen trong bụi cây nè 🐈‍⬛ Nghe bảo mang lại vận xui...',
              'Ooh! A Black Cat in the bushes 🐈‍⬛ Legend says it brings bad luck...'
            )
          );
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
          name: L('Gương Vỡ', 'Broken Mirror'),
          icon: '🪞',
          desc: L('Mảnh gương vỡ — xui xẻo 7 năm!', 'A broken mirror shard — 7 years of bad luck!')
        });
        teo.say(
          L('Nhặt được mảnh Gương Vỡ trong thùng rác nè 🪞', 'Found a Broken Mirror shard in the trash can 🪞')
        );
      },
      { allowWithItem: true }
    );

    // 3. Bẫy Troll với Gương Vỡ
    teo.onUse('guong_vo', () => {
      ctx.finish();
      teo.setMood(
        'cry',
        L('Á tự soi gương vỡ rồi! Xui 7 năm luôn huhu!! 😭🪞', 'Aaaah I looked in a broken mirror! 7 years of bad luck!! 😭🪞')
      );
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          L('🪞 XUI 7 NĂM LIỀN!', '🪞 7 YEARS OF BAD LUCK!'),
          L(
            'Soi gương vỡ ngay Thứ 6 ngày 13 — vận xui gõ cửa Tèo luôn 🤡',
            'Looking into a broken mirror on Friday the 13th — instant bad luck straight to Tèo 🤡'
          )
        );
      });
    });

    principal.onUse('guong_vo', () => {
      ctx.finish();
      principal.setMood(
        'rage',
        L(
          'Đưa gương vỡ cho thầy hả?! Muốn thầy xui lây à?! Lên phòng hội đồng!!',
          'Giving me a broken mirror?! Trying to jinx me?! Straight to detention!!'
        )
      );
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          L('🤬 THẦY KHÔNG NHẬN ĐỒ XUI!', '🤬 NO CURSED GIFTS ALLOWED!'),
          L(
            'Tặng gương vỡ cho Thầy Hiệu Trưởng là ăn ngay cái biên bản 🤡',
            'Gifting a broken mirror to The Principal earns an instant write-up 🤡'
          )
        );
      });
    });

    // 4. Bẫy Troll: Dùng Mèo Đen lên Tèo -> Tèo lãnh đủ vận xui!
    teo.onUse('meo_den', () => {
      ctx.finish();
      flashLightning();
      ctx.shakeStage();
      teo.setMood(
        'cry',
        L(
          'Á mèo đen chạy ngang mặt em rồi! Sét đánh xém trúng đầu!! ⚡😭',
          'Aaaah the black cat crossed MY path! Lightning nearly fried my head!! ⚡😭'
        )
      );
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('🐈‍⬛ VẬN XUI TỚI SỐ!', '🐈‍⬛ JINXED YOURSELF!'),
          L(
            'Thả Mèo Đen chạy ngang mặt mình chi cho sét đánh suýt cháy tóc vậy Tèo 🤡',
            'Why\'d you let the Black Cat cross your own path and call lightning on yourself, Tèo? 🤡'
          )
        );
      });
    });

    // 5. Bẫy Troll: Dùng Mèo Đen lên Bác Bảo Vệ -> Bác ôm mèo nuôi luôn, mất mèo!
    guard.onUse('meo_den', () => {
      ctx.finish();
      guard.say(
        L(
          'Meow dễ thương quá... tui giữ nuôi luôn nha. (Vô tri)',
          'Meow so cute... I\'m keeping it as my pet. (Clueless)'
        )
      );
      teo.setMood(
        'cry',
        L(
          'Bác ơi!! Con mèo đó để phá Thầy mà sao bác giữ luôn rồi 😭',
          'Guard!! That cat was for The Principal, why are you adopting it?! 😭'
        )
      );
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('🐈‍⬛ MẤT BÉ MÈO ĐEN!', '🐈‍⬛ LOST THE BLACK CAT!'),
          L(
            'Đưa Mèo Đen cho Bác Bảo Vệ vô tri là bác ôm nuôi luôn — hết đồ qua màn 🤡',
            'Handing the Black Cat to the clueless Security Guard means he adopts it — no way past now 🤡'
          )
        );
      });
    });

    // 6. ĐÁP ÁN QUA MÀN: Thả Mèo Đen chạy ngang mặt Thầy Hiệu Trưởng!
    principal.onUse('meo_den', () => {
      ctx.finish();
      teo.setMood(
        'troll',
        L(
          'Bé mèo đen ơi, chạy ngang mặt Thầy giùm em cái nha 🐈‍⬛🤡',
          'Go on, kitty, cross The Principal\'s path for me 🐈‍⬛🤡'
        )
      );

      ctx.run(async () => {
        await ctx.wait(900);
        // Sét Thứ 6 ngày 13 đánh trúng ổ khóa cổng, cổng bật mở toang!
        flashLightning();
        ctx.shakeStage();
        scene.setState('gateOpen', true);
        principal.setMood(
          'dizzy',
          L(
            'TRỜI ĐẤT ƠI!! Mèo đen chạy ngang xui tới mức sét đánh bay ổ khóa cổng luôn hả?! 🤯⚡',
            'GOOD HEAVENS!! That black cat jinxed me so badly that lightning blew the gate lock off?! 🤯⚡'
          )
        );

        await ctx.wait(1300);
        teo.say(
          L(
            'Xui thầy mà hên em! Chúc thầy Thứ 6 ngày 13 vui vẻ 🤡',
            'Bad luck for you, good luck for me! Happy Friday the 13th, Principal 🤡'
          )
        );
        await teo.moveTo({ left: '76%', duration: 1850 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          L('🎉 QUA MÀN 13!', '🎉 LEVEL 13 CLEARED!'),
          L(
            'Thả Mèo Đen chạy ngang mặt Thầy ngay Thứ 6 ngày 13 — sét đánh bay luôn ổ khóa cổng mở đường cho Tèo 🤡',
            'Let the Black Cat cross The Principal\'s path on Friday the 13th — lightning blasted the gate lock wide open for Tèo 🤡'
          )
        );
      });
    });

    // 7. Bẫy: Bấm Cổng hoặc Thầy khi không cầm đồ
    const triggerCaught = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood(
        'cry',
        L(
          'Á á cổng có điện + thầy đứng canh ngay đó!! ⚡',
          'Aaaah electrified gate + The Principal standing right there!! ⚡'
        )
      );
      principal.setMood('rage');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('⚡ XUI TẬN MẠNG!', '⚡ DOUBLE BAD LUCK!'),
          L(
            'Thứ 6 ngày 13 mà cứ đâm đầu vào cổng điện với Thầy là xui nhân đôi 🤡',
            'Charging straight into an electrified gate and The Principal on Friday the 13th is double trouble 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    scene.hotspot('#gate-lock').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);

    guard.onClick(
      () => {
        guard.say(
          L(
            'Thứ 6 ngày 13... nghe bảo trong bụi cây có mèo đen á.',
            'Friday the 13th... heard there\'s a black cat hiding in the bushes.'
          )
        );
      },
      { allowWithItem: true }
    );
  }
};
