export const level6 = {
  id: 'level_6',
  title: 'Màn 6: Alo Bộ Đàm Đây!',
  hint: 'Bác Bảo Vệ đứng hẳn ra ngoài rồi kìa. Chôm đồ gì để lừa Thầy mở cổng?',
  hints: [
    'Bác Bảo Vệ đứng hẳn ra ngoài chốt rồi — nhìn kỹ bên hông bác xem có món đồ nào phát ra tiếng được không!',
    'Chôm cái Bộ Đàm đeo bên hông Bác Bảo Vệ! Sau đó dùng nó để gọi lừa Thầy Hiệu Trưởng.',
    {
      text: '1) Bấm vào Bộ Đàm bên hông Bác Bảo Vệ để bỏ vào túi.\n2) Chọn Bộ Đàm trong túi rồi bấm vào Thầy Hiệu Trưởng để báo giả có đoàn kiểm tra!',
      getTargets: ctx => {
        if (!ctx.state.pickedRadio) {
          return [{ el: '#guard-radio', label: '1️⃣ Chôm Bộ Đàm' }];
        }
        if (ctx.inventory.getSelected()?.id === 'bo_dam') {
          return [{ el: ctx.actor('principal')?.el, label: '2️⃣ Dùng lên Thầy!' }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="bo_dam"]', label: '2️⃣ Chọn Bộ Đàm' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: '... (Đứng ngoài cho mát, vẫn vô tri)'
    },
    teo: {
      left: '14%',
      bottom: '13%',
      mood: 'confused',
      speech: 'Bác bảo vệ ra ngoài đứng luôn rồi... nhưng vẫn vô tri ghê!'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: 'Cổng khóa rồi Tèo! Đừng mơ vào lớp!'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    guard.setState('outsideMode', true);
    guard.setState('hasRadio', true);
    hud.setBadge('⏰ 07:30 (TRỄ!)', { variant: 'danger', date: 'Thứ 7, 10/09/20XX' });

    ctx.state.pickedRadio = false;

    // 1. Nhặt Bộ Đàm đeo bên hông Bác Bảo Vệ
    const radioEl = guard.query('#guard-radio');
    if (radioEl) {
      radioEl.style.cursor = 'pointer';
      ctx.on(radioEl, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished() || ctx.state.pickedRadio || inventory.has('bo_dam')) return;
        ctx.state.pickedRadio = true;

        inventory.add({
          id: 'bo_dam',
          name: 'Bộ Đàm',
          icon: '📻',
          desc: 'Bộ đàm tần số nội bộ của Bác Bảo Vệ'
        });
        guard.setState('hasRadio', false);
        teo.setMood('troll', 'Chôm được bộ đàm rồi! Alo cho ai đây ta 📻🤡');
        guard.say('Ủa bên hông nhẹ hẳn... mà thôi kệ.');
      });
    }

    // 2. Bẫy Troll: Dùng Bộ Đàm lên Tèo -> Tèo tự khai mình đi trễ!
    teo.onUse('bo_dam', () => {
      ctx.finish();
      teo.setMood('panic', 'Alo alo chim sẻ gọi đại bàng, em đi học trễ ạ!! 📻');
      principal.setMood('rage', 'Khỏi gọi đại bàng! Thầy đứng ngay đây nè Tèo!!');
      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          '📻 TỰ BÁO CÁO ĐI TRỄ!',
          'Cầm bộ đàm tự thú trước bình minh ngay trước mặt Thầy Hiệu Trưởng luôn 🤡'
        );
      });
    });

    // 3. Bẫy Troll: Trả Bộ Đàm cho Bác Bảo Vệ -> Bác cất luôn, mất đồ!
    guard.onUse('bo_dam', () => {
      ctx.finish();
      guard.setState('hasRadio', true);
      guard.say('Cảm ơn... tui đeo lại đây. (Vô tri)');
      teo.setMood('cry', 'Ơ em trả thiệt luôn hả trời?! 😭');
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          '📻 NGƯỜI TỐT VIỆC TỐT!',
          'Trả lại bộ đàm cho Bác Bảo Vệ xong hết đồ để troll Thầy Hiệu Trưởng luôn 🤡'
        );
      });
    });

    // 4. ĐÁP ÁN QUA MÀN: Dùng Bộ Đàm troll Thầy Hiệu Trưởng!
    principal.onUse('bo_dam', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood(
          'troll',
          'Alo Hiệu Trưởng! Đoàn kiểm tra của Sở đang đứng ở... CỔNG SAU!! 📻🤡'
        );
        await ctx.wait(1400);

        principal.setMood('dizzy', 'HẢ?! ĐOÀN KIỂM TRA Ở CỔNG SAU À?! CHẾT MỒI!!');
        scene.setState('gateOpen', true);
        await principal.moveTo({ left: '80%', duration: 1200 });

        guard.say('Ủa... nay có đoàn kiểm tra hả, sao tui không nhớ ta.');
        await principal.fadeOut(900);
        await ctx.wait(200);

        teo.say('Bác không nhớ cũng đúng, tại làm gì có thật đâu 🤡');
        await teo.moveTo({ left: '76%', duration: 1800 });

        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(900);

        ctx.win(
          '🎉 QUA MÀN 6!',
          'Giả giọng qua bộ đàm báo có "đoàn kiểm tra" ở cổng sau làm Thầy chạy bán sống bán chết 🤡'
        );
      });
    });

    // 5. Bẫy: Bấm Thầy khi chưa cầm Bộ Đàm
    principal.onClick(() => {
      ctx.finish();
      principal.setMood('rage', 'Lại định xin vô hả? Không có cửa đâu em!');
      teo.setMood('cry');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '🤬 BỊ TỪ CHỐI THẲNG!',
          'Năn nỉ tay không chẳng ăn thua đâu, kiếm gì "alo" thử coi 🤡'
        );
      });
    });

    // 6. Bẫy: Bấm cổng / ổ khóa -> Giật điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á cổng vẫn có điện 220V!! ⚡');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '⚡ CỔNG VẪN CÓ ĐIỆN!',
          '6 màn rồi mà vẫn sờ vô cổng sắt hả em 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
    scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });

    // 7. Bấm Bác Bảo Vệ (khi không cầm bộ đàm)
    guard.onClick(() => {
      guard.say(
        ctx.state.pickedRadio
          ? 'Tui không biết bộ đàm đi đâu... mà tui cũng không quan tâm.'
          : 'Đứng ngoài hóng gió... bên hông có cái bộ đàm mà lười cầm quá.'
      );
    });
  }
};
