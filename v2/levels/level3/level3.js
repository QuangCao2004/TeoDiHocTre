export const level3 = {
  id: 'level_3',
  styles: [new URL('./level3.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 3: Cổng Mở Nhưng...',
    en: 'Level 3: Gate Open, But...'
  },
  hint: {
    vi: 'Cổng mở toang rồi nhưng Thầy canh trước mặt. Tìm cách đi vòng?',
    en: 'The gate is wide open, yet The Principal is blocking the front. Find a way around?'
  },
  hints: [
    {
      vi: 'Đi thẳng vào cổng sẽ bị Thầy tóm ngay! Thử bấm lục lọi bụi cây xanh ở phía dưới xem có giấu gì không.',
      en: "Walking straight in will get you busted! Try rummaging through the green bushes at the bottom to see what's hidden."
    },
    {
      vi: 'Bụi cây có "Donut Vòng Xuyến" 🍩! Đừng đưa cho Thầy hay Bác Bảo Vệ — hãy trang bị nó cho chính Tèo!',
      en: 'The bushes hold a "Roundabout Donut" 🍩! Don’t give it to The Principal or the Guard — equip it on Tèo himself!'
    },
    {
      text: {
        vi: '1) Bấm bụi cây dưới đất để nhặt Donut Vòng Xuyến.\n2) Chọn Donut trong túi rồi bấm vào Tèo.\n3) Bấm vào mép trái màn hình để đi vòng xuyên sang mép phải!',
        en: '1) Click the bushes on the ground to pick up the Roundabout Donut.\n2) Select the Donut in your inventory and click Tèo.\n3) Click the left edge of the screen to wrap around to the right!'
      },
      getTargets: ctx => {
        if (!ctx.state.searchedBush) {
          return [{ el: '#foreground-bushes', label: ctx.L('1️⃣ Bấm lục bụi cây', '1️⃣ Search the bushes') }];
        }
        if (!ctx.state.teoEquipped) {
          if (ctx.inventory.getSelected()?.id === 'vong_xuyen') {
            return [{ el: ctx.actor('teo')?.el, label: ctx.L('2️⃣ Bấm vào Tèo!', '2️⃣ Use on Tèo!') }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="vong_xuyen"]', label: ctx.L('2️⃣ Chọn Donut', '2️⃣ Select Donut') }];
        }
        return [{ el: '#left-exit-zone', label: ctx.L('3️⃣ Bấm mép trái!', '3️⃣ Click left edge!') }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: { mood: 'blank' },
    teo: {
      left: '24%',
      bottom: '13%',
      mood: 'confused',
      speech: {
        vi: 'Cổng mở sẵn kìa! Nhưng thầy đứng ngay đó...',
        en: "The gate's wide open! Too bad he's standing right there..."
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: {
        vi: 'Đứng đó nhìn gì? Thử bước qua đây coi!',
        en: 'What are you staring at? Take one step this way, I dare you!'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), { variant: 'danger', date: L('Thứ 4, 07/09/20XX', 'Wed, 07/09/20XX') });

    ctx.state.searchedBush = false;
    ctx.state.hasRoundabout = false;
    ctx.state.teoEquipped = false;

    const bushesHotspot = scene.hotspot('#foreground-bushes');
    const bushesEl = bushesHotspot.el;

    // 1. Bẫy Troll: Đi thẳng vào cổng hoặc chạm Thầy Hiệu Trưởng -> Thua!
    const triggerCaught = () => {
      ctx.finish();
      teo.setMood('panic', L('Á thầy ơi em lỡ chân!!', 'Ack, Principal, my foot slipped!!'));
      principal.setMood('rage', L('Cổng mở chứ thầy không mù nha em!!', 'The gate is open, not my eyes, kid!!'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('🤬 BỊ TÓM TẠI TRẬN!', '🤬 CAUGHT RED-HANDED!'),
          L(
            'Thầy đứng sờ sờ trước cổng mà dám đi thẳng vô luôn 🤡',
            'The Principal is standing right in front of the gate and you still walked straight in 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);

    // 2. Bác Bảo Vệ: Vẫn vô tri (nhưng nếu đưa Donut Vòng Xuyến cho bác -> Mất luôn, thua!)
    guard.onClick(() => {
      guard.say(L('... (Vô tri)', '... (Deadpan)'));
    });

    guard.onUse('vong_xuyen', () => {
      ctx.finish();
      guard.say(L('Ơ donut hả... tui cất luôn nha. (Vô tri)', "Oh, a donut... I'll just keep this. (Deadpan)"));
      teo.setMood('cry', L('Bác ơi!! Món đó quan trọng mà sao bác lấy mất tiêu rồi 😭', 'Sir!! That was a key item, why did you pocket it 😭'));
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('🍩 MẤT ĐỒ QUAN TRỌNG RỒI!', '🍩 KEY ITEM LOST!'),
          L(
            'Đưa Vòng Xuyến donut cho Bác Bảo Vệ vô tri là mất luôn — hết đồ làm sao vào trường được nữa 🤡',
            'Handing the Roundabout Donut to the deadpan Guard means it’s gone forever — no getting in now 🤡'
          )
        );
      });
    });

    // 3. Vùng bấm bên mép trái màn hình (chỉ kích hoạt sau khi trang bị Vòng Xuyến cho Tèo)
    const leftZoneEl = document.createElement('div');
    leftZoneEl.id = 'left-exit-zone';
    leftZoneEl.setAttribute('role', 'button');
    leftZoneEl.setAttribute('aria-label', L('Đi vòng ra mép trái', 'Loop around the left edge'));
    leftZoneEl.innerHTML = `<span>⬅️ ${L('Đi vòng ra mép trái!', 'Loop around left edge!')}</span>`;
    ctx.overlay(leftZoneEl);

    // 4. Bấm vào bụi cây -> Tèo lại lục bụi cây -> Nhặt thẳng Donut Vòng Xuyến vào Túi đồ!
    bushesHotspot.onClick(
      () => {
        if (ctx.state.searchedBush) return;
        ctx.state.searchedBush = true;

        teo.say(L('Khoan, trong bụi cây có gì cộm cộm...', "Wait, something's poking out of the bushes..."));
        ctx.run(async () => {
          await teo.moveTo({ left: '34%', duration: 750 });
          bushesEl?.classList.add('bush-rustle');
          await ctx.wait(450);
          bushesEl?.classList.remove('bush-rustle');

          ctx.state.hasRoundabout = true;
          inventory.add({
            id: 'vong_xuyen',
            name: L('Donut Vòng Xuyến', 'Roundabout Donut'),
            icon: '🍩',
            desc: L('Vòng xuyến hình bánh donut rỗng ruột', 'A hollow donut-shaped roundabout sign')
          });
          teo.say(
            L(
              'Lục bụi cây ra cái Donut Vòng Xuyến nè 🍩 Dùng cho ai mới đi vòng được ta? 🤔',
              'Found a Roundabout Donut in the bushes 🍩 Who should use it to loop around? 🤔'
            )
          );
        });
      },
      { allowWithItem: true }
    );

    // 5a. Đáp án ĐÚNG: Dùng Donut Vòng Xuyến lên Tèo -> Tèo hóa Trollface & mở lối đi vòng!
    teo.onUse('vong_xuyen', () => {
      if (ctx.state.teoEquipped) return false;
      ctx.state.teoEquipped = true;
      sfx.combine();

      leftZoneEl.classList.add('active');
      teo.setMood(
        'troll',
        L('Trang bị Vòng Xuyến rồi! Bấm mép trái để đi vòng 🤡', 'Roundabout equipped! Click the left edge to wrap around 🤡')
      );
    });

    // 5b. Bẫy Troll: Dùng Donut Vòng Xuyến lên Thầy -> Thầy Trollface đi vòng mép phải bắt Tèo ở mép trái!
    principal.onUse('vong_xuyen', () => {
      ctx.finish();
      leftZoneEl.classList.remove('active');

      principal.setMood(
        'troll',
        L('Cảm ơn nha! Để thầy đi vòng ngược lại bắt em 🤡', "Thanks! I'll just wrap around the other side and catch you 🤡")
      );
      teo.setMood('panic', L('Khoan... ủa thầy cầm Vòng Xuyến đi đâu vậy?!', 'Wait... where is he going with the Roundabout?!'));

      ctx.run(async () => {
        await ctx.wait(500);
        // Bước 1: Thầy đi ra mép phải màn hình
        await principal.moveTo({ left: '106%', duration: 1200 });

        // Bước 2: Thầy xuất hiện từ mép trái, áp sát bắt Tèo
        principal.el.style.transition = 'none';
        principal.setPos({ left: '-18%' });
        void principal.el.offsetWidth;

        principal.say(L('Hú òa! Bắt tại trận bên trái nè 🤡', 'Peek-a-boo! Caught you from the left side 🤡'));
        teo.setMood('cry', L('Á thầy ơi sao thầy cũng đi xuyên mép được!! 😭', 'Aaaah how can The Principal screen-wrap too!! 😭'));
        await principal.moveTo({ left: '2%', duration: 1100 });

        await ctx.wait(300);
        ctx.lose(
          L('🤡 THẦY TROLL NGƯỢC!', '🤡 UNO REVERSE TROLLED!'),
          L(
            'Đưa Vòng Xuyến donut cho Thầy là Thầy đi vòng ra mép phải rồi tóm cổ Tèo từ mép trái luôn 🤡',
            'Giving the Roundabout Donut to The Principal lets him wrap off the right edge and nab Tèo from the left 🤡'
          )
        );
      });
    });

    // 6. Đi ra khỏi mép trái -> Xuất hiện ở mép phải -> Lẻn vào cổng!
    ctx.on(leftZoneEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || !ctx.state.teoEquipped) return;
      ctx.finish();

      leftZoneEl.classList.remove('active');
      teo.say(L('Tạm biệt nha thầy, em đi vòng Trái Đất đây 🤡', "Bye Principal, I'm taking a trip around the globe 🤡"));

      ctx.run(async () => {
        // Bước 1: Tèo đi ra khỏi mép trái màn hình
        await teo.moveTo({ left: '-16%', duration: 1200 });

        // Bước 2: Tức thì dịch chuyển Tèo sang ngoài mép phải
        teo.el.style.transition = 'none';
        teo.setPos({ left: '106%' });
        void teo.el.offsetWidth;

        teo.say(L('Hú òa! Xuất hiện bên phải nè 🤡', 'Peek-a-boo! Spawning on the right 🤡'));
        await teo.moveTo({ left: '76%', duration: 1350 });

        // Bước 3: Thầy Hiệu Trưởng quay lại lú nặng, Tèo tọt vào cổng trường
        principal.setMood('dizzy', L('Ủa... sao nó vòng từ bên kia vào được vậy?!', 'Huh... how did he loop in from the other side?!'));
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(650);

        ctx.win(
          L('🎉 QUA MÀN 3!', '🎉 LEVEL 3 CLEARED!'),
          L(
            'Lục bụi cây tìm Vòng Xuyến donut rồi đi xuyên mép màn hình — quá đỉnh 🤡',
            'Found the Roundabout Donut in the bushes and Pac-Man wrapped across the screen — pure genius 🤡'
          )
        );
      });
    });
  }
};
