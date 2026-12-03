export const level35 = {
  id: 'level_35',
  category: 'meta',
  title: { vi: 'Màn 35: Có Gì Sai Sai...', en: 'Level 35: Something Feels Off...' },
  hint: {
    vi: 'Cổng trường mở sẵn nhưng Thầy đứng canh gắt quá... Ủa mà sao sang tới Phố rồi vẫn thấy cái gì dính trước màn hình vậy?! 🤔',
    en: "The gate's wide open, yet the Principal is watching like a hawk... Wait, why is something still stuck on the screen even on School Street?! 🤔"
  },
  hints: [
    {
      vi: 'Khoan đưa tay lên lau màn hình máy tính nha bạn ơi!! Sợi mảnh màu đen đang lơ lửng ngay giữa màn hình là ở TRONG GAME đó — chuyển cảnh sang Phố Cổng Trường nó vẫn dính nguyên một chỗ luôn kìa! 👀🤡',
      en: "Don't reach up to wipe your monitor!! That thin black strand floating across the middle of the screen is IN THE GAME—even when you switch to School Street, it stays right there! 👀🤡"
    },
    {
      vi: 'Bấm 2 lần (hoặc dùng chuột quẹt ngang) vào cọng tóc dính trên màn hình để nhặt nó vào Túi đồ! Xong rồi nhìn cái đầu bóng loáng của Thầy Hiệu Trưởng bên Cổng Trường xem...',
      en: 'Click twice (or swipe across) the strand of hair stuck on the screen to pick it up into your Inventory! Then take a good look at the Principal\'s shiny bald head back at the Gate...'
    },
    {
      text: {
        vi: '1) Bấm 2 lần (hoặc kéo quẹt) vào Cọng Tóc dính trên màn hình để nhặt vào Túi đồ.\n2) Về Cổng Trường, chọn 〰️ Cọng Tóc trong Túi đồ rồi bấm lên đầu Thầy Hiệu Trưởng!',
        en: '1) Double-click (or swipe) the Strand of Hair stuck on the screen to put it in your Inventory.\n2) Back at the School Gate, select 〰️ Strand of Hair and use it on the Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!ctx.inventory.has('cong_toc')) {
          return [{ el: s.hairEl, label: ctx.L('1️⃣ Bấm / quẹt Cọng Tóc này!', '1️⃣ Click / swipe this Hair!') }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Về Cổng Trường', '2️⃣ Back to School Gate') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'cong_toc') {
          return [{ selector: '.tk-inv-slot[data-item-id="cong_toc"]', label: ctx.L('2️⃣ Chọn Cọng Tóc', '2️⃣ Select Strand of Hair') }];
        }
        return [{ el: ctx.actor('principal')?.el, label: ctx.L('2️⃣ Cấy lên đầu Thầy!', '2️⃣ Plant it on his head!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Ủa màn hình bạn dính cọng tóc kìa... à nhầm, tui vô tri mà 🗿)',
        en: "... (Hey, there's a hair stuck on your screen... oops, I'm supposed to be clueless 🗿)"
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng mở mà Thầy canh cứng quá... Ủa khoan, có gì vướng trước màn hình vậy ta?! 🤔',
        en: "The gate's open, but he's guarding it tight... Wait, what's that stuck on the screen?! 🤔"
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Nhìn gì mà nheo mắt dữ vậy Tèo?! Định giở trò gì nữa đây?! 📏',
        en: 'Why are you squinting like that, Tèo?! Planning another stunt?! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let brushCount = 0;
    let pickedHair = false;
    let pointerDownAt = null;

    hud.setBadge(L('⏰ 07:50 (TRỄ!)', '⏰ 07:50 (LATE!)'), {
      variant: 'danger',
      title: L('Trễ 50 phút rồi!', '50 minutes late!'),
      date: L('Thứ 4, 25/03/20XX', 'Wed, 25/03/20XX')
    });

    // NPC ở Phố Cổng Trường (ai cũng nhìn thấy cọng tóc kỳ lạ trước màn hình!)
    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    vendor.setVisible(false);

    // Nút chuyển cảnh sang Phố Cổng Trường <-> Cổng Trường
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    // Cọng tóc giả siêu thật dính trên "mặt kính màn hình" (giữ nguyên vị trí qua cả 2 cảnh!)
    const hairEl = document.createElement('div');
    hairEl.id = 'm35-screen-hair';
    hairEl.innerHTML = `
      <svg viewBox="0 0 120 90" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 68 C 30 42, 48 20, 70 25 C 86 28, 92 48, 105 38" fill="none" stroke="#1c1917" stroke-width="1.45" stroke-linecap="round" />
        <path d="M18 68 C 22 60, 26 52, 31 45" fill="none" stroke="#44403c" stroke-width="0.9" stroke-linecap="round" opacity="0.65" />
      </svg>
    `;
    ctx.overlay(hairEl);

    // Sợi tóc đơn đặt lên đỉnh đầu hói Thầy trong cutscene thắng
    const bossHairEl = document.createElement('div');
    bossHairEl.id = 'm35-boss-hair';
    bossHairEl.innerHTML = `
      <svg viewBox="0 0 40 36" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 32 C 18 20, 26 11, 34 7" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" />
      </svg>
    `;
    ctx.overlay(bossHairEl);

    ctx.state.getHintState = () => ({ currentScene, hairEl });

    const collectHair = () => {
      if (pickedHair || ctx.isFinished()) return;
      pickedHair = true;
      hairEl.style.display = 'none';
      inventory.add({
        id: 'cong_toc',
        name: L('Cọng Tóc', 'Strand of Hair'),
        icon: '〰️',
        desc: L(
          'Cọng tóc dính trên mặt kính màn hình... ai bị hói chắc quý lắm đây!',
          'A hair plucked right off the screen glass... someone bald out there would treasure this!'
        )
      });
      teo.setMood(
        'troll',
        currentScene === 'street'
          ? L(
              'Ớ nhặt được luôn cọng tóc ngoài màn hình rồi!! Về Cổng Trường xem ai đầu bóng loáng thiếu tóc nhất kìa 🤡〰️',
              'Whoa, I actually picked up that hair off the screen!! Let\'s go back to the Gate and see whose shiny head needs it most 🤡〰️'
            )
          : L(
              'Ớ nhặt được luôn cọng tóc ngoài màn hình bỏ túi rồi!! Đem gắn cho ai thiếu tóc nhất bây giờ ta 🤡〰️',
              'Whoa, I actually pocketed that hair off the screen!! Whose shiny head deserves it most 🤡〰️'
            )
      );
    };

    // Hỗ trợ cả quẹt/kéo chuột lẫn bấm 2 lần vào cọng tóc trên màn hình
    ctx.on(hairEl, 'pointerdown', e => {
      if (pickedHair || ctx.isFinished()) return;
      pointerDownAt = { x: e.clientX, y: e.clientY };
    });

    ctx.on(hairEl, 'pointermove', e => {
      if (!pointerDownAt || pickedHair || ctx.isFinished()) return;
      const dist = Math.hypot(e.clientX - pointerDownAt.x, e.clientY - pointerDownAt.y);
      if (dist > 16) {
        pointerDownAt = null;
        collectHair();
      }
    });

    ctx.on(hairEl, 'pointerup', () => {
      pointerDownAt = null;
    });

    ctx.on(hairEl, 'click', e => {
      e.stopPropagation();
      if (pickedHair || ctx.isFinished()) return;
      brushCount += 1;

      if (brushCount === 1) {
        sfx.click();
        hairEl.classList.add('nudged');
        teo.say(
          L(
            'Ủa?! Bạn vừa thò tay quẹt màn hình thật hả?! Nó nhúc nhích kìa — phủi thêm cái nữa xem! 👀',
            'Wait?! Did you actually just try to wipe your screen?! It budged—brush it one more time! 👀'
          )
        );
        return;
      }

      collectHair();
    });

    // Thoại & tương tác của các NPC (cả Cổng Trường lẫn Phố đều nhìn thấy cọng tóc!)
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(
        pickedHair
          ? L('Ủa cọng tóc trước màn hình biến đâu mất tiêu rồi?! 👀', 'Whoa, where did that hair on the screen go?! 👀')
          : L(
              'Tui đội mũ bảo vệ che kín rồi, không bị hói như ông kia đâu... mà trước màn hình có cọng tóc kìa 🗿',
              "I've got my guard cap on—not bald like that other guy... hey, there's a hair on the screen though 🗿"
            )
      );
    });

    guard.onUse(
      'cong_toc',
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        sfx.click();
        guard.say(
          L(
            'Tui đội mũ rồi, có hói đâu mà cấy! Đưa cho ông Hiệu Trưởng đầu bóng loáng kia kìa 🗿',
            "I'm wearing a hat, I'm not bald! Give it to Mr. Shiny Dome over there 🗿"
          )
        );
        return false;
      },
      { consume: false }
    );

    const vendorLines = [
      L(
        'Ủa con ơi, trên màn hình của con dính cọng tóc kìa... không phải tóc cô rụng vô xiên bẩn đâu nha! 🍢👀',
        "Hey kiddo, there's a hair on your screen... I swear it didn't fall into my skewers! 🍢👀"
      ),
      L(
        'Kỳ lạ thiệt, đứng bên xe xiên mà cô vẫn thấy cọng tóc lơ lửng trước mặt luôn á!',
        "So weird—even standing by my cart, I can see that hair floating right in front of us!"
      )
    ];
    let vendorIdx = 0;
    vendor.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      if (pickedHair) {
        vendor.say(
          L(
            'Hay ghê, phủi phát mất luôn cọng tóc trên màn hình! Mang về Cổng Trường thử coi 🤡',
            'Nice! One swipe and it came right off the screen! Take it back to the School Gate 🤡'
          )
        );
      } else {
        vendor.say(vendorLines[vendorIdx]);
        vendorIdx = (vendorIdx + 1) % vendorLines.length;
      }
    });
    vendor.onUse(
      'cong_toc',
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        sfx.click();
        vendor.say(
          L(
            'Trời ơi cất giùm cô đi, bỏ tóc vô xe xiên là mất vệ sinh an toàn thực phẩm á! 😱',
            'Put that away please, hair near the skewer cart is a health code violation! 😱'
          )
        );
        return false;
      },
      { consume: false }
    );

    teo.onUse(
      'cong_toc',
      () => {
        if (ctx.isFinished()) return false;
        sfx.click();
        teo.say(
          L(
            'Tóc tui dày cui rồi, cấy lên đầu Thầy Hiệu Trưởng mới phát huy tác dụng 🤡',
            'My hair is already thick—planting it on the Principal\'s bald head is way better 🤡'
          )
        );
        return false;
      },
      { consume: false }
    );

    // Bẫy thua: Năn nỉ hoặc đi thẳng qua cổng khi Thầy vẫn đang canh
    const caughtAtGate = () => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.zap();
      teo.setMood('cry', L('Thầy ơi cho em qua đi mà 😭', 'Sir, please let me pass 😭'));
      principal.setMood(
        'rage',
        L('ĐỨNG LẠI!! Cổng mở nhưng thầy đứng đây canh mà dám đi thẳng vô à?! 📏', "HOLD IT!! Gate's open, I'm standing right here, and you try to walk in?! 📏")
      );
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('📏 BỊ THẦY TÓM RỒI!', '📏 CAUGHT BY THE PRINCIPAL!'),
          L(
            'Thầy còn đứng canh sừng sững ngay cổng — tìm cách đánh lạc hướng (hoặc đánh vào nỗi đau đầu hói của Thầy) đi 🤡',
            "He's still guarding the gate—find a way to distract him (or hit his bald-spot insecurity) 🤡"
          )
        );
      });
    };

    principal.onClick(caughtAtGate);

    // ĐÁP ÁN: Cấy 〰️ Cọng Tóc lên đầu hói của Thầy Hiệu Trưởng!
    principal.onUse('cong_toc', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.combine();

      const pRect = principal.el.getBoundingClientRect();
      const sRect = stageEl.getBoundingClientRect();
      bossHairEl.style.left = `${Math.round(pRect.left - sRect.left + pRect.width * 0.44)}px`;
      bossHairEl.style.top = `${Math.round(pRect.top - sRect.top - 10)}px`;
      bossHairEl.style.display = 'block';

      principal.setMood(
        'dizzy',
        L(
          'Ơ... TRÊN ĐỈNH ĐẦU THẦY... CÓ MỘT CỌNG TÓC THẬT NÀY!! TÓC THẦY MỌC LẠI RỒI!! 😭✨',
          'OH... ON TOP OF MY HEAD... A REAL STRAND OF HAIR!! MY HAIR IS GROWING BACK!! 😭✨'
        )
      );
      teo.setMood('troll', L('Chúc mừng Thầy thoát kiếp đầu hói nha!! 🤡〰️', 'Congrats on escaping baldness, Sir!! 🤡〰️'));

      ctx.run(async () => {
        await ctx.wait(1250);
        principal.setMood(
          'troll',
          L(
            'PHẢI CHẠY VÔ SOI GƯƠNG CHẢI ĐẦU KHOE CÔ SỬ ĐỊA MỚI ĐƯỢC!! HẸN GẶP LẠI!! 🪞🏃',
            'GOTTA RUN INSIDE, CHECK THE MIRROR, AND SHOW OFF TO MS. HISTORY-GEO!! SEE YA!! 🪞🏃'
          )
        );
        bossHairEl.style.display = 'none';
        await principal.moveTo({ left: '84%', duration: 750 });
        await principal.fadeOut(350);
        await ctx.wait(250);
        await teo.moveTo({ left: '76%', duration: 1100 });
        await teo.fadeOut(450);
        ctx.win(
          L('〰️ PHÁ VỠ BỨC TƯỜNG THỨ 4!', '〰️ 4TH-WALL HAIR TRANSPLANT!'),
          L(
            'Đỉnh cao 4th-wall breaking! Cả Cổng Trường lẫn Phố đều thấy cọng tóc dính trên màn hình — bạn đã nhặt nó ra và cấy thẳng lên đầu hói Thầy Hiệu Trưởng khiến Thầy chạy đi soi gương luôn 🤡✨',
            'Peak 4th-wall breaking! Both scenes saw that hair on your screen—you plucked it right off and planted it on the Principal\'s bald head so he bolted to a mirror 🤡✨'
          )
        );
      });
    });

    function wireFrontScene() {
      vendor.setVisible(false);
      guard.setVisible(true);
      principal.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', true);

      ctx.scene.hotspot('#gate-doors').onClick(caughtAtGate);

      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Thùng rác chẳng có gì xài được... tập trung vào cọng tóc trước màn hình kìa!',
            'Nothing useful in the trash can... focus on that hair stuck on the screen!'
          )
        );
      });

      ctx.scene.hotspot('#trash-can').onUse(
        'cong_toc',
        () => {
          if (currentScene !== 'front' || ctx.isFinished()) return false;
          sfx.click();
          teo.say(
            L(
              'Khoan, vứt mất cọng tóc 4th-wall này là hết đường qua cổng đó! Giữ lại đi 〰️',
              'Wait, if I throw away this 4th-wall hair I\'ll never get past the gate! Keep it 〰️'
            )
          );
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Nội quy: "Không được cười vào đầu hói của Ban Giám Hiệu" 📜🤫',
            'Rulebook: "No laughing at Administration\'s bald spots" 📜🤫'
          )
        );
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(L('Bụi cây toàn lá, không có tóc đâu!', 'Nothing but leaves in the bushes—no hair here!'));
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(L('Tường cao lắm, không trèo tay không được đâu.', 'The wall is too high to climb bare-handed.'));
      });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });

      if (!pickedHair) {
        teo.say(
          L(
            'Ủa sang tới Phố rồi mà cọng tóc đó vẫn dính nguyên một chỗ trên màn hình luôn kìa?! 👀',
            'Wait, we switched to School Street and that hair is STILL stuck in the exact same spot on screen?! 👀'
          )
        );
      }

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(L('Trà tắc nay hết đá rồi, không dùng để phá cổng được đâu 🍋', "Kumquat tea's out of ice today—can't use it on the gate 🍋"));
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(
          L(
            'Xiên bẩn nướng thơm phết — nhưng đừng nhìn xiên nữa, nhìn cọng tóc lơ lửng kia kìa! 🍢',
            'Smells delicious—but stop staring at the skewers and look at that floating hair! 🍢'
          )
        );
      });

      ctx.scene.hotspot('#chili-bottle').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(L('Thầy cạch tương ớt từ mấy màn trước rồi 🌶️', 'The Principal swore off chili sauce a few levels ago 🌶️'));
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood('troll', L('Thôi trốn vô Quán Net cày MOBA đỡ vậy... 🤡🎮', 'Might as well ditch class and grind MOBA at the Cyber Cafe... 🤡🎮'));
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 900 });
          await teo.fadeOut(350);
          ctx.lose(
            L('🎮 CÚP HỌC ĐI NET!', '🎮 SKIPPED SCHOOL FOR CYBER CAFE!'),
            L(
              'Hôm nay Thứ 4 chứ có phải Chủ Nhật như Màn 33 đâu mà trốn vô Quán Net! Bị Thầy Hiệu Trưởng báo phụ huynh rồi 🤡',
              "It's Wednesday, not Sunday like Level 33! You got caught ditching and reported to your parents 🤡"
            )
          );
        });
      });

      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(L('Nhà sách không có bán thuốc mọc tóc đâu nha 📚', "The bookstore doesn't sell hair-growth tonic 📚"));
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(L('Máy photo không in ra tóc giả được đâu!', "A photocopier can't print out a wig!"));
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        switchBtn.className = 'is-right is-street-return';
        switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to Gate');
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = 'is-left';
        switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        wireFrontScene();
      }
    });

    wireFrontScene();
  }
};
