export const level36 = {
  id: 'level_36',
  title: 'Màn 36: Shipper Hỏa Tốc',
  hint: '07:25 rồi! Thầy chặn cứng học sinh đi trễ, nhưng hình như Thầy đang ngóng anh Shipper giao Trà Tắc thì phải... 🛵🥤',
  hints: [
    'Nếu giữ nguyên mặt học sinh mà mang Trà Tắc tới thì Thầy nhận ra ngay! Hãy sang "⬅️ Phố Cổng Trường" kiếm đồ cải trang thành Shipper trước (đừng lấy nhầm Xiên Bẩn hay pha Tương Ớt nha!).',
    'Ở Phố Cổng Trường: 1) Lấy Bộ Đồ Shipper (#m36-shipper-gear) bỏ quên trước Quán Net mặc cho Tèo. 2) Lấy Trà Tắc (#kumquat-tea) và Túi Giao Hàng (#stationery-shelves) ghép trong túi thành Đơn Trà Tắc.',
    {
      text: '1) Sang Phố: nhặt Bộ Đồ Shipper (#m36-shipper-gear), Trà Tắc (#kumquat-tea) và Túi Giao Hàng (#stationery-shelves).\n2) Mặc Bộ Đồ Shipper lên Tèo, và ghép Trà Tắc + Túi Giao Hàng -> Đơn Trà Tắc.\n3) Về Cổng Trường đưa Đơn Trà Tắc cho Thầy Hiệu Trưởng!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!s.disguised) {
          if (!inv.has('do_shipper')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố kiếm đồ Shipper' }];
            }
            return [{ el: s.gearEl, label: '1️⃣ Nhặt Bộ Đồ Shipper!' }];
          }
          if (inv.getSelected()?.id !== 'do_shipper') {
            return [{ selector: '.tk-inv-slot[data-item-id="do_shipper"]', label: '1️⃣ Chọn Bộ Đồ Shipper' }];
          }
          return [{ el: ctx.actor('teo')?.el, label: '1️⃣ Mặc lên người Tèo!' }];
        }

        if (!inv.has('don_tra_tac')) {
          if (!inv.has('tra_tac')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Phố lấy Trà Tắc' }];
            }
            return [{ el: '#kumquat-tea', label: '2️⃣ Lấy Trà Tắc' }];
          }
          if (!inv.has('tui_ship')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Phố lấy Túi Giao Hàng' }];
            }
            return [{ el: '#stationery-shelves', label: '2️⃣ Lấy Túi Giao Hàng' }];
          }
          if (inv.getSelected()?.id === 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tui_ship"]', label: '2️⃣ Ghép với Túi Giao Hàng!' }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: '2️⃣ Chọn Trà Tắc để ghép' }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '3️⃣ Về Cổng Trường giao hàng!' }];
        }
        if (inv.getSelected()?.id !== 'don_tra_tac') {
          return [{ selector: '.tk-inv-slot[data-item-id="don_tra_tac"]', label: '3️⃣ Chọn Đơn Trà Tắc' }];
        }
        return [{ el: ctx.actor('principal')?.el, label: '3️⃣ Giao cho Thầy!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Thầy mới đặt ly Trà Tắc bên Phố á... hễ thấy Shipper mặc đồ xanh bưng đơn tới là Thầy mở cổng liền 🛵'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Cổng khóa điện rồi mà Thầy lại đang đợi Shipper giao Trà Tắc... cơ hội ngàn vàng để cải trang nè!! 🤡🛵'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: '07:25 rồi Tèo! Đứng ngoài đó đi... Ủa anh Shipper Trà Tắc của mình sao giờ này chưa tới nhỉ?! 📱🥤'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let disguised = false;
    let tookGear = false;
    let tookTea = false;
    let tookBag = false;
    let tookSkewer = false;
    let tookChili = false;
    let tookPaper = false;

    // Cô Xiên Bẩn (vô tri trên Phố)
    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    vendor.setVisible(false);

    const vendorLines = [
      'Thầy Hiệu Trưởng mới đặt 1 ly Trà Tắc mát lạnh á — đừng có pha tương ớt vô phá đơn nha con 🍋',
      'Ông anh Shipper nãy vừa ghé lấy đơn xong chạy vô Quán Net gõ game bỏ quên luôn mũ với áo khoác ngoài cửa kìa 🤡',
      'Xiên bẩn là cô bán riêng, Thầy không có đặt xiên bẩn đâu nha!'
    ];
    let vendorIdx = 0;
    vendor.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        vendor.say(vendorLines[vendorIdx]);
        vendorIdx = (vendorIdx + 1) % vendorLines.length;
      },
      { allowWithItem: true }
    );

    // Đạo cụ Bộ Đồ Shipper (mũ bảo hiểm + áo khoác xanh) bỏ quên trước Quán Net
    const gearEl = document.createElement('div');
    gearEl.id = 'm36-shipper-gear';
    gearEl.title = 'Bộ đồ Shipper bỏ quên trước Quán Net';
    gearEl.innerHTML = `
      <svg viewBox="0 0 90 90" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="45" cy="82" rx="32" ry="6" fill="rgba(0,0,0,0.22)" />
        <!-- Áo khoác Shipper xanh lá gập gọn -->
        <path d="M18 46 Q45 38 72 46 L76 76 L14 76 Z" fill="#16a34a" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <path d="M35 43 L45 55 L55 43" fill="#fde047" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
        <line x1="20" y1="64" x2="70" y2="64" stroke="#facc15" stroke-width="3.5" />
        <!-- Mũ bảo hiểm Shipper đặt lên trên -->
        <path d="M23 44 C23 18, 67 18, 67 44 Z" fill="#22c55e" stroke="#0f172a" stroke-width="3" />
        <rect x="26" y="34" width="38" height="12" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2.4" />
        <line x1="31" y1="38" x2="42" y2="38" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
        <rect x="35" y="21" width="20" height="8" rx="2.5" fill="#fef08a" stroke="#0f172a" stroke-width="1.8" />
        <text x="45" y="27.5" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="6.5" font-weight="900">SHIP</text>
      </svg>
    `;
    ctx.overlay(gearEl);

    // Lớp cải trang Shipper phủ khớp lên đúng khung hình của Tèo
    const disguiseEl = document.createElement('div');
    disguiseEl.id = 'm36-teo-disguise';
    disguiseEl.innerHTML = `
      <svg viewBox="0 0 160 210" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Áo khoác Shipper xanh lá + sọc phản quang vàng -->
        <path d="M51 94 Q81 86 111 94 L108 140 L54 140 Z" fill="#16a34a" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round" />
        <line x1="81" y1="92" x2="81" y2="140" stroke="#0f172a" stroke-width="2.6" />
        <line x1="55" y1="126" x2="107" y2="126" stroke="#fde047" stroke-width="4" />
        <rect x="86" y="102" width="16" height="8" rx="2" fill="#fef08a" stroke="#0f172a" stroke-width="1.8" />
        <text x="94" y="108.5" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="5.5" font-weight="900">GO</text>
        <!-- Mũ bảo hiểm che kín mặt Tèo -->
        <path d="M40 52 C40 16, 122 16, 122 52 L120 62 L42 62 Z" fill="#22c55e" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round" />
        <rect x="44" y="45" width="74" height="24" rx="7" fill="#0f172a" stroke="#0f172a" stroke-width="2.6" opacity="0.92" />
        <line x1="52" y1="52" x2="72" y2="52" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" opacity="0.65" />
        <rect x="66" y="23" width="30" height="12" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2" />
        <text x="81" y="32" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900">SHIP</text>
      </svg>
    `;
    ctx.overlay(disguiseEl);

    const syncDisguise = () => {
      if (!disguised) {
        disguiseEl.style.display = 'none';
        return;
      }
      disguiseEl.style.display = 'block';
      disguiseEl.style.left = teo.el.style.left;
      disguiseEl.style.bottom = teo.el.style.bottom;
      disguiseEl.style.width = teo.el.style.width;
      disguiseEl.style.height = teo.el.style.height;
    };

    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
    ctx.overlay(switchBtn);

    ctx.onCleanup(() => {
      gearEl.style.display = 'none';
      disguiseEl.style.display = 'none';
    });

    ctx.state.getHintState = () => ({ currentScene, disguised, gearEl });

    // Công thức ghép đồ:
    // 1. Đúng: Trà Tắc + Túi Giao Hàng -> Đơn Trà Tắc Hỏa Tốc
    inventory.registerRecipe(
      'tra_tac',
      'tui_ship',
      {
        id: 'don_tra_tac',
        name: 'Đơn Trà Tắc',
        icon: '🛍️',
        desc: 'Đơn Trà Tắc đóng gói chuẩn chỉ để giao cho Thầy Hiệu Trưởng!'
      },
      () => {
        teo.setMood('troll', 'Đóng gói chuẩn chỉ như Shipper chuyên nghiệp luôn! 🛍️🤡');
      }
    );

    // 2. Bẫy ghép 1: Trà Tắc + Tương Ớt -> Trà Tắc Địa Ngục!
    inventory.registerRecipe(
      'tra_tac',
      'tuong_ot',
      {
        id: 'tra_tac_cay',
        name: 'Trà Tắc Cay',
        icon: '🌶️',
        desc: 'Trà tắc pha tương ớt địa ngục — giao nhầm cho Thầy là toang!'
      },
      () => {
        teo.say('Ủa lỡ pha tương ớt vô trà tắc luôn rồi... giao cho Thầy coi chừng lộ mặt nha! 🌶️😬');
      }
    );

    // 3. Bẫy ghép 2: Xiên Bẩn + Túi Giao Hàng -> Đơn Xiên Bẩn (sai món Thầy đặt!)
    inventory.registerRecipe(
      'xien_que',
      'tui_ship',
      {
        id: 'don_xien_ban',
        name: 'Đơn Xiên Bẩn',
        icon: '🍢',
        desc: 'Đóng gói đẹp lắm... nhưng Thầy có đặt xiên bẩn đâu?!'
      },
      () => {
        teo.say('Đóng gói xiên bẩn gọn gàng phết... nhưng hình như Thầy đặt Trà Tắc cơ mà? 🤔');
      }
    );

    // Nhặt Bộ Đồ Shipper
    ctx.on(gearEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'street' || ctx.isFinished() || tookGear) return;
      tookGear = true;
      gearEl.style.display = 'none';
      inventory.add({
        id: 'do_shipper',
        name: 'Đồ Shipper',
        icon: '🪖',
        desc: 'Mũ bảo hiểm + áo khoác xanh Shipper — mặc lên người Tèo để che mặt!'
      });
      teo.say('Chôm được bộ đồ Shipper che mặt rồi! Dùng lên người Tèo thử xem 🪖🛵');
    });

    // Dùng Đồ Shipper lên Tèo -> Biến hình thành Shipper!
    teo.onUse('do_shipper', () => {
      if (ctx.isFinished() || disguised) return false;
      disguised = true;
      sfx.combine();
      syncDisguise();
      teo.setMood('troll', 'Áo xanh + mũ che mặt uy tín 100%! Giờ chỉ cần mang đúng Đơn Trà Tắc đi giao cho Thầy thôi 🛵🤡');
    });

    // Bẫy đưa đồ cho Bác Bảo Vệ
    const guardLines = [
      'Thầy Hiệu Trưởng đang đợi anh Shipper giao Trà Tắc đó cháu... 🗿',
      'Không mặc đồ Shipper che mặt mà đi giao là Thầy nhận ra ngay cái mặt đi trễ của cháu liền á!',
      'Nghe bảo ông anh Shipper bỏ quên áo với mũ ngay trước Quán Net bên Phố kìa.'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(item => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(`Tui không đặt ${item.name} đâu, ông Hiệu Trưởng ngoài cổng kia mới đặt đồ uống á 🗿`);
    });

    // Hàm thua chung tại cổng
    const loseAtFront = (teoLine, principalLine, title, desc) => {
      if (ctx.isFinished()) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('cry', teoLine);
      principal.setMood('rage', principalLine);
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(title, desc);
      });
    };

    // Bấm tay không vào Thầy -> Thua
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      if (disguised) {
        loseAtFront(
          'Dạ em chào Thầy... à quên chào anh ạ! 😭',
          'Mặc đồ Shipper mà không cầm đơn hàng gì hết?! Bỏ mũ ra — Á À TÈO HẢ?! 🤬📏',
          '🛵 SHIPPER TAY KHÔNG!',
          'Mặc đồ Shipper mà tới tay không không cầm Đơn Trà Tắc thì Thầy kiểm tra mặt ngay 🤡'
        );
        return;
      }
      loseAtFront(
        'Thầy ơi cho em vô đi mà 😭',
        'Không là không! Thầy còn đang bận đợi anh Shipper tới nữa!! 📏',
        '📏 BỊ THẦY TỪ CHỐI!',
        'Đi tay không tới năn nỉ thì Thầy không mở cổng đâu — thử cải trang thành Shipper giao đúng món Thầy đặt xem 🤡'
      );
    });

    // RẢI BẪY DÙNG ĐỒ LÊN THẦY HIỆU TRƯỞNG:
    // 1. Đưa trực tiếp Bộ Đồ Shipper cho Thầy
    principal.onUse('do_shipper', () => {
      loseAtFront(
        'Á lỡ đưa luôn áo với mũ Shipper cho Thầy rồi 😭',
        'Đưa thầy mũ bảo hiểm với áo khoác làm gì?! Định rủ thầy chạy xe ôm hả Tèo?! 🤬',
        '🪖 ĐƯA NHẦM NGƯỜI!',
        'Bộ Đồ Shipper dùng để mặc lên người Tèo che mặt chứ ai lại đi tặng Thầy Hiệu Trưởng 🤡'
      );
    });

    // 2. Giao nhầm Trà Tắc Cay (pha Tương Ớt)
    principal.onUse('tra_tac_cay', () => {
      sfx.zap();
      loseAtFront(
        'Á chết cha lỡ pha tương ớt vô đơn của Thầy rồi!! 😱🌶️',
        'KHỤ... CAY XÉ HỌNG!! DÁM PHA TƯƠNG ỚT VÔ TRÀ TẮC HẢ?! LỘT MŨ BẢO HIỂM RA NGAY!! 🤬🔥',
        '🌶️ BOM HÀNG TƯƠNG ỚT!',
        'Đừng có pha tương ớt vô đơn của khách — Thầy uống thử phát là lật mặt nạ ra liền 🤡'
      );
    });

    // 3. Giao nhầm Xiên Bẩn / Đơn Xiên Bẩn / Tương Ớt / Giấy Photo
    principal.onUse(['xien_que', 'don_xien_ban', 'tuong_ot', 'giay_trang'], item => {
      loseAtFront(
        `Á giao nhầm ${item.name} cho Thầy rồi!! 😭`,
        `Tôi đặt TRÀ TẮC chứ có đặt ${item.name} đâu?! Nhìn dáng quen quen... TÈO HẢ CON?! 🤬📏`,
        '📦 GIAO NHẦM MÓN!',
        `Thầy Hiệu Trưởng chỉ đặt Trà Tắc (đóng gói trong Túi Giao Hàng) chứ không đặt ${item.name} 🤡`
      );
    });

    // 4. Đưa ly Trà Tắc trần (chưa đóng Túi Giao Hàng)
    principal.onUse('tra_tac', () => {
      loseAtFront(
        'Ơ chưa kịp bỏ vô túi giao hàng đã đưa luôn rồi!! 😭',
        'Ly trà tắc trần trụi từ xe xiên bẩn kia chứ Shipper nào giao kiểu này?! TÈO ĐÚNG KHÔNG?! 🤬📏',
        '🥤 CHƯA ĐÓNG GÓI ĐƠN!',
        'Phải lấy Túi Giao Hàng ở Nhà Sách ghép với Trà Tắc thành Đơn Trà Tắc chuẩn chỉnh thì Thầy mới tin 🤡'
      );
    });

    // 5. Giao Đơn Trà Tắc chuẩn — NHƯNG chưa mặc đồ Shipper che mặt!
    principal.onUse('don_tra_tac', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;

      if (!disguised) {
        loseAtFront(
          'Á quên mặc đồ Shipper che mặt lại rồi!! 😱',
          'Ủa?! Bưng túi trà tắc y như Shipper... mà cái mặt kia là THẰNG TÈO CHỨ AI?! ĐỨNG LẠI!! 🤬📏',
          '🤡 LỘ MẶT RỒI!',
          'Cầm đúng Đơn Trà Tắc rồi nhưng quên mặc Bộ Đồ Shipper che mặt thì Thầy nhận ra ngay tức khắc 🤡'
        );
        return;
      }

      // ĐÁP ÁN THẮNG: Mặc đồ Shipper che mặt + Giao đúng Đơn Trà Tắc!
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.win();
      principal.setMood(
        'troll',
        'À anh Shipper Trà Tắc tới rồi hả?! Vất vả quá, mời anh đi thẳng vô phòng Giám Hiệu giúp thầy nhé!! 🛵✨'
      );
      ctx.scene.setState('gateOpen', true);
      teo.setMood('troll', 'Dạ em cảm ơn "khách VIP"!! *Cười thầm sau lớp kính mũ bảo hiểm* 🤡🛵');

      ctx.run(async () => {
        await ctx.wait(1050);
        disguiseEl.style.transition = 'left 1150ms ease-in-out, opacity 450ms ease';
        void disguiseEl.offsetWidth;
        disguiseEl.style.left = '76%';
        await teo.moveTo({ left: '76%', duration: 1150 });
        disguiseEl.style.opacity = '0';
        await teo.fadeOut(450);
        ctx.win(
          '🛵 GIAO HÀNG THÀNH CÔNG!',
          'Cải trang thành Shipper che kín mặt rồi bưng đúng Đơn Trà Tắc — Thầy Hiệu Trưởng tự tay mở toang cổng mời Tèo vào tận trong sân trường luôn 🤡🥤'
        );
      });
    });

    function wireFrontScene() {
      vendor.setVisible(false);
      gearEl.style.display = 'none';
      guard.setVisible(true);
      principal.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      syncDisguise();
      ctx.scene.setState('gateOpen', false);

      const triggerElectricGate = () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', 'Á á cổng khóa có điện 220V!! ⚡');
        principal.setMood('rage', 'Còn sờ cổng nữa hả?!');
        ctx.run(async () => {
          await ctx.wait(750);
          ctx.lose('⚡ CỔNG ĐIỆN 220V!', 'Cổng sắt vẫn có điện 220V — phải để Thầy tự mở cổng mời Shipper vào chứ 🤡');
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Nội quy ghi cấm học sinh đi trễ... nhưng đâu có cấm Shipper giao trà tắc đâu 🤡');
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Thùng rác trống trơn, sang Phố Cổng Trường tìm đồ Shipper đi!');
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Thầy đứng sát bên rồi, leo tường là bị túm chân kéo xuống liền!');
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Không trốn vào bụi cây được đâu!');
      });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      gearEl.style.display = tookGear ? 'none' : 'block';
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });
      syncDisguise();

      if (tookTea) ctx.scene.hotspot('#kumquat-tea').setVisible(false);
      if (tookSkewer) ctx.scene.hotspot('#skewer-tray').setVisible(false);
      if (tookChili) ctx.scene.hotspot('#chili-bottle').setVisible(false);
      if (tookPaper) ctx.scene.hotspot('#paper-stack').setVisible(false);

      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookTea) return;
          tookTea = true;
          ctx.scene.hotspot('#kumquat-tea').setVisible(false);
          inventory.add({
            id: 'tra_tac',
            name: 'Trà Tắc',
            icon: '🥤',
            desc: 'Trà tắc Thầy Hiệu Trưởng đặt — kiếm thêm Túi Giao Hàng để đóng gói!'
          });
          teo.say('Lấy được ly Trà Tắc rồi! Kiếm thêm Túi Giao Hàng ở Nhà Sách nữa cho giống đơn thật 🥤');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookSkewer) return;
          tookSkewer = true;
          ctx.scene.hotspot('#skewer-tray').setVisible(false);
          inventory.add({
            id: 'xien_que',
            name: 'Xiên Bẩn',
            icon: '🍢',
            desc: 'Xiên bẩn 5k — coi chừng bẫy giao nhầm món cho Thầy nha!'
          });
          teo.say('Nhặt được cây Xiên Bẩn... khoan, Thầy đặt Trà Tắc hay Xiên Bẩn ấy nhỉ? 🤔');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookChili) return;
          tookChili = true;
          ctx.scene.hotspot('#chili-bottle').setVisible(false);
          inventory.add({
            id: 'tuong_ot',
            name: 'Tương Ớt',
            icon: '🌶️',
            desc: 'Tương ớt địa ngục — pha vô đồ uống của khách là ăn gậy liền!'
          });
          teo.say('Lấy chai Tương Ớt chi vậy ta... đừng có nghịch dại pha vô trà tắc nha 🌶️🤡');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookBag) {
            teo.say('Lấy Túi Giao Hàng rồi đó!');
            return;
          }
          tookBag = true;
          inventory.add({
            id: 'tui_ship',
            name: 'Túi Giao Hàng',
            icon: '🛍️',
            desc: 'Túi giấy có quai xách + tem dán đơn hàng — ghép với Trà Tắc để đóng đơn!'
          });
          teo.say('Lấy được Túi Giao Hàng ở Nhà Sách rồi! Ghép với 🥤 Trà Tắc trong túi đi 🛍️');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#paper-stack').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || tookPaper) return;
          tookPaper = true;
          ctx.scene.hotspot('#paper-stack').setVisible(false);
          inventory.add({
            id: 'giay_trang',
            name: 'Giấy Trắng',
            icon: '📄',
            desc: 'Tờ giấy trắng A4 — không phải hóa đơn Shipper đâu!'
          });
          teo.say('Nhặt tờ giấy trắng... chẳng làm đơn Shipper được đâu!');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood('troll', 'Thôi vô Quán Net ngồi chung với ông anh Shipper luôn cho mát... 🤡🎮');
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 900 });
          await teo.fadeOut(350);
          ctx.lose(
            '🎮 CÚP HỌC NGỒI NET!',
            'Vô Quán Net rủ ông anh Shipper đánh game luôn hả? Thầy gọi phụ huynh tới đón cả hai bây giờ 🤡'
          );
        });
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say('Máy photo không in ra ly trà tắc được đâu!');
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        switchBtn.className = 'is-right is-street-return';
        switchBtn.textContent = '➡️ Về Cổng Trường';
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = 'is-left';
        switchBtn.textContent = '⬅️ Phố Cổng Trường';
        wireFrontScene();
      }
    });

    hud.setBadge('⏰ 07:25 (TRỄ!)', { variant: 'danger', date: 'Thứ 5, 26/03/20XX' });
    wireFrontScene();
  }
};
