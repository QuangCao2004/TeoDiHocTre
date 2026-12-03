export const level3 = {
  id: 'level_3',
  title: 'Màn 3: Cổng Mở Nhưng...',
  hint: 'Cổng mở toang rồi nhưng Thầy canh trước mặt. Tìm cách đi vòng?',
  hints: [
    'Đi thẳng vào cổng sẽ bị Thầy tóm ngay! Thử bấm lục lọi bụi cây xanh ở phía dưới xem có giấu gì không.',
    'Bụi cây có "Donut Vòng Xuyến" 🍩! Đừng đưa cho Thầy hay Bác Bảo Vệ — hãy trang bị nó cho chính Tèo!',
    {
      text: '1) Bấm bụi cây dưới đất để nhặt Donut Vòng Xuyến.\n2) Chọn Donut trong túi rồi bấm vào Tèo.\n3) Bấm vào mép trái màn hình để đi vòng xuyên sang mép phải!',
      getTargets: ctx => {
        if (!ctx.state.searchedBush) {
          return [{ el: '#foreground-bushes', label: '1️⃣ Bấm lục bụi cây' }];
        }
        if (!ctx.state.teoEquipped) {
          if (ctx.inventory.getSelected()?.id === 'vong_xuyen') {
            return [{ el: ctx.actor('teo')?.el, label: '2️⃣ Bấm vào Tèo!' }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="vong_xuyen"]', label: '2️⃣ Chọn Donut' }];
        }
        return [{ el: '#left-exit-zone', label: '3️⃣ Bấm mép trái!' }];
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
      speech: 'Cổng mở sẵn kìa! Nhưng thầy đứng ngay đó...'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: 'Đứng đó nhìn gì? Thử bước qua đây coi!'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    hud.setBadge('⏰ 07:15 (TRỄ!)', { variant: 'danger', date: 'Thứ 4, 07/09/20XX' });

    ctx.state.searchedBush = false;
    ctx.state.hasRoundabout = false;
    ctx.state.teoEquipped = false;

    const bushesHotspot = scene.hotspot('#foreground-bushes');
    const bushesEl = bushesHotspot.el;

    // 1. Bẫy Troll: Đi thẳng vào cổng hoặc chạm Thầy Hiệu Trưởng -> Thua!
    const triggerCaught = () => {
      ctx.finish();
      teo.setMood('panic', 'Á thầy ơi em lỡ chân!!');
      principal.setMood('rage', 'Cổng mở chứ thầy không mù nha em!!');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '🤬 BỊ TÓM TẠI TRẬN!',
          'Thầy đứng sờ sờ trước cổng mà dám đi thẳng vô luôn 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);

    // 2. Bác Bảo Vệ: Vẫn vô tri (nhưng nếu đưa Donut Vòng Xuyến cho bác -> Mất luôn, thua!)
    guard.onClick(() => {
      guard.say('... (Vô tri)');
    });

    guard.onUse('vong_xuyen', () => {
      ctx.finish();
      guard.say('Ơ donut hả... tui cất luôn nha. (Vô tri)');
      teo.setMood('cry', 'Bác ơi!! Món đó quan trọng mà sao bác lấy mất tiêu rồi 😭');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '🍩 MẤT ĐỒ QUAN TRỌNG RỒI!',
          'Đưa Vòng Xuyến donut cho Bác Bảo Vệ vô tri là mất luôn — hết đồ làm sao vào trường được nữa 🤡'
        );
      });
    });

    // 3. Vùng bấm bên mép trái màn hình (chỉ kích hoạt sau khi trang bị Vòng Xuyến cho Tèo)
    const leftZoneEl = document.createElement('div');
    leftZoneEl.id = 'left-exit-zone';
    leftZoneEl.setAttribute('role', 'button');
    leftZoneEl.setAttribute('aria-label', 'Đi vòng ra mép trái');
    leftZoneEl.innerHTML = '<span>⬅️ Đi vòng ra mép trái!</span>';
    ctx.overlay(leftZoneEl);

    // 4. Bấm vào bụi cây -> Tèo lại lục bụi cây -> Nhặt thẳng Donut Vòng Xuyến vào Túi đồ!
    bushesHotspot.onClick(
      () => {
        if (ctx.state.searchedBush) return;
        ctx.state.searchedBush = true;

        teo.say('Khoan, trong bụi cây có gì cộm cộm...');
        ctx.run(async () => {
          await teo.moveTo({ left: '34%', duration: 750 });
          bushesEl?.classList.add('bush-rustle');
          await ctx.wait(450);
          bushesEl?.classList.remove('bush-rustle');

          ctx.state.hasRoundabout = true;
          inventory.add({
            id: 'vong_xuyen',
            name: 'Donut Vòng Xuyến',
            icon: '🍩',
            desc: 'Vòng xuyến hình bánh donut rỗng ruột'
          });
          teo.say('Lục bụi cây ra cái Donut Vòng Xuyến nè 🍩 Dùng cho ai mới đi vòng được ta? 🤔');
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
      teo.setMood('troll', 'Trang bị Vòng Xuyến rồi! Bấm mép trái để đi vòng 🤡');
    });

    // 5b. Bẫy Troll: Dùng Donut Vòng Xuyến lên Thầy -> Thầy Trollface đi vòng mép phải bắt Tèo ở mép trái!
    principal.onUse('vong_xuyen', () => {
      ctx.finish();
      leftZoneEl.classList.remove('active');

      principal.setMood('troll', 'Cảm ơn nha! Để thầy đi vòng ngược lại bắt em 🤡');
      teo.setMood('panic', 'Khoan... ủa thầy cầm Vòng Xuyến đi đâu vậy?!');

      ctx.run(async () => {
        await ctx.wait(500);
        // Bước 1: Thầy đi ra mép phải màn hình
        await principal.moveTo({ left: '106%', duration: 1200 });

        // Bước 2: Thầy xuất hiện từ mép trái, áp sát bắt Tèo
        principal.el.style.transition = 'none';
        principal.setPos({ left: '-18%' });
        void principal.el.offsetWidth;

        principal.say('Hú òa! Bắt tại trận bên trái nè 🤡');
        teo.setMood('cry', 'Á thầy ơi sao thầy cũng đi xuyên mép được!! 😭');
        await principal.moveTo({ left: '2%', duration: 1100 });

        await ctx.wait(300);
        ctx.lose(
          '🤡 THẦY TROLL NGƯỢC!',
          'Đưa Vòng Xuyến donut cho Thầy là Thầy đi vòng ra mép phải rồi tóm cổ Tèo từ mép trái luôn 🤡'
        );
      });
    });

    // 6. Đi ra khỏi mép trái -> Xuất hiện ở mép phải -> Lẻn vào cổng!
    ctx.on(leftZoneEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || !ctx.state.teoEquipped) return;
      ctx.finish();

      leftZoneEl.classList.remove('active');
      teo.say('Tạm biệt nha thầy, em đi vòng Trái Đất đây 🤡');

      ctx.run(async () => {
        // Bước 1: Tèo đi ra khỏi mép trái màn hình
        await teo.moveTo({ left: '-16%', duration: 1200 });

        // Bước 2: Tức thì dịch chuyển Tèo sang ngoài mép phải
        teo.el.style.transition = 'none';
        teo.setPos({ left: '106%' });
        void teo.el.offsetWidth;

        teo.say('Hú òa! Xuất hiện bên phải nè 🤡');
        await teo.moveTo({ left: '76%', duration: 1350 });

        // Bước 3: Thầy Hiệu Trưởng quay lại lú nặng, Tèo tọt vào cổng trường
        principal.setMood('dizzy', 'Ủa... sao nó vòng từ bên kia vào được vậy?!');
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(650);

        ctx.win(
          '🎉 QUA MÀN 3!',
          'Lục bụi cây tìm Vòng Xuyến donut rồi đi xuyên mép màn hình — quá đỉnh 🤡'
        );
      });
    });
  }
};
