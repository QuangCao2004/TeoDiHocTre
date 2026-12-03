export const level18 = {
  id: 'level_18',
  title: 'Màn 18: Gánh Hàng Rong Sáng Sớm',
  hint: '06:50 sớm quá! Kiếm món gì từ Cô Bán Hàng Rong làm Thầy đau bụng chạy vào WC?',
  hints: [
    'Lấy Xiên Bẩn từ Cô Bán Hàng Rong, nhưng chỉ có 1 que để ghép sốt đúng 1 lần! Chọn nhầm Tương Đen hay Tương Cà là Thầy ăn ngon lành luôn đó.',
    'Thử lục Thùng Rác xanh để tìm chai Tương Ớt hết hạn từ năm 2010! Sau đó ghép trực tiếp Tương Ớt 2010 với Xiên Bẩn ngay trong túi đồ.',
    {
      text: '1) Bấm Cô Bán Hàng Rong lấy Xiên Bẩn.\n2) Bấm Thùng Rác lấy Tương Ớt 2010 🌶️.\n3) Trong túi đồ, chọn Tương Ớt 2010 rồi bấm ghép với Xiên Bẩn để tạo Xiên Địa Ngục 🔥.\n4) Đưa Xiên Địa Ngục cho Thầy!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.tookSkewers) {
          return [{ el: s.vendorEl, label: '1️⃣ Lấy Xiên Bẩn' }];
        }
        if (!s.tookChili) {
          return [{ el: '#trash-can', label: '2️⃣ Lấy Tương Ớt 2010' }];
        }
        if (!ctx.inventory.has('xien_dia_nguc')) {
          if (ctx.inventory.has('xien_ban') && ctx.inventory.has('tuong_ot')) {
            if (ctx.inventory.getSelected()?.id === 'tuong_ot') {
              return [{ selector: '.tk-inv-slot[data-item-id="xien_ban"]', label: '3️⃣ Ghép với Xiên Bẩn!' }];
            }
            return [{ selector: '.tk-inv-slot[data-item-id="tuong_ot"]', label: '3️⃣ Chọn Tương Ớt 2010' }];
          }
          return [];
        }
        if (ctx.inventory.getSelected()?.id === 'xien_dia_nguc') {
          return [{ el: ctx.actor('principal')?.el, label: '4️⃣ Mời Thầy ăn!' }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="xien_dia_nguc"]', label: '4️⃣ Chọn Xiên Địa Ngục' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Sáng sớm thơm mùi xiên bẩn ghê... mà tui vô tri.'
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: 'Cổng mở cho người khác thôi! Riêng Tèo thì đứng ngoài đó, thầy thù dai lắm!'
    },
    teo: {
      left: '15%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Cổng mở mà Thầy thù dai chặn riêng mình... làm sao cho Thầy đau bụng chạy đi ta? 🤔'
    }
  },

  setup(ctx) {
    const { scene, hud, inventory } = ctx;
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
    hud.setBadge('⏰ 06:50 (SỚM!)', { variant: 'success', date: 'Thứ 6, 20/10/20XX' });

    // Có sẵn Tương Đen trong túi đồ để đánh lạc hướng!
    inventory.add({
      id: 'tuong_den',
      name: 'Tương Đen',
      icon: '🖤',
      desc: 'Chai tương đen ngọt lịm có sẵn trong cặp Tèo'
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
      speech: 'Xiên bẩn cô bán ngon nhức nách!'
    });
    const femaleStudent = ctx.spawn('female_student', {
      left: '48%',
      bottom: '12%',
      zIndex: 12,
      width: 'clamp(82px, 8.2vw, 114px)',
      height: 'clamp(118px, 11.8vw, 164px)',
      speech: 'Thiếu tương ớt siêu cay mới đúng bài 🌶️'
    });

    // 1. Bấm Cô Bán Hàng Rong -> Lấy Xiên Bẩn thường
    vendor.onClick(
      () => {
        if (tookSkewers) {
          vendor.say(
            spicedUp
              ? 'Xiên đó trộn sốt rồi, cô hết xiên khác rồi nha con!'
              : 'Cô chỉ còn đúng 1 xiên đó thôi, tự ghép với đúng loại sốt trong túi đồ nha!'
          );
          return;
        }
        tookSkewers = true;
        inventory.add({
          id: 'xien_ban',
          name: 'Xiên Bẩn',
          icon: '🍢',
          desc: 'Xiên bẩn nóng hổi (chỉ ghép được với 1 loại sốt trong túi!)'
        });
        vendor.say('Xiên bẩn đây con! Chỉ có 1 que thôi, tự chọn sốt ghép trong túi đồ nha~');
        teo.say('Xin được que Xiên Bẩn rồi! Chọn sốt ghép với Xiên Bẩn trong túi đồ xem sao 🍢');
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
            name: 'Tương Cà',
            icon: '🍅',
            desc: 'Chai tương cà chua ngọt nhặt trong bụi cây'
          });
          teo.say('Ối! Nhặt được chai Tương Cà trong bụi cây nè 🍅');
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
          name: 'Tương Ớt 2010',
          icon: '🌶️',
          desc: 'Chai tương ớt hết hạn từ năm 2010'
        });
        teo.say('Ối! Nhặt được chai Tương Ớt hết hạn từ năm 2010 trong thùng rác 🌶️');
      },
      { allowWithItem: true }
    );

    // 3. Công thức ghép đồ trong túi: Xiên Bẩn + 1 loại sốt (chỉ ghép được ĐÚNG 1 LẦN vì Xiên Bẩn bị tiêu hao!)
    const SAUCES = {
      tuong_den: {
        resultId: 'xien_tuong_den',
        name: 'Xiên Tương Đen',
        icon: '🍡',
        desc: 'Xiên bẩn tẩm tương đen ngọt lịm',
        teoSay: 'Ghép thành Xiên Tương Đen thơm quá... nhưng liệu thầy có đau bụng không ta? 🍡'
      },
      tuong_ca: {
        resultId: 'xien_tuong_ca',
        name: 'Xiên Tương Cà',
        icon: '🍢',
        desc: 'Xiên bẩn tẩm tương cà bổ dưỡng',
        teoSay: 'Ghép thành Xiên Tương Cà đẹp mắt ghê... đem mời Thầy thử xem 🍢'
      },
      tuong_ot: {
        resultId: 'xien_dia_nguc',
        name: 'Xiên Địa Ngục',
        icon: '🔥',
        desc: 'Xiên bẩn tẩm tương ớt hết hạn 2010 — uy lực cực mạnh!',
        teoSay: 'Ghép được Xiên Địa Ngục rồi! Mời Thầy Hiệu Trưởng thưởng thức thôi 🔥🤡'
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
          vendor.say('Con bấm cô lấy Xiên Bẩn trước đi rồi tự ghép sốt trong túi đồ nha!');
        } else if (inventory.has('xien_ban')) {
          vendor.say('Cô đưa xiên rồi đó, con bấm chọn sốt rồi bấm ghép thẳng với Xiên Bẩn trong túi đồ đi! 🎒');
        } else {
          vendor.say('Con trộn sốt xong rồi mà, cô hết xiên khác rồi nha con!');
        }
        return false;
      },
      { consume: false }
    );

    vendor.onWrongItem(() => {
      vendor.say('Xiên cô phát rồi nha, con tự ghép trong túi đồ hoặc đem mời Thầy thử xem~');
    });

    // 4. Bẫy Troll: Cho Học sinh ăn Xiên thường / Tương Đen / Tương Cà -> mất đồ (Xiên Địa Ngục thì từ chối!)
    [maleStudent, femaleStudent].forEach(st => {
      st.onUse(['xien_ban', 'xien_tuong_den', 'xien_tuong_ca'], item => {
        ctx.finish();
        st.say('Ngon quá cảm ơn Tèo nha! (Ăn sạch bách)');
        teo.setMood('cry', 'Ủa sao tụi bay ăn hết phần để dụ Thầy của tui rồi!! 😭');
        ctx.run(async () => {
          await ctx.wait(1050);
          ctx.lose(
            '😋 BỊ BẠN ĂN MẤT TIÊU!',
            `Đưa ${item.name} cho bạn học ăn sạch bách luôn — hết đồ dụ Thầy rồi 🤡`
          );
        });
      });

      st.onUse(
        'xien_dia_nguc',
        () => {
          st.say('Á cay xé mỏ thế này ai dám ăn!! Đem cho Thầy đi Tèo ơi! 🔥');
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
        guard.say('Ngoàm ngoàm... Cũng bình thường à, có cay gì đâu. (Bụng thép)');
        teo.setMood(
          'cry',
          'Trời ơi!! Bụng bác làm bằng titan hay gì mà ăn hết trơn luôn vậy?! 😭'
        );
        ctx.run(async () => {
          await ctx.wait(1100);
          ctx.lose(
            '🛡️ DẠ DÀY THÉP KHÔNG GỈ!',
            `Đưa ${item.name} cho Bác Bảo Vệ vô tri là bác xơi tái ngon lành luôn — hết đồ làm Thầy đau bụng rồi 🤡`
          );
        });
      }
    );

    // 5. Bẫy Troll: Đưa Xiên thường / Tương Đen / Tương Cà cho Thầy -> Thầy ăn khen ngon!
    principal.onUse(['xien_ban', 'xien_tuong_den', 'xien_tuong_ca'], item => {
      ctx.finish();
      let principalLine =
        'Chà xiên bẩn thơm phết! Nhưng bụng thầy thép lắm, không sao đâu em 🤡';
      if (item.id === 'xien_tuong_den') {
        principalLine =
          'Chà xiên tương đen ngọt lịm luôn! Bụng thầy khỏe re nha em 🖤🤡';
      } else if (item.id === 'xien_tuong_ca') {
        principalLine =
          'Tương cà nhiều vitamin C bổ lắm! Cảm ơn em nhưng vẫn đứng ngoài nhé 🍅🤡';
      }
      principal.setMood('troll', principalLine);
      teo.setMood('cry', 'Ủa sao thầy ăn xong mà bụng vẫn khỏe re vậy?! 😭');
      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          '🍢 BỤNG THẦY KHỎE QUÁ!',
          `${item.name} ngon quá nên Thầy không hề đau bụng — chọn sai loại sốt rồi em ơi 🤡`
        );
      });
    });

    // 6. Bẫy Troll: Đưa thẳng chai sốt cho Thầy -> Thầy nổi giận!
    principal.onUse(['tuong_den', 'tuong_ca', 'tuong_ot'], item => {
      ctx.finish();
      principal.setMood(
        'rage',
        `Đưa chai ${item.name} bắt thầy uống không hả?! Lên phòng hội đồng!!`
      );
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(1000);
        ctx.lose(
          '🌶️ AI LẠI UỐNG SỐT KHÔNG!',
          'Phải rưới sốt lên món gì ăn được cho Thầy khỏi nghi chứ em 🤡'
        );
      });
    });

    // 7. ĐÁP ÁN QUA MÀN: Đưa Xiên Địa Ngục cho Thầy Hiệu Trưởng!
    principal.onUse('xien_dia_nguc', () => {
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', 'Sáng sớm mời Thầy làm xiên nướng nóng hổi cho ấm bụng ạ 🔥🤡');
        principal.setMood('troll', 'Chà thơm phức... măm măm...');

        await ctx.wait(1350);
        principal.setMood('dizzy', 'KHOAN... SAO CAY XÉ RUỘT VẬY... ĐAU BỤNG QUÁ CỨU!! 🌋💨');
        scene.setState('gateOpen', true);
        await principal.moveTo({ left: '80%', duration: 1100 });
        await principal.fadeOut(800);

        teo.say('Combo xiên bẩn + tương ớt 2010 uy tín thật! Em vào lớp đây 🤡');
        await teo.moveTo({ left: '76%', duration: 1800 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          '🎉 QUA MÀN 18!',
          'Ghép Tương Ớt 2010 với Xiên Bẩn thành Xiên Địa Ngục tiễn Thầy vào WC — Tèo ung dung vào trường 🤡'
        );
      });
    });

    // 8. Bẫy: Đi thẳng vào cổng mở hoặc chạm Thầy khi không cầm đồ -> Bị Thầy thù dai tóm!
    const triggerCaught = () => {
      ctx.finish();
      principal.setMood(
        'rage',
        '06:50 cũng không cho vào! Thầy thù dai mấy màn trước lắm rồi!!'
      );
      teo.setMood('panic', 'Á cổng mở mà thầy vẫn chỉ bắt riêng em!! 😭');
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          '🤬 THẦY THÙ DAI QUÁ!',
          'Cổng mở toang nhưng Thầy thù dai chặn riêng Tèo — phải làm Thầy đau bụng chạy vô WC mới qua được 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);
  }
};
