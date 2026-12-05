export const level10 = {
  id: 'level_10',
  styles: [new URL('./level10.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 10: Kính Mù Màu Ảo Ma',
    en: 'Level 10: Trippy Colorblind Glasses'
  },
  hint: {
    vi: 'Cổng mở toang mà vắng tanh... thử đeo mấy cái Kính Mù Màu ở trên xem thấy gì!',
    en: 'The gate is wide open and eerily empty... try putting on those Colorblind Glasses at the top!'
  },
  hints: [
    {
      vi: 'Đừng vội đi thẳng qua cổng dù thấy trống trơn! Thử bấm lần lượt các nút Kính Mù Màu ở trên để soi xem có gì ẩn giấu.',
      en: "Don't rush straight through the gate even though it looks empty! Click each Colorblind Glasses mode at the top to see what's hidden."
    },
    {
      vi: 'Mù Xanh Lá lộ Thầy đang tàng hình; Mù Xanh Dương lộ Chìa Khóa; Mù Đỏ lộ một Cái Lỗ bị khóa!',
      en: 'Green-Blind reveals an invisible Principal; Blue-Blind reveals a Key; Red-Blind reveals a locked Hole!'
    },
    {
      text: {
        vi: '1) Bật "🔵 Mù Xanh Dương" rồi bấm nhặt Chìa Khóa Ảo.\n2) Bật "🔴 Mù Đỏ" để hiện Cái Lỗ.\n3) Chọn Chìa Khóa Ảo trong túi rồi bấm mở Cái Lỗ để chui vào!',
        en: '1) Turn on "🔵 Blue-Blind" and pick up the Phantom Key.\n2) Turn on "🔴 Red-Blind" to reveal the Hole.\n3) Select the Phantom Key in your inventory and click the Hole to unlock and dive in!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.keyPicked) {
          if (s.mode !== 'blue') {
            return [{ el: '.cb-btn[data-mode="blue"]', label: ctx.L('1️⃣ Bật Mù Xanh Dương', '1️⃣ Enable Blue-Blind') }];
          }
          return [{ el: '#secret-key', label: ctx.L('1️⃣ Nhặt Chìa Khóa!', '1️⃣ Pick up the Key!') }];
        }
        if (ctx.inventory.getSelected()?.id !== 'chia_khoa_ao') {
          return [{ selector: '.tk-inv-slot[data-item-id="chia_khoa_ao"]', label: ctx.L('2️⃣ Chọn Chìa Khóa', '2️⃣ Select Key') }];
        }
        if (s.mode !== 'red') {
          return [{ el: '.cb-btn[data-mode="red"]', label: ctx.L('2️⃣ Bật Mù Đỏ', '2️⃣ Enable Red-Blind') }];
        }
        return [{ el: '#secret-hole', label: ctx.L('3️⃣ Mở Cái Lỗ này!', '3️⃣ Unlock this Hole!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Mắt tui bình thường... nên tui chẳng thấy gì hết.',
        en: "My eyes are normal... so I don't see a single thing."
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng mở toang hoác mà không thấy thầy đâu... nghi lắm nha 🤔',
        en: "The gate's wide open and The Principal's nowhere in sight... super sus 🤔"
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: {
        vi: 'Hehe đeo kính mù xanh lá mới thấy thầy đứng đây nha em 🤡',
        en: 'Hehe, only green-blind glasses can spot me standing right here, kid 🤡'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');

    let mode = 'normal'; // 'normal' | 'green' | 'red' | 'blue'
    let seenBoss = false;
    let keyPicked = false;
    let holeUnlocked = false;
    ctx.state.getHintState = () => ({ mode, keyPicked });

    scene.setState('gateOpen', true);
    principal.setVisible(false);
    hud.setBadge(L('⏰ 07:45 (TRỄ!)', '⏰ 07:45 (LATE!)'), { variant: 'danger', date: L('Thứ 5, 15/09/20XX', 'Thu, 15/09/20XX') });

    ctx.onCleanup(() => {
      stageEl.classList.remove('cb-green', 'cb-red', 'cb-blue');
      teo.el.style.transform = '';
    });

    // Tạo Cái Lỗ bị khóa (chỉ hiện khi bật Mù Đỏ)
    const holeEl = document.createElement('div');
    holeEl.id = 'secret-hole';
    holeEl.title = L('Cái lỗ bí ẩn bị khóa!', 'A mysterious locked hole!');
    holeEl.innerHTML = `
      <svg viewBox="0 0 110 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="55" cy="40" rx="48" ry="18" fill="#0f172a" stroke="#ef4444" stroke-width="4" />
        <ellipse cx="55" cy="40" rx="34" ry="11" fill="#450a0a" />
        <g id="hole-lock">
          <path d="M46 28 C46 16, 64 16, 64 28" fill="none" stroke="#cbd5e1" stroke-width="5" />
          <rect x="42" y="28" width="26" height="22" rx="4" fill="#facc15" stroke="#0f172a" stroke-width="3" />
          <circle cx="55" cy="38" r="3" fill="#0f172a" />
        </g>
      </svg>
    `;
    ctx.overlay(holeEl);

    // Tạo Chìa Khóa ẩn (chỉ hiện khi bật Mù Xanh Dương)
    const keyEl = document.createElement('div');
    keyEl.id = 'secret-key';
    keyEl.title = L('Chìa khóa ẩn!', 'Hidden key!');
    keyEl.innerHTML = `
      <svg viewBox="0 0 64 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="32" r="12" fill="#facc15" stroke="#0f172a" stroke-width="3.5" />
        <circle cx="20" cy="32" r="4.5" fill="#0f172a" />
        <path d="M32 32 L56 32 L56 42 M46 32 L46 40" fill="none" stroke="#facc15" stroke-width="6" stroke-linecap="round" />
        <path d="M32 32 L56 32 L56 42 M46 32 L46 40" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
      </svg>
    `;
    ctx.overlay(keyEl);

    // Thanh kính chỉnh mù màu ở trên màn hình
    const cbBarEl = document.createElement('div');
    cbBarEl.id = 'colorblind-bar';
    cbBarEl.innerHTML = `
      <span class="cb-label">🕶️ ${L('Kính Mù Màu:', 'Colorblind Glasses:')}</span>
      <button type="button" class="cb-btn active" data-mode="normal">👁️ ${L('Bình thường', 'Normal')}</button>
      <button type="button" class="cb-btn" data-mode="green">🟢 ${L('Mù Xanh Lá', 'Green-Blind')}</button>
      <button type="button" class="cb-btn" data-mode="red">🔴 ${L('Mù Đỏ', 'Red-Blind')}</button>
      <button type="button" class="cb-btn" data-mode="blue">🔵 ${L('Mù Xanh Dương', 'Blue-Blind')}</button>
    `;
    ctx.overlay(cbBarEl);

    const cbBtns = Array.from(cbBarEl.querySelectorAll('.cb-btn'));

    function applyColorMode(nextMode) {
      mode = nextMode;
      stageEl.classList.remove('cb-green', 'cb-red', 'cb-blue');
      if (mode !== 'normal') stageEl.classList.add(`cb-${mode}`);

      cbBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === mode));

      // 1. Mù xanh lá -> Thấy Thầy Hiệu Trưởng!
      if (mode === 'green') seenBoss = true;
      principal.setVisible(mode === 'green');

      // 2. Mù đỏ -> Thấy cái lỗ bị khóa!
      holeEl.style.display = mode === 'red' ? 'block' : 'none';

      // 3. Mù xanh dương -> Thấy chìa khóa (nếu chưa nhặt)!
      keyEl.style.display = mode === 'blue' && !keyPicked ? 'block' : 'none';

      if (mode === 'green') {
        teo.say(L('Ối giời ơi! Đeo kính mù xanh lá mới thấy Thầy núp ngay cổng!! 😱', 'Whoa!! Putting on Green-Blind glasses reveals The Principal camping the gate!! 😱'));
      } else if (mode === 'red') {
        teo.say(
          holeUnlocked
            ? L('Cái lỗ mở khóa rồi! Chui xuống thôi 🕳️🤡', 'The hole is unlocked! Time to dive in 🕳️🤡')
            : L('Có cái lỗ đỏ lòm trên đường... nhưng bị khóa mất rồi! 🕳️🔒', "There's a bright red hole in the road... too bad it's padlocked! 🕳️🔒")
        );
      } else if (mode === 'blue') {
        teo.say(
          keyPicked
            ? L('Nhặt chìa khóa rồi, giờ tìm cái ổ khóa thử coi!', 'Got the key already—now to find the lock!')
            : L('Ơ kìa! Có cái chìa khóa lấp lánh hiện ra nè 🔑', 'Look! A shiny hidden key just materialized 🔑')
        );
      } else {
        teo.say(L('Cổng mở toang hoác mà không thấy gì... ảo ma Canada quá 🤡', 'Gate wide open and nothing in sight... this feels super cursed 🤡'));
      }
    }

    cbBtns.forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished()) return;
        applyColorMode(btn.dataset.mode);
      });
    });

    // Nhặt Chìa Khóa (chỉ bấm được khi đang bật Mù Xanh Dương)
    ctx.on(keyEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || keyPicked) return;
      keyPicked = true;
      inventory.add({
        id: 'chia_khoa_ao',
        name: L('Chìa Khóa Ảo', 'Phantom Key'),
        icon: '🔑',
        desc: L('Chìa khóa chỉ hiện dưới kính Mù Xanh Dương', 'A key only visible through Blue-Blind glasses')
      });
      keyEl.style.display = 'none';
      teo.setMood('troll', L('Nhặt được Chìa Khóa Ảo rồi! Giờ đi mở cái lỗ thôi 🔑🤡', 'Snagged the Phantom Key! Now let’s unlock that hole 🔑🤡'));
    });

    // Bấm vào Cái Lỗ: dùng Chìa Khóa Ảo để mở (ĐÁP ÁN QUA MÀN) hoặc báo bị khóa
    ctx.on(holeEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || holeUnlocked) return;

      if (inventory.getSelected()?.id === 'chia_khoa_ao') {
        inventory.remove('chia_khoa_ao');
        holeUnlocked = true;
        ctx.finish();

        const lockIcon = holeEl.querySelector('#hole-lock');
        if (lockIcon) lockIcon.style.display = 'none';

        teo.setMood('troll', L('Mở khóa lỗ không gian thành công! Tèo chui xuống đây 🕳️🤡', 'Portal hole unlocked! Diving straight in 🕳️🤡'));

        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: '43%', duration: 1300 });

          teo.el.style.transition = 'bottom 0.7s ease-in-out, transform 0.6s ease, opacity 0.6s ease';
          void teo.el.offsetWidth;
          teo.el.style.bottom = '11%';
          teo.el.style.transform = 'scale(0.2)';
          teo.el.style.opacity = '0';

          await ctx.wait(750);
          applyColorMode('green');
          principal.setMood(
            'dizzy',
            L(
              'Ủa?! Nãy giờ thầy tàng hình canh cổng mà nó chui lỗ nào vô lớp rồi?! 🤯',
              'Wait?! I was invisible-camping the gate the whole time—what hole did he crawl into?! 🤯'
            )
          );

          await ctx.wait(1100);
          ctx.win(
            L('🎉 QUA MÀN 10!', '🎉 LEVEL 10 CLEARED!'),
            L(
              'Đeo kính Mù Xanh Dương lấy chìa khóa, chuyển Mù Đỏ mở khóa lỗ không gian chui thẳng vào trường — ảo ma hết cỡ 🤡',
              'Used Blue-Blind glasses to grab the key, switched to Red-Blind to unlock the portal hole, and warped straight into school 🤡'
            )
          );
        });
        return;
      }

      teo.say(L('Cái lỗ bị khóa cứng rồi! Cần chìa khóa để mở 🔒', 'This hole is locked tight! Need a key to open it 🔒'));
    });

    // Bẫy: Bấm vào Thầy (khi đang bật Mù Xanh Lá) hoặc đi thẳng vào cổng
    const triggerCaught = () => {
      ctx.finish();
      principal.setVisible(true);
      principal.setMood('rage');
      teo.setMood('panic');

      if (mode === 'green') {
        principal.say(L('Thấy thầy sờ sờ ra đó mà vẫn cố đâm đầu vô hả Tèo?!', 'You can literally see me standing here and you STILL walked right into me, Tèo?!'));
        teo.say(L('Ơ em tưởng thầy là ảo ảnh do cái kính... 😭', 'I thought you were just a lens hallucination... 😭'));
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            L('🤡 ĐÃ THẤY RỒI CÒN ĐÂM VÔ!', '🤡 WALKED STRAIGHT INTO HIM!'),
            L(
              'Đeo kính Mù Xanh Lá thấy Thầy đứng lù lù trước mặt rồi mà vẫn đi thẳng vô luôn 🤡',
              'Spotted The Principal plain as day in Green-Blind mode and still marched right into his arms 🤡'
            )
          );
        });
      } else if (seenBoss) {
        principal.say(L('Tưởng đổi kính khác là thầy biến mất hả em?! Thầy vẫn đứng ngay đây nha!! 🤡', "Think switching glasses makes me vanish?! I'm still standing right here!! 🤡"));
        teo.say(L('Ơ em tưởng tắt kính xanh lá là thầy mất tiêu rồi chứ!! 😭', 'Wait, turning off Green-Blind did NOT despawn him?! 😭'));
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            L('🕶️ ĐỔI KÍNH THẦY VẪN Ở ĐÓ!', '🕶️ OBJECT PERMANENCE EXISTS!'),
            L(
              'Đã soi thấy Thầy ở Mù Xanh Lá rồi mà chuyển màu khác tưởng Thầy biến mất — bị tóm tại trận luôn 🤡',
              'You already saw him with Green-Blind—switching filters does not delete The Principal from reality 🤡'
            )
          );
        });
      } else {
        principal.say(L('Á à! Thầy tàng hình đứng ngay đây mà dám đi thẳng vô cổng hả!!', 'Aha! Tried to stroll right past an invisible Principal, did we?!'));
        teo.say(L('Á thầy tàng hình hồi nào vậy?! 😭', 'Ack, since when did he learn invisibility?! 😭'));
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            L('👻 BỊ THẦY TÀNG HÌNH TÓM!', '👻 BUSTED BY INVISIBLE PRINCIPAL!'),
            L(
              'Cổng mở toang nhưng Thầy đang tàng hình đứng canh đó — đeo kính Mù Xanh Lá là thấy liền 🤡',
              "Gate's wide open, but an invisible Principal is camping it — put on Green-Blind glasses to see him 🤡"
            )
          );
        });
      }
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught, { allowWithItem: true });
  }
};
