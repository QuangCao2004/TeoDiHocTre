export const level4 = {
  id: 'level_4',
  category: 'craft',
  title: {
    vi: 'Màn 4: Khát Nước Quá Tèo Ơi!',
    en: 'Level 4: Parched at the Gate!'
  },
  hint: {
    vi: 'Cổng khóa, Thầy đang khát nước. Nhặt đồ bỏ vào túi rồi dùng thử xem!',
    en: 'The gate is locked and The Principal looks thirsty. Pick up an item and try using it!'
  },
  hints: [
    {
      vi: 'Thầy đang khát nước, nhưng vỏ chuối trong thùng rác là bẫy troll đó — đừng đem tặng Thầy!',
      en: "The Principal is thirsty, but the banana peel in the trash can is a troll trap — don't give it to him!"
    },
    {
      vi: 'Nhìn kỹ bệ cửa sổ chốt bảo vệ: Bác Bảo Vệ có để một ly Trà Đá "hết hạn" ở đó...',
      en: 'Look closely at the guard booth windowsill: Security Guard left a cup of "expired" Iced Tea there...'
    },
    {
      text: {
        vi: '1) Bấm vào ly Trà Đá trên bệ cửa sổ chốt bảo vệ.\n2) Chọn Trà Đá trong túi rồi bấm đưa cho Thầy Hiệu Trưởng!',
        en: '1) Click the Iced Tea on the guard booth windowsill.\n2) Select Iced Tea in your inventory, then click The Principal to hand it over!'
      },
      getTargets: ctx => {
        if (!ctx.inventory.has('tra_da')) {
          return [{ el: '#iced-tea', label: ctx.L('1️⃣ Nhặt ly trà đá', '1️⃣ Grab Iced Tea') }];
        }
        if (ctx.inventory.getSelected()?.id === 'tra_da') {
          return [{ el: ctx.actor('principal')?.el, label: ctx.L('2️⃣ Đưa cho Thầy!', '2️⃣ Give to Principal!') }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="tra_da"]', label: ctx.L('2️⃣ Chọn Trà đá', '2️⃣ Select Iced Tea') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: { mood: 'blank' },
    teo: {
      mood: 'confused',
      speech: {
        vi: 'Cổng khóa, thầy lại đứng canh... kiếm gì xài thử coi!',
        en: "Gate's locked and The Principal's on watch... let's find something to use!"
      }
    },
    principal: {
      mood: 'strict',
      speech: {
        vi: 'Trễ tới 7h20 rồi đó Tèo! Không có cửa vô đâu!',
        en: "It's 7:20 already, Tèo! No way you're getting in!"
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', false);
    scene.setState('icedTeaVisible', true);
    hud.setBadge(L('⏰ 07:20 (TRỄ!)', '⏰ 07:20 (LATE!)'), { variant: 'danger', date: L('Thứ 5, 08/09/20XX', 'Thu, 08/09/20XX') });

    // 1. Nhặt Ly trà đá trên bệ cửa sổ chốt bảo vệ
    scene.hotspot('#iced-tea').makeCollectible(
      {
        id: 'tra_da',
        name: L('Trà đá', 'Iced Tea'),
        icon: '🧋',
        desc: L(
          'Ly trà đá mát lạnh (hơi lạ) của Bác Bảo Vệ',
          "Security Guard's ice-cold (slightly suspicious) iced tea"
        )
      },
      {
        onPickup: () => {
          teo.say(L('Chôm được ly trà đá của bác bảo vệ rồi 🧋', "Yoinked the Security Guard's iced tea 🧋"));
          guard.say(L('Ơ ly trà đá... mà thôi kệ.', 'Hey, my iced tea... eh, whatever.'));
        }
      }
    );

    // 2. Lục Thùng rác xanh -> Nhặt Vỏ chuối (món troll)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) {
          teo.say(L('Thùng rác hết đồ xài được rồi!', 'Nothing useful left in the trash!'));
          return;
        }
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'vo_chuoi',
          name: L('Vỏ chuối', 'Banana Peel'),
          icon: '🍌',
          desc: L('Vỏ chuối trơn trượt nhặt trong thùng rác', 'A slippery banana peel fished from the trash')
        });
        teo.say(L('Lục thùng rác ra vỏ chuối nè 🍌', 'Dug up a banana peel from the trash 🍌'));
      },
      { allowWithItem: true }
    );

    // 3. Dùng Vỏ chuối lên Thầy -> Bẫy troll!
    principal.onUse('vo_chuoi', () => {
      ctx.finish();
      principal.setMood('rage', L('Đem vỏ chuối tặng thầy hả?! Láo quá!!', 'Gifting me a literal banana peel?! The audacity!!'));
      teo.setMood('cry', L('Em lỡ tay thôiii 😭', 'My hand slipped 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('🍌 TẶNG NHẦM QUÀ RỒI!', '🍌 WRONG GIFT!'),
          L(
            'Mang vỏ chuối từ thùng rác đi hối lộ Hiệu Trưởng — đúng là hết nước chấm 🤡',
            'Trying to bribe The Principal with a trash-can banana peel — truly next-level clueless 🤡'
          )
        );
      });
    });

    // 4. Dùng Ly trà đá lên Thầy -> Đáp án qua màn!
    principal.onUse('tra_da', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', L('Trưa nắng thầy làm ngụm trà đá cho mát ạ 🧋', 'Hot morning, Principal—have a sip of iced tea to cool down 🧋'));
        principal.setMood('troll', L('Chà, biết điều đấy... ực ực...', 'Well, someone knows manners... *gulp gulp*...'));
        await ctx.wait(1500);

        principal.setMood('dizzy', L('Khoan... sao trà đá vị lạ vậy... ĐAU BỤNG QUÁ!! 💨', 'Wait... why does this taste funky... MY STOMACH!! 💨'));
        scene.setState('gateOpen', true);
        await principal.moveTo({ left: '80%', duration: 1100 });
        await principal.fadeOut(600);

        teo.say(L('Hehe thầy chạy vào WC quên khóa cổng rồi 🤡', 'Hehe, he sprinted to the restroom and forgot to lock the gate 🤡'));
        await teo.moveTo({ left: '76%', duration: 1800 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(700);

        ctx.win(
          L('🎉 QUA MÀN 4!', '🎉 LEVEL 4 CLEARED!'),
          L(
            'Dùng ly trà đá "tâm linh" tiễn Thầy vào WC, Tèo ung dung đi thẳng qua cổng 🤡',
            'Sent The Principal straight to the bathroom with "cursed" iced tea and strolled right in 🤡'
          )
        );
      });
    });

    // 5. Bấm vào Thầy tay không -> Thua
    principal.onClick(() => {
      ctx.finish();
      principal.setMood('rage', L('Tay không mà đòi qua cổng à?!', 'Expecting to pass empty-handed?!'));
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('🤬 BỊ ĐUỔI VỀ!', '🤬 SENT PACKING!'),
          L(
            'Thầy đang khát nước mà lại đi tay không tới nói chuyện 🤡',
            "The Principal's parched and you walked up with nothing in hand 🤡"
          )
        );
      });
    });

    // 6. Bẫy cổng điện 220V
    const triggerGateTrap = () => {
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng vẫn có điện 220V!! ⚡', 'Ow ow the gate STILL has 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ VẪN GIẬT NHƯ THƯỜNG!', '⚡ SHOCKED AS USUAL!'),
          L(
            'Màn 4 rồi mà vẫn quên cổng có điện hả em 🤡',
            "It's Level 4 already and you still forgot the gate is electrified 🤡"
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    // 7. Bác Bảo Vệ cảnh báo về ly trà đá
    const guardLines = [
      L('Ly trà đá đó tui pha từ tuần trước... có vấn đề nhẹ á 🤡', 'I brewed that iced tea last week... might be a bit sketchy 🤡'),
      L('Trà đá ôi thiu rồi, uống vô chạy thẳng WC luôn đó...', 'That iced tea went bad—one sip sends you straight to the toilet...'),
      L('Đừng hỏi tui, ly trà đá đó hết hạn sử dụng rồi 🤡', "Don't ask me, that iced tea's way past its expiry date 🤡")
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
  }
};
