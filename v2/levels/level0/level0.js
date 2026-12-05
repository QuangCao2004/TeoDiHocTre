export const level0 = {
  id: 'level_0',
  styles: [new URL('./level0.css', import.meta.url).href],
  category: 'craft',
  num: 0,
  title: {
    vi: 'Màn 0: Tiền Truyện',
    en: 'Level 0: Prequel'
  },
  hint: {
    vi: '6h55 rồi!! Bấm gọi Tèo dậy, chộp lấy cái cặp rồi mở cửa chạy đi học thôi! 🎒🏃',
    en: "It's 6:55!! Tap to wake Tèo up, grab the backpack, and open the door to run to school! 🎒🏃"
  },
  hints: [
    {
      vi: 'Màn khởi động nhẹ nhàng làm quen thao tác thôi — không có bẫy thua đâu! Thử bấm vào Tèo hoặc đồng hồ báo thức để gọi Tèo dậy trước nhé.',
      en: "This is a chill warm-up to learn the controls — no fail traps here! Try clicking Tèo or the alarm clock to wake him up first."
    },
    {
      vi: 'Bấm vào chiếc Cặp sách màu cam (cạnh bàn máy tính) để cất vào Túi đồ bên dưới.',
      en: 'Click the orange Backpack (next to the PC desk) to put it in your Inventory below.'
    },
    {
      text: {
        vi: '1) Bấm vào 🎒 Cặp sách (#room-backpack) để nhặt vào Túi đồ.\n2) Chọn 🎒 Cặp sách trong Túi đồ rồi bấm lên 🚪 Cửa phòng (#room-door) để chạy đi học!',
        en: '1) Click 🎒 Backpack (#room-backpack) to pick it up into your Inventory.\n2) Select 🎒 Backpack in the Inventory, then click 🚪 Bedroom Door (#room-door) to dash to school!'
      },
      getTargets: ctx => {
        if (!ctx.state.awake && !ctx.inventory.has('cap_sach')) {
          return [{ el: '#room-alarm-clock', label: ctx.L('1️⃣ Bấm tắt báo thức / gọi Tèo dậy!', '1️⃣ Stop alarm / wake Tèo up!') }];
        }
        if (!ctx.inventory.has('cap_sach')) {
          return [{ el: '#room-backpack', label: ctx.L('1️⃣ Bấm nhặt Cặp sách!', '1️⃣ Pick up Backpack!') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'cap_sach') {
          return [{ selector: '.tk-inv-slot[data-item-id="cap_sach"]', label: ctx.L('2️⃣ Chọn Cặp sách trong túi!', '2️⃣ Select Backpack!') }];
        }
        return [{ el: '#room-door', label: ctx.L('2️⃣ Bấm Cửa phòng để chạy đi học!', '2️⃣ Click Door to run to school!') }];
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
      speech: {
        vi: 'Zzz... Tối qua gánh team MOBA tới 3h sáng... Khò...',
        en: 'Zzz... Carried my MOBA team till 3 AM last night... Snore...'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');

    ctx.state.awake = false;
    teo.setState('hideBackpack', true);
    scene.setState('alarmRinging', true);
    scene.setState('doorOpen', false);

    hud.setBadge(L('⏰ 06:55 (NGUY!)', '⏰ 06:55 (DANGER!)'), {
      variant: 'danger',
      title: L('Đồng hồ báo thức đang réo inh ỏi!', 'The alarm clock is ringing off the hook!'),
      date: L('Thứ 2, 05/09/20XX', 'Mon, 05/09/20XX')
    });

    const wakeUp = customSpeech => {
      if (ctx.state.awake || ctx.isFinished()) return;
      ctx.state.awake = true;
      sfx.clock();
      scene.setState('alarmRinging', false);
      teo.setPos({ left: '29%', bottom: '16.5%' });
      teo.setMood(
        'panic',
        customSpeech ||
          L(
            'ỐI GIỜI ƠI 6H55 RỒI!! Tối qua đánh MOBA lố giờ rồi, sắp trễ học!! 😱',
            "OH NO IT'S 6:55 ALREADY!! Ranked MOBA wrecked my sleep schedule, I'm gonna be late!! 😱"
          )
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
            ? L(
                'Chọn 🎒 Cặp sách trong túi rồi bấm ra cửa để chạy ngay kẻo trễ! 🏃',
                'Select 🎒 Backpack in your bag and click the door to bolt right now! 🏃'
              )
            : L(
                'Chộp lẹ cái 🎒 Cặp sách cạnh bàn rồi phóng ra cửa thôi!! 😱',
                'Grab the 🎒 Backpack by the desk and sprint out the door!! 😱'
              )
        );
      },
      { allowWithItem: true }
    );

    const onAlarmClick = () => {
      if (!ctx.state.awake) {
        wakeUp();
      } else {
        sfx.clock();
        teo.say(
          L(
            '6h55 rồi!! Từ nhà chạy tới trường là 7h05 hơn luôn đó, lẹ cái chân lên! ⏰',
            "It's 6:55!! By the time I run to school it'll be past 7:05, move those legs! ⏰"
          )
        );
      }
    };
    scene.hotspot('#room-alarm-clock').onClick(onAlarmClick, { allowWithItem: true });
    hud.onBadgeClick(onAlarmClick);

    // 2. Đồ vật tương tác tấu hài trong phòng (chỉ thoại vui, không bao giờ thua)
    scene.hotspot('#room-pc').onClick(
      () => {
        if (!ctx.state.awake) {
          wakeUp(
            L(
              'Á 6h55 rồi!! Tối qua thua thông 8 trận MOBA tới 3h sáng, tại rừng không gank!! 🎮😭',
              'AHH 6:55!! Lost 8 MOBA games straight till 3 AM—jungler never ganked!! 🎮😭'
            )
          );
          return;
        }
        teo.say(
          L(
            'Tối qua gánh team MOBA tới 3h sáng mà vẫn DEFEAT... thôi trưa về cày tiếp! 🎮😭',
            'Carried the MOBA squad till 3 AM and still got DEFEAT... gotta queue again after school! 🎮😭'
          )
        );
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-calendar').onClick(
      () => {
        teo.say(
          L(
            'Thứ 2 đầu tuần 05/09 — Dậy 6h55 là chuẩn bị tinh thần tới cổng trường lúc 7h hơn rồi 📅🤡',
            'Monday 05/09 — Waking up at 6:55 guarantees arriving at the school gate past 7:00 📅🤡'
          )
        );
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-poster').onClick(
      () => {
        teo.say(
          L(
            'Poster: "Không bao giờ bỏ cuộc... trừ khi Thầy Hiệu Trưởng cầm thước chặn cổng" 🤡',
            'Poster: "Never give up... unless The Principal blocks the gate with a ruler" 🤡'
          )
        );
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-bed').onClick(
      () => {
        if (!ctx.state.awake) {
          wakeUp(
            L(
              'Ưm... thêm 5 phút nữa thôi— KHOAN, 6H55 RỒI!! 😱',
              'Mmm... five more minutes— WAIT, IT’S 6:55!! 😱'
            )
          );
          return;
        }
        teo.say(
          L(
            'May tối qua lười thay đồ nên mặc sẵn đồng phục ngủ luôn, đỡ tốn 5 phút! 🛏️🤡',
            'Good thing I was too lazy to change last night and slept in my uniform—saved 5 minutes! 🛏️🤡'
          )
        );
      },
      { allowWithItem: true }
    );

    scene.hotspot('#room-window').onClick(
      () => {
        teo.say(
          L(
            'Nắng chói chang thế này rồi... kiểu này tới cổng trường thể nào cũng phải dùng mưu hèn kế bẩn! ☀️',
            'Sun is already blazing... no doubt I’ll need dirty tricks at the school gate today! ☀️'
          )
        );
      },
      { allowWithItem: true }
    );

    // 3. Nhặt Cặp sách vào Túi đồ (làm quen cơ chế nhặt đồ)
    scene.hotspot('#room-backpack').makeCollectible(
      {
        id: 'cap_sach',
        name: L('Cặp sách', 'Backpack'),
        icon: '🎒',
        desc: L(
          'Chọn cặp sách rồi bấm lên Cửa phòng để chạy đi học!',
          'Select the backpack and click the bedroom door to run to school!'
        )
      },
      {
        onPickup: () => {
          if (!ctx.state.awake) {
            wakeUp(
              L(
                'ÚI 6H55 RỒI!! Chộp được cái cặp rồi, giờ chọn 🎒 Cặp sách trong túi rồi bấm ra Cửa phòng thôi! 🏃',
                'YIKES 6:55!! Got my bag—now select 🎒 Backpack in the inventory and click the door! 🏃'
              )
            );
          } else {
            teo.say(
              L(
                'Có cặp rồi! Giờ bấm chọn 🎒 Cặp sách ở túi bên dưới rồi bấm vào Cửa phòng nhé! 🏃',
                'Got the bag! Now select 🎒 Backpack in the inventory below and click the door! 🏃'
              )
            );
          }
        }
      }
    );

    // 4. Mở cửa phòng bằng Cặp sách -> Chạy ra ngoài & Win!
    const doorSpot = scene.hotspot('#room-door');

    doorSpot.onClick(() => {
      if (!ctx.state.awake) {
        wakeUp(
          L(
            'Khoan!! Chưa lấy 🎒 Cặp sách cạnh bàn mà định chạy đi đâu vậy?! 😱',
            "Hold on!! Where am I running without grabbing the 🎒 Backpack by the desk?! 😱"
          )
        );
        return;
      }
      if (!inventory.has('cap_sach')) {
        teo.say(
          L(
            'Quên 🎒 Cặp sách kìa! Đi học tay không là Thầy Hiệu Trưởng cho ăn thước liền!',
            'Forgot my 🎒 Backpack! Show up empty-handed and The Principal will whack me with his ruler!'
          )
        );
        return;
      }
      teo.say(
        L(
          'Bấm chọn 🎒 Cặp sách trong Túi đồ rồi bấm lại lên Cửa phòng để mở nhé!',
          'Select 🎒 Backpack in the Inventory, then click the Bedroom Door again to open it!'
        )
      );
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
      teo.setMood('troll', L('Đủ cặp sách rồi, phi tới trường thôi!! 🏃💨', 'Backpack secured, full speed to school!! 🏃💨'));

      ctx.run(async () => {
        await ctx.wait(450);
        await teo.moveTo({ left: '78%', duration: 950 });
        await teo.fadeOut(400);
        ctx.win(
          L('🎉 TIỀN TRUYỆN HOÀN TẤT!', '🎉 PREQUEL COMPLETE!'),
          L(
            '6h55 mới bật dậy sau đêm cày MOBA... Lết tới cổng trường kiểu gì cũng 7h05+ — hành trình 1001 mưu hèn kế bẩn chính thức bắt đầu! 🤡',
            'Woke up at 6:55 after an all-night MOBA grind... Definitely hitting the gate past 7:05 — let the 1,001 dirty schemes begin! 🤡'
          )
        );
      });
    });
  }
};
