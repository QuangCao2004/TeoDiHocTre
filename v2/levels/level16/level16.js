export const level16 = {
  id: 'level_16',
  styles: [new URL('./level16.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 16: Ánh Xạ Không Gian',
    en: 'Level 16: Spatial Mapping'
  },
  hint: {
    vi: 'Tèo đang ở ℝ². Thử ánh xạ sang không gian khác xem sao (cẩn thận sập game!)',
    en: 'Tèo is currently in ℝ². Try mapping him into a different dimension (careful not to crash the game!)'
  },
  hints: [
    {
      vi: 'Đừng chọn ℝ⁰ (biến thành 1 dấu chấm) hay ℝ³ (sập game 2D!). Chỉ có chiều không gian còn lại giúp Tèo nằm dẹt chui qua khe nhỏ thôi!',
      en: 'Don\'t pick ℝ⁰ (turns into a single dot) or ℝ³ (crashes the 2D game!). Only the remaining dimension flattens Tèo enough to squeeze through a tiny gap!'
    },
    {
      vi: 'Chọn ℝ¹ để ép Tèo nằm dẹt như đường thẳng, rồi bấm "➡️ Sang Cổng Sau" tìm khe hở dưới chân tường!',
      en: 'Select ℝ¹ to squash Tèo flat as a 1D line, then click "➡️ Go to Back Gate" to look for a gap at the base of the wall!'
    },
    {
      text: {
        vi: '1) Bấm "ℝ¹ (Nằm dẹt)" trên thanh ánh xạ.\n2) Bấm "➡️ Sang Cổng Sau".\n3) Bấm vào cái Lỗ Chuột dưới chân tường để chui vào!',
        en: '1) Click "ℝ¹ (Flat 1D)" on the mapping bar.\n2) Click "➡️ Go to Back Gate".\n3) Click the Mouse Hole at the bottom of the wall to slither in!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentDim !== 1) {
          return [{ el: '.dim-btn[data-dim="1"]', label: ctx.L('1️⃣ Chọn ℝ¹ (Nằm dẹt)', '1️⃣ Pick ℝ¹ (Flat 1D)') }];
        }
        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Cổng Sau', '2️⃣ Go to Back Gate') }];
        }
        return [{ el: '#mouse-hole', label: ctx.L('3️⃣ Chui Lỗ Chuột!', '3️⃣ Enter Mouse Hole!') }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Tui sống ở ℝ⁰... không có chiều suy nghĩ.',
        en: 'I live in ℝ⁰... zero dimensions of thought.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Đang ở không gian ℝ²... bấm thanh ánh xạ phía trên thử coi? 📐',
        en: 'Stuck in ℝ² space... what if I click that dimension bar up top? 📐'
      }
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: {
        vi: 'Trong ℝ² thì đừng hòng qua mắt thầy!',
        en: 'In ℝ², you\'ll never slip past my eyes!'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 08:05 (TRỄ!)', '⏰ 08:05 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 4, 18/10/20XX', 'Wed, 18/10/20XX')
    });

    ctx.onCleanup(() => teo.el.classList.remove('dim-r1', 'dim-r0'));

    let currentScene = 'front';
    let currentDim = 2; // 0 | 1 | 2 | 3
    ctx.state.getHintState = () => ({ currentScene, currentDim });

    // Thanh ánh xạ không gian f: R^2 -> R^n
    const dimBarEl = document.createElement('div');
    dimBarEl.id = 'dim-map-bar';
    dimBarEl.innerHTML = `
      <span class="dim-label">${L('📐 Ánh xạ Tèo:', '📐 Map Tèo:')}</span>
      <button type="button" class="dim-btn" data-dim="0">${L('ℝ⁰ (Điểm)', 'ℝ⁰ (Point)')}</button>
      <button type="button" class="dim-btn" data-dim="1">${L('ℝ¹ (Nằm dẹt)', 'ℝ¹ (Flat 1D)')}</button>
      <button type="button" class="dim-btn active" data-dim="2">${L('ℝ² (Mặc định)', 'ℝ² (Default)')}</button>
      <button type="button" class="dim-btn" data-dim="3">${L('ℝ³ (3D)', 'ℝ³ (3D)')}</button>
    `;
    ctx.overlay(dimBarEl);

    // Nút sang Cổng Sau
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate');
    ctx.overlay(switchBtn);

    // Lỗ chuột ở Cổng Sau
    const mouseHoleEl = document.createElement('div');
    mouseHoleEl.id = 'mouse-hole';
    mouseHoleEl.title = L('Lỗ chuột nhỏ xíu dưới chân tường!', 'Tiny mouse hole at the base of the wall!');
    mouseHoleEl.setAttribute('role', 'button');
    mouseHoleEl.setAttribute('aria-label', L('Lỗ chuột dưới chân tường', 'Mouse hole at the base of the wall'));
    mouseHoleEl.style.display = 'none';
    mouseHoleEl.innerHTML = `
      <svg viewBox="0 0 92 60" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Vệt nứt gạch quanh cửa hang -->
        <path d="M12 30 L4 26 M16 18 L10 10 M58 16 L66 10 M62 28 L70 25" stroke="#92400e" stroke-width="2.2" stroke-linecap="round" opacity="0.8" />

        <!-- Viền vữa/gạch vỡ bao quanh vòm hang -->
        <path d="M12 52 L12 29 C12 7, 64 7, 64 29 L64 52 Z" fill="#b45309" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />

        <!-- Hốc hang tối sâu bên trong -->
        <path d="M18 52 L18 31 C18 14, 58 14, 58 31 L58 52 Z" fill="#0f172a" />
        <path d="M22 52 L22 33 C22 19, 54 19, 54 33 L54 52 Z" fill="#1e293b" opacity="0.55" />

        <!-- Chú chuột nhỏ ló đầu ra khỏi hang -->
        <circle cx="29" cy="32" r="5.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" />
        <circle cx="29" cy="32" r="2.8" fill="#fda4af" />
        <circle cx="47" cy="32" r="5.5" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" />
        <circle cx="47" cy="32" r="2.8" fill="#fda4af" />
        <ellipse cx="38" cy="41" rx="10" ry="8.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2" />
        <circle cx="34" cy="39" r="1.8" fill="#0f172a" />
        <circle cx="42" cy="39" r="1.8" fill="#0f172a" />
        <circle cx="34.6" cy="38.4" r="0.6" fill="#ffffff" />
        <circle cx="42.6" cy="38.4" r="0.6" fill="#ffffff" />
        <circle cx="38" cy="43.5" r="2.2" fill="#fb7185" stroke="#0f172a" stroke-width="1.2" />
        <path d="M29 42 L22 40 M29 45 L22 46 M47 42 L54 40 M47 45 L54 46" stroke="#e2e8f0" stroke-width="1.5" stroke-linecap="round" />

        <!-- Miếng phô mai đặt ngay cửa lỗ chuột -->
        <polygon points="56,52 84,52 77,37" fill="#fde047" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
        <polygon points="56,52 84,52 84,56 56,56" fill="#eab308" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
        <circle cx="69" cy="47" r="2.2" fill="#ca8a04" />
        <circle cx="76" cy="49" r="1.7" fill="#ca8a04" />
        <circle cx="75" cy="43" r="1.5" fill="#ca8a04" />
      </svg>
    `;
    ctx.overlay(mouseHoleEl);

    // Màn hình BSOD giả lập khi ánh xạ lên R^3
    const bsodEl = document.createElement('div');
    bsodEl.id = 'bsod-overlay';
    bsodEl.innerHTML = `
      <div class="bsod-sad">:(</div>
      <div class="bsod-title">${L(
        'FATAL ERROR: GAME 2D KHÔNG RENDER NỔI KHÔNG GIAN ℝ³!',
        'FATAL ERROR: 2D GAME CANNOT RENDER ℝ³ SPACE!'
      )}</div>
      <div class="bsod-code">
        Error Code: ERR_DIMENSION_OVERFLOW_R3<br>
        Module: TeoDiHocTre_2D_Engine.js<br>
        ${L(
          'Reason: Tèo vừa được ánh xạ lên 3D làm sập card đồ họa SVG...',
          'Reason: Tèo was mapped to 3D and fried the SVG graphics card...'
        )}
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
          L('💥 GAME CRASHED (ℝ³ OVERFLOW)!', '💥 GAME CRASHED (ℝ³ OVERFLOW)!'),
          L(
            'Game 2D mà dám ánh xạ Tèo lên không gian 3 chiều ℝ³ — sập luôn engine SVG rồi 🤡',
            'Mapping Tèo into 3D space ℝ³ inside a 2D game? You crashed the whole SVG engine 🤡'
          )
        );
      } else if (dim === 0) {
        // Bẫy Game Over khi xuống R^0!
        ctx.finish();
        teo.el.classList.add('dim-r0');
        teo.setMood(
          'cry',
          L(
            'Á em biến thành 1 dấu chấm vô hướng mất tiêu rồi!! • 😭',
            'Aaaah I turned into a zero-dimensional dot!! • 😭'
          )
        );
        principal.setMood(
          'troll',
          L(
            'Xuống ℝ⁰ thì đứng yên làm 1 điểm trên mặt đất luôn đi em 🤡',
            'Stay right there as a single point on the ground in ℝ⁰ 🤡'
          )
        );

        ctx.run(async () => {
          await ctx.wait(1250);
          ctx.lose(
            L('⚫ BIẾN THÀNH ĐIỂM ℝ⁰!', '⚫ COLLAPSED INTO AN ℝ⁰ POINT!'),
            L(
              'Ánh xạ xuống 0 chiều (ℝ⁰) làm Tèo mất hết kích thước thành 1 dấu chấm — hết đường đi học 🤡',
              'Projecting down to 0D (ℝ⁰) stripped away all of Tèo\'s dimensions — can\'t walk to class as a dot 🤡'
            )
          );
        });
      } else if (dim === 1) {
        // Ánh xạ xuống R^1 -> Tèo nằm dẹt 1D!
        teo.el.classList.add('dim-r1');
        teo.setMood(
          'troll',
          currentScene === 'back'
            ? L('Nằm dẹt 1D rồi! Chui vô cái lỗ chuột kia thôi 🐭🤡', 'Flattened to 1D! Time to slip into that mouse hole 🐭🤡')
            : L(
                'Nằm dẹt 1D rồi! Nhưng cổng trước vẫn khóa... thử sang Cổng Sau coi?',
                'Flattened to 1D! Still locked at the front gate though... maybe check the Back Gate?'
              )
        );
      } else {
        teo.setMood('confused', L('Trở lại ℝ² bình thường rồi!', 'Back to normal ℝ²!'));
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
        principal.setMood(
          'troll',
          L(
            'Nằm dẹt như sợi chỉ trước cổng trước thầy vẫn thấy nha Tèo 🤡',
            'Even flat as a thread at the front gate, I can still see you, Tèo 🤡'
          )
        );
        teo.setMood('cry');
        ctx.run(async () => {
          await ctx.wait(900);
          ctx.lose(
            L('📏 NẰM DẸT VẪN BỊ THẤY!', '📏 FLAT BUT STILL SPOTTED!'),
            L(
              'Cổng trước khóa điện + Thầy đứng sờ sờ, nằm dẹt ở đây cũng thua thôi em 🤡',
              'Electrified front gate + Principal standing right there — being 1D won\'t save you here 🤡'
            )
          );
        });
      } else {
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', L('Á á cổng có điện 220V!! ⚡', 'Aaaah the gate is 220V!! ⚡'));
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            L('⚡ CỔNG VẪN CÓ ĐIỆN!', '⚡ STILL ELECTRIFIED!'),
            L(
              'Ánh xạ Tèo sang chiều khác rồi tìm đường chui vào thử xem 🤡',
              'Try mapping Tèo to another dimension and finding a tiny way in 🤡'
            )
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
      mouseHoleEl.style.top = `${wallRect.bottom - stageRect.top - 47}px`;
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
        teo.setMood(
          'cry',
          L('Á á cổng sau vẫn có điện 220V!! ⚡', 'Aaaah the back gate is still 220V!! ⚡')
        );
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            L('⚡ CỔNG SAU CÓ ĐIỆN!', '⚡ BACK GATE ELECTRIFIED!'),
            L(
              'Cổng sau khóa điện rồi, nhìn kỹ dưới chân tường có cái lỗ nhỏ xíu kìa 🤡',
              'The back gate is electrified — look closely at the tiny hole at the bottom of the wall 🤡'
            )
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
        teo.say(
          L(
            'Lỗ chuột nhỏ xíu, thân hình ℝ² sao mà chui lọt được! 🤔',
            'That mouse hole is tiny — no way my ℝ² body fits through! 🤔'
          )
        );
        return;
      }

      // ĐÁP ÁN QUA MÀN: Đang ở R^1 (nằm dẹt) -> Trườn thẳng vào lỗ chuột Cổng Sau!
      ctx.finish();
      teo.say(
        L(
          'Biến hình ℝ¹ nằm dẹt chui lỗ chuột vào trường luôn!! 🐭🤡',
          'Flattened into ℝ¹ and slithering straight through the mouse hole!! 🐭🤡'
        )
      );

      ctx.run(async () => {
        await ctx.wait(450);
        await teo.moveTo({ left: '49%', bottom: '24%', duration: 1700 });
        await teo.fadeOut(800);
        ctx.win(
          L('🎉 QUA MÀN 16!', '🎉 LEVEL 16 CLEARED!'),
          L(
            'Ánh xạ Tèo xuống ℝ¹ nằm dẹt rồi sang Cổng Sau chui gọn qua lỗ chuột vào trường — đỉnh cao đại số tuyến tính 🤡',
            'Mapped Tèo down to ℝ¹ and slid through the Back Gate mouse hole — peak linear algebra 🤡'
          )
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
      switchBtn.textContent =
        currentScene === 'front'
          ? L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate')
          : L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate');
      switchBtn.classList.toggle('is-left', currentScene === 'back');

      if (currentScene === 'front') {
        wireFrontScene();
        teo.say(L('Quay lại Cổng Trước rồi!', 'Back at the Front Gate!'));
      } else {
        wireBackScene();
        teo.say(
          currentDim === 1
            ? L(
                'Ối! Cổng Sau có cái lỗ chuột vừa khít với người ℝ¹ nằm dẹt nè! 🐭',
                'Whoa! There\'s a mouse hole at the Back Gate that fits my flat ℝ¹ self! 🐭'
              )
            : L(
                'Cổng Sau khóa luôn... dưới chân tường có cái lỗ chuột bé tí kìa!',
                'Back Gate is locked too... hey, there\'s a tiny mouse hole at the base of the wall!'
              )
        );
      }
    });

    wireFrontScene();
  }
};
