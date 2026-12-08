import {
  drawTopDownExciter,
  drawTopDownNinjaLead,
  drawTopDownPolice,
  drawTopDownTeo,
  getBackdropMetrics
} from '../../assets/roadCrossingGame.js';
import { createPassingBusFg, createSceneSwitchBtn } from '../../shared/ui.js';

const SURVIVAL_SECONDS = 60;
const ARENA_MIN_X = 56;
const ARENA_MAX_X = 1224;
const ARENA_MIN_Y = 148;
const ARENA_MAX_Y = 572;
const LANE_CENTERS = [174, 248, 322, 396, 470, 544];

const NINJA_VARIANTS = {
  standard: {
    cloakColor: '#f9a8d4',
    helmetColor: '#ec4899',
    dotColor: '#ffffff',
    frontColor: '#9f1239'
  },
  swerve: {
    cloakColor: '#fde047',
    helmetColor: '#ea580c',
    dotColor: '#7c2d12',
    frontColor: '#c2410c'
  },
  diagonal: {
    cloakColor: '#c084fc',
    helmetColor: '#7e22ce',
    dotColor: '#fef9c3',
    frontColor: '#581c87'
  },
  convoy: {
    cloakColor: '#67e8f9',
    helmetColor: '#0284c7',
    dotColor: '#ffffff',
    frontColor: '#0369a1'
  }
};

export const level67 = {
  id: 'level_67',
  styles: [new URL('./level67.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 67: Đại Hội Ninja Lead 60 Giây',
    en: 'Level 67: 60s Ninja Lead Bullet Hell'
  },
  hint: {
    vi: 'Đang kẹt Bên Kia Đường, Chú Công An thì 60 giây nữa mới tới! Bước xuống đường coi chừng rớt thanh chắn chặn lối về và công trường chặn lối lên đó... 🛵🔥',
    en: 'Stuck across the street while the Police are 60 seconds out! Watch out—step onto the road and a fallen barrier traps you behind while roadwork blocks ahead... 🛵🔥'
  },
  hints: [
    {
      vi: 'Bấm "⬆️ Băng Qua Đường Về Trường" ở góc dưới phải! Khi Tèo vừa bước xuống đường, thanh chắn phía sau sẽ rớt xuống chặn đường lui còn phía trước đang sửa đồ — chỉ còn cách né đàn Ninja Lead đủ 60 giây đợi Chú Công An tới!',
      en: 'Click "⬆️ Cross Back to School" at the bottom-right! Once Tèo steps onto the road, a barrier drops behind you and roadwork blocks ahead—dodge the Ninja Lead swarm for 60 seconds until Police arrive!'
    },
    {
      vi: 'Dùng phím ⬆️⬇️⬅️➡️ hoặc WASD (giữ Shift để đi chậm né chính xác), hoặc giữ-kéo chuột/ngón tay trên mặt đường để né! Né sượt sát xe (⚡ SƯỢT!) sẽ cắt ngay 0.5s thời gian chờ! (Mẹo tà đạo nếu né gà quá: ép sát vào 1 trong 4 góc sát thanh chắn 🤡)',
      en: 'Use Arrow keys / WASD (hold Shift for precision slow-move), or drag anywhere on the road to dodge! Close grazes (⚡ GRAZE!) shave 0.5s off the timer! (Secret cheese if dodging is too hard: hug any of the 4 corners right against the barrier 🤡)'
    },
    {
      text: {
        vi: '1) Bấm "⬆️ Băng Qua Đường Về Trường" để vào đấu trường ngã tư.\n2) Di chuyển tự do 4 hướng (WASD / Phím mũi tên / Kéo chuột) né Ninja Lead suốt 60 giây.\n3) 🤡 LOOPHOLE CHO NGƯỜI NÉ GÀ: Ép sát hẳn Tèo vào 1 trong 4 GÓC sát thanh chắn (góc trên/dưới trái hoặc phải) rồi thả tay đứng chill hết 60 giây — xe Ninja Lead chỉ chạy trong làn nên KHÔNG BAO GIỜ đụng tới góc!!\n4) Hết 60s, Chú Công An tới dẹp đường và dắt Tèo vào trường!',
        en: '1) Click "⬆️ Cross Back to School" to enter the street arena.\n2) Move freely in 2D (WASD / Arrows / Drag) to dodge Ninja Leads for 60 seconds.\n3) 🤡 SKILL-ISSUE LOOPHOLE: Hug Tèo tight into any of the 4 CORNERS right against the barrier and AFK for 60 seconds—Ninja Leads stay inside the lanes and will NEVER reach the corners!!\n4) At 0.0s, Police arrive to clear the road and escort Tèo into class!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.inArena) {
          return [
            {
              el: '#m67-timer-bar',
              label: ctx.L(
                '⏱️ Né Ninja Lead tới khi hết 60s (WASD / Mũi tên / Kéo chuột)!',
                '⏱️ Survive Ninja Leads till 0.0s (WASD / Arrows / Drag)!'
              )
            }
          ];
        }
        return [
          {
            el: '#m41-cross-btn',
            label: ctx.L('⬆️ Băng qua đường vào Bullet Hell 60s!', '⬆️ Step out for 60s Bullet Hell!')
          }
        ];
      }
    }
  ],
  scene: 'opposite_street',
  showInventory: false,
  actors: {
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'panic',
      speech: {
        vi: '07:05 rồi!! Chú Công An báo kẹt xe 60 giây nữa mới tới... Mà phía bên kia đường đang sửa ống nước rào chắn luôn rồi, chạy qua thử coi sao! 😱🛵',
        en: '07:05 already!! Police radioed they’re 60 seconds away in traffic... And roadwork is blocking ahead too—let’s step out and see! 😱🛵'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict'
    },
    guard: {
      mood: 'blank'
    }
  },

  setup(ctx) {
    const { hud, sfx, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    principal.setVisible(false);
    guard.setVisible(false);

    const repairman = ctx.spawn('repairman', {
      left: '74%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });

    const police = ctx.spawn('police', {
      left: '34%',
      bottom: '13%',
      zIndex: 11,
      mood: 'normal',
      speech: ''
    });
    police.setVisible(false);

    let inArena = false;
    let pumpBusy = false;
    let repairmanIdx = 0;

    ctx.state.getHintState = () => ({ inArena });

    ctx.scene.setState('oilSpillVisible', true);
    ctx.scene.setState('airPumpRunning', false);
    hud.setBadge(L('⏰ 07:05 (TRỄ!)', '⏰ 07:05 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 4, 13/05/20XX', 'Wed, 13/05/20XX')
    });

    const busFg = createPassingBusFg(ctx, { id: 'm41-bus-fg', groupId: 'm41-passing-bus' });
    busFg.sync(true);

    const crossBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School'),
      onClick: () => {
        if (inArena || ctx.isFinished()) return;
        sfx.click();
        startBulletHell();
      }
    });
    const crossBtn = crossBtnCtrl.el;

    // ---------------------------------------------------------------------
    // OVERLAYS CHO ĐẤU TRƯỜNG BULLET HELL 60 GIÂY
    // ---------------------------------------------------------------------
    const canvas = document.createElement('canvas');
    canvas.id = 'm67-arena-canvas';
    ctx.overlay(canvas);

    const policeFlashEl = document.createElement('div');
    policeFlashEl.id = 'm67-police-flash';
    ctx.overlay(policeFlashEl);

    const timerBarEl = document.createElement('div');
    timerBarEl.id = 'm67-timer-bar';
    timerBarEl.innerHTML = `
      <span class="m67-phase-pill" id="m67-phase-pill">🛵 WAVE 1</span>
      <span class="m67-timer-clock" id="m67-timer-clock">60.0s</span>
      <div class="m67-progress-track">
        <div class="m67-progress-fill" id="m67-progress-fill"></div>
      </div>
      <span class="m67-graze-pill" id="m67-graze-pill">⚡ 0</span>
    `;
    ctx.overlay(timerBarEl);

    const bulletHudEl = document.createElement('div');
    bulletHudEl.id = 'm67-bullet-hud';
    bulletHudEl.innerHTML = `
      <div class="m67-hud-left">
        <div class="m67-hud-status" id="m67-hud-status">${L('WASD / ⬆️⬇️⬅️➡️ / Kéo chuột để né!', 'WASD / Arrows / Drag to dodge!')}</div>
        <button type="button" class="m67-back-locked-btn" id="m67-back-locked-btn">${L('🔒 Thanh Chắn Đã Rơi!', '🔒 Rear Barrier Dropped!')}</button>
      </div>
      <div class="m67-dpad">
        <button type="button" class="m67-dpad-btn m67-dpad-up" data-dir="up" aria-label="${L('Lên', 'Up')}">⬆️</button>
        <button type="button" class="m67-dpad-btn m67-dpad-left" data-dir="left" aria-label="${L('Trái', 'Left')}">⬅️</button>
        <button type="button" class="m67-dpad-btn m67-dpad-down" data-dir="down" aria-label="${L('Xuống', 'Down')}">⬇️</button>
        <button type="button" class="m67-dpad-btn m67-dpad-right" data-dir="right" aria-label="${L('Phải', 'Right')}">➡️</button>
      </div>
    `;
    ctx.overlay(bulletHudEl);

    const legendEl = document.createElement('div');
    legendEl.id = 'm67-legend';
    legendEl.innerHTML = `
      <span class="m67-legend-item"><i class="m67-dot" style="background:#f9a8d4;"></i>${L('Thường', 'Cruiser')}</span>
      <span class="m67-legend-item"><i class="m67-dot" style="background:#fde047;"></i>${L('Xi-nhan rẽ', 'Swerve')}</span>
      <span class="m67-legend-item"><i class="m67-dot" style="background:#c084fc;"></i>${L('Đường chéo', 'Diagonal')}</span>
      <span class="m67-legend-item"><i class="m67-dot" style="background:#67e8f9;"></i>${L('Dàn hàng', 'Convoy')}</span>
      <span class="m67-legend-item"><i class="m67-dot" style="background:#2563eb;"></i>${L('Exciter Báo Thủ', 'Exciter Racer')}</span>
    `;
    ctx.overlay(legendEl);

    const phasePillEl = timerBarEl.querySelector('#m67-phase-pill');
    const timerClockEl = timerBarEl.querySelector('#m67-timer-clock');
    const progressFillEl = timerBarEl.querySelector('#m67-progress-fill');
    const grazePillEl = timerBarEl.querySelector('#m67-graze-pill');
    const hudStatusEl = bulletHudEl.querySelector('#m67-hud-status');
    const backLockedBtn = bulletHudEl.querySelector('#m67-back-locked-btn');
    const dpadBtns = [...bulletHudEl.querySelectorAll('.m67-dpad-btn')];

    let arenaActive = false;
    let rafId = null;
    let arenaAbort = null;

    const stopArena = () => {
      arenaActive = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (arenaAbort) {
        arenaAbort.abort();
        arenaAbort = null;
      }
    };

    const hideArenaUI = () => {
      canvas.style.display = 'none';
      timerBarEl.classList.remove('show');
      bulletHudEl.classList.remove('show');
      legendEl.classList.remove('show');
      policeFlashEl.classList.remove('active');
    };

    ctx.onCleanup(() => {
      stopArena();
      hideArenaUI();
    });

    const playSiren = () => {
      sfx._ensureContext?.();
      [0, 0.25, 0.5, 0.75].forEach((delay, idx) => {
        sfx._tone({
          type: 'sawtooth',
          freq: idx % 2 === 0 ? 800 : 560,
          endFreq: idx % 2 === 0 ? 580 : 820,
          duration: 0.22,
          gain: 0.11,
          delay
        });
      });
    };

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CẢNH BÊN KIA ĐƯỜNG (opposite_street)
    // ---------------------------------------------------------------------
    const repairmanLines = [
      L(
        'Ngã tư nay đang sửa ống nước nên đầu đường bên trường TẠM CHẶN rào chắn rồi cháu ơi! Thanh chắn sau lưng cũng lỏng ốc sắp rớt á!! 🚧🔧',
        'Roadwork is blocking the school-side curb right now! And the rear barrier screws are loose—step out and it might slam shut behind you!! 🚧🔧'
      ),
      L(
        'Hôm nay nguyên hội chị em Ninja Lead đi chợ ngang đây đông lắm, không bù nhìn nào cản nổi đâu! Chú Công An bảo né đủ 60 giây chú tới giải cứu liền!! 🛵⏱️',
        'A whole Ninja Lead squadron is swarming today—no decoy can stop them! Police said survive 60 seconds and they’ll rescue you!! 🛵⏱️'
      )
    ];

    repairman.onClick(
      () => {
        if (inArena || ctx.isFinished()) return;
        sfx.blip();
        repairman.say(repairmanLines[repairmanIdx]);
        repairmanIdx = (repairmanIdx + 1) % repairmanLines.length;
      },
      { allowWithItem: true }
    );

    function wireOppositeHotspots() {
      ctx.scene.hotspot('#tire-stack').onClick(
        () => {
          if (inArena || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Hôm nay cả trăm chiếc Ninja Lead chứ không phải 1 chiếc như Màn 52 — đắp bù nhìn cũng nát bét à!! 🛞🤡', 'Hundreds of Ninja Leads today, not just one like Level 52—a tire decoy wouldn’t last a second!! 🛞🤡'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#repair-a-sign').onClick(
        () => {
          if (inArena || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Biển "VÁ ÉP 5K" không đỡ nổi cú tạt đầu tốc độ bàn thờ của hội chị em đâu 🪧🛵', 'That "5K TIRE PATCH" sign won’t block a warp-speed Ninja Lead swerve 🪧🛵'));
        },
        { allowWithItem: true }
      );

      const onBusStopClick = () => {
        if (inArena || ctx.isFinished()) return;
        sfx.blip();
        teo.say(L('Xe buýt 08 còn 99 phút nữa mới tới... đợi nó chắc vô tiết cuối luôn! 🚌💀', 'Bus 08 is 99 minutes away... might as well skip the whole morning! 🚌💀'));
      };
      ctx.scene.hotspot('#bus-stop-pole').onClick(onBusStopClick, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(onBusStopClick, { allowWithItem: true });

      ctx.scene.hotspot('#bus-bench').onClick(
        () => {
          if (inArena || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Ghế mới sơn còn ướt — mà giờ có ngồi cũng chẳng né được deadline 07:15! 🪑', 'Wet paint on that bench—no sitting around before class! 🪑'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#tutor-poster').onClick(
        () => {
          if (inArena || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Gia sư Toán Lý Hóa "BAO ĐẬU"... có bao né Ninja Lead Bullet Hell 60 giây không thầy Bảy ơi?! 📄🤡', 'Tutoring claims "GUARANTEED PASS"... does it cover 60s Ninja Lead Bullet Hell?! 📄🤡'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#oil-spill').onClick(
        () => {
          if (inArena || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Vũng nhớt đen thui, dẫm vô trượt chân trước khi kịp ra ngã tư luôn đó! 🛢️', 'Slick oil spill—slip here and I’m late before even reaching the street! 🛢️'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#water-basin').onClick(
        () => {
          if (inArena || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Rửa mặt phát cho mắt sáng chuẩn bị bật Ultra Instinct né xe! 💦👀', 'Splash of cold water to sharpen my Ultra Instinct dodging reflexes! 💦👀'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#air-compressor').onClick(
        () => {
          if (inArena || ctx.isFinished() || pumpBusy) return;
          pumpBusy = true;
          sfx.click();
          ctx.scene.setState('airPumpRunning', true);
          teo.say(L('Xì hơi mát quá nhưng không thổi bay cả đàn Ninja Lead được đâu! 💨', 'Nice breeze, won’t blow away an entire Ninja Lead swarm though! 💨'));
          ctx.run(async () => {
            await ctx.wait(700);
            if (!ctx.isFinished() && !inArena) {
              ctx.scene.setState('airPumpRunning', false);
            }
            pumpBusy = false;
          });
        },
        { allowWithItem: true }
      );
    }

    // ---------------------------------------------------------------------
    // HÀM VẼ VẬT CẢN TRÊN CANVAS (RÀO SỬA ĐỒ PHÍA TRƯỚC & THANH CHẮN SAU)
    // ---------------------------------------------------------------------
    function drawConstructionBlockade(c2d, openProgress, nowMs) {
      // openProgress: 0 = chặn kín mép trên y=114, 1 = dạt sang 2 bên khi cảnh sát tới
      const gapOffset = openProgress * 260;
      const blink = Math.floor(nowMs / 280) % 2 === 0;

      c2d.save();

      // Hai thanh rào công trình vàng-đen chia đôi để mở khi clear
      const drawBarrierHalf = (xStart, width) => {
        c2d.fillStyle = 'rgba(15, 23, 42, 0.35)';
        c2d.fillRect(xStart + 3, 108, width, 16);

        c2d.fillStyle = '#facc15';
        c2d.strokeStyle = '#0f172a';
        c2d.lineWidth = 3;
        c2d.beginPath();
        c2d.roundRect(xStart, 102, width, 16, 4);
        c2d.fill();
        c2d.stroke();

        // Sọc chéo đen cảnh báo
        c2d.save();
        c2d.beginPath();
        c2d.roundRect(xStart, 102, width, 16, 4);
        c2d.clip();
        c2d.fillStyle = '#0f172a';
        for (let sx = xStart - 16; sx < xStart + width + 16; sx += 28) {
          c2d.beginPath();
          c2d.moveTo(sx, 102);
          c2d.lineTo(sx + 13, 102);
          c2d.lineTo(sx + 3, 118);
          c2d.lineTo(sx - 10, 118);
          c2d.closePath();
          c2d.fill();
        }
        c2d.restore();
      };

      drawBarrierHalf(20 - gapOffset, 616);
      drawBarrierHalf(644 + gapOffset, 616);

      // Các nón chóp cam công trường dọc mép đường trên
      const cones = [310 - gapOffset, 470 - gapOffset, 810 + gapOffset, 970 + gapOffset];
      cones.forEach(cx => {
        c2d.fillStyle = '#f97316';
        c2d.strokeStyle = '#0f172a';
        c2d.lineWidth = 2.5;
        c2d.beginPath();
        c2d.arc(cx, 116, 11, 0, Math.PI * 2);
        c2d.fill();
        c2d.stroke();
        c2d.fillStyle = '#f8fafc';
        c2d.beginPath();
        c2d.arc(cx, 116, 5.5, 0, Math.PI * 2);
        c2d.fill();
      });

      if (openProgress < 0.25) {
        // Biển chữ "🚧 TẠM CHẶN ĐỂ SỬA ĐỒ 🚧"
        c2d.fillStyle = '#dc2626';
        c2d.strokeStyle = '#0f172a';
        c2d.lineWidth = 3;
        c2d.beginPath();
        c2d.roundRect(450, 96, 380, 28, 8);
        c2d.fill();
        c2d.stroke();

        // Đèn chớp công trường 2 đầu
        [466, 814].forEach(lx => {
          c2d.fillStyle = blink ? '#fde047' : '#ea580c';
          c2d.beginPath();
          c2d.arc(lx, 110, 5.5, 0, Math.PI * 2);
          c2d.fill();
        });

        c2d.fillStyle = '#fef08a';
        c2d.font = '900 12.5px "Segoe UI", sans-serif';
        c2d.textAlign = 'center';
        c2d.textBaseline = 'middle';
        c2d.fillText(
          L('🚧 ĐANG SỬA ĐỒ • TẠM CHẶN LỐI LÊN 🚧', '🚧 ROADWORK AHEAD • TEMPORARILY BLOCKED 🚧'),
          640,
          110.5
        );
      }
      c2d.restore();
    }

    function drawFallenRearBarrier(c2d, dropProgress) {
      // dropProgress: 0..1 thanh chắn đỏ-trắng rớt xuống khóa kín mép dưới y=604
      if (dropProgress <= 0.01) return;
      const eased = 1 - Math.pow(1 - Math.min(1, dropProgress), 3);
      const yPos = 660 - 56 * eased;

      c2d.save();
      c2d.fillStyle = 'rgba(15, 23, 42, 0.36)';
      c2d.fillRect(28, yPos + 5, 1224, 15);

      c2d.fillStyle = '#f8fafc';
      c2d.strokeStyle = '#0f172a';
      c2d.lineWidth = 3;
      c2d.beginPath();
      c2d.roundRect(24, yPos, 1232, 15, 5);
      c2d.fill();
      c2d.stroke();

      c2d.save();
      c2d.beginPath();
      c2d.roundRect(24, yPos, 1232, 15, 5);
      c2d.clip();
      c2d.fillStyle = '#dc2626';
      for (let sx = 24; sx < 1260; sx += 56) {
        c2d.fillRect(sx, yPos, 28, 15);
      }
      c2d.restore();

      // Trụ gác 2 bên + khóa đỏ giữa
      [34, 1246].forEach(px => {
        c2d.fillStyle = '#facc15';
        c2d.strokeStyle = '#0f172a';
        c2d.lineWidth = 3;
        c2d.beginPath();
        c2d.arc(px, yPos + 7.5, 13, 0, Math.PI * 2);
        c2d.fill();
        c2d.stroke();
      });

      if (dropProgress >= 0.85) {
        c2d.fillStyle = '#0f172a';
        c2d.strokeStyle = '#ef4444';
        c2d.lineWidth = 2.5;
        c2d.beginPath();
        c2d.roundRect(496, yPos - 6, 288, 26, 8);
        c2d.fill();
        c2d.stroke();

        c2d.fillStyle = '#fca5a5';
        c2d.font = '900 11.5px "Segoe UI", sans-serif';
        c2d.textAlign = 'center';
        c2d.textBaseline = 'middle';
        c2d.fillText(
          L('🔒 RỚT THANH CHẮN • HẾT ĐƯỜNG VỀ!', '🔒 BARRIER DROPPED • NO RETREAT!'),
          640,
          yPos + 7.5
        );
      }
      c2d.restore();
    }

    // ---------------------------------------------------------------------
    // MINIGAME BULLET HELL 60 GIÂY
    // ---------------------------------------------------------------------
    function startBulletHell() {
      if (arenaActive || ctx.isFinished()) return;
      inArena = true;
      arenaActive = true;

      teo.setVisible(false);
      repairman.setVisible(false);
      crossBtn.style.display = 'none';
      busFg.sync(false);

      ctx.setScene('road_crossing');
      ctx.scene.setState('crosswalkVisible', true);
      ctx.scene.setState('wetRoad', false);

      canvas.style.display = 'block';
      timerBarEl.classList.add('show');
      bulletHudEl.classList.add('show');
      legendEl.classList.add('show');
      policeFlashEl.classList.remove('active');

      let stage = 'intro'; // 'intro' | 'survive' | 'rescued' | 'crashed'
      let introTimer = 0;
      let barrierDropped = false;
      let elapsed = 0;
      let grazeCount = 0;
      let grazePopups = []; // { x, y, timer, text }
      let barrierOpenProgress = 0;

      let teoX = 640;
      let teoY = 656;
      let teoAngle = -1; // -1 = facing up toward school
      let teoLaunch = { x: 640, y: 400, vx: 0, vy: 0, rot: 0, vrot: 0 };
      let crashTextPos = null;
      let crashBannerTimer = 0;

      const keysDown = new Set();
      const dpadHeld = { up: false, down: false, left: false, right: false };
      let pointerTarget = null; // { x, y } in 1280x720 world coords when mouse/touch held

      const riders = []; // Active Ninja Lead entities
      const telegraphs = []; // Warning lane/edge stripes before high-speed or diagonal spawns
      let nextRiderId = 1;
      let spawnCooldown = 0.7;
      let expressCooldown = 5.5;
      let convoyCooldown = 11.0;
      let pincerCooldown = 15.0;

      let policeSquad = [];
      let rescueTimer = 0;
      let sirenPlayedOnRescue = false;

      const getWaveInfo = sec => {
        if (sec < 15) {
          return {
            wave: 1,
            label: L('🛵 WAVE 1 • KHỞI ĐỘNG', '🛵 WAVE 1 • WARMUP'),
            status: L('Rớt thanh chắn rồi!! Phía trước cũng đang sửa đồ — né 60s đợi Chú Công An!!', 'Rear barrier dropped!! Roadwork ahead—dodge 60s for Police!!')
          };
        }
        if (sec < 30) {
          return {
            wave: 2,
            label: L('⚠️ WAVE 2 • XI-NHAN TÂM LINH', '⚠️ WAVE 2 • FAKE BLINKERS'),
            status: L('Coi chừng Ninja Lead bật xi-nhan trái nhưng bẻ lái PHẢI!!', 'Beware Ninja Leads blinking LEFT and swerving RIGHT!!')
          };
        }
        if (sec < 45) {
          return {
            wave: 3,
            label: L('🔥 WAVE 3 • ĐỘI HÌNH ĐI CHỢ', '🔥 WAVE 3 • MARKET CONVOY'),
            status: L('📻 Chú Công An: "Sắp tới chốt rồi cháu ơi! Cầm cự thêm 30s nữa!!"', '📻 Police: "Almost at the intersection! Hold on 30s more!!"')
          };
        }
        return {
          wave: 4,
          label: L('💀 WAVE 4 • GIỜ TAN CHỢ!!', '💀 WAVE 4 • FINAL RUSH!!'),
          status: L('🔥 15 GIÂY CUỐI!! Hội chị em tan chợ đổ ra — bật Ultra Instinct lên Tèo!!', '🔥 FINAL 15 SECONDS!! Peak rush hour—activate Ultra Instinct!!')
        };
      };

      const spawnRider = ({
        x,
        y,
        dir = 1,
        vx = null,
        vy = 0,
        speed = 310,
        swerveAtX = null,
        swerveVy = 0,
        speech = '',
        swerveSpeech = '',
        variant = 'standard',
        vehicleType = 'ninja',
        tilt = false
      }) => {
        const style = NINJA_VARIANTS[variant] || NINJA_VARIANTS.standard;
        riders.push({
          id: nextRiderId++,
          x,
          y,
          dir,
          vx: vx !== null ? vx : dir * speed,
          vy,
          speed,
          swerveAtX,
          swerveVy,
          swerved: false,
          speech,
          swerveSpeech,
          grazed: false,
          vehicleType,
          tilt,
          ...style
        });
      };

      const scheduleTelegraph = ({ x, y, dir, speed, delay = 0.8, label = '⚠️ 🛵!!', vy = 0, speech = '', variant = 'standard', vehicleType = 'ninja', tilt = false }) => {
        telegraphs.push({
          x,
          y,
          dir,
          speed,
          vy,
          delay,
          maxDelay: delay,
          label,
          speech,
          variant,
          vehicleType,
          tilt
        });
      };

      const spawnPattern = sec => {
        const wave = sec < 15 ? 1 : sec < 30 ? 2 : sec < 45 ? 3 : 4;
        const dir = Math.random() < 0.5 ? 1 : -1;
        const startX = dir > 0 ? -95 : 1375;
        const laneY = LANE_CENTERS[Math.floor(Math.random() * LANE_CENTERS.length)];

        if (wave === 1) {
          const speed = 270 + Math.random() * 75;
          spawnRider({
            x: startX,
            y: laneY,
            dir,
            speed,
            variant: 'standard',
            speech: Math.random() < 0.28 ? L('Xi-nhan rồi nhá!!', 'Blinker’s on!!') : ''
          });
          spawnCooldown = 0.72 + Math.random() * 0.35;
          return;
        }

        if (wave === 2) {
          const isFakeBlinker = Math.random() < 0.42;
          const speed = 300 + Math.random() * 90;
          const swerveDirY = laneY > 360 ? -1 : 1;
          spawnRider({
            x: startX,
            y: laneY,
            dir,
            speed,
            variant: isFakeBlinker ? 'swerve' : 'standard',
            tilt: isFakeBlinker,
            swerveAtX: isFakeBlinker ? 420 + Math.random() * 440 : null,
            swerveVy: isFakeBlinker ? swerveDirY * (175 + Math.random() * 65) : 0,
            speech: isFakeBlinker ? L('Xi-nhan trái nè~', 'Left blinker~') : '',
            swerveSpeech: isFakeBlinker ? L('Bẻ phải luôn!! 🛵', 'Swerving!! 🛵') : ''
          });
          spawnCooldown = 0.56 + Math.random() * 0.28;
          return;
        }

        if (wave === 3) {
          const isFakeBlinker = Math.random() < 0.45;
          const speed = 330 + Math.random() * 105;
          const swerveDirY = laneY > 360 ? -1 : 1;
          spawnRider({
            x: startX,
            y: laneY,
            dir,
            speed,
            variant: isFakeBlinker ? 'swerve' : 'standard',
            tilt: isFakeBlinker,
            swerveAtX: isFakeBlinker ? 360 + Math.random() * 560 : null,
            swerveVy: isFakeBlinker ? swerveDirY * (195 + Math.random() * 75) : 0,
            speech: isFakeBlinker ? L('Tránh ra cô đi chợ!', 'Coming through!') : '',
            swerveSpeech: isFakeBlinker ? L('Quẹo gắt!! 🛵💨', 'Sharp turn!! 🛵💨') : ''
          });
          spawnCooldown = 0.44 + Math.random() * 0.24;
          return;
        }

        // Wave 4 (final 15s)
        const isFakeBlinker = Math.random() < 0.48;
        const speed = 360 + Math.random() * 115;
        const swerveDirY = laneY > 360 ? -1 : 1;
        spawnRider({
          x: startX,
          y: laneY,
          dir,
          speed,
          variant: isFakeBlinker ? 'swerve' : 'standard',
          tilt: isFakeBlinker,
          swerveAtX: isFakeBlinker ? 320 + Math.random() * 640 : null,
          swerveVy: isFakeBlinker ? swerveDirY * (215 + Math.random() * 80) : 0,
          speech: isFakeBlinker ? L('Hết giờ chợ rồi!!', 'Market closing!!') : '',
          swerveSpeech: isFakeBlinker ? L('Lạng lách VIP!!', 'Pro swerve!!') : ''
        });
        spawnCooldown = 0.34 + Math.random() * 0.2;
      };

      const spawnSpecialEvents = (sec, dt) => {
        expressCooldown -= dt;
        convoyCooldown -= dt;
        pincerCooldown -= dt;

        // Telegraphed Báo Thủ Exciter roaring down a lane at warp speed
        if (expressCooldown <= 0 && sec >= 6) {
          const dir = Math.random() < 0.5 ? 1 : -1;
          const y = sec < 22 ? 360 : LANE_CENTERS[Math.floor(Math.random() * LANE_CENTERS.length)];
          const exciterLines = [
            L('BRAAAAP!! NẸT PÔ NÈ!! 🔥🏍️', 'BRAAAAP!! FULL THROTTLE!! 🔥🏍️'),
            L('NÚP GIÓ HẾT GA!! 🏍️💨', 'TUCKED IN MAX SPEED!! 🏍️💨'),
            L('ĐUA KHÔNG NHÓC?! 🏍️🔥', 'WANNA RACE KID?! 🏍️🔥')
          ];
          scheduleTelegraph({
            x: dir > 0 ? -95 : 1375,
            y,
            dir,
            speed: sec > 42 ? 760 : 650,
            delay: 0.85,
            vehicleType: 'exciter',
            label: L('⚠️ BÁO THỦ EXCITER NẸT PÔ!!', '⚠️ EXCITER STREET RACER INCOMING!!'),
            speech: exciterLines[Math.floor(Math.random() * exciterLines.length)]
          });
          expressCooldown = sec > 45 ? 3.8 : sec > 25 ? 5.2 : 7.2;
        }

        // Staggered Market Convoy Wall (leaves a generous 150px gap)
        if (convoyCooldown <= 0 && sec >= 14) {
          const dir = Math.random() < 0.5 ? 1 : -1;
          const startX = dir > 0 ? -100 : 1380;
          const gapIdx = 1 + Math.floor(Math.random() * (LANE_CENTERS.length - 2)); // leave 2 adjacent or 1 wide gap
          LANE_CENTERS.forEach((ly, idx) => {
            if (idx === gapIdx || idx === gapIdx + 1) return;
            spawnRider({
              x: startX + (idx % 2 === 0 ? 0 : -dir * 48),
              y: ly,
              dir,
              speed: sec > 45 ? 310 : 270,
              variant: 'convoy',
              speech: idx === 0 ? L('Đội hình đi chợ!! 🛵', 'Market convoy!! 🛵') : ''
            });
          });
          convoyCooldown = sec > 45 ? 8.5 : 11.5;
        }

        // Diagonal cross swoops from top/bottom lane edges in Wave 3+
        if (pincerCooldown <= 0 && sec >= 28) {
          const fromLeft = Math.random() < 0.5;
          const fromTop = Math.random() < 0.5;
          const dir = fromLeft ? 1 : -1;
          scheduleTelegraph({
            x: fromLeft ? -85 : 1365,
            y: fromTop ? 174 : 544,
            dir,
            speed: 380,
            vy: fromTop ? 150 : -150,
            delay: 0.78,
            variant: 'diagonal',
            tilt: true,
            label: L('⚠️ CẮT CHÉO ĐẦU XE!!', '⚠️ DIAGONAL SWERVE!!'),
            speech: L('Tạt đầu xíu nha!! 🛵', 'Cutting across!! 🛵')
          });
          pincerCooldown = sec > 45 ? 4.8 : 7.0;
        }
      };

      const toWorldCoords = (clientX, clientY) => {
        const rect = stageEl.getBoundingClientRect();
        const m = getBackdropMetrics(stageEl);
        const sx = clientX - rect.left;
        const sy = clientY - rect.top;
        return {
          x: Math.max(ARENA_MIN_X, Math.min(ARENA_MAX_X, (sx - m.offsetX) / m.scale)),
          y: Math.max(ARENA_MIN_Y, Math.min(ARENA_MAX_Y, (sy - m.offsetY) / m.scale))
        };
      };

      arenaAbort = new AbortController();
      const { signal } = arenaAbort;

      const onKeyDown = e => {
        if (!arenaActive || ctx.isFinished()) return;
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
          e.preventDefault();
        }
        keysDown.add(e.key.toLowerCase());
      };

      const onKeyUp = e => {
        keysDown.delete(e.key.toLowerCase());
      };

      const onWindowBlur = () => {
        keysDown.clear();
        pointerTarget = null;
        Object.keys(dpadHeld).forEach(k => {
          dpadHeld[k] = false;
        });
      };

      const onCanvasPointerDown = e => {
        if (!arenaActive || stage !== 'survive' || ctx.isFinished()) return;
        e.preventDefault();
        pointerTarget = toWorldCoords(e.clientX, e.clientY);
        canvas.setPointerCapture?.(e.pointerId);
      };

      const onCanvasPointerMove = e => {
        if (!pointerTarget || !arenaActive || stage !== 'survive') return;
        pointerTarget = toWorldCoords(e.clientX, e.clientY);
      };

      const onCanvasPointerUp = () => {
        pointerTarget = null;
      };

      dpadBtns.forEach(btn => {
        const dirKey = btn.dataset.dir;
        const press = e => {
          e.preventDefault();
          e.stopPropagation();
          dpadHeld[dirKey] = true;
          btn.classList.add('is-down');
        };
        const release = () => {
          dpadHeld[dirKey] = false;
          btn.classList.remove('is-down');
        };
        btn.addEventListener('pointerdown', press, { signal });
        btn.addEventListener('pointerup', release, { signal });
        btn.addEventListener('pointerleave', release, { signal });
        btn.addEventListener('pointercancel', release, { signal });
      });

      backLockedBtn.addEventListener(
        'click',
        e => {
          e.stopPropagation();
          sfx.clock();
          ctx.shakeStage(160);
          hudStatusEl.textContent = L(
            '🔒 Thanh chắn rớt khóa cứng rồi! Né đủ 60s đợi Chú Công An tới!!',
            '🔒 Rear barrier locked shut! Survive 60s for the Police!!'
          );
        },
        { signal }
      );

      window.addEventListener('keydown', onKeyDown, { signal });
      window.addEventListener('keyup', onKeyUp, { signal });
      window.addEventListener('blur', onWindowBlur, { signal });
      canvas.addEventListener('pointerdown', onCanvasPointerDown, { signal });
      canvas.addEventListener('pointermove', onCanvasPointerMove, { signal });
      canvas.addEventListener('pointerup', onCanvasPointerUp, { signal });
      canvas.addEventListener('pointercancel', onCanvasPointerUp, { signal });

      ctx.run(
        () =>
          new Promise(resolve => {
            let lastTs = performance.now();
            signal.addEventListener('abort', () => resolve(), { once: true });
            const c2d = canvas.getContext('2d');

            const tick = now => {
              if (!arenaActive || ctx.isFinished() || signal.aborted) {
                resolve();
                return;
              }

              const dt = Math.min(0.05, (now - lastTs) / 1000);
              lastTs = now;

              // -----------------------------------------------------------
              // 1. UPDATE STATE
              // -----------------------------------------------------------
              if (stage === 'intro') {
                introTimer += dt;
                const moveT = Math.min(1, introTimer / 0.45);
                const ease = 1 - Math.pow(1 - moveT, 3);
                teoY = 656 - (656 - 480) * ease;

                if (!barrierDropped && introTimer >= 0.42) {
                  barrierDropped = true;
                  sfx.zap();
                  ctx.shakeStage(220);
                }
                if (introTimer >= 0.9) {
                  stage = 'survive';
                }
              } else if (stage === 'survive') {
                elapsed = Math.min(SURVIVAL_SECONDS, elapsed + dt);

                // Player 2D movement
                let dx = 0;
                let dy = 0;
                if (keysDown.has('arrowleft') || keysDown.has('a') || dpadHeld.left) dx -= 1;
                if (keysDown.has('arrowright') || keysDown.has('d') || dpadHeld.right) dx += 1;
                if (keysDown.has('arrowup') || keysDown.has('w') || dpadHeld.up) dy -= 1;
                if (keysDown.has('arrowdown') || keysDown.has('s') || dpadHeld.down) dy += 1;

                const focusSlow = keysDown.has('shift');
                const moveSpeed = focusSlow ? 185 : 340;

                if (dx !== 0 || dy !== 0) {
                  const len = Math.hypot(dx, dy);
                  teoX += (dx / len) * moveSpeed * dt;
                  teoY += (dy / len) * moveSpeed * dt;
                  if (dy !== 0) teoAngle = dy < 0 ? -1 : 1;
                } else if (pointerTarget) {
                  const pdx = pointerTarget.x - teoX;
                  const pdy = pointerTarget.y - teoY;
                  const dist = Math.hypot(pdx, pdy);
                  if (dist > 4) {
                    const step = Math.min(dist, moveSpeed * dt);
                    teoX += (pdx / dist) * step;
                    teoY += (pdy / dist) * step;
                    if (Math.abs(pdy) > 2) teoAngle = pdy < 0 ? -1 : 1;
                  }
                }

                teoX = Math.max(ARENA_MIN_X, Math.min(ARENA_MAX_X, teoX));
                teoY = Math.max(ARENA_MIN_Y, Math.min(ARENA_MAX_Y, teoY));

                // Update wave pill & status
                const waveInfo = getWaveInfo(elapsed);
                phasePillEl.textContent = waveInfo.label;
                hudStatusEl.textContent = waveInfo.status;

                // Spawn waves
                spawnCooldown -= dt;
                if (spawnCooldown <= 0) {
                  spawnPattern(elapsed);
                }
                spawnSpecialEvents(elapsed, dt);

                // Update telegraphs
                for (let i = telegraphs.length - 1; i >= 0; i--) {
                  const tg = telegraphs[i];
                  tg.delay -= dt;
                  if (tg.delay <= 0) {
                    spawnRider({
                      x: tg.x,
                      y: tg.y,
                      dir: tg.dir,
                      speed: tg.speed,
                      vy: tg.vy,
                      speech: tg.speech,
                      variant: tg.variant,
                      vehicleType: tg.vehicleType,
                      tilt: tg.tilt
                    });
                    telegraphs.splice(i, 1);
                  }
                }

                // Update riders & check collisions / graze
                for (let i = riders.length - 1; i >= 0; i--) {
                  const r = riders[i];
                  if (r.swerveAtX !== null && !r.swerved) {
                    if ((r.dir > 0 && r.x >= r.swerveAtX) || (r.dir < 0 && r.x <= r.swerveAtX)) {
                      r.swerved = true;
                      r.vy = r.swerveVy;
                      if (r.swerveSpeech) r.speech = r.swerveSpeech;
                    }
                  }

                  r.x += r.vx * dt;
                  r.y += r.vy * dt;
                  if (r.y <= 174) {
                    r.y = 174;
                    r.vy = 0;
                  } else if (r.y >= 544) {
                    r.y = 544;
                    r.vy = 0;
                  }

                  if (r.x < -220 || r.x > 1500 || r.y < 60 || r.y > 670) {
                    riders.splice(i, 1);
                    continue;
                  }

                  const absDx = Math.abs(teoX - r.x);
                  const absDy = Math.abs(teoY - r.y);

                  // Core hitbox: forgiving 30x12 scooter body + 10px Teo core
                  if (absDx < 38 && absDy < 20) {
                    stage = 'crashed';
                    crashBannerTimer = 0;
                    crashTextPos = { x: teoX, y: teoY - 34 };
                    r.speech =
                      r.vehicleType === 'exciter'
                        ? L('HẾT GA HẾT SỐ RỒI!! 🏍️💨', 'MAXED OUT THE GEARS!! 🏍️💨')
                        : L('Ủa có người đứng đó hả?! 🛵💨', 'Wait someone was there?! 🛵💨');
                    teoLaunch = {
                      x: teoX,
                      y: teoY,
                      vx: r.dir * 680,
                      vy: -390,
                      rot: 0,
                      vrot: r.dir * 15
                    };
                    sfx.zap();
                    ctx.shakeStage(360);
                    break;
                  }

                  // Graze check (-0.5s per close dodge!)
                  if (!r.grazed && absDx < 58 && absDy < 38) {
                    r.grazed = true;
                    grazeCount++;
                    elapsed = Math.min(SURVIVAL_SECONDS, elapsed + 0.5);
                    sfx.blip();
                    grazePopups.push({
                      x: teoX,
                      y: teoY - 24,
                      timer: 0.6,
                      text: L('⚡ SƯỢT! -0.5s', '⚡ GRAZE! -0.5s')
                    });
                  }
                }

                const remaining = Math.max(0, SURVIVAL_SECONDS - elapsed);
                timerClockEl.textContent = `${remaining.toFixed(1)}s`;
                timerClockEl.classList.toggle('is-urgent', remaining <= 10);
                progressFillEl.style.width = `${Math.min(100, (elapsed / SURVIVAL_SECONDS) * 100).toFixed(1)}%`;
                grazePillEl.textContent = `⚡ ${grazeCount}`;

                // Update graze popups
                for (let i = grazePopups.length - 1; i >= 0; i--) {
                  grazePopups[i].y -= 36 * dt;
                  grazePopups[i].timer -= dt;
                  if (grazePopups[i].timer <= 0) grazePopups.splice(i, 1);
                }

                // Survived full 60 seconds!
                if (stage === 'survive' && remaining <= 0) {
                  stage = 'rescued';
                  rescueTimer = 0;
                  telegraphs.length = 0;
                  timerClockEl.textContent = '0.0s';
                  timerClockEl.classList.remove('is-urgent');
                  progressFillEl.style.width = '100%';
                  phasePillEl.textContent = L('🚨 CÔNG AN TỚI RỒI!!', '🚨 POLICE ARRIVED!!');
                  hudStatusEl.textContent = L('🎉 SỐNG SÓT 60s!! Chú Công An đang dẹp đường cho Tèo vào trường!', '🎉 SURVIVED 60s!! Police are clearing the road!');
                  policeFlashEl.classList.add('active');

                  if (!sirenPlayedOnRescue) {
                    sirenPlayedOnRescue = true;
                    playSiren();
                    sfx.pickup();
                  }

                  policeSquad = [
                    { x: 520, y: 150, targetY: 320, speech: L('🚨 TUÝT TUÝT!! DỪNG XE!!', '🚨 FREEZE!! PULL OVER!!') },
                    { x: 760, y: 150, targetY: 320, speech: L('🚨 LẬP BIÊN BẢN HẾT!!', '🚨 TICKETS FOR EVERYONE!!') }
                  ];

                  // Scatter all Ninja Leads off-screen
                  const panicLines = [
                    L('Á công an!! 🛵💦', 'Whoa Police!! 🛵💦'),
                    L('Chạy lẹ chị em ơi!!', 'Scatter!!'),
                    L('Em có bật xi-nhan mà!!', 'I had my blinker on!!')
                  ];
                  riders.forEach((r, idx) => {
                    r.vx = (r.x < 640 ? -1 : 1) * 760;
                    r.dir = r.vx >= 0 ? 1 : -1;
                    r.vy = 0;
                    r.speech =
                      r.vehicleType === 'exciter'
                        ? L('Á chốt công an!! Quay xe!! 🏍️💦', 'Whoa cops!! Bail!! 🏍️💦')
                        : panicLines[idx % panicLines.length];
                  });
                }
              } else if (stage === 'rescued') {
                rescueTimer += dt;
                barrierOpenProgress = Math.min(1, rescueTimer / 0.9);
                policeSquad.forEach(p => {
                  p.y += (p.targetY - p.y) * Math.min(1, dt * 6);
                });
                riders.forEach(r => {
                  r.x += r.vx * dt;
                });
                if (rescueTimer >= 0.9) {
                  // Teo walks up through cleared top barrier to school sidewalk
                  teoAngle = -1;
                  teoX += (640 - teoX) * Math.min(1, dt * 8);
                  teoY += (66 - teoY) * Math.min(1, dt * 5);
                }
                if (rescueTimer >= 2.2) {
                  stopArena();
                  finishIntoSchool(grazeCount);
                  resolve();
                  return;
                }
              } else if (stage === 'crashed') {
                crashBannerTimer += dt;
                teoLaunch.x += teoLaunch.vx * dt;
                teoLaunch.y += teoLaunch.vy * dt;
                teoLaunch.rot += teoLaunch.vrot * dt;
                riders.forEach(r => {
                  r.x += r.vx * dt;
                  r.y += r.vy * dt;
                  if (r.y <= 174) {
                    r.y = 174;
                    r.vy = 0;
                  } else if (r.y >= 544) {
                    r.y = 544;
                    r.vy = 0;
                  }
                });

                if (crashBannerTimer >= 0.85) {
                  stopArena();
                  ctx.finish();
                  const survivedStr = elapsed.toFixed(1);
                  const leftStr = Math.max(0.1, SURVIVAL_SECONDS - elapsed).toFixed(1);
                  ctx.lose(
                    L('🛵💥 BỊ ĐÀN NINJA LEAD HÚC BAY!!', '🛵💥 WIPED OUT BY NINJA LEAD!!'),
                    L(
                      `Bị chặn cả hai đầu — Tèo trụ được ${survivedStr}s / 60.0s (thiếu ${leftStr}s nữa là Chú Công An tới rồi, sượt ${grazeCount} pha)! 🤡🛵`,
                      `Trapped on both ends—survived ${survivedStr}s / 60.0s (just ${leftStr}s short of Police rescue, ${grazeCount} grazes)! 🤡🛵`
                    )
                  );
                  resolve();
                  return;
                }
              }

              // -----------------------------------------------------------
              // 2. RENDER ARENA CANVAS (1280 x 720 world space)
              // -----------------------------------------------------------
              if (c2d) {
                const m = getBackdropMetrics(stageEl);
                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                const targetW = Math.round(m.w * dpr);
                const targetH = Math.round(m.h * dpr);
                if (canvas.width !== targetW || canvas.height !== targetH) {
                  canvas.width = targetW;
                  canvas.height = targetH;
                }

                c2d.setTransform(1, 0, 0, 1, 0, 0);
                c2d.clearRect(0, 0, targetW, targetH);
                c2d.setTransform(dpr * m.scale, 0, 0, dpr * m.scale, dpr * m.offsetX, dpr * m.offsetY);

                // Telegraphs
                telegraphs.forEach(tg => {
                  const pulse = 0.22 + 0.25 * Math.abs(Math.sin(now / 85));
                  c2d.save();
                  if (tg.vy === 0) {
                    c2d.fillStyle = `rgba(239, 68, 68, ${pulse.toFixed(2)})`;
                    c2d.fillRect(0, tg.y - 18, 1280, 36);
                    c2d.strokeStyle = '#fde047';
                    c2d.lineWidth = 2.5;
                    c2d.setLineDash([16, 12]);
                    c2d.beginPath();
                    c2d.moveTo(0, tg.y);
                    c2d.lineTo(1280, tg.y);
                    c2d.stroke();
                  } else {
                    c2d.strokeStyle = `rgba(250, 204, 21, ${(pulse + 0.35).toFixed(2)})`;
                    c2d.lineWidth = 6;
                    c2d.setLineDash([18, 14]);
                    c2d.beginPath();
                    c2d.moveTo(tg.dir > 0 ? 0 : 1280, tg.y);
                    c2d.lineTo(tg.dir > 0 ? 1280 : 0, tg.y + (tg.vy / tg.speed) * 1280);
                    c2d.stroke();
                  }

                  const badgeX = tg.dir > 0 ? 160 : 1120;
                  c2d.fillStyle = '#dc2626';
                  c2d.strokeStyle = '#0f172a';
                  c2d.lineWidth = 2.5;
                  c2d.beginPath();
                  c2d.roundRect(badgeX - 135, tg.y - 15, 270, 30, 8);
                  c2d.fill();
                  c2d.stroke();
                  c2d.fillStyle = '#fef08a';
                  c2d.font = '900 11.5px "Segoe UI", sans-serif';
                  c2d.textAlign = 'center';
                  c2d.textBaseline = 'middle';
                  c2d.fillText(tg.label, badgeX, tg.y);
                  c2d.restore();
                });

                // Top Construction Blockade & Bottom Fallen Barrier
                drawConstructionBlockade(c2d, barrierOpenProgress, now);
                const rearDrop = stage === 'intro' ? Math.max(0, (introTimer - 0.3) / 0.25) : 1;
                drawFallenRearBarrier(c2d, rearDrop);

                // Ninja Leads & Báo Thủ Exciter
                riders.forEach(r => {
                  if (r.vehicleType === 'exciter') {
                    drawTopDownExciter(c2d, r, now);
                  } else {
                    drawTopDownNinjaLead(c2d, r, now);
                  }
                });

                // Police Rescue Squad
                policeSquad.forEach(p => drawTopDownPolice(c2d, p));

                // Teo + subtle hitbox ring during survival
                if (stage === 'crashed') {
                  drawTopDownTeo(c2d, teoLaunch.x, teoLaunch.y, -1, 1.05, {
                    crashed: true,
                    rot: teoLaunch.rot
                  });
                } else {
                  if (stage === 'survive') {
                    c2d.save();
                    c2d.strokeStyle = keysDown.has('shift') ? '#38bdf8' : 'rgba(250, 204, 21, 0.72)';
                    c2d.fillStyle = keysDown.has('shift') ? 'rgba(56, 189, 248, 0.24)' : 'rgba(250, 204, 21, 0.14)';
                    c2d.lineWidth = 2;
                    c2d.beginPath();
                    c2d.arc(teoX, teoY, 11, 0, Math.PI * 2);
                    c2d.fill();
                    c2d.stroke();
                    c2d.restore();
                  }
                  drawTopDownTeo(c2d, teoX, teoY, teoAngle, 1);
                }

                // Graze popups
                grazePopups.forEach(gp => {
                  c2d.save();
                  c2d.globalAlpha = Math.max(0, gp.timer / 0.55);
                  c2d.fillStyle = '#38bdf8';
                  c2d.strokeStyle = '#0f172a';
                  c2d.lineWidth = 3;
                  c2d.font = '900 14px "Segoe UI", sans-serif';
                  c2d.textAlign = 'center';
                  c2d.strokeText(gp.text, gp.x, gp.y);
                  c2d.fillText(gp.text, gp.x, gp.y);
                  c2d.restore();
                });

                if (stage === 'crashed' && crashTextPos) {
                  c2d.save();
                  c2d.fillStyle = '#ef4444';
                  c2d.strokeStyle = '#0f172a';
                  c2d.lineWidth = 4;
                  c2d.font = '900 30px "Segoe UI", sans-serif';
                  c2d.textAlign = 'center';
                  c2d.strokeText('💥 RẦM!!', crashTextPos.x, crashTextPos.y);
                  c2d.fillText('💥 RẦM!!', crashTextPos.x, crashTextPos.y);
                  c2d.restore();
                }
              }

              rafId = requestAnimationFrame(tick);
            };

            rafId = requestAnimationFrame(tick);
            if (ctx.isFinished()) stopArena();
          })
      );
    }

    // ---------------------------------------------------------------------
    // CẢNH CHIẾN THẮNG TẠI CỔNG TRƯỜNG SAU KHI NÉ ĐỦ 60 GIÂY
    // ---------------------------------------------------------------------
    function finishIntoSchool(grazeCount) {
      if (ctx.isFinished()) return;
      ctx.finish();
      inArena = false;
      hideArenaUI();

      ctx.setScene('school_front');
      stageEl.classList.add('m67-win-gate');
      ctx.scene.setState('gateOpen', true);
      hud.setBadge(L('⏰ 07:06 (TRỄ!)', '⏰ 07:06 (LATE!)'), {
        variant: 'danger',
        date: L('Thứ 4, 13/05/20XX', 'Wed, 13/05/20XX')
      });

      repairman.setVisible(false);
      guard.setVisible(true);
      guard.setMood(
        'stare',
        L(
          '... (Vô tri) Né đàn Ninja Lead suốt 1 phút không trầy da... nó không phải học sinh thường đâu 🗿👏',
          '... (Blank) Dodged a Ninja Lead swarm for 60s without a scratch... built different 🗿👏'
        )
      );

      principal.setVisible(true);
      principal.setPos({ left: '56%', bottom: '13%', zIndex: 11 });
      principal.setMood(
        'dizzy',
        L(
          'HẢ?! Em sống sót 60 giây giữa đại hội Ninja Lead ngoài ngã tư luôn hả Tèo?! Thôi... vào lớp lẹ đi em, thầy nể rồi!! 😵📏',
          'WHAT?! You survived 60 seconds inside a Ninja Lead swarm?! Fine... hurry inside, I’m genuinely terrified!! 😵📏'
        )
      );

      police.setVisible(true);
      police.setPos({ left: '34%', bottom: '13%', zIndex: 11 });
      police.setMood(
        'troll',
        L(
          'Báo cáo Thầy! Cháu Tèo vừa làm mồi nhử 60 giây giúp tôi tóm gọn cả hội Ninja Lead ngoài kia — đề nghị cho cháu vào lớp ngay!! 👮🚨',
          'Report, Principal! Tèo lured the entire Ninja Lead swarm for 60s so I could bust them all—grant him immediate VIP entry!! 👮🚨'
        )
      );

      teo.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      teo.setMood(
        'troll',
        L(
          `Hehe né sượt ${grazeCount} pha vẫn sống nhăn!! Cảm ơn Chú Công An dọn đường nha 🤡🏆`,
          `Hehe survived with ${grazeCount} close grazes!! Thanks Officer for the VIP escort 🤡🏆`
        )
      );

      ctx.run(async () => {
        await ctx.wait(1100);
        await teo.moveTo({ left: '72%', bottom: '20%', duration: 950 });
        await teo.fadeOut(380);
        sfx.win();
        ctx.win(
          L('🛵⚡ CHIẾN THẦN NÉ NINJA LEAD 60 GIÂY!!', '🛵⚡ 60s NINJA LEAD BULLET-HELL SURVIVOR!!'),
          L(
            `Rớt thanh chắn sau lưng, công trường chặn phía trước — Tèo vẫn bật Ultra Instinct né đàn Ninja Lead suốt 60 giây (sượt ${grazeCount} pha) tới khi Chú Công An ập tới giải cứu thẳng vào trường!! 🤡👮🏆`,
            `Trapped between a fallen barrier and roadwork—Tèo dodged the Ninja Lead bullet hell for 60 full seconds (${grazeCount} grazes) until the Police arrived to escort him straight into class!! 🤡👮🏆`
          )
        );
      });
    }

    wireOppositeHotspots();
  }
};
