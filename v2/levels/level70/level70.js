import { observeStageLayout, worldToStage } from '../../shared/layout.js';

const PRINCIPAL_SPOTS = [
  // To nhỏ, cao thấp rải rác khắp sân trường, tường, mái nhà & bầu trời
  {
    left: '20%',
    bottom: '20%',
    width: 'clamp(56px, 5.8vw, 82px)',
    height: 'clamp(78px, 8.1vw, 114px)',
    zIndex: 11
  },
  {
    left: '33%',
    bottom: '36%',
    width: 'clamp(155px, 16vw, 225px)',
    height: 'clamp(215px, 22.2vw, 312px)',
    zIndex: 9
  },
  {
    left: '24%',
    bottom: '60%',
    width: 'clamp(88px, 9.2vw, 128px)',
    height: 'clamp(122px, 12.8vw, 178px)',
    zIndex: 8
  },
  {
    left: '47%',
    bottom: '9%',
    width: 'clamp(58px, 6vw, 84px)',
    height: 'clamp(80px, 8.4vw, 116px)',
    zIndex: 13
  },
  {
    left: '63%',
    bottom: '11%',
    width: 'clamp(135px, 14vw, 195px)',
    height: 'clamp(188px, 19.5vw, 270px)',
    zIndex: 12
  },
  {
    left: '74%',
    bottom: '24%',
    width: 'clamp(64px, 6.8vw, 94px)',
    height: 'clamp(89px, 9.4vw, 130px)',
    zIndex: 10
  },
  {
    left: '58%',
    bottom: '56%',
    width: 'clamp(115px, 12vw, 166px)',
    height: 'clamp(160px, 16.6vw, 230px)',
    zIndex: 8
  },
  {
    left: '84%',
    bottom: '49%',
    width: 'clamp(84px, 8.8vw, 124px)',
    height: 'clamp(116px, 12.2vw, 172px)',
    zIndex: 9
  }
];

export const level70 = {
  id: 'level_70',
  styles: [new URL('./level70.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 70: Đêm Kinh Hoàng... Nửa Mùa',
    en: 'Level 70: Five Nights at... School Gate'
  },
  hint: {
    vi: 'Cúp điện tối om rồi!! Đừng rọi đèn trúng mặt ai... tìm công tắc 💡 bật đèn lên coi!! 🔦😱',
    en: "Total blackout!! Don't shine your light in anyone's face... find a 💡 switch to turn on the lights!! 🔦😱"
  },
  // Trước khi bật đèn: bấm Hint sẽ bị chặn để bật đèn. Sau khi bật đèn: hóng hớt bấm Hint sẽ chỉ thẳng vào cổng!
  hints: [
    {
      text: {
        vi: 'Đèn bật sáng trưng, cả 8 Thầy Hiệu Trưởng đều lú hết rồi còn bấm Gợi ý hóng hớt gì nữa?! Bấm thẳng vào Cổng Trường đi vô lớp luôn đi bạn ơi!! 🤡🚪',
        en: 'The lights are blazing and all 8 Principals are completely dazed—why are you still clicking Hint?! Click straight on the School Gate and walk in!! 🤡🚪'
      },
      getTargets: ctx => [
        {
          el: '#m70-gate-hitbox',
          label: ctx.L('Cổng đây nè! Bấm vô đây đi học luôn 🤡', 'Gate right here! Click to win 🤡')
        }
      ]
    }
  ],
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: {
      mood: 'blank'
    },
    teo: {
      left: '7%',
      bottom: '13%',
      zIndex: 12,
      mood: 'panic',
      speech: {
        vi: 'Á á sao tự dưng cúp điện tối om thế này?! Có tiếng thước gỗ rợn người lắm... tìm công tắc 💡 bật đèn lẹ đi!! 😱🔦',
        en: 'Aaah why is there a sudden blackout?! I hear creepy wooden rulers everywhere... find the 💡 light switch fast!! 😱🔦'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    let lightsOn = false;
    let ended = false;
    let pointerMoved = false;
    let inGuardhouse = false;
    let lastGuardTalkAt = 0;

    scene.setState('nightMode', true);
    scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 00:00 (NỬA ĐÊM?)', '⏰ 00:00 (MIDNIGHT?)'), {
      variant: 'danger',
      date: L('Thứ 6, 13/06/20XX', 'Fri, 13/06/20XX')
    });

    // Rải đội quân 8 Thầy Hiệu Trưởng to nhỏ khác nhau khắp màn hình
    const principals = PRINCIPAL_SPOTS.map((spot, idx) => {
      const p = ctx.spawn('principal', {
        as: `principal_${idx + 1}`,
        left: spot.left,
        bottom: spot.bottom,
        width: spot.width,
        height: spot.height,
        zIndex: spot.zIndex,
        mood: 'strict',
        speech: ''
      });
      p.el.classList.add('m70-principal-unit');
      return p;
    });

    // Hitbox cổng trường (chỉ kích hoạt cho qua màn sau khi đã bật đèn)
    const gateHitbox = document.createElement('button');
    gateHitbox.id = 'm70-gate-hitbox';
    gateHitbox.type = 'button';
    gateHitbox.setAttribute('aria-label', L('Cổng trường đang mở', 'Open school gate'));
    ctx.overlay(gateHitbox);

    // Lớp bóng tối SVG cực tối với 2 lỗ sáng nhỏ: quanh Tèo + theo con chuột
    const darknessEl = document.createElement('div');
    darknessEl.id = 'm70-darkness';
    darknessEl.innerHTML = `
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="m70-teo-grad">
            <stop offset="0%" stop-color="black" stop-opacity="0.98" />
            <stop offset="50%" stop-color="black" stop-opacity="0.84" />
            <stop offset="100%" stop-color="black" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="m70-cursor-grad">
            <stop offset="0%" stop-color="black" stop-opacity="1" />
            <stop offset="50%" stop-color="black" stop-opacity="0.86" />
            <stop offset="100%" stop-color="black" stop-opacity="0" />
          </radialGradient>
          <mask id="m70-dark-mask">
            <rect width="100%" height="100%" fill="white" />
            <circle id="m70-teo-light" cx="12%" cy="68%" r="14%" fill="url(#m70-teo-grad)" />
            <circle id="m70-cursor-light" cx="12%" cy="68%" r="9.5%" fill="url(#m70-cursor-grad)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="#01030a" fill-opacity="0.995" mask="url(#m70-dark-mask)" />
      </svg>
    `;
    ctx.overlay(darknessEl);

    const flashEl = document.createElement('div');
    flashEl.id = 'm70-light-flash';
    ctx.overlay(flashEl);

    const cursorLightEl = darknessEl.querySelector('#m70-cursor-light');
    const teoLightEl = darknessEl.querySelector('#m70-teo-light');

    const syncLayout = () => {
      const stageRect = stageEl.getBoundingClientRect();
      const teoRect = teo.el.getBoundingClientRect();
      if (stageRect.width && teoRect.width && teoLightEl) {
        const cx = ((teoRect.left + teoRect.width * 0.5 - stageRect.left) / stageRect.width) * 100;
        const cy = ((teoRect.top + teoRect.height * 0.42 - stageRect.top) / stageRect.height) * 100;
        teoLightEl.setAttribute('cx', `${cx.toFixed(2)}%`);
        teoLightEl.setAttribute('cy', `${cy.toFixed(2)}%`);
      }

      const tl = worldToStage(stageEl, 836, 326);
      const br = worldToStage(stageEl, 1088, 542);
      gateHitbox.style.left = `${Math.round(tl.x)}px`;
      gateHitbox.style.top = `${Math.round(tl.y)}px`;
      gateHitbox.style.width = `${Math.max(24, Math.round(br.x - tl.x))}px`;
      gateHitbox.style.height = `${Math.max(24, Math.round(br.y - tl.y))}px`;
    };
    syncLayout();
    observeStageLayout(ctx, syncLayout);

    // ---------------------------------------------------------------------
    // PHÁT HIỆN CON TRỎ RỌI TRÚNG MẶT 8 THẦY HOẶC BỐT BẢO VỆ VÔ TRI
    // ---------------------------------------------------------------------
    const guardLines = [
      L('... (Vô tri) Chiếu đèn vô bốt tui cũng vậy à, cúp điện rồi 🗿', '... (Blank) Shining a light in my booth does nothing, power is out 🗿'),
      L('... (Vô tri) Chói quá cháu ơi... mà thôi tui lười chớp mắt 🗿', '... (Blank) Too bright kid... whatever, too lazy to blink 🗿'),
      L('... (Vô tri) Ngoài kia có tới 8 ông thầy to nhỏ đứng lấp ló lận đó, đừng rọi nhầm 🗿', '... (Blank) There are 8 big and tiny principals lurking out there, watch your aim 🗿')
    ];
    let guardIdx = 0;

    const triggerPrincipalScold = p => {
      if (ended || lightsOn || ctx.isFinished()) return;
      ended = true;
      ctx.finish();
      sfx.zap();

      p.el.classList.add('is-caught');
      teo.el.classList.add('is-caught-panic');

      const stageRect = stageEl.getBoundingClientRect();
      const headEl = p.query('#boss-head') || p.el;
      const hr = headEl.getBoundingClientRect();
      if (stageRect.width && hr.width && cursorLightEl) {
        const hx = ((hr.left + hr.width / 2 - stageRect.left) / stageRect.width) * 100;
        const hy = ((hr.top + hr.height / 2 - stageRect.top) / stageRect.height) * 100;
        cursorLightEl.setAttribute('cx', `${hx.toFixed(2)}%`);
        cursorLightEl.setAttribute('cy', `${hy.toFixed(2)}%`);
        cursorLightEl.setAttribute('r', '13%');
      }

      p.setMood(
        'rage',
        L(
          'Á À DÁM RỌI ĐÈN PIN THẲNG VÀO MẶT THẦY LÚC NỬA ĐÊM HẢ?! VÀO PHÒNG HỘI ĐỒNG NGAY!! 🔦😡',
          'HOW DARE YOU SHINE A FLASHLIGHT RIGHT IN MY FACE AT MIDNIGHT?! DETENTION NOW!! 🔦😡'
        )
      );
      teo.setMood(
        'panic',
        L('ỐI GIỜI ƠI LỠ RỌI TRÚNG MẶT THẦY RỒI!! 😱🔦', 'OH NO I ACCIDENTALLY LIT UP HIS FACE!! 😱🔦')
      );

      ctx.run(async () => {
        await ctx.shakeStage(380);
        await ctx.wait(900);
        ctx.lose(
          L('🔦 BỊ THẦY MẮNG RỒI!', '🔦 SCOLDED IN THE DARK!'),
          L(
            'Kinh dị nửa mùa mà bạn dám chiếu thẳng đèn pin vào mặt Thầy Hiệu Trưởng — ăn mắng kèm combo phòng hội đồng ngay giữa đêm 🤡🔦',
            'Even in budget horror mode, shining your flashlight straight into a Principal’s face earns an instant midnight scolding 🤡🔦'
          )
        );
      });
    };

    const handleLightAtPoint = (clientX, clientY, checkTraps) => {
      if (ended || lightsOn || ctx.isFinished()) return;
      const stageRect = stageEl.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height) return;

      if (cursorLightEl) {
        const px = Math.max(0, Math.min(100, ((clientX - stageRect.left) / stageRect.width) * 100));
        const py = Math.max(0, Math.min(100, ((clientY - stageRect.top) / stageRect.height) * 100));
        cursorLightEl.setAttribute('cx', `${px.toFixed(2)}%`);
        cursorLightEl.setAttribute('cy', `${py.toFixed(2)}%`);
      }

      if (!checkTraps) return;

      for (const p of principals) {
        const headEl = p.query('#boss-head');
        if (!headEl) continue;
        const r = headEl.getBoundingClientRect();
        const pad = 5;
        if (
          clientX >= r.left - pad &&
          clientX <= r.right + pad &&
          clientY >= r.top - pad &&
          clientY <= r.bottom + pad
        ) {
          triggerPrincipalScold(p);
          return;
        }
      }

      const boothEl = scene.hotspot('#guardhouse')?.el;
      if (boothEl) {
        const br = boothEl.getBoundingClientRect();
        const hitBooth =
          clientX >= br.left &&
          clientX <= br.right &&
          clientY >= br.top &&
          clientY <= br.bottom;
        if (hitBooth) {
          const now = Date.now();
          if (!inGuardhouse || now - lastGuardTalkAt > 3600) {
            inGuardhouse = true;
            lastGuardTalkAt = now;
            guard.setMood('blank', guardLines[guardIdx]);
            guardIdx = (guardIdx + 1) % guardLines.length;
          }
        } else {
          inGuardhouse = false;
        }
      }
    };

    ctx.on(stageEl, 'pointermove', e => {
      if (ended || lightsOn || ctx.isFinished()) return;
      pointerMoved = true;
      handleLightAtPoint(e.clientX, e.clientY, true);
    });

    ctx.on(stageEl, 'pointerdown', e => {
      if (ended || lightsOn || ctx.isFinished()) return;
      if (e.target.closest('.tk-hint-btn')) return;
      pointerMoved = true;
      handleLightAtPoint(e.clientX, e.clientY, true);
    });

    // ---------------------------------------------------------------------
    // BƯỚC 1: BẤM NÚT HINT (KHÔNG GỢI Ý) -> BẬT ĐÈN & 8 THẦY HOANG MANG
    // ---------------------------------------------------------------------
    const confusedLines = [
      L('Ủa... sáng rồi hả?! 😵‍💫', 'Wait... the lights are on?! 😵‍💫'),
      L('Khoan... sao tụi mình đứng 8 ông to nhỏ ở đây vậy?! 😵‍💫', 'Hold on... why are 8 of us in random sizes standing here?! 😵‍💫'),
      L('Ai bật đèn thế?! Chói quá!! 😵‍💫', 'Who turned the lights on?! My eyes!! 😵‍💫'),
      L('Ủa... tui trèo lên đây hồi nào vậy trời?! 😵‍💫', 'Wait... how did I even climb up here?! 😵‍💫')
    ];

    const turnOnLights = () => {
      if (ended || lightsOn || ctx.isFinished()) return;
      lightsOn = true;

      sfx.combine();
      flashEl.classList.add('active');
      scene.setState('nightMode', false);
      gateHitbox.classList.add('is-ready');

      ctx.run(async () => {
        await ctx.wait(120);
        darknessEl.classList.add('lights-on');
        flashEl.classList.remove('active');

        principals.forEach((p, idx) => {
          p.el.classList.add('is-lights-on');
          const line = idx < confusedLines.length ? confusedLines[idx] : '';
          p.setMood('dizzy', line);
        });

        guard.setMood('blank', L('... (Vô tri) À, có điện rồi.', '... (Blank) Oh, power is back.'));
        teo.setMood(
          'troll',
          L(
            'Bật đèn lên rồi!! Cả đội quân 8 thầy lú hết trơn luôn kìa — giờ bấm vô cổng trường đi vào lớp thôi (hoặc bấm Gợi ý hóng hớt thử coi) 🤡💡',
            'Lights are on!! All 8 Principals short-circuited — now click the school gate to walk in (or click Hint if you are still curious) 🤡💡'
          )
        );
      });
    };

    const hintRootEl = stageEl.querySelector('.tk-hint-root');
    if (hintRootEl) {
      ctx.on(
        hintRootEl,
        'click',
        e => {
          if (!e.target.closest('.tk-hint-btn')) return;
          if (!e.isTrusted) return;
          // Lần đầu (khi đang tối): chặn Hint, chỉ bật đèn!
          // Sau khi đã bật đèn: cho phép Engine mở Gợi ý chỉ thẳng vào cổng!
          if (!lightsOn) {
            e.stopPropagation();
            e.stopImmediatePropagation();
            e.preventDefault();
            turnOnLights();
          }
        },
        { capture: true }
      );
    }

    // ---------------------------------------------------------------------
    // BƯỚC 2: BẤM VÀO CỔNG TRƯỜNG SAU KHI BẬT ĐÈN -> QUA MÀN!
    // ---------------------------------------------------------------------
    const enterGateWin = () => {
      if (ended || ctx.isFinished()) return;
      if (!lightsOn) {
        teo.setMood(
          'panic',
          L(
            'Tối om thấy đường đâu mà vô, lỡ đụng trúng 8 ông thầy thì sao?! Tìm công tắc 💡 bật đèn lên trước đã!! 😱',
            'It is pitch black, what if we bump into those 8 Principals?! Find the 💡 lightbulb switch first!! 😱'
          )
        );
        return;
      }

      ended = true;
      gateHitbox.classList.remove('is-ready');
      ctx.finish();
      sfx.combine();

      teo.setMood(
        'troll',
        L(
          '8 Thầy vẫn đang đứng hình vì hoang mang... em xin phép đi thẳng vào lớp luôn nha!! 🤡💨',
          'All 8 Principals are still buffering... don’t mind if I just stroll straight into class!! 🤡💨'
        )
      );

      ctx.run(async () => {
        await ctx.wait(700);
        await teo.moveTo({ left: '72%', duration: 1150 });
        await teo.fadeOut(450);

        ctx.win(
          L('🎉 QUA MÀN 70!', '🎉 LEVEL 70 CLEARED!'),
          L(
            'Nút Hint hóa công tắc bật đèn — làm cả dàn 8 Hiệu Trưởng đứng hình cho Tèo ung dung vào lớp! 🤡💡',
            'The Hint button turned the lights on—freezing all 8 Principals in shock while Tèo strolled into class! 🤡💡'
          )
        );
      });
    };

    ctx.on(gateHitbox, 'click', e => {
      e.stopPropagation();
      enterGateWin();
    });
    scene.hotspot('#gate-doors').onClick(enterGateWin);

    // Tương tác với Tèo, Bảo vệ & 8 Thầy
    teo.onClick(() => {
      if (ended || ctx.isFinished()) return;
      if (!lightsOn) {
        teo.setMood(
          'panic',
          L(
            'Đừng bấm tui, tìm cái công tắc 💡 hình bóng đèn để bật điện lên lẹ đi!! 😱💡',
            'Stop poking me, find the 💡 lightbulb switch and turn the lights on!! 😱💡'
          )
        );
      } else {
        teo.setMood(
          'troll',
          L(
            'Cả 8 thầy đang lú rồi kìa, bấm vô cổng trường đi vào lớp luôn đi!! 🤡🚪',
            'All 8 Principals are dazed now—click the school gate and walk right in!! 🤡🚪'
          )
        );
      }
    });

    guard.onClick(() => {
      if (ended || ctx.isFinished()) return;
      if (!lightsOn) {
        guard.setMood('blank', guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      } else {
        guard.setMood(
          'blank',
          L(
            '... (Vô tri) Sáng rồi đó, cổng mở sẵn kìa, vô đi cháu 🗿',
            '... (Blank) Lights are on, gate is open, head on in kiddo 🗿'
          )
        );
      }
    });

    principals.forEach(p => {
      p.onClick(() => {
        if (ended || ctx.isFinished()) return;
        if (!lightsOn) {
          if (pointerMoved) triggerPrincipalScold(p);
          return;
        }
        p.setMood(
          'dizzy',
          L(
            'Ủa... tui là bản chính hay bản clone vậy trời?! 😵‍💫',
            'Wait... am I the original or a clone?! 😵‍💫'
          )
        );
      });
    });

    hud.onBadgeClick(() => {
      if (ended || ctx.isFinished()) return;
      sfx.clock();
      teo.say(
        lightsOn
          ? L('Đèn sáng rồi khỏi tua giờ nữa, bấm vô cổng trường kìa!! 🤡', 'Lights are on, stop messing with the clock and click the gate!! 🤡')
          : L('Tua giờ cũng không có điện lại đâu! Tìm bóng đèn 💡 mà bật lên kìa!! 😱', 'Rewinding the clock won’t bring the power back! Find the 💡 lightbulb switch!! 😱')
      );
    });
  }
};
