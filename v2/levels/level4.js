export const level4 = {
  id: 'level_4',
  title: 'Màn 4: Trà Đá Vô Tri',
  hint: 'Cổng khóa, Thầy đang khát nước. Nhặt đồ bỏ vào túi rồi dùng thử xem!',
  hints: [
    'Thầy đang khát nước, nhưng vỏ chuối trong thùng rác là bẫy troll đó — đừng đem tặng Thầy!',
    'Nhìn kỹ bệ cửa sổ chốt bảo vệ: Bác Bảo Vệ có để một ly Trà Đá "hết hạn" ở đó...',
    {
      text: '1) Bấm vào ly Trà Đá trên bệ cửa sổ chốt bảo vệ.\n2) Chọn Trà Đá trong túi rồi bấm đưa cho Thầy Hiệu Trưởng!',
      getTargets: ctx => {
        if (!ctx.inventory.has('tra_da')) {
          return [{ el: '#iced-tea', label: '1️⃣ Nhặt ly trà đá' }];
        }
        if (ctx.inventory.getSelected()?.id === 'tra_da') {
          return [{ el: ctx.actor('principal')?.el, label: '2️⃣ Đưa cho Thầy!' }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="tra_da"]', label: '2️⃣ Chọn Trà đá' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: { mood: 'blank' },
    teo: {
      mood: 'confused',
      speech: 'Cổng khóa, thầy lại đứng canh... kiếm gì xài thử coi!'
    },
    principal: {
      mood: 'strict',
      speech: 'Trễ tới 7h20 rồi đó Tèo! Không có cửa vô đâu!'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    scene.setState('icedTeaVisible', true);
    hud.setBadge('⏰ 07:20 (TRỄ!)', { variant: 'danger', date: 'Thứ 5, 08/09/20XX' });

    // 1. Nhặt Ly trà đá trên bệ cửa sổ chốt bảo vệ
    scene.hotspot('#iced-tea').makeCollectible(
      {
        id: 'tra_da',
        name: 'Trà đá',
        icon: '🧋',
        desc: 'Ly trà đá mát lạnh (hơi lạ) của Bác Bảo Vệ'
      },
      {
        onPickup: () => {
          teo.say('Chôm được ly trà đá của bác bảo vệ rồi 🧋');
          guard.say('Ơ ly trà đá... mà thôi kệ.');
        }
      }
    );

    // 2. Lục Thùng rác xanh -> Nhặt Vỏ chuối (món troll)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) {
          teo.say('Thùng rác hết đồ xài được rồi!');
          return;
        }
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'vo_chuoi',
          name: 'Vỏ chuối',
          icon: '🍌',
          desc: 'Vỏ chuối trơn trượt nhặt trong thùng rác'
        });
        teo.say('Lục thùng rác ra vỏ chuối nè 🍌');
      },
      { allowWithItem: true }
    );

    // 3. Dùng Vỏ chuối lên Thầy -> Bẫy troll!
    principal.onUse('vo_chuoi', () => {
      ctx.finish();
      principal.setMood('rage', 'Đem vỏ chuối tặng thầy hả?! Láo quá!!');
      teo.setMood('cry', 'Em lỡ tay thôiii 😭');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '🍌 TẶNG NHẦM QUÀ RỒI!',
          'Mang vỏ chuối từ thùng rác đi hối lộ Hiệu Trưởng — đúng là hết nước chấm 🤡'
        );
      });
    });

    // 4. Dùng Ly trà đá lên Thầy -> Đáp án qua màn!
    principal.onUse('tra_da', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', 'Trưa nắng thầy làm ngụm trà đá cho mát ạ 🧋');
        principal.setMood('troll', 'Chà, biết điều đấy... ực ực...');
        await ctx.wait(1500);

        principal.setMood('dizzy', 'Khoan... sao trà đá vị lạ vậy... ĐAU BỤNG QUÁ!! 💨');
        scene.setState('gateOpen', true);
        await principal.moveTo({ left: '80%', duration: 1100 });
        await principal.fadeOut(600);

        teo.say('Hehe thầy chạy vào WC quên khóa cổng rồi 🤡');
        await teo.moveTo({ left: '76%', duration: 1800 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(700);

        ctx.win(
          '🎉 QUA MÀN 4!',
          'Dùng ly trà đá "tâm linh" tiễn Thầy vào WC, Tèo ung dung đi thẳng qua cổng 🤡'
        );
      });
    });

    // 5. Bấm vào Thầy tay không -> Thua
    principal.onClick(() => {
      ctx.finish();
      principal.setMood('rage', 'Tay không mà đòi qua cổng à?!');
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '🤬 BỊ ĐUỔI VỀ!',
          'Thầy đang khát nước mà lại đi tay không tới nói chuyện 🤡'
        );
      });
    });

    // 6. Bẫy cổng điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á cổng vẫn có điện 220V!! ⚡');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '⚡ VẪN GIẬT NHƯ THƯỜNG!',
          'Màn 4 rồi mà vẫn quên cổng có điện hả em 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    // 7. Bác Bảo Vệ cảnh báo về ly trà đá
    const guardLines = [
      'Ly trà đá đó tui pha từ tuần trước... có vấn đề nhẹ á 🤡',
      'Trà đá ôi thiu rồi, uống vô chạy thẳng WC luôn đó...',
      'Đừng hỏi tui, ly trà đá đó hết hạn sử dụng rồi 🤡'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
  }
};
