export const level37 = {
  id: 'level_37',
  category: 'craft',
  title: { vi: 'Màn 37: Ngựa Thành Troy Học Đường', en: 'Level 37: Campus Trojan Horse' },
  hint: {
    vi: '09h05 rồi! Ngoài Phố có nguyên dàn thầy cô đang khiêng đồ tập huấn vô trường... làm sao lọt theo đoàn đây? 🤔',
    en: "It's 9:05 AM! A whole squad of teachers on the street is carrying workshop supplies into school... how can Tèo sneak in with them? 🤔"
  },
  hints: [
    {
      vi: 'Cổng trường mở để thầy cô khiêng đồ tập huấn tuần sau vào, nhưng Thầy Hiệu Trưởng đang soi từng bước! Cẩn thận đừng đụng vào Cô Sử - Địa (giáo viên chủ nhiệm của Tèo!) lúc chưa trốn vào thùng, và đừng chui vào Tủ Kính Trong Suốt (#m37-glass-box) kẻo lộ nguyên hình.',
      en: 'The gate is open for teachers hauling next week\'s workshop gear, yet the Principal is watching every move! Watch out for Ms. History-Geo (Tèo\'s homeroom teacher!) before hiding, and do NOT hop into the Transparent Glass Case (#m37-glass-box)!'
    },
    {
      vi: 'Ở Phố: bấm Thùng Carton Tập Huấn (#m37-big-crate) để Tèo chui vào trốn — nhưng nhớ lấy Băng Keo (#stationery-shelves) dán kín nắp thùng trước khi nhờ thầy cô khiêng qua cổng nhé!',
      en: 'On the Street: click the Workshop Cardboard Crate (#m37-big-crate) to hide inside—just grab Packing Tape (#stationery-shelves) to seal the lid shut before having the teachers carry it through the gate!'
    },
    {
      text: {
        vi: '1) Sang Phố: lấy Băng Keo tại Nhà Sách (#stationery-shelves).\n2) Bấm Thùng Carton Tập Huấn (#m37-big-crate) để Tèo chui vào trốn.\n3) Dùng Băng Keo dán kín nắp thùng lại, rồi bấm vào Thầy Thể Dục (hoặc thầy cô khác) để cả đoàn khiêng Tèo qua mặt Thầy Hiệu Trưởng!',
        en: '1) Go to School Street: grab Packing Tape at the Bookstore (#stationery-shelves).\n2) Click the Workshop Crate (#m37-big-crate) so Tèo hops inside.\n3) Seal the crate lid with Packing Tape, then click the PE Teacher (or another teacher) so the whole crew carries Tèo right past the Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.currentScene !== 'street') {
          return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
        }
        if (!s.taped && !inv.has('bang_keo')) {
          return [{ el: '#stationery-shelves', label: ctx.L('1️⃣ Lấy Băng Keo ở Nhà Sách', '1️⃣ Grab Tape at Bookstore') }];
        }
        if (!s.teoInside) {
          return [{ el: s.crateEl, label: ctx.L('2️⃣ Chui vào Thùng Tập Huấn!', '2️⃣ Hop into the Crate!') }];
        }
        if (!s.taped) {
          if (inv.getSelected()?.id !== 'bang_keo') {
            return [{ selector: '.tk-inv-slot[data-item-id="bang_keo"]', label: ctx.L('3️⃣ Chọn Cuộn Băng Keo', '3️⃣ Select Packing Tape') }];
          }
          return [{ el: s.crateEl, label: ctx.L('3️⃣ Dán kín nắp thùng!', '3️⃣ Seal the crate lid!') }];
        }
        return [{ el: s.peEl, label: ctx.L('4️⃣ Bấm Thầy Thể Dục khiêng vô!', '4️⃣ Click PE Teacher to carry!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Ngoài Phố có 6 thầy cô đang gom đồ tập huấn chuẩn bị khiêng vô trường á... 🗿',
        en: 'There are 6 teachers out on the street packing workshop supplies to carry inside... 🗿'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Hết giờ ra chơi rồi mà Thầy chỉ cho đoàn thầy cô khiêng đồ tập huấn vô thôi... nghĩ cách ké theo mới được! 🤔',
        en: 'Recess is over and the Principal only lets teachers hauling workshop crates inside... gotta hitch a ride somehow! 🤔'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Đoàn thầy cô khiêng đồ tập huấn thì thầy mời vô — còn trò Tèo đi trễ thì ĐỨNG NGOÀI!! 📏',
        en: 'Teachers carrying workshop supplies are welcome—late student Tèo STAYS OUTSIDE!! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let teoInside = null; // null | 'crate' | 'glass'
    let taped = false;
    let tookTape = false;
    let busy = false;

    // Dàn 6 thầy cô & nhân viên trường ở Phố Cổng Trường chuẩn bị khiêng đồ tập huấn
    const mrJohn = ctx.spawn('mr_john', {
      left: '5%',
      bottom: '12.5%',
      zIndex: 9,
      width: 'clamp(90px, 9vw, 126px)',
      height: 'clamp(126px, 12.6vw, 176px)',
      mood: 'normal',
      speech: ''
    });
    const historyGeo = ctx.spawn('history_geo', {
      left: '17%',
      bottom: '11.5%',
      zIndex: 10,
      width: 'clamp(88px, 8.8vw, 122px)',
      height: 'clamp(126px, 12.6vw, 176px)',
      speech: ''
    });
    const civicTeacher = ctx.spawn('civic_teacher', {
      left: '30%',
      bottom: '12.5%',
      zIndex: 9,
      width: 'clamp(88px, 8.8vw, 122px)',
      height: 'clamp(126px, 12.6vw, 176px)',
      speech: ''
    });
    const canteenAunt = ctx.spawn('canteen_aunt', {
      left: '44%',
      bottom: '11.5%',
      zIndex: 10,
      width: 'clamp(90px, 9vw, 126px)',
      height: 'clamp(126px, 12.6vw, 176px)',
      speech: ''
    });
    const scienceTeacher = ctx.spawn('science_teacher', {
      left: '58%',
      bottom: '12.5%',
      zIndex: 9,
      width: 'clamp(90px, 9vw, 126px)',
      height: 'clamp(126px, 12.6vw, 176px)',
      mood: 'normal',
      speech: ''
    });
    const peTeacher = ctx.spawn('pe_teacher', {
      left: '70%',
      bottom: '11.5%',
      zIndex: 10,
      width: 'clamp(94px, 9.4vw, 132px)',
      height: 'clamp(132px, 13.2vw, 184px)',
      mood: 'normal',
      speech: ''
    });

    const streetTeam = [mrJohn, historyGeo, civicTeacher, canteenAunt, scienceTeacher, peTeacher];
    streetTeam.forEach(m => m.setVisible(false));

    // Đạo cụ 1 (BẪY): Tủ Kính Thí Nghiệm trong suốt của Thầy KHTN
    const glassBoxEl = document.createElement('div');
    glassBoxEl.id = 'm37-glass-box';
    glassBoxEl.title = L('Tủ kính thí nghiệm trong suốt', 'Transparent lab glass case');
    glassBoxEl.innerHTML = `
      <svg viewBox="0 0 110 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="90" height="96" rx="6" fill="rgba(186, 230, 253, 0.35)" stroke="#0f172a" stroke-width="3.2" />
        <path d="M22 36 L44 18 M22 56 L64 18 M54 96 L92 58" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />
        <rect x="20" y="92" width="70" height="12" rx="3" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
        <text x="55" y="101" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900">${L('TỦ KÍNH', 'GLASS CASE')}</text>
      </svg>
    `;
    ctx.overlay(glassBoxEl);

    // Đạo cụ 2 (ĐÁP ÁN): Thùng Carton Tập Huấn Lớn
    const crateEl = document.createElement('div');
    crateEl.id = 'm37-big-crate';
    crateEl.title = L('Thùng đồ tập huấn lớn', 'Large workshop supply crate');
    crateEl.innerHTML = `
      <svg viewBox="0 0 130 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="65" cy="113" rx="52" ry="6" fill="rgba(0,0,0,0.22)" />
        <!-- Nắp thùng hé mở (ẩn khi dán băng keo) -->
        <polygon id="m37-crate-flaps" points="16,32 34,12 96,12 114,32" fill="#b45309" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <!-- Thân thùng carton -->
        <rect x="16" y="32" width="98" height="80" rx="5" fill="#d97706" stroke="#0f172a" stroke-width="3.5" />
        <rect x="24" y="46" width="82" height="32" rx="4" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2" />
        <text x="65" y="61" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">${L('TÀI LIỆU', 'WORKSHOP')}</text>
        <text x="65" y="73" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="9.5" font-weight="900">${L('TẬP HUẤN', 'MATERIALS')}</text>
        <!-- Dải băng keo dán kín (hiện khi đã dán) -->
        <g id="m37-crate-tape" style="display:none;">
          <rect x="14" y="28" width="102" height="12" rx="2" fill="#fde047" stroke="#0f172a" stroke-width="2.5" />
          <line x1="65" y1="28" x2="65" y2="54" stroke="#eab308" stroke-width="8" />
          <rect x="60" y="28" width="10" height="26" fill="#fde047" stroke="#0f172a" stroke-width="2" />
        </g>
        <!-- Đôi mắt Tèo lén lút (chỉ hiện nhẹ khi Tèo chui vào chưa dán!) -->
        <g id="m37-crate-eyes" style="display:none;">
          <circle cx="52" cy="24" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          <circle cx="53" cy="24" r="2" fill="#0f172a" />
          <circle cx="78" cy="24" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          <circle cx="79" cy="24" r="2" fill="#0f172a" />
        </g>
      </svg>
    `;
    ctx.overlay(crateEl);

    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    ctx.onCleanup(() => {
      glassBoxEl.style.display = 'none';
      crateEl.style.display = 'none';
      glassBoxEl.style.transition = '';
      crateEl.style.transition = '';
    });

    ctx.state.getHintState = () => ({
      currentScene,
      teoInside: teoInside === 'crate',
      taped,
      crateEl,
      peEl: peTeacher.el
    });

    const syncCrateVisual = () => {
      const flaps = crateEl.querySelector('#m37-crate-flaps');
      const tape = crateEl.querySelector('#m37-crate-tape');
      const eyes = crateEl.querySelector('#m37-crate-eyes');
      if (flaps) flaps.style.display = taped ? 'none' : 'block';
      if (tape) tape.style.display = taped ? 'block' : 'none';
      if (eyes) eyes.style.display = teoInside === 'crate' && !taped ? 'block' : 'none';
    };

    // Chui vào Tủ Kính Trong Suốt (BẪY TROLL!)
    ctx.on(glassBoxEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'street' || ctx.isFinished() || busy || teoInside) return;
      busy = true;
      teoInside = 'glass';
      sfx.click();
      teo.setVisible(false);
      glassBoxEl.classList.add('occupied');
      glassBoxEl.innerHTML = `
        <svg viewBox="0 0 110 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="90" height="96" rx="6" fill="rgba(186, 230, 253, 0.35)" stroke="#0f172a" stroke-width="3.2" />
          <!-- Mặt Tèo lộ rõ mồn một bên trong tủ kính -->
          <circle cx="55" cy="56" r="22" fill="#fed7aa" stroke="#0f172a" stroke-width="2.8" />
          <circle cx="47" cy="54" r="4" fill="#0f172a" />
          <circle cx="63" cy="54" r="4" fill="#0f172a" />
          <path d="M47 68 Q55 74 63 68" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" />
          <path d="M22 36 L44 18 M22 56 L64 18" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.7" />
          <rect x="20" y="92" width="70" height="12" rx="3" fill="#38bdf8" stroke="#0f172a" stroke-width="2" />
          <text x="55" y="101" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900">${L('TỦ KÍNH', 'GLASS CASE')}</text>
        </svg>
      `;
      scienceTeacher.setMood(
        'shock',
        L(
          'Khoan... sao trong tủ kính thí nghiệm lại nhốt nguyên thằng Tèo thế kia?! 😱',
          'Wait... why is Tèo stuffed inside my transparent lab glass case?! 😱'
        )
      );

      ctx.run(async () => {
        await ctx.wait(1100);
        // Chuyển sang Cổng Trường cho Thầy Hiệu Trưởng bắt tại trận!
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.style.display = 'none';
        streetTeam.forEach(m => m.setVisible(false));
        crateEl.style.display = 'none';
        guard.setVisible(true);
        principal.setVisible(true);
        glassBoxEl.style.left = '34%';
        glassBoxEl.style.bottom = '13%';

        ctx.finish();
        sfx.zap();
        principal.setMood(
          'rage',
          L(
            'TỦ KÍNH TRONG SUỐT MÀ CŨNG CHUI VÀO TRỐN HẢ TÈO?! LỘ THIÊN 100% RỒI!! 🤬📏',
            'HIDING INSIDE A CLEAR GLASS CASE, TÈO?! YOU ARE 100% VISIBLE!! 🤬📏'
          )
        );
        await ctx.wait(1050);
        ctx.lose(
          L('🪟 LỘ THIÊN TRONG TỦ KÍNH!', '🪟 SPOTTED IN A GLASS CASE!'),
          L(
            'Trốn vào tủ kính trong suốt thì Thầy Hiệu Trưởng nhìn xuyên thấu từ xa luôn rồi 🤡',
            'Hiding inside a see-through glass display case—the Principal spotted you a mile away 🤡'
          )
        );
      });
    });

    // Bấm Thùng Carton Tập Huấn Lớn
    ctx.on(crateEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'street' || ctx.isFinished() || busy) return;

      const selected = inventory.getSelected();
      if (selected && selected.id === 'bang_keo') {
        if (!teoInside) {
          sfx.click();
          teo.say(
            L(
              'Khoan dán nắp lại! Để Tèo chui vô thùng trước rồi mới dán băng keo chứ!! 📦',
              "Hold on, don't seal it yet! Let me hop inside the crate first before taping it!! 📦"
            )
          );
          return;
        }
        if (taped) return;
        taped = true;
        inventory.remove('bang_keo');
        sfx.combine();
        syncCrateVisual();
        peTeacher.say(
          L(
            'Ồ ai đóng gói dán băng keo xong thùng tài liệu rồi kìa! Bấm vô thầy là anh em khiêng vô trường luôn nhé! 💪',
            'Oh, someone taped up the materials crate! Click me whenever you\'re ready for us to carry it inside! 💪'
          )
        );
        return;
      }

      if (!teoInside) {
        teoInside = 'crate';
        sfx.pickup();
        teo.setVisible(false);
        syncCrateVisual();
        peTeacher.setMood(
          'normal',
          L(
            'Ồi giờ ra chơi sắp hết rồi, thùng tài liệu đóng gói tới đâu rồi mọi người? 📦',
            'Recess is almost over—how is packing the workshop crate coming along, folks? 📦'
          )
        );
        if (!taped) {
          canteenAunt.say(
            L(
              'Thùng kia nắp còn hở hoác kìa, chưa dán băng keo lại là đi ngang cổng rơi hết đồ ra đó!',
              "That crate's lid is still wide open—tape it shut or everything will spill out at the gate!"
            )
          );
        }
      } else if (!taped) {
        teo.say(
          L(
            'Suỵt... chui vô thùng trót lọt rồi! Mau dùng 🩹 Cuộn Băng Keo dán kín nắp lại kẻo thầy cô thấy!',
            'Shh... made it inside! Quick, use 🩹 Packing Tape to seal the lid shut before the teachers see me!'
          )
        );
      } else {
        peTeacher.say(
          L(
            'Thùng dán kín rồi! Bấm vào thầy để cả đoàn khiêng vô trường luôn cho kịp tiết! 💪',
            'All taped up! Click me so the whole squad can carry it in before the bell! 💪'
          )
        );
      }
    });

    // Thực hiện cutscene đoàn 6 thầy cô khiêng thùng qua mặt Thầy Hiệu Trưởng
    const startCarryCutscene = () => {
      if (currentScene !== 'street' || ctx.isFinished() || busy) return;

      if (!teoInside) {
        peTeacher.say(
          L(
            'Chưa xếp xong thùng đồ tập huấn mà khiêng đi đâu em? Bấm vô Thùng Tập Huấn kìa!',
            'The workshop crate isn\'t packed yet! Click the Workshop Crate!'
          )
        );
        return;
      }

      busy = true;
      ctx.finish();
      switchBtn.style.display = 'none';
      glassBoxEl.style.display = 'none';
      sfx.blip();

      if (!taped) {
        // BẪY TROLL: Chưa dán băng keo -> Qua cổng nắp thùng bung ra lộ mặt Tèo!
        peTeacher.setMood(
          'normal',
          L('Lên vai!! Cả đoàn khiêng thùng tài liệu vô trường thôi!! 💪📦', 'Heave-ho!! Let\'s haul this workshop crate inside!! 💪📦')
        );
        ctx.run(async () => {
          await ctx.wait(850);
          currentScene = 'front';
          ctx.setScene('school_front');
          guard.setVisible(true);
          principal.setVisible(true);
          ctx.scene.setState('gateOpen', true);

          peTeacher.setVisible(true);
          canteenAunt.setVisible(true);
          mrJohn.setVisible(true);
          historyGeo.setVisible(false);
          civicTeacher.setVisible(false);
          scienceTeacher.setVisible(false);

          peTeacher.setPos({ left: '22%', bottom: '13%', zIndex: 10 });
          canteenAunt.setPos({ left: '10%', bottom: '12.5%', zIndex: 9 });
          mrJohn.setPos({ left: '34%', bottom: '12.5%', zIndex: 9 });
          crateEl.style.left = '24%';
          crateEl.style.bottom = '20%';
          crateEl.style.display = 'block';

          await ctx.wait(500);
          sfx.zap();
          // Nắp thùng bung ra -> lộ Tèo bên trong!
          crateEl.style.display = 'none';
          teo.setPos({ left: '26%', bottom: '13%', zIndex: 12 });
          teo.setVisible(true);
          teo.setMood(
            'panic',
            L('Á nắp thùng chưa dán băng keo nên bung ra lộ mặt luôn rồi!! 😱📦', 'Ack, no tape on the lid so it popped right open!! 😱📦')
          );
          principal.setMood(
            'rage',
            L('KHOAN ĐÃ!! SAO TRONG THÙNG TÀI LIỆU LẠI RỚT RA THẰNG TÈO VẬY HẢ?! 🤬📏', 'HOLD ON!! WHY DID TÈO JUST POP OUT OF A MATERIALS CRATE?! 🤬📏')
          );
          await ctx.wait(1100);
          ctx.lose(
            L('📦 BUNG NẮP THÙNG LỘ MẶT!', '📦 UNSEALED CRATE POP-OUT!'),
            L(
              'Quên lấy Cuộn Băng Keo ở Nhà Sách dán kín nắp thùng — vừa khiêng tới cổng là nắp bật lên lộ nguyên cái mặt Tèo luôn 🤡',
              'Forgot to grab Packing Tape at the Bookstore to seal the lid—the second they reached the gate, the flaps flew open 🤡'
            )
          );
        });
        return;
      }

      // ĐÁP ÁN THẮNG: Đã dán băng keo kín mít -> Cả 6 thầy cô khiêng Tèo qua mặt Thầy Hiệu Trưởng ngon ơ!
      peTeacher.setMood(
        'normal',
        L('Ồi nặng ghê!! Cả 6 anh em hợp lực khiêng thùng tập huấn vào trường thôi!! 💪📦', 'Whoa, heavy!! All 6 of us, lift together and carry this crate inside!! 💪📦')
      );
      mrJohn.setMood('normal', 'Heave-ho! Why does this heavy box feel so warm?! 😅');

      ctx.run(async () => {
        await ctx.wait(1050);
        currentScene = 'front';
        ctx.setScene('school_front');
        guard.setVisible(true);
        principal.setVisible(true);
        ctx.scene.setState('gateOpen', true);

        // Xếp đội hình 6 thầy cô khiêng thùng đi ngang qua cổng trường!
        canteenAunt.setPos({ left: '6%', bottom: '12.5%', zIndex: 9 });
        historyGeo.setPos({ left: '15%', bottom: '13%', zIndex: 9 });
        civicTeacher.setPos({ left: '24%', bottom: '12.5%', zIndex: 9 });
        mrJohn.setPos({ left: '33%', bottom: '13%', zIndex: 10 });
        scienceTeacher.setPos({ left: '42%', bottom: '12.5%', zIndex: 10 });
        peTeacher.setPos({ left: '50%', bottom: '13%', zIndex: 11 });
        streetTeam.forEach(m => m.setVisible(true));

        crateEl.style.left = '27%';
        crateEl.style.bottom = '22%';
        crateEl.style.zIndex = '12';
        crateEl.style.display = 'block';

        await ctx.wait(700);
        principal.setMood(
          'troll',
          L(
            'Các thầy cô khiêng đồ tập huấn vất vả quá! Mời đi thẳng vô phòng Hội đồng luôn ạ — à có thấy thằng Tèo đâu không?! 😊',
            'Thank you all for carrying the workshop gear! Head straight to the Faculty Room—oh, have any of you seen Tèo?! 😊'
          )
        );
        scienceTeacher.say(
          L(
            'Dạ không thấy đâu ạ... chỉ thấy thùng tài liệu hôm nay nặng đúng 45kg thôi thầy! 🤓',
            'Not a sign of him... though these workshop materials weigh strangely close to 45kg today! 🤓'
          )
        );
        await ctx.wait(1200);

        // Cả đoàn + cái thùng cùng tiến vào cổng trường
        crateEl.style.transition = 'left 1350ms ease-in-out, opacity 450ms ease';
        void crateEl.offsetWidth;
        crateEl.style.left = '75%';
        await Promise.all([
          canteenAunt.moveTo({ left: '62%', duration: 1350 }),
          historyGeo.moveTo({ left: '66%', duration: 1350 }),
          civicTeacher.moveTo({ left: '70%', duration: 1350 }),
          mrJohn.moveTo({ left: '74%', duration: 1350 }),
          scienceTeacher.moveTo({ left: '78%', duration: 1350 }),
          peTeacher.moveTo({ left: '82%', duration: 1350 })
        ]);
        crateEl.style.opacity = '0';
        await Promise.all(streetTeam.map(m => m.fadeOut(400)));
        ctx.win(
          L('📦 NGỰA THÀNH TROY HỌC ĐƯỜNG!', '📦 CAMPUS TROJAN HORSE!'),
          L(
            'Đỉnh cao mưu hèn kế bẩn! Tèo chui gọn vô Thùng Tài Liệu Tập Huấn dán kín băng keo — được nguyên dàn 6 thầy cô khiêng thẳng qua mặt Thầy Hiệu Trưởng luôn 🤡📦',
            'Masterclass in sneaky tactics! Tèo curled inside the sealed Workshop Crate and got carried right past the Principal by 6 teachers 🤡📦'
          )
        );
      });
    };

    // Thoại & click của 6 thầy cô trên Phố
    const setupTeamHandlers = () => {
      mrJohn.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        if (teoInside === 'crate' && taped) startCarryCutscene();
        else mrJohn.say('So many boxes for next week’s workshop! Once everything is sealed, we carry them in! 📦🇬🇧');
      });
      const caughtByHomeroom = () => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        historyGeo.setMood(
          'troll',
          L(
            'TÈO!! CÔ LÀ CHỦ NHIỆM LỚP EM MÀ GIỜ RA CHƠI VẪN THẤY LẢNG VẢNG NGOÀI PHỐ LÀ SAO?! GỌI PHỤ HUYNH NGAY!! 👩‍🏫📏',
            'TÈO!! I AM YOUR HOMEROOM TEACHER—WHY ARE YOU LOITERING ON THE STREET AFTER RECESS?! CALLING YOUR PARENTS!! 👩‍🏫📏'
          )
        );
        if (!teoInside) {
          teo.setMood(
            'cry',
            L('Á quên mất cô Sử - Địa là giáo viên chủ nhiệm lớp mình!! 😭', 'Ack, I forgot Ms. History-Geo is my homeroom teacher!! 😭')
          );
        }
        ctx.run(async () => {
          await ctx.wait(1050);
          ctx.lose(
            L('👩‍🏫 ĐỤNG TRÚNG CÔ CHỦ NHIỆM!', '👩‍🏫 BUMPED INTO HOMEROOM TEACHER!'),
            L(
              'Cô Sử - Địa là giáo viên chủ nhiệm của Tèo! Đụng mặt cô lúc chưa trốn kỹ trong thùng là bị cô mắng thẳng tay gọi phụ huynh luôn 🤡',
              "Ms. History-Geo is Tèo's homeroom teacher! Running into her before hiding inside the crate is an instant parent call 🤡"
            )
          );
        });
      };

      historyGeo.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        if (teoInside === 'crate' && taped) startCarryCutscene();
        else caughtByHomeroom();
      });
      historyGeo.onWrongItem(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        if (teoInside === 'crate' && taped) startCarryCutscene();
        else caughtByHomeroom();
      });
      civicTeacher.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        if (teoInside === 'crate' && taped) startCarryCutscene();
        else
          civicTeacher.say(
            L(
              'Buổi tập huấn tuần sau cần chuẩn bị nhiều tài liệu lắm, nhớ dán băng keo kỹ kẻo rơi vãi dọc đường!',
              "Next week's workshop needs tons of materials—make sure to tape the boxes tight so nothing spills!"
            )
          );
      });
      canteenAunt.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        if (teoInside === 'crate' && taped) startCarryCutscene();
        else
          canteenAunt.say(
            L(
              'Nước suối với bánh mì cô xếp xong rồi, còn cái thùng carton to đùng kia chưa thấy ai dán nắp!',
              'Water bottles and sandwiches are packed, just nobody has taped that giant cardboard crate shut yet!'
            )
          );
      });
      scienceTeacher.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        if (teoInside === 'crate' && taped) startCarryCutscene();
        else
          scienceTeacher.say(
            L(
              'Tủ kính thí nghiệm này mong manh dễ vỡ lắm, phải để nguyên không được bỏ đồ nặng vô đâu nhé! 🔬',
              "This lab glass case is super fragile—leave it empty and don't cram anything heavy inside! 🔬"
            )
          );
      });
      peTeacher.onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        startCarryCutscene();
      });
    };
    setupTeamHandlers();

    // Bác Bảo Vệ & Thầy Hiệu Trưởng ở Cổng Trường
    const guardLines = [
      L(
        'Ngoài Phố có 6 thầy cô đang gom đồ tập huấn chuẩn bị khiêng vô trường á 🗿',
        'There are 6 teachers on the street gathering workshop boxes to carry inside 🗿'
      ),
      L(
        'Thầy Hiệu Trưởng chỉ cấm học sinh đi trễ thôi, chứ thấy thầy cô khiêng đồ tập huấn là thầy mời thẳng vô cổng luôn!',
        'The Principal only blocks late students—anyone with teachers hauling workshop gear gets waved straight in!'
      ),
      L(
        'Tui chỉ ngồi chốt vô tri thôi, đừng hỏi tui mấy chuyện trốn học nha cháu...',
        "I'm just sitting here cluelessly, don't ask me for sneaking-in tips kiddo..."
      )
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    const caughtAtFront = () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.zap();
      teo.setMood('cry', L('Thầy ơi em đi ké đoàn tập huấn xíu thôi mà 😭', 'Sir, I was just tagging along with the workshop crew 😭'));
      principal.setMood('rage', L('Ké cái đầu em!! Em không phải đồ tập huấn — ĐỨNG NGOÀI!! 📏', 'Tagging along my foot!! You are NOT workshop supplies — STAY OUT!! 📏'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('📏 BỊ THẦY BẮT TẠI CỔNG!', '📏 BUSTED AT THE GATE!'),
          L(
            'Đi bộ tay không qua cổng là bị Thầy tóm ngay — phải trốn vào thùng đồ để các thầy cô khiêng vào hộ chứ 🤡',
            'Walking in casually gets you caught immediately—hide inside the supply crate so the teachers carry you in 🤡'
          )
        );
      });
    };

    principal.onClick(caughtAtFront);

    function wireFrontScene() {
      streetTeam.forEach(m => m.setVisible(false));
      glassBoxEl.style.display = 'none';
      crateEl.style.display = 'none';
      guard.setVisible(true);
      principal.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', true);

      ctx.scene.hotspot('#gate-doors').onClick(caughtAtFront);
      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Nội quy: "Ưu tiên đoàn thầy cô khiêng đồ tập huấn đi thẳng qua cổng" 📜👀',
            'Rules: "Priority gate access for teachers carrying workshop supplies" 📜👀'
          )
        );
      });
      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Chui vô thùng rác bốc mùi lắm — ra Phố kiếm Thùng Tập Huấn sạch sẽ hơn nhiều!',
            'Hiding in the trash can stinks—a clean Workshop Crate out on the Street is way better!'
          )
        );
      });
      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(L('Thầy đứng ngay đây canh, leo tường là bị bắt liền!', "He's standing right here—climb the wall and you're busted!"));
      });
      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(L('Bụi cây không biết tự đi vô cổng đâu!', "Bushes can't walk through the gate by themselves!"));
      });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      streetTeam.forEach(m => m.setVisible(true));
      teo.setVisible(!teoInside);
      teo.setPos({ left: '88%', bottom: '13%', zIndex: 10 });

      glassBoxEl.style.left = '55%';
      glassBoxEl.style.bottom = '13%';
      glassBoxEl.style.display = 'block';

      crateEl.style.left = '78%';
      crateEl.style.bottom = '13%';
      crateEl.style.display = 'block';
      syncCrateVisual();

      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || busy) return;
          if (tookTape) {
            teo.say(L('Lấy Cuộn Băng Keo rồi đó!', 'Already grabbed the Packing Tape Roll!'));
            return;
          }
          tookTape = true;
          inventory.add({
            id: 'bang_keo',
            name: L('Cuộn Băng Keo', 'Packing Tape Roll'),
            icon: '🩹',
            desc: L(
              'Băng keo bản to — dán kín nắp Thùng Tập Huấn sau khi Tèo chui vào!',
              'Wide packing tape — seal the Workshop Crate lid shut once Tèo hops inside!'
            )
          });
          teo.say(
            L(
              'Lấy được Cuộn Băng Keo rồi! Chui vô Thùng Tập Huấn rồi dán kín nắp lại thôi 📦🩹',
              'Got the Packing Tape! Hop into the Workshop Crate and tape the lid shut 📦🩹'
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Cô Căn Tin chuẩn bị nước cho buổi tập huấn hết rồi, không cần Trà Tắc nữa!',
            'The Canteen Auntie already packed drinks for the workshop—no need for Kumquat Tea!'
          )
        );
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Giờ ra chơi xe xiên vắng khách quá, tập trung trốn vô thùng đồ kia kìa!',
            'Quiet at the skewer cart—focus on hiding inside that crate!'
          )
        );
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setVisible(true);
        teo.setMood('troll', L('Thôi vô Quán Net ngồi luôn khỏi tập huấn... 🤡🎮', 'Forget school, straight into the Cyber Cafe... 🤡🎮'));
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 900 });
          await teo.fadeOut(350);
          ctx.lose(
            L('🎮 CÚP HỌC NGỒI NET!', '🎮 DITCHED FOR THE CYBER CAFE!'),
            L(
              'Mới giờ ra chơi đã trốn vô Quán Net — bị Cô GDCD quay lại bắt tại trận luôn 🤡',
              'Snuck into the Cyber Cafe right after recess—Ms. Civics turned around and busted you on the spot 🤡'
            )
          );
        });
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished() || busy) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        switchBtn.className = 'is-right is-street-return';
        switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to Gate');
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = 'is-left';
        switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        wireFrontScene();
      }
    });

    hud.setBadge(L('⏰ 09:05 (TRỄ!)', '⏰ 09:05 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 27/03/20XX', 'Fri, 27/03/20XX')
    });
    wireFrontScene();
  }
};
