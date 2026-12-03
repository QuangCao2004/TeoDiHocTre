export const level35 = {
  id: 'level_35',
  title: 'Màn 35: Có Gì Sai Sai...',
  hint: 'Cổng trường mở sẵn nhưng Thầy đứng canh gắt quá... Ủa mà sao sang tới Phố rồi vẫn thấy cái gì dính trước màn hình vậy?! 🤔',
  hints: [
    'Khoan đưa tay lên lau màn hình máy tính nha bạn ơi!! Sợi mảnh màu đen đang lơ lửng ngay giữa màn hình là ở TRONG GAME đó — chuyển cảnh sang Phố Cổng Trường nó vẫn dính nguyên một chỗ luôn kìa! 👀🤡',
    'Bấm 2 lần (hoặc dùng chuột quẹt ngang) vào cọng tóc dính trên màn hình để nhặt nó vào Túi đồ! Xong rồi nhìn cái đầu bóng loáng của Thầy Hiệu Trưởng bên Cổng Trường xem...',
    {
      text: '1) Bấm 2 lần (hoặc kéo quẹt) vào Cọng Tóc dính trên màn hình để nhặt vào Túi đồ.\n2) Về Cổng Trường, chọn 〰️ Cọng Tóc trong Túi đồ rồi bấm lên đầu Thầy Hiệu Trưởng!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!ctx.inventory.has('cong_toc')) {
          return [{ el: s.hairEl, label: '1️⃣ Bấm / quẹt Cọng Tóc này!' }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '2️⃣ Về Cổng Trường' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'cong_toc') {
          return [{ selector: '.tk-inv-slot[data-item-id="cong_toc"]', label: '2️⃣ Chọn Cọng Tóc' }];
        }
        return [{ el: ctx.actor('principal')?.el, label: '2️⃣ Cấy lên đầu Thầy!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: '... (Ủa màn hình bạn dính cọng tóc kìa... à nhầm, tui vô tri mà 🗿)'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Cổng mở mà Thầy canh cứng quá... Ủa khoan, có gì vướng trước màn hình vậy ta?! 🤔'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Nhìn gì mà nheo mắt dữ vậy Tèo?! Định giở trò gì nữa đây?! 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let brushCount = 0;
    let pickedHair = false;
    let pointerDownAt = null;

    hud.setBadge('⏰ 07:50 (TRỄ!)', {
      variant: 'danger',
      title: 'Trễ 50 phút rồi!',
      date: 'Thứ 4, 25/03/20XX'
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
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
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
        name: 'Cọng Tóc',
        icon: '〰️',
        desc: 'Cọng tóc dính trên mặt kính màn hình... ai bị hói chắc quý lắm đây!'
      });
      teo.setMood(
        'troll',
        currentScene === 'street'
          ? 'Ớ nhặt được luôn cọng tóc ngoài màn hình rồi!! Về Cổng Trường xem ai đầu bóng loáng thiếu tóc nhất kìa 🤡〰️'
          : 'Ớ nhặt được luôn cọng tóc ngoài màn hình bỏ túi rồi!! Đem gắn cho ai thiếu tóc nhất bây giờ ta 🤡〰️'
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
        teo.say('Ủa?! Bạn vừa thò tay quẹt màn hình thật hả?! Nó nhúc nhích kìa — phủi thêm cái nữa xem! 👀');
        return;
      }

      collectHair();
    });

    // Thoại & tương tác của các NPC (cả Cổng Trường lẫn Phố đều nhìn thấy cọng tóc!)
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(
        pickedHair
          ? 'Ủa cọng tóc trước màn hình biến đâu mất tiêu rồi?! 👀'
          : 'Tui đội mũ bảo vệ che kín rồi, không bị hói như ông kia đâu... mà trước màn hình có cọng tóc kìa 🗿'
      );
    });

    guard.onUse(
      'cong_toc',
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        sfx.click();
        guard.say('Tui đội mũ rồi, có hói đâu mà cấy! Đưa cho ông Hiệu Trưởng đầu bóng loáng kia kìa 🗿');
        return false;
      },
      { consume: false }
    );

    const vendorLines = [
      'Ủa con ơi, trên màn hình của con dính cọng tóc kìa... không phải tóc cô rụng vô xiên bẩn đâu nha! 🍢👀',
      'Kỳ lạ thiệt, đứng bên xe xiên mà cô vẫn thấy cọng tóc lơ lửng trước mặt luôn á!'
    ];
    let vendorIdx = 0;
    vendor.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      if (pickedHair) {
        vendor.say('Hay ghê, phủi phát mất luôn cọng tóc trên màn hình! Mang về Cổng Trường thử coi 🤡');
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
        vendor.say('Trời ơi cất giùm cô đi, bỏ tóc vô xe xiên là mất vệ sinh an toàn thực phẩm á! 😱');
        return false;
      },
      { consume: false }
    );

    teo.onUse(
      'cong_toc',
      () => {
        if (ctx.isFinished()) return false;
        sfx.click();
        teo.say('Tóc tui dày cui rồi, cấy lên đầu Thầy Hiệu Trưởng mới phát huy tác dụng 🤡');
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
      teo.setMood('cry', 'Thầy ơi cho em qua đi mà 😭');
      principal.setMood('rage', 'ĐỨNG LẠI!! Cổng mở nhưng thầy đứng đây canh mà dám đi thẳng vô à?! 📏');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          '📏 BỊ THẦY TÓM RỒI!',
          'Thầy còn đứng canh sừng sững ngay cổng — tìm cách đánh lạc hướng (hoặc đánh vào nỗi đau đầu hói của Thầy) đi 🤡'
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
        'Ơ... TRÊN ĐỈNH ĐẦU THẦY... CÓ MỘT CỌNG TÓC THẬT NÀY!! TÓC THẦY MỌC LẠI RỒI!! 😭✨'
      );
      teo.setMood('troll', 'Chúc mừng Thầy thoát kiếp đầu hói nha!! 🤡〰️');

      ctx.run(async () => {
        await ctx.wait(1250);
        principal.setMood(
          'troll',
          'PHẢI CHẠY VÔ SOI GƯƠNG CHẢI ĐẦU KHOE CÔ SỬ ĐỊA MỚI ĐƯỢC!! HẸN GẶP LẠI!! 🪞🏃'
        );
        bossHairEl.style.display = 'none';
        await principal.moveTo({ left: '84%', duration: 750 });
        await principal.fadeOut(350);
        await ctx.wait(250);
        await teo.moveTo({ left: '76%', duration: 1100 });
        await teo.fadeOut(450);
        ctx.win(
          '〰️ PHÁ VỠ BỨC TƯỜNG THỨ 4!',
          'Đỉnh cao 4th-wall breaking! Cả Cổng Trường lẫn Phố đều thấy cọng tóc dính trên màn hình — bạn đã nhặt nó ra và cấy thẳng lên đầu hói Thầy Hiệu Trưởng khiến Thầy chạy đi soi gương luôn 🤡✨'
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
        teo.say('Thùng rác chẳng có gì xài được... tập trung vào cọng tóc trước màn hình kìa!');
      });

      ctx.scene.hotspot('#trash-can').onUse(
        'cong_toc',
        () => {
          if (currentScene !== 'front' || ctx.isFinished()) return false;
          sfx.click();
          teo.say('Khoan, vứt mất cọng tóc 4th-wall này là hết đường qua cổng đó! Giữ lại đi 〰️');
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Nội quy: "Không được cười vào đầu hói của Ban Giám Hiệu" 📜🤫');
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Bụi cây toàn lá, không có tóc đâu!');
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Tường cao lắm, không trèo tay không được đâu.');
      });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });

      if (!pickedHair) {
        teo.say('Ủa sang tới Phố rồi mà cọng tóc đó vẫn dính nguyên một chỗ trên màn hình luôn kìa?! 👀');
      }

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Trà tắc nay hết đá rồi, không dùng để phá cổng được đâu 🍋');
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Xiên bẩn nướng thơm phết — nhưng đừng nhìn xiên nữa, nhìn cọng tóc lơ lửng kia kìa! 🍢');
      });

      ctx.scene.hotspot('#chili-bottle').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Thầy cạch tương ớt từ mấy màn trước rồi 🌶️');
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood('troll', 'Thôi trốn vô Quán Net cày MOBA đỡ vậy... 🤡🎮');
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 900 });
          await teo.fadeOut(350);
          ctx.lose(
            '🎮 CÚP HỌC ĐI NET!',
            'Hôm nay Thứ 4 chứ có phải Chủ Nhật như Màn 33 đâu mà trốn vô Quán Net! Bị Thầy Hiệu Trưởng báo phụ huynh rồi 🤡'
          );
        });
      });

      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Nhà sách không có bán thuốc mọc tóc đâu nha 📚');
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Máy photo không in ra tóc giả được đâu!');
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        switchBtn.className = 'is-right is-street-return';
        switchBtn.textContent = '➡️ Về Cổng Trường';
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = 'is-left';
        switchBtn.textContent = '⬅️ Phố Cổng Trường';
        wireFrontScene();
      }
    });

    wireFrontScene();
  }
};
