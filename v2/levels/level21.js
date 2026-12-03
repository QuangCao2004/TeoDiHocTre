export const level21 = {
  id: 'level_21',
  category: 'craft',
  title: {
    vi: 'Màn 21: Chép Phạt Thần Tốc',
    en: 'Level 21: Speedrun Penalty Lines'
  },
  hint: {
    vi: 'Trễ 7h10! Thầy bắt chép phạt đủ 100 tờ mới cho vô... làm sao viết cho kịp đây?',
    en: '7:10 AM! The Principal demands 100 penalty sheets before letting you in... how on earth can you finish in time?'
  },
  hints: [
    {
      vi: 'Ở Cổng Trường không có giấy đâu, thử bấm nút "⬅️ Phố Cổng Trường" bên tay trái để dạo phố kiếm cách! Nhưng coi chừng bẫy Cybernet và Xiên Que nhé.',
      en: 'There is no paper at the School Gate—click "⬅️ School Street" on the left to explore! Watch out for the Cybernet and Skewer traps.'
    },
    {
      vi: 'Vào Nhà Sách Tri Thức lấy 1 Tờ Chép Phạt mẫu, nhưng nộp 1 tờ là Thầy đuổi ngay! Ngay cạnh bên có tiệm PHOTO - IN ẤN CÔ BA đấy...',
      en: 'Grab 1 sample Penalty Sheet at Tri Thức Bookstore, though handing in just 1 sheet will get you kicked out! Right next door is Ms. Ba\'s Copy Shop...'
    },
    {
      text: {
        vi: '1) Bấm "⬅️ Phố Cổng Trường" bên tay trái.\n2) Bấm kệ Nhà Sách Tri Thức để viết Tờ Chép Phạt (x1).\n3) Chọn Tờ Chép Phạt (x1) rồi bấm vào Máy Photocopy ở tiệm Cô Ba để nhân bản thành x100!\n4) Bấm "➡️ Về Cổng Trường" rồi đưa Chép Phạt (x100) cho Thầy Hiệu Trưởng!',
        en: '1) Click "⬅️ School Street" on the left.\n2) Click the Tri Thức Bookstore shelves to write 1 Penalty Sheet (x1).\n3) Select Penalty Sheet (x1) and click the Photocopier at Ms. Ba\'s shop to clone x100!\n4) Click "➡️ Back to School Gate" and hand Penalty Lines (x100) to The Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.copied100) {
          if (!s.tookOneSheet) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
            }
            return [{ el: '#stationery-shelves', label: ctx.L('2️⃣ Lấy Tờ Chép Phạt (x1)', '2️⃣ Get Penalty Sheet (x1)') }];
          }
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Sang Phố Cổng Trường', '3️⃣ Go to School Street') }];
          }
          if (ctx.inventory.getSelected()?.id !== 'chep_phat_1') {
            return [{ selector: '.tk-inv-slot[data-item-id="chep_phat_1"]', label: ctx.L('3️⃣ Chọn Tờ Chép Phạt (x1)', '3️⃣ Select Penalty Sheet (x1)') }];
          }
          return [{ el: '#photocopier', label: ctx.L('3️⃣ Photo nhân bản x100!', '3️⃣ Photocopy x100!') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Về Cổng Trường', '4️⃣ Back to School Gate') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'chep_phat_100') {
          return [{ selector: '.tk-inv-slot[data-item-id="chep_phat_100"]', label: ctx.L('4️⃣ Chọn Chép Phạt (x100)', '4️⃣ Select Penalty Lines (x100)') }];
        }
        return [{ el: ctx.actor('principal')?.el, label: ctx.L('4️⃣ Nộp cho Thầy!', '4️⃣ Hand to The Principal!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Học kỳ 2 rồi... tui vẫn ngồi chốt gác cổng vô tri.',
        en: 'Semester 2 already... and I\'m still sitting in this booth being blissfully clueless.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '7h10 rồi! Thầy bắt chép phạt đủ 100 tờ mới cho vô... viết tay tới tối à?! 😭',
        en: 'It\'s 7:10! The Principal wants 100 penalty sheets before letting me in... writing by hand will take till midnight?! 😭'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Đi trễ 10 phút! Chép phạt đủ 100 tờ "Em hứa không đi trễ nữa" thầy mới mở cổng!',
        en: '10 minutes late! Write 100 sheets of "I promise not to be late again" before I open this gate!'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let tookOneSheet = false;
    let copied100 = false;
    let tookSkewer = false;
    let tookTea = false;

    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    vendor.setVisible(false);

    const vendorLines = [
      L('Xiên bẩn 5k, trà tắc 10k... cô chỉ đứng bán vô tri thôi nha con 🍢', '5k skewers, 10k kumquat tea... I\'m just vibing and selling snacks here, kiddo 🍢'),
      L('Chép phạt 100 tờ hả? Hồi đi học cô toàn cúp tiết nên không rành...', '100 penalty sheets? Back in school I skipped every class so don\'t ask me...'),
      L('Kế bên có máy Photo Cô Ba kìa, còn hỏi cô thì cô chỉ biết xiên cá viên thôi.', 'Ms. Ba\'s Copy Shop is right next door—I only know how to skewer fishballs.'),
      L('Đừng xin tương ớt nữa, bữa trước ông Hiệu trưởng ăn xong chạy mất dép rồi 🌶️', 'Stop asking for chili sauce—last time The Principal ate it, he sprinted off without his shoes 🌶️')
    ];
    let vendorIdx = 0;
    vendor.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        vendor.say(vendorLines[vendorIdx]);
        vendorIdx = (vendorIdx + 1) % vendorLines.length;
      },
      { allowWithItem: true }
    );
    vendor.onWrongItem(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      vendor.say(L('Đừng đưa cô cái đó, cô chỉ đứng bán xiên que vô tri thôi...', 'Don\'t hand me that, I\'m just a clueless street skewer vendor...'));
    });

    ctx.state.getHintState = () => ({ currentScene, tookOneSheet, copied100 });

    ctx.scene.setState('gateOpen', false);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);
    hud.setBadge(L('⏰ 07:10 (TRỄ!)', '⏰ 07:10 (LATE!)'), { variant: 'danger', date: L('Thứ 2, 03/02/20XX', 'Mon, 03/02/20XX') });

    // Bác Bảo Vệ luôn ngồi ở chốt cổng trường — cho manh mối về Phố Cổng Trường bên trái
    const guardLines = [
      L('Bên trái có Phố Cổng Trường mới mở á, ra đó kiếm cách coi...', 'School Street just opened on the left—go check there for ideas...'),
      L('Nghe đồn tiệm Photo Cô Ba in nhanh như điện, đỡ mỏi tay 🤡', 'Word is Ms. Ba\'s Copy Shop prints faster than lightning, saves your wrist 🤡'),
      L('Đừng có chui vô Cybernet Hỏa Long nha em, vô đó là quên giờ học luôn đó.', 'Don\'t wander into Hỏa Long Cybernet, kiddo—you\'ll forget school exists.')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front') return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    guard.onUse(
      'chep_phat_1',
      () => {
        if (currentScene !== 'front') return false;
        guard.say(L('Tui viết chữ xấu như gà bới, mang qua Photo Cô Ba bên phố cho lẹ đi em...', 'My handwriting looks like chicken scratch—take it to Ms. Ba\'s Copy Shop on the street...'));
        return false;
      },
      { consume: false }
    );

    guard.onWrongItem(() => {
      if (currentScene !== 'front') return;
      guard.say(L('Đừng đưa tui mấy thứ này, tui chỉ gác cổng vô tri thôi...', 'Don\'t give me this stuff, I\'m just the clueless gate guard...'));
    });

    teo.onClick(() => {
      if (ctx.isFinished()) return;
      if (copied100) {
        teo.say(
          currentScene === 'front'
            ? L('Chọn Chép Phạt (x100) rồi đưa cho Thầy Hiệu Trưởng kìa!', 'Select Penalty Lines (x100) and hand them to The Principal!')
            : L('Photo đủ 100 tờ rồi, bấm "➡️ Về Cổng Trường" nộp cho Thầy thôi!', 'Copied all 100 sheets! Click "➡️ Back to School Gate" to turn them in!')
        );
      } else if (tookOneSheet) {
        teo.say(L('Có 1 tờ mẫu rồi, mang tới Máy Photocopy ở tiệm Cô Ba để nhân bản x100!', 'Got 1 sample sheet—bring it to the Photocopier at Ms. Ba\'s shop to duplicate x100!'));
      } else {
        teo.say(L('Bấm "⬅️ Phố Cổng Trường" bên tay trái để tìm cách làm 100 tờ chép phạt!', 'Click "⬅️ School Street" on the left to figure out how to get 100 penalty sheets!'));
      }
    });

    teo.onWrongItem(() => {
      if (ctx.isFinished()) return;
      teo.say(L('Tèo cầm làm gì, xem đưa cho Thầy hay bỏ vô máy Photo kìa!', 'Why give it to me? Try giving it to The Principal or the Photocopier!'));
    });

    // Nút chuyển map: Ở Cổng Trường nằm bên TRÁI UI -> sang Phố Cổng Trường; ở Phố nằm bên PHẢI -> về Cổng Trường
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    // Tương tác với Thầy Hiệu Trưởng (gắn 1 lần trên actor)
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      principal.setMood('rage', L('Tay không mà đòi vô?! Chép đủ 100 tờ rồi nói chuyện!', 'Empty-handed and expecting to get in?! Come back with 100 sheets!'));
      teo.setMood('cry', L('100 tờ viết tay gãy cổ tay luôn thầy ơi 😭', 'Writing 100 sheets by hand will break my wrist, sir 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('📝 CHƯA CHÉP ĐỦ 100 TỜ!', '📝 NOT ENOUGH PENALTY SHEETS!'),
          L('Thầy bắt chép phạt 100 tờ mà đi tay không tới xin vào — bị đuổi thẳng cổ 🤡', 'The Principal asked for 100 penalty sheets and you showed up empty-handed — kicked straight out 🤡')
        );
      });
    });

    principal.onUse('chep_phat_1', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', L('Mới có ĐÚNG 1 TỜ mà dám nộp cho thầy hả?! Láo quá!!', 'You brought LITERALLY 1 SHEET?! How dare you!!'));
      teo.setMood('cry', L('Á thầy đếm kỹ quá em tưởng thầy không để ý 😭', 'Ugh, you actually counted them—I thought you wouldn\'t notice 😭'));
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('📄 MỚI CÓ 1 TỜ À?!', '📄 ONLY ONE SHEET?!'),
          L('Nộp đúng 1 tờ thay cho 100 tờ — khôn như em quê thầy đầy 🤡', 'Turning in 1 sheet instead of 100 — nice try, genius 🤡')
        );
      });
    });

    principal.onUse('xien_que', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', L('Màn 18 thầy ăn xiên bẩn xong chạy vào WC rồi! Đừng hòng lừa thầy nữa!!', 'I already sprinted to the restroom after eating skewers in Level 18! Not falling for that again!!'));
      teo.setMood('cry', L('Á thầy nhớ thù dai quá vậy 😭🍢', 'Whoa, you really hold a grudge 😭🍢'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('🍢 THẦY RÚT KINH NGHIỆM RỒI!', '🍢 FOOL ME ONCE!'),
          L('Mang Xiên Que tới hối lộ Hiệu Trưởng sau sự cố Màn 18 — Thầy tỉnh rồi nha em 🤡', 'Trying to bribe The Principal with skewers after the Level 18 incident — he\'s too smart for that now 🤡')
        );
      });
    });

    principal.onUse('tra_tac', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', L('Từ vụ Trà Đá Màn 4 thầy cạch đồ uống cổng trường rồi! Đi chép phạt ngay!!', 'Ever since the Level 4 Iced Tea incident, I\'m done with street drinks! Go write your lines!!'));
      teo.setMood('cry', L('Ôi trauma trà đá của thầy vẫn còn nguyên 😭🧋', 'Oh no, your iced tea trauma is still fresh 😭🧋'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('🧋 THẦY VẪN ÁM ẢNH TRÀ ĐÁ!', '🧋 STILL TRAUMATIZED BY TEA!'),
          L('Mời Trà Tắc giữa lúc đang bị phạt chép 100 tờ — bị Thầy nghi đầu độc tập 2 🤡', 'Offering Kumquat Tea during a 100-sheet detention — he thinks it\'s Poisoning Part 2 🤡')
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Nộp Xấp Chép Phạt (x100) từ máy photo Cô Ba!
    principal.onUse('chep_phat_100', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', L('Dạ đủ 100 tờ chép phạt ngay ngắn thẳng hàng rồi ạ! 📚✨', 'Here you go—100 neatly aligned penalty sheets, sir! 📚✨'));
        principal.setMood(
          'dizzy',
          L('Ủa mới mấy phút mà chép xong 100 tờ rồi hả?! Khoan... sao nét chữ trăm tờ giống y đúc từng pixel vậy?!', 'Wait—you finished 100 sheets in just a few minutes?! Hold on... why is every single pixel identical across all 100 pages?!')
        );
        await ctx.wait(1500);

        ctx.scene.setState('gateOpen', true);
        principal.setMood(
          'troll',
          L('Thôi thầy lỡ hứa đủ 100 tờ thì cho vào... lần sau thầy bắt viết bằng mực tàng hình!', 'Fine, I promised 100 sheets gets you in... next time I\'m making you use invisible ink!')
        );
        await ctx.wait(700);

        await teo.moveTo({ left: '76%', duration: 1650 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(650);

        ctx.win(
          L('🎉 QUA MÀN 21!', '🎉 LEVEL 21 CLEARED!'),
          L('Viết đúng 1 tờ mẫu ở Nhà Sách Tri Thức rồi mang sang Photo Cô Ba nhân bản x100 — đúng chuẩn học sinh hệ Ctrl+C / Ctrl+V 🤡📄', 'Wrote 1 master sheet at Tri Thức Bookstore and cloned it x100 at Ms. Ba\'s Copy Shop — certified Ctrl+C / Ctrl+V student 🤡📄')
        );
      });
    });

    function wireFrontScene() {
      guard.setVisible(true);
      principal.setVisible(true);
      vendor.setVisible(false);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });

      const triggerGateTrap = () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', L('Á á sang Part 2 rồi mà cổng vẫn 220V!! ⚡', 'Ow! It\'s Part 2 already and the gate is STILL 220V!! ⚡'));
        ctx.run(async () => {
          await ctx.wait(650);
          ctx.lose(
            L('⚡ CỔNG VẪN GIẬT NHƯ PART 1!', '⚡ STILL 220V LIKE PART 1!'),
            L('Qua 20 màn rồi mà vẫn chưa chừa thói sờ vào cổng khóa điện hả Tèo 🤡', '20 levels later and you STILL haven\'t learned not to touch the electric gate, Tèo 🤡')
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      teo.setPos({ left: '47.5%', bottom: '12%', zIndex: 10 });

      // 1. Cybernet Hỏa Long — Bẫy nghiện game!
      ctx.scene.hotspot('#net-glass-door').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          ctx.finish();
          teo.setMood(
            'troll',
            L('Cửa ghi ĐẨY mà phải kéo mới mở... ôi máy lạnh 16°C mát quá, làm 1 ván rồi đi học!! 🎮', 'Sign says PUSH yet you have to pull... ooh 16°C AC feels heavenly, just one quick match before class!! 🎮')
          );
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 1050 });
            await teo.fadeOut(450);
            await ctx.wait(450);
            ctx.lose(
              L('🎮 NGHIỆN CYBERNET HỎA LONG!', '🎮 CYBERNET ADDICTION!'),
              L('Định vào Cybernet gõ Word chép phạt, ai dè thấy ghế gamer + mì tôm trứng thơm quá ngồi cày rank tới chiều luôn 🤡', 'Meant to type penalty lines in Word, ended up grinding ranked till sunset with gaming chairs and instant noodles 🤡')
            );
          });
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#net-led-sign').onClick(
        () => teo.say(L('Cybernet Hỏa Long 5k/h... nhịn đi Tèo ơi, đang trễ học rồi!', 'Hỏa Long Cybernet 5k/hr... resist the urge Tèo, you\'re already late!')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#net-ac-unit').onClick(
        () => teo.say(L('Cục nóng điều hòa phà hơi nóng hầm hập, không dùng chép phạt được đâu!', 'That AC condenser is blasting hot air—can\'t write penalty lines with it!')),
        { allowWithItem: true }
      );

      // 2. Nhà Sách Tri Thức — Lấy 1 Tờ Chép Phạt mẫu
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (copied100) {
            teo.say(L('Có đủ 100 tờ rồi, quay về Cổng Trường nộp Thầy thôi! 📚', 'Got all 100 sheets—let\'s head back to the School Gate and hand them in! 📚'));
            return;
          }
          if (tookOneSheet) {
            teo.say(L('Viết 1 tờ đã mỏi nhừ tay rồi... thử mang qua tiệm Photo ngay kế bên xem! 🖨️', 'Writing just 1 sheet wore my hand out... try bringing it to the Copy Shop right next door! 🖨️'));
            return;
          }
          tookOneSheet = true;
          inventory.add({
            id: 'chep_phat_1',
            name: L('Chép Phạt (x1)', 'Penalty Sheet (x1)'),
            icon: '📄',
            desc: L('Mới viết được đúng 1 tờ "Em hứa không đi trễ nữa"', 'Just 1 lonely sheet of "I promise not to be late again"')
          });
          teo.setMood('confused', L('Viết xong 1 tờ mẫu rồi! Còn 99 tờ nữa ai viết cho nổi đây... 🤔', 'Finished 1 sample sheet! Who on earth is gonna write the other 99... 🤔'));
        },
        { allowWithItem: true }
      );

      // 3. Tiệm Photo - In Ấn Cô Ba — ĐÁP ÁN NHÂN BẢN 100 TỜ!
      const photocopier = ctx.scene.hotspot('#photocopier');
      photocopier.onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (copied100) {
            teo.say(L('Photo xong 100 tờ rồi! Bấm "➡️ Về Cổng Trường" đem nộp cho Thầy thôi! 📚', 'Copied 100 sheets! Click "➡️ Back to School Gate" to turn them in! 📚'));
          } else if (tookOneSheet) {
            teo.say(L('Chọn "Chép Phạt (x1)" trong túi đồ rồi bấm vào máy Photo để nhân bản! 🖨️', 'Select "Penalty Sheet (x1)" in your inventory and click the Photocopier to clone it! 🖨️'));
          } else {
            teo.say(L('Máy photocopy siêu tốc của Cô Ba! Phải có ít nhất 1 tờ mẫu mới photo được 📄', 'Ms. Ba\'s turbo photocopier! You need at least 1 sample sheet to copy first 📄'));
          }
        },
        { allowWithItem: true }
      );

      photocopier.onUse('chep_phat_1', () => {
        if (currentScene !== 'street' || ctx.isFinished() || copied100) return false;
        copied100 = true;
        ctx.scene.setState('copierRunning', true);
        sfx.combine();

        inventory.add({
          id: 'chep_phat_100',
          name: L('Chép Phạt (x100)', 'Penalty Lines (x100)'),
          icon: '📚',
          desc: L('100 tờ chép phạt giống nhau y đúc từng dấu chấm phẩy', '100 penalty sheets identical down to every single comma')
        });
        teo.setMood('troll', L('Bấm x100 bản... RẸT RẸT RẸT!! Xong 100 tờ trong 2 giây 🖨️🤡', 'Punch in x100 copies... BRRRRT!! 100 sheets done in 2 seconds 🖨️🤡'));

        ctx.run(async () => {
          await ctx.wait(1700);
          if (!ctx.isFinished() && currentScene === 'street') {
            ctx.scene.setState('copierRunning', false);
          }
        });
      });

      // 4. Xe đẩy Xiên Que & Trà Tắc — Bẫy đồ ăn Part 1
      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookSkewer) {
            teo.say(L('Lấy 1 xiên que rồi, đủ rồi!', 'Already grabbed 1 skewer, that\'s enough!'));
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: L('Xiên Que 5k', '5k Street Skewer'),
            icon: '🍢',
            desc: L('Xiên cá viên chiên vàng ruộm — hối lộ Thầy được không ta?', 'Golden fried fishball skewer — can we bribe The Principal with this?')
          });
          teo.say(L('Mua được xiên que 5k... hay đem dụ Thầy cho khỏi chép phạt nhỉ? 🍢', 'Bought a 5k skewer... maybe I can bribe The Principal to skip the lines? 🍢'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookTea) {
            teo.say(L('Cầm 1 ly trà tắc là đủ nặng tay rồi!', 'One cup of kumquat tea is plenty to carry!'));
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: L('Trà Tắc 10k', '10k Kumquat Tea'),
            icon: '🧋',
            desc: L('Ly trà tắc mát lạnh giải nhiệt cổng trường', 'Refreshing iced kumquat tea from outside the gate')
          });
          teo.say(L('Làm ly trà tắc 10k! Thầy đứng nắng chắc khát lắm đây 🧋', 'Grabbed a 10k kumquat tea! The Principal must be thirsty standing in the sun 🧋'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => teo.say(L('Chai tương ớt huyền thoại... thôi màn này đừng chơi trò đau bụng nữa 🌶️', 'The legendary chili sauce bottle... let\'s skip the stomachache prank this level 🌶️')),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#red-stool').onClick(
        () => teo.say(L('Ghế nhựa đỏ vỉa hè — ngồi xuống là hết muốn vô lớp luôn 🪑', 'Classic red plastic sidewalk stool — sit down and you\'ll never want to go to class 🪑')),
        { allowWithItem: true }
      );
    }

    wireFrontScene();

    // Chuyển qua lại Cổng Trường <-> Phố Cổng Trường (bên tay trái UI)
    ctx.on(switchBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      sfx.click();
      currentScene = currentScene === 'front' ? 'street' : 'front';

      if (currentScene === 'street') {
        ctx.setScene('school_street');
        ctx.scene.setState('copierRunning', false);
        switchBtn.classList.remove('is-left');
        switchBtn.classList.add('is-street-return');
        switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to School Gate');
        wireStreetScene();
        teo.setMood(
          'confused',
          copied100
            ? L('Photo xong rồi, về Cổng Trường nộp Thầy thôi!', 'Copies are done! Back to the School Gate to submit!')
            : L('Phố Cổng Trường đông vui ghê! Cybernet, Tiệm Photo, Nhà Sách, Xiên Que đủ cả 👀', 'School Street is lively! Cybernet, Copy Shop, Bookstore, Street Skewers—everything\'s here 👀')
        );
      } else {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', false);
        switchBtn.classList.remove('is-street-return');
        switchBtn.classList.add('is-left');
        switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        wireFrontScene();
        teo.setMood(
          copied100 ? 'troll' : 'confused',
          copied100
            ? L('Đủ 100 tờ rồi, đưa cho Thầy Hiệu Trưởng thôi! 📚🤡', 'Got all 100 sheets—time to hand them to The Principal! 📚🤡')
            : L('Quay lại Cổng Trường rồi!', 'Back at the School Gate!')
        );
      }
    });
  }
};
