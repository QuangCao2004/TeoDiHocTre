export const level5 = {
  id: 'level_5',
  title: 'Màn 5: Chói Chang Quá Thầy Ơi!',
  hint: 'Cổng mở nhưng Thầy mắt 10/10 canh trước mặt. Làm sao cho Thầy hết thấy đường?',
  hints: [
    'Mắt Thầy sáng quá nên cứ đi thẳng là bị bắt. Cần thứ gì đó cực chói để làm Thầy lóa mắt!',
    'Dấu "!" trên biển báo là bẫy hù Thầy đó! Thử nhìn lên bầu trời góc trái xem có thứ gì bóc xuống được.',
    {
      text: '1) Bấm vào Mặt Trời trên bầu trời để nhặt vào túi.\n2) Chọn Mặt Trời trong túi rồi bấm chiếu thẳng vào Thầy Hiệu Trưởng!',
      getTargets: ctx => {
        if (!ctx.state.sunPickedUp) {
          return [{ el: '#sky-sun', label: '1️⃣ Bấm nhặt Mặt Trời' }];
        }
        if (ctx.inventory.getSelected()?.id === 'mat_troi') {
          return [{ el: ctx.actor('principal')?.el, label: '2️⃣ Chiếu vào Thầy!' }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="mat_troi"]', label: '2️⃣ Chọn Mặt Trời' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Nắng quá... chói hết cả mắt...'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      mood: 'confused',
      speech: 'Cổng mở rồi mà mắt Thầy sáng như đèn pha... sao qua đây?!'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: 'Mắt thầy tinh lắm! Đừng hòng lẻn qua!'
    }
  },

  setup(ctx) {
    const { scene, hud, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    scene.setState('nightMode', false);
    hud.setBadge('⏰ 07:25 (TRỄ!)', { variant: 'danger', date: 'Thứ 6, 09/09/20XX' });

    ctx.state.sunPickedUp = false;

    const warningBangEl = scene.hotspot('#warning-bang').el;

    // 1. Cơ chế bất ngờ: Nhặt hẳn Mặt Trời trên bầu trời!
    scene.hotspot('#sky-sun').makeCollectible(
      {
        id: 'mat_troi',
        name: 'Mặt Trời',
        icon: '☀️',
        desc: 'Cục năng lượng hạt nhân nóng 5.500°C bỏ túi'
      },
      {
        onPickup: () => {
          ctx.state.sunPickedUp = true;
          scene.setState('nightMode', true);
          guard.setMood('sleep', 'Tắt nắng rồi, tranh thủ ngủ thôi... Zzz... 😴');
          teo.setMood('troll', 'Ủa... bóc được cả Mặt Trời luôn hả?! Tối thui rồi 🤡');
          principal.say('Ủa sao tự dưng tối hù vậy?! Nhưng thầy vẫn thấy em nha Tèo!');
        }
      }
    );

    // 2. Món bẫy troll phụ: Nhặt dấu chấm than "!" từ biển báo giao thông
    scene.hotspot('#warning-sign').onClick(
      () => {
        if (inventory.has('cham_than')) return;
        inventory.add({
          id: 'cham_than',
          name: 'Dấu Chấm Than',
          icon: '❗',
          desc: 'Dấu ! nhặt từ biển báo đi chậm'
        });
        if (warningBangEl) warningBangEl.style.opacity = '0';
        teo.say('Gỡ được dấu chấm than trên biển báo nè ❗');
      },
      { allowWithItem: true }
    );

    // 3. Dùng Dấu Chấm Than lên Thầy -> Hù thầy nổi điên (Thua troll!)
    principal.onUse('cham_than', () => {
      ctx.finish();
      principal.setMood('rage', 'HÙ THẦY HẢ?! ĐỨNG YÊN ĐÓ GHI SỔ ĐẦU BÀI!!');
      teo.setMood('panic', 'Á em chỉ muốn nhắc thầy đi chậm thôi mà!!');
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.lose(
          '❗ HÙ NHẦM NGƯỜI RỒI!',
          'Dùng dấu chấm than hù Hiệu Trưởng — thầy hết hồn cho ăn biên bản luôn 🤡'
        );
      });
    });

    // 4. Dùng Mặt Trời lên Tèo -> Tự thiêu thành than (Thua troll!)
    teo.onUse('mat_troi', () => {
      ctx.finish();
      teo.setMood('cry', 'Á Á NÓNG QUÁ CHÁY TÓC EM RỒI!! 🔥😭');
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(
          '☀️ TỰ THIÊU BẰNG MẶT TRỜI!',
          'Cầm cục lửa 5.500°C tự chiếu vô mặt mình chi cho thành than vậy em 🤡'
        );
      });
    });

    // 5. Dùng Mặt Trời lên Bác Bảo Vệ -> Bác giật mình thức dậy, mất Mặt Trời (Thua troll!)
    guard.onUse('mat_troi', () => {
      ctx.finish();
      guard.setMood('stare', 'Á! Mới chợp mắt mà ai bật nắng chói chang lại vậy?!');
      teo.setMood('cry', 'Ơ bác tỉnh rồi còn mặt trời đâu mà làm chói mắt Thầy?! 😭');
      ctx.run(async () => {
        await ctx.wait(1150);
        ctx.lose(
          '👀 MẤT MẶT TRỜI RỒI!',
          'Chiếu Mặt Trời đánh thức Bác Bảo Vệ dậy xong hết đồ đối phó Thầy Hiệu Trưởng luôn 🤡'
        );
      });
    });

    // 6. ĐÁP ÁN QUA MÀN: Dùng Mặt Trời chiếu thẳng vào mặt Thầy Hiệu Trưởng!
    principal.onUse('mat_troi', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', 'Nè thầy! Tặng thầy 1.000.000 lumen ánh sáng tự nhiên ☀️🤡');
        await ctx.wait(700);

        principal.setMood('dizzy', 'Á Á CHÓI MẮT QUÁ!! ĐỨA NÀO BẬT ĐÈN PHA VẬY?! 😎💥');
        await ctx.wait(1200);

        teo.say('Chúc thầy tắm nắng vui vẻ nha, em vào lớp đây 🤡');
        await teo.moveTo({ left: '76%', duration: 1850 });

        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          '🎉 QUA MÀN 5!',
          'Bóc luôn Mặt Trời trên trời xuống chiếu lóa mắt Thầy Hiệu Trưởng — đỉnh cao vật lý học 🤡'
        );
      });
    });

    // 7. Bẫy: Đi thẳng vào cổng hoặc chạm Thầy khi không cầm đúng đồ
    const triggerCaught = () => {
      ctx.finish();
      teo.setMood('panic', 'Á thầy nhìn thấy em rồi!!');
      principal.setMood('rage', 'Mắt thầy 10/10 nha em! Đứng lại!!');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '👀 BỊ SOI TẠI TRẬN!',
          'Mắt Thầy sáng như đèn pha, đi bộ thẳng vô là ăn đòn ngay 🤡'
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
            ? 'Zzz... Tối thui mát quá, ngủ ngon ghê... Khò...'
            : 'Trời nắng gắt ghê... ước gì ai đó tắt giùm cái Mặt Trời.'
        );
      },
      { allowWithItem: true }
    );
  }
};
