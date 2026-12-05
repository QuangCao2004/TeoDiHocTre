export const level19 = {
  id: 'level_19',
  styles: [new URL('./level19.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 19: Kẹt Xe Cổng Sau',
    en: 'Level 19: Back Gate Traffic Jam'
  },
  hint: {
    vi: 'Cổng trước đang sửa, Cổng sau chật kín thầy cô! Đừng bấm từng người kẻo tới 07:00 đó...',
    en: 'Front gate is under repair, and the Back gate is packed with teachers! Don\'t click them one by one or it\'ll hit 07:00...'
  },
  hints: [
    {
      vi: 'Nếu sang Cổng Sau mà bấm từng người vào thì đồng hồ sẽ nhảy tới 07:00 và đóng sầm cổng! Chuông và Giấy mời PH cũng là bẫy.',
      en: 'Clicking people in one by one at the Back Gate ticks the clock to 07:00 and slams the gate shut! The School Bell and Parent Summons are traps too.'
    },
    {
      vi: 'Ở Cổng Trước, Bác Bảo Vệ đang giữ một món đồ giúp hô hào cực to để giải tán cả đám đông ở Cổng Sau trong tích tắc!',
      en: 'At the Front Gate, the Security Guard is holding something loud enough to scatter the entire Back Gate crowd in an instant!'
    },
    {
      text: {
        vi: '1) Ở Cổng Trước, bấm Bác Bảo Vệ mượn Loa Phóng Thanh 📢.\n2) Bấm "➡️ Sang Cổng Sau".\n3) Chọn Loa Phóng Thanh rồi bấm vào Thầy hoặc đám đông để hét giải tán!',
        en: '1) At the Front Gate, click the Security Guard to borrow the Megaphone 📢.\n2) Click "➡️ Go to Back Gate".\n3) Select the Megaphone and click The Principal or the crowd to clear them out!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.tookMegaphone) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trước', '1️⃣ Back to Front Gate') }];
          }
          return [{ el: ctx.actor('guard')?.el, label: ctx.L('1️⃣ Mượn Loa của Bác Bảo Vệ', '1️⃣ Borrow Guard\'s Megaphone') }];
        }
        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Cổng Sau', '2️⃣ Go to Back Gate') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'loa_cam_tay') {
          return [{ selector: '.tk-inv-slot[data-item-id="loa_cam_tay"]', label: ctx.L('3️⃣ Chọn Loa Phóng Thanh', '3️⃣ Select Megaphone') }];
        }
        return [{ el: ctx.actor('principal')?.el, label: ctx.L('3️⃣ Bấm Thầy để hét giải tán!', '3️⃣ Blast Principal to scatter!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Cổng trước đang sửa... qua cổng sau thử đi em.',
        en: 'Front gate is under repair... try the back gate.'
      }
    },
    principal: {
      left: '66%',
      mood: 'strict'
    },
    teo: {
      left: '15%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng trước đang sửa mất rồi! Chắc phải sang Cổng Sau... 🚧',
        en: 'Front gate is blocked for repairs! Guess I\'ll head to the Back Gate... 🚧'
      }
    }
  },

  setup(ctx) {
    const { hud, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'back'
    let minutes = 54; // 06:54 -> 07:00 (đủ 6 NPC vào hết!)
    let tookMegaphone = false;
    let tookBell = false;
    let tookFlyer = false;
    let crowdDispersed = false;
    ctx.state.getHintState = () => ({ currentScene, tookMegaphone });

    ctx.scene.setState('gateOpen', false);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);
    principal.setVisible(false);

    const updateClock = () => {
      if (minutes < 60) {
        hud.setBadge(
          L(`⏰ 06:${minutes} (SỚM!)`, `⏰ 06:${minutes} (EARLY!)`),
          { variant: 'success', date: L('Thứ 7, 21/10/20XX', 'Sat, 21/10/20XX') }
        );
      } else {
        hud.setBadge(L('⏰ 07:00 (TRỄ!)', '⏰ 07:00 (LATE!)'), {
          variant: 'danger',
          date: L('Thứ 7, 21/10/20XX', 'Sat, 21/10/20XX')
        });
      }
    };
    updateClock();

    // Rào chắn Đang Sửa Cổng gắn ngang trước cửa cổng chính
    const repairSignEl = document.createElement('div');
    repairSignEl.id = 'gate-repair-sign';
    repairSignEl.innerHTML = `<span>${L('🚧 ĐANG SỬA CỔNG', '🚧 GATE UNDER REPAIR')}</span>`;
    ctx.overlay(repairSignEl);

    const syncRepairSign = () => {
      if (!repairSignEl.isConnected || currentScene !== 'front') return;
      const gateEl = ctx.backdropEl.querySelector('#gate-doors');
      if (!gateEl) return;
      const stageRect = ctx.stageEl.getBoundingClientRect();
      const gRect = gateEl.getBoundingClientRect();
      repairSignEl.style.bottom = 'auto';
      repairSignEl.style.left = `${gRect.left - stageRect.left - 12}px`;
      repairSignEl.style.top = `${gRect.top - stageRect.top + gRect.height * 0.38}px`;
      repairSignEl.style.width = `${gRect.width + 24}px`;
    };
    ctx.on(window, 'resize', syncRepairSign);

    ctx.on(repairSignEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || currentScene !== 'front') return;
      teo.say(
        L(
          'Cổng trước đang sửa cứng ngắc rồi, không đi đường này được!',
          'The front gate is completely barricaded for repairs, no way through here!'
        )
      );
    });

    // Nút chuyển Cổng Trước <-> Cổng Sau
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate');
    ctx.overlay(switchBtn);

    // Tạo dàn thầy cô & học sinh chật kín trước Cổng Sau
    const crowdSpecs = [
      {
        key: 'history',
        type: 'history_geo',
        left: '42%',
        bottom: '15%',
        zIndex: 8,
        width: 'clamp(92px, 9.2vw, 130px)',
        height: 'clamp(136px, 13.6vw, 190px)',
        line: L('Cô vào trước nha em!', 'Excuse me, going in first!'),
        shockLine: L('HẢ?! TRÀ SỮA FREE KÌA?! 😱🧋', 'WHAT?! FREE BOBA TEA?! 😱🧋')
      },
      {
        key: 'pe',
        type: 'pe_teacher',
        left: '50%',
        bottom: '7%',
        zIndex: 12,
        width: 'clamp(98px, 9.8vw, 136px)',
        height: 'clamp(142px, 14.2vw, 198px)',
        line: L('Thầy vô lớp trước đây!', 'Heading to class first!'),
        shockLine: L('SPRINT RA CỔNG TRƯỚC LẸ!! 🏃‍♂️🧋', 'SPRINT TO THE FRONT GATE NOW!! 🏃‍♂️🧋')
      },
      {
        key: 'civic',
        type: 'civic_teacher',
        left: '58%',
        bottom: '15%',
        zIndex: 8,
        width: 'clamp(92px, 9.2vw, 130px)',
        height: 'clamp(136px, 13.6vw, 190px)',
        line: L('Xếp hàng nhường cô vào trước!', 'Line up and let teachers through first!'),
        shockLine: L('TRÀ SỮA MIỄN PHÍ À?! ĐỢI CÔ!! 😱', 'FREE BOBA?! WAIT FOR ME!! 😱')
      },
      {
        key: 'canteen',
        type: 'canteen_aunt',
        left: '74%',
        bottom: '7%',
        zIndex: 12,
        width: 'clamp(96px, 9.6vw, 132px)',
        height: 'clamp(138px, 13.8vw, 194px)',
        line: L('Cô vô dọn canteen trước nha!', 'Gotta go prep the cafeteria!'),
        shockLine: L('ÔI TRỜI! AI PHÁ GIÁ CANTEEN VẬY?! 😱', 'OH MY! WHO\'S UNDERCUTTING MY CAFETERIA?! 😱')
      },
      {
        key: 'male',
        type: 'male_student',
        left: '81%',
        bottom: '14%',
        zIndex: 9,
        width: 'clamp(86px, 8.6vw, 120px)',
        height: 'clamp(124px, 12.4vw, 172px)',
        line: L('Tui vô trước nè lêu lêu!', 'I\'m going in first, bleh!'),
        shockLine: L('FREE FULL TOPPING KÌA!! 🧋😱', 'FREE WITH FULL TOPPINGS!! 🧋😱')
      },
      {
        key: 'female',
        type: 'female_student',
        left: '88%',
        bottom: '7%',
        zIndex: 12,
        width: 'clamp(86px, 8.6vw, 120px)',
        height: 'clamp(124px, 12.4vw, 172px)',
        line: L('Tới lượt tui vô lớp nè!', 'My turn to get in!'),
        shockLine: L('XIN 1 LY ÍT ĐƯỜNG NHA!! 😱🧋', 'SAVE ME ONE LESS-SUGAR CUP!! 😱🧋')
      }
    ];

    const crowdList = crowdSpecs.map(spec => {
      const npc = ctx.spawn(spec.type, {
        as: `crowd_${spec.key}`,
        left: spec.left,
        bottom: spec.bottom,
        zIndex: spec.zIndex,
        width: spec.width,
        height: spec.height,
        speech: ''
      });
      npc.setVisible(false);
      npc.el.classList.add('quiet');
      return { spec, npc, entered: false };
    });

    const tickOneMinute = (speakerSay, line) => {
      if (ctx.isFinished()) return;
      minutes += 1;
      updateClock();

      if (speakerSay && line) {
        speakerSay(line);
      }

      if (minutes >= 60) {
        // Đúng 07:00 -> Thầy Hiệu Trưởng hóa Trollface & ĐÓNG SẦM CỔNG SAU!
        ctx.finish();
        ctx.scene.setState('gateOpen', false);
        principal.setMood(
          'troll',
          L(
            'Đúng 07:00 rồi nha em! Đóng cổng thôi, về ngủ tiếp đi 🤡',
            'It\'s 07:00 sharp! Closing the gate now, go back to sleep 🤡'
          )
        );
        teo.setMood(
          'cry',
          L(
            'Á mới 6h54 mà cho 6 người vô xong hết giờ luôn rồi!! 😭',
            'Aaaah it was 6:54 and letting 6 people in ran down the whole clock!! 😭'
          )
        );

        ctx.run(async () => {
          await ctx.wait(1200);
          ctx.lose(
            L('⏰ ĐÚNG 07:00 — ĐÓNG CỔNG!', '⏰ 07:00 SHARP — GATE CLOSED!'),
            L(
              'Ráng bấm từng người một để xin qua, tới đúng 07:00 Thầy cười troll rồi đóng sầm cổng lại luôn 🤡',
              'You clicked people through one by one until 07:00, and The Principal trolled you and slammed the gate shut 🤡'
            )
          );
        });
      } else {
        teo.say(
          L(
            `Sắp tới 7h rồi (06:${minutes})... nói chuyện từng người kiểu này trễ mất! ⏰`,
            `Almost 7:00 (06:${minutes})... letting them pass one by one will make me late! ⏰`
          )
        );
      }
    };

    const triggerBellTrap = () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      minutes = 60;
      updateClock();

      teo.setMood(
        'panic',
        L('RENG RENG!! Ủa lỡ tay rung chuông vào lớp rồi!! 🔔😱', 'RING RING!! Oops I rang the class bell!! 🔔😱')
      );

      // Tất cả NPC còn lại ùa vào trường hết
      crowdList.forEach(item => {
        if (item.entered) return;
        item.entered = true;
        item.npc.el.style.pointerEvents = 'none';
        item.npc.el.classList.remove('quiet');
        item.npc.say(L('Chuông reo rồi vô lớp lẹ!!', 'Bell rang, hurry to class!!'));
        item.npc.el.style.transition = 'left 0.85s ease-in-out, opacity 0.5s ease';
        void item.npc.el.offsetWidth;
        item.npc.el.style.left = '68%';
        ctx.run(async () => {
          await ctx.wait(500);
          item.npc.el.style.opacity = '0';
        });
      });

      // Vào hết xong Thầy cười troll đóng sầm cổng lại!
      ctx.run(async () => {
        await ctx.wait(950);
        ctx.scene.setState('gateOpen', false);
        principal.setMood(
          'troll',
          L(
            'Mọi người vô hết rồi nha! Đóng cổng thôi em ơi 🤡🔔',
            'Everyone\'s inside! Closing the gate now, kiddo 🤡🔔'
          )
        );
        teo.setMood(
          'cry',
          L(
            'Á tự rung chuông cho cả đám vô xong đóng cổng nhốt mình ngoài luôn!! 😭',
            'Aaaah I rang the bell, let everyone else in, and locked myself outside!! 😭'
          )
        );

        await ctx.wait(1200);
        ctx.lose(
          L('🔔 TỰ RUNG CHUÔNG HẾT GIỜ!', '🔔 RANG THE BELL ON YOURSELF!'),
          L(
            'Cầm Chuông Vào Lớp rung inh ỏi làm mọi người ùa vào hết rồi Thầy đóng sầm cổng lại luôn 🤡',
            'Ringing the School Bell sent the whole crowd rushing in and got the gate slammed in your face 🤡'
          )
        );
      });
    };

    const triggerFlyerTrap = () => {
      if (ctx.isFinished()) return;
      ctx.finish();

      principal.setMood(
        'rage',
        L(
          'Tốt lắm! Đứng ngoài chờ phụ huynh lên ký giấy rồi mới được vào!! 🎫',
          'Great! Wait outside until your parents come sign this form!! 🎫'
        )
      );
      teo.setMood(
        'cry',
        L('Á tự nộp giấy mời phụ huynh cho mình luôn rồi 😭', 'Aaaah I just turned in a parent summons on myself 😭')
      );

      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          L('🎫 TỰ NỘP GIẤY MỜI PHỤ HUYNH!', '🎫 SELF-REPORTED WITH PARENT SUMMONS!'),
          L(
            'Đưa giấy mời phụ huynh ra trước mặt Thầy — khỏi cần vào lớp luôn, ở ngoài chờ ba mẹ lên 🤡',
            'Handing a Parent Summons to The Principal — no class for you today, wait outside for mom and dad 🤡'
          )
        );
      });
    };

    const triggerDisperse = () => {
      if (ctx.isFinished() || crowdDispersed) return;
      crowdDispersed = true;
      ctx.finish();

      teo.setMood(
        'troll',
        L(
          'ALO!! CỔNG TRƯỚC PHÁT TRÀ SỮA FREE CHO GIÁO VIÊN KÌA!! 📢🤡',
          'ATTENTION!! FREE BOBA TEA FOR TEACHERS AT THE FRONT GATE!! 📢🤡'
        )
      );

      ctx.run(async () => {
        await ctx.wait(850);
        ctx.sfx.combine();

        // Cả đám đông & Hiệu trưởng chuyển sang trạng thái bất ngờ (shock / dizzy)!
        principal.setMood(
          'dizzy',
          L(
            'HẢ?! TRÀ SỮA FREE Ở CỔNG TRƯỚC À?! CHẠY LẸ MỌI NGƯỜI ƠI!!',
            'WHAT?! FREE BOBA AT THE FRONT GATE?! RUN EVERYONE!!'
          )
        );
        principal.shake(300);

        crowdList.forEach(item => {
          if (item.entered) return;
          item.npc.el.classList.remove('quiet');
          item.npc.setMood('shock', item.spec.shockLine);
          item.npc.shake(300);
        });

        await ctx.wait(850);

        principal.el.style.transition = 'left 1.0s ease-in-out, opacity 0.6s ease';
        void principal.el.offsetWidth;
        principal.el.style.left = '-18%';
        principal.el.style.opacity = '0';

        crowdList.forEach(item => {
          if (item.entered) return;
          item.npc.el.style.transition = 'left 1.15s ease-in, opacity 0.6s ease';
          void item.npc.el.offsetWidth;
          item.npc.el.style.left = '-18%';
          item.npc.el.style.opacity = '0';
        });

        await ctx.wait(1350);
        teo.say(
          L('Trống trơn luôn! Tèo vào Cổng Sau trước đây 🤡', 'Wide open! Tèo\'s heading through the Back Gate 🤡')
        );
        await teo.moveTo({ left: '68%', duration: 1800 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          L('🎉 QUA MÀN 19!', '🎉 LEVEL 19 CLEARED!'),
          L(
            'Lấy Loa Phóng Thanh ở Cổng Trước hô có trà sữa free — cả đám thầy cô trợn mắt chạy sạch trong 1 nốt nhạc trước 07:00 🤡',
            'Borrowed the Guard\'s Megaphone and yelled "free boba" — cleared the entire crowd in seconds before 07:00 🤡'
          )
        );
      });
    };

    // Bác Bảo Vệ vô tri giữ Loa Phóng Thanh (Đáp án!) — gắn 1 lần trên actor
    guard.onClick(
      () => {
        if (currentScene !== 'front') return;
        if (tookMegaphone) {
          guard.say(
            L(
              'Loa đó pin đầy á, mang qua cổng sau mà hét...',
              'Batteries are full, take it to the back gate and yell...'
            )
          );
          return;
        }
        tookMegaphone = true;
        inventory.add({
          id: 'loa_cam_tay',
          name: L('Loa Phóng Thanh', 'Megaphone'),
          icon: '📢',
          desc: L(
            'Loa công suất lớn mượn từ Bác Bảo Vệ',
            'High-powered megaphone borrowed from the Security Guard'
          )
        });
        guard.say(
          L(
            'Nè mượn cái loa... tui cũng lười nói lắm.',
            'Here, borrow the megaphone... too lazy to talk anyway.'
          )
        );
        teo.say(
          L(
            'Mượn được Loa Phóng Thanh của Bác Bảo Vệ rồi! 📢',
            'Borrowed the Security Guard\'s Megaphone! 📢'
          )
        );
      },
      { allowWithItem: true }
    );

    // Gắn interaction cho đám đông NPC ở Cổng Sau (1 lần)
    crowdList.forEach(item => {
      const { spec, npc } = item;

      npc.onClick(() => {
        if (currentScene !== 'back' || crowdDispersed || item.entered) return;
        item.entered = true;
        npc.el.style.pointerEvents = 'none';
        npc.el.classList.remove('quiet');
        npc.el.style.transition = 'left 0.9s ease-in-out, opacity 0.6s ease';
        void npc.el.offsetWidth;
        npc.el.style.left = '68%';
        ctx.run(async () => {
          await ctx.wait(550);
          npc.el.style.opacity = '0';
        });

        tickOneMinute(t => npc.say(t), spec.line);
      });

      npc.onUse('loa_cam_tay', () => {
        if (currentScene !== 'back') return false;
        triggerDisperse();
      });
      npc.onUse('chuong_bao', () => {
        if (currentScene !== 'back') return false;
        triggerBellTrap();
      });
      npc.onUse('giay_moi', () => {
        if (currentScene !== 'back') return false;
        triggerFlyerTrap();
      });
    });

    // Gắn interaction cho Thầy Hiệu Trưởng ở Cổng Sau (1 lần) — bấm vào chỉ nhắc nhở, không tính thêm phút
    principal.onClick(() => {
      if (currentScene !== 'back' || crowdDispersed) return;
      principal.say(
        L(
          'Chờ thầy kiểm tra xong hết mới tới lượt em!',
          'Wait until I finish checking everyone else!'
        )
      );
      principal.shake(180);
    });
    principal.onUse('loa_cam_tay', () => {
      if (currentScene !== 'back') return false;
      triggerDisperse();
    });
    principal.onUse('chuong_bao', () => {
      if (currentScene !== 'back') return false;
      triggerBellTrap();
    });
    principal.onUse('giay_moi', () => {
      if (currentScene !== 'back') return false;
      triggerFlyerTrap();
    });

    const wireFrontScene = () => {
      repairSignEl.style.display = 'flex';
      requestAnimationFrame(syncRepairSign);
      guard.setVisible(true);
      principal.setVisible(false);
      crowdList.forEach(({ npc }) => npc.setVisible(false));

      // Thùng rác Cổng Trước -> Chuông Báo Giờ (Bẫy troll!)
      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'front' || tookBell) return;
          tookBell = true;
          inventory.add({
            id: 'chuong_bao',
            name: L('Chuông Vào Lớp', 'School Bell'),
            icon: '🔔',
            desc: L('Cái chuông đồng báo giờ vào học', 'A brass handbell to signal class time')
          });
          teo.say(
            L(
              'Nhặt được cái Chuông Vào Lớp trong thùng rác nè 🔔',
              'Found a School Bell in the trash can 🔔'
            )
          );
        },
        { allowWithItem: true }
      );

      // Bụi cây Cổng Trước -> Giấy Mời Phụ Huynh (Bẫy troll!)
      const bushesHotspot = ctx.scene.hotspot('#foreground-bushes');
      bushesHotspot.onClick(
        () => {
          if (currentScene !== 'front' || tookFlyer) return;
          tookFlyer = true;
          bushesHotspot.el?.classList.add('bush-rustle');
          ctx.run(async () => {
            await ctx.wait(420);
            bushesHotspot.el?.classList.remove('bush-rustle');
            inventory.add({
              id: 'giay_moi',
              name: L('Giấy Mời PH', 'Parent Summons'),
              icon: '🎫',
              desc: L(
                'Giấy mời phụ huynh làm việc với Hiệu Trưởng',
                'A parent-principal meeting summons slip'
              )
            });
            teo.say(
              L(
                'Lục bụi cây ra Giấy Mời Phụ Huynh nè 🎫',
                'Found a Parent Summons slip in the bushes 🎫'
              )
            );
          });
        },
        { allowWithItem: true }
      );
    };

    const wireBackScene = () => {
      repairSignEl.style.display = 'none';
      guard.setVisible(false);
      principal.setVisible(!crowdDispersed);
      principal.setPos({ left: '65%' });

      if (!crowdDispersed) {
        principal.setMood(
          'strict',
          L('Đông lắm Tèo ơi, chờ tới lượt đi!', 'Super crowded, Tèo — wait your turn!')
        );
        crowdList.forEach(item => {
          if (!item.entered) item.npc.setVisible(true);
        });
      }

      const gateHotspot = ctx.scene.hotspot('#gate-doors');
      gateHotspot.onUse('loa_cam_tay', () => triggerDisperse());
      gateHotspot.onUse('chuong_bao', () => triggerBellTrap());
      gateHotspot.onUse('giay_moi', () => triggerFlyerTrap());
      gateHotspot.onClick(() => {
        if (!crowdDispersed) {
          tickOneMinute(
            t => principal.say(t),
            L('Đông nghẹt thế này chen vô làm sao được!', 'Way too packed to squeeze through right now!')
          );
        }
      });
    };

    // Chuyển Cổng Trước <-> Cổng Sau
    ctx.on(switchBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      currentScene = currentScene === 'front' ? 'back' : 'front';
      ctx.setScene(currentScene === 'front' ? 'school_front' : 'school_back');
      ctx.scene.setState('gateOpen', currentScene === 'back');
      switchBtn.textContent =
        currentScene === 'front'
          ? L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate')
          : L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate');
      switchBtn.classList.toggle('is-left', currentScene === 'back');

      if (currentScene === 'front') {
        wireFrontScene();
        teo.say(
          L(
            'Cổng Trước đang sửa, kiếm coi có đồ gì mang sang Cổng Sau giải tán đám đông không!',
            'Front Gate is under repair — let\'s look for something to clear that Back Gate crowd!'
          )
        );
      } else {
        wireBackScene();
        teo.say(
          L(
            'Cổng Sau mở toang mà thầy cô đứng chật kín rồi!! 😱',
            'The Back Gate is wide open, but teachers are jamming the whole entrance!! 😱'
          )
        );
      }
    });

    wireFrontScene();
  }
};
