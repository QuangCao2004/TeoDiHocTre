export const level18 = {
  id: 'level_18',
  category: 'craft',
  title: {
    vi: 'Màn 18: Gánh Hàng Rong Sáng Sớm',
    en: 'Level 18: Early Morning Street Food'
  },
  hint: {
    vi: '06:50 sớm quá! Kiếm món gì từ Cô Bán Hàng Rong làm Thầy đau bụng chạy vào WC?',
    en: '06:50 is super early! Get something from the Street Vendor to give The Principal a stomachache straight to the restroom?'
  },
  hints: [
    {
      vi: 'Lấy Xiên Bẩn từ Cô Bán Hàng Rong, nhưng chỉ có 1 que để ghép sốt đúng 1 lần! Chọn nhầm Tương Đen hay Tương Cà là Thầy ăn ngon lành luôn đó.',
      en: 'Grab the Street Skewers from the Vendor, but you only get 1 skewer to combine once! Pick Hoisin Sauce or Ketchup and The Principal will enjoy it!'
    },
    {
      vi: 'Thử lục Thùng Rác xanh để tìm chai Tương Ớt hết hạn từ năm 2010! Sau đó ghép trực tiếp Tương Ớt 2010 với Xiên Bẩn ngay trong túi đồ.',
      en: 'Search the green Trash Can for a bottle of Chili Sauce expired since 2010! Then combine 2010 Chili Sauce with the Street Skewers right inside your bag.'
    },
    {
      text: {
        vi: '1) Bấm Cô Bán Hàng Rong lấy Xiên Bẩn.\n2) Bấm Thùng Rác lấy Tương Ớt 2010 🌶️.\n3) Trong túi đồ, chọn Tương Ớt 2010 rồi bấm ghép với Xiên Bẩn để tạo Xiên Địa Ngục 🔥.\n4) Đưa Xiên Địa Ngục cho Thầy!',
        en: '1) Click the Street Vendor to get Street Skewers.\n2) Click the Trash Can to grab 2010 Chili Sauce 🌶️.\n3) In your bag, select 2010 Chili Sauce and combine it with Street Skewers to craft Hellfire Skewers 🔥.\n4) Give Hellfire Skewers to The Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.tookSkewers) {
          return [{ el: s.vendorEl, label: ctx.L('1️⃣ Lấy Xiên Bẩn', '1️⃣ Get Street Skewers') }];
        }
        if (!s.tookChili) {
          return [{ el: '#trash-can', label: ctx.L('2️⃣ Lấy Tương Ớt 2010', '2️⃣ Grab 2010 Chili Sauce') }];
        }
        if (!ctx.inventory.has('xien_dia_nguc')) {
          if (ctx.inventory.has('xien_ban') && ctx.inventory.has('tuong_ot')) {
            if (ctx.inventory.getSelected()?.id === 'tuong_ot') {
              return [{ selector: '.tk-inv-slot[data-item-id="xien_ban"]', label: ctx.L('3️⃣ Ghép với Xiên Bẩn!', '3️⃣ Combine with Skewers!') }];
            }
            return [{ selector: '.tk-inv-slot[data-item-id="tuong_ot"]', label: ctx.L('3️⃣ Chọn Tương Ớt 2010', '3️⃣ Select 2010 Chili Sauce') }];
          }
          return [];
        }
        if (ctx.inventory.getSelected()?.id === 'xien_dia_nguc') {
          return [{ el: ctx.actor('principal')?.el, label: ctx.L('4️⃣ Mời Thầy ăn!', '4️⃣ Treat The Principal!') }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="xien_dia_nguc"]', label: ctx.L('4️⃣ Chọn Xiên Địa Ngục', '4️⃣ Select Hellfire Skewers') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Sáng sớm thơm mùi xiên bẩn ghê... mà tui vô tri.',
        en: 'Smells like morning street skewers... not that I care.'
      }
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: {
        vi: 'Cổng mở cho người khác thôi! Riêng Tèo thì đứng ngoài đó, thầy thù dai lắm!',
        en: 'Gate\'s open for everyone else! You stay outside, Tèo — I hold a grudge!'
      }
    },
    teo: {
      left: '15%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng mở mà Thầy thù dai chặn riêng mình... làm sao cho Thầy đau bụng chạy đi ta? 🤔',
        en: 'Gate\'s open, yet The Principal is personally blocking me... how do I send him running to the bathroom? 🤔'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let tookSkewers = false;
    let tookChili = false;
    let tookKetchup = false;
    let spicedUp = false;

    // Buổi sáng sớm (06:50), cổng MỞ SẴN nhưng Thầy thù dai chỉ chặn riêng Tèo!
    scene.setState('gateOpen', true);
    guard.setState('outsideMode', false).setState('hasBread', false);
    hud.setBadge(L('⏰ 06:50 (SỚM!)', '⏰ 06:50 (EARLY!)'), {
      variant: 'success',
      date: L('Thứ 6, 20/10/20XX', 'Fri, 20/10/20XX')
    });

    // Có sẵn Tương Đen trong túi đồ để đánh lạc hướng!
    inventory.add({
      id: 'tuong_den',
      name: L('Tương Đen', 'Hoisin Sauce'),
      icon: '🖤',
      desc: L(
        'Chai tương đen ngọt lịm có sẵn trong cặp Tèo',
        'A sweet bottle of hoisin sauce already in Tèo\'s backpack'
      )
    });

    // Tạo Cô Bán Hàng Rong + 2 Học Sinh đứng ăn sáng (đứng gọn trên vỉa hè, cách xa bó vỉa)
    const vendor = ctx.spawn('street_vendor', {
      left: '35%',
      bottom: '14%',
      zIndex: 10,
      width: 'clamp(115px, 11.5vw, 162px)',
      height: 'clamp(146px, 14.6vw, 206px)'
    });
    ctx.state.getHintState = () => ({ tookSkewers, tookChili, spicedUp, vendorEl: vendor.el });
    const maleStudent = ctx.spawn('male_student', {
      left: '26%',
      bottom: '12%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: L('Xiên bẩn cô bán ngon nhức nách!', 'Her street skewers slap so hard!')
    });
    const femaleStudent = ctx.spawn('female_student', {
      left: '48%',
      bottom: '12%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: L('Thiếu tương ớt siêu cay mới đúng bài 🌶️', 'Only thing missing is mega spicy chili sauce 🌶️')
    });

    // 1. Bấm Cô Bán Hàng Rong -> Lấy Xiên Bẩn thường
    vendor.onClick(
      () => {
        if (tookSkewers) {
          vendor.say(
            spicedUp
              ? L(
                  'Xiên đó trộn sốt rồi, cô hết xiên khác rồi nha con!',
                  'You already sauced that skewer, I\'m out of spares!'
                )
              : L(
                  'Cô chỉ còn đúng 1 xiên đó thôi, tự ghép với đúng loại sốt trong túi đồ nha!',
                  'I only had that 1 skewer left — combine it with the right sauce in your bag!'
                )
          );
          return;
        }
        tookSkewers = true;
        inventory.add({
          id: 'xien_ban',
          name: L('Xiên Bẩn', 'Street Skewers'),
          icon: '🍢',
          desc: L(
            'Xiên bẩn nóng hổi (chỉ ghép được với 1 loại sốt trong túi!)',
            'Piping hot street skewers (can only combine with 1 sauce in your bag!)'
          )
        });
        vendor.say(
          L(
            'Xiên bẩn đây con! Chỉ có 1 que thôi, tự chọn sốt ghép trong túi đồ nha~',
            'Here are your street skewers! Last stick I\'ve got, mix your sauce in your bag~'
          )
        );
        teo.say(
          L(
            'Xin được que Xiên Bẩn rồi! Chọn sốt ghép với Xiên Bẩn trong túi đồ xem sao 🍢',
            'Got the Street Skewers! Let\'s pick a sauce to mix in my bag 🍢'
          )
        );
      },
      { allowWithItem: true }
    );

    // 2a. Bấm Bụi cây -> Nhặt Tương Cà (mồi nhử!)
    const bushesHotspot = scene.hotspot('#foreground-bushes');
    bushesHotspot.onClick(
      () => {
        if (tookKetchup) return;
        tookKetchup = true;
        bushesHotspot.el?.classList.add('bush-rustle');
        ctx.run(async () => {
          await ctx.wait(420);
          bushesHotspot.el?.classList.remove('bush-rustle');
          inventory.add({
            id: 'tuong_ca',
            name: L('Tương Cà', 'Ketchup'),
            icon: '🍅',
            desc: L(
              'Chai tương cà chua ngọt nhặt trong bụi cây',
              'Sweet and tangy ketchup found in the bushes'
            )
          });
          teo.say(
            L(
              'Ối! Nhặt được chai Tương Cà trong bụi cây nè 🍅',
              'Ooh! Found a bottle of Ketchup in the bushes 🍅'
            )
          );
        });
      },
      { allowWithItem: true }
    );

    // 2b. Bấm Thùng rác xanh -> Nhặt Tương Ớt Quá Hạn (Đáp án!)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (tookChili) return;
        tookChili = true;
        inventory.add({
          id: 'tuong_ot',
          name: L('Tương Ớt 2010', '2010 Chili Sauce'),
          icon: '🌶️',
          desc: L(
            'Chai tương ớt hết hạn từ năm 2010',
            'A bottle of chili sauce expired since 2010'
          )
        });
        teo.say(
          L(
            'Ối! Nhặt được chai Tương Ớt hết hạn từ năm 2010 trong thùng rác 🌶️',
            'Whoa! Found a bottle of 2010 expired Chili Sauce in the trash can 🌶️'
          )
        );
      },
      { allowWithItem: true }
    );

    // 3. Công thức ghép đồ trong túi: Xiên Bẩn + 1 loại sốt (chỉ ghép được ĐÚNG 1 LẦN vì Xiên Bẩn bị tiêu hao!)
    const SAUCES = {
      tuong_den: {
        resultId: 'xien_tuong_den',
        name: L('Xiên Tương Đen', 'Hoisin Skewers'),
        icon: '🍡',
        desc: L('Xiên bẩn tẩm tương đen ngọt lịm', 'Street skewers glazed in sweet hoisin sauce'),
        teoSay: L(
          'Ghép thành Xiên Tương Đen thơm quá... nhưng liệu thầy có đau bụng không ta? 🍡',
          'Made tasty Hoisin Skewers... wait, will this even upset his stomach? 🍡'
        )
      },
      tuong_ca: {
        resultId: 'xien_tuong_ca',
        name: L('Xiên Tương Cà', 'Ketchup Skewers'),
        icon: '🍢',
        desc: L('Xiên bẩn tẩm tương cà bổ dưỡng', 'Street skewers drizzled with nutritious ketchup'),
        teoSay: L(
          'Ghép thành Xiên Tương Cà đẹp mắt ghê... đem mời Thầy thử xem 🍢',
          'Made nice Ketchup Skewers... let\'s offer them to The Principal 🍢'
        )
      },
      tuong_ot: {
        resultId: 'xien_dia_nguc',
        name: L('Xiên Địa Ngục', 'Hellfire Skewers'),
        icon: '🔥',
        desc: L(
          'Xiên bẩn tẩm tương ớt hết hạn 2010 — uy lực cực mạnh!',
          'Street skewers coated in 2010 expired chili sauce — lethal potency!'
        ),
        teoSay: L(
          'Ghép được Xiên Địa Ngục rồi! Mời Thầy Hiệu Trưởng thưởng thức thôi 🔥🤡',
          'Crafted Hellfire Skewers! Time to treat The Principal 🔥🤡'
        )
      }
    };

    Object.entries(SAUCES).forEach(([sauceId, cfg]) => {
      inventory.registerRecipe(
        'xien_ban',
        sauceId,
        {
          id: cfg.resultId,
          name: cfg.name,
          icon: cfg.icon,
          desc: cfg.desc
        },
        () => {
          spicedUp = true;
          if (cfg.resultId === 'xien_dia_nguc') {
            teo.setMood('troll', cfg.teoSay);
          } else {
            teo.say(cfg.teoSay);
          }
        }
      );
    });

    vendor.onUse(
      ['tuong_den', 'tuong_ca', 'tuong_ot'],
      () => {
        if (!tookSkewers) {
          vendor.say(
            L(
              'Con bấm cô lấy Xiên Bẩn trước đi rồi tự ghép sốt trong túi đồ nha!',
              'Click me to grab the Street Skewers first, then mix the sauce in your bag!'
            )
          );
        } else if (inventory.has('xien_ban')) {
          vendor.say(
            L(
              'Cô đưa xiên rồi đó, con bấm chọn sốt rồi bấm ghép thẳng với Xiên Bẩn trong túi đồ đi! 🎒',
              'I already gave you the skewers — select the sauce and combine it with the skewers in your bag! 🎒'
            )
          );
        } else {
          vendor.say(
            L(
              'Con trộn sốt xong rồi mà, cô hết xiên khác rồi nha con!',
              'You already sauced your skewer, I don\'t have any more!'
            )
          );
        }
        return false;
      },
      { consume: false }
    );

    vendor.onWrongItem(() => {
      vendor.say(
        L(
          'Xiên cô phát rồi nha, con tự ghép trong túi đồ hoặc đem mời Thầy thử xem~',
          'Already handed over the skewer — combine it in your bag or serve it to The Principal~'
        )
      );
    });

    // 4. Bẫy Troll: Cho Học sinh ăn Xiên thường / Tương Đen / Tương Cà -> mất đồ (Xiên Địa Ngục thì từ chối!)
    [maleStudent, femaleStudent].forEach(st => {
      st.onUse(['xien_ban', 'xien_tuong_den', 'xien_tuong_ca'], item => {
        ctx.finish();
        st.say(L('Ngon quá cảm ơn Tèo nha! (Ăn sạch bách)', 'So good, thanks Tèo! (Devours all of it)'));
        teo.setMood(
          'cry',
          L(
            'Ủa sao tụi bay ăn hết phần để dụ Thầy của tui rồi!! 😭',
            'Hey why did you eat the bait I saved for The Principal!! 😭'
          )
        );
        ctx.run(async () => {
          await ctx.wait(1050);
          ctx.lose(
            L('😋 BỊ BẠN ĂN MẤT TIÊU!', '😋 DEVOURED BY CLASSMATES!'),
            L(
              `Đưa ${item.name} cho bạn học ăn sạch bách luôn — hết đồ dụ Thầy rồi 🤡`,
              `Your classmates gobbled up the ${item.name} — nothing left for The Principal 🤡`
            )
          );
        });
      });

      st.onUse(
        'xien_dia_nguc',
        () => {
          st.say(
            L(
              'Á cay xé mỏ thế này ai dám ăn!! Đem cho Thầy đi Tèo ơi! 🔥',
              'Whoa that looks tongue-meltingly spicy!! Give it to The Principal instead! 🔥'
            )
          );
          return false;
        },
        { consume: false }
      );
    });

    // 4b. Bẫy Troll: Bác Bảo Vệ bụng thép -> ăn xiên nào cũng tỉnh bơ, mất đồ thua!
    guard.onUse(
      ['xien_ban', 'xien_tuong_den', 'xien_tuong_ca', 'xien_dia_nguc'],
      item => {
        ctx.finish();
        guard.say(
          L(
            'Ngoàm ngoàm... Cũng bình thường à, có cay gì đâu. (Bụng thép)',
            'Nom nom... Pretty mild, barely even spicy. (Iron Stomach)'
          )
        );
        teo.setMood(
          'cry',
          L(
            'Trời ơi!! Bụng bác làm bằng titan hay gì mà ăn hết trơn luôn vậy?! 😭',
            'OMG!! Is your stomach lined with titanium or something?! 😭'
          )
        );
        ctx.run(async () => {
          await ctx.wait(1100);
          ctx.lose(
            L('🛡️ DẠ DÀY THÉP KHÔNG GỈ!', '🛡️ STAINLESS-STEEL STOMACH!'),
            L(
              `Đưa ${item.name} cho Bác Bảo Vệ vô tri là bác xơi tái ngon lành luôn — hết đồ làm Thầy đau bụng rồi 🤡`,
              `The clueless Security Guard inhaled the ${item.name} without blinking — now you're out of ammo 🤡`
            )
          );
        });
      }
    );

    // 5. Bẫy Troll: Đưa Xiên thường / Tương Đen / Tương Cà cho Thầy -> Thầy ăn khen ngon!
    principal.onUse(['xien_ban', 'xien_tuong_den', 'xien_tuong_ca'], item => {
      ctx.finish();
      let principalLine = L(
        'Chà xiên bẩn thơm phết! Nhưng bụng thầy thép lắm, không sao đâu em 🤡',
        'Mmm tasty skewers! My stomach is solid steel though, nice try 🤡'
      );
      if (item.id === 'xien_tuong_den') {
        principalLine = L(
          'Chà xiên tương đen ngọt lịm luôn! Bụng thầy khỏe re nha em 🖤🤡',
          'Mmm sweet hoisin skewers! My stomach feels fantastic 🖤🤡'
        );
      } else if (item.id === 'xien_tuong_ca') {
        principalLine = L(
          'Tương cà nhiều vitamin C bổ lắm! Cảm ơn em nhưng vẫn đứng ngoài nhé 🍅🤡',
          'Ketchup has plenty of Vitamin C! Thanks, still staying outside though 🍅🤡'
        );
      }
      principal.setMood('troll', principalLine);
      teo.setMood(
        'cry',
        L(
          'Ủa sao thầy ăn xong mà bụng vẫn khỏe re vậy?! 😭',
          'Wait, how is his stomach totally fine after eating that?! 😭'
        )
      );
      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          L('🍢 BỤNG THẦY KHỎE QUÁ!', '🍢 PRINCIPAL HAS AN IRON GUT!'),
          L(
            `${item.name} ngon quá nên Thầy không hề đau bụng — chọn sai loại sốt rồi em ơi 🤡`,
            `${item.name} was too delicious — zero stomachache! Wrong sauce choice 🤡`
          )
        );
      });
    });

    // 6. Bẫy Troll: Đưa thẳng chai sốt cho Thầy -> Thầy nổi giận!
    principal.onUse(['tuong_den', 'tuong_ca', 'tuong_ot'], item => {
      ctx.finish();
      principal.setMood(
        'rage',
        L(
          `Đưa chai ${item.name} bắt thầy uống không hả?! Lên phòng hội đồng!!`,
          `Handing me straight ${item.name} to chug?! Straight to detention!!`
        )
      );
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(1000);
        ctx.lose(
          L('🌶️ AI LẠI UỐNG SỐT KHÔNG!', '🌶️ WHO DRINKS STRAIGHT SAUCE?!'),
          L(
            'Phải rưới sốt lên món gì ăn được cho Thầy khỏi nghi chứ em 🤡',
            'Put the sauce on actual food so The Principal won\'t suspect a thing 🤡'
          )
        );
      });
    });

    // 7. ĐÁP ÁN QUA MÀN: Đưa Xiên Địa Ngục cho Thầy Hiệu Trưởng!
    principal.onUse('xien_dia_nguc', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood(
          'troll',
          L(
            'Sáng sớm mời Thầy làm xiên nướng nóng hổi cho ấm bụng ạ 🔥🤡',
            'Good morning Principal, care for a piping hot skewer to warm your tummy? 🔥🤡'
          )
        );
        principal.setMood('troll', L('Chà thơm phức... măm măm...', 'Ooh smells amazing... nom nom...'));

        await ctx.wait(1350);
        principal.setMood(
          'dizzy',
          L(
            'KHOAN... SAO CAY XÉ RUỘT VẬY... ĐAU BỤNG QUÁ CỨU!! 🌋💨',
            'WAIT... WHY IS MY GUT ON FIRE... EMERGENCY BATHROOM RUN!! 🌋💨'
          )
        );
        scene.setState('gateOpen', true);
        await principal.moveTo({ left: '80%', duration: 1100 });
        await principal.fadeOut(800);

        teo.say(
          L(
            'Combo xiên bẩn + tương ớt 2010 uy tín thật! Em vào lớp đây 🤡',
            'Street skewers + 2010 chili sauce never fails! Off to class 🤡'
          )
        );
        await teo.moveTo({ left: '76%', duration: 1800 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          L('🎉 QUA MÀN 18!', '🎉 LEVEL 18 CLEARED!'),
          L(
            'Ghép Tương Ớt 2010 với Xiên Bẩn thành Xiên Địa Ngục tiễn Thầy vào WC — Tèo ung dung vào trường 🤡',
            'Combined 2010 Chili Sauce with Street Skewers into Hellfire Skewers and sent The Principal sprinting to the restroom 🤡'
          )
        );
      });
    });

    // 8. Bẫy: Đi thẳng vào cổng mở hoặc chạm Thầy khi không cầm đồ -> Bị Thầy thù dai tóm!
    const triggerCaught = () => {
      ctx.finish();
      principal.setMood(
        'rage',
        L(
          '06:50 cũng không cho vào! Thầy thù dai mấy màn trước lắm rồi!!',
          'Even at 06:50 you\'re barred! I\'m still mad about the last 17 levels!!'
        )
      );
      teo.setMood(
        'panic',
        L(
          'Á cổng mở mà thầy vẫn chỉ bắt riêng em!! 😭',
          'Aaaah the gate\'s wide open and he\'s ONLY blocking me!! 😭'
        )
      );
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('🤬 THẦY THÙ DAI QUÁ!', '🤬 ULTIMATE GRUDGE!'),
          L(
            'Cổng mở toang nhưng Thầy thù dai chặn riêng Tèo — phải làm Thầy đau bụng chạy vô WC mới qua được 🤡',
            'Gate\'s wide open, yet The Principal is personally camping Tèo — gotta send him running to the restroom first 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);
  }
};
