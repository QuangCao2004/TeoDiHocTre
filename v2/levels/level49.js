export const level49 = {
  id: 'level_49',
  category: 'meta',
  title: {
    vi: 'Màn 49: Siêu Phẩm GTA 7?!',
    en: 'Level 49: GTA 7 Graphics?!'
  },
  hint: {
    vi: 'Thầy đòi cổng lên đồ họa GTA 7 mới mở! Thử chỉnh ⚙️ Engine Settings ở trên coi 💻💸',
    en: 'Principal demands GTA 7 graphics on the gate! Check ⚙️ Engine Settings above 💻💸'
  },
  hints: [
    {
      vi: 'Đừng dại bật Ray-Tracing 8K, nâng cấp Unreal Engine 5 hay xài món 🚗 Spawn Siêu Xe GTA trong túi đồ — cái game web chạy bằng HTML/CSS/JS thuần này không gánh nổi đâu, bấm là nổ máy hoặc bị xe <div> đè bẹp đó!',
      en: 'Don\'t turn on Ray-Tracing 8K, upgrade to Unreal Engine 5, or use 🚗 Spawn GTA Supercar from your bag—this vanilla HTML/CSS/JS browser game will literally melt or drop a clunky <div> on you!'
    },
    {
      vi: 'Đã không nâng cấp lên được GTA 7 thì làm ngược lại: mở bảng ⚙️ ENGINE & GRAPHICS ở phía trên rồi HẠ CẤP hết cỡ xuống 🥔 Potato Mode (kéo thanh Quality về 0) hoặc bấm nút 🚫 Tắt CSS!',
      en: 'If upgrading to GTA 7 crashes reality, do the opposite: open ⚙️ ENGINE & GRAPHICS above and DOWNGRADE to 🥔 Potato Mode (drag Quality to 0) or click 🚫 Disable CSS!'
    },
    {
      text: {
        vi: '1) Bấm vào nút ⚙️ ENGINE & GRAPHICS ở phía trên màn hình.\n2) Kéo thanh trượt Quality xuống 0 (🥔 Potato Mode) hoặc bấm "🚫 Tắt CSS (Disable Stylesheet)".\n3) Khi cả trường biến thành HTML thô (không còn CSS, Cổng Trường chỉ là <div> rỗng), bấm để <span>Tèo</span> đi thẳng qua cổng!',
        en: '1) Click ⚙️ ENGINE & GRAPHICS at the top of the screen.\n2) Drag the Quality slider down to 0 (🥔 Potato Mode) or click "🚫 Disable CSS".\n3) Once everything turns into raw unstyled HTML (the Gate has zero CSS width/height), click to walk <span>Tèo</span> straight through!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.rawMode) {
          return [{ el: '#m49-raw-walk-btn', label: ctx.L('3️⃣ Không có CSS = Không tắc đường! Đi thẳng qua!', '3️⃣ Zero CSS = Zero collision! Walk straight in!') }];
        }
        if (s.modalOpen) {
          return [{ el: '#m49-btn-nocss', label: ctx.L('2️⃣ Kéo slider về 0 hoặc bấm 🚫 Tắt CSS!', '2️⃣ Slide to 0 or click 🚫 Disable CSS!') }];
        }
        return [{ el: '#m49-gate-panel-btn', label: ctx.L('1️⃣ Mở ⚙️ Engine Settings ở trên!', '1️⃣ Open ⚙️ Engine Settings above!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'shock',
      speech: {
        vi: 'Cứu bác với Tèo ơi, cái trình duyệt Chrome của bác đang gánh cả cái trường này bằng HTML/CSS/JS sắp nổ rồi!! 🗿🔥',
        en: 'Save me Tèo, my Chrome browser running this whole school in HTML/CSS/JS is about to explode!! 🗿🔥'
      }
    },
    teo: {
      left: '11%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Game chạy bằng HTML/CSS/JS thuần mà đòi đồ họa GTA 7 Ray-Tracing 8K mới cho vô lớp hả trời?! Xem nút ⚙️ Engine ở trên thử coi 💻🤔',
        en: 'A vanilla HTML/CSS/JS web game demanding GTA 7 Ray-Tracing 8K just to enter class?! Let\'s inspect ⚙️ Engine Settings up top 💻🤔'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Trường THCS Troll vừa nâng cấp tiêu chuẩn đầu vào! Phải render được 60 FPS chuẩn GTA 7 Ray-Tracing thì cổng mới mở nhé! 😡🎮',
        en: 'Troll Middle School just raised entrance specs! Render 60 FPS GTA 7 Ray-Tracing or the gate stays locked! 😡🎮'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let modalOpen = false;
    let rawMode = false;
    let busy = false;
    ctx.state.getHintState = () => ({ modalOpen, rawMode });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:35 (TRỄ!)', '⏰ 07:35 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 4, 15/04/20XX', 'Wed, 15/04/20XX')
    });

    // Bẫy 3 sẵn sàng trong Túi đồ: Spawn Siêu Xe GTA
    inventory.add({
      id: 'gta_supercar',
      name: L('Spawn Siêu Xe GTA', 'Spawn GTA Supercar'),
      icon: '🚗',
      desc: L('Mã cheat gọi siêu xe 3D hạng sang tông sập cổng trường trong game web HTML/CSS/JS! 🤡🚗', 'Cheat code to drop a luxury 3D supercar inside a raw HTML/CSS/JS web game! 🤡🚗')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Bảng gắn trên cổng, Modal Settings, UE5 Bill, Xe <div>, BSOD, Raw HTML
    // ---------------------------------------------------------------------
    const gatePanelBtn = document.createElement('button');
    gatePanelBtn.id = 'm49-gate-panel-btn';
    gatePanelBtn.type = 'button';
    gatePanelBtn.innerHTML = `
      <span class="m49-gp-title">⚙️ ENGINE &amp; GRAPHICS (HTML/CSS/JS)</span>
      <span class="m49-gp-lock">🔒 LOCKED: NEED GTA 7 GRAPHICS</span>
    `;
    ctx.overlay(gatePanelBtn);

    const gfxModalEl = document.createElement('div');
    gfxModalEl.id = 'm49-gfx-modal';
    gfxModalEl.innerHTML = `
      <div class="m49-gfx-card">
        <div class="m49-gfx-head">
          <div class="m49-gfx-title">⚙️ ENGINE &amp; GRAPHICS SETTINGS (HTML/CSS/JS)</div>
          <button type="button" id="m49-gfx-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m49-gfx-lockbar">
          <span>🔒 LOCKED: NEED GTA 7 GRAPHICS</span>
          <span>FPS: 60 (2D DOM)</span>
        </div>
        <div class="m49-gfx-opts">
          <button type="button" class="m49-gfx-btn" id="m49-btn-rt">
            <span>☀️ ${L('Ray Tracing & 8K Textures', 'Ray Tracing & 8K Textures')}</span>
            <span class="m49-pill-tag" id="m49-rt-tag">OFF → ON</span>
          </button>
          <button type="button" class="m49-gfx-btn" id="m49-btn-ue5">
            <span>🚀 Upgrade to Unreal Engine 5 (150GB)</span>
            <span class="m49-pill-tag">⬇ 150 GB</span>
          </button>
          <div class="m49-ue5-bar-wrap" id="m49-ue5-wrap">
            <div style="display:flex;justify-content:space-between;font-size:0.74rem;font-weight:800;color:#38bdf8;">
              <span id="m49-ue5-label">Downloading UnrealEngine_5.4_GTA7.pak...</span>
              <span id="m49-ue5-pct">0%</span>
            </div>
            <div class="m49-ue5-track"><div class="m49-ue5-fill" id="m49-ue5-fill"></div></div>
          </div>
          <div class="m49-slider-box">
            <div class="m49-slider-top">
              <span>🎚️ Resolution / Render Quality</span>
              <span id="m49-slider-val" style="color:#fde047;">50% (2D Cartoon CSS)</span>
            </div>
            <input type="range" id="m49-quality-slider" min="0" max="100" step="10" value="50" />
            <div class="m49-slider-labels">
              <span>🥔 Potato Mode (Raw HTML)</span>
              <span>🎨 Standard CSS</span>
              <span>🔥 Ultra 8K</span>
            </div>
          </div>
        </div>
        <div class="m49-gfx-foot">
          <span style="font-size:0.72rem;color:#94a3b8;font-weight:700;">Engine: Chrome DOM Renderer v1.0</span>
          <button type="button" id="m49-btn-nocss">🚫 ${L('Tắt CSS (Disable Stylesheet)', 'Disable CSS (Raw HTML)')}</button>
        </div>
      </div>
    `;
    ctx.overlay(gfxModalEl);

    const fpsMeterEl = document.createElement('div');
    fpsMeterEl.id = 'm49-fps-meter';
    fpsMeterEl.textContent = 'FPS: 0.01 (GPU MELTING!)';
    ctx.overlay(fpsMeterEl);

    const whiteoutEl = document.createElement('div');
    whiteoutEl.id = 'm49-whiteout';
    ctx.overlay(whiteoutEl);

    const divCarEl = document.createElement('div');
    divCarEl.id = 'm49-div-car';
    divCarEl.innerHTML = `
      <div class="m49-div-body">&lt;div class="supercar"&gt;</div>
      <div class="m49-div-wheels">
        <div class="m49-div-wheel"></div>
        <div class="m49-div-wheel"></div>
      </div>
    `;
    ctx.overlay(divCarEl);

    const rawHtmlEl = document.createElement('div');
    rawHtmlEl.id = 'm49-raw-html-layer';
    rawHtmlEl.innerHTML = `
      <div class="m49-raw-html-layer-inner">
        <h1>[ ${L('Trường THCS Troll', 'Troll Middle School')} ]</h1>
        <hr />
        <div class="m49-raw-line">${L('[ Bác Bảo Vệ: &lt;span&gt; (Còn mỗi dòng chữ trắng bóc, trình duyệt nhẹ hẳn rồi cháu ơi...) ]', '[ Guard: &lt;span&gt; (Nothing left but plain text, browser finally stopped smoking...) ]')}</div>
        <div class="m49-raw-line">${L('[ Thầy Hiệu Trưởng: &lt;span&gt; (Đang bận load lại CSS... khoan sao không cản được học sinh?!) ]', '[ Principal: &lt;span&gt; (Busy reloading CSS... wait why can\'t I block students?!) ]')}</div>
        <div class="m49-raw-gate-box" id="m49-raw-gate">
          ${L('[ Cổng Trường: &lt;div&gt; (Không có CSS = Không có chiều rộng/chiều cao — width: 0; border: none;) ]', '[ School Gate: &lt;div&gt; (No CSS = Zero width/height — width: 0; border: none;) ]')}
        </div>
        <div class="m49-raw-walk-row">
          <span id="m49-raw-teo">&lt;span&gt;Tèo&lt;/span&gt;</span> &nbsp;➔&nbsp;
          <button type="button" id="m49-raw-walk-btn">[ ${L('Bấm để <span>Tèo</span> đi thẳng qua Cổng <div> không CSS vào lớp!', 'Click to walk <span>Tèo</span> straight through the zero-CSS <div> Gate!')} ]</button>
        </div>
      </div>
    `;
    ctx.overlay(rawHtmlEl);

    const bsodEl = document.createElement('div');
    bsodEl.id = 'bsod-overlay';
    bsodEl.innerHTML = `
      <div class="bsod-sad">:(</div>
      <div class="bsod-title" id="m49-bsod-title">FATAL ERROR: WEBGL_MELTDOWN_PANIC</div>
      <div class="bsod-code" id="m49-bsod-code">
        Error Code: ERR_WEBGL_MELTDOWN<br>
        Module: Chrome_DOM_Renderer.js<br>
        ${L('Reason: Trinh duyet HTML/CSS/JS da boc khoi vi co render Ray-Tracing GTA 7 bang 1 acc Pro.', 'Reason: Vanilla HTML/CSS/JS browser melted trying to render GTA 7 Ray-Tracing with 1 Pro account.')}
      </div>
    `;
    ctx.overlay(bsodEl);

    const syncGatePanel = () => {
      if (!rawMode && !ctx.isFinished()) {
        gatePanelBtn.style.display = 'inline-flex';
      } else {
        gatePanelBtn.style.display = 'none';
      }
    };

    ctx.on(window, 'resize', syncGatePanel);

    ctx.onCleanup(() => {
      modalOpen = false;
      rawMode = false;
      stageEl.classList.remove('m49-raw-mode');
      gfxModalEl.classList.remove('show');
      bsodEl.classList.remove('show');
      whiteoutEl.classList.remove('show');
      fpsMeterEl.style.display = 'none';
      gatePanelBtn.style.display = 'none';
      divCarEl.style.display = 'none';
      divCarEl.style.top = '-140px';
      teo.el.style.transform = '';
      rawHtmlEl.querySelector('#m49-raw-teo')?.classList.remove('walked');
    });

    const openGfxModal = () => {
      if (ctx.isFinished() || busy || rawMode) return;
      sfx.click();
      modalOpen = true;
      gfxModalEl.classList.add('show');
    };

    ctx.on(gatePanelBtn, 'click', e => {
      e.stopPropagation();
      openGfxModal();
    });

    ctx.on(gfxModalEl.querySelector('#m49-gfx-close'), 'click', e => {
      e.stopPropagation();
      if (busy) return;
      sfx.click();
      modalOpen = false;
      gfxModalEl.classList.remove('show');
    });

    // ---------------------------------------------------------------------
    // BẪY 1 & 100% ULTRA 8K: QUÁ TẢI ĐỒ HỌA -> CHÁY TRÌNH DUYỆT (BSOD)
    // ---------------------------------------------------------------------
    const triggerChromeCrash = ({ fpsText, bsodTitle, bsodCode, bsodReason, teoLine, loseTitle, loseDesc }) => {
      if (ctx.isFinished() || busy) return;
      busy = true;
      modalOpen = false;
      gfxModalEl.classList.remove('show');
      gatePanelBtn.style.display = 'none';
      ctx.finish();

      const bsodTitleEl = bsodEl.querySelector('#m49-bsod-title');
      const bsodCodeEl = bsodEl.querySelector('#m49-bsod-code');
      if (bsodTitleEl) bsodTitleEl.textContent = bsodTitle;
      if (bsodCodeEl) {
        bsodCodeEl.innerHTML = `Error Code: ${bsodCode}<br>Module: Chrome_DOM_Renderer.js<br>${bsodReason}`;
      }

      sfx.zap();
      fpsMeterEl.textContent = fpsText;
      fpsMeterEl.style.display = 'block';
      teo.setMood('panic', teoLine);
      guard.setMood('shock', L('NỔ CHROME CỦA BÁC RỒI CHÁU ƠIII!! 💥🗿', 'MY CHROME IS DETONATING!! 💥🗿'));

      ctx.run(async () => {
        await ctx.shakeStage(650);
        whiteoutEl.classList.add('show');
        await ctx.wait(700);
        sfx.zap();
        whiteoutEl.classList.remove('show');
        bsodEl.classList.add('show');
        ctx.lose(loseTitle, loseDesc);
      });
    };

    ctx.on(gfxModalEl.querySelector('#m49-btn-rt'), 'click', e => {
      e.stopPropagation();
      triggerChromeCrash({
        fpsText: 'FPS: 0.01 (GPU MELTING!)',
        bsodTitle: 'FATAL ERROR: WEBGL_MELTDOWN_PANIC',
        bsodCode: 'ERR_WEBGL_MELTDOWN',
        bsodReason: L('Reason: Trinh duyet HTML/CSS/JS da boc khoi vi co render Ray-Tracing GTA 7 bang 1 acc Pro.', 'Reason: Vanilla HTML/CSS/JS browser melted trying to render GTA 7 Ray-Tracing with 1 Pro account.'),
        teoLine: L('ÁÁÁ QUẠT LAPTOP KÊU NHƯ MÁY BAY PHẢN LỰC!! FPS TỤT CÒN 0.01 RỒI!! 💻🔥', 'AAAH LAPTOP FAN SOUNDS LIKE A JET ENGINE!! 0.01 FPS!! 💻🔥'),
        loseTitle: L('💻🔥 ERR_WEBGL_MELTDOWN!', '💻🔥 ERR_WEBGL_MELTDOWN!'),
        loseDesc: L(
          'ERR_WEBGL_MELTDOWN: Trình duyệt HTML/CSS/JS đã bốc khói! Cầm có mỗi 1 acc Pro mà đòi render Ray-Tracing GTA 7 à?! 💻🔥',
          'ERR_WEBGL_MELTDOWN: Vanilla HTML/CSS/JS melted down! Demanding GTA 7 Ray-Tracing on a single Pro subscription?! 💻🔥'
        )
      });
    });

    // ---------------------------------------------------------------------
    // BẪY 2: UPGRADE UNREAL ENGINE 5 (150GB) -> KẸT 99% & CÁO DEV ĐÒI HÓA ĐƠN!
    // ---------------------------------------------------------------------
    const ue5WrapEl = gfxModalEl.querySelector('#m49-ue5-wrap');
    const ue5FillEl = gfxModalEl.querySelector('#m49-ue5-fill');
    const ue5PctEl = gfxModalEl.querySelector('#m49-ue5-pct');
    const ue5LabelEl = gfxModalEl.querySelector('#m49-ue5-label');

    ctx.on(gfxModalEl.querySelector('#m49-btn-ue5'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      busy = true;
      ctx.finish();
      sfx.clock();
      ue5WrapEl.classList.add('show');
      void ue5FillEl.offsetWidth;
      ue5FillEl.style.width = '99%';
      if (ue5PctEl) ue5PctEl.textContent = '99%';

      ctx.run(async () => {
        await ctx.wait(1150);
        sfx.zap();
        if (ue5PctEl) ue5PctEl.textContent = '99% (ERROR 402)';
        if (ue5LabelEl) ue5LabelEl.textContent = 'HTTP 402 Payment Required!';
        await ctx.wait(650);

        modalOpen = false;
        gfxModalEl.classList.remove('show');
        gatePanelBtn.style.display = 'none';

        const fox = ctx.spawn('author_fox', {
          left: '40%',
          bottom: '13%',
          zIndex: 14,
          width: 'clamp(124px, 12.4vw, 174px)',
          height: 'clamp(158px, 15.8vw, 222px)',
          mood: 'rage',
          speech: L(
            'Lỗi 402: Hết kinh phí! Muốn tải Engine làm GTA 7 thì vui lòng donate gói AI Ultra + 3 acc clone mỗi tháng đi nha, chứ 1 acc Pro gánh 49 màn tới đây là max ping rồi! 🦊💸',
            'Error 402: Out of budget! Donate AI Ultra + 3 alt accounts a month if you want Unreal Engine 5 GTA 7—1 Pro account carrying 49 levels is already max ping! 🦊💸'
          )
        });
        fox.el.style.opacity = '0';

        // Hóa đơn đỏ chót Cáo Dev giơ ra
        const billEl = document.createElement('div');
        billEl.style.position = 'absolute';
        billEl.style.left = '49%';
        billEl.style.bottom = '28%';
        billEl.style.padding = '5px 10px';
        billEl.style.background = '#fee2e2';
        billEl.style.color = '#b91c1c';
        billEl.style.border = '2.5px solid #dc2626';
        billEl.style.borderRadius = '8px';
        billEl.style.fontWeight = '900';
        billEl.style.fontSize = '0.78rem';
        billEl.style.transform = 'rotate(-8deg)';
        billEl.style.zIndex = '16';
        billEl.style.boxShadow = '3px 3px 0 #0f172a';
        billEl.textContent = L('🧾 HÓA ĐƠN: 999.999.999đ', '🧾 INVOICE: $999,999');
        ctx.overlay(billEl);

        await fox.fadeIn(320);
        teo.setMood('cry', L('Á tải tới 99% xong bị Cáo Dev đòi tiền bảo kê server huhu 😭💸', 'Stuck at 99% and now Dev Fox is billing me 😭💸'));
        await ctx.wait(1500);
        ctx.lose(
          L('💸 LỖI 402: HẾT KINH PHÍ LÀM GTA 7!', '💸 HTTP 402: PAYMENT REQUIRED!'),
          L(
            'Tải Unreal Engine 5 150GB tới 99% thì đứng hình — Cáo Dev vác hóa đơn đỏ chót ra báo hết kinh phí gánh 1 acc Pro tới Màn 49 là kịch trần rồi 🤡🦊💸',
            'Stalled at 99% downloading Unreal Engine 5—Author Fox slapped a red invoice on your desk because 1 Pro account already peaked at Level 49 🤡🦊💸'
          )
        );
      });
    });

    // ---------------------------------------------------------------------
    // BẪY 3: SPAWN SIÊU XE GTA -> KHỐI <div class="supercar"> ĐÈ BẸP TÈO!
    // ---------------------------------------------------------------------
    const spawnDivCarTrap = () => {
      if (ctx.isFinished() || busy || rawMode) return false;
      busy = true;
      modalOpen = false;
      gfxModalEl.classList.remove('show');
      gatePanelBtn.style.display = 'none';
      ctx.finish();

      sfx.blip();
      teo.setMood('troll', L('Cheat code gọi 🚗 Siêu Xe GTA tới tông bay cổng trường luôn nè!! 🤡🚗', 'Inputting cheat code to drop a luxury 🚗 GTA Supercar right here!! 🤡🚗'));

      ctx.run(async () => {
        await ctx.wait(650);
        divCarEl.style.display = 'flex';
        void divCarEl.offsetWidth;
        const tRect = teo.el.getBoundingClientRect();
        const sRect = stageEl.getBoundingClientRect();
        const targetTop = Math.max(120, Math.round(tRect.bottom - sRect.top - 78));
        divCarEl.style.top = `${targetTop}px`;

        await ctx.wait(490);
        sfx.zap();
        await ctx.shakeStage(360);
        teo.el.style.transformOrigin = 'center bottom';
        teo.el.style.transform = 'scaleY(0.28) scaleX(1.25)';
        teo.setMood('cry', L('ÁÁÁ SIÊU XE GÌ MÀ LÀM BẰNG THẺ <div class="supercar"> ĐÈ BẸP ĐẦU EM RỒI!! 😭🚗', 'OWW WHY IS THIS SUPERCAR JUST A SQUISHED <div class="supercar"> CRUSHING MY HEAD!! 😭🚗'));
        principal.setMood('troll', L('Xe gì làm bằng thẻ <div> cùi bắp thế kia?! Ra ngoài đứng góc cột điện đi em! 🤡🚲', 'What kinda knockoff <div> car is that?! Go stand in the corner, kiddo! 🤡🚲'));
        await ctx.wait(1250);
        ctx.lose(
          L('🚗 SIÊU XE... BẰNG THẺ <DIV>!', '🚗 LITERALLY A <DIV> SUPERCAR!'),
          L(
            'Trong game HTML/CSS/JS mà đòi Spawn Siêu Xe GTA 3D — kết quả rơi trúng đầu một khối <div class="supercar"> méo mó đè bẹp dí Tèo luôn 🤡🚗',
            'Trying to spawn a 3D GTA Supercar inside a plain HTML/CSS/JS game dropped an unholy red <div class="supercar"> box straight onto Tèo\'s head 🤡🚗'
          )
        );
      });
      return false;
    };

    // ---------------------------------------------------------------------
    // LỜI GIẢI META: HẠ CẤP XUỐNG POTATO MODE (0%) HOẶC BẤM TẮT CSS!
    // ---------------------------------------------------------------------
    const activateRawHtmlMode = () => {
      if (ctx.isFinished() || busy || rawMode) return;
      rawMode = true;
      modalOpen = false;
      gfxModalEl.classList.remove('show');
      gatePanelBtn.style.display = 'none';
      sfx.combine();

      stageEl.classList.add('m49-raw-mode');
      hud.setBadge(L('<html> MẤT CSS! </html>', '<html> NO CSS! </html>'), {
        variant: 'success',
        date: L('HTML 1.0 • 1995', 'HTML 1.0 • 1995')
      });
    };

    const sliderEl = gfxModalEl.querySelector('#m49-quality-slider');
    const sliderValEl = gfxModalEl.querySelector('#m49-slider-val');
    if (sliderEl) {
      ctx.on(sliderEl, 'input', e => {
        const val = Number(e.target.value);
        if (sliderValEl) {
          if (val === 0) {
            sliderValEl.textContent = '0% (🥔 Potato Mode - Raw HTML!)';
            sliderValEl.style.color = '#4ade80';
          } else if (val >= 90) {
            sliderValEl.textContent = `${val}% (${L('⚠️ Chrome sắp nổ!', '⚠️ Chrome about to explode!')})`;
            sliderValEl.style.color = '#ef4444';
          } else {
            sliderValEl.textContent = `${val}% (2D Cartoon CSS)`;
            sliderValEl.style.color = '#fde047';
          }
        }
        if (val === 0) {
          activateRawHtmlMode();
        } else if (val === 100) {
          triggerChromeCrash({
            fpsText: 'FPS: 0.001 (OUT OF MEMORY!)',
            bsodTitle: 'FATAL ERROR: CHROME_TAB_OOM_ULTRA_8K',
            bsodCode: 'ERR_RENDER_QUALITY_100_OVERFLOW',
            bsodReason: L('Reason: Keo thanh Render Quality len 100% Ultra 8K lam tran RAM trinh duyet va no tab Chrome.', 'Reason: Setting Render Quality to 100% Ultra 8K overflowed browser RAM and killed Chrome.'),
            teoLine: L('ÁÁÁ KÉO RENDER QUALITY LÊN 100% ULTRA 8K!! TRÀN RAM CHROME CHẾT ĐỨNG RỒI!! 💻🔥', 'AAAH CRANKED RENDER QUALITY TO 100% ULTRA 8K!! CHROME OUT OF MEMORY!! 💻🔥'),
            loseTitle: L('💥 NỔ TAB CHROME (100% ULTRA 8K)!', '💥 CHROME TAB EXPLODED (100% ULTRA 8K)!'),
            loseDesc: L(
              'Kéo thanh Render Quality lên kịch kim 100% Ultra 8K trong game HTML/CSS/JS — RAM tràn sạch bách, tab Chrome bốc khói BSOD luôn 🤡💻🔥',
              'Dragged Render Quality to 100% Ultra 8K in a vanilla HTML/CSS/JS game—Chrome ran out of RAM and crashed to BSOD 🤡💻🔥'
            )
          });
        }
      });
    }

    ctx.on(gfxModalEl.querySelector('#m49-btn-nocss'), 'click', e => {
      e.stopPropagation();
      activateRawHtmlMode();
    });

    const walkThroughRawGate = e => {
      e?.stopPropagation?.();
      if (!rawMode || ctx.isFinished() || busy) return;
      busy = true;
      ctx.finish();
      sfx.combine();
      const rawTeoEl = rawHtmlEl.querySelector('#m49-raw-teo');
      rawTeoEl?.classList.add('walked');
      ctx.run(async () => {
        await ctx.wait(1150);
        ctx.win(
          L('🥔 TẮT CSS LÀ THƯỢNG SÁCH — QUA MÀN 49!', '🥔 DISABLED CSS — LEVEL 49 CLEARED!'),
          L(
            'Nền tảng game chạy bằng HTML/CSS/JS thuần mà đòi GTA 7 Ray-Tracing là tự sát! Hạ cấp tắt luôn CSS khiến Cổng Trường trở thành thẻ <div> rỗng (width: 0; border: none) để <span>Tèo</span> đi thẳng qua cực đỉnh 🤡🎮',
            'Trying to render GTA 7 Ray-Tracing in vanilla HTML/CSS/JS is suicide! Disabling CSS stripped the Gate down to a zero-width <div> so <span>Tèo</span> walked right through 🤡🎮'
          )
        );
      });
    };

    ctx.on(rawHtmlEl.querySelector('#m49-raw-walk-btn'), 'click', walkThroughRawGate);
    ctx.on(rawHtmlEl.querySelector('#m49-raw-gate'), 'click', walkThroughRawGate);

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CẢNH CHÍNH (school_front)
    // ---------------------------------------------------------------------
    ctx.scene.hotspot('#gate-doors').onClick(openGfxModal, { allowWithItem: false });
    ctx.scene.hotspot('#gate-lock').onClick(openGfxModal, { allowWithItem: false });
    ['#gate-doors', '#gate-lock', '#left-wall', '#sky-bg', '#school-building', '#guardhouse', '#rules-board', '#trash-can', '#foreground-bushes'].forEach(sel => {
      ctx.scene.hotspot(sel).onUse('gta_supercar', spawnDivCarTrap, { consume: false });
    });
    principal.onUse('gta_supercar', spawnDivCarTrap, { consume: false });
    teo.onUse('gta_supercar', spawnDivCarTrap, { consume: false });
    guard.onUse('gta_supercar', spawnDivCarTrap, { consume: false });

    principal.onClick(() => {
      if (ctx.isFinished() || busy || rawMode) return;
      principal.say(
        L(
          'Chưa render đủ đồ họa GTA 7 Ray-Tracing 60 FPS thì đứng ngoài đó đi em!! Mở bảng ⚙️ Engine ở trên mà chỉnh! 😡🎮',
          'Render 60 FPS GTA 7 Ray-Tracing first or stay outside!! Check ⚙️ Engine Settings above! 😡🎮'
        )
      );
    });

    guard.onClick(() => {
      if (ctx.isFinished() || busy || rawMode) return;
      guard.say(
        L(
          'Trình duyệt chạy HTML/CSS/JS sắp bốc khói rồi... đừng có bấm nâng cấu hình lên nữa, thử hạ cấp xuống coi sao cháu ơi!! 🗿🔥',
          'This HTML/CSS/JS browser is smoking already... stop cranking specs up and try downgrading instead!! 🗿🔥'
        )
      );
    });

    teo.onClick(() => {
      if (ctx.isFinished() || busy || rawMode) return;
      teo.say(
        L(
          'Bấm mở nút ⚙️ ENGINE & GRAPHICS ở phía trên thử xem!',
          'Click ⚙️ ENGINE & GRAPHICS up top!'
        )
      );
    });

    ctx.scene.hotspot('#rules-board').onClick(() => {
      if (ctx.isFinished() || busy || rawMode) return;
      teo.say(L('Nội quy: "Yêu cầu cấu hình tối thiểu vào cổng: GTA 7 Ultra — Hoặc... không dùng CSS?" 📜💻', 'Rules: "Min entrance spec: GTA 7 Ultra — Or... disable CSS?" 📜💻'));
    });

    ctx.scene.hotspot('#trash-can').onClick(() => {
      if (ctx.isFinished() || busy || rawMode) return;
      teo.say(L('Thùng rác chứa toàn file `node_modules` nặng 500GB... đừng đụng vô! 🗑️', 'Trash can is full of 500GB `node_modules`... don\'t touch! 🗑️'));
    });

    syncGatePanel();
  }
};
