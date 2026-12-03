export const level5 = {
  id: 'level_5',
  category: 'meta',
  title: {
    vi: 'Màn 5: Chói Chang Quá Thầy Ơi!',
    en: 'Level 5: Too Bright, Principal!'
  },
  hint: {
    vi: 'Cổng mở nhưng Thầy mắt 10/10 canh trước mặt. Làm sao cho Thầy hết thấy đường?',
    en: 'The gate is open, but The Principal has 20/20 vision watching the front. How do you blind him?'
  },
  hints: [
    {
      vi: 'Mắt Thầy sáng quá nên cứ đi thẳng là bị bắt. Cần thứ gì đó cực chói để làm Thầy lóa mắt!',
      en: "His eyesight is too sharp to walk past. You need something blindingly bright to dazzle him!"
    },
    {
      vi: 'Dấu "!" trên biển báo là bẫy hù Thầy đó! Thử nhìn lên bầu trời góc trái xem có thứ gì bóc xuống được.',
      en: 'The "!" on the traffic sign is a prank trap! Look up at the top-left sky to see what you can pluck.'
    },
    {
      text: {
        vi: '1) Bấm vào Mặt Trời trên bầu trời để nhặt vào túi.\n2) Chọn Mặt Trời trong túi rồi bấm chiếu thẳng vào Thầy Hiệu Trưởng!',
        en: '1) Click the Sun in the sky to put it in your inventory.\n2) Select the Sun in your inventory and shine it straight at The Principal!'
      },
      getTargets: ctx => {
        if (!ctx.state.sunPickedUp) {
          return [{ el: '#sky-sun', label: ctx.L('1️⃣ Bấm nhặt Mặt Trời', '1️⃣ Grab the Sun') }];
        }
        if (ctx.inventory.getSelected()?.id === 'mat_troi') {
          return [{ el: ctx.actor('principal')?.el, label: ctx.L('2️⃣ Chiếu vào Thầy!', '2️⃣ Shine at Principal!') }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="mat_troi"]', label: ctx.L('2️⃣ Chọn Mặt Trời', '2️⃣ Select Sun') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Nắng quá... chói hết cả mắt...',
        en: 'So sunny... my eyes are burning...'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      mood: 'confused',
      speech: {
        vi: 'Cổng mở rồi mà mắt Thầy sáng như đèn pha... sao qua đây?!',
        en: "The gate's open, but The Principal's eyes are like high beams... how do I slip past?!"
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: {
        vi: 'Mắt thầy tinh lắm! Đừng hòng lẻn qua!',
        en: "My eyes miss nothing! Don't even think about sneaking by!"
      }
    }
  },

  setup(ctx) {
    const { scene, hud, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    scene.setState('nightMode', false);
    hud.setBadge(L('⏰ 07:25 (TRỄ!)', '⏰ 07:25 (LATE!)'), { variant: 'danger', date: L('Thứ 6, 09/09/20XX', 'Fri, 09/09/20XX') });

    ctx.state.sunPickedUp = false;

    const warningBangEl = scene.hotspot('#warning-bang').el;

    // 1. Cơ chế bất ngờ: Nhặt hẳn Mặt Trời trên bầu trời!
    scene.hotspot('#sky-sun').makeCollectible(
      {
        id: 'mat_troi',
        name: L('Mặt Trời', 'The Sun'),
        icon: '☀️',
        desc: L(
          'Cục năng lượng hạt nhân nóng 5.500°C bỏ túi',
          'A pocket-sized 5,500°C ball of nuclear plasma'
        )
      },
      {
        onPickup: () => {
          ctx.state.sunPickedUp = true;
          scene.setState('nightMode', true);
          guard.setMood('sleep', L('Tắt nắng rồi, tranh thủ ngủ thôi... Zzz... 😴', 'Sun turned off, nap time... Zzz... 😴'));
          teo.setMood('troll', L('Ủa... bóc được cả Mặt Trời luôn hả?! Tối thui rồi 🤡', 'Wait... I can just pocket the actual Sun?! Pitch black now 🤡'));
          principal.say(L('Ủa sao tự dưng tối hù vậy?! Nhưng thầy vẫn thấy em nha Tèo!', 'Why did it suddenly go pitch dark?! I can still see you though, Tèo!'));
        }
      }
    );

    // 2. Món bẫy troll phụ: Nhặt dấu chấm than "!" từ biển báo giao thông
    scene.hotspot('#warning-sign').onClick(
      () => {
        if (inventory.has('cham_than')) return;
        inventory.add({
          id: 'cham_than',
          name: L('Dấu Chấm Than', 'Exclamation Mark'),
          icon: '❗',
          desc: L('Dấu ! nhặt từ biển báo đi chậm', 'An ! grabbed off the slow-down sign')
        });
        if (warningBangEl) warningBangEl.style.opacity = '0';
        teo.say(L('Gỡ được dấu chấm than trên biển báo nè ❗', 'Pried the exclamation mark off the road sign ❗'));
      },
      { allowWithItem: true }
    );

    // 3. Dùng Dấu Chấm Than lên Thầy -> Hù thầy nổi điên (Thua troll!)
    principal.onUse('cham_than', () => {
      ctx.finish();
      principal.setMood('rage', L('HÙ THẦY HẢ?! ĐỨNG YÊN ĐÓ GHI SỔ ĐẦU BÀI!!', 'TRYING TO STARTLE ME?! FREEZE RIGHT THERE FOR DETENTION!!'));
      teo.setMood('panic', L('Á em chỉ muốn nhắc thầy đi chậm thôi mà!!', 'I just wanted to warn you to slow down!!'));
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          L('❗ HÙ NHẦM NGƯỜI RỒI!', '❗ WRONG TARGET TO SPOOK!'),
          L(
            'Dùng dấu chấm than hù Hiệu Trưởng — thầy hết hồn cho ăn biên bản luôn 🤡',
            'Startled The Principal with an exclamation mark — earned an instant write-up 🤡'
          )
        );
      });
    });

    // 4. Dùng Mặt Trời lên Tèo -> Tự thiêu thành than (Thua troll!)
    teo.onUse('mat_troi', () => {
      ctx.finish();
      teo.setMood('cry', L('Á Á NÓNG QUÁ CHÁY TÓC EM RỒI!! 🔥😭', 'AAAH TOO HOT MY HAIR IS ON FIRE!! 🔥😭'));
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(
          L('☀️ TỰ THIÊU BẰNG MẶT TRỜI!', '☀️ SOLAR SELF-ROAST!'),
          L(
            'Cầm cục lửa 5.500°C tự chiếu vô mặt mình chi cho thành than vậy em 🤡',
            'Why would you shine a 5,500°C star directly into your own face 🤡'
          )
        );
      });
    });

    // 5. Dùng Mặt Trời lên Bác Bảo Vệ -> Bác giật mình thức dậy, mất Mặt Trời (Thua troll!)
    guard.onUse('mat_troi', () => {
      ctx.finish();
      guard.setMood('stare', L('Á! Mới chợp mắt mà ai bật nắng chói chang lại vậy?!', 'Ack! Just closed my eyes and someone turned the sun back on?!'));
      teo.setMood('cry', L('Ơ bác tỉnh rồi còn mặt trời đâu mà làm chói mắt Thầy?! 😭', "Wait, you're awake and now my Sun is gone?! 😭"));
      ctx.run(async () => {
        await ctx.wait(1150);
        ctx.lose(
          L('👀 MẤT MẶT TRỜI RỒI!', '👀 LOST THE SUN!'),
          L(
            'Chiếu Mặt Trời đánh thức Bác Bảo Vệ dậy xong hết đồ đối phó Thầy Hiệu Trưởng luôn 🤡',
            'Woke up Security Guard with the Sun and wasted your only weapon against The Principal 🤡'
          )
        );
      });
    });

    // 6. ĐÁP ÁN QUA MÀN: Dùng Mặt Trời chiếu thẳng vào mặt Thầy Hiệu Trưởng!
    principal.onUse('mat_troi', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', L('Nè thầy! Tặng thầy 1.000.000 lumen ánh sáng tự nhiên ☀️🤡', 'Catch! 1,000,000 lumens of pure natural sunlight, Principal ☀️🤡'));
        await ctx.wait(700);

        principal.setMood('dizzy', L('Á Á CHÓI MẮT QUÁ!! ĐỨA NÀO BẬT ĐÈN PHA VẬY?! 😎💥', 'AAAH MY EYES!! WHO TURNED ON THE HIGH BEAMS?! 😎💥'));
        await ctx.wait(1200);

        teo.say(L('Chúc thầy tắm nắng vui vẻ nha, em vào lớp đây 🤡', "Enjoy your suntan, Principal—I'm heading to class 🤡"));
        await teo.moveTo({ left: '76%', duration: 1850 });

        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          L('🎉 QUA MÀN 5!', '🎉 LEVEL 5 CLEARED!'),
          L(
            'Bóc luôn Mặt Trời trên trời xuống chiếu lóa mắt Thầy Hiệu Trưởng — đỉnh cao vật lý học 🤡',
            'Plucked the actual Sun out of the sky to flashbang The Principal — peak astrophysics 🤡'
          )
        );
      });
    });

    // 7. Bẫy: Đi thẳng vào cổng hoặc chạm Thầy khi không cầm đúng đồ
    const triggerCaught = () => {
      ctx.finish();
      teo.setMood('panic', L('Á thầy nhìn thấy em rồi!!', 'Oh no, he spotted me!!'));
      principal.setMood('rage', L('Mắt thầy 10/10 nha em! Đứng lại!!', '20/20 vision, kiddo! Freeze!!'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('👀 BỊ SOI TẠI TRẬN!', '👀 SPOTTED ON SIGHT!'),
          L(
            'Mắt Thầy sáng như đèn pha, đi bộ thẳng vô là ăn đòn ngay 🤡',
            'The Principal’s eyes are like searchlights—walking straight in is instant detention 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);

    // 8. Bấm Bác Bảo Vệ khi không cầm Mặt Trời
    guard.onClick(
      () => {
        guard.say(
          ctx.state.sunPickedUp
            ? L('Zzz... Tối thui mát quá, ngủ ngon ghê... Khò...', 'Zzz... Nice and dark and cool, sleeping like a baby... Snore...')
            : L('Trời nắng gắt ghê... ước gì ai đó tắt giùm cái Mặt Trời.', 'Brutal glare out here... wish someone would turn off the Sun.')
        );
      },
      { allowWithItem: true }
    );
  }
};
