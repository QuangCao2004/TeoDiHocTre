export const level0 = {
  id: 'level_0',
  num: 0,
  title: 'Màn 0: Tiền Truyện',
  hint: '6h55 rồi!! Bấm gọi Tèo dậy, chộp lấy cái cặp rồi mở cửa chạy đi học thôi! 🎒🏃',
  hints: [
    'Màn khởi động nhẹ nhàng làm quen thao tác thôi — không có bẫy thua đâu! Thử bấm vào Tèo hoặc đồng hồ báo thức để gọi Tèo dậy trước nhé.',
    'Bấm vào chiếc Cặp sách màu cam (cạnh bàn máy tính) để cất vào Túi đồ bên dưới.',
    {
      text: '1) Bấm vào 🎒 Cặp sách (#room-backpack) để nhặt vào Túi đồ.\n2) Chọn 🎒 Cặp sách trong Túi đồ rồi bấm lên 🚪 Cửa phòng (#room-door) để chạy đi học!',
      getTargets: ctx => {
        if (!ctx.state.awake && !ctx.inventory.has('cap_sach')) {
          return [{ el: '#room-alarm-clock', label: '1️⃣ Bấm tắt báo thức / gọi Tèo dậy!' }];
        }
        if (!ctx.inventory.has('cap_sach')) {
          return [{ el: '#room-backpack', label: '1️⃣ Bấm nhặt Cặp sách!' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'cap_sach') {
          return [{ selector: '.tk-inv-slot[data-item-id="cap_sach"]', label: '2️⃣ Chọn Cặp sách trong túi!' }];
        }
        return [{ el: '#room-door', label: '2️⃣ Bấm Cửa phòng để chạy đi học!' }];
      }
    }
  ],
  scene: 'teo_bedroom',
  showInventory: true,
  actors: {
    teo: {
      left: '29%',
      bottom: '17%',
      width: 'clamp(142px, 14.5vw, 205px)',
      height: 'clamp(186px, 19vw, 270px)',
      zIndex: 10,
      mood: 'sleep',
      speech: 'Zzz... Tối qua gánh team MOBA tới 3h sáng... Khò...'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');

    ctx.state.awake = false;
    teo.setState('hideBackpack', true);
    scene.setState('alarmRinging', true);
    scene.setState('doorOpen', false);

    hud.setBadge('⏰ 06:55 (NGUY!)', {
      variant: 'danger',
      title: 'Đồng hồ báo thức đang réo inh ỏi!',
      date: 'Thứ 2, 05/09/20XX'
    });

    const wakeUp = customSpeech => {
      if (ctx.state.awake || ctx.isFinished()) return;
      ctx.state.awake = true;
      sfx.clock();
      scene.setState('alarmRinging', false);
      teo.setPos({ left: '29%', bottom: '16.5%' });
      teo.setMood(
        'panic',
        customSpeech || 'ỐI GIỜI ƠI 6H55 RỒI!! Tối qua đánh MOBA lố giờ rồi, sắp trễ học!! 😱'
      );
    };

    // 1. Gọi Tèo dậy bằng cách bấm Tèo, đồng hồ báo thức hoặc đồng hồ HUD
    teo.onClick(
      () => {
        if (!ctx.state.awake) {
          wakeUp();
          return;
        }
        teo.say(
          inventory.has('cap_sach')
            ? 'Chọn 🎒 Cặp sách trong túi rồi bấm ra cửa để chạy ngay kẻo trễ! 🏃'
            : 'Chộp lẹ cái 🎒 Cặp sách cạnh bàn rồi phóng ra cửa thôi!! 😱'
        );
      },
      { allowWithItem: true }
    );

    const onAlarmClick = () => {
      if (!ctx.state.awake) {
        wakeUp();
      } else {
        sfx.clock();
        teo.say('6h55 rồi!! Từ nhà chạy tới trường là 7h05 hơn luôn đó, lẹ cái chân lên! ⏰');
      }
    };
    scene.hotspot('#room-alarm-clock').onClick(onAlarmClick, { allowWithItem: true });
    hud.onBadgeClick(onAlarmClick);

    // 2. Đồ vật tương tác tấu hài trong phòng (chỉ thoại vui, không bao giờ thua)
    scene.hotspot('#room-pc').onClick(
      () => {
        if (!ctx.state.awake) {
          wakeUp('Á 6h55 rồi!! Tối qua thua thông 8 trận MOBA tới 3h sáng, tại rừng không gank!! 🎮😭');
          return;
        }
        teo.say('Tối qua gánh team MOBA tới 3h sáng mà vẫn DEFEAT... thôi trưa về cày tiếp! 🎮😭');
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-calendar').onClick(
      () => {
        teo.say('Thứ 2 đầu tuần 05/09 — Dậy 6h55 là chuẩn bị tinh thần tới cổng trường lúc 7h hơn rồi 📅🤡');
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-poster').onClick(
      () => {
        teo.say('Poster: "Không bao giờ bỏ cuộc... trừ khi Thầy Hiệu Trưởng cầm thước chặn cổng" 🤡');
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-bed').onClick(
      () => {
        if (!ctx.state.awake) {
          wakeUp('Ưm... thêm 5 phút nữa thôi— KHOAN, 6H55 RỒI!! 😱');
          return;
        }
        teo.say('May tối qua lười thay đồ nên mặc sẵn đồng phục ngủ luôn, đỡ tốn 5 phút! 🛏️🤡');
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-window').onClick(
      () => {
        teo.say('Nắng chói chang thế này rồi... kiểu này tới cổng trường thể nào cũng phải dùng mưu hèn kế bẩn! ☀️');
      },
      { allowWithItem: true }
    );

    // 3. Nhặt Cặp sách vào Túi đồ (làm quen cơ chế nhặt đồ)
    scene.hotspot('#room-backpack').makeCollectible(
      {
        id: 'cap_sach',
        name: 'Cặp sách',
        icon: '🎒',
        desc: 'Chọn cặp sách rồi bấm lên Cửa phòng để chạy đi học!'
      },
      {
        onPickup: () => {
          if (!ctx.state.awake) {
            wakeUp('ÚI 6H55 RỒI!! Chộp được cái cặp rồi, giờ chọn 🎒 Cặp sách trong túi rồi bấm ra Cửa phòng thôi! 🏃');
          } else {
            teo.say('Có cặp rồi! Giờ bấm chọn 🎒 Cặp sách ở túi bên dưới rồi bấm vào Cửa phòng nhé! 🏃');
          }
        }
      }
    );

    // 4. Mở cửa phòng bằng Cặp sách -> Chạy ra ngoài & Win!
    const doorSpot = scene.hotspot('#room-door');

    doorSpot.onClick(() => {
      if (!ctx.state.awake) {
        wakeUp('Khoan!! Chưa lấy 🎒 Cặp sách cạnh bàn mà định chạy đi đâu vậy?! 😱');
        return;
      }
      if (!inventory.has('cap_sach')) {
        teo.say('Quên 🎒 Cặp sách kìa! Đi học tay không là Thầy Hiệu Trưởng cho ăn thước liền!');
        return;
      }
      teo.say('Bấm chọn 🎒 Cặp sách trong Túi đồ rồi bấm lại lên Cửa phòng để mở nhé!');
    });

    doorSpot.onUse('cap_sach', () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      ctx.state.awake = true;
      sfx.click();
      scene.setState('alarmRinging', false);
      scene.setState('doorOpen', true);
      teo.setState('hideBackpack', false);
      teo.setPos({ bottom: '16.5%' });
      teo.setMood('troll', 'Đủ cặp sách rồi, phi tới trường thôi!! 🏃💨');

      ctx.run(async () => {
        await ctx.wait(450);
        await teo.moveTo({ left: '78%', duration: 950 });
        await teo.fadeOut(400);
        ctx.win(
          '🎉 TIỀN TRUYỆN HOÀN TẤT!',
          '6h55 mới bật dậy sau đêm cày MOBA... Lết tới cổng trường kiểu gì cũng 7h05+ — hành trình 1001 mưu hèn kế bẩn chính thức bắt đầu! 🤡'
        );
      });
    });
  }
};
