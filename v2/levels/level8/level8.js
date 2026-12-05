export const level8 = {
  id: 'level_8',
  styles: [new URL('./level8.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 8: Chiết Tự Tiếng Trung',
    en: 'Level 8: Hanzi Character Fusion'
  },
  hint: {
    vi: 'Thử bấm nút biến thành Tiếng Trung rồi ghép chữ xem sao!',
    en: 'Try hitting the Hanzi mode button at the top and fusing the characters together!'
  },
  hints: [
    {
      vi: 'Bấm nút đỏ "🈶 Biến thành Tiếng Trung" ở phía trên để biến cảnh vật và nhân vật thành các chữ Hán có thể kéo ghép!',
      en: 'Click the red "🈶 Switch to Hanzi" button at the top to turn objects and characters into draggable Chinese characters!'
    },
    {
      vi: 'Cẩn thận đừng ghép chữ 门 (Cổng) hay 师 (Thầy)! Hãy ghép 人 (Tèo) với 云 (Mây) để thành chữ 会, rồi Convert lại Tiếng Việt.',
      en: "Careful not to fuse 门 (Gate) or 师 (Principal)! Fuse 人 (Person/Tèo) with 云 (Cloud) to form 会, then convert back!"
    },
    {
      text: {
        vi: '1) Bấm "🈶 Biến thành Tiếng Trung".\n2) Kéo chữ 云 (Mây) ghép với chữ 人 (Tèo) thành 会.\n3) Bấm "🇻🇳 Convert lại Tiếng Việt" để Tèo cưỡi mây bay qua cổng!',
        en: '1) Click "🈶 Switch to Hanzi".\n2) Drag 云 (Cloud) onto 人 (Tèo) to fuse them into 会.\n3) Click "🔤 Convert back to English" so Tèo rides a cloud right over the gate!'
      },
      getTargets: ctx => {
        const isHanzi = ctx.stageEl.classList.contains('hanzi-mode');
        const teoChar = ctx.stageEl.querySelector('#hz-teo')?.textContent;
        if (teoChar === '会' && isHanzi) {
          return [{ el: '#hanzi-toggle-btn', label: ctx.L('3️⃣ Convert lại Tiếng Việt!', '3️⃣ Convert back to English!') }];
        }
        if (isHanzi) {
          return [
            { el: '#hz-cloud', label: ctx.L('2️⃣ Kéo 云 (Mây)', '2️⃣ Drag 云 (Cloud)') },
            { el: '#hz-teo', label: ctx.L('2️⃣ Ghép vào 人 (Tèo)', '2️⃣ Drop onto 人 (Tèo)') }
          ];
        }
        return [{ el: '#hanzi-toggle-btn', label: ctx.L('1️⃣ Bấm biến Tiếng Trung', '1️⃣ Switch to Hanzi') }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: { mood: 'blank' },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng đóng, thầy canh... ủa có nút gì ở trên kìa?!',
        en: "Gate's shut, Principal's watching... wait, what's that button up there?!"
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: {
        vi: 'Đứng đó đi em! Đừng hòng bay qua cổng!',
        en: "Stay right there! Don't even dream of flying over the gate!"
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl, backdropEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');

    let isHanzi = false;
    let mergedState = null; // 'hui' (会) | 'xiu' (休) | 'shan' (闪) | 'xian' (闲) | null

    scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:40 (TRỄ!)', '⏰ 07:40 (LATE!)'), { variant: 'danger', date: L('Thứ 3, 13/09/20XX', 'Tue, 13/09/20XX') });

    const gateEl = backdropEl.querySelector('#gate-doors');
    const cloudEl = backdropEl.querySelector('#sky-cloud-1');
    const treeEl = backdropEl.querySelector('#left-tree');
    if (treeEl) treeEl.style.opacity = '1';

    ctx.onCleanup(() => {
      stageEl.classList.remove('hanzi-mode');
      teo.el.classList.remove('teo-flash');
      if (treeEl) treeEl.style.opacity = '1';
    });

    // Nút chuyển đổi Tiếng Việt <-> Tiếng Trung
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'hanzi-toggle-btn';
    toggleBtn.type = 'button';
    toggleBtn.textContent = L('🈶 Biến thành Tiếng Trung', '🈶 Switch to Hanzi');
    ctx.overlay(toggleBtn);

    // Gợi ý trực quan khi đang ở chế độ Chiết tự tiếng Trung
    const hanziTip = document.createElement('div');
    hanziTip.id = 'hanzi-drag-tip';
    hanziTip.textContent = L(
      '✋ Kéo & thả chữ Hán vào chữ phát sáng để ghép!',
      '✋ Drag & drop a Hanzi tile onto a glowing tile to fuse!'
    );
    ctx.overlay(hanziTip);

    // Lớp chữ Hán: 云, 人, 师, 木, 门 (chữ nào cũng kéo được!)
    const hanziLayer = document.createElement('div');
    hanziLayer.id = 'hanzi-layer';
    hanziLayer.innerHTML = `
      <div id="hz-cloud" class="hanzi-card draggable" data-char="云" style="left: 24%; top: 14%;" title="${L('云 (Mây)', '云 (Cloud)')}">云</div>
      <div id="hz-tree" class="hanzi-card draggable" data-char="木" style="left: 11%; top: 38%;" title="${L('木 (Cây)', '木 (Tree)')}">木</div>
      <div id="hz-teo" class="hanzi-card draggable" data-char="人" style="left: 17%; top: 66%;" title="${L('人 (Tèo)', '人 (Tèo / Person)')}">人</div>
      <div id="hz-boss" class="hanzi-card draggable" data-char="师" style="left: 69%; top: 62%;" title="${L('师 (Thầy)', '师 (Principal)')}">师</div>
      <div id="hz-gate" class="hanzi-card draggable" data-char="门" style="left: 78%; top: 46%;" title="${L('门 (Cổng)', '门 (Gate)')}">门</div>
    `;
    ctx.overlay(hanziLayer);

    const hzCloud = hanziLayer.querySelector('#hz-cloud');
    const hzTree = hanziLayer.querySelector('#hz-tree');
    const hzTeo = hanziLayer.querySelector('#hz-teo');
    const hzBoss = hanziLayer.querySelector('#hz-boss');
    const hzGate = hanziLayer.querySelector('#hz-gate');
    const allCards = [hzCloud, hzTree, hzTeo, hzBoss, hzGate];

    function placeCardOver(card, targetEl, minTop = 16) {
      if (!card || !targetEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const tRect = targetEl.getBoundingClientRect();
      if (tRect.width === 0 && tRect.height === 0) return;

      const cardW = card.offsetWidth || 82;
      const cardH = card.offsetHeight || 82;
      const left = Math.max(
        12,
        Math.min(stageRect.width - cardW - 12, tRect.left - stageRect.left + (tRect.width - cardW) / 2)
      );
      const top = Math.max(
        minTop,
        Math.min(stageRect.height - cardH - 12, tRect.top - stageRect.top + (tRect.height - cardH) / 2)
      );

      card.dataset.left = `${left}px`;
      card.dataset.top = `${top}px`;
      card.style.left = card.dataset.left;
      card.style.top = card.dataset.top;
    }

    function syncHanziPositions() {
      placeCardOver(hzCloud, cloudEl, 68);
      placeCardOver(hzTree, treeEl, 68);
      placeCardOver(hzTeo, teo.el, 68);
      placeCardOver(hzBoss, principal.el, 68);
      placeCardOver(hzGate, gateEl, 68);
    }

    function resetCardPos(card) {
      if (!card) return;
      card.style.left = card.dataset.left;
      card.style.top = card.dataset.top;
      card.classList.remove('dragging');
    }

    ctx.on(window, 'resize', () => {
      if (isHanzi && !ctx.isFinished() && !mergedState) syncHanziPositions();
    });

    // Bấm nút chuyển ngôn ngữ
    ctx.on(toggleBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      isHanzi = !isHanzi;
      stageEl.classList.toggle('hanzi-mode', isHanzi);
      toggleBtn.classList.toggle('is-hanzi', isHanzi);
      toggleBtn.textContent = isHanzi
        ? L('🇻🇳 Convert lại Tiếng Việt', '🔤 Convert back to English')
        : L('🈶 Biến thành Tiếng Trung', '🈶 Switch to Hanzi');

      if (isHanzi && !mergedState) {
        requestAnimationFrame(syncHanziPositions);
      }

      // Nếu đã ghép 云 + 人 = 会 rồi Convert lại -> Tèo cưỡi mây bay qua cổng!
      if (!isHanzi && mergedState === 'hui') {
        ctx.finish();
        toggleBtn.disabled = true;

        const cloudMountEl = document.createElement('div');
        cloudMountEl.id = 'teo-cloud';
        cloudMountEl.innerHTML = `
          <svg viewBox="0 0 160 66" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 52 Q10 52 10 38 Q10 24 26 24 Q34 8 56 12 Q74 2 96 14 Q118 8 128 24 Q148 24 148 38 Q148 52 132 52 Z"
              fill="#ffffff" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          </svg>
        `;
        teo.el.appendChild(cloudMountEl);

        teo.setMood(
          'troll',
          L(
            '人 + 云 = 会! Tèo cưỡi Cân Đẩu Vân vào lớp đây ☁️🤡',
            '人 + 云 = 会! Riding the Nimbus Cloud straight into class ☁️🤡'
          )
        );

        ctx.run(async () => {
          await ctx.wait(450);
          teo.setPos({ zIndex: 22 });
          await teo.moveTo({ bottom: '48%', duration: 1000 });
          principal.setMood('dizzy', L('Ủa?! Nó biết cưỡi mây bay qua đầu mình luôn hả?! 🤯', 'Wait?! He can ride a cloud straight over my head?! 🤯'));
          await teo.moveTo({ left: '76%', duration: 2200 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(800);
          ctx.win(
            L('🎉 QUA MÀN 8!', '🎉 LEVEL 8 CLEARED!'),
            L(
              'Ghép 云 (Mây) + 人 (Người) thành 会 rồi Convert lại để Tèo cưỡi mây bay qua cổng — quá đỉnh 🤡',
              'Fused 云 (Cloud) + 人 (Person) into 会 and converted back so Tèo could cloud-surf right over the gate 🤡'
            )
          );
        });
      } else if (!isHanzi && mergedState === 'xiu') {
        // Ghép 人 + 木 = 休 rồi Convert lại -> Tèo ngủ luôn ngoài cổng (Thua troll!)
        ctx.finish();
        toggleBtn.disabled = true;

        teo.setMood('sleep', L('Zzz... Tựa gốc cây ngủ luôn, khỏi đi học... Khò...', 'Zzz... Leaning on the tree for a nap, school can wait... Snore...'));
        principal.setMood('troll', L('Tốt! Trễ học mà còn ngủ luôn ngoài cổng, ở nhà luôn đi em 🤡', 'Nice! Already late and napping by the gate—just go home 🤡'));

        ctx.run(async () => {
          await ctx.wait(1400);
          ctx.lose(
            L('😴 NGỦ LUÔN NGOÀI CỔNG!', '😴 SLEPT AT THE GATE!'),
            L(
              '人 + 木 = 休 (Nghỉ ngơi) — Tèo lăn ra ngủ khò khò quên luôn việc vào lớp 🤡',
              '人 + 木 = 休 (Rest) — Tèo crashed out under the tree and forgot all about class 🤡'
            )
          );
        });
      } else if (!isHanzi && mergedState === 'shan') {
        // Ghép 门 + 人 = 闪 rồi Convert lại -> Tèo xuất hiện ngay tại cổng & phát sáng chói lòa!
        ctx.finish();
        toggleBtn.disabled = true;
        sfx.zap();
        ctx.shakeStage();

        teo.el.style.transition = 'none';
        teo.setPos({ left: '71%', zIndex: 10 });
        void teo.el.offsetHeight;
        teo.el.classList.add('teo-flash');

        teo.setMood('cry', L('Á á 门 + 人 = 闪!! Phát sáng như bóng đèn luôn ⚡💡😭', 'Ow ow 门 + 人 = 闪!! Glowing like a human lightbulb ⚡💡😭'));
        principal.setMood('troll', L('Chui thẳng vô cổng 220V làm gì cho sáng rực vậy em 🤡', 'Why squeeze straight into a 220V gate just to glow 🤡'));

        ctx.run(async () => {
          await ctx.wait(1450);
          ctx.lose(
            L('⚡ LÓE SÁNG NHƯ ĐÈN PHA!', '⚡ BLINDING FLASHLIGHT!'),
            L(
              '门 + 人 = 闪 (Lóe sáng) — Tèo kẹt ngay cổng điện 220V phát sáng chói lòa luôn 🤡',
              '门 + 人 = 闪 (Flash) — Tèo got stuck inside the 220V gate glowing like a floodlight 🤡'
            )
          );
        });
      } else if (!isHanzi && mergedState === 'xian') {
        // Ghép 门 + 木 = 闲 rồi Convert lại -> Cây chạy qua chặn cứng cổng, thầy ngồi chill!
        ctx.finish();
        toggleBtn.disabled = true;

        if (treeEl) treeEl.style.opacity = '0';

        if (gateEl) {
          const stageRect = stageEl.getBoundingClientRect();
          const gRect = gateEl.getBoundingClientRect();
          const woodBlockEl = document.createElement('div');
          woodBlockEl.id = 'gate-wood-block';
          woodBlockEl.style.position = 'absolute';
          woodBlockEl.style.left = `${gRect.left - stageRect.left - 18}px`;
          woodBlockEl.style.top = `${gRect.top - stageRect.top + gRect.height * 0.25}px`;
          woodBlockEl.style.width = `${gRect.width + 36}px`;
          woodBlockEl.style.height = `${gRect.height * 0.65}px`;
          woodBlockEl.style.zIndex = '3';
          woodBlockEl.style.pointerEvents = 'none';
          woodBlockEl.innerHTML = `
            <svg viewBox="0 0 280 130" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="54" width="260" height="30" rx="10" fill="#92400e" stroke="#0f172a" stroke-width="4" />
              <line x1="36" y1="64" x2="110" y2="64" stroke="#b45309" stroke-width="3" stroke-linecap="round" />
              <line x1="150" y1="74" x2="235" y2="74" stroke="#b45309" stroke-width="3" stroke-linecap="round" />
              <circle cx="52" cy="48" r="28" fill="#22c55e" stroke="#0f172a" stroke-width="3.5" />
              <circle cx="88" cy="40" r="22" fill="#16a34a" stroke="#0f172a" stroke-width="3.5" />
              <circle cx="226" cy="52" r="24" fill="#22c55e" stroke="#0f172a" stroke-width="3.5" />
              <circle cx="48" cy="40" r="5" fill="#ef4444" />
              <circle cx="84" cy="36" r="4.5" fill="#ef4444" />
            </svg>
          `;
          ctx.overlay(woodBlockEl);
        }

        principal.setMood('troll', L('门 + 木 = 闲! Nay thầy rảnh rỗi đóng cửa nghỉ sớm luôn, về đi em 🤡', '门 + 木 = 闲! Feeling idle today—gate stays barred, go home kid 🤡'));
        teo.setMood('cry', L('Ủa cây gỗ chặn luôn cổng rồi sao vô!! 😭', 'Wait, the tree literally barred the gate shut—how do I get in!! 😭'));

        ctx.run(async () => {
          await ctx.wait(1350);
          ctx.lose(
            L('🪵 CÀI THEN NHÀN RỖI!', '🪵 BARRED FOR LEISURE!'),
            L(
              '门 + 木 = 闲 (Nhàn rỗi) — Dùng cây chặn luôn cổng trường, thầy nghỉ khỏe khỏi cho ai vào 🤡',
              '门 + 木 = 闲 (Idle) — Wedged a whole tree through the gate so The Principal can take the day off 🤡'
            )
          );
        });
      }
    });

    // Kéo-thả bất kỳ chữ Hán nào
    const MERGE_PAIRS = [
      ['云', '人'],
      ['人', '木'],
      ['门', '人'],
      ['门', '木']
    ];
    const isPair = (c1, c2, a, b) => (c1 === a && c2 === b) || (c1 === b && c2 === a);
    const canMerge = (c1, c2) => MERGE_PAIRS.some(([a, b]) => isPair(c1, c2, a, b));

    function clearMergeHighlights() {
      allCards.forEach(c => c.classList.remove('merge-candidate', 'merge-hover'));
    }

    function findOverlappingTarget(card) {
      const cRect = card.getBoundingClientRect();
      return (
        allCards.find(other => {
          if (other === card || other.style.display === 'none') return false;
          const r = other.getBoundingClientRect();
          const overlapX = Math.max(0, Math.min(cRect.right, r.right) - Math.max(cRect.left, r.left));
          const overlapY = Math.max(0, Math.min(cRect.bottom, r.bottom) - Math.max(cRect.top, r.top));
          return overlapX > 20 && overlapY > 20;
        }) || null
      );
    }

    let draggingCard = null;
    let offsetX = 0;
    let offsetY = 0;

    allCards.forEach(card => {
      ctx.on(card, 'pointerdown', e => {
        if (!isHanzi || ctx.isFinished() || mergedState) return;
        draggingCard = card;
        card.classList.add('dragging');
        card.setPointerCapture(e.pointerId);

        const rect = card.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;

        clearMergeHighlights();
        const ch = card.dataset.char;
        allCards.forEach(other => {
          if (other !== card && other.style.display !== 'none' && canMerge(ch, other.dataset.char)) {
            other.classList.add('merge-candidate');
          }
        });
      });

      ctx.on(card, 'pointermove', e => {
        if (draggingCard !== card || ctx.isFinished()) return;
        const stageRect = stageEl.getBoundingClientRect();
        card.style.left = `${e.clientX - stageRect.left - offsetX}px`;
        card.style.top = `${e.clientY - stageRect.top - offsetY}px`;

        const hovered = findOverlappingTarget(card);
        allCards.forEach(other => {
          const isMatch =
            other === hovered && canMerge(card.dataset.char, other.dataset.char);
          other.classList.toggle('merge-hover', isMatch);
        });
      });

      const cancelDrag = () => {
        if (draggingCard !== card) return;
        draggingCard = null;
        clearMergeHighlights();
        resetCardPos(card);
      };
      ctx.on(card, 'pointercancel', cancelDrag);

      ctx.on(card, 'pointerup', () => {
        if (draggingCard !== card || ctx.isFinished()) return;
        draggingCard = null;
        card.classList.remove('dragging');
        clearMergeHighlights();

        const target = findOverlappingTarget(card);

        if (!target) {
          resetCardPos(card);
          return;
        }

        const c1 = card.dataset.char;
        const c2 = target.dataset.char;
        const pair = (a, b) => isPair(c1, c2, a, b);

        if (pair('云', '人')) {
          // 云 + 人 = 会!
          mergedState = 'hui';
          hzCloud.style.display = 'none';
          hzTeo.textContent = '会';
          hzTeo.title = L('会 (Người cưỡi mây!) - Bấm Convert lại!', '会 (Cloud-rider!) - Click Convert back!');
          hzTeo.classList.add('merged-hui');
          hanziTip.textContent = L('✨ Ghép thành 会 rồi! Bấm "🇻🇳 Convert lại Tiếng Việt"', '✨ Fused into 会! Click "🔤 Convert back to English"');
          resetCardPos(hzTeo);
        } else if (pair('人', '木')) {
          // 人 + 木 = 休 (Ngủ luôn!)
          mergedState = 'xiu';
          hzTree.style.display = 'none';
          hzTeo.textContent = '休';
          hzTeo.title = L('休 (Nghỉ ngơi/Ngủ) - Bấm Convert lại xem!', '休 (Rest / Sleep) - Click Convert back!');
          hzTeo.classList.add('merged-hui');
          hanziTip.textContent = L('✨ Ghép thành 休 rồi! Bấm "🇻🇳 Convert lại Tiếng Việt"', '✨ Fused into 休! Click "🔤 Convert back to English"');
          resetCardPos(hzTeo);
        } else if (pair('门', '人')) {
          // 门 + 人 = 闪 (Lóe sáng!)
          mergedState = 'shan';
          hzTeo.style.display = 'none';
          hzGate.textContent = '闪';
          hzGate.title = L('闪 (Lóe sáng!) - Bấm Convert lại xem!', '闪 (Flash!) - Click Convert back!');
          hzGate.classList.add('merged-hui');
          hanziTip.textContent = L('✨ Ghép thành 闪 rồi! Bấm "🇻🇳 Convert lại Tiếng Việt"', '✨ Fused into 闪! Click "🔤 Convert back to English"');
          resetCardPos(hzGate);
        } else if (pair('门', '木')) {
          // 门 + 木 = 闲 (Nhàn rỗi!)
          mergedState = 'xian';
          hzTree.style.display = 'none';
          hzGate.textContent = '闲';
          hzGate.title = L('闲 (Nhàn rỗi!) - Bấm Convert lại xem!', '闲 (Idle!) - Click Convert back!');
          hzGate.classList.add('merged-hui');
          hanziTip.textContent = L('✨ Ghép thành 闲 rồi! Bấm "🇻🇳 Convert lại Tiếng Việt"', '✨ Fused into 闲! Click "🔤 Convert back to English"');
          resetCardPos(hzGate);
        } else if (c1 === '师' || c2 === '师') {
          // Bẫy troll liên quan tới Thầy (师)
          ctx.finish();
          resetCardPos(card);
          isHanzi = false;
          stageEl.classList.remove('hanzi-mode');
          toggleBtn.classList.remove('is-hanzi');
          toggleBtn.textContent = L('🈶 Biến thành Tiếng Trung', '🈶 Switch to Hanzi');

          principal.setMood('rage', L('Đụng vô chữ 师 của thầy hả?! Lên phòng hội đồng!!', 'Messing with my 师 tile?! Straight to the discipline office!!'));
          teo.setMood('panic');
          ctx.run(async () => {
            await ctx.wait(900);
            ctx.lose(
              L('🤬 ĐỤNG NHẦM THẦY RỒI!', '🤬 WRONG TILE TO POKE!'),
              L(
                'Ghép bậy vô chữ 师 là Thầy tóm cổ liền đó em 🤡',
                'Drag anything onto 师 and The Principal catches you instantly 🤡'
              )
            );
          });
        } else if (c1 === '门' || c2 === '门') {
          // Bẫy troll: Cổng (门) vẫn có điện
          ctx.finish();
          resetCardPos(card);
          isHanzi = false;
          stageEl.classList.remove('hanzi-mode');
          toggleBtn.classList.remove('is-hanzi');
          toggleBtn.textContent = L('🈶 Biến thành Tiếng Trung', '🈶 Switch to Hanzi');

          sfx.zap();
          ctx.shakeStage();
          teo.setMood('cry', L('Á á chữ 门 vẫn có điện 220V!! ⚡', 'Ow ow the 门 tile STILL has 220V!! ⚡'));
          ctx.run(async () => {
            await ctx.wait(850);
            ctx.lose(
              L('⚡ CỔNG CHỮ HÁN VẪN GIẬT!', '⚡ EVEN THE HANZI GATE SHOCKS!'),
              L(
                'Dù biến thành chữ 门 thì cổng vẫn có điện 220V đó em 🤡',
                'Even as the character 门, the gate still packs 220V 🤡'
              )
            );
          });
        } else {
          resetCardPos(card);
        }
      });
    });

    // Bẫy bình thường khi ở chế độ Tiếng Việt
    const triggerGateTrap = () => {
      if (isHanzi) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng có điện 220V!! ⚡', 'Ow ow the gate has 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ BỊ GIẬT ĐIỆN!', '⚡ ELECTROCUTED!'),
          L(
            'Cổng vẫn có điện 220V, thử bấm nút tiếng Trung ở trên coi 🤡',
            'Still 220V—try clicking the Hanzi button up top instead 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    principal.onClick(() => {
      if (isHanzi) return;
      ctx.finish();
      principal.setMood('rage', L('Đứng lại! Không có phép bay qua đâu!', "Halt! You don't have permission to fly over!"));
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('🤬 BỊ TÓM RỒI!', '🤬 BUSTED!'),
          L(
            'Đi bộ qua mặt Thầy là ăn biên bản ngay 🤡',
            'Walking past The Principal gets you an instant write-up 🤡'
          )
        );
      });
    });
  }
};
