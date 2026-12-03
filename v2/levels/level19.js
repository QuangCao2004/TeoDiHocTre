export const level19 = {
  id: 'level_19',
  title: 'Màn 19: Kẹt Xe Cổng Sau',
  hint: 'Cổng trước đang sửa, Cổng sau chật kín thầy cô! Đừng bấm từng người kẻo tới 07:00 đó...',
  hints: [
    'Nếu sang Cổng Sau mà bấm từng người vào thì đồng hồ sẽ nhảy tới 07:00 và đóng sầm cổng! Chuông và Giấy mời PH cũng là bẫy.',
    'Ở Cổng Trước, Bác Bảo Vệ đang giữ một món đồ giúp hô hào cực to để giải tán cả đám đông ở Cổng Sau trong tích tắc!',
    {
      text: '1) Ở Cổng Trước, bấm Bác Bảo Vệ mượn Loa Phóng Thanh 📢.\n2) Bấm "➡️ Sang Cổng Sau".\n3) Chọn Loa Phóng Thanh rồi bấm vào Thầy hoặc đám đông để hét giải tán!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.tookMegaphone) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Về Cổng Trước' }];
          }
          return [{ el: ctx.actor('guard')?.el, label: '1️⃣ Mượn Loa của Bác Bảo Vệ' }];
        }
        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Cổng Sau' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'loa_cam_tay') {
          return [{ selector: '.tk-inv-slot[data-item-id="loa_cam_tay"]', label: '3️⃣ Chọn Loa Phóng Thanh' }];
        }
        return [{ el: ctx.actor('principal')?.el, label: '3️⃣ Bấm Thầy để hét giải tán!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Cổng trước đang sửa... qua cổng sau thử đi em.'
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
      speech: 'Cổng trước đang sửa mất rồi! Chắc phải sang Cổng Sau... 🚧'
    }
  },

  setup(ctx) {
    const { hud, inventory } = ctx;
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
        hud.setBadge(`⏰ 06:${minutes} (SỚM!)`, { variant: 'success', date: 'Thứ 7, 21/10/20XX' });
      } else {
        hud.setBadge('⏰ 07:00 (TRỄ!)', { variant: 'danger', date: 'Thứ 7, 21/10/20XX' });
      }
    };
    updateClock();

    // Rào chắn Đang Sửa Cổng gắn ngang trước cửa cổng chính
    const repairSignEl = document.createElement('div');
    repairSignEl.id = 'gate-repair-sign';
    repairSignEl.innerHTML = '<span>🚧 ĐANG SỬA CỔNG</span>';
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
      teo.say('Cổng trước đang sửa cứng ngắc rồi, không đi đường này được!');
    });

    // Nút chuyển Cổng Trước <-> Cổng Sau
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = '➡️ Sang Cổng Sau';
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
        line: 'Cô vào trước nha em!',
        shockLine: 'HẢ?! TRÀ SỮA FREE KÌA?! 😱🧋'
      },
      {
        key: 'pe',
        type: 'pe_teacher',
        left: '50%',
        bottom: '7%',
        zIndex: 12,
        width: 'clamp(98px, 9.8vw, 136px)',
        height: 'clamp(142px, 14.2vw, 198px)',
        line: 'Thầy vô lớp trước đây!',
        shockLine: 'SPRINT RA CỔNG TRƯỚC LẸ!! 🏃‍♂️🧋'
      },
      {
        key: 'civic',
        type: 'civic_teacher',
        left: '58%',
        bottom: '15%',
        zIndex: 8,
        width: 'clamp(92px, 9.2vw, 130px)',
        height: 'clamp(136px, 13.6vw, 190px)',
        line: 'Xếp hàng nhường cô vào trước!',
        shockLine: 'TRÀ SỮA MIỄN PHÍ À?! ĐỢI CÔ!! 😱'
      },
      {
        key: 'canteen',
        type: 'canteen_aunt',
        left: '74%',
        bottom: '7%',
        zIndex: 12,
        width: 'clamp(96px, 9.6vw, 132px)',
        height: 'clamp(138px, 13.8vw, 194px)',
        line: 'Cô vô dọn canteen trước nha!',
        shockLine: 'ÔI TRỜI! AI PHÁ GIÁ CANTEEN VẬY?! 😱'
      },
      {
        key: 'male',
        type: 'male_student',
        left: '81%',
        bottom: '14%',
        zIndex: 9,
        width: 'clamp(86px, 8.6vw, 120px)',
        height: 'clamp(124px, 12.4vw, 172px)',
        line: 'Tui vô trước nè lêu lêu!',
        shockLine: 'FREE FULL TOPPING KÌA!! 🧋😱'
      },
      {
        key: 'female',
        type: 'female_student',
        left: '88%',
        bottom: '7%',
        zIndex: 12,
        width: 'clamp(86px, 8.6vw, 120px)',
        height: 'clamp(124px, 12.4vw, 172px)',
        line: 'Tới lượt tui vô lớp nè!',
        shockLine: 'XIN 1 LY ÍT ĐƯỜNG NHA!! 😱🧋'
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
          'Đúng 07:00 rồi nha em! Đóng cổng thôi, về ngủ tiếp đi 🤡'
        );
        teo.setMood(
          'cry',
          'Á mới 6h54 mà cho 6 người vô xong hết giờ luôn rồi!! 😭'
        );

        ctx.run(async () => {
          await ctx.wait(1200);
          ctx.lose(
            '⏰ ĐÚNG 07:00 — ĐÓNG CỔNG!',
            'Ráng bấm từng người một để xin qua, tới đúng 07:00 Thầy cười troll rồi đóng sầm cổng lại luôn 🤡'
          );
        });
      } else {
        teo.say(
          `Sắp tới 7h rồi (06:${minutes})... nói chuyện từng người kiểu này trễ mất! ⏰`
        );
      }
    };

    const triggerBellTrap = () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      minutes = 60;
      updateClock();

      teo.setMood('panic', 'RENG RENG!! Ủa lỡ tay rung chuông vào lớp rồi!! 🔔😱');

      // Tất cả NPC còn lại ùa vào trường hết
      crowdList.forEach(item => {
        if (item.entered) return;
        item.entered = true;
        item.npc.el.style.pointerEvents = 'none';
        item.npc.el.classList.remove('quiet');
        item.npc.say('Chuông reo rồi vô lớp lẹ!!');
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
        principal.setMood('troll', 'Mọi người vô hết rồi nha! Đóng cổng thôi em ơi 🤡🔔');
        teo.setMood(
          'cry',
          'Á tự rung chuông cho cả đám vô xong đóng cổng nhốt mình ngoài luôn!! 😭'
        );

        await ctx.wait(1200);
        ctx.lose(
          '🔔 TỰ RUNG CHUÔNG HẾT GIỜ!',
          'Cầm Chuông Vào Lớp rung inh ỏi làm mọi người ùa vào hết rồi Thầy đóng sầm cổng lại luôn 🤡'
        );
      });
    };

    const triggerFlyerTrap = () => {
      if (ctx.isFinished()) return;
      ctx.finish();

      principal.setMood(
        'rage',
        'Tốt lắm! Đứng ngoài chờ phụ huynh lên ký giấy rồi mới được vào!! 🎫'
      );
      teo.setMood('cry', 'Á tự nộp giấy mời phụ huynh cho mình luôn rồi 😭');

      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          '🎫 TỰ NỘP GIẤY MỜI PHỤ HUYNH!',
          'Đưa giấy mời phụ huynh ra trước mặt Thầy — khỏi cần vào lớp luôn, ở ngoài chờ ba mẹ lên 🤡'
        );
      });
    };

    const triggerDisperse = () => {
      if (ctx.isFinished() || crowdDispersed) return;
      crowdDispersed = true;
      ctx.finish();

      teo.setMood(
        'troll',
        'ALO!! CỔNG TRƯỚC PHÁT TRÀ SỮA FREE CHO GIÁO VIÊN KÌA!! 📢🤡'
      );

      ctx.run(async () => {
        await ctx.wait(850);
        ctx.sfx.combine();

        // Cả đám đông & Hiệu trưởng chuyển sang trạng thái bất ngờ (shock / dizzy)!
        principal.setMood(
          'dizzy',
          'HẢ?! TRÀ SỮA FREE Ở CỔNG TRƯỚC À?! CHẠY LẸ MỌI NGƯỜI ƠI!!'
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
        teo.say('Trống trơn luôn! Tèo vào Cổng Sau trước đây 🤡');
        await teo.moveTo({ left: '68%', duration: 1800 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(800);

        ctx.win(
          '🎉 QUA MÀN 19!',
          'Lấy Loa Phóng Thanh ở Cổng Trước hô có trà sữa free — cả đám thầy cô trợn mắt chạy sạch trong 1 nốt nhạc trước 07:00 🤡'
        );
      });
    };

    // Bác Bảo Vệ vô tri giữ Loa Phóng Thanh (Đáp án!) — gắn 1 lần trên actor
    guard.onClick(
      () => {
        if (currentScene !== 'front') return;
        if (tookMegaphone) {
          guard.say('Loa đó pin đầy á, mang qua cổng sau mà hét...');
          return;
        }
        tookMegaphone = true;
        inventory.add({
          id: 'loa_cam_tay',
          name: 'Loa Phóng Thanh',
          icon: '📢',
          desc: 'Loa công suất lớn mượn từ Bác Bảo Vệ'
        });
        guard.say('Nè mượn cái loa... tui cũng lười nói lắm.');
        teo.say('Mượn được Loa Phóng Thanh của Bác Bảo Vệ rồi! 📢');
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
      principal.say('Chờ thầy kiểm tra xong hết mới tới lượt em!');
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
            name: 'Chuông Vào Lớp',
            icon: '🔔',
            desc: 'Cái chuông đồng báo giờ vào học'
          });
          teo.say('Nhặt được cái Chuông Vào Lớp trong thùng rác nè 🔔');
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
              name: 'Giấy Mời PH',
              icon: '🎫',
              desc: 'Giấy mời phụ huynh làm việc với Hiệu Trưởng'
            });
            teo.say('Lục bụi cây ra Giấy Mời Phụ Huynh nè 🎫');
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
        principal.setMood('strict', 'Đông lắm Tèo ơi, chờ tới lượt đi!');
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
            'Đông nghẹt thế này chen vô làm sao được!'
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
        currentScene === 'front' ? '➡️ Sang Cổng Sau' : '⬅️ Về Cổng Trước';
      switchBtn.classList.toggle('is-left', currentScene === 'back');

      if (currentScene === 'front') {
        wireFrontScene();
        teo.say(
          'Cổng Trước đang sửa, kiếm coi có đồ gì mang sang Cổng Sau giải tán đám đông không!'
        );
      } else {
        wireBackScene();
        teo.say('Cổng Sau mở toang mà thầy cô đứng chật kín rồi!! 😱');
      }
    });

    wireFrontScene();
  }
};
