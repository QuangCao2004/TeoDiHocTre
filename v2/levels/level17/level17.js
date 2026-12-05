export const level17 = {
  id: 'level_17',
  styles: [new URL('./level17.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 17: Cổng Quét FaceID',
    en: 'Level 17: The FaceID Gate'
  },
  hint: {
    vi: 'Cổng mở sẵn nhưng có máy FaceID! Quét mặt Tèo là cổng đóng sầm lại ngay...',
    en: 'The gate is wide open, but there\'s a FaceID scanner! Scanning Tèo\'s face slams it shut immediately...'
  },
  hints: [
    {
      vi: 'Khẩu trang bị từ chối, còn ảnh thẻ 2D của Thầy cũng bị cảm biến 3D phát hiện giả mạo! Bạn cần một khuôn mặt 3D thật sự được hệ thống tin tưởng.',
      en: 'A face mask gets rejected, and The Principal\'s 2D ID photo triggers the 3D spoof detector! You need a real 3D face that the system trusts.'
    },
    {
      vi: 'Bác Bảo Vệ gợi ý: "Mặt tui vô tri nên máy FaceID thích lắm"... Thử bấm trực tiếp vào Bác Bảo Vệ để mượn khuôn mặt của bác xem!',
      en: 'The Security Guard hints: "My face is so deadpan that FaceID loves it"... Try clicking directly on the Security Guard to borrow his face!'
    },
    {
      text: {
        vi: '1) Bấm vào Bác Bảo Vệ để lấy "Mặt Vô Tri 😐".\n2) Chọn Mặt Vô Tri trong túi rồi đeo lên mặt Tèo.\n3) Bấm vào máy FaceID hoặc cổng để vào lớp!',
        en: '1) Click the Security Guard to take the "Deadpan Face 😐".\n2) Select Deadpan Face in your bag and put it on Tèo.\n3) Click the FaceID scanner or gate to enter class!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.tookGuardFace) {
          return [{ el: ctx.actor('guard')?.el, label: ctx.L('1️⃣ Bấm Bác Bảo Vệ lấy mặt!', '1️⃣ Click Guard to take face!') }];
        }
        if (s.disguise !== 'mat_vo_tri') {
          if (ctx.inventory.getSelected()?.id === 'mat_vo_tri') {
            return [{ el: ctx.actor('teo')?.el, label: ctx.L('2️⃣ Đeo lên mặt Tèo!', '2️⃣ Put it on Tèo!') }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="mat_vo_tri"]', label: ctx.L('2️⃣ Chọn Mặt Vô Tri', '2️⃣ Select Deadpan Face') }];
        }
        return [{ el: '#faceid-scanner', label: ctx.L('3️⃣ Quét FaceID qua cổng!', '3️⃣ Scan FaceID to pass!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Mặt tui vô tri nên máy FaceID thích lắm)',
        en: '... (My face is so deadpan that FaceID loves it)'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ủa không có Thầy mà cổng gắn máy FaceID! Đi vô thử coi? 🤖',
        en: 'Whoa, no Principal today, just a FaceID scanner on the gate! Let\'s try walking in? 🤖'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    let disguise = null; // null | 'khau_trang' | 'anh_thay' | 'mat_vo_tri'
    let foundMask = false;
    let foundPhoto = false;
    let tookGuardFace = false;
    ctx.state.getHintState = () => ({ tookGuardFace, disguise });

    // Cổng MỞ SẴN nhưng gắn Máy quét FaceID
    scene.setState('gateOpen', true);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);

    hud.setBadge(L('⏰ 08:10 (TRỄ!)', '⏰ 08:10 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 5, 19/10/20XX', 'Thu, 19/10/20XX')
    });

    // Tạo Máy quét FaceID gắn ngay trụ cổng
    const scannerEl = document.createElement('div');
    scannerEl.id = 'faceid-scanner';
    scannerEl.title = L('Máy quét FaceID tự động', 'Automatic FaceID Scanner');
    scannerEl.style.cursor = 'pointer';
    scannerEl.innerHTML = `
      <div id="faceid-screen">🤖</div>
      <div id="faceid-label">FACE ID</div>
    `;
    ctx.overlay(scannerEl);

    const screenEl = scannerEl.querySelector('#faceid-screen');
    const labelEl = scannerEl.querySelector('#faceid-label');

    // Gắn máy quét FaceID đúng lên thân trụ cổng vàng (ngang tầm mặt)
    const leftPillarEl = ctx.backdropEl.querySelector('rect[x="806"][y="290"]');
    const syncScannerPos = () => {
      if (!leftPillarEl || !scannerEl.isConnected) return;
      const stageRect = ctx.stageEl.getBoundingClientRect();
      const pRect = leftPillarEl.getBoundingClientRect();
      scannerEl.style.bottom = 'auto';
      scannerEl.style.left = `${pRect.left - stageRect.left + (pRect.width - scannerEl.offsetWidth) / 2}px`;
      scannerEl.style.top = `${pRect.top - stageRect.top + pRect.height * 0.36}px`;
    };
    requestAnimationFrame(syncScannerPos);
    ctx.on(window, 'resize', syncScannerPos);

    // Overlay hóa trang gắn lên mặt Tèo
    const disguiseEl = document.createElement('div');
    disguiseEl.id = 'teo-disguise';
    teo.el.appendChild(disguiseEl);
    ctx.onCleanup(() => disguiseEl.remove());

    const DISGUISE_ITEMS = {
      khau_trang: {
        id: 'khau_trang',
        name: L('Khẩu Trang', 'Face Mask'),
        icon: '😷',
        desc: L('Đeo vô che mặt khỏi máy quét FaceID?', 'Wear this to hide your face from FaceID?')
      },
      anh_thay: {
        id: 'anh_thay',
        name: L('Ảnh Hiệu Trưởng', 'Principal Photo'),
        icon: '🖼️',
        desc: L(
          'Ảnh thẻ 2D của Thầy Hiệu Trưởng rơi trong bụi cây',
          'A 2D ID photo of The Principal dropped in the bushes'
        )
      },
      mat_vo_tri: {
        id: 'mat_vo_tri',
        name: L('Mặt Vô Tri', 'Deadpan Face'),
        icon: '😐',
        desc: L(
          'Khuôn mặt 3D chính chủ của Bác Bảo Vệ vô tri',
          'The authentic 3D face of the clueless Security Guard'
        )
      }
    };

    const swapDisguise = nextKey => {
      if (disguise && DISGUISE_ITEMS[disguise]) {
        inventory.add(DISGUISE_ITEMS[disguise]);
      }
      disguise = nextKey;
    };

    // 1. Lục Thùng rác -> Nhặt Khẩu Trang (bẫy 1)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (foundMask) return;
        foundMask = true;
        inventory.add(DISGUISE_ITEMS.khau_trang);
        teo.say(
          L('Nhặt được cái Khẩu Trang trong thùng rác nè 😷', 'Found a Face Mask in the trash can 😷')
        );
      },
      { allowWithItem: true }
    );

    // 2. Lục Bụi cây -> Nhặt Ảnh Thầy Hiệu Trưởng (bẫy 2)
    const bushesHotspot = scene.hotspot('#foreground-bushes');
    bushesHotspot.onClick(
      () => {
        if (foundPhoto) return;
        foundPhoto = true;
        bushesHotspot.el?.classList.add('bush-rustle');
        ctx.run(async () => {
          await ctx.wait(420);
          bushesHotspot.el?.classList.remove('bush-rustle');
          inventory.add(DISGUISE_ITEMS.anh_thay);
          teo.say(
            L(
              'Ối! Ảnh thẻ Thầy Hiệu Trưởng rơi trong bụi cây nè 🖼️',
              'Ooh! The Principal\'s ID photo fell into the bushes 🖼️'
            )
          );
        });
      },
      { allowWithItem: true }
    );

    // 3. Bấm vào Bác Bảo Vệ -> Bóc luôn Mặt Vô Tri 3D của Bác!
    guard.onClick(
      () => {
        if (tookGuardFace) return;
        tookGuardFace = true;
        guard.setState('faceVisible', false);
        guard.say(
          L(
            'Ủa mất mặt rồi... mà thôi kệ, vẫn vô tri.',
            'Huh, lost my face... whatever, still deadpan.'
          )
        );
        inventory.add(DISGUISE_ITEMS.mat_vo_tri);
        teo.say(
          L(
            'Mượn tạm khuôn mặt vô tri của Bác Bảo Vệ nè 😐🤡',
            'Just borrowing the Security Guard\'s deadpan face for a bit 😐🤡'
          )
        );
      },
      { allowWithItem: true }
    );

    // Bẫy Troll: Trả lại Mặt Vô Tri cho Bác Bảo Vệ -> Mất đồ qua FaceID, thua!
    guard.onUse('mat_vo_tri', () => {
      ctx.finish();
      guard.setState('faceVisible', true);
      guard.say(
        L(
          'Cảm ơn... có lại mặt rồi. Mà tui giữ luôn nha. (Vô tri)',
          'Thanks... got my face back. Keeping it now. (Clueless)'
        )
      );
      teo.setMood(
        'cry',
        L(
          'Ơ người tốt việc tốt trả mặt xong hết mặt qua FaceID luôn rồi!! 😭',
          'Hey, I did a good deed returning his face and now I have no face for FaceID!! 😭'
        )
      );
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('😐 NGƯỜI TỐT VIỆC TỐT!', '😐 TOO WHOLESOME TO WIN!'),
          L(
            'Trả lại Mặt Vô Tri cho Bác Bảo Vệ xong Tèo hết mặt để qua máy quét FaceID luôn 🤡',
            'You returned the Deadpan Face to the Security Guard and left Tèo with no way past FaceID 🤡'
          )
        );
      });
    });

    // 4. Đeo các món lên mặt Tèo (nếu đang đeo món khác thì cất món cũ lại vào túi!)
    teo.onUse('khau_trang', () => {
      swapDisguise('khau_trang');
      disguiseEl.innerHTML = `
        <svg viewBox="0 0 100 60" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="24" width="60" height="30" rx="8" fill="#bae6fd" stroke="#0f172a" stroke-width="3.5" />
          <line x1="20" y1="36" x2="80" y2="36" stroke="#38bdf8" stroke-width="2.5" />
        </svg>
      `;
      teo.setMood(
        'confused',
        L(
          'Đeo khẩu trang kín mít rồi! Giờ đi qua cổng thử xem 😷',
          'Mask is on tight! Let\'s try walking through the gate 😷'
        )
      );
    });

    teo.onUse('anh_thay', () => {
      swapDisguise('anh_thay');
      disguiseEl.innerHTML = `
        <svg viewBox="0 0 100 70" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="4" width="68" height="62" rx="6" fill="#fef3c7" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="50" cy="34" r="20" fill="#fed7aa" stroke="#0f172a" stroke-width="2.5" />
          <rect x="34" y="26" width="12" height="8" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
          <rect x="54" y="26" width="12" height="8" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" />
          <path d="M40 42 Q50 38 60 42" stroke="#334155" stroke-width="3" fill="none" />
        </svg>
      `;
      teo.setMood(
        'confused',
        L(
          'Che ảnh Thầy Hiệu Trưởng lên mặt rồi! Qua cổng thôi 🖼️',
          'Holding The Principal\'s photo over my face! Let\'s go 🖼️'
        )
      );
    });

    teo.onUse('mat_vo_tri', () => {
      swapDisguise('mat_vo_tri');
      disguiseEl.innerHTML = `
        <svg viewBox="0 0 100 70" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="35" r="30" fill="#fed7aa" stroke="#0f172a" stroke-width="3.5" />
          <circle cx="38" cy="32" r="3.5" fill="#0f172a" />
          <circle cx="62" cy="32" r="3.5" fill="#0f172a" />
          <line x1="38" y1="48" x2="62" y2="48" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round" />
        </svg>
      `;
      teo.setMood(
        'troll',
        L('... (Tui là Bác Bảo Vệ vô tri) 😐', '... (I am the clueless Security Guard) 😐')
      );
    });

    // 5. Đi vào Cổng / Quét FaceID
    const scanAtGate = () => {
      if (ctx.isFinished()) return;
      ctx.finish();

      ctx.run(async () => {
        // Tèo tiến lại gần máy quét FaceID trước cổng
        await teo.moveTo({ left: '53%', duration: 1650 });

        if (disguise === 'mat_vo_tri') {
          // ĐÁP ÁN QUA MÀN: Quét trúng Mặt Vô Tri -> Cho qua!
          scannerEl.classList.add('granted');
          screenEl.textContent = '✅';
          labelEl.textContent = L('BẢO VỆ', 'GUARD');
          teo.say(
            L(
              'FaceID nhận nhầm làm Bác Bảo Vệ luôn rồi! Vô lớp thôi 🤡',
              'FaceID bought it and thinks I\'m the Security Guard! Off to class 🤡'
            )
          );

          await ctx.wait(800);
          await teo.moveTo({ left: '76%', duration: 1600 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(800);

          ctx.win(
            L('🎉 QUA MÀN 17!', '🎉 LEVEL 17 CLEARED!'),
            L(
              'Mượn luôn khuôn mặt vô tri 3D của Bác Bảo Vệ để lừa máy quét FaceID — quá mượt 🤡',
              'Borrowed the Security Guard\'s actual 3D deadpan face to fool FaceID — smooth criminal 🤡'
            )
          );
          return;
        }

        // Thất bại -> Cổng ĐÓNG SẦM lại ngay trước mặt Tèo!
        scene.setState('gateOpen', false);
        scannerEl.classList.add('denied');
        screenEl.textContent = '❌';
        labelEl.textContent = L('TỪ CHỐI', 'DENIED');

        if (disguise === 'khau_trang') {
          teo.setMood(
            'cry',
            L(
              'Ủa máy bắt tháo khẩu trang xong đóng sầm cổng luôn!! 😷😭',
              'Wait, it told me to remove my mask and slammed the gate shut!! 😷😭'
            )
          );
          await ctx.wait(950);
          ctx.lose(
            L('😷 VUI LÒNG THÁO KHẨU TRANG!', '😷 PLEASE REMOVE YOUR MASK!'),
            L(
              'Che mặt bằng khẩu trang là máy FaceID đóng sầm cổng ngay lập tức 🤡',
              'Covering your face with a mask makes FaceID slam the gate shut instantly 🤡'
            )
          );
        } else if (disguise === 'anh_thay') {
          teo.setMood(
            'cry',
            L(
              'Á máy báo giả mạo bằng ảnh 2D rồi đóng sầm cổng luôn!! 🖼️😭',
              'Aaaah it detected a 2D photo spoof and slammed the gate shut!! 🖼️😭'
            )
          );
          await ctx.wait(950);
          ctx.lose(
            L('🖼️ PHÁT HIỆN ẢNH 2D!', '🖼️ 2D PHOTO SPOOF DETECTED!'),
            L(
              'FaceID có cảm biến 3D đó em, lấy ảnh Thầy che mặt là bị khóa cổng liền 🤡',
              'FaceID has 3D depth sensors — holding up a flat photo of The Principal locks you right out 🤡'
            )
          );
        } else {
          teo.setMood(
            'cry',
            L(
              'Á quét trúng mặt em xong cổng tự động đóng sầm lại luôn!! 😭',
              'Aaaah it scanned my actual face and slammed the gate shut!! 😭'
            )
          );
          await ctx.wait(950);
          ctx.lose(
            L('🤖 PHÁT HIỆN TÈO ĐI TRỄ!', '🤖 TÈO DETECTED!'),
            L(
              'Cổng mở sẵn nhưng vừa quét trúng mặt Tèo là tự động đóng sầm lại ngay 🤡',
              'The gate was wide open, but the moment it scanned Tèo\'s face it slammed shut 🤡'
            )
          );
        }
      });
    };

    scene.hotspot('#gate-doors').onClick(scanAtGate, { allowWithItem: true });
    ctx.on(scannerEl, 'click', e => {
      e.stopPropagation();
      scanAtGate();
    });
  }
};
