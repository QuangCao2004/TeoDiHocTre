import { createModal, createSceneSwitchBtn } from '../../shared/ui.js';

export const level64 = {
  id: 'level_64',
  styles: [new URL('./level64.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 64: Siêu Lạm Phát Cổng Trường',
    en: 'Level 64: Schoolgate Hyperinflation'
  },
  hint: {
    vi: 'Đi trễ bị phạt 50.000đ (hoặc 5 Phiếu Căn Tin)! Trong túi chỉ có 5k... làm sao đóng đủ phạt mà đừng in tiền giả nhé 👮💸',
    en: 'Fined 50,000đ (or 5 Canteen Vouchers) for being late! You only have 5k... how do you pay up without counterfeiting cash 👮💸'
  },
  hints: [
    {
      vi: 'Bấm Bảng Nội Quy (#rules-board) để đọc kỹ quy định phạt! Đừng dại đem 💵 Tờ 5.000đ ra Tiệm Photo Cô Ba in tiền giả kẻo Chú Công An & Cô GDCD bắt tại trận! Hãy hỏi Cô Căn Tin bên cạnh cổng.',
      en: 'Click the Rules Board (#rules-board) to check the fine rule! Do NOT photocopy your 💵 5,000đ bill or the Police & Civics Teacher will bust you! Talk to Canteen Auntie by the gate.'
    },
    {
      vi: 'Lấy 🎟️ 1 Phiếu Căn Tin (10k) từ Cô Căn Tin rồi mang sang Phố Cổng Trường (⬅️), bỏ vào Máy Photocopy (#photocopier) in 2 lần để gây SIÊU LẠM PHÁT! Phiếu mất giá còn 1 đồng, nhưng Nội Quy vẫn ghi cứng "5 Phiếu"!',
      en: 'Grab 🎟️ 1 Canteen Voucher (10k) from Canteen Auntie, head to School Street (⬅️), and photocopy it TWICE at #photocopier to trigger HYPERINFLATION! Vouchers crash to 1đ each, yet the ruleboard still says "5 Vouchers"!'
    },
    {
      text: {
        vi: '1) Bấm Cô Căn Tin lấy 🎟️ Phiếu Căn Tin.\n2) Sang Phố Cổng Trường, chọn 🎟️ Phiếu Căn Tin bấm vào Máy Photo (#photocopier) 2 lần cho tới khi nổ Siêu Lạm Phát (+999.900%).\n3) Về Cổng Trước, đưa 🎟️ 5 Phiếu Siêu Lạm Phát cho Thầy Hiệu Trưởng!',
        en: '1) Click Canteen Auntie for the 🎟️ Canteen Voucher.\n2) Go to School Street and use the 🎟️ Voucher on #photocopier TWICE until Hyperinflation (+999,900%) hits.\n3) Return to Front Gate and hand the 🎟️ 5 Hyperinflated Vouchers to the Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!inv.has('phieu_canteen') && !inv.has('phieu_100') && !inv.has('phieu_hyper')) {
          if (s.currentScene !== 'school_front') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trước!', '1️⃣ Back to Front Gate!') }];
          }
          return [{ el: s.canteenEl, label: ctx.L('1️⃣ Hỏi Cô Căn Tin lấy 🎟️ Phiếu!', '1️⃣ Get 🎟️ Voucher from Canteen Auntie!') }];
        }

        if (inv.has('phieu_canteen') || inv.has('phieu_100')) {
          if (s.currentScene !== 'school_street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố Cổng Trường!', '2️⃣ Go to School Street!') }];
          }
          const itemId = inv.has('phieu_canteen') ? 'phieu_canteen' : 'phieu_100';
          if (inv.getSelected()?.id !== itemId) {
            return [{ selector: `.tk-inv-slot[data-item-id="${itemId}"]`, label: ctx.L('2️⃣ Chọn 🎟️ Phiếu Căn Tin', '2️⃣ Select 🎟️ Voucher') }];
          }
          return [{ el: '#photocopier', label: ctx.L('2️⃣ Photo tại Máy Cô Ba!', '2️⃣ Photocopy at Cô Ba’s!') }];
        }

        if (s.currentScene !== 'school_front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Về Cổng Trước nộp phạt!', '3️⃣ Return to pay the fine!') }];
        }
        if (inv.getSelected()?.id !== 'phieu_hyper') {
          return [{ selector: '.tk-inv-slot[data-item-id="phieu_hyper"]', label: ctx.L('3️⃣ Chọn 🎟️ 5 Phiếu Lạm Phát', '3️⃣ Select 🎟️ 5 Vouchers') }];
        }
        return [{ el: s.principalEl, label: ctx.L('3️⃣ Đưa Thầy Hiệu Trưởng!', '3️⃣ Give to the Principal!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Chú Công An với Cô GDCD đang đi tuần ngoài phố đó... đừng dại photo tiền mặt nghe chưa 🗿👮',
        en: '... (Blank) Police & Civics Teacher are patrolling the street... don’t photocopy cash 🗿👮'
      }
    },
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Trời đất ơi phạt đi trễ tận 50.000đ!! Trong túi có mỗi tờ 5.000đ lấy gì đóng đây?! (Đọc lại Nội Quy thử coi...) 😭💸',
        en: '50,000đ fine for being late?! I only have 5,000đ!! (Let’s check the Rules Board...) 😭💸'
      }
    },
    principal: {
      left: '68%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Nộp đủ 50.000đ tiền phạt (hoặc đúng 5 Phiếu Căn Tin 10k ghi trên Nội Quy) rồi mới mở cổng! Không thiếu một xu!! 📏💸',
        en: 'Pay the full 50,000đ fine (or 5 × 10k Canteen Vouchers as posted on the Rules Board) before I open this gate!! 📏💸'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const canteenAunt = ctx.spawn('canteen_aunt', {
      left: '44%',
      bottom: '13%',
      zIndex: 9,
      mood: 'normal',
      speech: {
        vi: 'Nay Thầy bắt đóng phạt bằng tiền hoặc Phiếu Căn Tin đó con... cô còn dư đúng 1 phiếu nè! 🎟️',
        en: 'Principal’s taking cash or Canteen Vouchers today... I happen to have 1 spare voucher here! 🎟️'
      }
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
    vendor.setVisible(false);

    const police = ctx.spawn('police', {
      left: '48%',
      bottom: '13%',
      zIndex: 14,
      mood: 'normal',
      speech: ''
    });
    police.setVisible(false);

    const civicTeacher = ctx.spawn('civic_teacher', {
      left: '62%',
      bottom: '13%',
      zIndex: 14,
      mood: 'normal',
      speech: ''
    });
    civicTeacher.setVisible(false);

    let currentScene = 'school_front'; // 'school_front' | 'school_street'
    let gotVoucher = false;
    let inflationStage = 0; // 0: 10k/phiếu | 1: 100đ/phiếu (+9,900%) | 2: 1đ/phiếu (+999,900%)
    let copierBusy = false;
    let customDrawingDataUrl = null;

    ctx.state.getHintState = () => ({
      currentScene,
      canteenEl: canteenAunt.el,
      principalEl: principal.el
    });

    // Tèo có sẵn 5.000đ trong túi
    inventory.add({
      id: 'to_5k',
      name: L('Tờ 5.000đ', '5,000đ Bill'),
      icon: '💵',
      desc: L(
        'Tờ tiền lẻ duy nhất của Tèo — không đủ 50k đóng phạt, và TUYỆT ĐỐI đừng mang đi photo thành tiền giả!',
        'Tèo’s only cash—not enough for a 50k fine, and DO NOT photocopy it into counterfeit money!'
      )
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:15 (PHẠT 50K!)', '⏰ 07:15 (50K FINE!)'), {
      variant: 'danger',
      date: L('Thứ 7, 09/05/20XX • Kinh Tế', 'Sat, 09/05/20XX • Econ')
    });

    // ---------------------------------------------------------------------
    // MODAL BẢNG NỘI QUY (thêm quy định phạt vào chính #rules-board)
    // ---------------------------------------------------------------------
    const rulesModal = createModal(ctx, {
      id: 'm64-rules-modal',
      title: L('📜 BẢNG NỘI QUY CỔNG TRƯỜNG', '📜 SCHOOL GATE RULES BOARD'),
      bodyHtml: `
        <div class="m64-rules-sheet">
          <div><strong>${L('TRƯỜNG THCS TROLL — THÔNG BÁO MỚI:', 'TROLL MIDDLE SCHOOL — NEW NOTICE:')}</strong></div>
          <ul>
            <li>${L('Đóng cổng đúng 07:00:00 sáng.', 'Gate locks at 07:00:00 AM sharp.')}</li>
            <li class="m64-rules-highlight">${L('Đi trễ sau 07:00 phải đóng phạt: 50.000đ HOẶC đúng 5 Phiếu Căn Tin (1 Phiếu = 10k)!', 'Late arrivals after 07:00 must pay: 50,000đ OR exactly 5 Canteen Vouchers (1 Voucher = 10k)!')}</li>
            <li>${L('Cấm tuyệt đối hành vi in/tiêu thụ tiền giả (Điều 207 BLHS — Chú Công An & Cô GDCD xử lý thẳng tay!).', 'Strictly NO counterfeiting cash (Penal Code Art. 207 — Police & Civics Teacher enforce immediately!).')}</li>
          </ul>
        </div>
      `,
      closeOnBackdrop: true
    });

    // ---------------------------------------------------------------------
    // MODAL VẼ GIẤY A4 TỰ DO + PREVIEW TÁC PHẨM
    // ---------------------------------------------------------------------
    const drawModal = createModal(ctx, {
      id: 'm64-draw-modal',
      title: L('🎨 VẼ LÊN TỜ GIẤY A4', '🎨 DRAW ON A4 PAPER'),
      bodyHtml: `
        <div class="m64-draw-wrap">
          <canvas id="m64-draw-canvas" class="m64-draw-canvas" width="400" height="225"></canvas>
          <div class="m64-draw-tools">
            <div class="m64-color-row">
              <button type="button" class="m64-color-btn is-active" data-color="#0f172a" style="background:#0f172a;" title="Đen"></button>
              <button type="button" class="m64-color-btn" data-color="#16a34a" style="background:#16a34a;" title="Xanh lá"></button>
              <button type="button" class="m64-color-btn" data-color="#7c3aed" style="background:#7c3aed;" title="Tím"></button>
              <button type="button" class="m64-color-btn" data-color="#2563eb" style="background:#2563eb;" title="Xanh dương"></button>
              <button type="button" class="m64-color-btn" data-color="#dc2626" style="background:#dc2626;" title="Đỏ"></button>
              <button type="button" class="m64-color-btn" data-color="#eab308" style="background:#eab308;" title="Vàng"></button>
            </div>
            <div class="m64-draw-actions">
              <button type="button" id="m64-draw-size" class="tk-btn">${L('🖌️ Vừa', '🖌️ Med')}</button>
              <button type="button" id="m64-draw-clear" class="tk-btn">${L('🧹 Xóa', '🧹 Clear')}</button>
              <button type="button" id="m64-draw-save" class="tk-btn tk-btn-primary">${L('✅ Xong!', '✅ Done!')}</button>
            </div>
          </div>
          <div style="font-size:0.76rem;color:#475569;font-weight:700;text-align:center;">
            ${L('Muốn vẽ tiền 500k hay vẽ gì lên tờ A4 cũng được — xong đem đi in hoặc nộp thử! 🤡', 'Draw a 500k bill or whatever doodle you want—then photocopy or hand it in! 🤡')}
          </div>
        </div>
      `,
      closeOnBackdrop: true
    });

    const drawCanvas = drawModal.bodyEl.querySelector('#m64-draw-canvas');
    const drawCtx = drawCanvas.getContext('2d');
    const sizeBtn = drawModal.bodyEl.querySelector('#m64-draw-size');
    const clearBtn = drawModal.bodyEl.querySelector('#m64-draw-clear');
    const saveDrawBtn = drawModal.bodyEl.querySelector('#m64-draw-save');

    let brushColor = '#0f172a';
    let brushSize = 4;
    let isDrawing = false;
    let hasInk = false;
    let lastDrawPt = null;

    const resetDrawCanvas = () => {
      drawCtx.fillStyle = '#ffffff';
      drawCtx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);
      drawCtx.strokeStyle = '#cbd5e1';
      drawCtx.lineWidth = 2;
      drawCtx.setLineDash([6, 5]);
      drawCtx.strokeRect(8, 8, drawCanvas.width - 16, drawCanvas.height - 16);
      drawCtx.setLineDash([]);
      hasInk = false;
    };
    resetDrawCanvas();

    const getCanvasPos = e => {
      const rect = drawCanvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * drawCanvas.width,
        y: ((e.clientY - rect.top) / rect.height) * drawCanvas.height
      };
    };

    ctx.on(drawCanvas, 'pointerdown', e => {
      e.preventDefault();
      e.stopPropagation();
      isDrawing = true;
      hasInk = true;
      lastDrawPt = getCanvasPos(e);
      drawCtx.fillStyle = brushColor;
      drawCtx.beginPath();
      drawCtx.arc(lastDrawPt.x, lastDrawPt.y, brushSize / 2, 0, Math.PI * 2);
      drawCtx.fill();
    });

    ctx.on(window, 'pointermove', e => {
      if (!isDrawing) return;
      const pt = getCanvasPos(e);
      drawCtx.strokeStyle = brushColor;
      drawCtx.lineWidth = brushSize;
      drawCtx.lineCap = 'round';
      drawCtx.lineJoin = 'round';
      drawCtx.beginPath();
      drawCtx.moveTo(lastDrawPt.x, lastDrawPt.y);
      drawCtx.lineTo(pt.x, pt.y);
      drawCtx.stroke();
      lastDrawPt = pt;
    });

    ctx.on(window, 'pointerup', () => {
      isDrawing = false;
      lastDrawPt = null;
    });

    drawModal.bodyEl.querySelectorAll('.m64-color-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        sfx.click();
        brushColor = btn.dataset.color;
        drawModal.bodyEl.querySelectorAll('.m64-color-btn').forEach(b => {
          b.classList.toggle('is-active', b === btn);
        });
      });
    });

    ctx.on(sizeBtn, 'click', e => {
      e.stopPropagation();
      sfx.click();
      brushSize = brushSize === 4 ? 9 : brushSize === 9 ? 2 : 4;
      sizeBtn.textContent =
        brushSize === 2 ? L('🖌️ Mảnh', '🖌️ Thin') : brushSize === 4 ? L('🖌️ Vừa', '🖌️ Med') : L('🖌️ To', '🖌️ Thick');
    });

    ctx.on(clearBtn, 'click', e => {
      e.stopPropagation();
      sfx.click();
      resetDrawCanvas();
    });

    ctx.on(saveDrawBtn, 'click', e => {
      e.stopPropagation();
      if (!hasInk) {
        sfx.clock();
        teo.say(L('Vẽ ít nhất 1 nét lên tờ giấy A4 đã chứ!! 🎨', 'Draw at least one stroke on the A4 paper first!! 🎨'));
        return;
      }
      customDrawingDataUrl = drawCanvas.toDataURL('image/png');
      drawModal.close();
      sfx.pickup();
      inventory.remove('tien_tu_ve');
      inventory.remove('tien_tu_ve_in');
      inventory.add({
        id: 'tien_tu_ve',
        name: L('Giấy Tự Vẽ', 'Hand-Drawn Paper'),
        icon: '🎨',
        desc: L(
          'Tác phẩm nghệ thuật tự vẽ lên giấy A4! Có thể đem bỏ vô Máy Photo in hàng loạt hoặc đưa thẳng cho Thầy xem sao 🤡',
          'Your custom A4 masterpiece! Photocopy it or try handing it straight to the Principal 🤡'
        )
      });
      teo.setMood(
        'troll',
        L(
          'Vẽ xong tuyệt tác rồi!! Bỏ vô Máy Photo nhân bản hoặc đem nộp thử cho Thầy Hiệu Trưởng coi sao 🤡🎨',
          'Masterpiece complete!! Photocopy it or try handing it to the Principal 🤡🎨'
        )
      );
    });

    const artPreviewEl = document.createElement('div');
    artPreviewEl.id = 'm64-art-preview';
    artPreviewEl.innerHTML = `
      <img id="m64-art-img" alt="Hand-drawn A4" />
      <span>${L('👆 "TIỀN" TÈO TỰ VẼ NỘP PHẠT', '👆 TÈO’S HAND-DRAWN "MONEY"')}</span>
    `;
    ctx.overlay(artPreviewEl);
    const artImgEl = artPreviewEl.querySelector('#m64-art-img');
    ctx.onCleanup(() => artPreviewEl.classList.remove('show'));

    // ---------------------------------------------------------------------
    // OVERLAYS: Bảng tỷ giá Lạm Phát & Mưa Phiếu
    // ---------------------------------------------------------------------
    const tickerEl = document.createElement('div');
    tickerEl.id = 'm64-ticker';
    tickerEl.innerHTML = `
      <span class="m64-ticker-rate" id="m64-rate"></span>
      <span class="m64-ticker-inf" id="m64-inf"></span>
    `;
    ctx.overlay(tickerEl);
    const rateEl = tickerEl.querySelector('#m64-rate');
    const infEl = tickerEl.querySelector('#m64-inf');

    const rainEl = document.createElement('div');
    rainEl.id = 'm64-voucher-rain';
    for (let i = 0; i < 18; i++) {
      const span = document.createElement('span');
      span.className = 'm64-voucher-fly';
      span.textContent = '🎟️';
      span.style.left = `${(i * 5.6 + Math.random() * 3).toFixed(1)}%`;
      span.style.animationDuration = `${(2.6 + Math.random() * 2.2).toFixed(2)}s`;
      span.style.animationDelay = `${(-Math.random() * 4).toFixed(2)}s`;
      rainEl.appendChild(span);
    }
    ctx.overlay(rainEl);

    const renderTicker = () => {
      infEl.classList.remove('is-warning', 'is-hyper');
      if (inflationStage === 0) {
        rateEl.textContent = L('🎟️ 1 Phiếu = 10.000đ', '🎟️ 1 Voucher = 10,000đ');
        infEl.textContent = L('Lạm phát: 0%', 'Inflation: 0%');
      } else if (inflationStage === 1) {
        rateEl.textContent = L('📉 1 Phiếu = 100đ', '📉 1 Voucher = 100đ');
        infEl.textContent = L('Lạm phát: +9.900%!', 'Inflation: +9,900%!');
        infEl.classList.add('is-warning');
      } else {
        rateEl.textContent = L('📉 1 Phiếu = 1đ (Giấy vụn!)', '📉 1 Voucher = 1đ (Worthless!)');
        infEl.textContent = L('🔥 SIÊU LẠM PHÁT +999.900%', '🔥 HYPERINFLATION +999,900%');
        infEl.classList.add('is-hyper');
        rainEl.classList.add('show');
      }
    };
    renderTicker();

    // ---------------------------------------------------------------------
    // NÚT CHUYỂN CẢNH
    // ---------------------------------------------------------------------
    const navBtn = createSceneSwitchBtn(ctx, {
      initialText: L('⬅️ Sang Phố Cổng Trường', '⬅️ Go to School Street'),
      className: 'is-left',
      onClick: () => {
        if (copierBusy || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') {
          enterSchoolStreet();
        } else {
          enterSchoolFront();
        }
      }
    });

    const syncUI = () => {
      if (currentScene === 'school_front') {
        navBtn.setState(L('⬅️ Sang Phố Cổng Trường', '⬅️ Go to School Street'), { left: true });
        principal.setVisible(true);
        guard.setVisible(true);
        canteenAunt.setVisible(true);
        vendor.setVisible(false);
        police.setVisible(false);
        civicTeacher.setVisible(false);
        teo.setPos({ left: '14%', bottom: '13%', zIndex: 10 });
      } else {
        navBtn.setState(L('➡️ Về Cổng Trường', '➡️ Back to Front Gate'), { right: true });
        principal.setVisible(false);
        guard.setVisible(false);
        canteenAunt.setVisible(false);
        vendor.setVisible(true);
        police.setVisible(false);
        civicTeacher.setVisible(false);
        teo.setPos({ left: '24%', bottom: '13%', zIndex: 10 });
      }
    };

    // ---------------------------------------------------------------------
    // BẪY & CÁC TƯƠNG TÁC TẠI CỔNG TRƯỚC
    // ---------------------------------------------------------------------
    canteenAunt.onClick(
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return;
        if (!gotVoucher) {
          gotVoucher = true;
          sfx.pickup();
          inventory.add({
            id: 'phieu_canteen',
            name: L('Phiếu Căn Tin (10k)', 'Canteen Voucher (10k)'),
            icon: '🎟️',
            desc: L(
              '1 tờ Phiếu Căn Tin trường tự phát hành (không phải tiền Nhà nước!), giá trị hiện tại: 10.000đ.',
              '1 school-issued Canteen Voucher (NOT legal tender!), current value: 10,000đ.'
            )
          });
          canteenAunt.setMood(
            'troll',
            L(
              'Cô cho con 1 tờ 🎟️ Phiếu Căn Tin (10k) này! Nhưng Thầy đòi tận 5 Phiếu mới cho qua cổng cơ!',
              'Here’s 1 spare 🎟️ Canteen Voucher (10k)! Too bad the Principal wants 5 of them!'
            )
          );
          teo.setMood(
            'troll',
            L(
              'Khoan đã!! Phiếu Căn Tin là giấy nội bộ trường tự in... chứ đâu phải tiền mặt Nhà nước đâu nhỉ?! 🤔🖨️',
              'Wait a second!! Canteen Vouchers are internal school coupons... NOT government currency?! 🤔🖨️'
            )
          );
          return;
        }

        if (inflationStage === 0) {
          canteenAunt.say(L('1 Phiếu đang bằng 10.000đ — mới có 1 tờ chưa đủ 5 Phiếu đâu con!', '1 Voucher is worth 10,000đ—1 alone won’t cover 5 Vouchers!'));
        } else if (inflationStage === 1) {
          canteenAunt.setMood(
            'shock',
            L(
              'Trời đất ơi ai rải Phiếu Căn Tin ngập phố vậy?! Ổ bánh mì của cô vừa tăng giá lên 200 Phiếu rồi nè!! 📉😱',
              'Goodness me, who flooded the street with vouchers?! My bánh mì just inflated to 200 Vouchers!! 📉😱'
            )
          );
        } else {
          canteenAunt.setMood(
            'shock',
            L(
              'TOANG HẾT RỒI!! Siêu lạm phát 1 triệu % — 5 Phiếu giờ trị giá đúng 5 đồng không mua nổi cây tăm!! 😭📉',
              'TOTAL COLLAPSE!! Hyperinflation hit 1 million %—5 Vouchers are worth 5đ, can’t even buy a toothpick!! 😭📉'
            )
          );
        }
      },
      { allowWithItem: true }
    );

    guard.onClick(
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return;
        guard.say(
          inflationStage >= 2
            ? L('... (Vô tri) Ngoài kia phiếu bay như mưa luôn kìa... kinh tế trường sập rồi 🗿📉', '... (Blank) Vouchers raining like snow outside... school economy just crashed 🗿📉')
            : L('... (Vô tri) Tiền giả là Chú Công An + Cô GDCD hốt liền đó nha cháu... còn giấy lộn thì hông sao 🗿👮', '... (Blank) Counterfeit cash gets Police & Civics Teacher on you... internal coupons though, they don’t care 🗿👮')
        );
      },
      { allowWithItem: true }
    );

    principal.onClick(() => {
      if (currentScene !== 'school_front' || ctx.isFinished()) return;
      sfx.click();
      principal.setMood(
        'strict',
        L('Đóng đủ 50.000đ hoặc 5 Phiếu Căn Tin vào đây! Coi kỹ Bảng Nội Quy đi em 📏', 'Pay 50,000đ or 5 Canteen Vouchers! Check the Rules Board carefully 📏')
      );
    });

    principal.onUse(
      'to_5k',
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return false;
        sfx.clock();
        principal.setMood(
          'strict',
          L('Có 5.000đ đòi đóng phạt 50.000đ hả Tèo?! Thiếu 45.000đ nữa nha em 📏', 'Trying to pay a 50,000đ fine with 5,000đ?! You’re 45,000đ short 📏')
        );
        return false;
      },
      { consume: false }
    );

    principal.onUse(
      'phieu_canteen',
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return false;
        sfx.clock();
        principal.setMood(
          'strict',
          L('Mới có 1 Phiếu Căn Tin à! Bảng Nội Quy ghi rõ 5 Phiếu mới cho vào nhé 📏', 'That’s only 1 Canteen Voucher! Ruleboard clearly says 5 Vouchers 📏')
        );
        return false;
      },
      { consume: false }
    );

    const handleHandDrawnToPrincipal = (isPrintedCopy = false) => {
      if (currentScene !== 'school_front' || ctx.isFinished()) return false;
      ctx.finish();
      navBtn.el.style.display = 'none';
      if (customDrawingDataUrl) {
        artImgEl.src = customDrawingDataUrl;
        artPreviewEl.classList.add('show');
      }
      sfx.zap();
      ctx.shakeStage(360);

      teo.setMood(
        'troll',
        isPrintedCopy
          ? L(
              'Dạ em tự vẽ bằng tất cả tâm huyết rồi đem đi photo hẳn 100 tờ nộp phạt cho Thầy đây ạ!! 🎨🖨️',
              'Drawn with pure passion and photocopied 100 times for my fine, Principal!! 🎨🖨️'
            )
          : L(
              'Dạ không đủ 50k nên em tự vẽ hẳn tờ mới tinh nộp phạt cho Thầy đây ạ!! 🎨💵',
              'Didn’t have 50k so I drew you a brand-new bill from scratch, Principal!! 🎨💵'
            ),
        { autoHide: false }
      );

      ctx.run(async () => {
        await ctx.wait(1250);
        principal.setMood(
          'rage',
          L(
            'CÁI QUÁI GÌ THẾ NÀY HẢ TÈO?! EM LẤY GIẤY A4 VẼ NGUỆCH NGOẠC RỒI NỘP PHẠT CHO THẦY À?! COI THẦY LÀ TRẺ MẪU GIÁO HẢ?! VÀO PHÒNG HỘI ĐỒNG NGAY!! 📏🤬🔥',
            'WHAT ON EARTH IS THIS DOODLE, TÈO?! YOU DREW ON A4 PAPER AND TRIED PAYING ME WITH IT?! DO I LOOK LIKE A TODDLER TO YOU?! PRINCIPAL’S OFFICE NOW!! 📏🤬🔥'
          ),
          { autoHide: false }
        );
        teo.setMood('cry', L('Huhu em vẽ đẹp vậy mà Thầy chê!! 😭🎨', 'Boohoo I worked so hard on that drawing!! 😭🎨'));
        await ctx.wait(1350);
        ctx.lose(
          L('🎨 BỊ THẦY CHỬI VÌ VẼ "TIỀN" BẬY!', '🎨 ROASTED FOR HAND-DRAWN "MONEY"!'),
          L(
            'Tưởng vẽ đại lên giấy A4 rồi photo là qua mặt được Thầy Hiệu Trưởng — bị Thầy chửi cho một trận rồi tống thẳng vô Phòng Hội Đồng luôn 🤡📏',
            'Thought doodling on A4 paper and photocopying it would fool the Principal—got roasted into next week and sent straight to his office 🤡📏'
          )
        );
      });
      return false;
    };

    principal.onUse('tien_tu_ve', () => handleHandDrawnToPrincipal(false), { consume: false });
    principal.onUse('tien_tu_ve_in', () => handleHandDrawnToPrincipal(true), { consume: false });

    principal.onUse(
      'phieu_100',
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return false;
        sfx.clock();
        principal.setMood(
          'strict',
          L(
            'Khoan... sao tự dưng giá 1 Phiếu tụt còn 100đ vậy?! Nhưng đưa nhiều quá cũng không nhận — hoặc làm nó mất giá hẳn luôn hay sao?! 🤨📉',
            'Wait... why did 1 Voucher drop to 100đ?! Still not accepting random bundles—unless you crash it further?! 🤨📉'
          )
        );
        return false;
      },
      { consume: false }
    );

    // ĐÁP ÁN THẮNG: Đưa 5 Phiếu Siêu Lạm Phát (trị giá thực = 5 đồng!) cho Thầy Hiệu Trưởng!
    principal.onUse(
      'phieu_hyper',
      () => {
        if (currentScene !== 'school_front' || ctx.isFinished()) return false;
        ctx.finish();
        navBtn.el.style.display = 'none';
        sfx.win();

        teo.setMood(
          'troll',
          L(
            'Dạ em nộp ĐÚNG 5 Phiếu Căn Tin y như bảng Nội Quy Thầy ghi nha! (Trị giá thực theo thị trường: 5 đồng 🤡📉)',
            'Here are EXACTLY 5 Canteen Vouchers as written on your ruleboard! (Actual market value: 5đ 🤡📉)'
          ),
          { autoHide: false }
        );

        ctx.run(async () => {
          await ctx.wait(1500);
          canteenAunt.setMood(
            'shock',
            L(
              'THẦY ƠI ĐỪNG NHẬN!! Siêu lạm phát 1 triệu % rồi, 5 Phiếu đó giờ không mua nổi 1 hạt muối luôn!! 😭📉',
              'DON’T TAKE THEM PRINCIPAL!! Hyperinflation hit 1 million %—those 5 Vouchers can’t buy a grain of salt!! 😭📉'
            ),
            { autoHide: false }
          );
          await ctx.wait(1600);
          principal.setMood(
            'dizzy',
            L(
              'HẢ?! 5 tờ giấy vụn trị giá 5 đồng luôn rồi hả?! BÃI BỎ PHIẾU CĂN TIN KHẨN CẤP!! Cấm lưu hành từ hôm nay!! Thôi em vô lớp lẹ trước khi sập luôn nền kinh tế trường!! 😵‍💫📏',
              'WHAT?! 5 worthless scraps worth 5đ total?! EMERGENCY DECREE: CANTEEN VOUCHERS ABOLISHED IMMEDIATELY!! Get to class before you collapse the whole school economy!! 😵‍💫📏'
            ),
            { autoHide: false }
          );
          ctx.scene.setState('gateOpen', true);
          await ctx.wait(1050);
          await teo.moveTo({ left: '54%', bottom: '18%', duration: 850 });
          await teo.fadeOut(420);
          ctx.win(
            L('📉 SIÊU LẠM PHÁT — BÃI BỎ PHIẾU KHẨN CẤP!', '📉 HYPERINFLATION — EMERGENCY VOUCHER BAN!'),
            L(
              'Không thèm in tiền giả phạm pháp! Tèo photo vô tội vạ Phiếu Căn Tin gây siêu lạm phát +999.900%, biến 5 Phiếu từ 50.000đ thành 5 đồng giấy vụn khiến Thầy Hiệu Trưởng phải ký lệnh bãi bỏ Phiếu Căn Tin khẩn cấp! 💸🤡',
              'Zero illegal counterfeiting! Tèo mass-printed Canteen Vouchers to spark +999,900% hyperinflation, crashing 5 Vouchers from 50,000đ to 5đ and forcing an emergency voucher ban! 💸🤡'
            )
          );
        });
        return true;
      },
      { consume: true }
    );

    const bindSchoolFrontHotspots = () => {
      const s = ctx.scene;
      s.setState('gateOpen', false);

      s.hotspot('#rules-board').onClick(
        () => {
          if (currentScene !== 'school_front' || ctx.isFinished()) return;
          sfx.click();
          rulesModal.open();
          teo.say(
            L(
              'Nội Quy ghi rõ: "Đóng phạt 50.000đ HOẶC đúng 5 Phiếu Căn Tin"!! 👀📜',
              'Rules Board says: "Pay 50,000đ OR exactly 5 Canteen Vouchers"!! 👀📜'
            )
          );
        },
        { allowWithItem: true }
      );

      s.hotspot('#gate-doors').onClick(() => {
        ctx.finish();
        sfx.zap();
        ctx.shakeStage(360);
        teo.setMood('cry', L('Á Á CỔNG 220V CHƯA ĐÓNG PHẠT MÀ DÁM ĐỤNG!! ⚡😵', 'AAAH 220V GATE—SHOULDN’T TOUCH BEFORE PAYING!! ⚡😵'));
        ctx.run(async () => {
          await ctx.wait(720);
          ctx.lose(
            L('⚡ CHƯA NỘP PHẠT ĐÃ SỜ CỔNG!', '⚡ FRIED BEFORE PAYING FINE!'),
            L('Chưa đóng đủ phạt cho Thầy mà thò tay vô cổng 220V là dựng tóc đứng liền 🤡⚡', 'Touched the 220V gate without paying the Principal’s fine—instant fried hair 🤡⚡')
          );
        });
      });

      s.hotspot('#gate-lock').onClick(() => {
        sfx.click();
        teo.say(L('Khóa 220V nối thẳng vô ví Thầy Hiệu Trưởng luôn rồi — phải đóng phạt hợp pháp thôi!', '220V lock is wired straight to the Principal’s mood—gotta pay up legally!'));
      });
    };

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC TẠI PHỐ CỔNG TRƯỜNG (CÔ XIÊN BẨN, PHOTO CÔ BA, CÔNG AN & GDCD)
    // ---------------------------------------------------------------------
    vendor.onClick(
      () => {
        if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return;
        sfx.click();
        if (inflationStage === 0) {
          vendor.setMood(
            'normal',
            L(
              'Xiên bẩn 5k/que, trà tắc 10k nhé con! Mà nay nhớ né Chú Công An ra nha, chú đứng canh gắt lắm 🍢👮',
              'Skewers 5k each, kumquat tea 10k! Watch out for the Police patrolling today though 🍢👮'
            )
          );
        } else if (inflationStage === 1) {
          vendor.setMood(
            'shock',
            L(
              'Ủa khoan!! Ai in Phiếu Căn Tin đầy đường làm tiền mất giá dữ vậy?! Xiên bẩn giờ lên 500 Phiếu/que nha!! 🍢📉',
              'Wait?! Who flooded the street with vouchers?! Skewers just spiked to 500 Vouchers each!! 🍢📉'
            )
          );
        } else {
          vendor.setMood(
            'troll',
            L(
              'SIÊU LẠM PHÁT RỒI CON ƠI!! 1 que xiên bẩn giờ giá 50.000 Phiếu nha, 5 Phiếu của Thầy Hiệu Trưởng hết thời rồi 🤡🍢',
              'HYPERINFLATION IS HERE!! 1 skewer costs 50,000 Vouchers now—the Principal’s 5-Voucher rule is doomed 🤡🍢'
            )
          );
        }
      },
      { allowWithItem: true }
    );

    const bindSchoolStreetHotspots = () => {
      const s = ctx.scene;
      s.setState('copierRunning', false);

      s.hotspot('#net-glass-door').onClick(
        () => {
          if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return;
          ctx.finish();
          navBtn.el.style.display = 'none';
          sfx.click();
          teo.setMood(
            'troll',
            L(
              'Thôi có 5k vô Net Hỏa Long máy lạnh 16°C cày 1 ván cho quên nỗi buồn bị phạt 🤡🎮',
              'Might as well spend my 5k on 16°C AC and one MOBA match to forget this fine 🤡🎮'
            )
          );
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', bottom: '18%', duration: 950 });
            await teo.fadeOut(420);
            await ctx.wait(300);
            ctx.lose(
              L('🎮 BỎ HỌC ĐI NET!', '🎮 DITCHED SCHOOL FOR THE CYBER CAFE!'),
              L(
                'Cầm 5k chui vô Cybernet Hỏa Long ngồi cày rank thay vì giải bài toán Kinh tế học — Thầy gọi phụ huynh thẳng ra tiệm Net luôn 🤡',
                'Snuck into Cybernet Hỏa Long with your 5k instead of solving Economics—Principal called your parents straight to your PC 🤡'
              )
            );
          });
        },
        { allowWithItem: true }
      );

      s.hotspot('#skewer-tray').onClick(
        () => {
          sfx.click();
          vendor.say(
            inflationStage >= 2
              ? L('Xiên bẩn giờ 50.000 Phiếu/que đó con — siêu lạm phát rồi!! 🍢📉', 'Skewers are 50,000 Vouchers each now—total hyperinflation!! 🍢📉')
              : L('5k chỉ mua được 1 que xiên ăn cho đỡ đói thôi, không giúp con đóng đủ 50k đâu!', '5k only buys 1 skewer—doesn’t pay off a 50k fine!')
          );
        },
        { allowWithItem: true }
      );

      s.hotspot('#kumquat-tea').onClick(
        () => {
          sfx.click();
          vendor.say(L('Trà tắc 10k/ly — Tèo có 5k mua hông nổi đâu nha con 🍋', 'Kumquat tea is 10k—your 5k isn’t enough, kiddo 🍋'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#paper-stack').onClick(
        () => {
          if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return;
          sfx.click();
          drawModal.open();
        },
        { allowWithItem: true }
      );

      s.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return;
          sfx.click();
          teo.say(L('Bút màu đủ loại luôn! Lấy tờ giấy A4 (#paper-stack) ở tiệm Photo kế bên để vẽ thử xem 🎨', 'Tons of colored markers! Click the A4 stack (#paper-stack) next door to draw something 🎨'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#photocopier').onClick(() => {
        sfx.click();
        teo.say(
          gotVoucher
            ? L('Máy Photocopy Cô Ba siêu tốc! Chọn thử xem bỏ món nào trong túi vào photo... (nhớ cẩn thận Chú Công An & Cô GDCD 👀)', 'Cô Ba’s high-speed Photocopier! Pick something from your bag to copy... (watch out for Police & Civics Teacher 👀)')
            : L('Máy Photocopy Cô Ba đang rảnh! Nhưng bỏ gì vô photo bây giờ... đừng bỏ tiền mặt nha, hỏi Cô Căn Tin thử coi!', 'Cô Ba’s Photocopier is ready! Need something legal to copy—ask Canteen Auntie!')
        );
      });

      // BẪY: Photo Tờ 5.000đ -> In tiền giả -> Chú Công An + Cô GDCD cùng xuất hiện (cô bó tay luôn)!!
      s.hotspot('#photocopier').onUse(
        'to_5k',
        () => {
          if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return false;
          copierBusy = true;
          ctx.finish();
          s.setState('copierRunning', true);
          sfx.combine();

          teo.setMood('troll', L('Hehe photo 10 tờ 5.000đ là đủ 50k liền chứ gì!! 🤡💵', 'Hehe photocopy ten 5,000đ bills and boom—50k!! 🤡💵'));

          ctx.run(async () => {
            await ctx.wait(600);
            police.setVisible(true);
            police.setPos({ left: '48%', bottom: '13%', zIndex: 14 });
            civicTeacher.setVisible(true);
            civicTeacher.setPos({ left: '62%', bottom: '13%', zIndex: 14 });
            vendor.setMood('shock', L('Ối giời ơi!! Công an tới bắt Tèo in tiền giả kìa!! 🍢😱', 'Oh my!! Police are busting Tèo for counterfeiting!! 🍢😱'));

            sfx.zap();
            ctx.shakeStage(320);
            police.setMood(
              'troll',
              L(
                'Á À!! CHÚ RÌNH NÃY GIỜ RỒI!! BẮT QUẢ TANG IN TIỀN GIẢ (ĐIỀU 207 BLHS)!! LÊN PHƯỜNG UỐNG TRÀ NGAY!! 👮🚨💵',
                'AHA!! BEEN WATCHING YOU!! CAUGHT COUNTERFEITING CURRENCY RED-HANDED!! DOWN TO THE STATION FOR TEA NOW!! 👮🚨💵'
              ),
              { autoHide: false }
            );
            await ctx.wait(1350);

            civicTeacher.setMood(
              'shock',
              L(
                'Trời đất ơi Tèo!! Mấy tiết GDCD về Pháp luật & Tiền tệ cô dạy rồi mà em không nhớ hả?! Chú công an bắt rồi cô bó tay luôn đó!! 📚🤦‍♀️',
                'Good grief, Tèo!! I literally taught you Law & Currency in Civics class—don’t you remember?! Even I can’t save you from the Police now!! 📚🤦‍♀️'
              ),
              { autoHide: false }
            );
            teo.setMood('cry', L('Huhu em quên mất bài GDCD tiết trước rồi Cô ơi!! 😭🚓', 'Boohoo I forgot last week’s Civics lesson!! 😭🚓'));
            await ctx.wait(1400);

            ctx.lose(
              L('🚓 IN TIỀN GIẢ — CÔ GDCD CŨNG BÓ TAY!', '🚓 COUNTERFEITING — CIVICS TEACHER GIVES UP!'),
              L(
                'Cô GDCD đã dạy Luật Phòng Chống Tiền Giả rồi mà vẫn đem 5.000đ đi photocopy! Chú Công An từ đâu lòi ra bắt tại trận, Cô GDCD cũng bó tay toàn tập 🤡👮📚',
                'You skipped the Civics lesson on anti-counterfeiting law and tried photocopying 5,000đ! Police popped out on the spot while Civics Teacher threw her hands up 🤡👮📚'
              )
            );
          });
          return false;
        },
        { consume: false }
      );

      // LẦN PHOTO 1: Photo Phiếu Căn Tin -> Công An & Cô GDCD kiểm tra xong tha, lạm phát +9.900%!
      s.hotspot('#photocopier').onUse(
        'phieu_canteen',
        () => {
          if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return false;
          copierBusy = true;
          s.setState('copierRunning', true);
          sfx.combine();

          ctx.run(async () => {
            await ctx.wait(500);
            police.setVisible(true);
            police.setPos({ left: '48%', bottom: '13%', zIndex: 14 });
            civicTeacher.setVisible(true);
            civicTeacher.setPos({ left: '62%', bottom: '13%', zIndex: 14 });
            sfx.blip();

            police.setMood(
              'shock',
              L(
                'KHOAN ĐÃ!! Máy photo chạy rè rè... Ủa Phiếu Căn Tin trường hả? Không phải tiền Nhà nước — chú hông bắt! 👮🗿',
                'HOLD IT!! Hear the copier running... Oh, internal Canteen Vouchers? Not legal tender—carry on! 👮🗿'
              ),
              { autoHide: false }
            );
            await ctx.wait(1250);
            civicTeacher.setMood(
              'troll',
              L(
                'Xét về mặt pháp luật GDCD thì... giấy nội bộ không phạm luật thật, nhưng nhìn hơi lách luật nha em 🤨📚',
                'Strictly by Civics law... internal coupons aren’t illegal, though it feels kinda sketchy 🤨📚'
              ),
              { autoHide: false }
            );
            await ctx.wait(1350);
            if (ctx.isFinished()) return;

            police.setVisible(false);
            civicTeacher.setVisible(false);
            s.setState('copierRunning', false);
            inflationStage = 1;
            renderTicker();

            inventory.remove('phieu_canteen');
            inventory.add({
              id: 'phieu_100',
              name: L('Xấp Phiếu (x500)', 'Voucher Stack (x500)'),
              icon: '🎟️',
              desc: L(
                'Vừa in 500 phiếu làm giá 1 Phiếu tụt từ 10.000đ xuống còn 100đ! Bỏ vô photo thêm 1 lần nữa xem chuyện gì xảy ra!',
                'Printed 500 vouchers—value crashed from 10,000đ to 100đ each! Photocopy it ONE MORE TIME!'
              )
            });

            vendor.setMood('shock', L('Ủa sao phiếu bay đầy đường vậy?! Xiên bẩn lên giá 500 Phiếu nha!! 🍢📉', 'Why are vouchers everywhere?! Skewers just jumped to 500 Vouchers!! 🍢📉'));
            teo.setMood(
              'troll',
              L(
                'Chú Công An với Cô GDCD cho qua luôn kìa!! Mới in 500 tờ mà 1 Phiếu tụt còn 100đ rồi — photo thêm phát nữa cho NỔ SIÊU LẠM PHÁT luôn!! 🖨️📉🤡',
                'Police & Civics Teacher let it slide!! Printing 500 crashed each voucher to 100đ—photocopy it ONE MORE TIME for full HYPERINFLATION!! 🖨️📉🤡'
              )
            );
            copierBusy = false;
          });
          return false;
        },
        { consume: false }
      );

      // LẦN PHOTO 2: Photo Xấp Phiếu -> SIÊU LẠM PHÁT +999.900%!
      s.hotspot('#photocopier').onUse(
        'phieu_100',
        () => {
          if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return false;
          copierBusy = true;
          s.setState('copierRunning', true);
          sfx.combine();

          ctx.run(async () => {
            await ctx.wait(650);
            if (ctx.isFinished()) return;

            s.setState('copierRunning', false);
            inflationStage = 2;
            renderTicker();
            sfx.pickup();
            ctx.shakeStage(220);

            inventory.remove('phieu_100');
            inventory.add({
              id: 'phieu_hyper',
              name: L('5 Phiếu Lạm Phát', '5 Hyper-Vouchers'),
              icon: '🎟️',
              desc: L(
                '5 tờ Phiếu Căn Tin sau Siêu Lạm Phát +999.900% — tổng trị giá thực: 5 đồng! Đem nộp đúng 5 tờ cho Thầy Hiệu Trưởng!',
                '5 Canteen Vouchers after +999,900% hyperinflation—total market value: 5đ! Hand all 5 to the Principal!'
              )
            });

            vendor.setMood('troll', L('Xiên bẩn 50.000 Phiếu/que rồi!! Sập sàn luôn!! 🍢📉🤡', 'Skewers are 50,000 Vouchers each now!! Market crash!! 🍢📉🤡'));
            teo.setMood(
              'troll',
              L(
                'BÙM!! SIÊU LẠM PHÁT +999.900%!! Giờ 5 Phiếu trị giá đúng 5 ĐỒNG giấy vụn — quay về Cổng Trường nộp đúng 5 Phiếu cho Thầy thôi!! 📉🤡🎉',
                'BOOM!! +999,900% HYPERINFLATION!! 5 Vouchers are now worth 5đ total—run back and pay the Principal!! 📉🤡🎉'
              )
            );
            copierBusy = false;
          });
          return false;
        },
        { consume: false }
      );

      // BẪY TROLL: Photo tờ Giấy A4 Tự Vẽ -> Công An & Cô GDCD cười xỉu vì vẽ xấu không thành tiền giả!
      s.hotspot('#photocopier').onUse(
        'tien_tu_ve',
        () => {
          if (currentScene !== 'school_street' || copierBusy || ctx.isFinished()) return false;
          copierBusy = true;
          s.setState('copierRunning', true);
          sfx.combine();

          ctx.run(async () => {
            await ctx.wait(550);
            police.setVisible(true);
            police.setPos({ left: '48%', bottom: '13%', zIndex: 14 });
            civicTeacher.setVisible(true);
            civicTeacher.setPos({ left: '62%', bottom: '13%', zIndex: 14 });
            sfx.blip();

            police.setMood(
              'shock',
              L(
                'KHOAN!! Nghe tiếng máy photo... Ủa cái nét vẽ nguệch ngoạc gì thế này?! Đây đâu phải tiền Nhà nước — tranh vẽ trẻ con chứ tiền giả nỗi gì!! 👮🤣',
                'HOLD IT!! Hear the copier... Wait, what is this scribble?! Doesn’t even resemble currency—no crime here, just bad art!! 👮🤣'
              ),
              { autoHide: false }
            );
            await ctx.wait(1350);
            civicTeacher.setMood(
              'troll',
              L(
                'Thật sự luôn á Tèo... vẽ xấu đến mức pháp luật cũng không ghép được tội làm tiền giả luôn!! 🤦‍♀️🤡',
                'Honestly Tèo... it’s drawn so badly it doesn’t even qualify as counterfeiting under Civics law!! 🤦‍♀️🤡'
              ),
              { autoHide: false }
            );
            await ctx.wait(1350);
            if (ctx.isFinished()) return;

            police.setVisible(false);
            civicTeacher.setVisible(false);
            s.setState('copierRunning', false);

            inventory.remove('tien_tu_ve');
            inventory.add({
              id: 'tien_tu_ve_in',
              name: L('100 Tờ Tự Vẽ', '100 Hand-Drawn Copies'),
              icon: '🖼️',
              desc: L(
                'Cả xấp 100 bản photo từ tác phẩm A4 của bạn — thử mang về nộp phạt cho Thầy Hiệu Trưởng xem Thầy phản ứng sao 🤡',
                '100 photocopies of your A4 masterpiece—try handing them to the Principal and see his reaction 🤡'
              )
            });

            teo.setMood(
              'troll',
              L(
                'In hẳn 100 bản rồi mà Công An còn chê không thèm bắt!! Đem về nộp thử cho Thầy Hiệu Trưởng xem sao 🤡🖼️',
                'Printed 100 copies and the Police wouldn’t even arrest me!! Let’s hand this to the Principal 🤡🖼️'
              )
            );
            copierBusy = false;
          });
          return false;
        },
        { consume: false }
      );
    };

    function enterSchoolFront() {
      currentScene = 'school_front';
      ctx.setScene('school_front');
      bindSchoolFrontHotspots();
      syncUI();
    }

    function enterSchoolStreet() {
      currentScene = 'school_street';
      ctx.setScene('school_street');
      bindSchoolStreetHotspots();
      syncUI();
    }

    bindSchoolFrontHotspots();
    syncUI();
  }
};
