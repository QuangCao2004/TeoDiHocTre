import { getElementStageRect, observeStageLayout } from '../../shared/layout.js';
import { createSceneSwitchBtn } from '../../shared/ui.js';

export const level51 = {
  id: 'level_51',
  styles: [new URL('./level51.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 51: Mưu Hèn Kế Cũ',
    en: 'Level 51: Back to the Old Tricks'
  },
  hint: {
    vi: 'Cổng khóa, Thầy canh gắt, ngoài đường thì kẹt xe... Tèo định dùng lại chiêu gì đây?! 🤡🪜',
    en: 'Gate locked, Principal on watch, traffic gridlocked outside... what old scheme is Tèo pulling this time?! 🤡🪜'
  },
  hints: [
    {
      vi: 'Đừng mất công sang đường nữa — ngoài đường đang kẹt cứng cả 4 tuyến xe buýt rồi! Hãy để ý xem tấm biển "TRƯỜNG THCS TROLL" trên cổng trường hôm nay có còn bị dán keo 502 không...',
      en: 'Don\'t bother crossing the street—all 4 bus routes are deadlocked outside! Check if the "TRƯỜNG THCS TROLL" school sign is still superglued today...'
    },
    {
      vi: 'Chữ "H" trên biển trường bóc ra thành Thang Chữ H được kìa! Bấm "➡️ Sang Cổng Sau" để né Thầy, nhưng đừng dại trèo tường kẻo gặp Chó Dữ — hãy mở Nắp Cống dưới đất!',
      en: 'You can peel the "H" off the school sign into an H-Ladder! Click "➡️ Go to Back Gate" to avoid The Principal, but don\'t climb the wall (Guard Dog!)—open the Manhole Cover on the ground instead!'
    },
    {
      text: {
        vi: '1) Nếu đang xem cảnh kẹt xe, bấm "↩️ Về Cổng Trường".\n2) Bấm chữ "H" trên biển "THCS" lấy Thang Chữ H 🪜.\n3) Bấm "➡️ Sang Cổng Sau", mở Nắp Cống (#back-manhole) dưới đất.\n4) Chọn Thang Chữ H trong túi rồi thả xuống hố cống đang mở!',
        en: '1) If in the traffic jam view, click "↩️ Back to Gate".\n2) Click the "H" on the "THCS" sign to get the H-Ladder 🪜.\n3) Click "➡️ Go to Back Gate" and open the Manhole Cover (#back-manhole).\n4) Select the H-Ladder in your inventory and drop it into the open sewer!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene === 'jam') {
          return [{ el: '#m51-jam-back-btn', label: ctx.L('1️⃣ Quay về Cổng Trường!', '1️⃣ Return to School Gate!') }];
        }
        if (!s.pickedLadder) {
          if (s.currentScene !== 'front') {
            return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Về Cổng Trước lấy H', '2️⃣ Back to Front Gate for H') }];
          }
          return [{ el: '#sign-letter-h', label: ctx.L('2️⃣ Bóc chữ H trên biển!', '2️⃣ Peel letter H off sign!') }];
        }
        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Sang Cổng Sau', '3️⃣ Go to Back Gate') }];
        }
        if (!s.manholeOpen) {
          return [{ el: '#back-manhole', label: ctx.L('3️⃣ Mở Nắp Cống!', '3️⃣ Open Manhole!') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'thang_h') {
          return [{ selector: '.tk-inv-slot[data-item-id="thang_h"]', label: ctx.L('4️⃣ Chọn Thang Chữ H', '4️⃣ Select H-Ladder') }];
        }
        return [{ el: s.manholeOverlayEl, label: ctx.L('4️⃣ Thả thang xuống cống!', '4️⃣ Drop ladder into sewer!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Ngoài đường kẹt cứng rồi, hôm nay khỏi qua bên kia đường nha cháu 🗿)',
        en: '... (Road\'s gridlocked outside, no crossing the street today kiddo 🗿)'
      }
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Màn 51 rồi mà vẫn trễ học tiếp! Thầy lại đứng chặn cổng... hay thử băng qua đường hoặc kiếm đường cũ coi sao 🤔',
        en: 'Level 51 and I\'m STILL late! Principal\'s blocking the gate again... maybe cross the street or try an old trick? 🤔'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Lại là em hả Tèo?! Cổng khóa điện 220V, ngoài đường kẹt cứng luôn rồi — hết bài nha em 📏',
        en: 'You again, Tèo?! Gate is 220V locked and traffic outside is deadlocked—out of tricks now, aren\'t you 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'back' | 'jam'
    let pickedLadder = false;
    let manholeOpen = false;
    let ladderEl = null;
    let bonkBusy = false;
    let jamToken = 0;
    let complaintIdx = 0;

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:35 (TRỄ!)', '⏰ 07:35 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 20/04/20XX', 'Mon, 20/04/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Chuyển cảnh, Băng qua đường (kẹt xe), Nắp cống mở, Chó dữ, Tèo Top-Down
    // ---------------------------------------------------------------------
    const switchBtnCtrl = createSceneSwitchBtn(ctx, {
      initialText: L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'),
      onClick: () => {
        if (currentScene === 'jam') return;
        sfx.click();
        switchToScene(currentScene === 'front' ? 'back' : 'front');
      }
    });
    const switchBtn = switchBtnCtrl.el;

    const crossBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬇️ Băng Qua Đường', '⬇️ Cross the Street'),
      onClick: () => {
        if (currentScene !== 'front') return;
        sfx.click();
        switchToScene('jam');
      }
    });
    const crossBtn = crossBtnCtrl.el;

    const manholeOverlayEl = document.createElement('div');
    manholeOverlayEl.id = 'm51-manhole-open';
    ctx.overlay(manholeOverlayEl);

    ctx.state.getHintState = () => ({
      currentScene,
      pickedLadder,
      manholeOpen,
      manholeOverlayEl
    });

    const dogEl = document.createElement('div');
    dogEl.id = 'chase-dog';
    dogEl.innerHTML = `
      <div class="tk-speech" style="top:-34px; display:block;">${L('GÂU GÂU!! 🐕💢', 'WOOF WOOF!! 🐕💢')}</div>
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

    // Lớp Tèo Top-Down & HUD cho cảnh Kẹt Xe (troll nhẹ, không gây thua)
    const jamTeoSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    jamTeoSvg.id = 'm51-jam-teo-svg';
    jamTeoSvg.setAttribute('viewBox', '0 0 1280 720');
    jamTeoSvg.setAttribute('width', '100%');
    jamTeoSvg.setAttribute('height', '100%');
    jamTeoSvg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
    jamTeoSvg.innerHTML = `
      <g id="m51-jam-teo-group" transform="translate(640, 68)">
        <ellipse cx="0" cy="4" rx="21" ry="18" fill="rgba(15,23,42,0.32)" />
        <rect x="-15" y="-24" width="30" height="13" rx="5" fill="#ea580c" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="0" cy="-4" rx="21" ry="13" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
        <polygon points="-7,2 7,2 0,13" fill="#dc2626" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
        <circle cx="-15" cy="0" r="4.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="15" cy="0" r="4.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="0" cy="3" r="14" fill="#fed7aa" stroke="#0f172a" stroke-width="3" />
        <path d="M-14.2 1 A14.5 14.5 0 1 1 14.2 1 Q6 5 0 2 Q-6 5 -14.2 1 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
        <text id="m51-bonk-fx" x="0" y="36" text-anchor="middle" fill="#fde047" stroke="#0f172a" stroke-width="4" paint-order="stroke" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" style="display: none;">💥 ${L('CỘC!!', 'BONK!!')}</text>
      </g>
    `;
    ctx.overlay(jamTeoSvg);
    const jamTeoGroup = jamTeoSvg.querySelector('#m51-jam-teo-group');
    const bonkFxEl = jamTeoSvg.querySelector('#m51-bonk-fx');

    const jamSpeechEl = document.createElement('div');
    jamSpeechEl.id = 'm51-jam-speech';
    ctx.overlay(jamSpeechEl);

    const jamHudEl = document.createElement('div');
    jamHudEl.id = 'm41-crossing-hud';
    jamHudEl.innerHTML = `
      <button type="button" class="m41-back-btn" id="m51-jam-back-btn">${L('↩️ Về Cổng Trường', '↩️ Back to Gate')}</button>
      <div class="m41-cross-info">
        <div class="m41-cross-title">${L('🚧 Băng qua Vỉa Hè Bên Đường (⬇️)', '🚧 Cross to Opposite Sidewalk (⬇️)')}</div>
        <div class="m41-cross-sub" id="m51-jam-sub">${L('Dùng phím ⬆️ / ⬇️ (hoặc bấm nút) để băng qua đường!', 'Use ⬆️ / ⬇️ keys (or buttons) to cross the street!')}</div>
      </div>
      <div class="m41-cross-pad">
        <button type="button" class="m41-pad-btn" id="m51-jam-up" aria-label="${L('Đi lên', 'Move up')}">⬆️</button>
        <button type="button" class="m41-pad-btn" id="m51-jam-down" aria-label="${L('Đi xuống', 'Move down')}">⬇️</button>
      </div>
    `;
    ctx.overlay(jamHudEl);
    const jamSubEl = jamHudEl.querySelector('#m51-jam-sub');
    const jamBackBtn = jamHudEl.querySelector('#m51-jam-back-btn');
    const jamUpBtn = jamHudEl.querySelector('#m51-jam-up');
    const jamDownBtn = jamHudEl.querySelector('#m51-jam-down');

    const trollComplaints = [
      L(
        'Kẹt cứng ngắc luôn cả 4 tuyến 08, 36, 77, 99 đứng hình rồi sao qua?! 🚌🤡',
        'All 4 bus routes (08, 36, 77, 99) are completely deadlocked—how am I supposed to cross?! 🚌🤡'
      ),
      L(
        'Nút Băng Qua Đường để cho có thôi chứ nhúc nhích được đâu!! 🤡',
        'The Cross Street button is purely decorative—nobody is moving an inch!! 🤡'
      ),
      L(
        'Xe máy leo luôn lên bó vỉa rồi, bó tay!! 🛵💢',
        'Motorbikes are climbing onto the sidewalk too, hopeless!! 🛵💢'
      ),
      L(
        'Tuyến 08 với Tuyến 36 chặn kín vạch người đi bộ, không lọt nổi con kiến 😭',
        'Bus 08 and Bus 36 blocked the entire crosswalk—not even an ant can squeeze through 😭'
      )
    ];

    const showJamSpeech = text => {
      jamSpeechEl.textContent = text;
      jamSpeechEl.style.display = 'block';
      const token = ++jamToken;
      ctx.run(async () => {
        await ctx.wait(3200);
        if (ctx.isFinished() || jamToken !== token || currentScene !== 'jam') return;
        jamSpeechEl.style.display = 'none';
      });
    };

    const triggerBlockedCross = () => {
      if (ctx.isFinished() || currentScene !== 'jam' || bonkBusy) return;
      bonkBusy = true;
      sfx.blip();

      ctx.run(async () => {
        jamTeoGroup.setAttribute('transform', 'translate(640, 118)');
        await ctx.wait(120);
        if (ctx.isFinished() || currentScene !== 'jam') {
          bonkBusy = false;
          return;
        }

        sfx.click();
        bonkFxEl.style.display = 'block';
        ctx.shakeStage(340);

        const honksEl = ctx.stageEl.querySelector('#jam-honks');
        if (honksEl) {
          honksEl.classList.remove('m51-honks-jiggle');
          void honksEl.offsetWidth;
          honksEl.classList.add('m51-honks-jiggle');
        }

        const msg = trollComplaints[complaintIdx];
        complaintIdx = (complaintIdx + 1) % trollComplaints.length;
        showJamSpeech(msg);
        jamSubEl.textContent = L('⚠️ Đường kẹt cứng ngắc — không thể qua đường!', '⚠️ Road is deadlocked — cannot cross!');

        await ctx.wait(190);
        if (ctx.isFinished()) {
          bonkBusy = false;
          return;
        }
        jamTeoGroup.setAttribute('transform', 'translate(640, 68)');
        await ctx.wait(220);
        bonkFxEl.style.display = 'none';
        bonkBusy = false;
      });
    };

    const handleJamUp = () => {
      if (ctx.isFinished() || currentScene !== 'jam') return;
      sfx.blip();
      showJamSpeech(
        L(
          'Đang đứng trên vỉa hè Cổng Trường sẵn rồi còn lên đâu nữa!! 🗿',
          'Already standing on the School Gate sidewalk—nowhere left to go up!! 🗿'
        )
      );
    };

    ctx.on(jamDownBtn, 'click', e => {
      e.stopPropagation();
      triggerBlockedCross();
    });
    ctx.on(jamUpBtn, 'click', e => {
      e.stopPropagation();
      handleJamUp();
    });
    ctx.on(jamBackBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || currentScene !== 'jam') return;
      sfx.click();
      switchToScene('front');
      teo.say(
        L(
          'Thôi quay về Cổng Trường tính kế khác chứ đường này kẹt tới chiều 🤡',
          'Back to the School Gate—this traffic jam ain\'t clearing till sunset 🤡'
        )
      );
    });
    ctx.on(window, 'keydown', e => {
      if (ctx.isFinished() || currentScene !== 'jam') return;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        if (!e.repeat) triggerBlockedCross();
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        if (!e.repeat) handleJamUp();
      }
    });

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CẢNH & NHÂN VẬT
    // ---------------------------------------------------------------------
    const guardLines = [
      L('... (Ngoài đường kẹt cứng rồi, hôm nay khỏi qua bên kia đường nha cháu 🗿)', '... (Road\'s gridlocked outside, no crossing the street today kiddo 🗿)'),
      L('Đừng nhìn tui, tui chỉ ngồi canh chốt cho đủ KPI thôi...', 'Don\'t look at me, I\'m just sitting in the booth meeting my KPI...'),
      L('Nghe đồn sau trường hình như lâu lắm chưa ai kiểm tra nắp cống...', 'Word is nobody has checked the Back Gate manhole in ages...')
    ];
    let guardIdx = 1;
    guard.onClick(
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        guard.say(guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      },
      { allowWithItem: true }
    );

    const principalLines = [
      L('Lần này thầy rút kinh nghiệm 50 màn trước rồi! Không có cửa đâu Tèo 📏', 'I learned from all 50 previous levels! No chance this time, Tèo 📏'),
      L('Đừng hòng bắc thang trèo tường trước mặt thầy nha em 🤡', 'Don\'t even think about propping a ladder up on my watch 🤡'),
      L('Ngoài kia kẹt cứng rồi, sang bên đường mượn đồ cũng vô vọng thôi!', 'Traffic is deadlocked out there—no crossing over for tools today!')
    ];
    let principalIdx = 0;
    principal.onClick(
      () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        principal.say(principalLines[principalIdx]);
        principalIdx = (principalIdx + 1) % principalLines.length;
      },
      { allowWithItem: true }
    );

    function wireGateTraps() {
      const triggerGateTrap = () => {
        if (ctx.isFinished() || currentScene === 'jam') return;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood(
          'cry',
          L('Á á cổng vẫn có điện 220V!! ⚡', 'Aaaah the gate STILL has 220V!! ⚡')
        );
        ctx.run(async () => {
          await ctx.wait(650);
          ctx.lose(
            L('⚡ VẪN BỊ GIẬT!', '⚡ SHOCKED AGAIN!'),
            L(
              '51 màn rồi mà cổng trường vẫn đấu điện 220V đều như vắt chanh nha em 🤡',
              '51 levels in and the school gate still runs a steady 220V ⚡🤡'
            )
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });
    }

    function placeLadderVisualOnWall(wallEl) {
      const rect = getElementStageRect(stageEl, wallEl);
      if (!rect) return { ladderLeft: 0 };
      const ladderLeft = rect.left + rect.width * 0.26;

      if (!ladderEl) {
        ladderEl = document.createElement('div');
        ladderEl.id = 'ladder-h';
        ctx.overlay(ladderEl);
      }
      ladderEl.classList.remove('dragging');
      ladderEl.classList.add('as-ladder');
      ladderEl.style.display = 'flex';
      ladderEl.style.left = `${ladderLeft}px`;
      ladderEl.style.top = `${rect.top - 14}px`;
      ladderEl.style.width = '54px';
      ladderEl.style.height = `${rect.height + 22}px`;
      return { ladderLeft };
    }

    function syncManholeOverlay() {
      if (currentScene !== 'back' || !manholeOpen) {
        manholeOverlayEl.style.display = 'none';
        return;
      }
      const manholeEl = ctx.stageEl.querySelector('#back-manhole');
      const rect = getElementStageRect(stageEl, manholeEl);
      if (!rect) return;
      manholeOverlayEl.style.left = `${rect.left}px`;
      manholeOverlayEl.style.top = `${rect.top}px`;
      manholeOverlayEl.style.width = `${rect.width}px`;
      manholeOverlayEl.style.height = `${rect.height}px`;
      manholeOverlayEl.style.display = 'block';
    }

    observeStageLayout(ctx, syncManholeOverlay);

    // ĐÁP ÁN QUA MÀN: Thả Thang Chữ H xuống Nắp Cống đã mở ở Cổng Sau!
    ctx.on(manholeOverlayEl, 'click', e => {
      if (ctx.isFinished() || currentScene !== 'back' || !manholeOpen) return;
      if (inventory.getSelected()?.id !== 'thang_h') {
        sfx.blip();
        teo.say(
          L(
            'Hố cống tối om và sâu quá... phải lấy Thang Chữ H cắm xuống mới leo được! 🕳️🪜',
            'The sewer is deep and dark... I need to drop the H-Ladder down first! 🕳️🪜'
          )
        );
        return;
      }
      e.stopPropagation();
      inventory.remove('thang_h');
      ctx.finish();
      sfx.pickup();

      const manholeEl = ctx.stageEl.querySelector('#back-manhole');
      const rect = getElementStageRect(stageEl, manholeEl);

      teo.setMood(
        'troll',
        L(
          'Thả Thang Chữ H xuống cống! Chiêu Màn 12 mà Thầy vẫn không phòng bị luôn hả trời 🤡🪜',
          'Dropping the H-Ladder into the sewer! Using the Level 12 strat and he STILL didn\'t patch it 🤡🪜'
        )
      );

      ctx.run(async () => {
        await ctx.wait(550);
        if (rect) {
          const targetLeft = rect.left + rect.width / 2 - teo.el.offsetWidth / 2;
          await teo.moveTo({ left: `${targetLeft}px`, duration: 1100 });
        }

        teo.el.style.transition = 'bottom 0.9s ease-in-out, transform 0.6s ease, opacity 0.65s ease';
        void teo.el.offsetWidth;
        teo.el.style.bottom = '8%';
        teo.el.style.transform = 'scale(0.2)';
        teo.el.style.opacity = '0';
        await ctx.wait(900);

        ctx.win(
          L('🎉 QUA MÀN 51!', '🎉 LEVEL 51 CLEARED!'),
          L(
            'Ngoài đường thì kẹt xe cứng ngắc, ai dè chiêu bóc chữ H leo cống từ Màn 12 vẫn xài lại ngon ơ — Thầy Hiệu Trưởng quên khóa nắp cống Cổng Sau rồi 🤡🪜',
            'Traffic outside is deadlocked, yet the classic Level 12 H-Ladder sewer strat still works—The Principal forgot to lock the Back Gate manhole 🤡🪜'
          )
        );
      });
    });

    function setupFrontScene() {
      const signSpot = ctx.scene.hotspot('#sign-letter-h');
      const frontWallSpot = ctx.scene.hotspot('#left-wall');
      const rulesBoardEl = ctx.scene.hotspot('#rules-board').el;
      if (rulesBoardEl) rulesBoardEl.style.pointerEvents = 'none';

      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'front') return;
          sfx.blip();
          teo.say(
            L(
              'Thùng rác chỉ toàn vỏ sữa với giấy kiểm tra 1 điểm, không có Admin Tool như Màn 50 đâu 🤡',
              'Just empty milk cartons and 1/10 quizzes in here—no Admin Tool like Level 50 🤡'
            )
          );
        },
        { allowWithItem: true }
      );

      if (signSpot.el) {
        signSpot.el.style.opacity = pickedLadder ? '0' : '1';
        if (!pickedLadder) {
          signSpot.onClick(
            () => {
              if (ctx.isFinished() || pickedLadder || currentScene !== 'front') return;
              pickedLadder = true;
              signSpot.el.style.opacity = '0';
              inventory.add({
                id: 'thang_h',
                name: L('Thang Chữ H', 'H-Ladder'),
                icon: '🪜',
                desc: L(
                  'Chữ H bóc từ biển trường, đặt lên tường hoặc thả xuống chỗ sâu!',
                  'Letter H peeled from the school sign—prop against a wall or drop into deep holes!'
                )
              });
              teo.say(
                L(
                  'Ơ keo dán sắt 502 của Thầy hết hạn rồi hả?! Bóc được chữ H luôn nè 🪜🤡',
                  'Whoa, did The Principal\'s superglue expire?! Peeled the letter H right off 🪜🤡'
                )
              );
            },
            { allowWithItem: true }
          );
        }
      }

      // BẪY LỪA 1: Bắc Thang Chữ H lên tường Cổng Trước ngay trước mặt Thầy!
      frontWallSpot.onUse('thang_h', () => {
        if (ctx.isFinished() || currentScene !== 'front') return;
        ctx.finish();

        const { ladderLeft } = placeLadderVisualOnWall(frontWallSpot.el);
        teo.setMood(
          'troll',
          L('Bắc thang leo tường luôn... ủa thầy nhìn kìa?! 🤡', 'Climbing right up the wall... wait why is he staring?! 🤡')
        );

        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: `${ladderLeft - 45}px`, duration: 950 });
          await teo.moveTo({ bottom: '34%', duration: 750 });

          principal.setPos({ left: '38%', bottom: '13%', zIndex: 11 });
          principal.setMood(
            'rage',
            L(
              'Bắt thang leo tường ngay trước mũi thầy luôn hả Tèo?! Tưởng thầy mù chắc!! 🤬📏',
              'Setting up a ladder right under my nose, Tèo?! Did you think I was blind!! 🤬📏'
            )
          );
          teo.setMood(
            'panic',
            L('Á quên mất Thầy đang đứng canh ngay cổng trước!! 😭', 'Oops forgot The Principal was standing right here!! 😭')
          );

          await ctx.wait(1100);
          ctx.lose(
            L('🤡 BỊ TÓM NGAY TRÊN THANG!', '🤡 BUSTED ON THE LADDER!'),
            L(
              'Thầy Hiệu Trưởng đang đứng ngay Cổng Trước mà dám bắc thang chữ H trèo tường — đi thẳng vào phòng hội đồng nha em 🤡',
              'Climbing the Front Gate wall right in front of The Principal—straight to detention 🤡'
            )
          );
        });
      });
    }

    function setupBackScene() {
      const backWallSpot = ctx.scene.hotspot('#left-wall');
      const manholeSpot = ctx.scene.hotspot('#back-manhole');

      ctx.scene.hotspot('#back-trash-area').onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'back') return;
          sfx.blip();
          teo.say(
            L(
              'Bãi rác Cổng Sau nay dọn sạch bong rồi, không còn đồ gì ghép nữa đâu 🗑️',
              'Back Gate trash pile was swept clean—nothing left to craft here 🗑️'
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#back-camera').onClick(
        () => {
          if (ctx.isFinished() || currentScene !== 'back') return;
          sfx.blip();
          teo.say(
            L('Camera Cổng Sau hôm nay tắt nguồn rồi 📷💤', 'The Back Gate camera is powered off today 📷💤')
          );
        },
        { allowWithItem: true }
      );

      manholeSpot.onClick(
        () => {
          if (ctx.isFinished() || manholeOpen || currentScene !== 'back') return;
          manholeOpen = true;
          sfx.click();
          syncManholeOverlay();
          teo.say(
            L(
              'Mở nắp cống rồi! Vẫn sâu hoắm như Màn 12 — thả Thang Chữ H xuống thôi! 🕳️🪜',
              'Manhole open! Just as deep as Level 12—let\'s drop the H-Ladder in! 🕳️🪜'
            )
          );
        },
        { allowWithItem: true }
      );

      // BẪY LỪA 2: Bắc Thang Chữ H lên tường Cổng Sau -> Gặp Chó Dữ!
      backWallSpot.onUse('thang_h', () => {
        if (ctx.isFinished() || currentScene !== 'back') return;
        ctx.finish();

        const { ladderLeft } = placeLadderVisualOnWall(backWallSpot.el);
        teo.setMood(
          'troll',
          L('Cổng Sau không có Thầy, leo tường quá ngon luôn 🤡', 'No Principal at the Back Gate, ez wall climb 🤡')
        );

        ctx.run(async () => {
          await ctx.wait(400);
          await teo.moveTo({ left: `${ladderLeft - 45}px`, bottom: '34%', duration: 850 });

          teo.setPos({ left: '28%', bottom: '13%' });
          dogEl.style.display = 'block';
          dogEl.style.left = '66%';
          teo.setMood('panic', L('Ủa khoan... Á CHÓ DỮ VẪN CÒN ĐÓ!! 🐕😱', 'Wait... THE GUARD DOG IS STILL HERE!! 🐕😱'));
          await ctx.wait(700);

          teo.el.style.transition = 'left 1.05s ease-in-out';
          void teo.el.offsetWidth;
          teo.el.style.left = '-16%';
          dogEl.style.left = '-4%';
          teo.setMood(
            'cry',
            L(
              'QUÊN MẤT BẢNG CẤM TRÈO TƯỜNG CÓ CHÓ DỮ HUHU!! 😭🐕',
              'FORGOT THE "BEWARE OF DOG" WALL SIGN!! 😭🐕'
            )
          );
          await ctx.wait(1250);

          ctx.lose(
            L('🐕 CHÓ DỮ VẪN TRỰC CHIẾN!', '🐕 GUARD DOG STILL ON DUTY!'),
            L(
              '51 màn rồi mà con Chó Dữ ở tường Cổng Sau vẫn chưa nghỉ hưu — bắc thang leo tường là bị dí chạy mất dép 🤡',
              '51 levels in and the Back Gate Guard Dog still hasn\'t retired—climbing that wall gets you chased off again 🤡'
            )
          );
        });
      });
    }

    function switchToScene(nextScene) {
      currentScene = nextScene;
      bonkBusy = false;
      jamToken++;

      if (ladderEl) ladderEl.style.display = 'none';
      jamSpeechEl.style.display = 'none';
      bonkFxEl.style.display = 'none';
      jamTeoGroup.setAttribute('transform', 'translate(640, 68)');

      if (nextScene === 'jam') {
        ctx.setScene('road_traffic_jam');
        ctx.scene.setState('honking', true);
        ctx.scene.setState('brakeLightsOn', true);
        ctx.scene.setState('crosswalkVisible', true);
        teo.setVisible(false);
        principal.setVisible(false);
        guard.setVisible(false);
        switchBtn.style.display = 'none';
        crossBtn.style.display = 'none';
        jamTeoSvg.style.display = 'block';
        jamHudEl.classList.add('show');
        jamSubEl.textContent = L(
          'Dùng phím ⬆️ / ⬇️ (hoặc bấm nút) để băng qua đường!',
          'Use ⬆️ / ⬇️ keys (or buttons) to cross the street!'
        );
        syncManholeOverlay();
        showJamSpeech(
          L(
            'Ủa cái gì vậy trời?! Cả 4 tuyến xe buýt kẹt cứng ngắc luôn rồi sao qua đường!! 🚌🤡',
            'What on earth?! All 4 bus routes are completely gridlocked—how am I supposed to cross!! 🚌🤡'
          )
        );
        return;
      }

      jamTeoSvg.style.display = 'none';
      jamHudEl.classList.remove('show');
      switchBtn.style.display = 'block';

      if (nextScene === 'front') {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', false);
        switchBtnCtrl.setState(L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'), { left: false });
        crossBtn.style.display = 'block';
        teo.setVisible(true);
        principal.setVisible(true);
        guard.setVisible(true);
        syncManholeOverlay();
        wireGateTraps();
        setupFrontScene();
        return;
      }

      // nextScene === 'back'
      ctx.setScene('school_back');
      ctx.scene.setState('gateOpen', false);
      switchBtnCtrl.setState(L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate'), { left: true });
      crossBtn.style.display = 'none';
      teo.setVisible(true);
      principal.setVisible(false);
      guard.setVisible(false);
      syncManholeOverlay();
      wireGateTraps();
      setupBackScene();
      teo.say(
        L(
          'Cổng Sau khóa luôn... trên tường vẫn ghi "CÓ CHÓ DỮ", còn dưới đất có cái nắp cống kìa! 🤔',
          'Back Gate is locked too... wall still says "GUARD DOG", and look—there\'s the manhole cover! 🤔'
        )
      );
    }

    wireGateTraps();
    setupFrontScene();
  }
};
