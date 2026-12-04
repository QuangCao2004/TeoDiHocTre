import { createRoadCrossingController, getBackdropMetrics, worldToStage } from '../assets/roadCrossingGame.js';

export const level44 = {
  id: 'level_44',
  category: 'academic',
  title: {
    vi: 'Màn 44: Tô Màu Mặt Trời',
    en: 'Level 44: Paint the Sun'
  },
  hint: {
    vi: 'Trời sáng quá nên Thầy canh gắt! Sang đường mượn sơn tô lại Mặt Trời thử xem ☀️🎨',
    en: 'Way too bright out here! Cross the street to borrow paint and recolor the Sun ☀️🎨'
  },
  hints: [
    {
      vi: 'Thầy chỉ vào lớp khi trời tối! Hãy bấm "⬇️ Băng Qua Đường" (né xe bằng ⬆️ / ⬇️) sang Sửa Xe Chú Tư để mượn 🎨 Bộ Sơn Đủ Màu, rồi băng qua đường quay lại Cổng Trường dùng lên ☀️ Mặt Trời (#sky-sun).',
      en: 'The Principal only leaves the gate when it gets dark! Click "⬇️ Cross the Street" to borrow the 🎨 Color Paint Kit at Uncle Tư\'s Repair Shop, cross back, and use it on the ☀️ Sun (#sky-sun).'
    },
    {
      vi: 'Coi chừng vật lý thiên văn! Mấy màu nóng hơn Mặt Trời (Vàng Trắng, Trắng, Trắng Xanh, Xanh Dương) sẽ gây quá nhiệt → crash BSOD! Tô màu Vàng thì y như cũ nên Thầy bắt đứng ngoài tiếp! Màu Đen sụp thành Hố Đen → BSOD! Xanh Lá / Hồng / Tím / Bạc vô lý quá bị Thầy chửi! Còn màu Cam thì trời chỉ hơi lờ mờ chưa tối hẳn...',
      en: 'Watch the astrophysics! Hotter spectrum colors (Yellow-White, White, Blue-White, Blue) overheat → BSOD! Yellow changes nothing so he keeps you outside! Black collapses into a Blackhole → BSOD! Green / Pink / Purple / Silver are too absurd so he yells! Orange only makes it dim, not dark enough...'
    },
    {
      text: {
        vi: '1) Bấm "⬇️ Băng Qua Đường", né xe sang Vỉa Hè Bên Đường.\n2) Nhặt 🎨 Bộ Sơn Đủ Màu ở Sửa Xe Chú Tư rồi băng qua đường về Cổng Trường.\n3) Chọn 🎨 Bộ Sơn Đủ Màu dùng lên ☀️ Mặt Trời (#sky-sun).\n4) Chọn tô màu 🔴 ĐỎ để trời tối sầm khiến Thầy ngơ ngác tưởng hết giờ!',
        en: '1) Click "⬇️ Cross the Street" and dodge cars onto the Opposite Sidewalk.\n2) Grab the 🎨 Color Paint Kit at Uncle Tư\'s Repair Shop and cross back to the Gate.\n3) Select 🎨 Color Paint Kit and use it on the ☀️ Sun (#sky-sun).\n4) Paint it 🔴 RED to plunge the sky into twilight and confuse The Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.currentScene === 'crossing') {
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ / ⬇️ Né xe qua đường!', '⬆️ / ⬇️ Dodge traffic!') }];
        }
        if (s.paletteOpen) {
          return [{ el: '#m44-color-red', label: ctx.L('4️⃣ Chọn màu 🔴 Đỏ!', '4️⃣ Pick 🔴 Red!') }];
        }
        if (!inv.has('bo_son_mau')) {
          if (s.currentScene !== 'opposite') {
            return [{ el: '#m41-cross-btn', label: ctx.L('1️⃣ Băng qua đường mượn sơn!', '1️⃣ Cross street for paint!') }];
          }
          return [{ el: '#m44-paint-kit', label: ctx.L('2️⃣ Nhặt 🎨 Bộ Sơn Đủ Màu!', '2️⃣ Grab 🎨 Color Paint Kit!') }];
        }
        if (s.currentScene !== 'front') {
          return [{ el: '#m41-cross-btn', label: ctx.L('2️⃣ Mang sơn về Cổng Trường!', '2️⃣ Bring paint back to Gate!') }];
        }
        if (inv.getSelected()?.id !== 'bo_son_mau') {
          return [{ selector: '.tk-inv-slot[data-item-id="bo_son_mau"]', label: ctx.L('3️⃣ Chọn 🎨 Bộ Sơn Đủ Màu', '3️⃣ Select 🎨 Color Paint Kit') }];
        }
        return [{ el: '#sky-sun', label: ctx.L('3️⃣ Tô màu lên Mặt Trời!', '3️⃣ Paint the Sun!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Nắng sớm chói chang nên Thầy tỉnh táo lắm... trừ khi tự nhiên trời tối sầm lại 🗿☀️',
        en: 'Bright morning sun keeps The Principal wide awake... unless the sky suddenly turns pitch dark 🗿☀️'
      }
    },
    teo: {
      left: '11%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Trời sáng quá Thầy canh cổng gắt ghê! Giá mà đổi màu được cái Mặt Trời cho trời tối bớt nhỉ... bên kia đường có tiệm sơn xe kìa ☀️🎨',
        en: 'It\'s so bright out that he\'s watching like a hawk! Wish I could recolor the Sun to dim the sky... that repair shop across the street has paint ☀️🎨'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:30 nắng lên đỉnh rồi Tèo! Còn sớm chán giữa ban ngày, đứng ngoài đó luôn đi em! ☀️📏',
        en: '07:30 and the sun is blazing bright, Tèo! Broad daylight—stay right outside! ☀️📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const repairman = ctx.spawn('repairman', {
      left: '74%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    repairman.setVisible(false);

    let currentScene = 'front'; // 'front' | 'crossing' | 'opposite'
    let tookPaint = false;
    let paletteOpen = false;
    let busTrapped = false;
    let busy = false;

    ctx.state.getHintState = () => ({ currentScene, tookPaint, paletteOpen });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:30 (TRỄ!)', '⏰ 07:30 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 7, 11/04/20XX', 'Sat, 11/04/20XX')
    });

    const crossingCtrl = createRoadCrossingController(ctx);

    // ---------------------------------------------------------------------
    // OVERLAYS: Nút qua đường, Bộ sơn màu, Xe buýt 08 tiền cảnh, Bảng tô màu & BSOD
    // ---------------------------------------------------------------------
    const crossBtn = document.createElement('button');
    crossBtn.id = 'm41-cross-btn';
    crossBtn.type = 'button';
    crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
    ctx.overlay(crossBtn);

    const paintKitEl = document.createElement('div');
    paintKitEl.id = 'm44-paint-kit';
    paintKitEl.setAttribute('role', 'button');
    paintKitEl.setAttribute('aria-label', L('Bộ sơn đủ màu', 'Color paint kit'));
    paintKitEl.title = L('Bộ Sơn Đủ Màu — Bấm để mượn!', 'Color Paint Kit — Click to borrow!');
    paintKitEl.innerHTML = `
      <svg viewBox="0 0 84 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="73" rx="30" ry="5" fill="rgba(15,23,42,0.3)" />
        <!-- Khay gỗ đựng các lọ sơn đủ màu -->
        <rect x="10" y="42" width="64" height="28" rx="5" fill="#d97706" stroke="#0f172a" stroke-width="3" />
        <!-- 4 lọ sơn Đỏ, Vàng, Hồng, Đen -->
        <rect x="15" y="22" width="12" height="24" rx="3" fill="#ef4444" stroke="#0f172a" stroke-width="2.4" />
        <rect x="17" y="16" width="8" height="6" rx="1.5" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
        <rect x="30" y="22" width="12" height="24" rx="3" fill="#facc15" stroke="#0f172a" stroke-width="2.4" />
        <rect x="32" y="16" width="8" height="6" rx="1.5" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
        <rect x="45" y="22" width="12" height="24" rx="3" fill="#f472b6" stroke="#0f172a" stroke-width="2.4" />
        <rect x="47" y="16" width="8" height="6" rx="1.5" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
        <rect x="60" y="22" width="12" height="24" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2.4" />
        <rect x="62" y="16" width="8" height="6" rx="1.5" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
        <!-- Nhãn Sơn Xe -->
        <rect x="20" y="50" width="44" height="14" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="1.8" />
        <text x="42" y="60" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8.5" font-weight="900">SƠN MÀU</text>
      </svg>
    `;
    ctx.overlay(paintKitEl);

    const busFgEl = document.createElement('div');
    busFgEl.id = 'm44-bus-fg';
    busFgEl.innerHTML = `
      <svg viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g id="m44-passing-bus">
          <g stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.85">
            <line x1="654" y1="572" x2="742" y2="572" />
            <line x1="668" y1="606" x2="778" y2="606" />
            <line x1="658" y1="648" x2="730" y2="648" />
          </g>
          <ellipse cx="425" cy="706" rx="235" ry="12" fill="rgba(15,23,42,0.45)" />
          <path d="M196 544 Q196 520 228 520 L634 520 Q652 520 652 538 L652 678 Q652 688 640 688 L204 688 Q192 688 192 676 Z" fill="#0284c7" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <rect x="195" y="616" width="454" height="32" fill="#f8fafc" />
          <rect x="195" y="644" width="454" height="10" fill="#facc15" />
          <rect x="210" y="530" width="136" height="24" rx="4" fill="#0f172a" stroke="#334155" stroke-width="2" />
          <text x="278" y="546" text-anchor="middle" fill="#facc15" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">08 • P. TRỄ HỌC</text>
          <rect x="206" y="560" width="84" height="50" rx="5" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="302" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="396" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="490" y="560" width="82" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="584" y="560" width="54" height="50" rx="4" fill="#bae6fd" stroke="#0f172a" stroke-width="3" />
          <rect x="192" y="656" width="14" height="14" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
          <g stroke="#0f172a" stroke-width="3.5">
            <circle cx="290" cy="686" r="24" fill="#1e293b" />
            <circle cx="290" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
            <circle cx="556" cy="686" r="24" fill="#1e293b" />
            <circle cx="556" cy="686" r="11" fill="#cbd5e1" stroke-width="2.5" />
          </g>
        </g>
      </svg>
    `;
    ctx.overlay(busFgEl);
    const busFgGroup = busFgEl.querySelector('#m44-passing-bus');

    const paletteModalEl = document.createElement('div');
    paletteModalEl.id = 'm44-palette-modal';
    paletteModalEl.innerHTML = `
      <div class="m44-palette-card">
        <div class="m44-palette-header">
          <div class="m44-palette-title">🎨 ${L('CHỌN MÀU TÔ LẠI MẶT TRỜI', 'PICK A COLOR TO PAINT THE SUN')}</div>
          <button type="button" id="m44-palette-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m44-palette-sub">${L('Cầm chổi sơn trên tay rồi! Chọn màu nào để tô lại Mặt Trời đây? ☀️🎨', 'Brush in hand! Which color will you paint the Sun? ☀️🎨')}</div>
        <div class="m44-swatch-grid">
          <button type="button" class="m44-swatch" id="m44-color-pink" data-color="pink">
            <span class="m44-swatch-dot" style="background:#f472b6;"></span>
            <b>${L('Hồng', 'Pink')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-purple" data-color="purple">
            <span class="m44-swatch-dot" style="background:#a855f7;"></span>
            <b>${L('Tím', 'Purple')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-blue" data-color="blue">
            <span class="m44-swatch-dot" style="background:#2563eb;"></span>
            <b>${L('Xanh Dương', 'Blue')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-blue-white" data-color="blue_white">
            <span class="m44-swatch-dot" style="background:#bae6fd;"></span>
            <b>${L('Trắng Xanh', 'Blue-White')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-white" data-color="white">
            <span class="m44-swatch-dot" style="background:#ffffff;"></span>
            <b>${L('Trắng', 'White')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-yellow-white" data-color="yellow_white">
            <span class="m44-swatch-dot" style="background:#fef9c3;"></span>
            <b>${L('Vàng Trắng', 'Yellow-White')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-yellow" data-color="yellow">
            <span class="m44-swatch-dot" style="background:#facc15;"></span>
            <b>${L('Vàng', 'Yellow')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-orange" data-color="orange">
            <span class="m44-swatch-dot" style="background:#f97316;"></span>
            <b>${L('Cam', 'Orange')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-red" data-color="red">
            <span class="m44-swatch-dot" style="background:#dc2626;"></span>
            <b>${L('Đỏ', 'Red')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-green" data-color="green">
            <span class="m44-swatch-dot" style="background:#22c55e;"></span>
            <b>${L('Xanh Lá', 'Green')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-silver" data-color="silver">
            <span class="m44-swatch-dot" style="background:linear-gradient(135deg, #f8fafc 0%, #cbd5e1 45%, #64748b 100%);"></span>
            <b>${L('Bạc', 'Silver')}</b>
          </button>
          <button type="button" class="m44-swatch" id="m44-color-black" data-color="black">
            <span class="m44-swatch-dot" style="background:#020617;"></span>
            <b>${L('Đen', 'Black')}</b>
          </button>
        </div>
      </div>
    `;
    ctx.overlay(paletteModalEl);

    const bsodEl = document.createElement('div');
    bsodEl.id = 'bsod-overlay';
    bsodEl.innerHTML = `
      <div class="bsod-sad">:(</div>
      <div class="bsod-title" id="m44-bsod-title">FATAL ERROR: SOLAR_ENGINE_PANIC!</div>
      <div class="bsod-code" id="m44-bsod-code"></div>
    `;
    ctx.overlay(bsodEl);

    const syncOverlays = () => {
      if (currentScene === 'opposite' && !tookPaint) {
        const p = worldToStage(stageEl, 826, 488);
        paintKitEl.style.left = `${Math.round(p.x)}px`;
        paintKitEl.style.top = `${Math.round(p.y)}px`;
        paintKitEl.style.width = `${Math.round(64 * p.scale)}px`;
        paintKitEl.style.height = `${Math.round(60 * p.scale)}px`;
        paintKitEl.style.display = 'block';
      } else {
        paintKitEl.style.display = 'none';
      }

      if (currentScene === 'opposite') {
        const m = getBackdropMetrics(stageEl);
        busFgEl.style.left = `${Math.round(m.offsetX)}px`;
        busFgEl.style.top = `${Math.round(m.offsetY)}px`;
        busFgEl.style.width = `${Math.round(1280 * m.scale)}px`;
        busFgEl.style.height = `${Math.round(720 * m.scale)}px`;
      } else {
        busFgEl.style.display = 'none';
      }
    };

    ctx.onCleanup(() => {
      paletteModalEl.classList.remove('show');
      bsodEl.classList.remove('show');
      paintKitEl.style.display = 'none';
      busFgEl.style.display = 'none';
      busFgGroup?.classList.remove('bus-in', 'bus-out');
    });

    ctx.on(window, 'resize', syncOverlays);

    // Helper đổi màu SVG #sky-sun và #sky-bg
    const repaintSunSvg = ({ sunCore, sunRing, rayColor, skyColor, haloColor = null }) => {
      const sunGroup = ctx.backdropEl.querySelector('#sky-sun');
      const skyBg = ctx.backdropEl.querySelector('#sky-bg');
      if (skyBg && skyColor) {
        skyBg.setAttribute('fill', skyColor);
      }
      if (!sunGroup) return;
      const circles = sunGroup.querySelectorAll('circle');
      if (circles[0] && haloColor) circles[0].setAttribute('fill', haloColor);
      if (circles[1]) circles[1].setAttribute('fill', sunRing);
      if (circles[2]) {
        circles[2].setAttribute('fill', sunCore);
        circles[2].setAttribute('opacity', '0.9');
      }
      const rayGroup = sunGroup.querySelector('g');
      if (rayGroup) {
        rayGroup.setAttribute('stroke', rayColor);
      }
    };

    // ---------------------------------------------------------------------
    // XỬ LÝ TÔ MÀU MẶT TRỜI:
    // - Quang phổ nóng hơn (Vàng Trắng, Trắng, Trắng Xanh, Xanh Dương) -> BSOD
    // - Vàng -> Mặt Trời vàng sẵn nên không đổi gì -> Thầy bắt đứng ngoài tiếp
    // - Đen -> Hố Đen -> BSOD
    // - Vô lý (Xanh Lá, Hồng, Tím, Bạc) -> Thầy chửi
    // - Cam -> Trời mới hơi lờ mờ chưa tối hẳn -> Thầy vẫn thấy
    // - Đỏ -> Trời tối sầm -> ĐÁP ÁN ĐÚNG!
    // ---------------------------------------------------------------------
    const applySunColor = colorKey => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      busy = true;
      paletteOpen = false;
      paletteModalEl.classList.remove('show');
      crossBtn.style.display = 'none';
      ctx.finish();

      const bsodTitleEl = bsodEl.querySelector('#m44-bsod-title');
      const bsodCodeEl = bsodEl.querySelector('#m44-bsod-code');

      // 1) NHÓM QUANG PHỔ NÓNG HƠN MẶT TRỜI HIỆN TẠI (TỪ VÀNG TRẮNG TRỞ LÊN) => CRASH BSOD!
      const hotSpectrum = {
        yellow_white: {
          sunCore: '#ffffff',
          sunRing: '#fef9c3',
          rayColor: '#fef08a',
          skyColor: '#fef9c3',
          haloColor: '#fef9c3',
          code: 'ERR_SOLAR_OVERHEAT (YELLOW_WHITE_CLASS_F)',
          teoLine: L('CHÓI QUÁ!! Mặt Trời Vàng Trắng nóng gấp rưỡi ban đầu rồi!! Cháy màn hình mất!! 🥵💥', 'TOO BRIGHT!! Yellow-White Sun is way hotter than before!! Screen scorching!! 🥵💥'),
          bsodReason: L('Quang pho Vang Trang nong hon muc Vang quy dinh, gay qua nhiet engine.', 'Yellow-White spectrum burns hotter than Yellow limit, overheating the engine.'),
          loseTitle: L('💥 GAME CRASHED (VÀNG TRẮNG BSOD)!', '💥 GAME CRASHED (YELLOW-WHITE BSOD)!'),
          loseDesc: L('Màu Vàng Trắng thuộc lớp quang phổ nóng hơn màu Vàng — vượt mức quy định làm cháy GPU và BSOD ngay lập tức 🤡🔥', 'Yellow-White sits hotter than Yellow on the stellar spectrum—overheated the GPU straight to BSOD 🤡🔥')
        },
        white: {
          sunCore: '#ffffff',
          sunRing: '#f8fafc',
          rayColor: '#ffffff',
          skyColor: '#ffffff',
          haloColor: '#ffffff',
          code: 'ERR_SOLAR_OVERHEAT (WHITE_CLASS_A)',
          teoLine: L('TRẮNG XÓA LUÔN RỒI!! Nóng cháy cả điểm ảnh rồi thầy ơi!! 😵💥', 'EVERYTHING TURNED BLINDING WHITE!! Pixels are literally melting!! 😵💥'),
          bsodReason: L('Mat Troi mau Trang dat nguong buc xa qua tai cua TrollKit.', 'White Sun hit critical thermal radiation in TrollKit.'),
          loseTitle: L('💥 GAME CRASHED (TRẮNG CHÓI BSOD)!', '💥 GAME CRASHED (WHITE OVERHEAT BSOD)!'),
          loseDesc: L('Trong quang phổ, màu Trắng nóng hơn nhiều so với màu Vàng — làm trắng xóa toàn bộ engine và BSOD 🤡⚡', 'In stellar physics, White burns far hotter than Yellow—bleached the engine into BSOD 🤡⚡')
        },
        blue_white: {
          sunCore: '#f0f9ff',
          sunRing: '#bae6fd',
          rayColor: '#7dd3fc',
          skyColor: '#e0f2fe',
          haloColor: '#bae6fd',
          code: 'ERR_SOLAR_OVERHEAT (BLUE_WHITE_CLASS_B)',
          teoLine: L('ÁÁÁ SAO TRẮNG XANH!! Nhiệt độ bùng nổ làm sập hệ thống rồi!! 🥶🔥', 'AAAHHH BLUE-WHITE STAR!! Thermal spike crashing the system!! 🥶🔥'),
          bsodReason: L('Quang pho Trang Xanh phat nhiet cuc cao lam tran bo nho do hoa.', 'Blue-White spectrum emitted extreme heat and overflowed the graphics pipeline.'),
          loseTitle: L('💥 GAME CRASHED (TRẮNG XANH BSOD)!', '💥 GAME CRASHED (BLUE-WHITE BSOD)!'),
          loseDesc: L('Màu Trắng Xanh nằm gần đỉnh bảng quang phổ nóng — vừa tô xong là sập nguồn BSOD ngay lập tức 🤡⚡', 'Blue-White sits near the peak of stellar heat—one brushstroke caused an instant BSOD 🤡⚡')
        },
        blue: {
          sunCore: '#e0f2fe',
          sunRing: '#38bdf8',
          rayColor: '#2563eb',
          skyColor: '#bae6fd',
          haloColor: '#38bdf8',
          code: 'ERR_SOLAR_OVERHEAT (BLUE_HYPERGIANT_CLASS_O)',
          teoLine: L('MẶT TRỜI XANH DƯƠNG!! Nóng nhất vũ trụ rồi, bay màu toàn bộ game luôn!! 🔥🔵', 'BLUE HYPERGIANT SUN!! Hottest star in the universe—game engine evaporating!! 🔥🔵'),
          bsodReason: L('Mat Troi Xanh Duong dat dinh quang pho nong nhat, gay sup he dieu hanh.', 'Blue Hypergiant hit peak stellar temperature and crashed the OS.'),
          loseTitle: L('💥 GAME CRASHED (XANH DƯƠNG BSOD)!', '💥 GAME CRASHED (BLUE HYPERGIANT BSOD)!'),
          loseDesc: L('Sao Xanh Dương đứng đầu bảng quang phổ nóng nhất vũ trụ — bốc hơi cả cổng trường thành màn hình xanh BSOD 🤡🔵', 'Blue stars top the heat spectrum in astrophysics—vaporized the school gate right into a BSOD 🤡🔵')
        }
      };

      if (hotSpectrum[colorKey]) {
        const heatCfg = hotSpectrum[colorKey];
        sfx.zap();
        repaintSunSvg(heatCfg);
        ctx.backdropEl.querySelector('#sky-sun')?.classList.add('m44-sun-overheat');
        teo.setMood('panic', heatCfg.teoLine);
        principal.setMood('dizzy', L('Á NÓNG CHẢY THƯỚC GỖ RỒI!! 🔥', 'MY WOODEN RULER IS MELTING!! 🔥'));

        if (bsodTitleEl) bsodTitleEl.textContent = 'FATAL ERROR: SOLAR_THERMAL_OVERLOAD';
        if (bsodCodeEl) {
          bsodCodeEl.innerHTML = `Error Code: ${heatCfg.code}<br>Module: TrollKit_SkyRenderer.js<br>${heatCfg.bsodReason}`;
        }

        ctx.run(async () => {
          await ctx.shakeStage(460);
          await ctx.wait(650);
          bsodEl.classList.add('show');
          ctx.lose(heatCfg.loseTitle, heatCfg.loseDesc);
        });
        return;
      }

      // 2) TÔ MÀU ĐEN -> SỤP THÀNH HỐ ĐEN (BLACKHOLE) -> CRASH BSOD!
      if (colorKey === 'black') {
        sfx.zap();
        repaintSunSvg({
          sunCore: '#020617',
          sunRing: '#0f172a',
          rayColor: '#6366f1',
          skyColor: '#0f172a',
          haloColor: '#4f46e5'
        });
        ctx.backdropEl.querySelector('#sky-sun')?.classList.add('m44-sun-overheat');
        teo.setMood('panic', L('ỦA KHOAN?! TÔ ĐEN THUI XONG MẶT TRỜI SỤP THÀNH HỐ ĐEN HÚT BAY GAME RỒI!! 😱🕳️', 'WAIT A SEC?! PAINTING IT BLACK COLLAPSED THE SUN INTO A BLACK HOLE!! 😱🕳️'));
        principal.setMood('dizzy', L('CÁI GÌ ĐANG HÚT THẦY LÊN TRỜI VẬY?! 🕳️', 'WHAT IS SUCKING ME INTO THE SKY?! 🕳️'));

        if (bsodTitleEl) bsodTitleEl.textContent = 'FATAL ERROR: SOLAR_COLLAPSED_INTO_BLACKHOLE';
        if (bsodCodeEl) {
          bsodCodeEl.innerHTML = `Error Code: ERR_BLACKHOLE_SINGULARITY (ALBEDO = 0.00)<br>Module: TrollKit_Astrophysics.js<br>${L('Reason: Mat Troi bi to den kit da sup thanh Ho Den hut bay toan bo DOM va CSS.', 'Reason: Pitch-black Sun collapsed into a Blackhole and devoured the entire DOM.')}`;
        }

        ctx.run(async () => {
          await ctx.shakeStage(480);
          await ctx.wait(700);
          bsodEl.classList.add('show');
          ctx.lose(
            L('🕳️ GAME CRASHED (HỐ ĐEN BSOD)!', '🕳️ GAME CRASHED (BLACKHOLE BSOD)!'),
            L('Tô Mặt Trời màu đen thui làm nó sập thẳng thành Hố Đen vũ trụ hút sập cả engine BSOD luôn 🤡🕳️', 'Painting the Sun pitch black collapsed it into a cosmic Black Hole that swallowed the game into BSOD 🤡🕳️')
          );
        });
        return;
      }

      // 3) NHÓM MÀU VÔ LÝ (Xanh Lá, Hồng, Tím, Bạc) -> THẦY CHỬI!
      const absurdColors = {
        green: {
          sunCore: '#bbf7d0',
          sunRing: '#22c55e',
          rayColor: '#16a34a',
          skyColor: '#dcfce7',
          haloColor: '#86efac',
          teoLine: L('Mặt Trời xanh lá thân thiện với môi trường chưa thầy ơi 🟢🌿', 'Look how eco-friendly this green Sun is, Principal! 🟢🌿'),
          priLine: L('MẶT TRỜI MÀU XANH LÁ CÂY HẢ?! NHÌN NHƯ CỤC BỘT ĐẬU XANH BAY LƠ LỬNG VẬY?! VÔ LÝ HẾT SỨC!! CÚT!! 🤬🟢', 'A BRIGHT GREEN SUN?! IT LOOKS LIKE A FLOATING LIME CANDY!! COMPLETE NONSENSE!! GET OUT!! 🤬🟢'),
          loseTitle: L('🟢 MÀU VÔ LÝ QUÁ THẦY CHỬI!', '🟢 ABSURD COLOR — PRINCIPAL EXPLODED!'),
          loseDesc: L('Tô Mặt Trời thành màu xanh lá cây trông vô lý hết sức chịu đựng — bị Thầy Hiệu Trưởng chửi cho một trận rồi đuổi thẳng cổ 🤡🟢', 'Painting the Sun bright green was way too absurd—The Principal roasted you and kicked you out 🤡🟢')
        },
        pink: {
          sunCore: '#fbcfe8',
          sunRing: '#f472b6',
          rayColor: '#ec4899',
          skyColor: '#fce7f3',
          haloColor: '#f9a8d4',
          teoLine: L('Mặt Trời màu hồng cánh sen cute phô mai que chưa thầy ơi 🩷✨', 'Isn\'t my bubblegum-pink Sun super kawaii, Principal? 🩷✨'),
          priLine: L('CÁI QUÁI GÌ THẾ NÀY?! MẶT TRỜI MÀU HỒNG CÁNH SEN À?! TÔ MÀU VÔ LÝ HẾT SỨC CHỊU ĐỰNG!! CÚT VỀ NHÀ NGAY!! 🤬🌸', 'WHAT ON EARTH IS THIS?! A BUBBLEGUM PINK SUN?! THAT MAKES ZERO SENSE!! GO STRAIGHT HOME!! 🤬🌸'),
          loseTitle: L('🩷 MÀU VÔ LÝ QUÁ THẦY CHỬI!', '🩷 TOO ABSURD — PRINCIPAL EXPLODED!'),
          loseDesc: L('Ai đời tô Mặt Trời thành màu hồng cánh sen bao giờ — Thầy Hiệu Trưởng cạn lời chửi cho một trận rồi đuổi thẳng cổ 🤡🌸', 'Who paints the Sun bubblegum pink?! The Principal snapped at the sheer absurdity and kicked you out 🤡🌸')
        },
        purple: {
          sunCore: '#e9d5ff',
          sunRing: '#a855f7',
          rayColor: '#9333ea',
          skyColor: '#f3e8ff',
          haloColor: '#c084fc',
          teoLine: L('Mặt Trời tím mộng mơ chuẩn vibe ngôn tình chưa thầy ơi 🟣💜', 'Check out this dreamy purple aesthetic Sun, sir! 🟣💜'),
          priLine: L('TÍM RỊM MỘNG MƠ CÁI ĐẦU EM ẤY!! MẶT TRỜI ĐÂU PHẢI CỤC KHOAI MÔN ĐÂU MÀ TÔ TÍM?! VỀ NHÀ NGAY!! 🤬🟣', 'DREAMY PURPLE MY FOOT!! THE SUN IS NOT A GIANT TARO BALL!! GO HOME RIGHT NOW!! 🤬🟣'),
          loseTitle: L('🟣 MÀU VÔ LÝ QUÁ THẦY CHỬI!', '🟣 ABSURD COLOR — PRINCIPAL EXPLODED!'),
          loseDesc: L('Tô Mặt Trời tím rịm như củ khoai môn — Thầy Hiệu Trưởng chịu hết nổi sự vô lý nên chửi té tát rồi đuổi về 🤡🟣', 'Painted the Sun taro-purple—The Principal couldn\'t handle the absurdity and chased you home 🤡🟣')
        },
        silver: {
          sunCore: '#ffffff',
          sunRing: '#cbd5e1',
          rayColor: '#94a3b8',
          skyColor: '#e2e8f0',
          haloColor: '#f1f5f9',
          sparkle: true,
          teoLine: L('Mặt Trời màu Bạc lấp lánh bling bling sang chảnh chưa thầy ơi 🪩✨', 'Check out this shiny bling-bling Silver Sun, Principal! 🪩✨'),
          priLine: L('MẶT TRỜI MÀU BẠC LẤP LÁNH NHƯ QUẢ CẦU DISCO À?! THẦY ĐANG CANH CỔNG CHỨ ĐÂU PHẢI SÀN NHẢY?! VÔ LÝ HẾT SỨC!! CÚT!! 🤬🪩', 'A GLITTERING SILVER SUN LIKE A GIANT DISCO BALL?! THIS IS A SCHOOL GATE NOT A NIGHTCLUB!! UTTER NONSENSE!! GET OUT!! 🤬🪩'),
          loseTitle: L('🪩 MÀU BẠC LẤP LÁNH VÔ LÝ QUÁ THẦY CHỬI!', '🪩 TOO BLING & ABSURD — PRINCIPAL EXPLODED!'),
          loseDesc: L('Tô Mặt Trời thành quả cầu bạc lấp lánh chói lòa quá vô lý — Thầy Hiệu Trưởng chửi cho một trận rồi đuổi thẳng cổ 🤡🪩', 'Painting the Sun a glittering disco-silver sphere was way too absurd—The Principal roasted you and kicked you out 🤡🪩')
        }
      };

      if (absurdColors[colorKey]) {
        const ab = absurdColors[colorKey];
        sfx.blip();
        repaintSunSvg(ab);
        if (ab.sparkle) {
          ctx.backdropEl.querySelector('#sky-sun')?.classList.add('m44-sun-sparkle');
        }
        teo.setMood('troll', ab.teoLine);

        ctx.run(async () => {
          await ctx.wait(900);
          principal.setMood('rage', ab.priLine);
          teo.setMood('cry', L('Ủa nhìn cũng nghệ thuật mà thầy ơi 😭🎨', 'Wait I thought it looked pretty artistic though 😭🎨'));
          await ctx.shakeStage(300);
          await ctx.wait(1100);
          ctx.lose(ab.loseTitle, ab.loseDesc);
        });
        return;
      }

      // 4) TÔ MÀU VÀNG -> MẶT TRỜI VÀNG SẴN RỒI NÊN KHÔNG ĐỔI GÌ -> THẦY BẮT ĐỨNG NGOÀI TIẾP!
      if (colorKey === 'yellow') {
        sfx.blip();
        teo.setMood('confused', L('Tô màu 🟡 Vàng... ủa Mặt Trời vốn vàng sẵn rồi nên chả khác gì hết trơn á?! 🤡☀️', 'Painted it 🟡 Yellow... wait the Sun was ALREADY yellow so literally nothing changed?! 🤡☀️'));

        ctx.run(async () => {
          await ctx.wait(950);
          principal.setMood(
            'strict',
            L('Em tô cái gì vậy Tèo? Mặt Trời vẫn vàng rực sáng trưng kia kìa!! Đứng ngoài tiếp đi em!! 📏☀️', 'What did you even paint, Tèo? The Sun is STILL bright yellow and blazing!! Keep standing outside!! 📏☀️')
          );
          teo.setMood('cry', L('Quên mất Mặt Trời màu vàng sẵn rồi huhu 😭🟡', 'Forgot the Sun is already yellow huhu 😭🟡'));
          await ctx.wait(1150);
          ctx.lose(
            L('🟡 VẪN NHƯ CŨ — THẦY BẮT ĐỨNG NGOÀI TIẾP!', '🟡 NOTHING CHANGED — STILL STUCK OUTSIDE!'),
            L('Mặt Trời vốn màu Vàng sẵn rồi nên tô lại màu Vàng chẳng đổi gì cả — trời vẫn sáng trưng và Thầy lại bắt đứng ngoài tiếp 🤡☀️', 'The Sun is already yellow, so painting it yellow changed nothing—still broad daylight and you\'re stuck outside 🤡☀️')
          );
        });
        return;
      }

      // 4) TÔ MÀU CAM -> CHỈ HƠI LỜ MỜ CHƯA TỐI HẲN -> THẦY VẪN THẤY RÕ!
      if (colorKey === 'orange') {
        sfx.blip();
        repaintSunSvg({
          sunCore: '#fdba74',
          sunRing: '#f97316',
          rayColor: '#ea580c',
          skyColor: '#fed7aa',
          haloColor: '#fb923c'
        });
        teo.setMood('troll', L('Tô màu 🟠 Cam hoàng hôn rồi nè... chắc tối đủ để lén vô cổng rồi hihi 🤡', 'Painted it 🟠 Sunset Orange... surely it\'s dark enough to sneak past now hehe 🤡'));

        ctx.run(async () => {
          await ctx.wait(950);
          principal.setMood(
            'strict',
            L('Trời mới hơi cam lờ mờ chiều tà chứ đã tối hẳn đâu?! Mắt thầy vẫn thấy em đứng lù lù kia kìa Tèo!! 📏🟠', 'It\'s barely dim twilight orange, nowhere near dark enough!! I can still see you standing right there, Tèo!! 📏🟠')
          );
          teo.setMood('cry', L('Á còn lờ mờ quá chưa tối hẳn mất tiêu 😭🟠', 'Aww it\'s still too dim-lit, not dark enough 😭🟠'));
          await ctx.wait(1150);
          ctx.lose(
            L('🟠 MỚI HƠI LỜ MỜ CHƯA TỐI HẲN!', '🟠 ONLY DIM — NOT DARK ENOUGH!'),
            L('Mặt Trời màu Cam chỉ làm bầu trời hơi lờ mờ thôi chứ chưa đủ tối để lừa Thầy — cần màu nguội và tối sầm hơn nữa cơ 🤡🟠', 'Orange only dimmed the sky slightly—still bright enough for The Principal to spot you; you need an even cooler, darker red 🤡🟠')
          );
        });
        return;
      }

      // 4) ĐÁP ÁN ĐÚNG: TÔ MÀU ĐỎ -> TRỜI TỐI SẦM -> THẦY LÚ TƯỞNG ĐÊM/CHIỀU MUỘN!
      sfx.combine();
      repaintSunSvg({
        sunCore: '#ef4444',
        sunRing: '#b91c1c',
        rayColor: '#991b1b',
        skyColor: '#1e1b4b',
        haloColor: '#7f1d1d'
      });
      teo.setMood(
        'troll',
        L('Tô màu 🔴 Đỏ thẫm thành Sao Lùn Đỏ hoàng hôn — trời tối om luôn rồi nè thầy ơi 🤡🔴🌃', 'Painted it 🔴 Crimson Red like a dying sunset—look how dark the sky got, sir! 🤡🔴🌃')
      );

      ctx.run(async () => {
        await ctx.wait(1100);
        principal.setMood(
          'dizzy',
          L('Ủa... KHOAN ĐÃ?! Sao tự nhiên trời tối dữ vậy?! Mới 7h30 sáng mà mặt trời đỏ quạch như 6h30 tối rồi hả?! Hay chưa tới giờ học?! 🤔🌃', 'Wait... HOLD ON?! Why did it suddenly get so dark?! It\'s 7:30 AM yet the sun is deep red like 6:30 PM?! Did class already end or hasn\'t started yet?! 🤔🌃')
        );
        await ctx.wait(1400);

        principal.say(L('Thôi tối hù rồi, để thầy vô phòng kiểm tra lại cầu dao điện với đồng hồ trường cái đã... 🏮', 'Too dark out here—let me head inside to check the breaker and school clock... 🏮'));
        ctx.scene.setState('gateOpen', true);
        await principal.moveTo({ left: '78%', duration: 950 });
        await principal.fadeOut(450);

        teo.say(L('Trời tối rồi em vô lớp trước đây thầy ơiii 🤡💨', 'Nighty night sir, sneaking right into class 🤡💨'));
        await teo.moveTo({ left: '76%', duration: 1450 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(500);

        ctx.win(
          L('🔴 QUA MÀN 44!', '🔴 LEVEL 44 CLEARED!'),
          L(
            'Tô Mặt Trời màu 🔴 Đỏ (nguội hơn vàng/trắng/xanh, không đen thành hố đen, cũng không hồng vô lý) khiến bầu trời tối sầm như chạng vạng — Thầy Hiệu Trưởng lú luôn: "Ủa sao tối dữ vậy?!" 🤡🌃',
            'Painting the Sun 🔴 Red avoided both thermal BSOD (>= Yellow) and Blackhole BSOD (Black), plunging the sky into dusk—leaving The Principal baffled at how dark it got 🤡🌃'
          )
        );
      });
    };

    paletteModalEl.querySelectorAll('.m44-swatch').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        applySunColor(btn.dataset.color);
      });
    });

    ctx.on(paletteModalEl.querySelector('#m44-palette-close'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      paletteOpen = false;
      paletteModalEl.classList.remove('show');
    });

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CÁC NHÂN VẬT
    // ---------------------------------------------------------------------
    const guardLines = [
      L('Mặt trời trên góc trái sáng chói quá nên Thầy không chịu nghỉ... bên kia đường tiệm Chú Tư có bộ sơn màu đó 🗿🎨', 'That sun in the top-left keeps him alert... Uncle Tư\'s shop across the street has paint 🗿🎨'),
      L('Nghe bảo tô mấy màu nóng rực hơn Mặt Trời sẵn có là sập game BSOD, tô Đen thì thành Hố Đen luôn đó...', 'Heard colors hotter than our Sun crash into a BSOD, and Black makes a Black Hole...')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    const repairmanLines = [
      L('Chú mới pha xong 🎨 Bộ Sơn Đủ Màu ở kia kìa! Cháu cứ lấy xài tự nhiên — nhớ đừng tô Mặt Trời màu nào nóng quá mức quy định kẻo cháy máy nha 🤡🎨', 'Just finished mixing that 🎨 Color Paint Kit over there! Borrow it freely—just don\'t paint the Sun too hot or you\'ll fry the engine 🤡🎨'),
      L('Tô màu Đen cũng thành Hố Đen đó, còn mấy màu xanh lá, hồng, tím hay bạc lấp lánh chắc ông Hiệu Trưởng chửi banh xác 😂', 'Black turns it into a Blackhole too, and green, pink, purple, or glittery silver will make The Principal lose his mind 😂')
    ];
    let repairmanIdx = 0;
    repairman.onClick(
      () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busy) return;
        repairman.say(repairmanLines[repairmanIdx]);
        repairmanIdx = (repairmanIdx + 1) % repairmanLines.length;
      },
      { allowWithItem: true }
    );

    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      principal.setMood('rage', L('Ban ngày ban mặt mà đi trễ còn đứng nhìn thầy?! Về nhà ngay!! 📏', 'Broad daylight and strolling in late?! Go straight home!! 📏'));
      teo.setMood('cry', L('Thầy ơi cho em vô đi mà 😭', 'Please let me in, sir 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('☀️ TRỜI CÒN SÁNG TRƯNG!', '☀️ BROAD DAYLIGHT!'),
          L('Ban ngày sáng rực Thầy tỉnh như sáo — phải sang đường mượn sơn về đổi màu Mặt Trời làm trời tối đi đã 🤡', 'He\'s wide awake in broad daylight—borrow paint across the street to dim the Sun first 🤡')
        );
      });
    });

    principal.onUse(
      'bo_son_mau',
      () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
        ctx.finish();
        sfx.zap();
        principal.setMood('rage', L('ĐỊNH TÔ MÀU LÊN ĐẦU HÓI CỦA THẦY À?! KỶ LUẬT NGAY!! 🤬🎨', 'TRYING TO PAINT MY BALD HEAD?! INSTANT DETENTION!! 🤬🎨'));
        teo.setMood('panic', L('Á em chỉ định chấm thử màu thôi mà thầy ơi!! 😱', 'Ack I was just testing the shade, sir!! 😱'));
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            L('🎨 TÔ NHẦM ĐẦU HIỆU TRƯỞNG!', '🎨 WRONG CANVAS: HIS BALD HEAD!'),
            L('Sơn này để tô ☀️ Mặt Trời trên bầu trời chứ không phải tô lên đầu hói Thầy Hiệu Trưởng đâu Tèo ơi 🤡', 'That paint is for the ☀️ Sun in the sky, NOT The Principal\'s shiny scalp 🤡')
          );
        });
      },
      { consume: false }
    );

    teo.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (currentScene === 'front') {
          teo.say(
            inventory.has('bo_son_mau')
              ? L('Có 🎨 Bộ Sơn Đủ Màu rồi! Chọn trong túi rồi bấm thẳng lên ☀️ Mặt Trời ở góc trên bên trái kìa!', 'Got 🎨 Color Paint Kit! Select it and click the ☀️ Sun at the top-left!')
              : L('Bấm "⬇️ Băng Qua Đường" sang Sửa Xe Chú Tư mượn bộ sơn về tô lại Mặt Trời thử xem!', 'Click "⬇️ Cross the Street" to borrow paint from Uncle Tư\'s Repair Shop!')
          );
        } else if (currentScene === 'opposite') {
          teo.say(
            inventory.has('bo_son_mau')
              ? L('Mượn được sơn rồi! Bấm "⬆️ Băng Qua Đường Về Trường" nhanh thôi! 🏃', 'Got the paint kit! Click "⬆️ Cross Back to School" now! 🏃')
              : L('Nhặt 🎨 Bộ Sơn Đủ Màu ngay cạnh Chú Tư kìa! 🎨', 'Pick up the 🎨 Color Paint Kit right next to Uncle Tư! 🎨')
          );
        }
      },
      { allowWithItem: true }
    );

    // ---------------------------------------------------------------------
    // CẢNH 1: CỔNG TRƯỚC (school_front)
    // ---------------------------------------------------------------------
    const triggerGateTrap = () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng vẫn giật 220V!! ⚡', 'Ow ow the gate is STILL 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ CỔNG VẪN 220V!', '⚡ STILL 220V!'),
          L('Đừng sờ cổng điện nữa Tèo ơi, lo xử lý cái Mặt Trời trên cao kia kìa 🤡', 'Stop touching the electric gate—deal with that bright Sun up there 🤡')
        );
      });
    };

    const wireFrontScene = () => {
      currentScene = 'front';
      ctx.setScene('school_front');
      ctx.scene.setState('gateOpen', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(true);
      principal.setVisible(true);
      repairman.setVisible(false);
      teo.setVisible(true);
      teo.setPos({ left: '11%', bottom: '13%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬇️ Băng Qua Đường', '⬇️ Cross the Street');
      syncOverlays();

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: false });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: false });

      const sunSpot = ctx.scene.hotspot('#sky-sun');
      sunSpot.onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return;
          if (!inventory.has('bo_son_mau')) {
            teo.say(L('Mặt Trời sáng chói quá! Phải sang đường mượn 🎨 Bộ Sơn Đủ Màu của Chú Tư về mới tô lại được ☀️', 'The Sun is way too bright! Need to cross the street and borrow Uncle Tư\'s 🎨 Paint Kit first ☀️'));
            return;
          }
          sfx.click();
          paletteOpen = true;
          paletteModalEl.classList.add('show');
        },
        { allowWithItem: false }
      );

      sunSpot.onUse(
        'bo_son_mau',
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
          sfx.click();
          paletteOpen = true;
          paletteModalEl.classList.add('show');
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#rules-board').onClick(() => {
        teo.say(L('Nội quy: "Giờ học ban ngày nghiêm cấm đi trễ!"... thế nếu trời tối thì sao nhỉ 🤡🌙', 'Rulebook: "No late entry during daytime!"... what if it turns dark though 🤡🌙'));
      });
      ctx.scene.hotspot('#trash-can').onClick(() => {
        teo.say(L('Thùng rác sạch bóng, không có hộp sơn nào đâu!', 'Trash can is spotless—no paint in here!'));
      });
    };

    // ---------------------------------------------------------------------
    // CẢNH 2: VỈA HÈ BÊN ĐƯỜNG (opposite_street)
    // ---------------------------------------------------------------------
    const wireOppositeScene = () => {
      currentScene = 'opposite';
      ctx.setScene('opposite_street');
      ctx.scene.setState('busArriving', false);
      inventory.setVisible(true);
      crossingCtrl.hideUI();

      guard.setVisible(false);
      principal.setVisible(false);
      repairman.setVisible(true);
      teo.setVisible(true);
      teo.setPos({ left: '44%', bottom: '12%', zIndex: 10 });

      crossBtn.style.display = 'inline-flex';
      crossBtn.textContent = L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School');
      syncOverlays();

      const triggerBusTrap = () => {
        if (currentScene !== 'opposite' || ctx.isFinished() || busTrapped || busy) return;
        busTrapped = true;
        ctx.finish();
        crossBtn.style.display = 'none';
        sfx.clock();
        const bgBus = ctx.backdropEl.querySelector('#passing-bus');
        if (bgBus) bgBus.style.display = 'none';
        ctx.scene.setState('busArriving', true);
        busFgEl.style.display = 'block';
        busFgGroup?.classList.remove('bus-out');
        void busFgEl.offsetWidth;
        busFgGroup?.classList.add('bus-in');
        teo.setMood('troll', L('Xe buýt 08 tới kìa! Lên xe ngồi máy lạnh cho mát 🚌🤡', 'Bus 08 is here! Hopping in for the sweet AC 🚌🤡'));

        ctx.run(async () => {
          await ctx.wait(750);
          await teo.moveTo({ left: '24%', bottom: '13%', duration: 600 });
          await teo.fadeOut(220);
          busFgGroup?.classList.add('bus-out');
          await ctx.wait(700);
          ctx.lose(
            L('🚌 LÊN NHẦM TUYẾN 08: P. NGỦ NƯỚNG!', '🚌 BOARDED BUS 08 TO SLEEPY WARD!'),
            L('Quên tô Mặt Trời mà leo thẳng lên tuyến 08 đi một chiều về P. Ngủ Nướng luôn rồi 🤡', 'Forgot about painting the Sun and took a one-way trip to Sleepy Ward 🤡')
          );
        });
      };

      ctx.scene.hotspot('#bus-stop-pole').onClick(triggerBusTrap, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(triggerBusTrap, { allowWithItem: true });
      ctx.scene.hotspot('#repair-a-sign').onClick(
        () => teo.say(L('Vá ép 5k, bơm hơi miễn phí nếu vui — bấm vào bộ sơn màu cạnh Chú Tư kìa!', '5k tire patch, free air if cheerful—grab that paint kit beside Uncle Tư!')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#oil-spill').onClick(
        () => teo.say(L('Vũng nhớt đen bóng — né ra kẻo trượt té 🛢️', 'Slippery oil puddle—watch out 🛢️')),
        { allowWithItem: true }
      );
    };

    ctx.on(paintKitEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'opposite' || ctx.isFinished() || tookPaint || busy) return;
      tookPaint = true;
      paintKitEl.style.display = 'none';
      inventory.add({
        id: 'bo_son_mau',
        name: L('Bộ Sơn Đủ Màu', 'Color Paint Kit'),
        icon: '🎨',
        desc: L('Bộ sơn đủ màu của Chú Tư — chọn đúng màu tô lên Mặt Trời để làm trời tối mà không sập game!', 'Uncle Tư\'s multicolor paint kit—pick the right color for the Sun without crashing reality!')
      });
      teo.setMood(
        'troll',
        L('Mượn được 🎨 Bộ Sơn Đủ Màu rồi! Băng qua đường về trường tô lại Mặt Trời thôi 🤡', 'Borrowed the 🎨 Color Paint Kit! Back across the street to recolor the Sun 🤡')
      );
      repairman.setMood('troll', L('Nhớ đừng tô màu nóng quá mức hay màu đen, cũng đừng chọn mấy màu vô lý như bạc lấp lánh nha cháu 🤡', 'Remember: nothing too hot, not Black, and no absurd glitter-silver nonsense, kiddo 🤡'));
    });

    // ---------------------------------------------------------------------
    // CẢNH 3: MINIGAME BĂNG QUA ĐƯỜNG (road_crossing)
    // ---------------------------------------------------------------------
    const startRoadCrossing = direction => {
      if (busy) return;
      crossingCtrl.start({
        direction,
        carryingSpray: tookPaint,
        onBeforeStart: () => {
          currentScene = 'crossing';
          crossBtn.blur?.();
          crossBtn.style.display = 'none';
          paintKitEl.style.display = 'none';
          busFgEl.style.display = 'none';
          inventory.setVisible(false);

          guard.setVisible(false);
          principal.setVisible(false);
          repairman.setVisible(false);
          teo.setVisible(false);
        },
        onBack: dir => {
          if (dir === 'to_opposite') {
            wireFrontScene();
            teo.setMood('confused', L('Quay lại kiểm tra cổng trường xíu đã! 🏃', 'Back to check the School Gate for a sec! 🏃'));
          } else {
            wireOppositeScene();
            teo.setMood(
              tookPaint ? 'troll' : 'confused',
              tookPaint
                ? L('Quay lại Vỉa Hè Bên Đường xíu rồi về sau! 🏃', 'Popping back to the Opposite Sidewalk for a sec! 🏃')
                : L('Quay lại Vỉa Hè Bên Đường mượn bộ sơn đã! 🎨', 'Back on the Opposite Sidewalk to borrow the paint kit! 🎨')
            );
          }
        },
        onSuccess: dir => {
          if (dir === 'to_opposite') {
            wireOppositeScene();
            if (inventory.has('bo_son_mau')) {
              teo.setMood('troll', L('Có sẵn 🎨 Bộ Sơn Đủ Màu rồi, quay về trường tô Mặt Trời thôi! 🤡', 'Already got the 🎨 Paint Kit—let\'s head back and paint the Sun! 🤡'));
            } else {
              teo.setMood('confused', L('Sang tới tiệm Sửa Xe Chú Tư rồi! Mượn 🎨 Bộ Sơn Đủ Màu ngay thôi!', 'Made it to Uncle Tư\'s Repair Shop! Borrow that 🎨 Color Paint Kit!'));
            }
          } else {
            wireFrontScene();
            if (inventory.has('bo_son_mau')) {
              teo.setMood('troll', L('Mang 🎨 Bộ Sơn Đủ Màu về rồi! Bấm lên ☀️ Mặt Trời chọn màu tô ngay thôi 🤡', 'Back with 🎨 Color Paint Kit! Select it and click the ☀️ Sun to recolor it 🤡'));
            } else {
              teo.setMood('confused', L('Về tới Cổng Trường rồi... ủa khoan quên mượn 🎨 Bộ Sơn bên tiệm Chú Tư mất tiêu!! 🤦', 'Back at the Gate... wait, I forgot to borrow the 🎨 Paint Kit at Uncle Tư\'s!! 🤦'));
            }
          }
        }
      });
    };

    ctx.on(crossBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy || crossingCtrl.isActive()) return;
      sfx.click();
      if (currentScene === 'front') {
        startRoadCrossing('to_opposite');
      } else if (currentScene === 'opposite') {
        startRoadCrossing('to_front');
      }
    });

    wireFrontScene();
  }
};
