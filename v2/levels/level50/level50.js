import { worldToStage } from '../../shared/layout.js';
import { spawnPoofBadge } from '../../shared/ui.js';

export const level50 = {
  id: 'level_50',
  styles: [new URL('./level50.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 50: Đi Học Simulator',
    en: 'Level 50: School Simulator'
  },
  hint: {
    vi: 'Trường biến thành game Slop rồi! Cày 🪙 Xu ấp Trứng, leo Bảng Xếp Hạng hay tìm đường khác qua cổng 199 T$ đây?! 🤡🥚',
    en: 'School turned into Slop! Grind 🪙 Coins to hatch Eggs and climb the Leaderboard, or find another way past the 199 T$ gate?! 🤡🥚'
  },
  hints: [
    {
      vi: 'Coi chừng ăn bả: lượm 3,000 🪙 Xu trong bụi cây chỉ để ấp Trứng Độc (dính bẫy Gacha!) chứ không mua nổi cổng 199 T$ hay nút ☢️ NUKE ALL đâu! Để ý xem Cáo Dev làm rớt "Admin Tool" nào trong Thùng Rác không...',
      en: 'Watch out for baits: grabbing 3,000 🪙 Coins from the bushes only hatches the Toxic Egg (Gacha trap!) and can\'t buy the 199 T$ gate or the flashing ☢️ NUKE ALL button! Check if Dev Fox dropped an Admin Tool in the Trash Can...'
    },
    {
      vi: 'Lục Thùng Rác (#trash-can) nhặt nút "🗑️ AUTO DELETE" Cáo Dev bỏ quên, bật nó lên rồi bấm thẳng vào tấm Paywall 🔒 UNLOCK GATE (199 T$) chắn cổng trường (đừng xóa nhầm Tèo hay Tòa nhà Trường học nhé!).',
      en: 'Rummage the Trash Can (#trash-can) to recover Dev Fox\'s dropped "🗑️ AUTO DELETE" tool, turn it ON, then click the 🔒 UNLOCK GATE (199 T$) Paywall blocking the gate (just don\'t delete Tèo or the School Building!).'
    },
    {
      text: {
        vi: '1) Bấm lục Thùng Rác (#trash-can) để lấy "🗑️ Auto Delete" của Cáo Dev.\n2) Bật nút "🗑️ AUTO DELETE" ở góc trên phải (hoặc chọn trong Túi đồ).\n3) Bấm vào tấm 🔒 UNLOCK GATE (199 T$) trước cổng để xóa bay Paywall.\n4) Bấm thẳng vào Cổng Trường (#gate-doors) để Tèo vào lớp — Phá đảo 50 màn!',
        en: '1) Search the Trash Can (#trash-can) for Dev Fox\'s dropped "🗑️ Auto Delete".\n2) Toggle "🗑️ AUTO DELETE" in the top-right (or select it in Inventory).\n3) Click the 🔒 UNLOCK GATE (199 T$) Paywall to delete it.\n4) Click the unlocked School Gate (#gate-doors) to walk right into class — Level 50 cleared!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.paywallDeleted) {
          return [{ el: '#gate-doors', label: ctx.L('4️⃣ Bay thẳng vào Cổng Trường thôi!', '4️⃣ Walk straight through the Gate!') }];
        }
        if (s.isDeleteReady) {
          return [{ el: '#m50-paywall', label: ctx.L('3️⃣ Bấm xóa tấm Paywall 199 T$!', '3️⃣ Click to DELETE the 199 T$ Paywall!') }];
        }
        if (s.tookAutoDelete) {
          return [{ el: '#m50-autodel-btn', label: ctx.L('2️⃣ Bật chế độ 🗑️ AUTO DELETE!', '2️⃣ Toggle 🗑️ AUTO DELETE!') }];
        }
        return [{ el: '#trash-can', label: ctx.L('1️⃣ Lục Thùng Rác lấy Auto Delete!', '1️⃣ Search Trash for Auto Delete!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Màn hình toàn Shop với Trứng che kín mặt tui rồi... đỡ phải nhìn đời 🗿🥚',
        en: 'Shop popups and Gacha Eggs covered my whole face... nice, less reality to look at 🗿🥚'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ối giời ơi màn 50 thành game Simulator rác rồi!! Shop, Rebirth, Nuke với Trứng gacha ngập mặt luôn 🤡🥚',
        en: 'Oh no, Level 50 turned into a cash-grab Simulator!! Shop, Rebirth, Nukes and Gacha Eggs everywhere 🤡🥚'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'troll',
      speech: {
        vi: 'Đi học miễn phí lỗi thời rồi Tèo! Nạp 199 🪙 T$ mua Gamepass "VIP Vào Lớp" đi em!! 🤑📏',
        en: 'Free education is dead, Tèo! Pay 199 🪙 T$ for the "VIP Class Entry" Gamepass!! 🤑📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let tookAutoDelete = false;
    let tookBushXu = false;
    let trollbuxTopUpStep = 0; // 0: chưa bấm +, 1: đã cảnh báo, 2: đã vay nóng 200 T$
    let xu = 0;
    let trollbux = 0;
    let deleteMode = false;
    let paywallDeleted = false;
    let arrowsDeleted = false;
    let eggDeleted = false;
    let adDeleted = false;
    let adOpen = false;
    let adConfirmOpen = false;
    let adTimerToken = 0;
    let lastOfferIdx = -1;
    let confirmTrollCount = 0;
    let busy = false;

    const isDeleteReady = () => deleteMode || inventory.getSelected?.()?.id === 'auto_delete';
    ctx.state.getHintState = () => ({
      tookAutoDelete,
      deleteMode,
      isDeleteReady: isDeleteReady(),
      paywallDeleted
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:50 (TRỄ!)', '⏰ 07:50 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 17/04/20XX', 'Fri, 17/04/20XX')
    });

    // Tag "0/100 Điểm Chăm Chỉ" trên đầu Tèo (khịa "0 Grass Mowed")
    const teoTagEl = document.createElement('div');
    teoTagEl.id = 'm50-teo-tag';
    teoTagEl.className = 'm50-deletable';
    teoTagEl.textContent = L('0/100 Điểm Chăm Chỉ', '0/100 Study Points');
    teo.el.appendChild(teoTagEl);

    // ---------------------------------------------------------------------
    // OVERLAYS: CỤM RÁC UI ROBLOX SLOP + PAYWALL + MŨI TÊN + TRỨNG + NUKE + GACHA
    // ---------------------------------------------------------------------
    const leftStackEl = document.createElement('div');
    leftStackEl.className = 'm50-left-stack';
    leftStackEl.innerHTML = `
      <div class="m50-cash-pill m50-deletable" id="m50-cash-pill">
        <span id="m50-cash-text">💵 0 ${L('Xu', 'Coins')} • 0 T$</span>
        <button type="button" class="m50-cash-plus" id="m50-cash-plus">+</button>
      </div>
      <button type="button" class="m50-slop-btn shop m50-deletable" id="m50-btn-shop">🛒 SHOP</button>
      <button type="button" class="m50-slop-btn rebirth m50-deletable" id="m50-btn-rebirth">♻️ REBIRTH</button>
      <button type="button" class="m50-slop-btn luck m50-deletable" id="m50-btn-luck">🍀 MEGA LUCK</button>
      <button type="button" class="m50-slop-btn invite m50-deletable" id="m50-btn-invite">🎁 ${L('INVITE 5 (+10K SIZE)', 'INVITE 5 (+10K SIZE)')}</button>
    `;
    ctx.overlay(leftStackEl);

    const rightPanelEl = document.createElement('div');
    rightPanelEl.className = 'm50-right-panel';
    rightPanelEl.innerHTML = `
      <div class="m50-leaderboard m50-deletable" id="m50-lb">
        <div style="color:#fde047;margin-bottom:2px;">🏆 LEADERBOARD</div>
        <div class="m50-lb-row"><span>${L('Thầy Hiệu Trưởng', 'Principal')}</span><span style="color:#4ade80;">999.9B ${L('Xu', 'Coins')}</span></div>
        <div class="m50-lb-row"><span>Tèo</span><span style="color:#94a3b8;" id="m50-lb-teo">0 ${L('Xu', 'Coins')}</span></div>
      </div>
      <div class="m50-rebirth-pill" id="m50-rebirth-pill"></div>
      <button type="button" id="m50-autodel-btn">🗑️ AUTO DELETE: OFF</button>
    `;
    ctx.overlay(rightPanelEl);

    const rebirthPillEl = rightPanelEl.querySelector('#m50-rebirth-pill');
    const autoDelBtn = rightPanelEl.querySelector('#m50-autodel-btn');

    const nukeBtn = document.createElement('button');
    nukeBtn.id = 'm50-nuke-btn';
    nukeBtn.className = 'm50-deletable';
    nukeBtn.type = 'button';
    nukeBtn.textContent = '☢️ NUKE ALL (199 T$)';
    ctx.overlay(nukeBtn);

    const eggBoothEl = document.createElement('div');
    eggBoothEl.id = 'm50-egg-booth';
    eggBoothEl.className = 'm50-deletable';
    eggBoothEl.innerHTML = `
      <div class="m50-odds-card">
        <span style="color:#4ade80;">Common 99%</span> • <span style="color:#38bdf8;">Rare 0.99%</span><br>
        <span style="color:#f43f5e;">Mythic 0.01%</span> • <span style="color:#fde047;">Godly 0%</span>
      </div>
      <svg viewBox="0 0 68 82" width="54" height="64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="34" cy="74" rx="22" ry="5" fill="rgba(15,23,42,0.35)" />
        <path d="M12 46 C12 20, 24 6, 34 6 C44 6, 56 20, 56 46 C56 64, 46 72, 34 72 C22 72, 12 64, 12 46 Z" fill="#9333ea" stroke="#0f172a" stroke-width="3.5" />
        <path d="M16 32 Q24 44 32 30 Q40 42 52 28 L50 18 Q34 8 18 18 Z" fill="#84cc16" stroke="#0f172a" stroke-width="2" />
        <ellipse cx="26" cy="24" rx="4" ry="7" fill="#ffffff" opacity="0.45" transform="rotate(-15 26 24)" />
      </svg>
      <div class="m50-egg-price">🥚 ${L('Trứng Độc • 3K Xu', 'Toxic Egg • 3K Coins')}</div>
    `;
    ctx.overlay(eggBoothEl);

    const paywallEl = document.createElement('div');
    paywallEl.id = 'm50-paywall';
    paywallEl.className = 'm50-deletable';
    paywallEl.innerHTML = `
      <div class="m50-pw-title" id="m50-pw-title">🔒 UNLOCK GATE (199 🪙 T$)</div>
      <div class="m50-pw-btn" id="m50-pw-btn">${L('🪙 MUA NGAY (199 T$)', '🪙 BUY WITH 199 T$')}</div>
    `;
    ctx.overlay(paywallEl);

    const arrowsEl = document.createElement('div');
    arrowsEl.id = 'm50-arrows';
    arrowsEl.className = 'm50-deletable';
    arrowsEl.innerHTML = Array.from({ length: 6 }, () => `<span class="m50-arrow-tri">▶</span>`).join('');
    ctx.overlay(arrowsEl);

    const nukeBallEl = document.createElement('div');
    nukeBallEl.id = 'm50-nuke-ball';
    ctx.overlay(nukeBallEl);

    const gachaModalEl = document.createElement('div');
    gachaModalEl.id = 'm50-gacha-modal';
    gachaModalEl.innerHTML = `
      <div class="m50-gacha-card">
        <div style="font-size:1.1rem;font-weight:900;color:#fde047;">🥚 ${L('ĐANG QUAY GACHA SLOP...', 'SPINNING SLOP GACHA...')}</div>
        <div id="m50-gacha-result" style="font-size:2.4rem;">🌀</div>
        <div id="m50-gacha-desc" style="font-size:0.86rem;font-weight:800;color:#e2e8f0;">${L('Chúc bạn may mắn lần sau (0.0001% Godly)...', 'Good luck (0.0001% Godly odds)...')}</div>
      </div>
    `;
    ctx.overlay(gachaModalEl);

    // Popup quảng cáo slop mỗi 10 giây + popup xác nhận mua lần 2
    const AD_OFFERS = [
      {
        icon: '🚀',
        badge: L('ƯU ĐÃI CHỚP NHOÁNG • -99%', 'FLASH DEAL • -99%'),
        name: L('Gamepass Bay Qua Cổng VIP', 'VIP Gate-Skip Gamepass'),
        price: '199 T$',
        desc: L(
          'Bấm 1 cái bay thẳng vô lớp (khỏi cần học bài)!! 🔥',
          'One click to fly straight into class (homework skipped)!! 🔥'
        )
      },
      {
        icon: '🪨',
        badge: L('SIÊU HIẾM • 0.0001%', 'MYTHIC • 0.0001%'),
        name: L('Pet Cục Đá Thần Thánh', 'Divine Pebble Pet'),
        price: '499 T$',
        desc: L(
          'Đá biết thở! Chỉ số +0% nhưng đứng cạnh rất sang 💎',
          'Breathing rock! +0% stats but looks ridiculously rich 💎'
        )
      },
      {
        icon: '📚',
        badge: L('SIÊU HỜI • P2W', 'BEST VALUE • P2W'),
        name: L('x1000 Điểm Chăm Chỉ', 'x1000 Study Points'),
        price: '999 T$',
        desc: L(
          'Mua xong tự động hóa con nhà người ta trong 0.5 giây!! 📈',
          "Instantly become the teacher's favorite in 0.5 seconds!! 📈"
        )
      },
      {
        icon: '👑',
        badge: L('ĐỘC QUYỀN MÀN 50', 'LEVEL 50 EXCLUSIVE'),
        name: L('Skin Hiệu Trưởng Hoàng Kim', 'Golden Principal Skin'),
        price: '2,500 T$',
        desc: L(
          'Cầm thước kẻ dát vàng 24K đi dọa học sinh đi trễ ✨',
          'Wield a 24K gold-plated ruler to flex on late kids ✨'
        )
      },
      {
        icon: '💎',
        badge: L('CHỈ CÒN 00:01 GIÂY!', 'ONLY 00:01 LEFT!'),
        name: L('Gói Nạp Siêu Hời 999K T$', 'Mega 999K T$ Bundle'),
        price: '9,999 T$',
        desc: L(
          'Nạp ngay kẻo lỡ! Không nạp là mất quyền công dân trường THCS Troll 🤡',
          'Top up now or miss out! Limited-time slop offer 🤡'
        )
      }
    ];
    let currentOffer = AD_OFFERS[0];

    const adModalEl = document.createElement('div');
    adModalEl.id = 'm50-ad-modal';
    adModalEl.innerHTML = `
      <div class="m50-ad-card m50-deletable" id="m50-ad-card">
        <div class="m50-ad-top">
          <span>📢 ${L('QUẢNG CÁO SIÊU HỜI', 'LIMITED SLOP OFFER')}</span>
          <span class="m50-ad-badge" id="m50-ad-badge"></span>
        </div>
        <div class="m50-ad-offer">
          <div class="m50-ad-icon" id="m50-ad-icon">🚀</div>
          <div class="m50-ad-name" id="m50-ad-name"></div>
          <div class="m50-ad-desc" id="m50-ad-desc"></div>
          <div class="m50-ad-price" id="m50-ad-price"></div>
        </div>
        <div class="m50-ad-actions">
          <button type="button" class="m50-ad-btn buy" id="m50-ad-buy-btn">🛒 ${L('MUA NGAY', 'BUY NOW')}</button>
          <button type="button" class="m50-ad-btn cancel" id="m50-ad-cancel-btn">✖ Cancel</button>
        </div>
      </div>
    `;
    ctx.overlay(adModalEl);

    const adConfirmModalEl = document.createElement('div');
    adConfirmModalEl.id = 'm50-ad-confirm-modal';
    adConfirmModalEl.innerHTML = `
      <div class="m50-ad-confirm-card m50-deletable" id="m50-ad-confirm-card">
        <div class="m50-ad-confirm-title">⚠️ ${L('XÁC NHẬN MUA HÀNG', 'CONFIRM PURCHASE')}</div>
        <div class="m50-ad-confirm-q">${L('Bạn có muốn mua vật phẩm này không?', 'Do you want to buy this item?')}</div>
        <div class="m50-ad-confirm-item" id="m50-ad-confirm-item"></div>
        <div class="m50-ad-confirm-msg" id="m50-ad-confirm-msg"></div>
        <div class="m50-ad-actions">
          <button type="button" class="m50-ad-btn buy" id="m50-ad-confirm-buy-btn">✅ ${L('MUA LUÔN', 'YES, BUY')}</button>
          <button type="button" class="m50-ad-btn cancel" id="m50-ad-confirm-cancel-btn">✖ Cancel</button>
        </div>
      </div>
    `;
    ctx.overlay(adConfirmModalEl);

    const adCardEl = adModalEl.querySelector('#m50-ad-card');
    const adBadgeEl = adModalEl.querySelector('#m50-ad-badge');
    const adIconEl = adModalEl.querySelector('#m50-ad-icon');
    const adNameEl = adModalEl.querySelector('#m50-ad-name');
    const adDescEl = adModalEl.querySelector('#m50-ad-desc');
    const adPriceEl = adModalEl.querySelector('#m50-ad-price');
    const adBuyBtn = adModalEl.querySelector('#m50-ad-buy-btn');
    const adCancelBtn = adModalEl.querySelector('#m50-ad-cancel-btn');

    const adConfirmCardEl = adConfirmModalEl.querySelector('#m50-ad-confirm-card');
    const adConfirmItemEl = adConfirmModalEl.querySelector('#m50-ad-confirm-item');
    const adConfirmMsgEl = adConfirmModalEl.querySelector('#m50-ad-confirm-msg');
    const adConfirmBuyBtn = adConfirmModalEl.querySelector('#m50-ad-confirm-buy-btn');
    const adConfirmCancelBtn = adConfirmModalEl.querySelector('#m50-ad-confirm-cancel-btn');

    const cashTextEl = leftStackEl.querySelector('#m50-cash-text');
    const lbTeoEl = rightPanelEl.querySelector('#m50-lb-teo');
    const pwTitleEl = paywallEl.querySelector('#m50-pw-title');
    const pwBtnEl = paywallEl.querySelector('#m50-pw-btn');

    const formatNum = n => n.toLocaleString('en-US');
    const syncCurrencyUi = () => {
      cashTextEl.textContent = `💵 ${formatNum(xu)} ${L('Xu', 'Coins')} • ${formatNum(trollbux)} T$`;
      lbTeoEl.textContent = `${formatNum(xu)} ${L('Xu', 'Coins')}`;
      lbTeoEl.style.color = xu > 0 ? '#fde047' : '#94a3b8';
    };

    const syncSlopProps = () => {
      if (!eggDeleted && !ctx.isFinished()) {
        const ep = worldToStage(stageEl, 390, 628);
        eggBoothEl.style.left = `${Math.round(ep.x)}px`;
        eggBoothEl.style.top = `${Math.round(ep.y)}px`;
        eggBoothEl.style.display = 'flex';
      } else {
        eggBoothEl.style.display = 'none';
      }

      if (!paywallDeleted && !ctx.isFinished()) {
        const pp = worldToStage(stageEl, 962, 358);
        paywallEl.style.left = `${Math.round(pp.x)}px`;
        paywallEl.style.top = `${Math.round(pp.y)}px`;
        paywallEl.style.display = 'flex';
      } else {
        paywallEl.style.display = 'none';
      }

      if (!arrowsDeleted && !ctx.isFinished()) {
        const ap = worldToStage(stageEl, 676, 580);
        arrowsEl.style.left = `${Math.round(ap.x)}px`;
        arrowsEl.style.top = `${Math.round(ap.y)}px`;
        arrowsEl.style.display = 'flex';
      } else {
        arrowsEl.style.display = 'none';
      }
    };

    ctx.on(window, 'resize', syncSlopProps);

    const cancelAdTimer = () => {
      adTimerToken++;
    };

    const closeAllAdPopups = ({ restartTimer = false } = {}) => {
      adConfirmOpen = false;
      adOpen = false;
      adConfirmModalEl.classList.remove('show');
      adModalEl.classList.remove('show');
      if (restartTimer) {
        scheduleNextAd();
      }
    };

    const stopAdsPermanently = () => {
      cancelAdTimer();
      closeAllAdPopups({ restartTimer: false });
    };

    const openAdPopup = () => {
      if (adDeleted || adOpen || adConfirmOpen || ctx.isFinished() || busy) return;
      let idx = Math.floor(Math.random() * AD_OFFERS.length);
      if (AD_OFFERS.length > 1 && idx === lastOfferIdx) {
        idx = (idx + 1) % AD_OFFERS.length;
      }
      lastOfferIdx = idx;
      currentOffer = AD_OFFERS[idx];

      adIconEl.textContent = currentOffer.icon;
      adBadgeEl.textContent = currentOffer.badge;
      adNameEl.textContent = currentOffer.name;
      adDescEl.textContent = currentOffer.desc;
      adPriceEl.textContent = `🪙 ${currentOffer.price}`;

      adConfirmOpen = false;
      adConfirmModalEl.classList.remove('show');
      adOpen = true;
      adModalEl.classList.add('show');
      sfx.blip();
    };

    function scheduleNextAd() {
      if (adDeleted || adOpen || adConfirmOpen || ctx.isFinished() || busy) return;
      const token = ++adTimerToken;
      ctx.run(async () => {
        await ctx.wait(10000);
        if (token !== adTimerToken) return;
        if (adDeleted || adOpen || adConfirmOpen || ctx.isFinished() || busy) return;
        openAdPopup();
      });
    }

    ctx.on(adCancelBtn, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      sfx.click();
      closeAllAdPopups({ restartTimer: true });
    });

    ctx.on(adBuyBtn, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      sfx.blip();
      confirmTrollCount = 0;
      adConfirmItemEl.textContent = `${currentOffer.icon} ${currentOffer.name} • ${currentOffer.price}`;
      adConfirmMsgEl.textContent = '';
      adConfirmMsgEl.classList.remove('show');
      adConfirmOpen = true;
      adConfirmModalEl.classList.add('show');
    });

    ctx.on(adConfirmBuyBtn, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      sfx.zap();
      confirmTrollCount++;
      if (confirmTrollCount === 1) {
        adConfirmMsgEl.textContent =
          xu <= 0
            ? L(
                `❌ Ví ${trollbux} T$ (0 Xu) mà đòi mua "${currentOffer.name}" (${currentOffer.price}) hả?! Bấm Cancel đi bạn ơi 🤡💸`,
                `❌ ${trollbux} T$ (0 Coins) in your wallet and you want "${currentOffer.name}" (${currentOffer.price})?! Hit Cancel already 🤡💸`
              )
            : L(
                `❌ Lỗi nạp thẻ: Cần ${currentOffer.price}, ví đang có ${trollbux} T$ — hệ thống không nhận ${formatNum(xu)} Xu lượm bụi cây đâu! Bấm Cancel đi 🤡💳`,
                `❌ Card declined: Costs ${currentOffer.price}, wallet has ${trollbux} T$ — bush-looted ${formatNum(xu)} Coins aren't accepted! Hit Cancel 🤡💳`
              );
      } else if (confirmTrollCount === 2) {
        adConfirmMsgEl.textContent = L(
          '❌ Giao dịch thất bại! Tèo chưa đủ tuổi mở ví điện tử, xin mời bấm Cancel 🙏🤡',
          '❌ Transaction failed! Tèo is underage for e-wallets—please hit Cancel 🙏🤡'
        );
      } else {
        adConfirmMsgEl.textContent = L(
          '❌ Đã bảo KHÔNG BÁN đâu!! Nút Cancel ở ngay bên cạnh kìa bấm giùm đi 😭👉',
          '❌ Said NOT FOR SALE!! The Cancel button is right next to it, click that 😭👉'
        );
      }
      adConfirmMsgEl.classList.add('show');
      adConfirmCardEl.classList.remove('m50-ad-shake');
      void adConfirmCardEl.offsetWidth;
      adConfirmCardEl.classList.add('m50-ad-shake');
    });

    ctx.on(adConfirmCancelBtn, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      sfx.click();
      adConfirmOpen = false;
      adConfirmModalEl.classList.remove('show');
    });

    const handleAdAutoDelete = cardEl => e => {
      if (!isDeleteReady() || ctx.isFinished() || busy) return;
      e.stopPropagation();
      adDeleted = true;
      cancelAdTimer();
      sfx.zap();
      spawnPoofBadge(ctx, { targetEl: cardEl });
      closeAllAdPopups({ restartTimer: false });
      sfx.combine();
      teo.setMood(
        'troll',
        L(
          'Xóa vĩnh viễn luôn cái Popup Quảng Cáo 10 giây rồi!! Hết spam màn hình nha mậy 🤡🗑️',
          'Permanently deleted that 10-second Ad Popup!! No more screen spam 🤡🗑️'
        )
      );
    };
    ctx.on(adCardEl, 'click', handleAdAutoDelete(adCardEl), true);
    ctx.on(adConfirmCardEl, 'click', handleAdAutoDelete(adConfirmCardEl), true);

    ctx.onCleanup(() => {
      stopAdsPermanently();
      adDeleted = false;
      deleteMode = false;
      stageEl.classList.remove('m50-delete-mode');
      autoDelBtn.classList.remove('show', 'active');
      autoDelBtn.textContent = '🗑️ AUTO DELETE: OFF';
      rebirthPillEl.classList.remove('show');
      rebirthPillEl.textContent = '';
      gachaModalEl.classList.remove('show');
      nukeBallEl.classList.remove('boom');
      nukeBallEl.style.display = 'none';
      teoTagEl.remove();
      teo.el.style.transform = '';
      const bld = ctx.backdropEl?.querySelector('#school-building');
      if (bld) bld.style.opacity = '';
    });

    // Helper xóa rác UI với hiệu ứng poof!
    const deleteUiElement = (el, onAfterDelete) => {
      sfx.zap();
      spawnPoofBadge(ctx, { targetEl: el });
      el.style.display = 'none';
      onAfterDelete?.();
    };

    // ---------------------------------------------------------------------
    // CHẾ ĐỘ AUTO DELETE ("Click UI to auto delete")
    // ---------------------------------------------------------------------
    ctx.on(autoDelBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      sfx.click();
      deleteMode = !deleteMode;
      stageEl.classList.toggle('m50-delete-mode', deleteMode);
      autoDelBtn.classList.toggle('active', deleteMode);
      autoDelBtn.textContent = deleteMode ? '🗑️ AUTO DELETE: ON' : '🗑️ AUTO DELETE: OFF';
      if (deleteMode) {
        teo.say(L('Bật 🗑️ AUTO DELETE rồi! Bấm vào đống rác Paywall 🔒 chắn trước cổng để xóa sạch nó đi!! 🤡🗑️', '🗑️ AUTO DELETE is ON! Click that 🔒 Paywall blocking the gate to wipe it out!! 🤡🗑️'));
      }
    });

    // Xóa các cụm rác nhỏ
    const bindTrashDelete = (el, afterFn) => {
      ctx.on(el, 'click', e => {
        if (!isDeleteReady() || ctx.isFinished() || busy) return false;
        e.stopPropagation();
        deleteUiElement(el, afterFn);
        return true;
      }, true);
    };

    bindTrashDelete(leftStackEl.querySelector('#m50-cash-pill'));
    bindTrashDelete(rightPanelEl.querySelector('#m50-lb'));
    bindTrashDelete(nukeBtn);
    bindTrashDelete(teoTagEl);
    bindTrashDelete(eggBoothEl, () => {
      eggDeleted = true;
    });
    bindTrashDelete(arrowsEl, () => {
      arrowsDeleted = true;
    });

    // Đáp án chính: Xóa tấm Paywall 🔒 UNLOCK GATE (199 🪙 T$)!
    ctx.on(paywallEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      if (isDeleteReady()) {
        paywallDeleted = true;
        deleteUiElement(paywallEl, () => {
          sfx.combine();
          ctx.scene.setState('gateOpen', true);
          principal.setMood(
            'dizzy',
            L(
              'ỦA KHOAN ĐÃ?! AI LỤM ĐƯỢC AUTO DELETE CẤT THÙNG RÁC RỒI XÓA MẤT TIÊU CÁI PAYWALL 199 T$ CỦA THẦY RỒI?! 🤯💸',
              'HOLD ON?! WHO FISHED AUTO DELETE OUT OF THE TRASH AND NUKED MY 199 T$ PAYWALL?! 🤯💸'
            )
          );
          teo.setMood(
            'troll',
            L(
              'Xóa sạch bức tường Paywall rác rồi!! Cổng trường mở toang sẵn luôn kìa — vào lớp thôi!! 🤡🚪',
              'Paywall deleted!! The gate behind it was wide open the whole time—walk right in!! 🤡🚪'
            )
          );
        });
        return;
      }

      // Kiểm tra chặt T$ (Trollbux): Xu miễn phí không thể mở cổng Paywall 199 T$
      if (trollbux >= 199) {
        trollbux -= 199;
        syncCurrencyUi();
        busy = true;
        stopAdsPermanently();
        ctx.finish();
        sfx.combine();
        teo.setMood(
          'troll',
          L(
            'Chốt đơn 199 🪙 T$ mua Gamepass "VIP Vào Lớp" luôn!! Mở cổng mau lên đi thầy ơi!! 🤑🔓',
            'Paid 199 🪙 T$ for the "VIP Class Entry" Gamepass!! Open the gate!! 🤑🔓'
          )
        );
        ctx.run(async () => {
          await ctx.wait(950);
          sfx.zap();
          pwTitleEl.textContent = L('⛔ ĐÃ THU 199 T$ • VIP HẾT HẠN!', '⛔ PAID 199 T$ • VIP EXPIRED!');
          pwBtnEl.textContent = L('💸 CẦN THÊM 999,999 T$', '💸 NEED 999,999 T$ MORE');
          pwBtnEl.style.background = '#ef4444';
          pwBtnEl.style.color = '#ffffff';
          teo.setMood(
            'cry',
            L(
              'HUHU MẤT TRẮNG 199 🪙 T$ RỒI!! BỊ SCAM TRẮNG TRỢN LUÔN 😭💸',
              'NOOO MY 199 🪙 T$ IS GONE!! STRAIGHT UP SCAMMED 😭💸'
            )
          );
          principal.setMood(
            'troll',
            L(
              'Cảm ơn em đã nạp 199 🪙 T$ nuôi dev game slop nhé!! Còn gói VIP đó hết hạn 0.01 giây trước rồi — nạp thêm 999,999 T$ đi em!! 🤡💸',
              'Thanks for feeding the slop dev 199 🪙 T$!! Too bad your VIP pass expired 0.01s ago—pay 999,999 T$ more to enter!! 🤡💸'
            )
          );
          await ctx.wait(1250);
          ctx.lose(
            L('💸 BỊ SCAM BAY MẤT 199 T$!', '💸 SCAMMED OUT OF 199 T$!'),
            L(
              'Nạp 199 T$ mua Gamepass "VIP Vào Lớp" — mất trắng mà cổng trường VẪN KHÓA, trong ví chỉ còn Xu lẻ lượm bụi cây 🤡💸',
              'Paid 199 T$ on a "VIP Class Entry" Gamepass—got scammed and the gate is STILL LOCKED, with only bush-looted Coins change left 🤡💸'
            )
          );
        });
        return;
      }

      sfx.click();
      teo.setMood(
        'cry',
        L(
          `Ví đang có ${formatNum(xu)} 🪙 Xu (${trollbux} T$) — Xu chỉ để ấp Trứng và leo Bảng Xếp Hạng, còn cổng bị khóa sau Gamepass 199 T$ (Nạp Pay-to-Win)! Lục thử Thùng Rác xem Cáo Dev có bỏ quên đồ gì không 👀`,
          `Wallet has ${formatNum(xu)} 🪙 Coins (${trollbux} T$) — Coins are only for hatching Eggs and climbing the Leaderboard, while the gate requires a 199 T$ Gamepass (P2W)! Check the Trash Can to see if Dev Fox dropped a tool 👀`
        )
      );
    });

    // Xóa mũi tên khi không bật delete mode
    ctx.on(arrowsEl, 'click', e => {
      e.stopPropagation();
      if (deleteMode || ctx.isFinished() || busy) return;
      sfx.click();
      teo.say(L('Nguyên hàng mũi tên neon chĩa thẳng vào Paywall 199 T$... nhức hết cả mắt! 👀▶', 'Giant neon arrows pointing straight at the 199 T$ Paywall... my eyes hurt! 👀▶'));
    });

    // ---------------------------------------------------------------------
    // CÁC BẪY ROBLOX SLOP (KHI KHÔNG BẬT AUTO DELETE)
    // ---------------------------------------------------------------------
    const triggerGachaTrap = sourceLabel => {
      if (ctx.isFinished() || busy) return;
      busy = true;
      stopAdsPermanently();
      ctx.finish();
      sfx.blip();
      gachaModalEl.classList.add('show');
      const resEl = gachaModalEl.querySelector('#m50-gacha-result');
      const descEl = gachaModalEl.querySelector('#m50-gacha-desc');

      ctx.run(async () => {
        await ctx.wait(1100);
        sfx.zap();
        if (resEl) resEl.textContent = '🪨';
        if (descEl) {
          descEl.textContent = L(
            'Chúc mừng! Bạn mở trúng [🪨 Pet Cục Đá • Common 99.9%] — Vui lòng cày AFK 999 tiếng nữa để lên Bảng Xếp Hạng!',
            'Congrats! Rolled [🪨 Pet Pebble • Common 99.9%] — Please AFK 999 hours to climb the Leaderboard!'
          );
        }
        await ctx.wait(1250);
        gachaModalEl.classList.remove('show');
        principal.setMood('rage', L(`Lo đứng ${sourceLabel} tới trưa luôn hả Tèo?! Vào sổ đầu bài!! 📏🤬`, `Busy gambling in ${sourceLabel} till noon?! Detention!! 📏🤬`));
        teo.setMood('cry', L('Quay ra toàn cục đá Common 99% mà hết sạch giờ học luôn huhu 😭🪨', 'Rolled nothing but Common Pebbles and missed class 😭🪨'));
        await ctx.wait(950);
        ctx.lose(
          L('🥚 NGHIỆN GACHA QUÊN VÀO LỚP!', '🥚 GACHA ADDICTION DEFEAT!'),
          L(
            `Ham mê quay ${sourceLabel} (99% rác Common) tốn sạch thời gian nên bị Thầy Hiệu Trưởng bắt tại trận ngoài cổng 🤡🥚`,
            `Wasted the whole morning on rigged ${sourceLabel} odds (99% Pebbles) and got busted outside 🤡🥚`
          )
        );
      });
    };

    const bindSlopButton = (selector, handler) => {
      const btn = leftStackEl.querySelector(selector);
      if (!btn) return;
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished() || busy) return;
        if (deleteMode) {
          deleteUiElement(btn);
          return;
        }
        handler();
      });
    };

    bindSlopButton('#m50-btn-shop', () => triggerGachaTrap(L('Shop Pay-to-Win', 'P2W Shop')));
    bindSlopButton('#m50-btn-luck', () => triggerGachaTrap(L('Mega Luck', 'Mega Luck')));

    bindSlopButton('#m50-btn-rebirth', () => {
      busy = true;
      stopAdsPermanently();
      ctx.finish();
      xu = 0;
      syncCurrencyUi();
      sfx.clock();
      hud.setBadge(L('⏰ 06:00 (SỚM!)', '⏰ 06:00 (EARLY!)'), {
        variant: 'success',
        date: L('Thứ 6, 17/04/20XX', 'Fri, 17/04/20XX')
      });
      rebirthPillEl.textContent = L('♻️ REBIRTH: CẤP 1', '♻️ REBIRTH: LV. 1');
      rebirthPillEl.classList.add('show');
      teo.el.style.transition = 'transform 0.6s ease';
      teo.el.style.transformOrigin = 'center bottom';
      teo.el.style.transform = 'scale(0.62)';
      teo.setMood('cry', L('Á bấm REBIRTH xong biến về lại Tèo cấp 1 mẫu giáo (0 Xu) luôn rồi!! 😭♻️', 'Ack hitting REBIRTH reset me all the way back to Level 1 preschooler (0 Coins)!! 😭♻️'));
      ctx.run(async () => {
        await ctx.wait(1050);
        principal.setMood('troll', L('Tuyệt vời! Tự reset mình về lại lớp Mầm luôn khỏi cần học cấp 2 nữa nhé 🤡♻️', 'Brilliant! Reset yourself back to preschool—no middle school needed today 🤡♻️'));
        await ctx.wait(1100);
        ctx.lose(
          L('♻️ TỰ REBIRTH VỀ MẪU GIÁO!', '♻️ REBIRTHED BACK TO PRESCHOOL!'),
          L(
            'Tưởng bấm REBIRTH được nhân đôi sức mạnh phá cổng — ai dè reset thẳng tiến độ về Tèo mẫu giáo cấp 1 luôn 🤡♻️',
            'Thought hitting REBIRTH gives x2 gate-breaking stats—instead it reset Tèo straight back to Level 1 preschool 🤡♻️'
          )
        );
      });
    });

    bindSlopButton('#m50-btn-invite', () => {
      sfx.click();
      teo.setMood('cry', L('0/5 Friends Online! Làm gì có đứa bạn nào chịu chơi chung cái game slop này 😭🎁', '0/5 Friends Online! Nobody wants to play this slop game with me 😭🎁'));
    });

    ctx.on(leftStackEl.querySelector('#m50-cash-plus'), 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      if (trollbuxTopUpStep === 0) {
        trollbuxTopUpStep = 1;
        sfx.click();
        teo.setMood(
          'confused',
          L(
            `Ví đang có ${formatNum(xu)} 🪙 Xu • ${trollbux} T$. Muốn thử làm đại gia P2W không? Bấm nút + lần nữa để "Vay Nóng 200 T$" (coi chừng bẫy scam nha 🤡💳)!`,
            `Wallet has ${formatNum(xu)} 🪙 Coins • ${trollbux} T$. Wanna feel like a P2W whale? Click + again for an "Instant 200 T$ Loan" (smells like a trap though 🤡💳)!`
          )
        );
        return;
      }
      if (trollbuxTopUpStep === 1) {
        trollbuxTopUpStep = 2;
        trollbux += 200;
        syncCurrencyUi();
        sfx.combine();
        teo.setMood(
          'troll',
          L(
            'TING TING!! Vay nóng thành công +200 🪙 T$!! Giờ dư sức bấm 🔒 UNLOCK GATE (199 T$) hoặc ☢️ NUKE ALL (199 T$) rồi... thử xem có ăn scam không 🤑💸',
            'CHA-CHING!! Got +200 🪙 T$ from the shady loan!! Enough for 🔒 UNLOCK GATE (199 T$) or ☢️ NUKE ALL (199 T$)—let\'s see if it\'s a scam 🤑💸'
          )
        );
        return;
      }
      sfx.click();
      teo.say(
        L(
          `Hết hạn mức vay nóng T$ rồi! Hiện có ${formatNum(xu)} 🪙 Xu • ${formatNum(trollbux)} T$ 💸`,
          `Maxed out your shady T$ loan! Current balance: ${formatNum(xu)} 🪙 Coins • ${formatNum(trollbux)} T$ 💸`
        )
      );
    });

    ctx.on(eggBoothEl, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      if (xu < 3000) {
        sfx.click();
        teo.setMood(
          'confused',
          L(
            `Trứng Độc cần 3,000 🪙 Xu mới ấp được! Ví đang có ${formatNum(xu)} Xu... nghe nói bụi cây hay có Xu rơi kìa 👀🥚`,
            `Toxic Egg costs 3,000 🪙 Coins to hatch! Wallet has ${formatNum(xu)} Coins... rumor says Coins drop in the bushes 👀🥚`
          )
        );
        return;
      }
      xu -= 3000;
      syncCurrencyUi();
      triggerGachaTrap(L('Trứng Gacha', 'Toxic Gacha Egg'));
    });

    ctx.on(nukeBtn, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      if (trollbux < 199) {
        sfx.click();
        teo.setMood(
          'confused',
          xu > 0
            ? L(
                `Nút ☢️ NUKE ALL nhấp nháy đau hết cả mắt mà đòi tận 199 🪙 T$! Có ${formatNum(xu)} Xu lượm bụi cây cũng không đổi được sang T$ (${trollbux} T$) — P2W 100% luôn 🤡💸`,
                `This flashing ☢️ NUKE ALL button demands 199 🪙 T$! Even ${formatNum(xu)} bush-looted Coins can't buy T$ (${trollbux} T$)—pure P2W slop 🤡💸`
              )
            : L(
                `Nút ☢️ NUKE ALL nhấp nháy đau hết cả mắt mà đòi tận 199 🪙 T$ (Trollbux)! Trong ví đang có ${trollbux} T$ — chỉ nạp tiền thật mới có chứ không miễn phí đâu 🤡💸`,
                `This flashing ☢️ NUKE ALL button demands 199 🪙 T$ (Trollbux)! Wallet has ${trollbux} T$—strictly pay-to-win, no freebies here 🤡💸`
              )
        );
        return;
      }
      trollbux -= 199;
      syncCurrencyUi();
      busy = true;
      stopAdsPermanently();
      ctx.finish();
      sfx.zap();
      teo.setMood(
        'troll',
        L(
          'Bỏ hẳn 199 🪙 T$ bấm nút ☢️ NUKE ALL nhấp nháy loè loẹt cho đã cái nư luôn!! 💣🤡',
          'Dropped 199 🪙 T$ on the flashy ☢️ NUKE ALL button—let\'s see fireworks!! 💣🤡'
        )
      );
      ctx.run(async () => {
        await ctx.wait(650);
        nukeBallEl.style.display = 'block';
        void nukeBallEl.offsetWidth;
        nukeBallEl.classList.add('boom');
        await ctx.shakeStage(600);
        await ctx.wait(650);
        ctx.lose(
          L('☢️ NUKE BAY LUÔN CẢ MAP!', '☢️ NUKED THE ENTIRE SCHOOL!'),
          L(
            'Chi 199 🪙 T$ kích hoạt quả bom hạt nhân vàng khè chất lượng 144p thổi bay sạch cả Trường THCS Troll lẫn Tèo luôn rồi 🤡☢️',
            'Spent 199 🪙 T$ on a 144p yellow nuke fireball that vaporized both Troll Middle School and Tèo 🤡☢️'
          )
        );
      });
    });

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CẢNH: THÙNG RÁC (AUTO DELETE CỦA CÁO DEV) & BỤI CÂY (3,000 XU)
    // ---------------------------------------------------------------------
    ctx.scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (!tookAutoDelete) {
          tookAutoDelete = true;
          sfx.combine();
          autoDelBtn.classList.add('show');
          inventory.add({
            id: 'auto_delete',
            name: L('🗑️ Auto Delete', '🗑️ Auto Delete'),
            icon: '🗑️',
            desc: L(
              'Nút Admin Tool Cáo Dev làm rớt trong thùng rác — dùng để xóa mọi UI rác trên màn hình!',
              'Admin Tool Dev Fox dropped in the trash—deletes any slop UI clutter on screen!'
            )
          });
          teo.setMood(
            'troll',
            L(
              'Á ĐÙ!! Cáo Dev vứt nhầm nút Admin Tool "🗑️ AUTO DELETE" trong Thùng Rác nè!! Bật lên góc phải (hoặc cầm từ Túi đồ) dọn bay tấm Paywall thôi 🤡🗑️',
              'JACKPOT!! Dev Fox accidentally tossed the Admin "🗑️ AUTO DELETE" button into the Trash Can!! Toggle it top-right (or equip from Inventory) and delete that Paywall 🤡🗑️'
            )
          );
          return;
        }
        sfx.click();
        teo.say(L('Lục hết Thùng Rác lấy được nút 🗑️ AUTO DELETE của Cáo Dev rồi! Bật lên xóa Paywall đi 🤡🗑️', 'Already grabbed Dev Fox\'s 🗑️ AUTO DELETE tool from the trash! Go delete that Paywall 🤡🗑️'));
      },
      { allowWithItem: true }
    );

    ctx.scene.hotspot('#foreground-bushes').onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (!tookBushXu) {
          tookBushXu = true;
          xu += 3000;
          syncCurrencyUi();
          sfx.combine();
          teo.setMood(
            'troll',
            L(
              'Ối giời ơi!! Lượm được nguyên cọc 3,000 🪙 Xu ai làm rớt trong bụi cây nè!! Đủ ấp Trứng Độc 3K Xu và leo Bảng Xếp Hạng rồi... còn cổng 199 T$ hay ☢️ NUKE ALL thì Xu không mua nổi T$ đâu 🤑💸',
              'WHOA!! Found a 3,000 🪙 Coins stash dropped in the bushes!! Enough to hatch a 3K Toxic Egg and climb the Leaderboard... Coins can\'t buy T$ for the 199 T$ gate or ☢️ NUKE ALL though 🤑💸'
            )
          );
          return;
        }
        sfx.click();
        teo.say(L('Lượm sạch cọc 3,000 🪙 Xu trong bụi cây rồi, hết tiền rơi nữa đâu! 🌿💸', 'Already looted the whole 3,000 🪙 Coins stash from the bushes! 🌿💸'));
      },
      { allowWithItem: true }
    );

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CẢNH & LỜI GIẢI QUA MÀN
    // ---------------------------------------------------------------------
    const winLevel50 = () => {
      if (ctx.isFinished() || busy || !paywallDeleted) return;
      busy = true;
      stopAdsPermanently();
      deleteMode = false;
      stageEl.classList.remove('m50-delete-mode');
      autoDelBtn.classList.remove('active');
      ctx.finish();
      sfx.combine();

      teo.setMood(
        'troll',
        L(
          'Dọn sạch đống rác UI Pay-to-Win xong nhẹ cả màn hình!! Vô lớp ăn mừng phá đảo 50 màn thôi 🤡🎉',
          'Deleted all that P2W slop clutter—feels so clean!! Walking straight in for the Level 50 Finale 🤡🎉'
        )
      );
      ctx.run(async () => {
        await teo.moveTo({ left: '76%', duration: 1550 });
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(550);
        ctx.win(
          L('🏆 PHÁ ĐẢO MÀN 50!', '🏆 LEVEL 50 CLEARED!'),
          L(
            'Bỏ qua hết bẫy hút máu rồi bật Auto Delete xóa bay tấm Paywall — hóa ra cổng chẳng có khóa gì cả 🤡🎉',
            "Dodged every P2W trap and hit Auto Delete on the Paywall — turns out there wasn't even a lock behind it 🤡🎉"
          )
        );
      });
    };

    ctx.scene.hotspot('#gate-doors').onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (paywallDeleted) {
          winLevel50();
          return;
        }
        teo.say(L('Bị tấm Paywall 🔒 UNLOCK 199 T$ chắn phía trước rồi! Bật 🗑️ AUTO DELETE góc phải thử xem 🤡', 'Blocked by the 🔒 199 T$ Paywall! Try 🗑️ AUTO DELETE in the top-right 🤡'));
      },
      { allowWithItem: true }
    );

    // Bẫy Auto Delete ngược lên Tèo, Tòa trường, Thầy Hiệu Trưởng
    teo.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (isDeleteReady()) {
          busy = true;
          stopAdsPermanently();
          ctx.finish();
          deleteUiElement(teo.el, () => teo.setVisible(false));
          principal.setMood('troll', L('Tự tay Auto-Delete luôn nhân vật chính khỏi game hả em?! Hết cứu 🤡🗑️', 'Auto-Deleted the protagonist straight out of the game?! Unbelievable 🤡🗑️'));
          ctx.run(async () => {
            await ctx.wait(1150);
            ctx.lose(
              L('🗑️ TỰ XÓA NHÂN VẬT CHÍNH!', '🗑️ AUTO-DELETED YOURSELF!'),
              L(
                'Bảo đi xóa đống rác Paywall mà lại bấm 🗑️ AUTO DELETE lên thẳng mặt Tèo luôn rồi 🤡🗑️',
                'Meant to delete the P2W Paywall, not Auto-Delete Tèo straight off the stage 🤡🗑️'
              )
            );
          });
          return;
        }
        if (paywallDeleted) {
          winLevel50();
          return;
        }
        teo.say(
          tookAutoDelete
            ? L('Đã nhặt 🗑️ AUTO DELETE rồi! Bật lên góc phải rồi bấm xóa tấm Paywall 🔒 kìa 👀', 'Got 🗑️ AUTO DELETE! Toggle it top-right and click the 🔒 Paywall 👀')
            : L('Màn 50 toàn UI rác P2W! Kiếm đâu ra 199 T$ mua cổng bây giờ... hay quanh đây có đồ gì lạ không nhỉ? 👀', 'Level 50 is flooded with P2W slop! Where am I supposed to get 199 T$... or is there something odd lying around? 👀')
        );
      },
      { allowWithItem: true }
    );

    ctx.scene.hotspot('#school-building').onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (isDeleteReady()) {
          busy = true;
          stopAdsPermanently();
          ctx.finish();
          sfx.zap();
          const bld = ctx.backdropEl.querySelector('#school-building');
          if (bld) bld.style.opacity = '0';
          teo.setMood('panic', L('Á xóa nhầm luôn TÒA NHÀ TRƯỜNG HỌC rồi!! Lấy lớp đâu mà học đây?! 😱🏫', 'Oops deleted the ENTIRE SCHOOL BUILDING!! Where am I supposed to study now?! 😱🏫'));
          ctx.run(async () => {
            await ctx.wait(1150);
            ctx.lose(
              L('🏫💨 XÓA LUÔN NGÔI TRƯỜNG!', '🏫💨 DELETED THE SCHOOL BUILDING!'),
              L('Bấm 🗑️ AUTO DELETE xóa bay cả ngôi trường khỏi bản đồ — khỏi đi học luôn 🤡🏫', 'Used 🗑️ AUTO DELETE on the entire school building—no classes left to attend 🤡🏫')
            );
          });
        }
      },
      { allowWithItem: true }
    );

    principal.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (isDeleteReady()) {
          deleteUiElement(principal.el, () => principal.setVisible(false));
          guard.say(L('Ủa sếp bay màu rồi... thôi đỡ có người nhắc KPI. Còn tấm Paywall 🔒 trước cổng nữa kìa 🗿', 'Huh, boss got deleted... fewer KPI reminders for me then. Still got that 🔒 Paywall at the gate 🗿'));
          return;
        }
        principal.say(
          L(
            'Muốn qua cổng hả? Kiếm đủ 199 🪙 T$ nạp cho thầy đi em!! 🤑📏',
            'Wanna pass? Cough up 199 🪙 T$ for the teacher!! 🤑📏'
          )
        );
      },
      { allowWithItem: true }
    );

    guard.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        guard.say(
          tookAutoDelete
            ? L('Nút 🗑️ AUTO DELETE chắc xóa được mấy cái bảng chướng mắt trước cổng... mà tui lười bấm lắm 🗿', 'That 🗑️ AUTO DELETE button can probably erase the clutter by the gate... too lazy to click it myself 🗿')
            : L('Hồi nãy thấy con Cáo làm rớt cục gì vô Thùng Rác góc trái... tui vô tri nên không thèm lượm 🗿🗑️', 'Saw that Fox drop something into the Trash Can on the left earlier... too clueless to pick it up 🗿🗑️')
        );
      },
      { allowWithItem: true }
    );

    syncSlopProps();
    scheduleNextAd();
  }
};
