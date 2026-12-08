import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createModal, createSceneSwitchBtn } from '../../shared/ui.js';

export const level53 = {
  id: 'level_53',
  styles: [new URL('./level53.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 53: Nắng Đẹp Quá Thầy Ơi!',
    en: 'Level 53: Too Sunny to Skip!'
  },
  hint: {
    vi: 'Trời nắng đẹp quá nên Thầy đứng canh tới trưa luôn! Giá mà đổi được thời tiết nhỉ... ☀️🤡',
    en: 'Weather is so nice The Principal might camp the gate till noon! If only we could change it... ☀️🤡'
  },
  hints: [
    {
      vi: 'Ở Phố Cổng Trường, Cô Sử - Địa (Chủ nhiệm của Tèo) đang đứng trước Tiệm Photo Cô Ba — tuyệt đối KHÔNG bấm thẳng vào cô kẻo bị tóm tại chỗ! Hãy thử bấm vào Bác Bảo Vệ ở Cổng Trước xem bác có đồ gì cho mượn để dụ cô sang Quán Net không.',
      en: 'On School Street, your Homeroom History-Geo Teacher is standing by the Photo Shop—do NOT click her or you\'re busted! Try clicking the Security Guard at the Front Gate to see if he\'ll lend you something noisy to lure her toward the Cyber Cafe.'
    },
    {
      vi: '1) Bấm vào Bác Bảo Vệ ở Cổng Trước để mượn 📢 Loa Tay Mini.\n2) Sang "⬅️ Phố Cổng Trường", dùng Loa lên Cửa Kính Quán Net (#net-glass-door) để dụ Cô Chủ Nhiệm chạy sang Quán Net.\n3) Nhặt 🌍 Quả Địa Cầu (#m53-globe) cô để quên trên nóc Máy Photo, mang về Cổng Trường dùng lên Bầu Trời (#sky-bg) hoặc Thầy để đổi khí hậu!',
      en: '1) Click the Security Guard at the Front Gate to borrow his 📢 Mini Megaphone.\n2) Go to "⬅️ School Street" and use it on the Cyber Cafe Door (#net-glass-door) to lure your teacher away.\n3) Grab the 🌍 Globe (#m53-globe) she left on the Photocopier, bring it back, and use it on the Sky (#sky-bg) or Principal!'
    },
    {
      text: {
        vi: '1) Bấm vào Bác Bảo Vệ ở Cổng Trước để mượn 📢 Loa Tay Mini.\n2) Sang "⬅️ Phố Cổng Trường", chọn 📢 Loa Tay Mini dùng lên Cửa Kính Quán Net (#net-glass-door) để dụ Cô Chủ Nhiệm.\n3) Nhặt 🌍 Quả Địa Cầu cô để quên trên Máy Photo.\n4) Về Cổng Trường, dùng 🌍 Quả Địa Cầu lên Bầu Trời (#sky-bg) → chọn "⛈️ Khí Hậu Xích Đạo (Mưa Dông)" để Thầy bỏ chốt chạy vào trường!',
        en: '1) Click the Security Guard at the Front Gate to borrow 📢 Mini Megaphone.\n2) Go to "⬅️ School Street" and use 📢 Mini Megaphone on the Cyber Cafe Door (#net-glass-door) to lure your teacher away.\n3) Grab the 🌍 Globe she left on the Photocopier.\n4) Return to the Gate, use 🌍 Globe on the Sky (#sky-bg) → pick "⛈️ Equatorial Rainstorm" so The Principal runs inside!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.climateModalOpen) {
          return [{ el: '#m53-climate-equatorial', label: ctx.L('4️⃣ Chọn ⛈️ Xích Đạo (Mưa Dông)!', '4️⃣ Pick ⛈️ Equatorial Rainstorm!') }];
        }

        if (!inv.has('qua_dia_cau')) {
          if (!s.teacherLured) {
            if (!inv.has('loa_mini')) {
              if (s.currentScene !== 'front') {
                return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trường mượn Loa', '1️⃣ Back to Gate for Megaphone') }];
              }
              return [{ el: s.guardEl, label: ctx.L('1️⃣ Bấm Bác Bảo Vệ mượn Loa!', '1️⃣ Ask Guard for Megaphone!') }];
            }
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố dụ Cô Chủ Nhiệm', '2️⃣ Go to Street to lure Teacher') }];
            }
            if (inv.getSelected()?.id !== 'loa_mini') {
              return [{ selector: '.tk-inv-slot[data-item-id="loa_mini"]', label: ctx.L('2️⃣ Chọn 📢 Loa Tay Mini', '2️⃣ Select 📢 Mini Megaphone') }];
            }
            return [{ el: '#net-glass-door', label: ctx.L('2️⃣ Bật loa dụ cô sang Quán Net!', '2️⃣ Blare megaphone at Cyber Cafe!') }];
          }

          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Sang Phố nhặt Quả Địa Cầu', '3️⃣ Go to Street for Globe') }];
          }
          return [{ el: s.globeEl, label: ctx.L('3️⃣ Nhặt 🌍 Quả Địa Cầu!', '3️⃣ Grab 🌍 Globe!') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Về Cổng Trường đổi khí hậu!', '4️⃣ Return to Gate & hack climate!') }];
        }
        if (inv.getSelected()?.id !== 'qua_dia_cau') {
          return [{ selector: '.tk-inv-slot[data-item-id="qua_dia_cau"]', label: ctx.L('4️⃣ Chọn 🌍 Quả Địa Cầu', '4️⃣ Select 🌍 Globe') }];
        }
        return [{ el: '#sky-bg', label: ctx.L('4️⃣ Dùng lên Bầu Trời / Thầy!', '4️⃣ Use on Sky or Principal!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Thấy cô Sử - Địa ôm Quả Địa Cầu sang Phố Cổng Trường photo tài liệu đó, mà đừng bấm vô cô nha cháu 🗿🌍)',
        en: '... (Saw the History-Geo teacher take a Globe over to the Photo Shop on School Street, don\'t click her though 🗿🌍)'
      }
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '07:40 rồi!! Trời nắng đẹp thế này Thầy đứng canh tới trưa mất... giá mà chỉnh được khí hậu cho Thầy bỏ chốt vào trường nhỉ! 🌍🤔',
        en: '07:40 already!! In weather this nice The Principal will camp the gate till noon... wish I could hack the climate! 🌍🤔'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Nắng ấm gió mát thế này thầy đứng canh cổng cả ngày cũng được nha Tèo! Khỏi vô lớp! ☀️📏',
        en: 'Sunny and breezy like this, I can guard the gate all day long, Tèo! Stay out! ☀️📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const historyGeo = ctx.spawn('history_geo', {
      left: '38%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      mood: 'normal',
      speech: ''
    });
    historyGeo.setVisible(false);
    vendor.setVisible(false);

    let currentScene = 'front'; // 'front' | 'street'
    let tookMegaphone = false;
    let teacherLured = false;
    let tookGlobe = false;
    let busy = false;

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:40 (TRỄ!)', '⏰ 07:40 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 4, 22/04/20XX', 'Wed, 22/04/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Nút chuyển cảnh, Loa mini, Quả địa cầu, Weather FX, Modal Khí Hậu
    // ---------------------------------------------------------------------
    const switchBtnCtrl = createSceneSwitchBtn(ctx, {
      initialText: L('⬅️ Phố Cổng Trường', '⬅️ School Street'),
      onClick: () => {
        if (busy) return;
        sfx.click();
        switchToScene(currentScene === 'front' ? 'street' : 'front');
      }
    });
    switchBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });

    const globeEl = document.createElement('div');
    globeEl.id = 'm53-globe';
    globeEl.setAttribute('role', 'button');
    globeEl.setAttribute('aria-label', L('Quả Địa Cầu', 'Globe'));
    globeEl.title = L('Quả Địa Cầu cô Sử - Địa để quên — Bấm để nhặt!', 'Teacher\'s forgotten Globe — Click to grab!');
    globeEl.innerHTML = `
      <svg viewBox="0 0 72 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="36" cy="74" rx="20" ry="4.5" fill="rgba(15,23,42,0.3)" />
        <ellipse cx="36" cy="69" rx="15" ry="5" fill="#facc15" stroke="#0f172a" stroke-width="2.6" />
        <line x1="36" y1="59" x2="36" y2="69" stroke="#0f172a" stroke-width="3.5" />
        <path d="M36 10 A24 24 0 0 1 36 58" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round" />
        <circle cx="36" cy="34" r="21" fill="#38bdf8" stroke="#0f172a" stroke-width="3.2" />
        <path d="M22 26 Q33 19 42 29 Q35 38 23 34 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.5" />
        <path d="M39 39 Q48 37 51 45 Q42 51 36 45 Z" fill="#22c55e" stroke="#15803d" stroke-width="1.4" />
        <ellipse cx="36" cy="34" rx="21" ry="7" fill="none" stroke="#0f172a" stroke-width="1.5" opacity="0.35" />
      </svg>
    `;
    ctx.overlay(globeEl);

    const weatherFxEl = document.createElement('div');
    weatherFxEl.id = 'm53-weather-fx';
    weatherFxEl.innerHTML = `<div class="m53-rain-streaks"></div><div class="m53-snow-dots"></div>`;
    ctx.overlay(weatherFxEl);

    const climateModal = createModal(ctx, {
      id: 'm53-climate-modal',
      title: L('🌍 BẢNG ĐIỀU KHIỂN KHÍ HẬU (ĐỊA LÝ 101)', '🌍 CLIMATE CONTROL PANEL (GEOGRAPHY 101)'),
      canClose: () => !busy,
      bodyHtml: `
        <p class="m53-climate-sub">${L(
          'Chọn 1 kiểu khí hậu trên Quả Địa Cầu để áp dụng ngay lên khu vực Cổng Trường!',
          'Pick a climate zone on the Globe to apply directly to the School Gate!'
        )}</p>
        <div class="m53-climate-grid">
          <button type="button" class="m53-climate-btn" id="m53-climate-monsoon">
            <span class="m53-c-icon">☀️</span>
            <span class="m53-c-info">
              <strong>${L('Nhiệt Đới Gió Mùa', 'Tropical Monsoon')}</strong>
              <small>${L('32°C • Nắng ấm gió nhẹ (Mặc định)', '32°C • Warm & sunny (Default)')}</small>
            </span>
          </button>
          <button type="button" class="m53-climate-btn" id="m53-climate-desert">
            <span class="m53-c-icon">🏜️</span>
            <span class="m53-c-info">
              <strong>${L('Hoang Mạc Nhiệt Đới', 'Tropical Desert')}</strong>
              <small>${L('55°C • Khô hạn thiêu đốt như Sahara', '55°C • Scorching Sahara heat')}</small>
            </span>
          </button>
          <button type="button" class="m53-climate-btn" id="m53-climate-polar">
            <span class="m53-c-icon">❄️</span>
            <span class="m53-c-info">
              <strong>${L('Hàn Đới (Cực Bắc)', 'Polar / Arctic')}</strong>
              <small>${L('-45°C • Băng giá vĩnh cửu', '-45°C • Eternal permafrost')}</small>
            </span>
          </button>
          <button type="button" class="m53-climate-btn" id="m53-climate-fog">
            <span class="m53-c-icon">🌫️</span>
            <span class="m53-c-info">
              <strong>${L('Ôn Đới Hải Dương (Sương Mù)', 'Temperate Fog')}</strong>
              <small>${L('Tầm nhìn 0m • Mù mịt như London', '0m Visibility • Dense London fog')}</small>
            </span>
          </button>
          <button type="button" class="m53-climate-btn" id="m53-climate-storm">
            <span class="m53-c-icon">🌪️</span>
            <span class="m53-c-info">
              <strong>${L('Áp Thấp Nhiệt Đới Cấp 15', 'Category-5 Super Typhoon')}</strong>
              <small>${L('Gió giật 180km/h • Bay nóc nhà', '180km/h gusts • Roof-ripping')}</small>
            </span>
          </button>
          <button type="button" class="m53-climate-btn" id="m53-climate-equatorial">
            <span class="m53-c-icon">⛈️</span>
            <span class="m53-c-info">
              <strong>${L('Khí Hậu Xích Đạo (Mưa Dông)', 'Equatorial Rainstorm')}</strong>
              <small>${L('Mưa đối lưu trút nước xối xả', 'Torrential convective downpour')}</small>
            </span>
          </button>
        </div>
      `
    });

    ctx.state.getHintState = () => ({
      currentScene,
      tookMegaphone,
      teacherLured,
      tookGlobe,
      climateModalOpen: climateModal.isOpen(),
      guardEl: guard.el,
      globeEl
    });

    const syncStreetOverlays = () => {
      if (currentScene === 'street' && teacherLured && !tookGlobe) {
        const p = worldToStage(stageEl, 490, 350);
        globeEl.style.left = `${Math.round(p.x)}px`;
        globeEl.style.top = `${Math.round(p.y)}px`;
        globeEl.style.width = `${Math.round(56 * p.scale)}px`;
        globeEl.style.height = `${Math.round(62 * p.scale)}px`;
        globeEl.style.display = 'block';
      } else {
        globeEl.style.display = 'none';
      }
    };

    observeStageLayout(ctx, syncStreetOverlays);

    // Nhặt Quả Địa Cầu Cô Sử - Địa để quên trên Máy Photo
    ctx.on(globeEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy || currentScene !== 'street' || !teacherLured || tookGlobe) return;
      tookGlobe = true;
      syncStreetOverlays();
      inventory.add({
        id: 'qua_dia_cau',
        name: L('Quả Địa Cầu', 'Geography Globe'),
        icon: '🌍',
        desc: L(
          'Quả địa cầu thần thánh của Cô Sử - Địa — mang về Cổng Trường chọn lại kiểu khí hậu!',
          'The History-Geo teacher\'s magical Globe—bring it back to the Gate to rewrite the climate!'
        )
      });
      teo.setMood(
        'troll',
        L(
          'Lụm được Quả Địa Cầu cô để quên rồi!! Về Cổng Trường chỉnh thời tiết thôi 🤡🌍',
          'Snagged the forgotten Globe!! Back to the School Gate to hack the weather 🤡🌍'
        )
      );
    });

    // ---------------------------------------------------------------------
    // XỬ LÝ BẢNG KHÍ HẬU TẠI CỔNG TRƯỜNG
    // ---------------------------------------------------------------------
    const openClimateControl = () => {
      if (ctx.isFinished() || busy || currentScene !== 'front') return;
      if (!inventory.has('qua_dia_cau')) return;
      sfx.click();
      climateModal.open();
    };

    const applyClimate = mode => {
      if (ctx.isFinished() || busy) return;
      sfx.click();

      if (mode === 'monsoon') {
        climateModal.close();
        principal.setMood(
          'troll',
          L(
            'Nhiệt đới gió mùa thì vốn đang là thời tiết hôm nay rồi mà Tèo?! Đứng ngoài đó tiếp đi em ☀️🤡',
            'Tropical Monsoon is literally today\'s default weather, Tèo?! Keep standing outside ☀️🤡'
          )
        );
        guard.setMood(
          'blank',
          L(
            '... (Ủa có đổi gì đâu mà bấm khí hậu mặc định vậy cháu 🗿☀️)',
            '... (Nothing changed though, why pick the default weather 🗿☀️)'
          )
        );
        teo.say(
          L(
            'Ủa chọn trúng khí hậu mặc định rồi — bấm Quả Địa Cầu chọn kiểu khác khắc nghiệt hơn coi!! 🌍',
            'Oops picked the default climate—use the Globe again for something way harsher!! 🌍'
          )
        );
        return;
      }

      busy = true;
      climateModal.close();
      weatherFxEl.className = '';

      if (mode === 'desert') {
        weatherFxEl.classList.add('mode-desert');
        sfx.zap();
        ctx.shakeStage(300);
        teo.setMood('cry', L('Á 55°C!! Nóng chảy mỡ luôn rồi thầy ơiiii 🏜️🥵', 'Aaaah 55°C!! Melting into a puddle out here!! 🏜️🥵'));
        principal.setMood('troll', L('Nắng kiểu này càng tốt cho xương khớp thầy — còn em thì xỉu trước đi nha 🤡🔥', 'Great for my joints—meanwhile you\'re passing out first 🤡🔥'));
        guard.setMood('blank', L('... (Trong chốt có cái quạt cóc mát rượi, ngoài kia 55°C kệ hai thầy trò nha 🗿🥤)', '... (Got a desk fan in the booth, enjoy 55°C out there you two 🗿🥤)'));
        ctx.finish();
        ctx.run(async () => {
          await ctx.wait(1150);
          ctx.lose(
            L('🏜️ SỐC NHIỆT SA MẠC!', '🏜️ SAHARA HEATSTROKE!'),
            L(
              'Chỉnh sang Hoang Mạc 55°C làm Tèo gục trước cả khi Thầy kịp đổ mồ hôi 🤡🏜️',
              'Switching to 55°C Desert roasted Tèo before The Principal even broke a sweat 🤡🏜️'
            )
          );
        });
        return;
      }

      if (mode === 'polar') {
        weatherFxEl.classList.add('mode-polar');
        sfx.click();
        teo.setMood('panic', L('C-c-có-ng... đ-đ-đóng băng luôn r-rồi... ❄️🥶', 'F-f-freezing... solid... ❄️🥶'));
        principal.setMood('rage', L('Đóng băng luôn cả cái cổng rồi học hành gì nữa Tèo!! 🧊🤬', 'You froze the entire school shut, Tèo!! 🧊🤬'));
        guard.setMood('blank', L('... (Lạnh tí thôi mà, áo bảo vệ giữ nhiệt tốt ghê... 🗿❄️)', '... (Bit chilly, good thing this guard uniform is insulated... 🗿❄️)'));
        ctx.finish();
        ctx.run(async () => {
          await ctx.wait(1150);
          ctx.lose(
            L('🥶 ĐÓNG BĂNG TOÀN TẬP!', '🥶 TOTAL DEEP FREEZE!'),
            L(
              'Chỉnh sang Hàn Đới -45°C làm Tèo thành tượng băng trước cổng trường luôn 🤡❄️',
              'Setting Polar -45°C turned Tèo into an ice statue right outside the gate 🤡❄️'
            )
          );
        });
        return;
      }

      if (mode === 'fog') {
        weatherFxEl.classList.add('mode-fog');
        teo.setMood('troll', L('Sương mù dày đặc tầm nhìn 0m! Thầy hết thấy đường bắt em rồi nhé... ủa cổng đâu?! 🌫️🤡', '0m visibility London fog! Can\'t catch me now... wait where\'s the gate?! 🌫️🤡'));
        guard.setMood('blank', L('... (Mù mịt vậy càng khỏe, khỏi phải nhìn đời 🗿🌫️)', '... (Zero visibility? Even better, less reality to look at 🗿🌫️)'));
        ctx.finish();
        ctx.run(async () => {
          await ctx.wait(650);
          await teo.moveTo({ left: '46%', duration: 950 });
          sfx.zap();
          ctx.shakeStage(360);
          teo.setMood('cry', L('Á ĐỤNG NHẦM CỔNG ĐIỆN 220V TRONG SƯƠNG MÙ!! ⚡😭', 'OOF WALKED STRAIGHT INTO THE 220V GATE IN THE FOG!! ⚡😭'));
          await ctx.wait(900);
          ctx.lose(
            L('🌫️ LẠC ĐƯỜNG TRONG SƯƠNG MÙ!', '🌫️ LOST IN THE LONDON FOG!'),
            L(
              'Tầm nhìn 0m che được mắt Thầy nhưng cũng làm Tèo đi lạc đâm thẳng vào cổng 220V 🤡🌫️',
              '0m visibility hid you from The Principal—and hid the 220V gate right in front of your face 🤡🌫️'
            )
          );
        });
        return;
      }

      if (mode === 'storm') {
        weatherFxEl.classList.add('mode-storm');
        sfx.zap();
        ctx.shakeStage(600);
        teo.setMood('panic', L('Á GIÓ CẤP 15 CUỐN BAY EM LUÔN RỒIIII!! 🌪️😱', 'AAAAH CATEGORY 5 WIND IS BLOWING ME AWAY!! 🌪️😱'));
        principal.setMood('dizzy', L('Á THẦY CŨNG BAY THEO LUÔN RỒI TÈO ƠIIII!! 🌪️😵', 'AAAARGH I\'M GETTING BLOWN AWAY TOO, TÈO!! 🌪️😵'));
        guard.setMood(
          'blank',
          L(
            '... (Bão cấp 15 thôi mà... chốt bảo vệ bê tông cốt thép bám trụ ngon ơ 🗿🌪️☕)',
            '... (Just a Category 5 typhoon... reinforced concrete guard booth holds firm, totally fine 🗿🌪️☕)'
          )
        );
        ctx.finish();
        ctx.run(async () => {
          teo.el.style.transition = 'left 0.9s ease-in, bottom 0.9s ease-in, transform 0.9s ease-in';
          principal.el.style.transition = 'left 0.95s ease-in, bottom 0.95s ease-in, transform 0.95s ease-in';
          void teo.el.offsetWidth;
          teo.el.style.left = '90%';
          teo.el.style.bottom = '86%';
          teo.el.style.transform = 'rotate(540deg) scale(0.35)';
          principal.el.style.left = '96%';
          principal.el.style.bottom = '89%';
          principal.el.style.transform = 'rotate(-540deg) scale(0.32)';
          await ctx.wait(1080);
          ctx.lose(
            L('🌪️ BAY CẢ THẦY LẪN TRÒ!', '🌪️ BOTH BLOWN INTO ORBIT!'),
            L(
              'Bật siêu bão cấp 15 thổi bay luôn cả Tèo lẫn Thầy Hiệu Trưởng qua khỏi nóc trường — chỉ riêng Bác Bảo Vệ vẫn bám trụ trong chốt uống trà đá 🤡🌪️',
              'Triggering a Category-5 typhoon launched both Tèo and The Principal into orbit—while the Security Guard casually stayed put in his booth 🤡🌪️'
            )
          );
        });
        return;
      }

      // ĐÁP ÁN ĐÚNG: Khí Hậu Xích Đạo (Mưa Dông Đối Lưu Trút Nước!)
      weatherFxEl.classList.add('mode-rain');
      inventory.remove('qua_dia_cau');
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(280);

      ctx.run(async () => {
        principal.setMood(
          'rage',
          L(
            'Á MƯA XÍCH ĐẠO XỐI XẢ VẬY TRỜI!! ƯỚT HẾT BỘ VEST 5 TRIỆU CỦA THẦY RỒI!! ⛈️😱',
            'IT\'S POURING LIKE THE EQUATOR!! MY EXPENSIVE SUIT IS SOAKED!! ⛈️😱'
          )
        );
        guard.setMood(
          'blank',
          L(
            '... (Mưa to ghê, may ngồi trong chốt không ướt giọt nào... ủa cổng chập điện tự mở luôn rồi kìa 🗿☔⚡)',
            '... (Heavy rain, good thing the booth roof doesn\'t leak... oh look, the gate lock shorted open 🗿☔⚡)'
          )
        );
        await ctx.wait(850);

        // Chập điện mở bung cổng, Thầy bỏ chốt chạy thẳng vào trong trường trú mưa!
        ctx.scene.setState('gateOpen', true);
        sfx.pickup();
        principal.setPos({ left: '67%', bottom: '13%', zIndex: 11 });
        await principal.moveTo({ left: '72%', bottom: '20%', duration: 750 });
        principal.el.style.transition = 'opacity 0.4s ease';
        principal.el.style.opacity = '0';

        teo.setMood(
          'troll',
          L(
            'Thầy bỏ chốt chạy vào trường trú mưa + cổng chập điện bung khóa luôn rồi!! Đi học thôi 🤡☔',
            'Principal ditched his post for shelter + rain shorted the gate lock open!! Off to class 🤡☔'
          )
        );
        await ctx.wait(500);
        await teo.moveTo({ left: '72%', bottom: '20%', duration: 950 });
        // Tèo chui vào trường: ẩn sprite (giữ lại bong bóng thoại)
        const teoVisual = teo.el.querySelector('.tk-actor-visual');
        if (teoVisual) {
          teoVisual.style.transition = 'opacity 0.35s ease';
          teoVisual.style.opacity = '0';
        }

        ctx.win(
          L('🎉 QUA MÀN 53!', '🎉 LEVEL 53 CLEARED!'),
          L(
            'Tèo dụ Cô Sử - Địa sang Quán Net để chôm Quả Địa Cầu, rồi chỉnh sang Khí Hậu Xích Đạo mưa dông trút nước khiến Thầy Hiệu Trưởng bỏ của chạy lấy người vào trường — quá đỉnh Địa lý 🤡🌍⛈️',
            'Tèo lured the History-Geo teacher to the Cyber Cafe to snag her Globe, then switched the weather to an Equatorial Rainstorm so The Principal bolted indoors for cover—peak Geography play 🤡🌍⛈️'
          )
        );
      });
    };

    ctx.on(climateModal.bodyEl.querySelector('#m53-climate-monsoon'), 'click', () => applyClimate('monsoon'));
    ctx.on(climateModal.bodyEl.querySelector('#m53-climate-desert'), 'click', () => applyClimate('desert'));
    ctx.on(climateModal.bodyEl.querySelector('#m53-climate-polar'), 'click', () => applyClimate('polar'));
    ctx.on(climateModal.bodyEl.querySelector('#m53-climate-fog'), 'click', () => applyClimate('fog'));
    ctx.on(climateModal.bodyEl.querySelector('#m53-climate-storm'), 'click', () => applyClimate('storm'));
    ctx.on(climateModal.bodyEl.querySelector('#m53-climate-equatorial'), 'click', () => applyClimate('equatorial'));

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CÔ SỬ - ĐỊA & CÁC HOTSPOT TỪNG CẢNH
    // ---------------------------------------------------------------------
    const catchByHomeroomTeacher = () => {
      if (ctx.isFinished() || busy || currentScene !== 'street') return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(320);
      historyGeo.setMood(
        'troll',
        teacherLured
          ? L(
              'Á TÈO!! Em là đứa cầm loa phá rối quán Net đúng không?! Lên phòng giám thị ngay cho cô!! 🗺️💢',
              'TÈO!! You\'re the one blasting that megaphone at the Cyber Cafe, aren\'t you?! Detention NOW!! 🗺️💢'
            )
          : L(
              'Á à Tèo!! 7h40 rồi không đứng ở cổng kiểm điểm mà còn lảng vảng trước tiệm photo hả?! Chép bản đồ 100 lần cho cô!! 🗺️💢',
              'Caught you, Tèo!! 7:40 and loitering by the Photo Shop instead of facing the Principal?! Draw 100 maps as punishment!! 🗺️💢'
            )
      );
      teo.setVisible(true);
      teo.setPos({ left: '54%', bottom: '13%', zIndex: 10 });
      teo.setMood('cry', L('Á chết em rồi đụng ngay Cô Chủ Nhiệm!! 😭🗺️', 'Oh no walked straight into my Homeroom Teacher!! 😭🗺️'));
      ctx.run(async () => {
        await ctx.wait(1050);
        ctx.lose(
          L('🗺️ BỊ CÔ CHỦ NHIỆM TÓM GỌN!', '🗺️ BUSTED BY HOMEROOM TEACHER!'),
          L(
            'Đã dặn đừng bấm vào Cô Sử - Địa rồi mà còn cố tình ló mặt ra — ăn trọn combo chép phạt bản đồ thế giới 🤡🌍',
            'Told you not to click your History-Geo Teacher! Enjoy copying the entire world atlas 100 times 🤡🌍'
          )
        );
      });
    };

    historyGeo.onClick(catchByHomeroomTeacher, { allowWithItem: true });
    historyGeo.onWrongItem(catchByHomeroomTeacher);

    principal.onUse(
      'qua_dia_cau',
      () => {
        openClimateControl();
        return false;
      },
      { consume: false }
    );
    teo.onUse(
      'qua_dia_cau',
      () => {
        openClimateControl();
        return false;
      },
      { consume: false }
    );
    principal.onClick(() => {
      if (ctx.isFinished() || busy || currentScene !== 'front') return;
      sfx.blip();
      principal.say(
        L(
          'Nắng đẹp thế này đứng ngoài cổng hít khí trời đi em, đừng hòng vô lớp! ☀️📏',
          'Lovely sunshine out here—enjoy the fresh air outside the gate, Tèo! ☀️📏'
        )
      );
    });
    guard.onClick(
      () => {
        if (ctx.isFinished() || busy || currentScene !== 'front') return;
        if (!tookMegaphone) {
          tookMegaphone = true;
          guard.say(
            L(
              'Nè cầm lấy cái loa phóng thanh của chốt đi, làm gì kệ cháu tui không quan tâm đâu... 🗿📢',
              'Here, take the guard booth megaphone—do whatever with it, I couldn\'t care less... 🗿📢'
            )
          );
          inventory.add({
            id: 'loa_mini',
            name: L('Loa Tay Mini', 'Mini Megaphone'),
            icon: '📢',
            desc: L(
              'Loa cầm tay bác Bảo Vệ cho mượn — dùng lên chỗ nào náo nhiệt để dụ người khác chú ý!',
              'Security Guard\'s handheld megaphone—use it on a noisy spot to draw attention!'
            )
          });
          teo.say(
            L(
              'Ủa bác Bảo Vệ cho mượn luôn cái Loa Tay Mini nè! Mang sang Phố Cổng Trường dụ Cô Chủ Nhiệm thôi 📢🤡',
              'Whoa, the Security Guard just lent me his Mini Megaphone! Let\'s take it to School Street to lure my teacher 📢🤡'
            )
          );
          return;
        }
        sfx.blip();
        guard.say(
          L(
            '... (Cầm loa rồi thì đi làm việc của cháu đi, tui ngồi đây hóng mát tiếp... 🗿)',
            '... (Got the megaphone already, go do your thing while I chill in the booth... 🗿)'
          )
        );
      },
      { allowWithItem: true }
    );

    vendor.onClick(
      () => {
        if (ctx.isFinished() || busy || currentScene !== 'street') return;
        sfx.blip();
        vendor.say(
          teacherLured
            ? L(
                'Cô Chủ Nhiệm chạy sang Quán Net rồi kìa, mau lấy Quả Địa Cầu cô để quên trên máy photo đi con! 🤡🌍',
                'Your teacher ran over to the Cyber Cafe—grab the Globe she left on the photocopier fast! 🤡🌍'
              )
            : L(
                'Suỵt! Cô Chủ Nhiệm lớp con đang đứng ngay trước tiệm photo đó, đừng bấm vô cô kẻo toang! Quay về hỏi Bác Bảo Vệ mượn đồ gì gây ồn ào dụ cô sang Quán Net thử xem 🍢🤫',
                'Shh! Your Homeroom Teacher is right by the Photo Shop—don\'t click her! Go ask the Security Guard for something noisy to lure her toward the Cyber Cafe 🍢🤫'
              )
        );
      },
      { allowWithItem: true }
    );

    function setupFrontHotspots() {
      const triggerGateTrap = () => {
        if (ctx.isFinished() || busy || currentScene !== 'front') return;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', L('Á á cổng vẫn có điện 220V!! ⚡', 'Ow ow the gate still has 220V!! ⚡'));
        ctx.run(async () => {
          await ctx.wait(650);
          ctx.lose(
            L('⚡ LẠI BỊ GIẬT ĐIỆN!', '⚡ ZAPPED AGAIN!'),
            L(
              'Trời đang nắng ráo cổng khóa 220V cứng ngắc nha em, phải kiếm cách làm cổng chập mạch hoặc khiến Thầy bỏ chốt 🤡',
              'The gate is locked tight with 220V in dry weather—find a way to short it out or drive The Principal indoors 🤡'
            )
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap, { allowWithItem: true });

      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (ctx.isFinished() || busy || currentScene !== 'front') return;
          sfx.blip();
          teo.say(L('Thùng rác chẳng có cây dù hay áo mưa nào cả... chắc phải sang Phố Cổng Trường tìm đồ thôi! 🗑️', 'No umbrella or raincoat in the trash... gotta check School Street! 🗑️'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#sky-bg').onUse('qua_dia_cau', () => {
        openClimateControl();
        return false;
      });
      ctx.scene.hotspot('#sky-sun').onUse('qua_dia_cau', () => {
        openClimateControl();
        return false;
      });
    }

    function setupStreetHotspots() {
      const lureTeacher = () => {
        if (ctx.isFinished() || busy || currentScene !== 'street' || teacherLured) return;
        busy = true;
        teacherLured = true;
        inventory.remove('loa_mini');
        sfx.zap();
        ctx.shakeStage(220);

        teo.setMood(
          'troll',
          L(
            '📢 "THÔNG BÁO: HỌC SINH TRƯỜNG TROLL ĐANG CÚP HỌC ĐÁNH NET FREE TRONG CYBERNET HỎA LONG!!" 🤡',
            '📢 "ANNOUNCEMENT: TROLL HIGH STUDENTS ARE SKIPPING CLASS FOR FREE GAMING INSIDE CYBERNET!!" 🤡'
          )
        );

        ctx.run(async () => {
          await ctx.wait(700);
          historyGeo.setMood(
            'shock',
            L(
              'CÁI GÌ?! HỌC SINH LỚP TÔI TRỐN TRONG QUÁN NET HỎA LONG HẢ?! ĐỨNG YÊN ĐÓ CHO CÔ!! 💢🏃‍♀️',
              'WHAT?! MY STUDENTS ARE HIDING INSIDE CYBERNET?! STAY RIGHT THERE!! 💢🏃‍♀️'
            )
          );
          await ctx.wait(450);
          await historyGeo.moveTo({ left: '12%', duration: 850 });
          syncStreetOverlays();
          globeEl.classList.add('pop-in');
          sfx.pickup();

          historyGeo.say(
            L(
              'Mở cửa ra kiểm tra coi!! ... Ủa mà nãy mình cầm Quả Địa Cầu đâu mất tiêu rồi?! 🤔',
              'Open up for inspection!! ... Wait, where did I set my Globe down?! 🤔'
            )
          );
          teo.say(
            L(
              'Hay quá cô chạy sang Quán Net rồi mà để quên Quả Địa Cầu trên nóc máy photo kìa!! 🌍✨',
              'Nice! She ran to the Cyber Cafe and left her Globe right on top of the photocopier!! 🌍✨'
            )
          );
          busy = false;
        });
      };

      const netDoorSpot = ctx.scene.hotspot('#net-glass-door');
      const netLedSpot = ctx.scene.hotspot('#net-led-sign');

      const onNetClickNoMegaphone = () => {
        if (ctx.isFinished() || busy || currentScene !== 'street') return;
        sfx.blip();
        if (teacherLured) {
          teo.say(L('Cô Chủ Nhiệm đang canh trước cửa quán Net rồi, mau lượm Quả Địa Cầu trên máy photo đi! 🌍', 'She\'s busy checking the Cyber Cafe—grab the Globe off the photocopier fast! 🌍'));
        } else {
          teo.say(L('Quán Net đóng cửa im ỉm, gõ tay không đủ to để Cô Chủ Nhiệm nghe thấy! Thử quay về mượn Bác Bảo Vệ cái gì phát tiếng to coi 📢', 'Door is shut tight—knocking isn\'t loud enough for her to hear! Ask the Security Guard for something loud 📢'));
        }
      };

      netDoorSpot.onClick(onNetClickNoMegaphone);
      netLedSpot.onClick(onNetClickNoMegaphone);
      netDoorSpot.onUse('loa_mini', lureTeacher);
      netLedSpot.onUse('loa_mini', lureTeacher);

      ctx.scene.hotspot('#photocopier').onClick(
        () => {
          if (ctx.isFinished() || busy || currentScene !== 'street') return;
          sfx.blip();
          if (!teacherLured) {
            teo.say(L('Cô Chủ Nhiệm đứng ngay sát máy photo, lại gần là lộ mặt liền! Phải dụ cô đi chỗ khác trước 🖨️😰', 'Teacher is right beside the photocopier—lure her away before touching anything! 🖨️😰'));
          } else if (!tookGlobe) {
            teo.say(L('Cô chạy sang Quán Net rồi! Nhặt Quả Địa Cầu cô để quên trên nóc máy photo lẹ lên! 🌍', 'She ran over to the Cyber Cafe! Grab the Globe she left on top of the photocopier! 🌍'));
          } else {
            teo.say(L('Lấy được Quả Địa Cầu rồi, quay về Cổng Trường xử Thầy Hiệu Trưởng thôi! 🌍🤡', 'Got the Globe—head back to the School Gate! 🌍🤡'));
          }
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (ctx.isFinished() || busy || currentScene !== 'street') return;
          sfx.blip();
          teo.say(
            L('Nhà sách toàn vở với bút xóa thôi, không có đồ gì dụ được Cô Chủ Nhiệm đâu 📚', 'Only notebooks and erasers here—nothing loud enough to distract my teacher 📚')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (ctx.isFinished() || busy || currentScene !== 'street') return;
          sfx.blip();
          teo.say(L('Xiên bẩn thơm quá mà 07:40 rồi ăn vào là đau bụng khỏi học luôn 🍢', 'Smells great, though eating street skewers now won\'t get me past the gate 🍢'));
        },
        { allowWithItem: true }
      );
    }

    function switchToScene(nextScene) {
      currentScene = nextScene;
      if (nextScene === 'front') {
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', false);
        switchBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });
        teo.setVisible(true);
        teo.setPos({ left: '14%', bottom: '13%', zIndex: 10 });
        principal.setVisible(true);
        guard.setVisible(true);
        historyGeo.setVisible(false);
        vendor.setVisible(false);
        syncStreetOverlays();
        setupFrontHotspots();
        return;
      }

      // nextScene === 'street'
      ctx.setScene('school_street');
      switchBtnCtrl.setState(L('➡️ Về Cổng Trường', '➡️ Back to School Gate'), { left: false, streetReturn: true });
      teo.setVisible(true);
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });
      teo.setMood('confused', L('Suỵt... Cô Chủ Nhiệm đứng ngay tiệm photo kìa, đừng bấm vào cô nha! 🤫', 'Shh... Homeroom Teacher is right by the Photo Shop, don\'t click her! 🤫'));
      principal.setVisible(false);
      guard.setVisible(false);
      historyGeo.setVisible(true);
      vendor.setVisible(true);
      historyGeo.setPos({ left: teacherLured ? '12%' : '38%', bottom: '13%', zIndex: 10 });
      if (!teacherLured) {
        historyGeo.setMood(
          'normal',
          L(
            'Đang đợi máy photo in xấp đề cương Địa lý... em nào giờ này còn lảng vảng ngoài đường là chết với cô! 📄🌍',
            'Waiting for my Geography handouts to print... any student loitering outside right now is in huge trouble! 📄🌍'
          )
        );
      }
      syncStreetOverlays();
      setupStreetHotspots();
    }

    setupFrontHotspots();
  }
};
