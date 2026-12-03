export const level16 = {
  id: 'level_16',
  title: 'Màn 16: Ánh Xạ Không Gian',
  hint: 'Tèo đang ở ℝ². Thử ánh xạ sang không gian khác xem sao (cẩn thận sập game!)',
  hints: [
    'Đừng chọn ℝ⁰ (biến thành 1 dấu chấm) hay ℝ³ (sập game 2D!). Chỉ có chiều không gian còn lại giúp Tèo nằm dẹt chui qua khe nhỏ thôi!',
    'Chọn ℝ¹ để ép Tèo nằm dẹt như đường thẳng, rồi bấm "➡️ Sang Cổng Sau" tìm khe hở dưới chân tường!',
    {
      text: '1) Bấm "ℝ¹ (Nằm dẹt)" trên thanh ánh xạ.\n2) Bấm "➡️ Sang Cổng Sau".\n3) Bấm vào cái Lỗ Chuột dưới chân tường để chui vào!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentDim !== 1) {
          return [{ el: '.dim-btn[data-dim="1"]', label: '1️⃣ Chọn ℝ¹ (Nằm dẹt)' }];
        }
        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Cổng Sau' }];
        }
        return [{ el: '#mouse-hole', label: '3️⃣ Chui Lỗ Chuột!' }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Tui sống ở ℝ⁰... không có chiều suy nghĩ.'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Đang ở không gian ℝ²... bấm thanh ánh xạ phía trên thử coi? 📐'
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: 'Trong ℝ² thì đừng hòng qua mắt thầy!'
    }
  },

  setup(ctx) {
    const { hud, sfx } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    ctx.scene.setState('gateOpen', false);
    hud.setBadge('📐 08:05 (TRỄ!)', { variant: 'danger' });

    ctx.onCleanup(() => teo.el.classList.remove('dim-r1', 'dim-r0'));

    let currentScene = 'front';
    let currentDim = 2; // 0 | 1 | 2 | 3
    ctx.state.getHintState = () => ({ currentScene, currentDim });

    // Thanh ánh xạ không gian f: R^2 -> R^n
    const dimBarEl = document.createElement('div');
    dimBarEl.id = 'dim-map-bar';
    dimBarEl.innerHTML = `
      <span class="dim-label">📐 Ánh xạ Tèo:</span>
      <button type="button" class="dim-btn" data-dim="0">ℝ⁰ (Điểm)</button>
      <button type="button" class="dim-btn" data-dim="1">ℝ¹ (Nằm dẹt)</button>
      <button type="button" class="dim-btn active" data-dim="2">ℝ² (Mặc định)</button>
      <button type="button" class="dim-btn" data-dim="3">ℝ³ (3D)</button>
    `;
    ctx.overlay(dimBarEl);

    // Nút sang Cổng Sau
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = '➡️ Sang Cổng Sau';
    ctx.overlay(switchBtn);

    // Lỗ chuột ở Cổng Sau
    const mouseHoleEl = document.createElement('div');
    mouseHoleEl.id = 'mouse-hole';
    mouseHoleEl.title = 'Lỗ chuột nhỏ xíu dưới chân tường!';
    mouseHoleEl.style.display = 'none';
    mouseHoleEl.innerHTML = `
      <svg viewBox="0 0 64 40" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 38 L6 22 C6 6, 58 6, 58 22 L58 38 Z" fill="#020617" stroke="#0f172a" stroke-width="3.5" />
        <circle cx="24" cy="24" r="2.2" fill="#fde047" />
        <circle cx="34" cy="24" r="2.2" fill="#fde047" />
      </svg>
    `;
    ctx.overlay(mouseHoleEl);

    // Màn hình BSOD giả lập khi ánh xạ lên R^3
    const bsodEl = document.createElement('div');
    bsodEl.id = 'bsod-overlay';
    bsodEl.innerHTML = `
      <div class="bsod-sad">:(</div>
      <div class="bsod-title">FATAL ERROR: GAME 2D KHÔNG RENDER NỔI KHÔNG GIAN ℝ³!</div>
      <div class="bsod-code">
        Error Code: ERR_DIMENSION_OVERFLOW_R3<br>
        Module: TeoDiHocTre_2D_Engine.js<br>
        Reason: Tèo vừa được ánh xạ lên 3D làm sập card đồ họa SVG...
      </div>
    `;
    ctx.overlay(bsodEl);

    const dimBtns = Array.from(dimBarEl.querySelectorAll('.dim-btn'));

    function setDimension(dim) {
      if (ctx.isFinished()) return;
      currentDim = dim;
      dimBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.dim) === dim));
      teo.el.classList.remove('dim-r1', 'dim-r0');

      if (dim === 3) {
        // Bẫy Scripted Crash khi lên R^3: giữ BSOD tới khi người chơi bấm mới hiện end troll!
        ctx.finish();
        bsodEl.classList.add('show');
        ctx.lose(
          '💥 GAME CRASHED (ℝ³ OVERFLOW)!',
          'Game 2D mà dám ánh xạ Tèo lên không gian 3 chiều ℝ³ — sập luôn engine SVG rồi 🤡'
        );
      } else if (dim === 0) {
        // Bẫy Game Over khi xuống R^0!
        ctx.finish();
        teo.el.classList.add('dim-r0');
        teo.setMood('cry', 'Á em biến thành 1 dấu chấm vô hướng mất tiêu rồi!! • 😭');
        principal.setMood('troll', 'Xuống ℝ⁰ thì đứng yên làm 1 điểm trên mặt đất luôn đi em 🤡');

        ctx.run(async () => {
          await ctx.wait(1250);
          ctx.lose(
            '⚫ BIẾN THÀNH ĐIỂM ℝ⁰!',
            'Ánh xạ xuống 0 chiều (ℝ⁰) làm Tèo mất hết kích thước thành 1 dấu chấm — hết đường đi học 🤡'
          );
        });
      } else if (dim === 1) {
        // Ánh xạ xuống R^1 -> Tèo nằm dẹt 1D!
        teo.el.classList.add('dim-r1');
        teo.setMood(
          'troll',
          currentScene === 'back'
            ? 'Nằm dẹt 1D rồi! Chui vô cái lỗ chuột kia thôi 🐭🤡'
            : 'Nằm dẹt 1D rồi! Nhưng cổng trước vẫn khóa... thử sang Cổng Sau coi?'
        );
      } else {
        teo.setMood('confused', 'Trở lại ℝ² bình thường rồi!');
      }
    }

    dimBtns.forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        setDimension(Number(btn.dataset.dim));
      });
    });

    const triggerFrontTrap = () => {
      if (ctx.isFinished() || currentScene !== 'front') return;
      ctx.finish();

      if (currentDim === 1) {
        principal.setMood('troll', 'Nằm dẹt như sợi chỉ trước cổng trước thầy vẫn thấy nha Tèo 🤡');
        teo.setMood('cry');
        ctx.run(async () => {
          await ctx.wait(900);
          ctx.lose(
            '📏 NẰM DẸT VẪN BỊ THẤY!',
            'Cổng trước khóa điện + Thầy đứng sờ sờ, nằm dẹt ở đây cũng thua thôi em 🤡'
          );
        });
      } else {
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', 'Á á cổng có điện 220V!! ⚡');
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            '⚡ CỔNG VẪN CÓ ĐIỆN!',
            'Ánh xạ Tèo sang chiều khác rồi tìm đường chui vào thử xem 🤡'
          );
        });
      }
    };

    principal.onClick(triggerFrontTrap);

    function syncMouseHole() {
      if (currentScene !== 'back') return;
      const backWallEl = ctx.backdropEl.querySelector('#left-wall');
      if (!backWallEl) return;
      const stageRect = ctx.stageEl.getBoundingClientRect();
      const wallRect = backWallEl.getBoundingClientRect();
      mouseHoleEl.style.bottom = 'auto';
      mouseHoleEl.style.top = `${wallRect.bottom - stageRect.top - 34}px`;
    }

    ctx.on(window, 'resize', syncMouseHole);

    function wireFrontScene() {
      principal.setVisible(true);
      guard.setVisible(true);
      mouseHoleEl.style.display = 'none';

      ctx.scene.hotspot('#gate-doors').onClick(triggerFrontTrap);
      ctx.scene.hotspot('#gate-lock').onClick(triggerFrontTrap);
    }

    function wireBackScene() {
      principal.setVisible(false);
      guard.setVisible(false);
      mouseHoleEl.style.display = 'block';

      requestAnimationFrame(syncMouseHole);

      const triggerBackGate = () => {
        if (ctx.isFinished() || currentScene !== 'back') return;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', 'Á á cổng sau vẫn có điện 220V!! ⚡');
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            '⚡ CỔNG SAU CÓ ĐIỆN!',
            'Cổng sau khóa điện rồi, nhìn kỹ dưới chân tường có cái lỗ nhỏ xíu kìa 🤡'
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerBackGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerBackGate);
    }

    // Bấm Lỗ Chuột ở Cổng Sau
    ctx.on(mouseHoleEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || currentScene !== 'back') return;

      if (currentDim !== 1) {
        teo.say('Lỗ chuột nhỏ xíu, thân hình ℝ² sao mà chui lọt được! 🤔');
        return;
      }

      // ĐÁP ÁN QUA MÀN: Đang ở R^1 (nằm dẹt) -> Trườn thẳng vào lỗ chuột Cổng Sau!
      ctx.finish();
      teo.say('Biến hình ℝ¹ nằm dẹt chui lỗ chuột vào trường luôn!! 🐭🤡');

      ctx.run(async () => {
        await ctx.wait(450);
        await teo.moveTo({ left: '49%', bottom: '24%', duration: 1700 });
        await teo.fadeOut(800);
        ctx.win(
          '🎉 QUA MÀN 16!',
          'Ánh xạ Tèo xuống ℝ¹ nằm dẹt rồi sang Cổng Sau chui gọn qua lỗ chuột vào trường — đỉnh cao đại số tuyến tính 🤡'
        );
      });
    });

    // Chuyển qua lại Cổng Trước <-> Cổng Sau
    ctx.on(switchBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      currentScene = currentScene === 'front' ? 'back' : 'front';
      ctx.setScene(currentScene === 'front' ? 'school_front' : 'school_back');
      ctx.scene.setState('gateOpen', false);
      switchBtn.textContent = currentScene === 'front' ? '➡️ Sang Cổng Sau' : '⬅️ Về Cổng Trước';
      switchBtn.classList.toggle('is-left', currentScene === 'back');

      if (currentScene === 'front') {
        wireFrontScene();
        teo.say('Quay lại Cổng Trước rồi!');
      } else {
        wireBackScene();
        teo.say(
          currentDim === 1
            ? 'Ối! Cổng Sau có cái lỗ chuột vừa khít với người ℝ¹ nằm dẹt nè! 🐭'
            : 'Cổng Sau khóa luôn... dưới chân tường có cái lỗ chuột bé tí kìa!'
        );
      }
    });

    wireFrontScene();
  }
};
