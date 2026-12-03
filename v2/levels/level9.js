export const level9 = {
  id: 'level_9',
  title: 'Màn 9: Đi Sớm Vẫn Bị Bắt!',
  hint: '06:40 vẫn bị nhớ mặt! Kéo hết mọi người gom quanh Tèo để trà trộn xem sao!',
  hints: [
    'Thầy nhớ mặt Tèo nên đi một mình là toang. Thử kéo các nhân vật khác gom lại sát quanh Tèo để che mặt!',
    'Có 7 người đứng sẵn ngoài sân, nhưng cả đội hình cần 8 người! Người thứ 8 đang trốn trong bụi cây phía dưới đó.',
    {
      text: '1) Bấm vào bụi cây phía dưới để gọi Cô Canteen ra.\n2) Kéo tất cả 8 người lại gần quanh Tèo để lập đoàn trà trộn qua cổng!',
      getTargets: ctx => ctx.state.getHintTargets?.() || []
    }
  ],
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Đông vui ghê... (Vô tri)'
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: '6h40 đi sớm rồi mà Thầy vẫn chặn! Đông người thế này... trà trộn được không ta? 🤔'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: '6h40 cũng mặc kệ! Thầy nhớ mặt em rồi, đừng hòng lẻn vào!'
    }
  },

  setup(ctx) {
    const { scene, hud, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');

    scene.setState('gateOpen', true);
    hud.setBadge('⏰ 06:40 (SỚM!)', { variant: 'success', date: 'Thứ 4, 14/09/20XX' });

    // 8 NPC: 7 người đứng sẵn quanh sân + Cô Canteen trốn trong bụi cây!
    const specs = [
      { key: 'male', type: 'male_student', left: '2%', bottom: '11.5%', zIndex: 12, width: 'clamp(86px, 8.6vw, 120px)', height: 'clamp(124px, 12.4vw, 172px)', crowdDx: -55, crowdBottom: '13%', crowdZ: 12 },
      { key: 'female', type: 'female_student', left: '24%', bottom: '11%', zIndex: 12, width: 'clamp(86px, 8.6vw, 120px)', height: 'clamp(124px, 12.4vw, 172px)', crowdDx: 55, crowdBottom: '12%', crowdZ: 12 },
      { key: 'history', type: 'history_geo', left: '34%', bottom: '17%', zIndex: 8, width: 'clamp(96px, 9.6vw, 134px)', height: 'clamp(142px, 14.2vw, 198px)', crowdDx: -35, crowdBottom: '17%', crowdZ: 9 },
      { key: 'pe', type: 'pe_teacher', left: '45%', bottom: '11.5%', zIndex: 12, width: 'clamp(102px, 10.2vw, 142px)', height: 'clamp(148px, 14.8vw, 206px)', crowdDx: 35, crowdBottom: '17%', crowdZ: 9 },
      { key: 'civic', type: 'civic_teacher', left: '55%', bottom: '17%', zIndex: 8, width: 'clamp(96px, 9.6vw, 134px)', height: 'clamp(142px, 14.2vw, 198px)', crowdDx: 0, crowdBottom: '18%', crowdZ: 8 },
      { key: 'police', type: 'police', left: '79%', bottom: '11.5%', zIndex: 12, width: 'clamp(102px, 10.2vw, 142px)', height: 'clamp(148px, 14.8vw, 206px)', crowdDx: 85, crowdBottom: '13%', crowdZ: 13 },
      { key: 'fire', type: 'firefighter', left: '89%', bottom: '16%', zIndex: 9, width: 'clamp(102px, 10.2vw, 142px)', height: 'clamp(148px, 14.8vw, 206px)', crowdDx: -85, crowdBottom: '14%', crowdZ: 11 },
      { key: 'canteen', type: 'canteen_aunt', left: '38%', bottom: '15%', zIndex: 14, width: 'clamp(96px, 9.6vw, 134px)', height: 'clamp(142px, 14.2vw, 198px)', crowdDx: -110, crowdBottom: '11.5%', crowdZ: 13, hiddenInBush: true }
    ];

    const gathered = new Set();
    const npcItems = [];
    const speechTokens = new Map();

    function flashSpeech(item, text, ms = 2400) {
      const msg = text || item.defaultSpeech;
      if (!msg) return;
      item.npc.say(msg);
      const token = (speechTokens.get(item.spec.key) || 0) + 1;
      speechTokens.set(item.spec.key, token);
      ctx.run(async () => {
        await ctx.wait(ms);
        if (speechTokens.get(item.spec.key) === token) {
          item.npc.say('', { silent: true });
        }
      });
    }

    specs.forEach(s => {
      const npc = ctx.spawn(s.type, {
        left: s.left,
        bottom: s.bottom,
        width: s.width,
        height: s.height,
        zIndex: s.zIndex,
        className: 'npc-char'
      });
      const defaultSpeech = npc.query('.tk-speech')?.textContent || '';
      npc.say('', { silent: true });
      npc.el.style.cursor = 'grab';
      if (s.hiddenInBush) {
        npc.setVisible(false);
      }
      npcItems.push({ spec: s, npc, defaultSpeech });
    });

    // Bấm bụi cây ở mép dưới -> Cô Canteen ló đầu ra!
    let canteenRevealed = false;
    const bushesHotspot = scene.hotspot('#foreground-bushes');
    ctx.state.getHintTargets = () => {
      if (!canteenRevealed) {
        return [{ el: '#foreground-bushes', label: '1️⃣ Bấm bụi cây gọi Cô Canteen!' }];
      }
      const remaining = npcItems.find(item => !gathered.has(item.spec.key));
      if (!remaining) return [];
      return [
        { el: remaining.npc.el, label: '2️⃣ Kéo người này' },
        { el: teo.el, label: '👉 Thả quanh Tèo!' }
      ];
    };
    bushesHotspot.onClick(() => {
      if (canteenRevealed) return;
      canteenRevealed = true;
      bushesHotspot.el?.classList.add('bush-rustle');

      ctx.run(async () => {
        await ctx.wait(480);
        bushesHotspot.el?.classList.remove('bush-rustle');
        const canteenItem = npcItems.find(i => i.spec.key === 'canteen');
        if (canteenItem) {
          canteenItem.npc.setVisible(true);
          flashSpeech(
            canteenItem,
            'Ủa bị phát hiện rồi hả?! Cô trốn mua hành lá chút thôi mà! 🥬',
            2600
          );
        }
        teo.say('Ối giời ơi! Người thứ 8 trốn trong bụi cây nè 🤡');
      });
    });

    // Kéo-thả từng NPC gom lại quanh Tèo
    let draggingItem = null;
    let offsetX = 0;
    let offsetY = 0;
    let startX = 0;
    let startY = 0;

    npcItems.forEach(item => {
      const { spec, npc } = item;
      const el = npc.el;

      ctx.on(el, 'pointerdown', e => {
        if (ctx.isFinished() || gathered.has(spec.key)) return;
        e.stopPropagation();
        draggingItem = item;
        el.classList.add('dragging');
        el.setPointerCapture(e.pointerId);

        const rect = el.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        startX = e.clientX;
        startY = e.clientY;
      });

      ctx.on(el, 'pointermove', e => {
        if (draggingItem !== item || ctx.isFinished()) return;
        const stageRect = stageEl.getBoundingClientRect();
        el.style.bottom = 'auto';
        el.style.left = `${e.clientX - stageRect.left - offsetX}px`;
        el.style.top = `${e.clientY - stageRect.top - offsetY}px`;
      });

      ctx.on(el, 'pointerup', e => {
        if (draggingItem !== item || ctx.isFinished()) return;
        draggingItem = null;
        el.classList.remove('dragging');

        // Nếu chỉ click nhẹ (không kéo) -> Hiện thoại vài giây rồi tự ẩn
        const movedDist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (movedDist < 8) {
          el.style.top = '';
          el.style.left = spec.left;
          el.style.bottom = spec.bottom;
          flashSpeech(item, null, 2400);
          return;
        }

        const nRect = el.getBoundingClientRect();
        const nx = nRect.left + nRect.width / 2;
        const ny = nRect.top + nRect.height / 2;
        const tRect = teo.el.getBoundingClientRect();
        const pad = 110;

        const nearTeo =
          nx >= tRect.left - pad &&
          nx <= tRect.right + pad &&
          ny >= tRect.top - pad &&
          ny <= tRect.bottom + pad;

        if (nearTeo) {
          // Xếp gọn NPC vào đội hình quanh Tèo!
          gathered.add(spec.key);
          const stageRect = stageEl.getBoundingClientRect();
          const teoCenterRel = tRect.left - stageRect.left + tRect.width / 2;
          const targetLeft = Math.max(8, teoCenterRel + spec.crowdDx - nRect.width / 2);

          el.style.top = '';
          el.style.bottom = spec.crowdBottom;
          el.style.left = `${targetLeft}px`;
          el.style.zIndex = String(spec.crowdZ);
          el.style.cursor = 'default';
          el.dataset.crowdLeft = String(targetLeft);
          flashSpeech(item, null, 1800);

          teo.say(`Gom được ${gathered.size}/${specs.length} người quanh mình rồi!`);

          // Đủ hết 8 NPC -> Trà trộn thành đoàn chuyên đề PCCC & ATGT tiến thẳng vào cổng!
          if (gathered.size === specs.length) {
            ctx.finish();
            teo.setMood('troll', 'Đủ đội hình rồi! Trà trộn diễu hành vô trường thôi anh em 🤡');

            ctx.run(async () => {
              await ctx.wait(900);
              const marchShift = stageRect.width * 0.62;
              teo.el.style.transition = 'left 2.8s ease-in-out, opacity 0.8s ease';
              void teo.el.offsetWidth;
              teo.el.style.left = `${tRect.left - stageRect.left + marchShift}px`;

              npcItems.forEach(({ npc: member }) => {
                member.el.style.transition = 'left 2.8s ease-in-out, opacity 0.8s ease';
                void member.el.offsetWidth;
                const baseLeft = parseFloat(member.el.dataset.crowdLeft || '0');
                member.el.style.left = `${baseLeft + marchShift}px`;
              });

              principal.setMood(
                'dizzy',
                'Ủa nay trường có chuyên đề PCCC & ATGT hả?! Mời đoàn vô cổng ạ!! 🚒👮'
              );

              await ctx.wait(2500);
              teo.setPos({ zIndex: 0 });
              teo.el.style.opacity = '0';
              npcItems.forEach(({ npc: member }) => {
                member.setPos({ zIndex: 0 });
                member.el.style.opacity = '0';
              });

              await ctx.wait(900);
              ctx.win(
                '🎉 QUA MÀN 9!',
                'Mò ra đủ 8 người (kể cả Cô Canteen trốn bụi cây!) trà trộn thành đoàn chuyên đề PCCC & ATGT 🤡'
              );
            });
          }
        } else {
          // Thả hụt -> Trả về vị trí ban đầu
          el.style.top = '';
          el.style.left = spec.left;
          el.style.bottom = spec.bottom;
        }
      });
    });

    // Bẫy: Đi thẳng vào cổng hoặc chạm Thầy khi chưa gom đủ đoàn
    const triggerCaught = () => {
      ctx.finish();
      principal.setMood('rage');
      teo.setMood('panic');

      if (gathered.size === 0) {
        principal.say('Đi một mình là thầy nhận ra ngay nha Tèo!!');
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            '🤬 BỊ NHẬN MẶT RỒI!',
            'Đi lẻ loi một mình Thầy nhận ra ngay — kéo mọi người lại che giùm đi 🤡'
          );
        });
      } else {
        principal.say(
          `Tưởng kéo ${gathered.size} người ra là che được hả?! Đầu em vẫn lòi ra giữa đám kìa Tèo!! 👀`
        );
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            '👀 VẪN LÒI MẶT RA KÌA!',
            `Mới gom được ${gathered.size}/${specs.length} người nên vẫn chưa đủ che Tèo — kiếm thêm người còn trốn đi 🤡`
          );
        });
      }
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught);
    principal.onClick(triggerCaught);
  }
};
