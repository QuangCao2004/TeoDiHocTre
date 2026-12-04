import { worldToStage } from '../assets/roadCrossingGame.js';

export const level50 = {
  id: 'level_50',
  category: 'meta',
  title: {
    vi: 'Màn 50: Đi Học Simulator',
    en: 'Level 50: School Simulator'
  },
  hint: {
    vi: 'Trường biến thành game Slop! Kiếm 199 🪙 T$ hoặc dọn sạch rác UI để vào cổng 🤡🥚',
    en: 'School turned into Slop! Grind 199 🪙 T$ or clear the P2W UI trash to get in 🤡🥚'
  },
  hints: [
    {
      vi: 'Coi chừng ăn bả: lượm 200 🪙 T$ trong bụi cây để mua cổng 199 T$ hay bấm nút ☢️ NUKE ALL nhấp nháy đều là bẫy scam hết đó! Để ý xem Cáo Dev làm rớt "Admin Tool" nào trong Thùng Rác không...',
      en: 'Watch out for baits: grabbing 200 🪙 T$ from the bushes to pay the 199 T$ gate or hit the flashing ☢️ NUKE ALL button are both traps! Check if Dev Fox dropped an Admin Tool in the Trash Can...'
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
      mood: 'shock',
      speech: {
        vi: 'Cứu bác Tèo ơi... màn hình toàn Shop, Trứng với Mũi tên che kín mặt bác rồi không thấy đường gác cổng luôn!! 🗿🥚',
        en: 'Save me Tèo... Shop buttons, Gacha Eggs and neon arrows are covering my whole booth!! 🗿🥚'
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
    let tookBushCash = false;
    let cashAmount = 0;
    let deleteMode = false;
    let paywallDeleted = false;
    let arrowsDeleted = false;
    let eggDeleted = false;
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
      date: L('🎁 GIFT: 04:59 • SLOP', '🎁 GIFT: 04:59 • SLOP')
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
        <span id="m50-cash-text">💵 0 T$</span>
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
        <div class="m50-lb-row"><span>${L('Thầy Hiệu Trưởng', 'Principal')}</span><span style="color:#4ade80;">999.9B T$</span></div>
        <div class="m50-lb-row"><span>Tèo</span><span style="color:#94a3b8;" id="m50-lb-teo">0 T$</span></div>
      </div>
      <button type="button" id="m50-autodel-btn">🗑️ AUTO DELETE: OFF</button>
    `;
    ctx.overlay(rightPanelEl);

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
      <div class="m50-egg-price">🥚 ${L('Toxic Egg • 3K T$', 'Toxic Egg • 3K T$')}</div>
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

    const cashTextEl = leftStackEl.querySelector('#m50-cash-text');
    const lbTeoEl = rightPanelEl.querySelector('#m50-lb-teo');
    const pwTitleEl = paywallEl.querySelector('#m50-pw-title');
    const pwBtnEl = paywallEl.querySelector('#m50-pw-btn');

    const syncCashUi = () => {
      cashTextEl.textContent = `💵 ${cashAmount} T$`;
      lbTeoEl.textContent = `${cashAmount} T$`;
      lbTeoEl.style.color = cashAmount > 0 ? '#fde047' : '#94a3b8';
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

    ctx.onCleanup(() => {
      deleteMode = false;
      stageEl.classList.remove('m50-delete-mode');
      autoDelBtn.classList.remove('show', 'active');
      autoDelBtn.textContent = '🗑️ AUTO DELETE: OFF';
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
      const poof = document.createElement('div');
      poof.className = 'debug-poof-badge';
      poof.textContent = '💨 DELETED!';
      const r = el.getBoundingClientRect();
      const sr = stageEl.getBoundingClientRect();
      poof.style.left = `${Math.round(r.left - sr.left + r.width / 2)}px`;
      poof.style.top = `${Math.round(r.top - sr.top + r.height / 2)}px`;
      ctx.overlay(poof);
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

      // Bẫy 1 khi có đủ 200 T$: Nạp 199 T$ mua cổng -> BỊ SCAM MẤT TIỀN MÀ CỔNG VẪN KHÓA!
      if (cashAmount >= 199) {
        cashAmount -= 199;
        syncCashUi();
        busy = true;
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
              'Nạp hết 199 🪙 T$ lượm ở bụi cây để mua Gamepass "VIP Vào Lớp" — mất trắng 199 T$ còn đúng 1 T$ lẻ mà cổng trường VẪN KHÓA 🤡💸',
              'Bleached 199 🪙 T$ from the bushes on a "VIP Class Entry" Gamepass—got scammed down to 1 T$ change and the gate is STILL LOCKED 🤡💸'
            )
          );
        });
        return;
      }

      sfx.click();
      teo.setMood(
        'cry',
        L(
          `Ví đang có ${cashAmount} 🪙 T$, thiếu tận ${199 - cashAmount} T$ mới mua nổi cổng! Nghe đồn bụi cây hay có tiền rơi... hoặc lục thử Thùng Rác xem Cáo Dev có bỏ quên đồ gì không 👀`,
          `Only ${cashAmount} 🪙 T$ in wallet, need 199 T$! Word is cash drops in the bushes... or check the Trash Can to see if Dev Fox threw away a tool 👀`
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
            'Chúc mừng! Bạn mở trúng [🪨 Pet Cục Đá • Common 99.9%] — Vui lòng cày AFK 999 tiếng nữa để đủ 199 T$!',
            'Congrats! Rolled [🪨 Pet Pebble • Common 99.9%] — Please AFK 999 hours to earn 199 T$!'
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
      ctx.finish();
      sfx.clock();
      hud.setBadge(L('⏰ 06:00 (MẪU GIÁO!)', '⏰ 06:00 (PRESCHOOL!)'), {
        variant: 'danger',
        date: L('REBIRTH: CẤP 1', 'REBIRTH: LV. 1')
      });
      teo.el.style.transition = 'transform 0.6s ease';
      teo.el.style.transformOrigin = 'center bottom';
      teo.el.style.transform = 'scale(0.62)';
      teo.setMood('cry', L('Á bấm REBIRTH xong biến về lại Tèo cấp 1 mẫu giáo (0 T$) luôn rồi!! 😭♻️', 'Ack hitting REBIRTH reset me all the way back to Level 1 preschooler (0 T$)!! 😭♻️'));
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
      sfx.click();
      teo.say(
        cashAmount >= 199
          ? L(
              `Đang cầm ${cashAmount} 🪙 T$ lượm bụi cây đó — đủ xài 199 T$ mua cổng hoặc bấm ☢️ NUKE ALL rồi (nhưng coi chừng bẫy nha 👀)`,
              `Holding ${cashAmount} 🪙 T$ from the bushes—enough for 199 T$ Paywall or ☢️ NUKE ALL (careful, smells like a trap 👀)`
            )
          : L(`Số dư: ${cashAmount} 🪙 T$! Không có xu nào để nạp đâu 💸`, `Balance: ${cashAmount} 🪙 T$! Nothing to top up 💸`)
      );
    });

    ctx.on(eggBoothEl, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      triggerGachaTrap(L('Trứng Gacha', 'Toxic Gacha Egg'));
    });

    ctx.on(nukeBtn, 'click', e => {
      e.stopPropagation();
      if (isDeleteReady() || ctx.isFinished() || busy) return;
      if (cashAmount < 199) {
        sfx.click();
        teo.setMood(
          'confused',
          L(
            `Nút ☢️ NUKE ALL nhấp nháy đau hết cả mắt mà đòi tận 199 🪙 T$! Trong ví đang có ${cashAmount} T$... nghe nói hay có tiền rơi trong bụi cây kìa 👀💸`,
            `This flashing ☢️ NUKE ALL button costs 199 🪙 T$! Wallet has ${cashAmount} T$... rumor says someone dropped cash in the bushes 👀💸`
          )
        );
        return;
      }
      cashAmount -= 199;
      syncCashUi();
      busy = true;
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
    // TƯƠNG TÁC CẢNH: THÙNG RÁC (AUTO DELETE CỦA CÁO DEV) & BỤI CÂY (200 T$)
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
        if (!tookBushCash) {
          tookBushCash = true;
          cashAmount = 200;
          syncCashUi();
          sfx.combine();
          teo.setMood(
            'troll',
            L(
              'Ối giời ơi!! Lượm được nguyên cọc 200 🪙 T$ ai làm rớt trong bụi cây nè!! Đủ 199 T$ mua cổng hoặc bấm ☢️ NUKE ALL luôn rồi... nhưng coi chừng ăn scam nha 🤑💸',
              'WHOA!! Found a 200 🪙 T$ stash dropped in the bushes!! Enough for 199 T$ to unlock the gate OR hit ☢️ NUKE ALL... smells fishy though 🤑💸'
            )
          );
          return;
        }
        sfx.click();
        teo.say(L('Lượm sạch cọc 200 🪙 T$ trong bụi cây rồi, hết tiền rơi nữa đâu! 🌿💸', 'Already looted the whole 200 🪙 T$ stash from the bushes! 🌿💸'));
      },
      { allowWithItem: true }
    );

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CẢNH & LỜI GIẢI QUA MÀN
    // ---------------------------------------------------------------------
    const winLevel50 = () => {
      if (ctx.isFinished() || busy || !paywallDeleted) return;
      busy = true;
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
          L('🏆 PHÁ ĐẢO MÀN 50 — TẠM BIỆT SLOP!', '🏆 LEVEL 50 FINALE — BYE BYE SLOP!'),
          L(
            'Tuyệt đối điện ảnh! Lờ hết đống bẫy Gacha, Rebirth, Nuke 199 🪙 T$ rồi bật 🗑️ AUTO DELETE xóa thẳng tấm Paywall chắn cổng — hóa ra đằng sau chẳng có khóa gì cả 🤡🎉🏆',
            'Absolute cinema! Dodged the rigged Gacha, Rebirth, and Nuke traps, toggled 🗑️ AUTO DELETE to erase the P2W Paywall, and walked straight into school 🤡🎉🏆'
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
            : L('Màn 50 toàn UI rác P2W! Bụi cây nghe đồn có tiền rơi, còn Cáo Dev hình như mới vứt cái gì đó vô Thùng Rác kìa... 👀', 'Level 50 is flooded with P2W slop! Rumor says cash fell in the bushes, and Dev Fox tossed something into the Trash Can... 👀')
        );
      },
      { allowWithItem: true }
    );

    ctx.scene.hotspot('#school-building').onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (isDeleteReady()) {
          busy = true;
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
          guard.say(L('Á xóa luôn ông Hiệu trưởng P2W rồi! Giờ xóa nốt tấm Paywall 🔒 trước cổng là vô lớp ngon ơ đó cháu 🗿👍', 'Whoa you deleted the P2W Principal! Now delete that 🔒 Paywall in front of the gate and walk right in 🗿👍'));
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
            ? L('Nút 🗑️ AUTO DELETE Cáo Dev bỏ quên đó xịn lắm cháu! Bật lên xóa phăng tấm Paywall 🔒 trước cổng đi 🗿🗑️', 'Dev Fox\'s 🗑️ AUTO DELETE tool works wonders! Toggle it on and erase that 🔒 Paywall popup 🗿🗑️')
            : L('Hồi nãy bác thấy Cáo Dev đi ngang qua vứt nhầm cái nút Admin Tool gì vô Thùng Rác góc trái đó cháu... 🗿🗑️', 'Saw Dev Fox walk by earlier and accidentally toss some Admin Tool into the Trash Can on the left... 🗿🗑️')
        );
      },
      { allowWithItem: true }
    );

    syncSlopProps();
  }
};
