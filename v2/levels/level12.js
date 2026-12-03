export const level12 = {
  id: 'level_12',
  title: 'Màn 12: Cái Thang Phản Chủ',
  hint: 'Bấm chữ H bỏ vào túi rồi chọn chỗ đặt thang! Nhưng trèo ở đâu cũng có biến đó...',
  hints: [
    'Chữ "H" trên biển trường vẫn bóc được thành Thang, nhưng trèo tường ở Cổng Trước hay Cổng Sau đều dính bẫy! Phải tìm lối đi bên dưới.',
    'Bấm "➡️ Sang Cổng Sau" ở cạnh phải màn hình! Dưới đất ở Cổng Sau có một cái Nắp Cống có thể mở được.',
    {
      text: '1) Bấm chữ "H" trên biển "THCS" lấy Thang Chữ H.\n2) Bấm "➡️ Sang Cổng Sau".\n3) Bấm mở Nắp Cống dưới đất.\n4) Chọn Thang Chữ H rồi thả xuống hố cống!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.pickedLadder) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Về Cổng Trước lấy H' }];
          }
          return [{ el: '#sign-letter-h', label: '1️⃣ Bấm lấy chữ H' }];
        }
        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Cổng Sau' }];
        }
        if (!s.manholeOpen) {
          return [{ el: '#back-manhole', label: '3️⃣ Mở Nắp Cống' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'thang_h') {
          return [{ selector: '.tk-inv-slot[data-item-id="thang_h"]', label: '4️⃣ Chọn Thang Chữ H' }];
        }
        return [{ el: s.manholeOpenOverlay, label: '4️⃣ Thả thang xuống cống!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: '... (Vô tri như mọi ngày)'
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Bác bảo vệ vẫn vô tri... mà chữ H trên biển trường lại bóc được kìa! 🤔'
    },
    principal: {
      left: '38%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    ctx.scene.setState('gateOpen', false);
    principal.setVisible(false);
    hud.setBadge('⏰ 07:55 (TRỄ!)', { variant: 'danger', date: 'Thứ 7, 17/09/20XX' });

    const guardLines = [
      '... (Vô tri như mọi ngày)',
      'Đừng nhìn tui, tui chỉ là bảo vệ vô tri...',
      'Hết giờ rồi, cổng khóa cứng ngắc.'
    ];
    let guardIdx = 1;
    guard.onClick(() => {
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    let currentScene = 'front';
    let manholeOpen = false;
    let pickedLadder = false;
    let ladderEl = null;
    let manholeOpenOverlay = null;
    ctx.state.getHintState = () => ({ currentScene, pickedLadder, manholeOpen, manholeOpenOverlay });

    // Nút chuyển qua lại giữa Cổng Trước <-> Cổng Sau
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = '➡️ Sang Cổng Sau';
    ctx.overlay(switchBtn);

    // Con chó dữ (chỉ xuất hiện khi trèo tường ở Cổng Sau)
    const dogEl = document.createElement('div');
    dogEl.id = 'chase-dog';
    dogEl.innerHTML = `
      <div class="tk-speech" style="top:-34px; display:block;">GÂU GÂU!! 🐕💢</div>
      <svg viewBox="0 0 130 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="65" cy="92" rx="38" ry="6" fill="rgba(0,0,0,0.22)" />
        <rect x="34" y="64" width="12" height="24" rx="4" fill="#92400e" stroke="#0f172a" stroke-width="3" />
        <rect x="82" y="64" width="12" height="24" rx="4" fill="#92400e" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="64" cy="54" rx="32" ry="18" fill="#b45309" stroke="#0f172a" stroke-width="3.5" />
        <path d="M92 48 Q110 34 106 54" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round" />
        <circle cx="32" cy="38" r="20" fill="#b45309" stroke="#0f172a" stroke-width="3.5" />
        <polygon points="18,24 12,8 28,20" fill="#78350f" stroke="#0f172a" stroke-width="2.8" />
        <polygon points="44,24 50,8 34,20" fill="#78350f" stroke="#0f172a" stroke-width="2.8" />
        <circle cx="24" cy="36" r="3" fill="#dc2626" />
        <circle cx="38" cy="36" r="3" fill="#dc2626" />
        <ellipse cx="26" cy="46" rx="8" ry="5" fill="#7f1d1d" stroke="#0f172a" stroke-width="2.2" />
      </svg>
    `;
    ctx.overlay(dogEl);

    function wireGateTraps() {
      const triggerGateTrap = () => {
        if (ctx.isFinished()) return;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', 'Á á cổng vẫn có điện 220V!! ⚡');
        ctx.run(async () => {
          await ctx.wait(650);
          ctx.lose(
            '⚡ VẪN BỊ GIẬT!',
            'Dù cổng trước hay cổng sau thì cổng khóa vẫn có điện 220V nha em 🤡'
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });
    }

    function placeLadderVisualOnWall(wallEl) {
      const stageRect = ctx.stageEl.getBoundingClientRect();
      const wallRect = wallEl.getBoundingClientRect();
      const ladderLeft = wallRect.left - stageRect.left + wallRect.width * 0.26;

      if (!ladderEl) {
        ladderEl = document.createElement('div');
        ladderEl.id = 'ladder-h';
        ctx.overlay(ladderEl);
      }
      ladderEl.classList.remove('dragging');
      ladderEl.classList.add('as-ladder');
      ladderEl.style.display = 'flex';
      ladderEl.style.left = `${ladderLeft}px`;
      ladderEl.style.top = `${wallRect.top - stageRect.top - 14}px`;
      ladderEl.style.width = '54px';
      ladderEl.style.height = `${wallRect.height + 22}px`;
      return { ladderLeft, stageRect };
    }

    function setupFrontScene() {
      const signSpot = ctx.scene.hotspot('#sign-letter-h');
      const frontWallSpot = ctx.scene.hotspot('#left-wall');
      const rulesBoardEl = ctx.scene.hotspot('#rules-board').el;
      if (rulesBoardEl) rulesBoardEl.style.pointerEvents = 'none';

      // Bấm chữ "H" trên biển "TRƯỜNG THCS TROLL" -> Bỏ thẳng Thang Chữ H vào Túi đồ!
      if (signSpot.el && !pickedLadder) {
        signSpot.el.style.opacity = '1';
        signSpot.onClick(
          () => {
            if (ctx.isFinished() || pickedLadder || currentScene !== 'front') return;
            pickedLadder = true;
            signSpot.el.style.opacity = '0';
            inventory.add({
              id: 'thang_h',
              name: 'Thang Chữ H',
              icon: '🪜',
              desc: 'Bấm lên tường hoặc chỗ nào đó để tự đặt thang!'
            });
            teo.say('Bỏ Thang Chữ H vào túi rồi! Bấm lên tường hoặc mang sang Cổng Sau thử xem 🪜');
          },
          { allowWithItem: true }
        );
      } else if (signSpot.el && pickedLadder) {
        signSpot.el.style.opacity = '0';
      }

      // BẪY LỪA 1: Dùng Thang Chữ H bấm lên Tường Trái ở Cổng Trước -> Tự đặt thang & Thầy ambush trước tường!
      frontWallSpot.onUse('thang_h', () => {
        if (ctx.isFinished() || currentScene !== 'front') return;
        ctx.finish();

        const { ladderLeft } = placeLadderVisualOnWall(frontWallSpot.el);
        teo.setMood('troll', 'Đặt thang chữ H quá mượt... ủa khoan?! 🤡');

        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: `${ladderLeft - 45}px`, duration: 1000 });
          await teo.moveTo({ bottom: '34%', duration: 800 });

          // Thầy xuất hiện ngay phía trước bức tường ambush Tèo!
          principal.setVisible(true);
          principal.setPos({ left: '38%', bottom: '13%', zIndex: 11 });
          principal.setMood('troll', 'Bắt bài Màn 2 rồi nha em! Thầy canh sẵn chỗ này nãy giờ 🤡');
          teo.setMood('panic', 'Á thầy núp đâu chui ra đứng trước tường luôn vậy?! 😭');

          await ctx.wait(1200);
          ctx.lose(
            '🤡 BỊ BẮT BÀI RỒI!',
            'Đặt thang chữ H trèo tường Cổng Trước thì Thầy xuất hiện ngay trước tường tóm gọn luôn 🤡'
          );
        });
      });
    }

    function setupBackScene() {
      const backWallSpot = ctx.scene.hotspot('#left-wall');
      const manholeSpot = ctx.scene.hotspot('#back-manhole');

      // Bấm Nắp Cống -> Mở nắp cống lộ đường hầm ngầm!
      manholeSpot.onClick(() => {
        if (ctx.isFinished() || manholeOpen || currentScene !== 'back') return;
        manholeOpen = true;

        const stageRect = ctx.stageEl.getBoundingClientRect();
        const mRect = manholeSpot.el.getBoundingClientRect();

        manholeOpenOverlay = document.createElement('div');
        manholeOpenOverlay.style.position = 'absolute';
        manholeOpenOverlay.style.left = `${mRect.left - stageRect.left}px`;
        manholeOpenOverlay.style.top = `${mRect.top - stageRect.top}px`;
        manholeOpenOverlay.style.width = `${mRect.width}px`;
        manholeOpenOverlay.style.height = `${mRect.height}px`;
        manholeOpenOverlay.style.borderRadius = '50%';
        manholeOpenOverlay.style.background = '#020617';
        manholeOpenOverlay.style.border = '3px solid #0f172a';
        manholeOpenOverlay.style.zIndex = '8';
        manholeOpenOverlay.style.cursor = 'pointer';
        ctx.overlay(manholeOpenOverlay);

        teo.say('Mở nắp cống rồi! Sâu quá, phải có cái thang mới leo xuống được 🕳️');

        // ĐÁP ÁN QUA MÀN: Thả Thang Chữ H xuống Nắp Cống đã mở!
        ctx.on(manholeOpenOverlay, 'click', e => {
          if (ctx.isFinished()) return;
          if (inventory.getSelected()?.id !== 'thang_h') return;
          e.stopPropagation();

          inventory.remove('thang_h');
          ctx.finish();
          teo.setMood('troll', 'Thả Thang Chữ H xuống cống! Né cả Thầy lẫn Chó dữ luôn 🤡🪜');

          ctx.run(async () => {
            await ctx.wait(550);
            const targetLeft = mRect.left - stageRect.left + mRect.width / 2 - teo.el.offsetWidth / 2;
            await teo.moveTo({ left: `${targetLeft}px`, duration: 1150 });

            teo.el.style.transition = 'bottom 0.9s ease-in-out, transform 0.6s ease, opacity 0.65s ease';
            void teo.el.offsetWidth;
            teo.el.style.bottom = '8%';
            teo.el.style.transform = 'scale(0.2)';
            teo.el.style.opacity = '0';
            await ctx.wait(900);

            ctx.win(
              '🎉 QUA MÀN 12!',
              'Cổng trước bị Thầy núp sau tường, cổng sau có Chó dữ — Tèo thả Thang Chữ H xuống cống chui thẳng vào trường 🤡'
            );
          });
        });
      });

      // BẪY LỪA 2: Bấm Thang Chữ H lên tường Cổng Sau -> Tự đặt thang & Bị Chó Dữ dí!
      backWallSpot.onUse('thang_h', () => {
        if (ctx.isFinished() || currentScene !== 'back') return;
        ctx.finish();

        const { ladderLeft } = placeLadderVisualOnWall(backWallSpot.el);
        teo.setMood('troll', 'Đặt thang leo tường cổng sau quá ngon luôn 🤡');

        ctx.run(async () => {
          await ctx.wait(400);
          await teo.moveTo({ left: `${ladderLeft - 45}px`, bottom: '34%', duration: 850 });

          teo.setPos({ left: '28%', bottom: '13%' });
          dogEl.style.display = 'block';
          dogEl.style.left = '66%';
          teo.setMood('panic', 'Ủa khoan... Á CHÓ DỮ!! 🐕😱');
          await ctx.wait(700);

          teo.el.style.transition = 'left 1.05s ease-in-out';
          void teo.el.offsetWidth;
          teo.el.style.left = '-16%';
          dogEl.style.left = '-4%';
          teo.setMood('cry', 'CỨU EM VỚI BẢNG GHI CHÓ DỮ LÀ THẬT HUHU!! 😭🐕');
          await ctx.wait(1250);

          ctx.lose(
            '🐕 BỊ CHÓ DÍ CHẠY TÉ KHÓI!',
            'Trên tường Cổng Sau ghi rõ "CÓ CHÓ DỮ" mà vẫn đặt thang trèo qua — bị dí chạy mất dép luôn 🤡'
          );
        });
      });
    }

    wireGateTraps();
    setupFrontScene();

    // Chuyển qua lại Cổng Trước <-> Cổng Sau
    ctx.on(switchBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      currentScene = currentScene === 'front' ? 'back' : 'front';
      ctx.setScene(currentScene === 'front' ? 'school_front' : 'school_back');
      ctx.scene.setState('gateOpen', false);
      switchBtn.textContent = currentScene === 'front' ? '➡️ Sang Cổng Sau' : '⬅️ Về Cổng Trước';
      switchBtn.classList.toggle('is-left', currentScene === 'back');

      if (manholeOpenOverlay?.parentNode) {
        manholeOpenOverlay.parentNode.removeChild(manholeOpenOverlay);
        manholeOpenOverlay = null;
      }
      if (ladderEl) ladderEl.style.display = 'none';
      manholeOpen = false;

      wireGateTraps();
      if (currentScene === 'front') {
        guard.setVisible(true);
        setupFrontScene();
        teo.say('Quay lại Cổng Trước rồi!');
      } else {
        guard.setVisible(false);
        setupBackScene();
        teo.say('Cổng Sau khóa luôn... trên tường ghi "CẤM TRÈO TƯỜNG (CÓ CHÓ DỮ)" kìa! 🤔');
      }
    });
  }
};
