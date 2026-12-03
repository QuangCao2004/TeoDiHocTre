export const level15 = {
  id: 'level_15',
  category: 'craft',
  title: {
    vi: 'Màn 15: Đèn Pha Cổng Trường',
    en: 'Level 15: The Gate Headlights'
  },
  hint: {
    vi: 'Mắt Thầy sáng quá! Đi cả Cổng Trước và Cổng Sau lục đúng cặp kính cho Thầy đeo!',
    en: 'The Principal\'s eyesight is too sharp! Search both Front and Back Gates to find the right pair of glasses for him!'
  },
  hints: [
    {
      vi: 'Mắt Thầy sáng quá nên cần loại kính khiến Thầy nhìn GẦN bị mờ tịt (chỉ thấy rõ đằng xa)! Các loại kính ở Cổng Trước đều là bẫy.',
      en: 'His vision is too sharp, so you need glasses that make CLOSE-UP objects blurry (while seeing far away clearly)! All the glasses at the Front Gate are traps.'
    },
    {
      vi: 'Hãy bấm "➡️ Sang Cổng Sau" và lục bãi thùng rác để tìm đúng cặp Kính Viễn Thị 🤓.',
      en: 'Click "➡️ Go to Back Gate" and search the trash pile to find the Reading Glasses (Farsighted) 🤓.'
    },
    {
      text: {
        vi: '1) Bấm "➡️ Sang Cổng Sau".\n2) Bấm vào bãi thùng rác Cổng Sau để nhặt Kính Viễn Thị 🤓.\n3) Quay về Cổng Trước, chọn Kính Viễn Thị đưa cho Thầy!',
        en: '1) Click "➡️ Go to Back Gate".\n2) Click the Back Gate trash pile to pick up Farsighted Glasses 🤓.\n3) Return to the Front Gate, select Farsighted Glasses, and give them to The Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.foundKinhVien) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Cổng Sau', '1️⃣ Go to Back Gate') }];
          }
          return [{ el: '#back-trash-area', label: ctx.L('2️⃣ Lục bãi rác lấy Kính Viễn Thị', '2️⃣ Search trash for Farsighted Glasses') }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Về Cổng Trước', '3️⃣ Back to Front Gate') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'kinh_vien') {
          return [{ selector: '.tk-inv-slot[data-item-id="kinh_vien"]', label: ctx.L('3️⃣ Chọn Kính Viễn Thị', '3️⃣ Select Farsighted Glasses') }];
        }
        return [{ el: ctx.actor('principal')?.el, label: ctx.L('4️⃣ Đưa cho Thầy!', '4️⃣ Give to Principal!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Mắt tui bình thường, khỏi tìm kính cho tui)',
        en: '... (My eyes are fine, no glasses needed)'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Mắt Thầy lại sáng như đèn pha! Kiếm cặp kính nào tròng vào cho Thầy mới được 🤓',
        en: 'The Principal\'s eyes are beaming like headlights again! Gotta find the right glasses for him 🤓'
      }
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: {
        vi: 'Mắt thầy 10/10 sáng rực! Đừng hòng bước qua!',
        en: '20/20 eagle eyes! Don\'t even think about sneaking past!'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    ctx.scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 08:00 (TRỄ!)', '⏰ 08:00 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 3, 17/10/20XX', 'Tue, 17/10/20XX')
    });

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
    switchBtn.textContent = L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate');
    ctx.overlay(switchBtn);

    const triggerFrontCaught = () => {
      if (ctx.isFinished() || currentScene !== 'front') return;
      ctx.finish();
      principal.setMood(
        'rage',
        L(
          'Mắt thầy sáng quắc thế này mà dám đi thẳng vô à?!',
          'My eyes are sharp as lasers and you just walk right in?!'
        )
      );
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('👀 MẮT THẦY SÁNG QUÁ!', '👀 EAGLE-EYED PRINCIPAL!'),
          L(
            'Phải kiếm đúng loại kính làm Thầy không nhìn thấy Tèo đứng gần chứ 🤡',
            'You need to find the right glasses so The Principal can\'t see Tèo standing right in front of him 🤡'
          )
        );
      });
    };

    // Các phản ứng khi dùng từng loại kính lên Thầy Hiệu Trưởng
    principal.onUse('kinh_loc_mau', () => {
      ctx.finish();
      principal.setMood(
        'troll',
        L(
          'Đeo kính lọc màu thấy em đổi sang hệ RGB luôn nè Tèo! Vẫn bắt được nha 🌈🤡',
          'With color-filter glasses you look full RGB now, Tèo! Still caught though 🌈🤡'
        )
      );
      teo.setMood('cry');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('🌈 HỆ MÀU RGB VẪN BỊ BẮT!', '🌈 CAUGHT IN FULL RGB!'),
          L(
            'Kính lọc màu chỉ đổi tone màu cho vui mắt chứ Thầy vẫn nhìn rõ mồn một 🤡',
            'Color-filter glasses just add cool aesthetics — The Principal still sees you crystal clear 🤡'
          )
        );
      });
    });

    principal.onUse('kinh_ram', () => {
      ctx.finish();
      principal.setMood(
        'troll',
        L(
          'Đeo kính râm ngầu phết! Nhưng thầy vẫn thấy em sờ sờ trước mặt nha Tèo 🕶️🤡',
          'Looking cool in sunglasses! Still see you standing right there though, Tèo 🕶️🤡'
        )
      );
      teo.setMood('cry');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('🕶️ NGẦU NHƯNG VẪN THẤY!', '🕶️ TOO COOL, STILL CAUGHT!'),
          L(
            'Kính râm chỉ chống chói thôi chứ Thầy vẫn nhìn rõ Tèo trước cổng 🤡',
            'Sunglasses only block glare — The Principal can still see Tèo plain as day 🤡'
          )
        );
      });
    });

    principal.onUse('kinh_can', () => {
      ctx.finish();
      principal.setMood(
        'rage',
        L(
          'Kính cận giúp nhìn GẦN nét 4K luôn nè Tèo!! Đứng lại!! 👓',
          'Nearsighted glasses give me 4K CLOSE-UP vision!! Stop right there!! 👓'
        )
      );
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('👓 NHÌN GẦN NÉT 4K LUÔN!', '👓 4K CLOSE-UP VISION!'),
          L(
            'Đưa Kính Cận Thị cho Thầy là Thầy nhìn gần càng rõ nét hơn nữa 🤡',
            'Giving Nearsighted Glasses to The Principal just sharpened his close-up vision to 4K 🤡'
          )
        );
      });
    });

    principal.onUse('kinh_lup', () => {
      ctx.finish();
      principal.setMood(
        'rage',
        L(
          'Soi kính lúp thấy Tèo phóng đại x10 luôn!! Chạy đâu cho thoát!! 🔍',
          'Zooming in 10x on Tèo with this magnifying glass!! Nowhere to run!! 🔍'
        )
      );
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('🔍 PHÓNG ĐẠI X10!', '🔍 10X MAGNIFIED!'),
          L(
            'Đưa Kính Lúp cho Thầy soi thì Tèo to chà bá luôn rồi 🤡',
            'Handing The Principal a Magnifying Glass just made Tèo 10x easier to spot 🤡'
          )
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Kính Viễn Thị!
    principal.onUse('kinh_vien', () => {
      ctx.finish();
      teo.setMood(
        'troll',
        L('Tặng thầy cặp Kính Viễn Thị xịn xò nè 🤓🤡', 'Here\'s a fancy pair of Farsighted Glasses for you, Principal 🤓🤡')
      );

      ctx.run(async () => {
        await ctx.wait(950);
        principal.setMood(
          'dizzy',
          L(
            'Ủa... nhìn tuốt đằng xa rõ ghê, mà ngay trước cổng sao mờ tịt không thấy Tèo đâu hết vậy?! 🤓😵‍💫',
            'Huh... I can see miles away, so why is right in front of the gate a total blur?! Where\'d Tèo go?! 🤓😵‍💫'
          )
        );

        await ctx.wait(1250);
        teo.say(
          L(
            'Kính viễn thị chỉ thấy xa chứ không thấy gần đâu thầy ơi! Em vô lớp đây 🤡',
            'Farsighted glasses only focus far away, not up close! Off to class I go 🤡'
          )
        );
        await teo.moveTo({ left: '76%', duration: 1900 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          L('🎉 QUA MÀN 15!', '🎉 LEVEL 15 CLEARED!'),
          L(
            'Lục Cổng Sau kiếm Kính Viễn Thị cho Thầy đeo — nhìn xa rõ mồn một mà Tèo đứng ngay trước mặt lại mờ tịt 🤡',
            'Found Farsighted Glasses at the Back Gate for The Principal — he can see the horizon, yet Tèo right in front of him is a total blur 🤡'
          )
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
              name: L('Kính Râm', 'Sunglasses'),
              icon: '🕶️',
              desc: L('Kính râm cực ngầu nhặt trong bụi cây', 'Super cool sunglasses found in the bushes')
            });
            teo.say(L('Nhặt được Kính Râm trong bụi cây nè 🕶️', 'Found Sunglasses in the bushes 🕶️'));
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
            name: L('Kính Cận', 'Nearsighted Glasses'),
            icon: '👓',
            desc: L('Kính cận thị giúp nhìn gần nét căng', 'Nearsighted glasses for razor-sharp close-up vision')
          });
          teo.say(
            L(
              'Lục thùng rác Cổng Trước ra Kính Cận Thị 👓',
              'Dug Nearsighted Glasses out of the Front Gate trash can 👓'
            )
          );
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
        teo.setMood(
          'cry',
          L(
            'Á á cổng sau khóa có điện 220V!! Chỉ qua đây lục đồ thôi mà!! ⚡',
            'Aaaah the back gate is electrified with 220V!! I only came here to scavenge!! ⚡'
          )
        );
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            L('⚡ CỔNG SAU KHÓA RỒI!', '⚡ BACK GATE LOCKED!'),
            L(
              'Cổng Sau khóa cứng có điện 220V, chỉ sang lục kính rồi quay về Cổng Trước thôi em 🤡',
              'The Back Gate is locked and electrified — just grab the glasses and head back to the Front Gate 🤡'
            )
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
              name: L('Kính Lúp', 'Magnifying Glass'),
              icon: '🔍',
              desc: L('Kính lúp phóng đại x10', '10x magnifying glass')
            });
            teo.say(
              L(
                'Lục bụi cây Cổng Sau ra cái Kính Lúp 🔍',
                'Found a Magnifying Glass in the Back Gate bushes 🔍'
              )
            );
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
            name: L('Kính Viễn Thị', 'Farsighted Glasses'),
            icon: '🤓',
            desc: L('Cặp kính viễn thị (+2.0 độ)', 'A pair of farsighted reading glasses (+2.0D)')
          });
          teo.say(
            L(
              'Nhặt được cặp Kính Viễn Thị trong bãi rác 🤓',
              'Found a pair of Farsighted Glasses in the trash pile 🤓'
            )
          );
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
            name: L('Kính Lọc Màu', 'Color-Filter Glasses'),
            icon: '🌈',
            desc: L('Kính lọc màu RGB vô tri', 'Clueless RGB color-filter glasses')
          });
          teo.say(
            L(
              'Dưới nắp cống cũng có cặp Kính Lọc Màu luôn hả trời 🌈',
              'Seriously, Color-Filter Glasses under a manhole cover too? 🌈'
            )
          );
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
      switchBtn.textContent =
        currentScene === 'front'
          ? L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate')
          : L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate');
      switchBtn.classList.toggle('is-left', currentScene === 'back');

      if (currentScene === 'front') {
        setupFrontScene();
        teo.say(
          L(
            'Về Cổng Trước rồi! Thử kính lên Thầy xem sao!',
            'Back at the Front Gate! Let\'s try the glasses on The Principal!'
          )
        );
      } else {
        setupBackScene();
        teo.say(
          L(
            'Sang Cổng Sau lục thùng rác với bụi cây kiếm kính thử coi! 🔍',
            'Let\'s search the trash and bushes at the Back Gate for more glasses! 🔍'
          )
        );
      }
    });

    setupFrontScene();
  }
};
