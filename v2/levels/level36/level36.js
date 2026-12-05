export const level36 = {
  id: 'level_36',
  styles: [new URL('./level36.css', import.meta.url).href],
  category: 'craft',
  title: { vi: 'Màn 36: Cơn Thèm Giữa Giờ', en: 'Level 36: Urgent Gate Craving' },
  hint: {
    vi: '07:25 rồi! Thầy chặn cứng học sinh đi trễ, nhưng hình như Thầy đang ngóng anh Shipper giao Trà Tắc thì phải... 🛵🥤',
    en: "It's 7:25 AM! The Principal is blocking all late students, yet he seems to be waiting for a delivery rider with Kumquat Tea... 🛵🥤"
  },
  hints: [
    {
      vi: 'Nếu giữ nguyên mặt học sinh mà mang Trà Tắc tới thì Thầy nhận ra ngay! Hãy sang "⬅️ Phố Cổng Trường" kiếm đồ cải trang thành Shipper trước (đừng lấy nhầm Xiên Bẩn hay pha Tương Ớt nha!).',
      en: 'If you bring Kumquat Tea with your student face showing, he\'ll bust you instantly! Head to "⬅️ School Street" to find a delivery uniform disguise first (and don\'t grab Street Skewers or mix in Chili Sauce!).'
    },
    {
      vi: 'Ở Phố Cổng Trường: 1) Lấy Bộ Đồ Shipper (#m36-shipper-gear) bỏ quên trước Quán Net mặc cho Tèo. 2) Lấy Trà Tắc (#kumquat-tea) và Túi Giao Hàng (#stationery-shelves) ghép trong túi thành Đơn Trà Tắc.',
      en: 'On School Street: 1) Grab the Delivery Uniform (#m36-shipper-gear) left in front of the Cyber Cafe and put it on Tèo. 2) Grab Kumquat Tea (#kumquat-tea) and Delivery Bag (#stationery-shelves), then combine them into a Kumquat Tea Order.'
    },
    {
      text: {
        vi: '1) Sang Phố: nhặt Bộ Đồ Shipper (#m36-shipper-gear), Trà Tắc (#kumquat-tea) và Túi Giao Hàng (#stationery-shelves).\n2) Mặc Bộ Đồ Shipper lên Tèo, và ghép Trà Tắc + Túi Giao Hàng -> Đơn Trà Tắc.\n3) Về Cổng Trường đưa Đơn Trà Tắc cho Thầy Hiệu Trưởng!',
        en: '1) On the Street: grab Delivery Uniform (#m36-shipper-gear), Kumquat Tea (#kumquat-tea), and Delivery Bag (#stationery-shelves).\n2) Put the Delivery Uniform on Tèo, and combine Kumquat Tea + Delivery Bag -> Kumquat Tea Order.\n3) Return to the School Gate and deliver the Kumquat Tea Order to the Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!s.disguised) {
          if (!inv.has('do_shipper')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố kiếm đồ Shipper', '1️⃣ Go to Street for Delivery gear') }];
            }
            return [{ el: s.gearEl, label: ctx.L('1️⃣ Nhặt Bộ Đồ Shipper!', '1️⃣ Pick up Delivery Uniform!') }];
          }
          if (inv.getSelected()?.id !== 'do_shipper') {
            return [{ selector: '.tk-inv-slot[data-item-id="do_shipper"]', label: ctx.L('1️⃣ Chọn Bộ Đồ Shipper', '1️⃣ Select Delivery Uniform') }];
          }
          return [{ el: ctx.actor('teo')?.el, label: ctx.L('1️⃣ Mặc lên người Tèo!', '1️⃣ Put it on Tèo!') }];
        }

        if (!inv.has('don_tra_tac')) {
          if (!inv.has('tra_tac')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố lấy Trà Tắc', '2️⃣ Go to Street for Kumquat Tea') }];
            }
            return [{ el: '#kumquat-tea', label: ctx.L('2️⃣ Lấy Trà Tắc', '2️⃣ Grab Kumquat Tea') }];
          }
          if (!inv.has('tui_ship')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố lấy Túi Giao Hàng', '2️⃣ Go to Street for Delivery Bag') }];
            }
            return [{ el: '#stationery-shelves', label: ctx.L('2️⃣ Lấy Túi Giao Hàng', '2️⃣ Grab Delivery Bag') }];
          }
          if (inv.getSelected()?.id === 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tui_ship"]', label: ctx.L('2️⃣ Ghép với Túi Giao Hàng!', '2️⃣ Combine with Delivery Bag!') }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: ctx.L('2️⃣ Chọn Trà Tắc để ghép', '2️⃣ Select Kumquat Tea to pack') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Về Cổng Trường giao hàng!', '3️⃣ Return to Gate & deliver!') }];
        }
        if (inv.getSelected()?.id !== 'don_tra_tac') {
          return [{ selector: '.tk-inv-slot[data-item-id="don_tra_tac"]', label: ctx.L('3️⃣ Chọn Đơn Trà Tắc', '3️⃣ Select Kumquat Tea Order') }];
        }
        return [{ el: ctx.actor('principal')?.el, label: ctx.L('3️⃣ Giao cho Thầy!', '3️⃣ Deliver to the Principal!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Thấy Thầy mới đặt ly Trà Tắc bên Phố... hễ thấy áo xanh giao hàng tới là Thầy mở cổng liền á 🗿🛵',
        en: 'Principal just ordered a Kumquat Tea from the street... the second a green delivery jacket shows up, he opens the gate 🗿🛵'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng khóa điện rồi mà Thầy lại đang đợi Shipper giao Trà Tắc... cơ hội ngàn vàng để cải trang nè!! 🤡🛵',
        en: "The gate is electrified, yet the Principal's waiting on a Kumquat Tea delivery... golden opportunity for a disguise!! 🤡🛵"
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:25 rồi Tèo! Đứng ngoài đó đi... Ủa anh Shipper Trà Tắc của mình sao giờ này chưa tới nhỉ?! 📱🥤',
        en: "07:25 already, Tèo! Stay outside... Wait, where is my Kumquat Tea delivery guy?! 📱🥤"
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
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
      L(
        'Thầy Hiệu Trưởng mới đặt 1 ly Trà Tắc mát lạnh á — đừng có pha tương ớt vô phá đơn nha con 🍋',
        'The Principal just ordered an ice-cold Kumquat Tea — don\'t ruin it with chili sauce kiddo 🍋'
      ),
      L(
        'Ông anh Shipper nãy vừa ghé lấy đơn xong chạy vô Quán Net gõ game bỏ quên luôn mũ với áo khoác ngoài cửa kìa 🤡',
        'That delivery guy ran straight into the Cyber Cafe to game and left his helmet and jacket right outside the door 🤡'
      ),
      L(
        'Xiên bẩn là cô bán riêng, Thầy không có đặt xiên bẩn đâu nha!',
        "Street skewers are separate—the Principal definitely didn't order any skewers!"
      )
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
    gearEl.title = L('Bộ đồ Shipper bỏ quên trước Quán Net', 'Delivery uniform left outside the Cyber Cafe');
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
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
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
        name: L('Đơn Trà Tắc', 'Kumquat Tea Order'),
        icon: '🛍️',
        desc: L(
          'Đơn Trà Tắc đóng gói chuẩn chỉ để giao cho Thầy Hiệu Trưởng!',
          'Properly packed Kumquat Tea order ready for delivery to the Principal!'
        )
      },
      () => {
        teo.setMood(
          'troll',
          L('Đóng gói chuẩn chỉ như Shipper chuyên nghiệp luôn! 🛍️🤡', 'Packed like a certified pro delivery rider! 🛍️🤡')
        );
      }
    );

    // 2. Bẫy ghép 1: Trà Tắc + Tương Ớt -> Trà Tắc Địa Ngục!
    inventory.registerRecipe(
      'tra_tac',
      'tuong_ot',
      {
        id: 'tra_tac_cay',
        name: L('Trà Tắc Cay', 'Spicy Kumquat Tea'),
        icon: '🌶️',
        desc: L(
          'Trà tắc pha tương ớt địa ngục — giao nhầm cho Thầy là toang!',
          'Kumquat tea spiked with hellfire chili — deliver this and you\'re toast!'
        )
      },
      () => {
        teo.say(
          L(
            'Ủa lỡ pha tương ớt vô trà tắc luôn rồi... giao cho Thầy coi chừng lộ mặt nha! 🌶️😬',
            'Uh oh, I actually mixed chili sauce into the tea... delivering this might blow my cover! 🌶️😬'
          )
        );
      }
    );

    // 3. Bẫy ghép 2: Xiên Bẩn + Túi Giao Hàng -> Đơn Xiên Bẩn (sai món Thầy đặt!)
    inventory.registerRecipe(
      'xien_que',
      'tui_ship',
      {
        id: 'don_xien_ban',
        name: L('Đơn Xiên Bẩn', 'Skewer Order'),
        icon: '🍢',
        desc: L(
          'Đóng gói đẹp lắm... nhưng Thầy có đặt xiên bẩn đâu?!',
          'Neatly packed... except the Principal never ordered street skewers?!'
        )
      },
      () => {
        teo.say(
          L(
            'Đóng gói xiên bẩn gọn gàng phết... nhưng hình như Thầy đặt Trà Tắc cơ mà? 🤔',
            "Packed the skewers nicely... wait, didn't the Principal order Kumquat Tea? 🤔"
          )
        );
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
        name: L('Đồ Shipper', 'Delivery Uniform'),
        icon: '🪖',
        desc: L(
          'Mũ bảo hiểm + áo khoác xanh Shipper — mặc lên người Tèo để che mặt!',
          'Helmet + green delivery jacket — put it on Tèo to hide his face!'
        )
      });
      teo.say(
        L(
          'Chôm được bộ đồ Shipper che mặt rồi! Dùng lên người Tèo thử xem 🪖🛵',
          'Yoinked the Delivery Uniform! Try using it on Tèo 🪖🛵'
        )
      );
    });

    // Dùng Đồ Shipper lên Tèo -> Biến hình thành Shipper!
    teo.onUse('do_shipper', () => {
      if (ctx.isFinished() || disguised) return false;
      disguised = true;
      sfx.combine();
      syncDisguise();
      teo.setMood(
        'troll',
        L(
          'Áo xanh + mũ che mặt uy tín 100%! Giờ chỉ cần mang đúng Đơn Trà Tắc đi giao cho Thầy thôi 🛵🤡',
          'Green jacket + face-shield helmet, 100% legit! Now just deliver the right Kumquat Tea Order to the Principal 🛵🤡'
        )
      );
    });

    // Bẫy đưa đồ cho Bác Bảo Vệ
    const guardLines = [
      L('Thầy Hiệu Trưởng đang ngóng ly Trà Tắc giao tới cổng... tui ngồi coi ké thôi 🗿', 'The Principal is waiting on his Kumquat Tea delivery... I\'m just watching 🗿'),
      L(
        'Ông Shipper nào không đội nón bảo hiểm che mặt chắc Thầy nhận ra mặt quen liền á 🗿',
        'Any delivery rider without a helmet hiding their face would probably get spotted immediately 🗿'
      ),
      L(
        'Hồi nãy thấy ông Shipper bỏ quên áo với mũ ngoài Quán Net bên Phố xong đi đâu mất tiêu... tui cũng không rảnh lượm 🗿',
        'Saw a delivery rider leave his jacket and helmet outside the Cyber Cafe earlier and wander off... too lazy to grab it 🗿'
      )
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(item => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(
        L(
          `Tui không đặt ${item.name} đâu, ông Hiệu Trưởng ngoài cổng kia mới đặt đồ uống á 🗿`,
          `I didn't order ${item.name}—the Principal by the gate is the one waiting on a drink 🗿`
        )
      );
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
          L('Dạ em chào Thầy... à quên chào anh ạ! 😭', 'Good morning Sir... oops, I mean Sir Customer! 😭'),
          L(
            'Mặc đồ Shipper mà không cầm đơn hàng gì hết?! Bỏ mũ ra — Á À TÈO HẢ?! 🤬📏',
            'Wearing a delivery uniform with ZERO order in hand?! Helmet off — AHA, TÈO?! 🤬📏'
          ),
          L('🛵 SHIPPER TAY KHÔNG!', '🛵 EMPTY-HANDED RIDER!'),
          L(
            'Mặc đồ Shipper mà tới tay không không cầm Đơn Trà Tắc thì Thầy kiểm tra mặt ngay 🤡',
            'Showing up in a delivery uniform without the Kumquat Tea Order makes him inspect your face right away 🤡'
          )
        );
        return;
      }
      loseAtFront(
        L('Thầy ơi cho em vô đi mà 😭', 'Sir, please let me in 😭'),
        L('Không là không! Thầy còn đang bận đợi anh Shipper tới nữa!! 📏', "No means no! I'm busy waiting for my delivery rider!! 📏"),
        L('📏 BỊ THẦY TỪ CHỐI!', '📏 DENIED AT THE GATE!'),
        L(
          'Đi tay không tới năn nỉ thì Thầy không mở cổng đâu — thử cải trang thành Shipper giao đúng món Thầy đặt xem 🤡',
          "Begging empty-handed won't open the gate—disguise yourself as a delivery rider and bring what he ordered 🤡"
        )
      );
    });

    // RẢI BẪY DÙNG ĐỒ LÊN THẦY HIỆU TRƯỞNG:
    // 1. Đưa trực tiếp Bộ Đồ Shipper cho Thầy
    principal.onUse('do_shipper', () => {
      loseAtFront(
        L('Á lỡ đưa luôn áo với mũ Shipper cho Thầy rồi 😭', 'Oops, I handed the delivery jacket and helmet straight to the Principal 😭'),
        L(
          'Đưa thầy mũ bảo hiểm với áo khoác làm gì?! Định rủ thầy chạy xe ôm hả Tèo?! 🤬',
          'Why hand me a helmet and jacket?! Trying to recruit me as a rideshare driver, Tèo?! 🤬'
        ),
        L('🪖 ĐƯA NHẦM NGƯỜI!', '🪖 WRONG RECIPIENT!'),
        L(
          'Bộ Đồ Shipper dùng để mặc lên người Tèo che mặt chứ ai lại đi tặng Thầy Hiệu Trưởng 🤡',
          'The Delivery Uniform is for disguising Tèo, not gifting to the Principal 🤡'
        )
      );
    });

    // 2. Giao nhầm Trà Tắc Cay (pha Tương Ớt)
    principal.onUse('tra_tac_cay', () => {
      sfx.zap();
      loseAtFront(
        L('Á chết cha lỡ pha tương ớt vô đơn của Thầy rồi!! 😱🌶️', 'Uh oh, I spiked his order with chili sauce!! 😱🌶️'),
        L(
          'KHỤ... CAY XÉ HỌNG!! DÁM PHA TƯƠNG ỚT VÔ TRÀ TẮC HẢ?! LỘT MŨ BẢO HIỂM RA NGAY!! 🤬🔥',
          'COUGH... MY THROAT IS BURNING!! CHILI IN MY KUMQUAT TEA?! OFF WITH THAT HELMET!! 🤬🔥'
        ),
        L('🌶️ BOM HÀNG TƯƠNG ỚT!', '🌶️ CHILI SABOTAGE!'),
        L(
          'Đừng có pha tương ớt vô đơn của khách — Thầy uống thử phát là lật mặt nạ ra liền 🤡',
          "Don't spike the customer's drink with chili—one sip and he rips your helmet straight off 🤡"
        )
      );
    });

    // 3. Giao nhầm Xiên Bẩn / Đơn Xiên Bẩn / Tương Ớt / Giấy Photo
    principal.onUse(['xien_que', 'don_xien_ban', 'tuong_ot', 'giay_trang'], item => {
      loseAtFront(
        L(`Á giao nhầm ${item.name} cho Thầy rồi!! 😭`, `Ack, delivered the wrong item (${item.name})!! 😭`),
        L(
          `Tôi đặt TRÀ TẮC chứ có đặt ${item.name} đâu?! Nhìn dáng quen quen... TÈO HẢ CON?! 🤬📏`,
          `I ordered KUMQUAT TEA, not ${item.name}?! Wait, that posture... IS THAT YOU, TÈO?! 🤬📏`
        ),
        L('📦 GIAO NHẦM MÓN!', '📦 WRONG DELIVERY!'),
        L(
          `Thầy Hiệu Trưởng chỉ đặt Trà Tắc (đóng gói trong Túi Giao Hàng) chứ không đặt ${item.name} 🤡`,
          `The Principal only ordered Kumquat Tea (packed in a Delivery Bag), not ${item.name} 🤡`
        )
      );
    });

    // 4. Đưa ly Trà Tắc trần (chưa đóng Túi Giao Hàng)
    principal.onUse('tra_tac', () => {
      loseAtFront(
        L('Ơ chưa kịp bỏ vô túi giao hàng đã đưa luôn rồi!! 😭', 'Oops, handed it over without packing it in a delivery bag!! 😭'),
        L(
          'Ly trà tắc trần trụi từ xe xiên bẩn kia chứ Shipper nào giao kiểu này?! TÈO ĐÚNG KHÔNG?! 🤬📏',
          'An unpacked cup straight from the skewer cart—what kind of rider delivers like this?! TÈO?! 🤬📏'
        ),
        L('🥤 CHƯA ĐÓNG GÓI ĐƠN!', '🥤 UNPACKED ORDER!'),
        L(
          'Phải lấy Túi Giao Hàng ở Nhà Sách ghép với Trà Tắc thành Đơn Trà Tắc chuẩn chỉnh thì Thầy mới tin 🤡',
          'Grab the Delivery Bag from the Bookstore and combine it with Kumquat Tea so it looks like a real order 🤡'
        )
      );
    });

    // 5. Giao Đơn Trà Tắc chuẩn — NHƯNG chưa mặc đồ Shipper che mặt!
    principal.onUse('don_tra_tac', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;

      if (!disguised) {
        loseAtFront(
          L('Á quên mặc đồ Shipper che mặt lại rồi!! 😱', 'Ack, I forgot to put on the delivery disguise to hide my face!! 😱'),
          L(
            'Ủa?! Bưng túi trà tắc y như Shipper... mà cái mặt kia là THẰNG TÈO CHỨ AI?! ĐỨNG LẠI!! 🤬📏',
            'Huh?! Holding a delivery bag like a rider... with TÈO\'S FACE?! FREEZE RIGHT THERE!! 🤬📏'
          ),
          L('🤡 LỘ MẶT RỒI!', '🤡 BLOWN COVER!'),
          L(
            'Cầm đúng Đơn Trà Tắc rồi nhưng quên mặc Bộ Đồ Shipper che mặt thì Thầy nhận ra ngay tức khắc 🤡',
            'You had the right Kumquat Tea Order, but forgot the Delivery Uniform to cover your face 🤡'
          )
        );
        return;
      }

      // ĐÁP ÁN THẮNG: Mặc đồ Shipper che mặt + Giao đúng Đơn Trà Tắc!
      ctx.finish();
      switchBtn.style.display = 'none';
      sfx.win();
      principal.setMood(
        'troll',
        L(
          'À anh Shipper Trà Tắc tới rồi hả?! Vất vả quá, mời anh đi thẳng vô phòng Giám Hiệu giúp thầy nhé!! 🛵✨',
          'Ah, my Kumquat Tea rider is here?! Thanks for the hustle—please head straight inside to the Principal\'s office!! 🛵✨'
        )
      );
      ctx.scene.setState('gateOpen', true);
      teo.setMood(
        'troll',
        L(
          'Dạ em cảm ơn "khách VIP"!! *Cười thầm sau lớp kính mũ bảo hiểm* 🤡🛵',
          'Thank you kindly, "VIP customer"!! *Snickers behind helmet visor* 🤡🛵'
        )
      );

      ctx.run(async () => {
        await ctx.wait(1050);
        disguiseEl.style.transition = 'left 1150ms ease-in-out, opacity 450ms ease';
        void disguiseEl.offsetWidth;
        disguiseEl.style.left = '76%';
        await teo.moveTo({ left: '76%', duration: 1150 });
        disguiseEl.style.opacity = '0';
        await teo.fadeOut(450);
        ctx.win(
          L('🎉 QUA MÀN 36!', '🎉 LEVEL 36 CLEARED!'),
          L(
            'Đóng giả Shipper bưng đơn Trà Tắc tới cổng, Thầy tự tay mời Tèo vào tận sân trường luôn 🤡',
            'Disguised as a Kumquat Tea rider, Tèo got personally invited onto campus by The Principal 🤡'
          )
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
        teo.setMood('cry', L('Á á cổng khóa có điện 220V!! ⚡', 'Ow ow, the gate has 220V!! ⚡'));
        principal.setMood('rage', L('Còn sờ cổng nữa hả?!', 'Still touching the gate?!'));
        ctx.run(async () => {
          await ctx.wait(750);
          ctx.lose(
            L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'),
            L(
              'Cổng sắt vẫn có điện 220V — phải để Thầy tự mở cổng mời Shipper vào chứ 🤡',
              'The iron gate still has 220V—make the Principal open it himself to welcome the delivery rider 🤡'
            )
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Nội quy ghi cấm học sinh đi trễ... nhưng đâu có cấm Shipper giao trà tắc đâu 🤡',
            "Rules ban late students... doesn't say anything about banning Kumquat Tea delivery riders 🤡"
          )
        );
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Thùng rác trống trơn, sang Phố Cổng Trường tìm đồ Shipper đi!',
            'Trash can is empty—go check School Street for delivery gear!'
          )
        );
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Thầy đứng sát bên rồi, leo tường là bị túm chân kéo xuống liền!',
            "He's standing right next to it—climb the wall and he'll yank you down by the ankle!"
          )
        );
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(L('Không trốn vào bụi cây được đâu!', "Can't hide in those bushes!"));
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
            name: L('Trà Tắc', 'Kumquat Tea'),
            icon: '🥤',
            desc: L(
              'Trà tắc Thầy Hiệu Trưởng đặt — kiếm thêm Túi Giao Hàng để đóng gói!',
              'The Kumquat Tea the Principal ordered — find a Delivery Bag to pack it up!'
            )
          });
          teo.say(
            L(
              'Lấy được ly Trà Tắc rồi! Kiếm thêm Túi Giao Hàng ở Nhà Sách nữa cho giống đơn thật 🥤',
              'Got the Kumquat Tea! Now grab a Delivery Bag at the Bookstore so it looks like a real order 🥤'
            )
          );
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
            name: L('Xiên Bẩn', 'Street Skewer'),
            icon: '🍢',
            desc: L(
              'Xiên bẩn 5k — coi chừng bẫy giao nhầm món cho Thầy nha!',
              '5k street skewer — careful, delivering the wrong item to the Principal is a trap!'
            )
          });
          teo.say(
            L(
              'Nhặt được cây Xiên Bẩn... khoan, Thầy đặt Trà Tắc hay Xiên Bẩn ấy nhỉ? 🤔',
              'Picked up a Street Skewer... wait, did he order Kumquat Tea or Skewers? 🤔'
            )
          );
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
            name: L('Tương Ớt', 'Chili Sauce'),
            icon: '🌶️',
            desc: L(
              'Tương ớt địa ngục — pha vô đồ uống của khách là ăn gậy liền!',
              "Hellfire chili sauce — spike the customer's drink and you're done for!"
            )
          });
          teo.say(
            L(
              'Lấy chai Tương Ớt chi vậy ta... đừng có nghịch dại pha vô trà tắc nha 🌶️🤡',
              'Why did I grab Chili Sauce... better not do anything stupid like pouring it into the tea 🌶️🤡'
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookBag) {
            teo.say(L('Lấy Túi Giao Hàng rồi đó!', 'Already grabbed the Delivery Bag!'));
            return;
          }
          tookBag = true;
          inventory.add({
            id: 'tui_ship',
            name: L('Túi Giao Hàng', 'Delivery Bag'),
            icon: '🛍️',
            desc: L(
              'Túi giấy có quai xách + tem dán đơn hàng — ghép với Trà Tắc để đóng đơn!',
              'Paper bag with handles + order receipt sticker — combine with Kumquat Tea to pack it!'
            )
          });
          teo.say(
            L(
              'Lấy được Túi Giao Hàng ở Nhà Sách rồi! Ghép với 🥤 Trà Tắc trong túi đi 🛍️',
              'Got the Delivery Bag from the Bookstore! Combine it with 🥤 Kumquat Tea in your inventory 🛍️'
            )
          );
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
            name: L('Giấy Trắng', 'Blank Paper'),
            icon: '📄',
            desc: L('Tờ giấy trắng A4 — không phải hóa đơn Shipper đâu!', 'A blank A4 sheet — not a delivery receipt!')
          });
          teo.say(L('Nhặt tờ giấy trắng... chẳng làm đơn Shipper được đâu!', "Picked up blank paper... can't make a delivery order out of this!"));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood(
          'troll',
          L('Thôi vô Quán Net ngồi chung với ông anh Shipper luôn cho mát... 🤡🎮', 'Might as well join that delivery rider inside the Cyber Cafe A/C... 🤡🎮')
        );
        ctx.run(async () => {
          await teo.moveTo({ left: '14%', duration: 900 });
          await teo.fadeOut(350);
          ctx.lose(
            L('🎮 CÚP HỌC NGỒI NET!', '🎮 DITCHED FOR THE CYBER CAFE!'),
            L(
              'Vô Quán Net rủ ông anh Shipper đánh game luôn hả? Thầy gọi phụ huynh tới đón cả hai bây giờ 🤡',
              'Joined the delivery rider to play games at the Cyber Cafe? The Principal is calling your parents right now 🤡'
            )
          );
        });
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(L('Máy photo không in ra ly trà tắc được đâu!', "A photocopier can't print a cup of kumquat tea!"));
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        switchBtn.className = 'is-right is-street-return';
        switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to Gate');
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = 'is-left';
        switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        wireFrontScene();
      }
    });

    hud.setBadge(L('⏰ 07:25 (TRỄ!)', '⏰ 07:25 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 5, 26/03/20XX', 'Thu, 26/03/20XX')
    });
    wireFrontScene();
  }
};
