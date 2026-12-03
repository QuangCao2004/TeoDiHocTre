export const level21 = {
  id: 'level_21',
  title: 'Màn 21: Chép Phạt Thần Tốc',
  hint: 'Trễ 7h10! Thầy bắt chép phạt đủ 100 tờ mới cho vô... làm sao viết cho kịp đây?',
  hints: [
    'Ở Cổng Trường không có giấy đâu, thử bấm nút "⬅️ Phố Cổng Trường" bên tay trái để dạo phố kiếm cách! Nhưng coi chừng bẫy Cybernet và Xiên Que nhé.',
    'Vào Nhà Sách Tri Thức lấy 1 Tờ Chép Phạt mẫu, nhưng nộp 1 tờ là Thầy đuổi ngay! Ngay cạnh bên có tiệm PHOTO - IN ẤN CÔ BA đấy...',
    {
      text: '1) Bấm "⬅️ Phố Cổng Trường" bên tay trái.\n2) Bấm kệ Nhà Sách Tri Thức để viết Tờ Chép Phạt (x1).\n3) Chọn Tờ Chép Phạt (x1) rồi bấm vào Máy Photocopy ở tiệm Cô Ba để nhân bản thành x100!\n4) Bấm "➡️ Về Cổng Trường" rồi đưa Chép Phạt (x100) cho Thầy Hiệu Trưởng!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.copied100) {
          if (!s.tookOneSheet) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố Cổng Trường' }];
            }
            return [{ el: '#stationery-shelves', label: '2️⃣ Lấy Tờ Chép Phạt (x1)' }];
          }
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: '3️⃣ Sang Phố Cổng Trường' }];
          }
          if (ctx.inventory.getSelected()?.id !== 'chep_phat_1') {
            return [{ selector: '.tk-inv-slot[data-item-id="chep_phat_1"]', label: '3️⃣ Chọn Tờ Chép Phạt (x1)' }];
          }
          return [{ el: '#photocopier', label: '3️⃣ Photo nhân bản x100!' }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '4️⃣ Về Cổng Trường' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'chep_phat_100') {
          return [{ selector: '.tk-inv-slot[data-item-id="chep_phat_100"]', label: '4️⃣ Chọn Chép Phạt (x100)' }];
        }
        return [{ el: ctx.actor('principal')?.el, label: '4️⃣ Nộp cho Thầy!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Học kỳ 2 rồi... tui vẫn ngồi chốt gác cổng vô tri.'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: '7h10 rồi! Thầy bắt chép phạt đủ 100 tờ mới cho vô... viết tay tới tối à?! 😭'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Đi trễ 10 phút! Chép phạt đủ 100 tờ "Em hứa không đi trễ nữa" thầy mới mở cổng!'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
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
      'Xiên bẩn 5k, trà tắc 10k... cô chỉ đứng bán vô tri thôi nha con 🍢',
      'Chép phạt 100 tờ hả? Hồi đi học cô toàn cúp tiết nên không rành...',
      'Kế bên có máy Photo Cô Ba kìa, còn hỏi cô thì cô chỉ biết xiên cá viên thôi.',
      'Đừng xin tương ớt nữa, bữa trước ông Hiệu trưởng ăn xong chạy mất dép rồi 🌶️'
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
      vendor.say('Đừng đưa cô cái đó, cô chỉ đứng bán xiên que vô tri thôi...');
    });

    ctx.state.getHintState = () => ({ currentScene, tookOneSheet, copied100 });

    ctx.scene.setState('gateOpen', false);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);
    hud.setBadge('⏰ 07:10 (TRỄ!)', { variant: 'danger', date: 'Thứ 2, 03/02/20XX' });

    // Bác Bảo Vệ luôn ngồi ở chốt cổng trường — cho manh mối về Phố Cổng Trường bên trái
    const guardLines = [
      'Bên trái có Phố Cổng Trường mới mở á, ra đó kiếm cách coi...',
      'Nghe đồn tiệm Photo Cô Ba in nhanh như điện, đỡ mỏi tay 🤡',
      'Đừng có chui vô Cybernet Hỏa Long nha em, vô đó là quên giờ học luôn đó.'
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
        guard.say('Tui viết chữ xấu như gà bới, mang qua Photo Cô Ba bên phố cho lẹ đi em...');
        return false;
      },
      { consume: false }
    );

    guard.onWrongItem(() => {
      if (currentScene !== 'front') return;
      guard.say('Đừng đưa tui mấy thứ này, tui chỉ gác cổng vô tri thôi...');
    });

    teo.onClick(() => {
      if (ctx.isFinished()) return;
      if (copied100) {
        teo.say(
          currentScene === 'front'
            ? 'Chọn Chép Phạt (x100) rồi đưa cho Thầy Hiệu Trưởng kìa!'
            : 'Photo đủ 100 tờ rồi, bấm "➡️ Về Cổng Trường" nộp cho Thầy thôi!'
        );
      } else if (tookOneSheet) {
        teo.say('Có 1 tờ mẫu rồi, mang tới Máy Photocopy ở tiệm Cô Ba để nhân bản x100!');
      } else {
        teo.say('Bấm "⬅️ Phố Cổng Trường" bên tay trái để tìm cách làm 100 tờ chép phạt!');
      }
    });

    teo.onWrongItem(() => {
      if (ctx.isFinished()) return;
      teo.say('Tèo cầm làm gì, xem đưa cho Thầy hay bỏ vô máy Photo kìa!');
    });

    // Nút chuyển map: Ở Cổng Trường nằm bên TRÁI UI -> sang Phố Cổng Trường; ở Phố nằm bên PHẢI -> về Cổng Trường
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
    ctx.overlay(switchBtn);

    // Tương tác với Thầy Hiệu Trưởng (gắn 1 lần trên actor)
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      principal.setMood('rage', 'Tay không mà đòi vô?! Chép đủ 100 tờ rồi nói chuyện!');
      teo.setMood('cry', '100 tờ viết tay gãy cổ tay luôn thầy ơi 😭');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '📝 CHƯA CHÉP ĐỦ 100 TỜ!',
          'Thầy bắt chép phạt 100 tờ mà đi tay không tới xin vào — bị đuổi thẳng cổ 🤡'
        );
      });
    });

    principal.onUse('chep_phat_1', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', 'Mới có ĐÚNG 1 TỜ mà dám nộp cho thầy hả?! Láo quá!!');
      teo.setMood('cry', 'Á thầy đếm kỹ quá em tưởng thầy không để ý 😭');
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          '📄 MỚI CÓ 1 TỜ À?!',
          'Nộp đúng 1 tờ thay cho 100 tờ — khôn như em quê thầy đầy 🤡'
        );
      });
    });

    principal.onUse('xien_que', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', 'Màn 18 thầy ăn xiên bẩn xong chạy vào WC rồi! Đừng hòng lừa thầy nữa!!');
      teo.setMood('cry', 'Á thầy nhớ thù dai quá vậy 😭🍢');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          '🍢 THẦY RÚT KINH NGHIỆM RỒI!',
          'Mang Xiên Que tới hối lộ Hiệu Trưởng sau sự cố Màn 18 — Thầy tỉnh rồi nha em 🤡'
        );
      });
    });

    principal.onUse('tra_tac', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      principal.setMood('rage', 'Từ vụ Trà Đá Màn 4 thầy cạch đồ uống cổng trường rồi! Đi chép phạt ngay!!');
      teo.setMood('cry', 'Ôi trauma trà đá của thầy vẫn còn nguyên 😭🧋');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          '🧋 THẦY VẪN ÁM ẢNH TRÀ ĐÁ!',
          'Mời Trà Tắc giữa lúc đang bị phạt chép 100 tờ — bị Thầy nghi đầu độc tập 2 🤡'
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Nộp Xấp Chép Phạt (x100) từ máy photo Cô Ba!
    principal.onUse('chep_phat_100', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      ctx.run(async () => {
        teo.setMood('troll', 'Dạ đủ 100 tờ chép phạt ngay ngắn thẳng hàng rồi ạ! 📚✨');
        principal.setMood(
          'dizzy',
          'Ủa mới mấy phút mà chép xong 100 tờ rồi hả?! Khoan... sao nét chữ trăm tờ giống y đúc từng pixel vậy?!'
        );
        await ctx.wait(1500);

        ctx.scene.setState('gateOpen', true);
        principal.setMood(
          'troll',
          'Thôi thầy lỡ hứa đủ 100 tờ thì cho vào... lần sau thầy bắt viết bằng mực tàng hình!'
        );
        await ctx.wait(700);

        await teo.moveTo({ left: '76%', duration: 1650 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(650);

        ctx.win(
          '🎉 QUA MÀN 21!',
          'Viết đúng 1 tờ mẫu ở Nhà Sách Tri Thức rồi mang sang Photo Cô Ba nhân bản x100 — đúng chuẩn học sinh hệ Ctrl+C / Ctrl+V 🤡📄'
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
        teo.setMood('cry', 'Á á sang Part 2 rồi mà cổng vẫn 220V!! ⚡');
        ctx.run(async () => {
          await ctx.wait(650);
          ctx.lose(
            '⚡ CỔNG VẪN GIẬT NHƯ PART 1!',
            'Qua 20 màn rồi mà vẫn chưa chừa thói sờ vào cổng khóa điện hả Tèo 🤡'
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
            'Cửa ghi ĐẨY mà phải kéo mới mở... ôi máy lạnh 16°C mát quá, làm 1 ván rồi đi học!! 🎮'
          );
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 1050 });
            await teo.fadeOut(450);
            await ctx.wait(450);
            ctx.lose(
              '🎮 NGHIỆN CYBERNET HỎA LONG!',
              'Định vào Cybernet gõ Word chép phạt, ai dè thấy ghế gamer + mì tôm trứng thơm quá ngồi cày rank tới chiều luôn 🤡'
            );
          });
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#net-led-sign').onClick(
        () => teo.say('Cybernet Hỏa Long 5k/h... nhịn đi Tèo ơi, đang trễ học rồi!'),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#net-ac-unit').onClick(
        () => teo.say('Cục nóng điều hòa phà hơi nóng hầm hập, không dùng chép phạt được đâu!'),
        { allowWithItem: true }
      );

      // 2. Nhà Sách Tri Thức — Lấy 1 Tờ Chép Phạt mẫu
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (copied100) {
            teo.say('Có đủ 100 tờ rồi, quay về Cổng Trường nộp Thầy thôi! 📚');
            return;
          }
          if (tookOneSheet) {
            teo.say('Viết 1 tờ đã mỏi nhừ tay rồi... thử mang qua tiệm Photo ngay kế bên xem! 🖨️');
            return;
          }
          tookOneSheet = true;
          inventory.add({
            id: 'chep_phat_1',
            name: 'Chép Phạt (x1)',
            icon: '📄',
            desc: 'Mới viết được đúng 1 tờ "Em hứa không đi trễ nữa"'
          });
          teo.setMood('confused', 'Viết xong 1 tờ mẫu rồi! Còn 99 tờ nữa ai viết cho nổi đây... 🤔');
        },
        { allowWithItem: true }
      );

      // 3. Tiệm Photo - In Ấn Cô Ba — ĐÁP ÁN NHÂN BẢN 100 TỜ!
      const photocopier = ctx.scene.hotspot('#photocopier');
      photocopier.onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (copied100) {
            teo.say('Photo xong 100 tờ rồi! Bấm "➡️ Về Cổng Trường" đem nộp cho Thầy thôi! 📚');
          } else if (tookOneSheet) {
            teo.say('Chọn "Chép Phạt (x1)" trong túi đồ rồi bấm vào máy Photo để nhân bản! 🖨️');
          } else {
            teo.say('Máy photocopy siêu tốc của Cô Ba! Phải có ít nhất 1 tờ mẫu mới photo được 📄');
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
          name: 'Chép Phạt (x100)',
          icon: '📚',
          desc: '100 tờ chép phạt giống nhau y đúc từng dấu chấm phẩy'
        });
        teo.setMood('troll', 'Bấm x100 bản... RẸT RẸT RẸT!! Xong 100 tờ trong 2 giây 🖨️🤡');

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
            teo.say('Lấy 1 xiên que rồi, đủ rồi!');
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: 'Xiên Que 5k',
            icon: '🍢',
            desc: 'Xiên cá viên chiên vàng ruộm — hối lộ Thầy được không ta?'
          });
          teo.say('Mua được xiên que 5k... hay đem dụ Thầy cho khỏi chép phạt nhỉ? 🍢');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookTea) {
            teo.say('Cầm 1 ly trà tắc là đủ nặng tay rồi!');
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: 'Trà Tắc 10k',
            icon: '🧋',
            desc: 'Ly trà tắc mát lạnh giải nhiệt cổng trường'
          });
          teo.say('Làm ly trà tắc 10k! Thầy đứng nắng chắc khát lắm đây 🧋');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => teo.say('Chai tương ớt huyền thoại... thôi màn này đừng chơi trò đau bụng nữa 🌶️'),
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#red-stool').onClick(
        () => teo.say('Ghế nhựa đỏ vỉa hè — ngồi xuống là hết muốn vô lớp luôn 🪑'),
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
        switchBtn.textContent = '➡️ Về Cổng Trường';
        wireStreetScene();
        teo.setMood(
          'confused',
          copied100
            ? 'Photo xong rồi, về Cổng Trường nộp Thầy thôi!'
            : 'Phố Cổng Trường đông vui ghê! Cybernet, Tiệm Photo, Nhà Sách, Xiên Que đủ cả 👀'
        );
      } else {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', false);
        switchBtn.classList.remove('is-street-return');
        switchBtn.classList.add('is-left');
        switchBtn.textContent = '⬅️ Phố Cổng Trường';
        wireFrontScene();
        teo.setMood(
          copied100 ? 'troll' : 'confused',
          copied100
            ? 'Đủ 100 tờ rồi, đưa cho Thầy Hiệu Trưởng thôi! 📚🤡'
            : 'Quay lại Cổng Trường rồi!'
        );
      }
    });
  }
};
