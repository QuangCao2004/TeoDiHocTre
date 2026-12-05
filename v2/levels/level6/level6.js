export const level6 = {
  id: 'level_6',
  category: 'craft',
  title: {
    vi: 'Màn 6: Bảo Vệ Ra Ngoài Rồi!',
    en: 'Level 6: Guard Stepped Out!'
  },
  hint: {
    vi: 'Bác Bảo Vệ đứng hẳn ra ngoài rồi kìa. Chôm đồ gì để lừa Thầy mở cổng?',
    en: 'Security Guard stepped outside the booth. Steal something to trick The Principal into opening the gate?'
  },
  hints: [
    {
      vi: 'Bác Bảo Vệ đứng hẳn ra ngoài chốt rồi — nhìn kỹ bên hông bác xem có món đồ nào phát ra tiếng được không!',
      en: "Security Guard is standing right outside — check his hip for an item that can transmit your voice!"
    },
    {
      vi: 'Chôm cái Bộ Đàm đeo bên hông Bác Bảo Vệ! Sau đó dùng nó để gọi lừa Thầy Hiệu Trưởng.',
      en: "Swiping the Walkie-Talkie from Security Guard's belt! Then use it to prank-call The Principal."
    },
    {
      text: {
        vi: '1) Bấm vào Bộ Đàm bên hông Bác Bảo Vệ để bỏ vào túi.\n2) Chọn Bộ Đàm trong túi rồi bấm vào Thầy Hiệu Trưởng để báo giả có đoàn kiểm tra!',
        en: '1) Click the Walkie-Talkie on Security Guard’s belt to pick it up.\n2) Select the Walkie-Talkie in your inventory and click The Principal to fake an inspection alert!'
      },
      getTargets: ctx => {
        if (!ctx.state.pickedRadio) {
          return [{ el: '#guard-radio', label: ctx.L('1️⃣ Chôm Bộ Đàm', '1️⃣ Grab Walkie-Talkie') }];
        }
        if (ctx.inventory.getSelected()?.id === 'bo_dam') {
          return [{ el: ctx.actor('principal')?.el, label: ctx.L('2️⃣ Dùng lên Thầy!', '2️⃣ Use on Principal!') }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="bo_dam"]', label: ctx.L('2️⃣ Chọn Bộ Đàm', '2️⃣ Select Walkie-Talkie') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Đứng ngoài cho mát, vẫn vô tri)',
        en: '... (Getting some fresh air, still deadpan)'
      }
    },
    teo: {
      left: '14%',
      bottom: '13%',
      mood: 'confused',
      speech: {
        vi: 'Bác bảo vệ ra ngoài đứng luôn rồi... nhưng vẫn vô tri ghê!',
        en: "Security Guard finally left the booth... yet he's still totally deadpan!"
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: {
        vi: 'Cổng khóa rồi Tèo! Đừng mơ vào lớp!',
        en: "The gate's locked, Tèo! Don't even dream of getting into class!"
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    guard.setState('outsideMode', true);
    guard.setState('hasRadio', true);
    hud.setBadge(L('⏰ 07:30 (TRỄ!)', '⏰ 07:30 (LATE!)'), { variant: 'danger', date: L('Thứ 7, 10/09/20XX', 'Sat, 10/09/20XX') });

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
          name: L('Bộ Đàm', 'Walkie-Talkie'),
          icon: '📻',
          desc: L('Bộ đàm tần số nội bộ của Bác Bảo Vệ', "Security Guard's internal-channel radio")
        });
        guard.setState('hasRadio', false);
        teo.setMood('troll', L('Chôm được bộ đàm rồi! Alo cho ai đây ta 📻🤡', 'Snagged the walkie-talkie! Who should I buzz 📻🤡'));
        guard.say(L('Ủa bên hông nhẹ hẳn... mà thôi kệ.', 'Huh, my hip feels weirdly light... oh well.'));
      });
    }

    // 2. Bẫy Troll: Dùng Bộ Đàm lên Tèo -> Tèo tự khai mình đi trễ!
    teo.onUse('bo_dam', () => {
      ctx.finish();
      teo.setMood('panic', L('Alo alo chim sẻ gọi đại bàng, em đi học trễ ạ!! 📻', 'Over, Sparrow to Eagle, I am late for school!! 📻'));
      principal.setMood('rage', L('Khỏi gọi đại bàng! Thầy đứng ngay đây nè Tèo!!', "Skip the call signs! I'm standing right in front of you, Tèo!!"));
      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          L('📻 TỰ BÁO CÁO ĐI TRỄ!', '📻 SELF-SNITCHED!'),
          L(
            'Cầm bộ đàm tự thú trước bình minh ngay trước mặt Thầy Hiệu Trưởng luôn 🤡',
            'Grabbed the radio just to confess your tardiness right in front of The Principal 🤡'
          )
        );
      });
    });

    // 3. Bẫy Troll: Trả Bộ Đàm cho Bác Bảo Vệ -> Bác cất luôn, mất đồ!
    guard.onUse('bo_dam', () => {
      ctx.finish();
      guard.setState('hasRadio', true);
      guard.say(L('Cảm ơn... tui đeo lại đây. (Vô tri)', "Thanks... I'll clip it back on. (Deadpan)"));
      teo.setMood('cry', L('Ơ em trả thiệt luôn hả trời?! 😭', 'Wait—did I seriously just give it back?! 😭'));
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('📻 NGƯỜI TỐT VIỆC TỐT!', '📻 MODEL CITIZEN AWARD!'),
          L(
            'Trả lại bộ đàm cho Bác Bảo Vệ xong hết đồ để troll Thầy Hiệu Trưởng luôn 🤡',
            'Returned the walkie-talkie to Security Guard and left yourself with zero tools to troll The Principal 🤡'
          )
        );
      });
    });

    // 4. ĐÁP ÁN QUA MÀN: Dùng Bộ Đàm troll Thầy Hiệu Trưởng!
    principal.onUse('bo_dam', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood(
          'troll',
          L(
            'Alo Hiệu Trưởng! Đoàn kiểm tra của Sở đang đứng ở... CỔNG SAU!! 📻🤡',
            'Principal, come in! District inspectors are waiting at... THE BACK GATE!! 📻🤡'
          )
        );
        await ctx.wait(1400);

        principal.setMood('dizzy', L('HẢ?! ĐOÀN KIỂM TRA Ở CỔNG SAU À?! CHẾT MỒI!!', 'WHAT?! INSPECTORS AT THE BACK GATE?! OH CRAP!!'));
        scene.setState('gateOpen', true);
        await principal.moveTo({ left: '80%', duration: 1200 });

        guard.say(L('Ủa... nay có đoàn kiểm tra hả, sao tui không nhớ ta.', "Huh... we had an inspection today? Don't remember that."));
        await principal.fadeOut(900);
        await ctx.wait(200);

        teo.say(L('Bác không nhớ cũng đúng, tại làm gì có thật đâu 🤡', "Makes sense you don't remember—I totally made it up 🤡"));
        await teo.moveTo({ left: '76%', duration: 1800 });

        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(900);

        ctx.win(
          L('🎉 QUA MÀN 6!', '🎉 LEVEL 6 CLEARED!'),
          L(
            'Giả giọng qua bộ đàm báo có "đoàn kiểm tra" ở cổng sau làm Thầy chạy bán sống bán chết 🤡',
            'Faked a district inspection call on the walkie-talkie and sent The Principal sprinting for his life 🤡'
          )
        );
      });
    });

    // 5. Bẫy: Bấm Thầy khi chưa cầm Bộ Đàm
    principal.onClick(() => {
      ctx.finish();
      principal.setMood('rage', L('Lại định xin vô hả? Không có cửa đâu em!', 'Begging to get in again? Not a chance, kid!'));
      teo.setMood('cry');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('🤬 BỊ TỪ CHỐI THẲNG!', '🤬 FLATLY REJECTED!'),
          L(
            'Năn nỉ tay không chẳng ăn thua đâu, kiếm gì "alo" thử coi 🤡',
            'Empty-handed begging gets you nowhere—find something to call in a bluff 🤡'
          )
        );
      });
    });

    // 6. Bẫy: Bấm cổng / ổ khóa -> Giật điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng vẫn có điện 220V!! ⚡', 'Ow ow the gate STILL has 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ CỔNG VẪN CÓ ĐIỆN!', '⚡ STILL ELECTRIFIED!'),
          L(
            '6 màn rồi mà vẫn sờ vô cổng sắt hả em 🤡',
            "Six levels in and you're still grabbing the iron gate 🤡"
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
    scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });

    // 7. Bấm Bác Bảo Vệ (khi không cầm bộ đàm)
    guard.onClick(() => {
      guard.say(
        ctx.state.pickedRadio
          ? L('Tui không biết bộ đàm đi đâu... mà tui cũng không quan tâm.', "Dunno where my radio went... don't really care either.")
          : L('Đứng ngoài hóng gió... bên hông có cái bộ đàm mà lười cầm quá.', 'Just catching a breeze... got a radio on my hip, too lazy to hold it.')
      );
    });
  }
};
