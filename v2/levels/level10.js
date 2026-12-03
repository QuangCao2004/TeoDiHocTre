export const level10 = {
  id: 'level_10',
  title: 'Màn 10: Kính Mù Màu Ảo Ma',
  hint: 'Cổng mở toang mà vắng tanh... thử đeo mấy cái Kính Mù Màu ở trên xem thấy gì!',
  hints: [
    'Đừng vội đi thẳng qua cổng dù thấy trống trơn! Thử bấm lần lượt các nút Kính Mù Màu ở trên để soi xem có gì ẩn giấu.',
    'Mù Xanh Lá lộ Thầy đang tàng hình; Mù Xanh Dương lộ Chìa Khóa; Mù Đỏ lộ một Cái Lỗ bị khóa!',
    {
      text: '1) Bật "🔵 Mù Xanh Dương" rồi bấm nhặt Chìa Khóa Ảo.\n2) Bật "🔴 Mù Đỏ" để hiện Cái Lỗ.\n3) Chọn Chìa Khóa Ảo trong túi rồi bấm mở Cái Lỗ để chui vào!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.keyPicked) {
          if (s.mode !== 'blue') {
            return [{ el: '.cb-btn[data-mode="blue"]', label: '1️⃣ Bật Mù Xanh Dương' }];
          }
          return [{ el: '#secret-key', label: '1️⃣ Nhặt Chìa Khóa!' }];
        }
        if (ctx.inventory.getSelected()?.id !== 'chia_khoa_ao') {
          return [{ selector: '.tk-inv-slot[data-item-id="chia_khoa_ao"]', label: '2️⃣ Chọn Chìa Khóa' }];
        }
        if (s.mode !== 'red') {
          return [{ el: '.cb-btn[data-mode="red"]', label: '2️⃣ Bật Mù Đỏ' }];
        }
        return [{ el: '#secret-hole', label: '3️⃣ Mở Cái Lỗ này!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Mắt tui bình thường... nên tui chẳng thấy gì hết.'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Cổng mở toang hoác mà không thấy thầy đâu... nghi lắm nha 🤔'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: 'Hehe đeo kính mù xanh lá mới thấy thầy đứng đây nha em 🤡'
    }
  },

  setup(ctx) {
    const { scene, hud, inventory, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');

    let mode = 'normal'; // 'normal' | 'green' | 'red' | 'blue'
    let seenBoss = false;
    let keyPicked = false;
    let holeUnlocked = false;
    ctx.state.getHintState = () => ({ mode, keyPicked });

    scene.setState('gateOpen', true);
    principal.setVisible(false);
    hud.setBadge('⏰ 07:45 (TRỄ!)', { variant: 'danger', date: 'Thứ 5, 15/09/20XX' });

    ctx.onCleanup(() => {
      stageEl.classList.remove('cb-green', 'cb-red', 'cb-blue');
      teo.el.style.transform = '';
    });

    // Tạo Cái Lỗ bị khóa (chỉ hiện khi bật Mù Đỏ)
    const holeEl = document.createElement('div');
    holeEl.id = 'secret-hole';
    holeEl.title = 'Cái lỗ bí ẩn bị khóa!';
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
    keyEl.title = 'Chìa khóa ẩn!';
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
      <span class="cb-label">🕶️ Kính Mù Màu:</span>
      <button type="button" class="cb-btn active" data-mode="normal">👁️ Bình thường</button>
      <button type="button" class="cb-btn" data-mode="green">🟢 Mù Xanh Lá</button>
      <button type="button" class="cb-btn" data-mode="red">🔴 Mù Đỏ</button>
      <button type="button" class="cb-btn" data-mode="blue">🔵 Mù Xanh Dương</button>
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
        teo.say('Ối giời ơi! Đeo kính mù xanh lá mới thấy Thầy núp ngay cổng!! 😱');
      } else if (mode === 'red') {
        teo.say(
          holeUnlocked
            ? 'Cái lỗ mở khóa rồi! Chui xuống thôi 🕳️🤡'
            : 'Có cái lỗ đỏ lòm trên đường... nhưng bị khóa mất rồi! 🕳️🔒'
        );
      } else if (mode === 'blue') {
        teo.say(
          keyPicked
            ? 'Nhặt chìa khóa rồi, giờ tìm cái ổ khóa thử coi!'
            : 'Ơ kìa! Có cái chìa khóa lấp lánh hiện ra nè 🔑'
        );
      } else {
        teo.say('Cổng mở toang hoác mà không thấy gì... ảo ma Canada quá 🤡');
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
        name: 'Chìa Khóa Ảo',
        icon: '🔑',
        desc: 'Chìa khóa chỉ hiện dưới kính Mù Xanh Dương'
      });
      keyEl.style.display = 'none';
      teo.setMood('troll', 'Nhặt được Chìa Khóa Ảo rồi! Giờ đi mở cái lỗ thôi 🔑🤡');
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

        teo.setMood('troll', 'Mở khóa lỗ không gian thành công! Tèo chui xuống đây 🕳️🤡');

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
            'Ủa?! Nãy giờ thầy tàng hình canh cổng mà nó chui lỗ nào vô lớp rồi?! 🤯'
          );

          await ctx.wait(1100);
          ctx.win(
            '🎉 QUA MÀN 10!',
            'Đeo kính Mù Xanh Dương lấy chìa khóa, chuyển Mù Đỏ mở khóa lỗ không gian chui thẳng vào trường — ảo ma hết cỡ 🤡'
          );
        });
        return;
      }

      teo.say('Cái lỗ bị khóa cứng rồi! Cần chìa khóa để mở 🔒');
    });

    // Bẫy: Bấm vào Thầy (khi đang bật Mù Xanh Lá) hoặc đi thẳng vào cổng
    const triggerCaught = () => {
      ctx.finish();
      principal.setVisible(true);
      principal.setMood('rage');
      teo.setMood('panic');

      if (mode === 'green') {
        principal.say('Thấy thầy sờ sờ ra đó mà vẫn cố đâm đầu vô hả Tèo?!');
        teo.say('Ơ em tưởng thầy là ảo ảnh do cái kính... 😭');
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            '🤡 ĐÃ THẤY RỒI CÒN ĐÂM VÔ!',
            'Đeo kính Mù Xanh Lá thấy Thầy đứng lù lù trước mặt rồi mà vẫn đi thẳng vô luôn 🤡'
          );
        });
      } else if (seenBoss) {
        principal.say('Tưởng đổi kính khác là thầy biến mất hả em?! Thầy vẫn đứng ngay đây nha!! 🤡');
        teo.say('Ơ em tưởng tắt kính xanh lá là thầy mất tiêu rồi chứ!! 😭');
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            '🕶️ ĐỔI KÍNH THẦY VẪN Ở ĐÓ!',
            'Đã soi thấy Thầy ở Mù Xanh Lá rồi mà chuyển màu khác tưởng Thầy biến mất — bị tóm tại trận luôn 🤡'
          );
        });
      } else {
        principal.say('Á à! Thầy tàng hình đứng ngay đây mà dám đi thẳng vô cổng hả!!');
        teo.say('Á thầy tàng hình hồi nào vậy?! 😭');
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            '👻 BỊ THẦY TÀNG HÌNH TÓM!',
            'Cổng mở toang nhưng Thầy đang tàng hình đứng canh đó — đeo kính Mù Xanh Lá là thấy liền 🤡'
          );
        });
      }
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught, { allowWithItem: true });
  }
};
