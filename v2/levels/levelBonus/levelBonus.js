export const levelBonus = {
  id: 'level_bonus',
  category: 'craft',
  title: 'Màn Bonus: Sinh Tố Tâm Linh (Demo Ghép Đồ ✨)',
  hint: 'Thầy chê trà đá thường rồi! Nhặt 2 món rồi bấm ghép chúng trong túi đồ thử xem ✨',
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Hôm nay thầy cảnh giác lắm đó em...'
    },
    teo: {
      mood: 'confused',
      speech: 'Thầy đòi món ĐỘC LẠ mới chịu uống... ghép đồ thử coi!'
    },
    principal: {
      mood: 'strict',
      speech: 'Trà đá thường thầy không uống nữa đâu, phải món gì ĐỘC LẠ cơ!'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    scene.setState('icedTeaVisible', true);
    hud.setBadge('⏰ 07:30 (TRỄ!)', { variant: 'danger', date: 'Thứ 7, 01/04/20XX' });

    // Đăng ký công thức ghép đồ: Trà đá + Vỏ chuối -> Trà Sữa Chuối
    inventory.registerRecipe(
      'tra_da',
      'vo_chuoi',
      {
        id: 'sinh_to_troll',
        name: 'Trà Sữa Chuối',
        icon: '🥤',
        desc: 'Siêu phẩm "Trà Sữa Trân Châu Chuối" tự chế 🤡'
      },
      () => {
        teo.setMood(
          'troll',
          'Ghép ra Trà Sữa Trân Châu Chuối rồi! Nhìn sang chảnh phết 🥤🤡'
        );
      }
    );

    // 1. Nhặt Trà đá
    scene.hotspot('#iced-tea').makeCollectible(
      {
        id: 'tra_da',
        name: 'Trà đá',
        icon: '🧋',
        desc: 'Ly trà đá từ tuần trước của Bác Bảo Vệ'
      },
      {
        onPickup: () => {
          teo.say('Có trà đá rồi, tìm thêm topping ghép cho sang 🧋');
          guard.say('Lại chôm trà đá nữa hả em...');
        }
      }
    );

    // 2. Nhặt Vỏ chuối từ thùng rác
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) {
          teo.say('Thùng rác sạch bóng rồi!');
          return;
        }
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'vo_chuoi',
          name: 'Vỏ chuối',
          icon: '🍌',
          desc: 'Vỏ chuối vàng ươm — nhìn xa hơi giống topping trân châu?'
        });
        teo.say('Lục được vỏ chuối nè! Thử bấm ghép với món khác trong túi xem ✨');
      },
      { allowWithItem: true }
    );

    // 3. Dùng Trà đá thường lên Thầy -> Thầy từ chối (không mất đồ)
    principal.onUse(
      'tra_da',
      () => {
        principal.setMood('troll', 'Trà đá cũ rích, thầy khôn rồi nha! 🤡');
        teo.setMood('confused', 'Thầy không uống trà đá thường... phải chế biến thêm!');
        return false;
      },
      { consume: false }
    );

    // 4. Dùng Vỏ chuối lên Thầy -> Bẫy thua ngay!
    principal.onUse('vo_chuoi', () => {
      ctx.finish();
      principal.setMood('rage', 'Lại đem vỏ chuối trêu thầy hả?! Đứng ngoài luôn đi!!');
      teo.setMood('cry', 'Á thầy ơi em định làm topping mà 😭');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '🍌 CHƯA CHẾ BIẾN ĐÃ TẶNG!',
          'Đưa nguyên cái vỏ chuối thì thầy nhận ra ngay, phải ghép thành món sang chảnh cơ 🤡'
        );
      });
    });

    // 5. Dùng Trà Sữa Chuối (món đã ghép) lên Thầy -> Đáp án qua màn!
    principal.onUse('sinh_to_troll', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', 'Mời thầy siêu phẩm Trà Sữa Trân Châu Chuối giới hạn ạ 🥤✨');
        principal.setMood('troll', 'Ồ! Trà sữa cao cấp hả?! Nghe sang đấy... ực ực ực...');
        await ctx.wait(1500);

        principal.setMood('dizzy', 'KHOAN... SAO VỊ NÓ TÂM LINH VẬY?! 🤢💫');
        await principal.shake(500);
        await ctx.shakeStage(380);

        principal.say('CỨU THẦY!! NHÀ VỆ SINH ĐÂU RỒI!! 💨💨');
        scene.setState('gateOpen', true);
        await principal.moveTo({ left: '84%', duration: 900 });
        await principal.fadeOut(500);

        teo.say('Đúng là sức mạnh của ẩm thực ghép đồ! Vào lớp thôi 🤡✨');
        await teo.moveTo({ left: '76%', duration: 1650 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(650);

        ctx.win(
          '🏆 QUA MÀN BONUS!',
          'Ghép Trà đá + Vỏ chuối thành "Trà Sữa Trân Châu Chuối" — Thầy uống xong bay thẳng vào WC 🥤🤡'
        );
      });
    });

    // 6. Bấm vào Thầy tay không -> Thua
    principal.onClick(() => {
      ctx.finish();
      principal.setMood('rage', '7h30 rồi mà còn đứng nhìn thầy?! Về nhà ngay!');
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '🤬 TRỄ CỰC ĐỘ!',
          'Đi tay không tới xin thầy lúc 7h30 là tự hủy rồi Tèo ơi 🤡'
        );
      });
    });

    // 7. Bẫy cổng điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á á cổng trường vẫn 220V như ngày nào!! ⚡');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          '⚡ GIẬT TUNG TÓC!',
          'Chưa mở cổng mà cứ thích sờ vào làm gì hả em 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    // 8. Bác Bảo Vệ gợi ý ghép đồ
    const guardLines = [
      'Nghe nói cầm 1 món trong túi rồi bấm vào món kia là ghép được á ✨',
      'Trà đá mà thêm chút "topping" vàng vàng thì thầy mê tít 🤡',
      'Tui không biết gì đâu nha, đừng khai tên tui!'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
  }
};
