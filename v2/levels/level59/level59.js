import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createModal } from '../../shared/ui.js';

function generateDailyPin() {
  const digits = [];
  for (let i = 0; i < 6; i++) {
    digits.push(String(Math.floor(Math.random() * 10)));
  }
  return digits.join('');
}

export const level59 = {
  id: 'level_59',
  styles: [new URL('./level59.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 59: Nghịch Lý D-1 / D / D+1',
    en: 'Level 59: Temporal Paradox Gate'
  },
  hint: {
    vi: 'Chỉ có 1 cổng trường thôi — nhưng Time Badge góc phải có thể tua giữa Quá khứ (D-1), Hiện tại (D) và Tương lai (D+1)! ⏳🤡',
    en: 'Only one Front Gate—yet your corner Time Badge shifts between Past (D-1), Present (D), and Future (D+1)! ⏳🤡'
  },
  hints: [
    {
      vi: 'Ở D (29/04), cổng vừa có Thầy canh vừa cài Khóa Số 6 chữ số! Đừng cố vào cổng ở D-1 (đụng Tèo Quá Khứ thành Nghịch Lý!) hay D+1 (Nghỉ Lễ 30/04!). Hãy tìm 🔋 Pin 0% trong Thùng Rác ở D, tìm 🌶️ Bột Ớt Siêu Cay trong Thùng Rác ở D+1, và xem Máy Đọc Log trên Bảng Nội Quy ở D+1.',
      en: 'At D (29/04), both The Principal and a 6-digit PIN lock block the gate! Do not walk in at D-1 (Time Paradox!) or D+1 (April 30 Holiday!). Search Trash at D for 🔋 0% Battery, Trash at D+1 for 🌶️ Super Chili Powder, and check the Log Reader on the Ruleboard at D+1.'
    },
    {
      vi: 'Chuỗi nhân quả 2 chiều:\n• Sạc pin xuyên thời gian: Cắm 🔋 Pin 0% vào 🔌 Ổ Sạc ở D-1 (lúc còn điện) → nhảy tới D+1 rút ra được 🔋 Pin 100% → lắp vào Máy Đọc Log ở D+1 lấy Mật Khẩu ngày D!\n• Hiệu ứng cánh bướm: Lấy 🌶️ Bột Ớt ở D+1 đem về D-1 bỏ vào ☕ Ly Cà Phê của Thầy → về D Thầy sẽ đau bụng ôm WC!',
      en: 'Two-way causality:\n• Time-charge: Plug 🔋 0% Battery into the live 🔌 Charger at D-1 → jump to D+1 to collect 🔋 100% Battery → power the D+1 Log Reader for D’s PIN!\n• Butterfly effect: Grab 🌶️ Chili Powder at D+1, take it back to D-1, and spike The Principal’s ☕ Coffee → at D he runs to the WC!'
    },
    {
      text: {
        vi: '1) Ở D, nhặt 🔋 Pin 0% ở Thùng Rác (#trash-can).\n2) Nhảy về D-1, cắm 🔋 Pin 0% vào 🔌 Ổ Sạc cạnh bốt bảo vệ.\n3) Nhảy tới D+1: rút 🔋 Pin 100% từ Ổ Sạc, nhặt 🌶️ Bột Ớt ở Thùng Rác (#trash-can), rồi lắp Pin 100% vào Máy Đọc Log (#m59-log-reader) để xem Mật Khẩu ngày D.\n4) Quay về D-1, bỏ 🌶️ Bột Ớt vào ☕ Ly Cà Phê của Thầy.\n5) Về lại D, bấm Ổ Khóa (#gate-lock) nhập đúng 6 số để mở cổng vào lớp!',
        en: '1) At D, grab 🔋 0% Battery from Trash (#trash-can).\n2) Jump to D-1 and plug 🔋 0% Battery into the 🔌 Charger by the booth.\n3) Jump to D+1: unplug 🔋 100% Battery, grab 🌶️ Chili Powder from Trash (#trash-can), and insert Battery into Log Reader (#m59-log-reader) to read D’s 6-digit PIN.\n4) Return to D-1 and spike The Principal’s ☕ Coffee with 🌶️ Chili Powder.\n5) Return to D, click #gate-lock, and enter the 6-digit PIN!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!s.tookDeadBattery && !s.batteryPlugged && !s.pinKnown) {
          if (s.dayOffset !== 0) {
            return [{ el: '#m59-btn-present', label: ctx.L('1️⃣ Về D nhặt 🔋 Pin 0% ở Thùng Rác!', '1️⃣ Go to D for 🔋 0% Battery!') }];
          }
          return [{ el: '#trash-can', label: ctx.L('1️⃣ Nhặt 🔋 Pin 0% ở D!', '1️⃣ Grab 🔋 0% Battery at D!') }];
        }
        if (s.tookDeadBattery && inv.has('pin_0') && s.dayOffset !== -1) {
          return [{ el: '#m59-btn-prev', label: ctx.L('2️⃣ Nhảy về D-1 để cắm sạc pin!', '2️⃣ Jump to D-1 to charge!') }];
        }
        if (inv.has('pin_0') && s.dayOffset === -1) {
          return [{ el: '#m59-charger', label: ctx.L('2️⃣ Cắm 🔋 Pin 0% vào Ổ Sạc!', '2️⃣ Plug 🔋 0% Battery in!') }];
        }
        if (s.batteryPlugged && !inv.has('pin_100') && !s.pinKnown && s.dayOffset !== 1) {
          return [{ el: '#m59-btn-next', label: ctx.L('3️⃣ Nhảy tới D+1 lấy Pin 100%!', '3️⃣ Jump to D+1 for 100% Battery!') }];
        }
        if (s.batteryPlugged && s.dayOffset === 1 && !inv.has('pin_100') && !s.pinKnown) {
          return [{ el: '#m59-charger', label: ctx.L('3️⃣ Rút 🔋 Pin Đầy 100%!', '3️⃣ Unplug 🔋 100% Battery!') }];
        }
        if (s.dayOffset === 1 && !s.tookChili) {
          return [{ el: '#trash-can', label: ctx.L('3️⃣ Nhặt 🌶️ Bột Ớt ở Thùng Rác D+1!', '3️⃣ Grab 🌶️ Chili Powder at D+1!') }];
        }
        if (s.dayOffset === 1 && inv.has('pin_100') && !s.pinKnown) {
          return [{ el: '#m59-log-reader', label: ctx.L('3️⃣ Lắp Pin 100% vào Máy Đọc Log!', '3️⃣ Power Log Reader with 100% Battery!') }];
        }
        if (!s.coffeeSpiked) {
          if (s.dayOffset !== -1) {
            return [{ el: '#m59-btn-prev', label: ctx.L('4️⃣ Quay về D-1 bỏ ớt cà phê Thầy!', '4️⃣ Return to D-1 to spike coffee!') }];
          }
          return [{ el: '#m59-coffee', label: ctx.L('4️⃣ Bỏ 🌶️ Bột Ớt vào ☕ Cà Phê Thầy!', '4️⃣ Spike ☕ Coffee with 🌶️ Chili!') }];
        }
        if (!s.pinKnown) {
          if (s.dayOffset !== 1) {
            return [{ el: '#m59-btn-next', label: ctx.L('3️⃣ Nhảy tới D+1 đọc Mật Khẩu ngày D!', '3️⃣ Jump to D+1 to read PIN!') }];
          }
          return [{ el: '#m59-log-reader', label: ctx.L('3️⃣ Đọc Mật Khẩu ngày D!', '3️⃣ Read D’s PIN!') }];
        }
        if (s.dayOffset !== 0) {
          return [{ el: '#m59-btn-present', label: ctx.L('5️⃣ Về lại Hiện tại D!', '5️⃣ Return to Present D!') }];
        }
        return [{ el: '#gate-lock', label: ctx.L('5️⃣ Bấm Ổ Khóa nhập 6 số vào lớp!', '5️⃣ Click Lock & enter 6-digit PIN!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank'
    },
    teo: {
      left: '10.5%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '07:30 trễ rồi mà Thầy canh ngay cổng khóa số 220V! Ủa... sao Time Badge góc phải lại có nút tua D-1 / D / D+1 thế kia?! ⏳🤔',
        en: '07:30 late and The Principal guards a 220V PIN gate! Wait... why does the corner Time Badge have D-1 / D / D+1 buttons?! ⏳🤔'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Cổng trường nâng cấp khóa số 6 chữ số + điện 220V rồi Tèo! Hôm nay Thầy khỏe như trâu, đứng canh tới trưa luôn! 📏⚡',
        en: 'Upgraded to a 6-digit PIN + 220V gate, Tèo! Feeling healthy as an ox today—guarding this gate till noon! 📏⚡'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const dailyPin = generateDailyPin();

    let dayOffset = 0; // -1 (D-1) | 0 (D) | 1 (D+1)
    let busy = false;
    let tookDeadBattery = false;
    let batteryPlugged = false;
    let batteryTakenFull = false;
    let tookChili = false;
    let coffeeSpiked = false;
    let logPowered = false;
    let pinKnown = false;
    let keypadPin = '';
    let guardIdx = 0;

    ctx.state.getHintState = () => ({
      dayOffset,
      tookDeadBattery,
      batteryPlugged,
      tookChili,
      coffeeSpiked,
      pinKnown
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Tint thời đại, chớp warp, thanh D-1/D/D+1, Ổ sạc, Cà phê, Log
    // ---------------------------------------------------------------------
    const eraTintEl = document.createElement('div');
    eraTintEl.id = 'm59-era-tint';
    ctx.overlay(eraTintEl);

    const warpFlashEl = document.createElement('div');
    warpFlashEl.id = 'm59-warp-flash';
    ctx.overlay(warpFlashEl);

    const timeNavEl = document.createElement('div');
    timeNavEl.id = 'm59-time-nav';
    timeNavEl.innerHTML = `
      <button type="button" class="m59-time-btn" id="m59-btn-prev">◀ D-1</button>
      <button type="button" class="m59-time-btn is-active" id="m59-btn-present">D</button>
      <button type="button" class="m59-time-btn" id="m59-btn-next">D+1 ▶</button>
    `;
    ctx.overlay(timeNavEl);

    const btnPrev = timeNavEl.querySelector('#m59-btn-prev');
    const btnPresent = timeNavEl.querySelector('#m59-btn-present');
    const btnNext = timeNavEl.querySelector('#m59-btn-next');

    const chargerEl = document.createElement('div');
    chargerEl.id = 'm59-charger';
    chargerEl.setAttribute('role', 'button');
    chargerEl.setAttribute('aria-label', L('Ổ cắm sạc dự phòng', 'Backup power charger'));
    ctx.overlay(chargerEl);

    const coffeeEl = document.createElement('div');
    coffeeEl.id = 'm59-coffee';
    coffeeEl.setAttribute('role', 'button');
    coffeeEl.setAttribute('aria-label', L('Ly cà phê sáng của Thầy', 'Principal’s morning coffee'));
    coffeeEl.innerHTML = `
      <svg viewBox="0 0 44 52" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="21" cy="46.5" rx="11" ry="2.2" fill="#0f172a" opacity="0.32" />
        <path d="M13 10 Q16 4 13 1 M22 10 Q25 4 22 1 M30 10 Q33 4 30 1" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" opacity="0.8" />
        <path d="M9 16 L33 16 L30 44 Q21 48 12 44 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <ellipse cx="21" cy="17" rx="11" ry="3.5" fill="#451a03" stroke="#0f172a" stroke-width="2" />
        <path d="M32 22 C39 22, 39 34, 31 35" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
        <rect x="14" y="25" width="14" height="8" rx="2" fill="#dc2626" />
        <text x="21" y="31" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="6" font-weight="900">BOSS</text>
      </svg>
    `;
    ctx.overlay(coffeeEl);

    const logReaderEl = document.createElement('div');
    logReaderEl.id = 'm59-log-reader';
    logReaderEl.setAttribute('role', 'button');
    logReaderEl.setAttribute('aria-label', L('Máy đọc log ngày 29/04', 'April 29 log reader'));
    ctx.overlay(logReaderEl);

    const holidayBannerEl = document.createElement('div');
    holidayBannerEl.id = 'm59-holiday-banner';
    holidayBannerEl.textContent = L('🏖️ NGHỈ LỄ 30/04 — ĐÓNG CỬA!', '🏖️ APR 30 HOLIDAY — CLOSED!');
    ctx.overlay(holidayBannerEl);

    const wcBadgeEl = document.createElement('div');
    wcBadgeEl.id = 'm59-wc-badge';
    wcBadgeEl.textContent = L('🚽 Thầy đang ôm WC từ sáng!!', '🚽 Principal stuck in WC!!');
    ctx.overlay(wcBadgeEl);

    const gateEntryEl = document.createElement('div');
    gateEntryEl.id = 'm59-gate-entry';
    gateEntryEl.style.cssText = 'position:absolute;z-index:5;cursor:pointer;background:transparent;display:none;';
    ctx.overlay(gateEntryEl);

    // Modal Máy Đọc Log (D+1)
    const logModal = createModal(ctx, {
      id: 'm59-log-modal',
      title: L('📟 MÁY ĐỌC LOG NHẬT KÝ CỔNG (30/04)', '📟 GATE LOG ARCHIVE TERMINAL (APR 30)'),
      bodyHtml: `<div class="m59-log-terminal" id="m59-log-body"></div>`,
      closeOnBackdrop: true
    });
    const logBodyEl = logModal.bodyEl.querySelector('#m59-log-body');

    // Modal Bàn Phím Khóa Số (D)
    const keypadModal = createModal(ctx, {
      id: 'm59-keypad-modal',
      title: L('🔐 KHÓA SỐ CỔNG TRƯỜNG (29/04)', '🔐 SCHOOL GATE KEYPAD (APR 29)'),
      bodyHtml: `
        <div class="m59-pin-screen" id="m59-pin-screen">------</div>
        <div style="font-size:0.8rem;color:#475569;font-weight:700;margin-top:6px;text-align:center;">
          ${L('Nhập đúng mật khẩu 6 chữ số của ngày 29/04 (D):', 'Enter today’s (Apr 29 / D) 6-digit PIN:')}
        </div>
        <div class="m59-keypad-grid">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
          .map(n => `<button type="button" class="m59-key-btn" data-key="${n}">${n}</button>`)
          .join('')}
          <button type="button" class="m59-key-btn is-clear" data-key="C">${L('Xóa', 'CLR')}</button>
          <button type="button" class="m59-key-btn" data-key="0">0</button>
          <button type="button" class="m59-key-btn is-ok" data-key="OK">OK</button>
        </div>
      `,
      closeOnBackdrop: true
    });
    const pinScreenEl = keypadModal.bodyEl.querySelector('#m59-pin-screen');

    const renderPinScreen = () => {
      pinScreenEl.textContent = keypadPin.padEnd(6, '-');
    };

    const renderChargerSvg = () => {
      const hasPower = dayOffset === -1;
      const pluggedCharge = batteryPlugged && !batteryTakenFull
        ? dayOffset === -1
          ? '0%'
          : dayOffset === 0
            ? '50%'
            : '100%'
        : null;
      const ledColor = hasPower ? '#4ade80' : '#ef4444';
      const statusText = pluggedCharge
        ? pluggedCharge
        : hasPower
          ? L('ON', 'ON')
          : L('OFF', 'OFF');
      const batFill = pluggedCharge === '100%' ? '#22c55e' : pluggedCharge === '50%' ? '#facc15' : '#64748b';
      const batMarkup = pluggedCharge
        ? `<rect x="17" y="42" width="24" height="14" rx="2.5" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
           <rect x="41" y="46" width="3" height="6" rx="1" fill="#0f172a" />
           <rect x="19" y="44" width="${pluggedCharge === '100%' ? 20 : pluggedCharge === '50%' ? 10 : 2}" height="10" rx="1" fill="${batFill}" />`
        : `<circle cx="23" cy="48" r="3" fill="#0f172a" /><circle cx="35" cy="48" r="3" fill="#0f172a" />`;

      chargerEl.innerHTML = `
        <svg viewBox="0 0 58 70" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="6" width="46" height="58" rx="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="3" />
          <rect x="12" y="12" width="34" height="16" rx="3" fill="#0f172a" />
          <circle cx="19" cy="20" r="3" fill="${ledColor}" />
          <text x="33" y="22.5" text-anchor="middle" fill="${ledColor}" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900">${statusText}</text>
          <rect x="12" y="34" width="34" height="24" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" />
          ${batMarkup}
        </svg>
      `;
    };

    const renderLogReaderSvg = () => {
      logReaderEl.innerHTML = `
        <svg viewBox="0 0 110 74" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="102" height="66" rx="9" fill="#1e293b" stroke="#0f172a" stroke-width="3.5" />
          <rect x="12" y="12" width="86" height="40" rx="5" fill="${logPowered ? '#052e16' : '#020617'}" stroke="#334155" stroke-width="2" />
          <text x="55" y="29" text-anchor="middle" fill="${logPowered ? '#4ade80' : '#ef4444'}" font-family="ui-monospace, monospace" font-size="9.5" font-weight="900">
            ${logPowered ? L('LOG 29/04 OK', 'LOG 29/04 OK') : L('NO BATTERY', 'NO BATTERY')}
          </text>
          <text x="55" y="44" text-anchor="middle" fill="${logPowered ? '#fef08a' : '#64748b'}" font-family="ui-monospace, monospace" font-size="11.5" font-weight="900">
            ${logPowered ? dailyPin : '------'}
          </text>
          <circle cx="55" cy="61" r="4" fill="${logPowered ? '#22c55e' : '#ef4444'}" />
        </svg>
      `;
    };

    const syncTimelineOverlayPositions = () => {
      const pCharger = worldToStage(stageEl, 576, 408);
      chargerEl.style.left = `${Math.round(pCharger.x)}px`;
      chargerEl.style.top = `${Math.round(pCharger.y)}px`;
      chargerEl.style.width = `${Math.round(50 * pCharger.scale)}px`;
      chargerEl.style.height = `${Math.round(60 * pCharger.scale)}px`;

      const pCoffee = worldToStage(stageEl, 664, 422);
      coffeeEl.style.left = `${Math.round(pCoffee.x)}px`;
      coffeeEl.style.top = `${Math.round(pCoffee.y)}px`;
      coffeeEl.style.width = `${Math.round(38 * pCoffee.scale)}px`;
      coffeeEl.style.height = `${Math.round(44 * pCoffee.scale)}px`;
      coffeeEl.style.display = dayOffset === -1 && !coffeeSpiked ? 'block' : 'none';

      const pReader = worldToStage(stageEl, 321, 424);
      logReaderEl.style.left = `${Math.round(pReader.x)}px`;
      logReaderEl.style.top = `${Math.round(pReader.y)}px`;
      logReaderEl.style.width = `${Math.round(98 * pReader.scale)}px`;
      logReaderEl.style.height = `${Math.round(62 * pReader.scale)}px`;
      logReaderEl.style.display = dayOffset === 1 ? 'block' : 'none';

      const pBanner = worldToStage(stageEl, 858, 372);
      holidayBannerEl.style.left = `${Math.round(pBanner.x)}px`;
      holidayBannerEl.style.top = `${Math.round(pBanner.y)}px`;
      holidayBannerEl.style.width = `${Math.round(206 * pBanner.scale)}px`;
      holidayBannerEl.style.display = dayOffset === 1 ? 'flex' : 'none';

      const pWc = worldToStage(stageEl, 796, 562);
      wcBadgeEl.style.left = `${Math.round(pWc.x)}px`;
      wcBadgeEl.style.top = `${Math.round(pWc.y)}px`;
      wcBadgeEl.style.display = dayOffset === 0 && coffeeSpiked ? 'block' : 'none';

      const pGateEntry = worldToStage(stageEl, 838, 290);
      gateEntryEl.style.left = `${Math.round(pGateEntry.x)}px`;
      gateEntryEl.style.top = `${Math.round(pGateEntry.y)}px`;
      gateEntryEl.style.width = `${Math.round(248 * pGateEntry.scale)}px`;
      gateEntryEl.style.height = `${Math.round(252 * pGateEntry.scale)}px`;
      gateEntryEl.style.display = dayOffset === -1 ? 'block' : 'none';
    };
    observeStageLayout(ctx, syncTimelineOverlayPositions);

    const renderLogModal = () => {
      if (!logPowered) {
        logBodyEl.innerHTML = L(
          '⚠️ [LỖI NGUỒN]: Thiết bị lưu trữ Nhật Ký Ngày 29/04 đã cạn pin!<br>Hãy lắp <b>🔋 Pin 100%</b> vào để đọc dữ liệu lịch sử.',
          '⚠️ [POWER ERROR]: Apr 29 Gate Log Terminal is out of battery!<br>Insert a <b>🔋 100% Battery</b> to boot historical logs.'
        );
        return;
      }
      logBodyEl.innerHTML = L(
        `✅ [LOG LƯU TRỮ NGÀY 29/04 (D)]<br>• Trạng thái: Hết hạn (đã qua ngày 30/04)<br>• Ghi chú: Bảo vệ làm rơi pin máy quét vào thùng rác ngày 29/04.<br>• Mật khẩu Khóa Số Cổng Trường ngày 29/04:<br><span class="m59-pin-highlight">${dailyPin}</span>`,
        `✅ [ARCHIVED LOG — APR 29 (D)]<br>• Status: Expired (today is Apr 30)<br>• Note: Guard dropped dead scanner battery in Trash on Apr 29.<br>• Apr 29 Gate Keypad PIN:<br><span class="m59-pin-highlight">${dailyPin}</span>`
      );
    };

    const applyTimeline = (nextOffset, { withFlash = false } = {}) => {
      dayOffset = Math.max(-1, Math.min(1, nextOffset));
      keypadModal.close();
      logModal.close();

      if (withFlash) {
        sfx.clock();
        warpFlashEl.classList.remove('flash');
        void warpFlashEl.offsetWidth;
        warpFlashEl.classList.add('flash');
      }

      btnPrev.classList.toggle('is-active', dayOffset === -1);
      btnPresent.classList.toggle('is-active', dayOffset === 0);
      btnNext.classList.toggle('is-active', dayOffset === 1);
      btnPrev.disabled = dayOffset === -1;
      btnNext.disabled = dayOffset === 1;

      eraTintEl.classList.remove('is-past', 'is-future');
      if (dayOffset === -1) eraTintEl.classList.add('is-past');
      if (dayOffset === 1) eraTintEl.classList.add('is-future');

      if (dayOffset === -1) {
        hud.setBadge(L('⏪ 07:30 (QUÁ KHỨ)', '⏪ 07:30 (PAST)'), {
          variant: 'info',
          title: L('Bấm để chuyển ngày', 'Click to time-shift'),
          date: L('Thứ 3, 28/04/20XX', 'Tue, 28/04/20XX')
        });
        ctx.scene.setState('gateOpen', true);
        principal.setVisible(true);
        principal.setPos({ left: '61%', bottom: '13%', zIndex: 11 });
        principal.setMood(
          'strict',
          coffeeSpiked
            ? L('Khụ khụ... sao ly cà phê sáng nay cay xé lưỡi thế này?! Mà thôi uống cho tỉnh... ☕🥵', 'Cough... why is this morning coffee burning my tongue?! Whatever, gotta wake up... ☕🥵')
            : L('Hôm nay 28/04 thợ mới lắp ổ cắm sạc ở tường và đang thử cổng, mai 29/04 mới bật khóa 220V! ☕', 'Today (Apr 28) they just wired that wall charger—tomorrow Apr 29 the 220V lock goes live! ☕')
        );
        guard.setMood('blank', '');
      } else if (dayOffset === 0) {
        hud.setBadge(L('⏰ 07:30 (TRỄ!)', '⏰ 07:30 (LATE!)'), {
          variant: 'danger',
          title: L('Bấm để chuyển ngày', 'Click to time-shift'),
          date: L('Thứ 4, 29/04/20XX', 'Wed, 29/04/20XX')
        });
        ctx.scene.setState('gateOpen', false);
        if (coffeeSpiked) {
          principal.setVisible(false);
          guard.setMood(
            'blank',
            L('... (Ủa mới sáng 29/04 mà Thầy ôm bụng chạy thẳng vô WC trường luôn rồi... chắc hôm qua uống nhầm gì đó 🗿🚽)', '... (Principal sprinted straight to the restroom this morning clutching his stomach... must be yesterday’s coffee 🗿🚽)')
          );
          teo.setMood(
            'troll',
            L('Hiệu ứng cánh bướm thành công!! Thầy chạy vô WC rồi — giờ chỉ cần nhập đúng mật khẩu 6 số vào Ổ Khóa (#gate-lock) là vào lớp!! 🤡🚽', 'Butterfly effect worked!! Principal is stuck in the WC—just enter the 6-digit PIN into #gate-lock!! 🤡🚽')
          );
        } else {
          principal.setVisible(true);
          principal.setPos({ left: '67%', bottom: '13%', zIndex: 11 });
          principal.setMood(
            'strict',
            L('Cổng trường nâng cấp khóa số 6 chữ số + điện 220V rồi Tèo! Đừng hòng vào! 📏⚡', 'Upgraded to a 6-digit PIN + 220V lock, Tèo! No getting past me! 📏⚡')
          );
          guard.setMood('blank', '');
        }
      } else {
        hud.setBadge(L('⏩ 07:30 (TƯƠNG LAI)', '⏩ 07:30 (FUTURE)'), {
          variant: 'info',
          title: L('Bấm để chuyển ngày', 'Click to time-shift'),
          date: L('Thứ 5, 30/04/20XX', 'Thu, 30/04/20XX')
        });
        ctx.scene.setState('gateOpen', false);
        principal.setVisible(false);
        guard.setMood('blank', '');
        teo.setMood(
          'confused',
          L(
            'Tương lai 30/04 nghỉ lễ rồi! Mà khoan... trên Bảng Nội Quy có gắn Máy Đọc Log lưu lại mật khẩu ngày hôm qua (29/04) kìa!! 👀📟',
            'Future Apr 30 is a holiday! Wait... there’s a Log Reader on the Ruleboard archiving yesterday’s (Apr 29) gate PIN!! 👀📟'
          )
        );
      }

      renderChargerSvg();
      renderLogReaderSvg();
      syncTimelineOverlayPositions();
    };

    // Điều khiển chuyển ngày trên cụm Time Nav & Time Badge
    ctx.on(btnPrev, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished() || dayOffset <= -1) return;
      applyTimeline(dayOffset - 1, { withFlash: true });
    });
    ctx.on(btnPresent, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished() || dayOffset === 0) return;
      applyTimeline(0, { withFlash: true });
    });
    ctx.on(btnNext, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished() || dayOffset >= 1) return;
      applyTimeline(dayOffset + 1, { withFlash: true });
    });
    hud.onBadgeClick(() => {
      if (busy || ctx.isFinished()) return;
      const next = dayOffset === 0 ? 1 : dayOffset === 1 ? -1 : 0;
      applyTimeline(next, { withFlash: true });
    });

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CÁC VẬT THỂ XUYÊN THỜI GIAN
    // ---------------------------------------------------------------------
    ctx.on(chargerEl, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished()) return;
      const selected = inventory.getSelected?.()?.id;

      // Cắm pin vào ổ sạc tại D-1 (hoặc cắm lại nếu lỡ rút lúc 50%)
      if ((selected === 'pin_0' || selected === 'pin_50') && !batteryPlugged) {
        if (dayOffset !== -1) {
          sfx.clock();
          teo.setMood(
            'confused',
            L(
              'Ổ sạc ở hiện tại/tương lai mất điện rồi (đèn ĐỎ)! Chỉ có ở quá khứ D-1 (28/04) mới còn điện thôi! 🔌⚡',
              'This wall charger has NO power in Present/Future (RED light)! Only Past D-1 (Apr 28) has live power! 🔌⚡'
            )
          );
          return;
        }
        inventory.remove(selected);
        batteryPlugged = true;
        sfx.pickup();
        renderChargerSvg();
        teo.setMood(
          'troll',
          L(
            'Đã cắm sạc lúc D-1 (28/04)!! Giờ nhảy tới tương lai D+1 (30/04) để pin sạc đầy 100% qua 2 ngày luôn!! 🔋⏩',
            'Plugged in at D-1 (Apr 28)!! Jump forward to D+1 (Apr 30) so it charges to 100% over two days!! 🔋⏩'
          )
        );
        return;
      }

      if (batteryPlugged && !batteryTakenFull) {
        if (dayOffset === -1) {
          sfx.click();
          teo.setMood('confused', L('Mới cắm sạc ở D-1 (0%) — nhảy tới D+1 mới đầy 100% được! 🔋', 'Just plugged in at D-1 (0%)—jump to D+1 for 100%! 🔋'));
          return;
        }
        if (dayOffset === 0) {
          sfx.clock();
          teo.setMood('confused', L('Mới qua 1 ngày nên pin mới sạc được 50% thôi — nhảy thêm tới D+1 là đầy 100% liền! 🔋⏳', 'Only 1 day passed so it’s at 50%—jump to D+1 for a full 100% charge! 🔋⏳'));
          return;
        }
        // Rút pin đầy 100% tại D+1!
        batteryTakenFull = true;
        sfx.pickup();
        renderChargerSvg();
        inventory.add({
          id: 'pin_100',
          name: L('Pin Đầy 100%', '100% Battery'),
          icon: '🔋',
          desc: L('Sạc xuyên thời gian từ D-1 tới D+1 — đủ năng lượng bật Máy Đọc Log 29/04!', 'Time-charged from D-1 to D+1—enough juice to power the Apr 29 Log Reader!')
        });
        teo.setMood(
          'troll',
          L(
            'ĐỈNH CAO SẠC PIN XUYÊN KHÔNG!! Có 🔋 Pin Đầy 100% rồi — lắp vào Máy Đọc Log trên Bảng Nội Quy ngay!! 🔋📟',
            'TIME-CHARGING GENIUS!! Got 🔋 100% Battery—plug it into the Log Reader on the Ruleboard!! 🔋📟'
          )
        );
        return;
      }

      sfx.click();
      teo.setMood(
        'confused',
        dayOffset === -1
          ? L('Ổ sạc dự phòng ở D-1 đang sáng đèn XANH (có điện)! Giá mà có cục pin nào cắm sạc ở đây nhỉ! 🔌', 'The D-1 backup charger has a GREEN light (live power)! Wish we had a dead battery to charge here! 🔌')
          : L('Ổ sạc trên tường bị cắt điện rồi — chỉ thấy có điện ở quá khứ D-1 thôi! 🔌', 'Wall charger is dead here—it only had power back in D-1! 🔌')
      );
    });

    const handleCoffeeInteraction = () => {
      if (dayOffset !== -1 || coffeeSpiked || busy || ctx.isFinished()) return;
      const selected = inventory.getSelected?.()?.id;
      if (selected === 'bot_ot') {
        inventory.remove('bot_ot');
        coffeeSpiked = true;
        sfx.combine();
        syncTimelineOverlayPositions();
        principal.setMood(
          'rage',
          L(
            'KHỤ KHỤ... ỦA SAO CÀ PHÊ SÁNG NAY CAY XÉ LƯỠI VẬY TRỜI?! Thôi lỡ rồi uống luôn cho tỉnh... ☕🥵',
            'COUGH... WHY IS THIS MORNING COFFEE BURNING LIKE LAVA?! Whatever, chugging it anyway... ☕🥵'
          )
        );
        teo.setMood(
          'troll',
          L(
            'XONG PHIM!! Bỏ 🌶️ Bột Ớt Siêu Cay vô cà phê của Thầy ở D-1 rồi — mai (ngày D) chắc chắn có biến ở WC!! 🤡🚽',
            'DONE!! Spiked The Principal’s coffee at D-1—tomorrow (D) is gonna be explosive!! 🤡🚽'
          )
        );
        return;
      }
      sfx.click();
      teo.setMood(
        'confused',
        L(
          'Ly cà phê sáng của Thầy Hiệu Trưởng lúc D-1... giá mà có thứ gì siêu cay bỏ lén vô ly này cho mai Thầy đau bụng nhỉ! ☕🌶️',
          'The Principal’s morning coffee back at D-1... wish we had something super spicy to spike it with! ☕🌶️'
        )
      );
    };
    ctx.on(coffeeEl, 'click', e => {
      e.stopPropagation();
      handleCoffeeInteraction();
    });

    const handleLogReaderClick = () => {
      if (dayOffset !== 1 || busy || ctx.isFinished()) return;
      const selected = inventory.getSelected?.()?.id;
      if (!logPowered && selected === 'pin_0') {
        sfx.clock();
        teo.setMood(
          'confused',
          L(
            'Pin 0% lắp vô không lên nguồn đâu! Phải tìm cách sạc đầy 100% trước đã! 🔋❌',
            'A 0% battery won’t boot this! Need to charge it to 100% first! 🔋❌'
          )
        );
        return;
      }
      if (!logPowered && selected === 'pin_100') {
        inventory.remove('pin_100');
        logPowered = true;
        pinKnown = true;
        sfx.combine();
        renderLogReaderSvg();
        renderLogModal();
        logModal.open();
        teo.setMood(
          'troll',
          L(
            `BINGO!! Đọc được mật khẩu cổng trường ngày 29/04 (D) từ tương lai rồi: ${dailyPin}!! 😎📟`,
            `BINGO!! Read Apr 29 (D)’s gate PIN from the future archives: ${dailyPin}!! 😎📟`
          )
        );
        return;
      }
      sfx.click();
      renderLogModal();
      logModal.open();
    };
    ctx.on(logReaderEl, 'click', e => {
      e.stopPropagation();
      handleLogReaderClick();
    });

    const handleKeypadInput = key => {
      if (busy || ctx.isFinished()) return;
      if (key === 'C') {
        sfx.click();
        keypadPin = '';
        renderPinScreen();
        return;
      }
      if (key === 'BACK') {
        if (keypadPin.length > 0) {
          sfx.click();
          keypadPin = keypadPin.slice(0, -1);
          renderPinScreen();
        }
        return;
      }
      if (key === 'OK') {
        if (keypadPin.length < 6) {
          sfx.clock();
          return;
        }
        if (keypadPin !== dailyPin) {
          sfx.zap();
          keypadPin = '';
          renderPinScreen();
          teo.setMood(
            'panic',
            L(
              'Sai mật khẩu 6 số rồi!! Mật khẩu ngày D chắc phải qua tương lai D+1 mới có bản lưu trữ! 🔐❌',
              'Wrong 6-digit PIN!! Tomorrow’s archive at D+1 probably logged today’s PIN! 🔐❌'
            )
          );
          return;
        }

        // ĐÚNG PIN!! Kiểm tra xem Thầy Hiệu Trưởng còn đứng canh không!
        keypadModal.close();
        busy = true;
        ctx.finish();

        if (!coffeeSpiked) {
          sfx.zap();
          principal.setMood(
            'rage',
            L(
              'KHOAN ĐÃ TÈO!! SAO EM BIẾT MẬT KHẨU CỔNG TRƯỜNG HÔM NAY HẢ?! TÍNH HACK THỜI GIAN À?! ĐỨNG LẠI!! 📏🚨',
              'HOLD IT TÈO!! HOW DO YOU KNOW TODAY’S GATE PIN?! TIME-HACKING?! FREEZE!! 📏🚨'
            ),
            { autoHide: false }
          );
          teo.setMood('panic', L('Á quên mất Thầy vẫn đang đứng sờ sờ ngay cổng!! 😭📏', 'Oops forgot The Principal is still standing right by the gate!! 😭📏'));
          ctx.run(async () => {
            ctx.shakeStage(260);
            await ctx.wait(1350);
            ctx.lose(
              L('📏 BẮT TẠI TRẬN TRƯỚC CỔNG!', '📏 CAUGHT RED-HANDED!'),
              L(
                'Biết đúng mật khẩu 6 số từ Tương lai D+1 rồi nhưng quên xử lý Thầy ở Quá khứ D-1 — Thầy đứng ngay cạnh bắt tại trận luôn! 🤡📏',
                'Entered the right 6-digit PIN from Future D+1, yet forgot to deal with The Principal in Past D-1—caught red-handed! 🤡📏'
              )
            );
          });
          return;
        }

        // WIN! Đúng PIN + Thầy đang ôm WC do ăn ớt từ D-1!
        sfx.win();
        ctx.scene.setState('gateOpen', true);
        wcBadgeEl.style.display = 'none';
        hud.setBadge(L('⏰ [D] 07:31 (VÀO LỚP!)', '⏰ [D] 07:31 (IN CLASS!)'), {
          variant: 'success',
          date: L('Thứ 4, 29/04/20XX', 'Wed, 29/04/20XX')
        });
        teo.setMood(
          'troll',
          L(
            `Mở khóa ${dailyPin} thành công!! Thầy thì ôm WC từ vụ cà phê D-1, còn Tèo bước vô lớp đúng ngày D!! ⏳🤡🏃`,
            `Unlocked with ${dailyPin}!! Principal is stuck in the WC from D-1’s coffee, and Tèo walks right in at D!! ⏳🤡🏃`
          )
        );
        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: '72%', bottom: '20%', duration: 850 });
          await teo.fadeOut(280);
          ctx.win(
            L('🎉 QUA MÀN 59!', '🎉 LEVEL 59 CLEARED!'),
            L(
              'Đỉnh cao thao túng dòng thời gian: sạc pin xuyên từ D-1 tới D+1 đọc mật khẩu quá khứ, rồi bỏ bột ớt tương lai vào cà phê quá khứ để làm Thầy biến mất ở hiện tại! ⏳🔥🤡',
              'Master of causality: time-charged a dead battery from D-1 to D+1 to read the archived PIN, then spiked yesterday’s coffee with tomorrow’s chili to clear the gate today! ⏳🔥🤡'
            )
          );
        });
        return;
      }

      if (keypadPin.length < 6) {
        sfx.click();
        keypadPin += key;
        renderPinScreen();
      }
    };

    // Bàn phím nhập PIN tại D (click & bàn phím vật lý)
    ctx.on(keypadModal.bodyEl, 'click', e => {
      const btn = e.target.closest('.m59-key-btn');
      if (!btn) return;
      e.stopPropagation();
      handleKeypadInput(btn.dataset.key);
    });
    ctx.on(window, 'keydown', e => {
      if (!keypadModal.isOpen() || busy || ctx.isFinished()) return;
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        handleKeypadInput(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleKeypadInput('BACK');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleKeypadInput('OK');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        keypadModal.close();
      }
    });

    // ---------------------------------------------------------------------
    // HOTSPOTS CỔNG TRƯỚC THEO MỐC THỜI GIAN
    // ---------------------------------------------------------------------
    ctx.scene.hotspot('#trash-can').onClick(
      () => {
        if (busy || ctx.isFinished()) return;

        if (dayOffset === -1) {
          sfx.click();
          teo.setMood('confused', L('Thùng rác ngày D-1 (28/04) mới được dọn sạch bóng rồi! 🗑️', 'Trash at D-1 (Apr 28) is spotless! 🗑️'));
          return;
        }

        if (dayOffset === 0) {
          if (tookDeadBattery) {
            sfx.click();
            teo.say(L('Hốt cục 🔋 Pin 0% ở đây rồi, giờ thùng rác trống trơn!', 'Already grabbed the 🔋 0% Battery here!'));
            return;
          }
          tookDeadBattery = true;
          sfx.pickup();
          inventory.add({
            id: 'pin_0',
            name: L('Pin Máy Quét (0%)', 'Dead Battery (0%)'),
            icon: '🔋',
            desc: L('Hết sạch pin rồi! Nếu cắm vào ổ sạc có điện ở quá khứ thì sao nhỉ?', 'Completely dead! What if we charge it using a live outlet in the past?')
          });
          teo.setMood(
            'troll',
            L(
              'Lượm được cục 🔋 Pin 0% Bác Bảo Vệ làm rớt! Ở D mất điện sạc rồi... thử về D-1 cắm sạc xem! 🔌⏳',
              'Found a dead 🔋 0% Battery! Outlets are dead at D... what about charging it back at D-1?! 🔌⏳'
            )
          );
          return;
        }

        // dayOffset === 1 (D+1)
        if (tookChili) {
          sfx.click();
          teo.say(L('Lấy 🌶️ Bột Ớt Siêu Cay ở đây rồi!', 'Already took the 🌶️ Super Chili Powder!'));
          return;
        }
        tookChili = true;
        sfx.pickup();
        inventory.add({
          id: 'bot_ot',
          name: L('Bột Ớt Siêu Cay X100', 'X100 Chili Powder'),
          icon: '🌶️',
          desc: L('Cực phẩm gây bão WC — rắc vô đồ uống của ai đó trong quá khứ thì hôm sau khỏi ra khỏi nhà vệ sinh!', 'Guaranteed stomach-destroyer—spike someone’s drink in the past and watch tomorrow unfold!')
        });
        teo.setMood(
          'troll',
          L(
            'Chôm được gói 🌶️ Bột Ớt Siêu Cay X100 ở thùng rác D+1!! Mà D-1 hình như thấy Thầy uống cà phê thì phải... 👀☕',
            'Scored 🌶️ X100 Chili Powder from D+1’s trash!! Pretty sure I saw The Principal drinking coffee back at D-1... 👀☕'
          )
        );
      },
      { allowWithItem: true }
    );

    ctx.scene.hotspot('#rules-board').onClick(
      () => {
        if (busy || ctx.isFinished()) return;
        if (dayOffset === 1) {
          handleLogReaderClick();
          return;
        }
        sfx.click();
        if (dayOffset === -1) {
          teo.setMood(
            'confused',
            L('Bảng D-1: "Ngày mai 29/04 chính thức kích hoạt Khóa Số 220V. Cấm học sinh tự ý đi vào cổng hôm qua để lách ngày mai!" 📜⏳', 'D-1 Notice: "Tomorrow Apr 29 activates the 220V PIN Lock. Entering yesterday’s gate causes a Time Paradox!" 📜⏳')
          );
          return;
        }
        teo.setMood(
          'confused',
          L('Bảng D: "Mật khẩu 6 số đổi mỗi ngày. Nhật ký mật khẩu cũ chỉ được lưu tại Máy Đọc Log vào ngày hôm sau (D+1)!" 📜📟', 'D Notice: "6-digit PIN rotates daily. Yesterday’s PIN is only archived on the Log Reader the next day (D+1)!" 📜📟')
        );
      },
      { allowWithItem: true }
    );

    // Bẫy cổng trường ở từng thời đại
    const onGateDoorClick = () => {
      if (busy || ctx.isFinished()) return;

      if (dayOffset === -1) {
        // BẪY NGHỊCH LÝ THỜI GIAN: Cổng D-1 mở sẵn -> Bước vô gặp Tèo Quá Khứ + Cáo Tác Giả!
        busy = true;
        ctx.finish();
        sfx.zap();

        const teoPast = ctx.spawn('teo', {
          as: 'teo_past',
          left: '73%',
          bottom: '13%',
          zIndex: 12,
          mood: 'panic',
          speech: L('Ủa... sao lại có thêm một thằng Tèo giống y tui đứng ngoài cổng vậy?! 😱⏳', 'Wait... why is there ANOTHER Tèo standing at the gate?! 😱⏳')
        });
        const fox = ctx.spawn('author_fox', {
          left: '44%',
          bottom: '12%',
          zIndex: 40,
          mood: 'caught',
          speech: L('NGHỊCH LÝ THỜI GIAN!! Dám chạy về hôm qua tự nhân bản thành 2 Tèo để lách đi học trễ hả?! RESET!! 🦊⏳', 'TIME PARADOX!! Going back to yesterday and cloning yourself into 2 Tèos?! BUSTED!! 🦊⏳')
        });
        teo.setMood('panic', L('Á ĐÙ!! Đụng mặt Tèo Quá Khứ — sập dòng thời gian luôn rồi!! 😱⏳', 'NOOO!! Ran into Past Tèo—timeline collapsing!! 😱⏳'));
        void teoPast;
        void fox;
        ctx.run(async () => {
          ctx.shakeStage(420);
          await ctx.wait(1600);
          ctx.lose(
            L('⏳ NGHỊCH LÝ THỜI GIAN (2 TÈO)!', '⏳ TIME PARADOX (DOUBLE TÈO)!'),
            L(
              'Thấy cổng D-1 mở toang tưởng qua được từ hôm qua — ai ngờ đụng ngay Tèo Quá Khứ tạo thành 2 thằng Tèo làm Cáo Tác Giả ra hốt cả đôi! 🦊⏳🤡',
              'Tried sneaking through D-1’s open gate and collided with Past Tèo—creating a double-Tèo Time Paradox busted by Author Fox! 🦊⏳🤡'
            )
          );
        });
        return;
      }

      if (dayOffset === 1) {
        // BẪY NGÀY LỄ 30/04
        busy = true;
        ctx.finish();
        sfx.clock();
        teo.setMood('cry', L('30/04 trường nghỉ lễ đóng cửa im lìm rồi — vô lớp ngồi một mình tới 02/05 hả trời?! 😭🏖️', 'School is shut for the Apr 30 holiday—sitting alone in class till May 2?! 😭🏖️'));
        ctx.run(async () => {
          await ctx.wait(1100);
          ctx.lose(
            L('🏖️ LẠC SANG NGÀY NGHỈ LỄ 30/04!', '🏖️ STUCK ON APR 30 HOLIDAY!'),
            L(
              'Nhảy tới tương lai 30/04 thì đúng là không bị trễ... vì cả trường nghỉ lễ đóng cửa mất tiêu rồi! Phải vào lớp ở ngày Hiện tại D (29/04) cơ! 🤡📅',
              'Can’t be late on Apr 30 if the entire school is closed for the holiday! You must enter class on Present Day D (Apr 29)! 🤡📅'
            )
          );
        });
        return;
      }

      // dayOffset === 0 (D): Sờ cổng sắt không mở khóa -> Giật 220V!
      busy = true;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á song sắt 220V giật dựng tóc!! Phải bấm vô Ổ Khóa Số (#gate-lock) nhập PIN cơ! ⚡😱', 'Ow ow 220V iron bars!! Gotta click the Keypad Lock (#gate-lock) to enter the PIN! ⚡😱'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'),
          L(
            'Chạm tay trần vô cánh cổng khi chưa nhập mật khẩu ở Ổ Khóa Số (#gate-lock) là ăn ngay 220V! 🤡⚡',
            'Touching the iron gate before unlocking #gate-lock with the 6-digit PIN fries you at 220V! 🤡⚡'
          )
        );
      });
    };

    ctx.scene.hotspot('#gate-doors').onClick(onGateDoorClick);
    ctx.on(gateEntryEl, 'click', e => {
      e.stopPropagation();
      onGateDoorClick();
    });
    ctx.scene.hotspot('#gate-lock').onClick(() => {
      if (busy || ctx.isFinished()) return;
      if (dayOffset !== 0) {
        onGateDoorClick();
        return;
      }
      sfx.click();
      keypadPin = '';
      renderPinScreen();
      keypadModal.open();
    });

    // Thầy Hiệu Trưởng & Bác Bảo Vệ
    principal.onClick(
      () => {
        if (busy || ctx.isFinished()) return;
        sfx.blip();
        if (dayOffset === -1) {
          if (inventory.getSelected?.()?.id === 'bot_ot') {
            handleCoffeeInteraction();
            return;
          }
          principal.say(
            coffeeSpiked
              ? L('Khụ khụ... cà phê nay cay kỳ lạ quá... ☕🥵', 'Cough... weirdly spicy coffee today... ☕🥵')
              : L('Hôm nay 28/04 thầy uống cà phê giám sát lắp ổ sạc! Mai 29/04 đừng hòng trễ nha Tèo! ☕📏', 'Sipping coffee on Apr 28 while checking the new charger! No being late tomorrow, Tèo! ☕📏')
          );
          return;
        }
        principal.say(L('Đứng ngay trước mặt thầy mà đòi nhập mật khẩu vô cổng hả?! Không có cửa đâu em! 📏⚡', 'Trying to punch in a PIN right in front of me?! No chance! 📏⚡'));
      },
      { allowWithItem: true }
    );

    const guardLines = [
      L('... (Tui ngồi chốt xuyên 3 dòng thời gian D-1, D, D+1 mà vẫn vô tri như nhau 🗿⏳)', '... (Sitting in this booth across D-1, D, and D+1 and my head is still empty 🗿⏳)'),
      L('... (Hôm qua tui thấy ổ sạc còn điện, nay cắt điện rồi... chắc mai cũng cắt tiếp 🗿🔌)', '... (That charger had power yesterday, dead today... probably dead tomorrow too 🗿🔌)'),
      L('... (Ủa hình như hồi nãy tui làm rớt cục pin hết điện vô thùng rác ngày 29/04 thì phải... 🗿🔋)', '... (Think I dropped a dead battery in the Apr 29 trash can earlier... 🗿🔋)')
    ];
    guard.onClick(() => {
      if (busy || ctx.isFinished()) return;
      sfx.blip();
      guard.setMood('blank', guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (busy || ctx.isFinished()) return;
      sfx.click();
      guard.setMood('blank', L('Đừng đưa tui, tui ngồi bốt vô tri xuyên không gian thời gian thôi 🗿', 'Don’t hand that to me, I’m just an interdimensional clueless guard 🗿'));
    });

    teo.onClick(
      () => {
        if (busy || ctx.isFinished()) return;
        sfx.blip();
        if (dayOffset === -1) {
          teo.say(L('Quá khứ D-1 (28/04): Ổ cắm tường còn điện xanh, còn trên bậu chốt có ☕ Ly Cà Phê của Thầy! Đừng dại bước vô cổng kẻo đụng Tèo Quá Khứ! ⏳', 'Past D-1 (Apr 28): Wall charger has green power, and The Principal’s ☕ Coffee sits on the ledge! Do NOT walk into the gate! ⏳'));
        } else if (dayOffset === 1) {
          teo.say(L('Tương lai D+1 (30/04): Thùng rác có gì đó mới, còn trên Bảng Nội Quy có 📟 Máy Đọc Log lưu mật khẩu ngày 29/04! 📟', 'Future D+1 (Apr 30): Check Trash and the 📟 Log Reader on the Ruleboard for Apr 29’s PIN! 📟'));
        } else {
          teo.say(L('Hiện tại D (29/04): Dùng ◀ D-1 / D+1 ▶ góc trên phải để thay đổi quá khứ & lấy mật khẩu từ tương lai! ⏳', 'Present D (Apr 29): Use ◀ D-1 / D+1 ▶ at top-right to alter the past & read the future PIN! ⏳'));
        }
      },
      { allowWithItem: true }
    );

    applyTimeline(0, { withFlash: false });
  }
};
