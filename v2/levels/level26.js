export const level26 = {
  id: 'level_26',
  category: 'craft',
  title: {
    vi: 'Màn 26: Con Dấu Đỏ Quyền Lực',
    en: 'Level 26: The Mighty Red Stamp'
  },
  hint: {
    vi: 'Thầy đòi "giấy có dấu đỏ", còn Bác Bảo Vệ lại ra Cổng Sau ngồi hóng mát... chế thử xem sao?',
    en: 'The Principal demands a "red-stamped pass," while the Security Guard moved to the Back Gate to chill... maybe DIY one?'
  },
  hints: [
    {
      vi: 'Thầy Hiệu Trưởng ở Cổng Trước cực kỳ tinh mắt — có làm giả giấy gì đưa Thầy cũng bị bắt bài! Hãy để ý sang Cổng Sau (bên phải), Bác Bảo Vệ đang ngồi gác ở đó hơi bị... vô tri.',
      en: 'The Principal at the Front Gate has hawk eyes—any fake pass gets busted! Check the Back Gate (on the right), where the Security Guard is delightfully... clueless.'
    },
    {
      vi: 'Bác Bảo Vệ chỉ cần thấy tờ giấy có "dấu tròn màu đỏ" là mở cổng! Hãy tìm: 1) Cục Tẩy Tròn trong thùng rác Cổng Sau, 2) Tương Ớt và Giấy Trắng bên Phố Cổng Trường — rồi ghép 2 lần trong túi đồ.',
      en: 'The Guard only needs to see paper with a "round red stamp" to open up! Find: 1) Round Eraser in the Back Gate trash can, 2) Chili Sauce and White Paper on School Street — then craft twice in your inventory.'
    },
    {
      text: {
        vi: '1) Sang Cổng Sau lục Thùng Rác lấy Cục Tẩy Tròn.\n2) Sang Phố Cổng Trường lấy Tương Ớt (#chili-bottle) + Giấy Trắng (#paper-stack).\n3) Ghép Cục Tẩy Tròn + Tương Ớt -> Con Dấu Tương Ớt; rồi ghép tiếp với Giấy Trắng -> Giấy Phép Dấu Đỏ.\n4) Mang ra Cổng Sau đưa cho Bác Bảo Vệ!',
        en: '1) Go to Back Gate and search the Trash Can for the Round Eraser.\n2) Go to School Street and grab Chili Sauce (#chili-bottle) + White Paper (#paper-stack).\n3) Combine Round Eraser + Chili Sauce -> Red Stamp; then combine with White Paper -> Red-Stamped Pass.\n4) Bring it to the Back Gate and give it to the Security Guard!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!inv.has('giay_phep_gia')) {
          if (!inv.has('con_dau_tuong_ot')) {
            if (!inv.has('cuc_tay_tron')) {
              if (s.currentScene === 'back') {
                return [{ el: '#trash-can', label: ctx.L('1️⃣ Lục thùng rác lấy Cục Tẩy', '1️⃣ Search trash for Eraser') }];
              }
              if (s.currentScene === 'front') {
                return [{ el: '#scene-switch-right', label: ctx.L('1️⃣ Sang Cổng Sau', '1️⃣ Go to Back Gate') }];
              }
              return [{ el: '#scene-switch-right', label: ctx.L('1️⃣ Về Cổng Trường', '1️⃣ Back to Front Gate') }];
            }

            if (!inv.has('tuong_ot')) {
              if (s.currentScene === 'street') {
                return [{ el: '#chili-bottle', label: ctx.L('2️⃣ Lấy Chai Tương Ớt', '2️⃣ Take Chili Sauce') }];
              }
              return [{ el: '#scene-switch-left', label: ctx.L('2️⃣ Sang hướng Phố', '2️⃣ Go toward Street') }];
            }

            if (inv.getSelected()?.id === 'cuc_tay_tron') {
              return [{ selector: '.tk-inv-slot[data-item-id="tuong_ot"]', label: ctx.L('3️⃣ Ghép với Tương Ớt!', '3️⃣ Combine with Chili Sauce!') }];
            }
            return [{ selector: '.tk-inv-slot[data-item-id="cuc_tay_tron"]', label: ctx.L('3️⃣ Chọn Cục Tẩy để ghép', '3️⃣ Select Round Eraser') }];
          }

          if (!inv.has('giay_trang')) {
            if (s.currentScene === 'street') {
              return [{ el: '#paper-stack', label: ctx.L('3️⃣ Lấy Tờ Giấy Trắng', '3️⃣ Take White Paper') }];
            }
            return [{ el: '#scene-switch-left', label: ctx.L('3️⃣ Sang hướng Phố', '3️⃣ Go toward Street') }];
          }

          if (inv.getSelected()?.id === 'con_dau_tuong_ot') {
            return [{ selector: '.tk-inv-slot[data-item-id="giay_trang"]', label: ctx.L('4️⃣ Đóng dấu lên Giấy!', '4️⃣ Stamp the Paper!') }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="con_dau_tuong_ot"]', label: ctx.L('4️⃣ Chọn Con Dấu Tương Ớt', '4️⃣ Select Red Stamp') }];
        }

        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-right', label: ctx.L('5️⃣ Sang hướng Cổng Sau', '5️⃣ Go toward Back Gate') }];
        }
        if (inv.getSelected()?.id !== 'giay_phep_gia') {
          return [{ selector: '.tk-inv-slot[data-item-id="giay_phep_gia"]', label: ctx.L('5️⃣ Chọn Giấy Phép Dấu Đỏ', '5️⃣ Select Red-Stamped Pass') }];
        }
        return [{ el: ctx.actor('guard')?.el, label: ctx.L('5️⃣ Đưa cho Bác Bảo Vệ!', '5️⃣ Hand to Security Guard!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: ''
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Thầy bắt phải có giấy đóng dấu đỏ mới cho vô... kiếm đâu ra con dấu bây giờ ta?! 🤔',
        en: 'He says I need a red-stamped pass to get in... where on earth do I find an official stamp?! 🤔'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Không có Giấy Thông Hành ĐÓNG DẤU ĐỎ của thầy thì đứng ngoài tới chiều nha Tèo!! 📏',
        en: 'Without my RED-STAMPED Gate Pass, you\'re standing outside until evening, Tèo!! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'street' | 'front' | 'back'
    let tookEraser = false;
    let tookChili = false;
    let tookSkewer = false;
    let lostPaperReason = null; // 'john' | 'vendor' | null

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
      L('Xiên bẩn 5k, tương ớt siêu đỏ... cô bán vô tri thôi nha con 🍢', '5k skewers, ultra-red chili sauce... I\'m just vibing here, kiddo 🍢'),
      L('Tương ớt nhà cô pha màu thực phẩm đỏ chót luôn á, dính vô áo là khỏi giặt 🌶️', 'My chili sauce is dyed bright crimson—stain your shirt and it never washes out 🌶️'),
      L('Thấy Bác Bảo Vệ hồi sáng xách ghế ra Cổng Sau ngồi hóng mát rồi đó.', 'Saw the Security Guard lug his stool over to the Back Gate for a breeze this morning.')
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
    vendor.onUse('giay_trang', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      if (inventory.has('giay_mao_su_dia')) {
        vendor.say(L('Hồi nãy cô ký nháy cho một tờ rồi còn gì, đừng lạm dụng kẻo lên đồn cả đám nha con 🍢', 'I already forged one for you earlier—don\'t push it or we\'ll all end up in cuffs 🍢'));
        return false;
      }
      sfx.combine();
      vendor.say(L('Cô Sử - Địa hả? Dễ ợt, để cô ký giả chữ ký cô ấy cho... nét chữ hơi dính mỡ cá viên xíu nha con ✍️🍢', 'Ms. History-Geo? Easy peasy, I\'ll forge her signature... might have a tiny fishball grease smudge though ✍️🍢'));
      inventory.add({
        id: 'giay_mao_su_dia',
        name: L('Giấy "Sử-Địa"', '"History-Geo" Note'),
        icon: '📝',
        desc: L('Giấy mạo danh chữ ký Cô Sử - Địa do Cô Xiên Bẩn ký hộ — toàn mùi dầu chiên!', 'Forged History-Geo teacher signature courtesy of the Skewer Vendor — smells like deep-fryer oil!')
      });
      teo.setMood('troll', L('Á đù!! Cô Xiên Bẩn ký giả chữ ký Cô Sử - Địa luôn hả?! Đem trình thử coi 🤡✍️', 'Whoa!! The Skewer Vendor actually forged a teacher\'s signature?! Let\'s try turning it in 🤡✍️'));
    });

    vendor.onWrongItem(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      vendor.say(L('Đừng đưa cô cái đó, cô chỉ đứng bán xiên bẩn vô tri thôi...', 'Don\'t hand me that, I\'m just a clueless street skewer vendor...'));
    });

    // Mr. John — Bẫy lầy: Đứng kẹt ngoài phố chưa vào trường, nhưng vẫn sẵn sàng ký giấy cho Tèo!
    const mrJohn = ctx.spawn('mr_john', {
      left: '59%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(108px, 10.8vw, 152px)',
      height: 'clamp(148px, 14.8vw, 208px)',
      mood: 'normal',
      speech: ''
    });
    mrJohn.setVisible(false);

    const johnLines = [
      "Cheerio Tèo! My English class doesn't start until Period 2, so I'm just chilling out here! ☕🇬🇧",
      'Need a teacher signature? Bring me a white paper (Giấy Trắng) and I will sign it for you! ✍️',
      'Wait... as a visiting guest teacher, does my signature work for the school gate? Probably! 🤔'
    ];
    let johnIdx = 0;
    mrJohn.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      mrJohn.say(johnLines[johnIdx]);
      johnIdx = (johnIdx + 1) % johnLines.length;
    });

    mrJohn.onUse('giay_trang', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      if (inventory.has('giay_chu_ky_john')) {
        mrJohn.say('You already have my autograph, Tèo! Go show it to the gatekeepers! ✍️');
        return false;
      }
      sfx.combine();
      mrJohn.setMood('troll', 'Splendid! Signed with my fanciest British signature! ✍️🇬🇧 Good luck!');
      inventory.add({
        id: 'giay_chu_ky_john',
        name: L('Giấy Ký John', 'John-Signed Paper'),
        icon: '✍️',
        desc: L('Giấy có chữ ký thầy thỉnh giảng Mr. John — không thuộc biên chế trường!', 'Paper signed by visiting lecturer Mr. John — not on official school staff!')
      });
      teo.setMood('troll', L('Xin được chữ ký thầy Tây rồi! Đem vô trình diện thử coi 🤡✍️', 'Scored the British teacher\'s autograph! Let\'s present it at the gate 🤡✍️'));
    });

    mrJohn.onUse(
      'giay_phep_gia',
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        mrJohn.setMood('shock', 'Blimey! Why does that official red stamp smell like chili sauce?! 🌶️');
        return false;
      },
      { consume: false }
    );

    mrJohn.onUse(
      'con_dau_tuong_ot',
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        mrJohn.setMood('shock', 'Whoa! Keep that chili-covered eraser away from my white shirt! 😱');
        return false;
      },
      { consume: false }
    );

    mrJohn.onUse(
      ['xien_que', 'xien_sieu_cay'],
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        mrJohn.say('No street skewers today! Last time I tried that diplomacy, the boss got furious!');
        return false;
      },
      { consume: false }
    );

    mrJohn.onUse(
      ['cuc_tay_tron', 'tuong_ot'],
      item => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        mrJohn.say(`I can't sign on ${item.name}! Bring me a white paper (Giấy Trắng) instead! 📄`);
        return false;
      },
      { consume: false }
    );

    mrJohn.onWrongItem(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      mrJohn.say('You already have my fancy autograph, Tèo! Try showing it at the school gates! ✍️');
    });

    ctx.state.getHintState = () => ({ currentScene });

    // Hai nút điều hướng nối 3 cảnh: Phố Cổng Trường <-> Cổng Trường <-> Cổng Sau
    const leftBtn = document.createElement('button');
    leftBtn.id = 'scene-switch-left';
    leftBtn.type = 'button';
    leftBtn.className = 'tk-scene-nav-btn is-left';
    ctx.overlay(leftBtn);

    const rightBtn = document.createElement('button');
    rightBtn.id = 'scene-switch-right';
    rightBtn.type = 'button';
    rightBtn.className = 'tk-scene-nav-btn is-right';
    ctx.overlay(rightBtn);

    const updateNavButtons = () => {
      if (currentScene === 'front') {
        leftBtn.style.display = 'block';
        leftBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        rightBtn.style.display = 'block';
        rightBtn.classList.remove('is-street-return');
        rightBtn.textContent = L('➡️ Cổng Sau', '➡️ Back Gate');
      } else if (currentScene === 'street') {
        leftBtn.style.display = 'none';
        rightBtn.style.display = 'block';
        rightBtn.classList.add('is-street-return');
        rightBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to School Gate');
      } else {
        leftBtn.style.display = 'block';
        leftBtn.textContent = L('⬅️ Về Cổng Trường', '⬅️ Back to School Gate');
        rightBtn.style.display = 'none';
      }
    };

    const hideNavButtons = () => {
      leftBtn.style.display = 'none';
      rightBtn.style.display = 'none';
    };

    hud.setBadge(L('⏰ 07:35 (TRỄ!)', '⏰ 07:35 (LATE!)'), { variant: 'danger', date: L('Thứ 7, 08/02/20XX', 'Sat, 08/02/20XX') });

    // Công thức ghép đồ (Crafting)
    // 1. Cục Tẩy Tròn + Tương Ớt -> Con Dấu Tương Ớt
    inventory.registerRecipe(
      'cuc_tay_tron',
      'tuong_ot',
      {
        id: 'con_dau_tuong_ot',
        name: L('Con Dấu Đỏ', 'Red Stamp'),
        icon: '🔴',
        desc: L('Cục tẩy khắc tròn nhúng đẫm tương ớt — nhìn y chang con dấu mộc!', 'Round-carved eraser soaked in chili sauce — looks just like an official stamp!')
      },
      () => {
        teo.setMood('troll', L('Úi giời! Đỏ chót y như dấu mộc hiệu trưởng luôn 🔴🤡', 'Oh yeah! Bright red just like The Principal\'s official seal 🔴🤡'));
      }
    );

    // 2. Con Dấu Tương Ớt + Tờ Giấy Trắng -> Giấy Phép Dấu Đỏ (?)
    inventory.registerRecipe(
      'con_dau_tuong_ot',
      'giay_trang',
      {
        id: 'giay_phep_gia',
        name: L('Giấy Dấu Đỏ', 'Red-Stamped Pass'),
        icon: '📜',
        desc: L('Giấy trắng đóng dấu tròn đỏ lòm... thơm nồng mùi tương ớt!', 'White paper with a bright red circle stamp... heavily scented with chili sauce!')
      },
      () => {
        teo.setMood('troll', L('CỘP! Xong tờ Giấy Phép Dấu Đỏ uy tín 100% (chỉ hơi cay) 📜🤡', 'THUMP! One 100% legit Red-Stamped Gate Pass (slightly spicy) 📜🤡'));
      }
    );

    // Bẫy ghép đồ troll: Xiên Bẩn + Tương Ớt -> Xiên Siêu Cay
    inventory.registerRecipe(
      'xien_que',
      'tuong_ot',
      {
        id: 'xien_sieu_cay',
        name: L('Xiên Siêu Cay', 'Inferno Skewer'),
        icon: '🔥',
        desc: L('Xiên nướng ngập tương ớt địa ngục — ăn vô chắc bay màu!', 'Skewer drenched in hellfire chili sauce — eating this will vaporize someone!')
      },
      () => {
        teo.say(L('Nhìn cay chảy nước mắt luôn... đừng có xài bậy nha 🔥', 'Looks spicy enough to make me cry... better not waste this 🔥'));
      }
    );

    // Bẫy dùng đồ lên Thầy Hiệu Trưởng ở Cổng Trước (Thầy cực tinh, bắt bài hết!)
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      hideNavButtons();
      principal.setMood('rage', L('Tay không tới xin xỏ gì?! Giấy đóng dấu đỏ của thầy đâu?!', 'Begging empty-handed?! Where\'s your red-stamped pass?!'));
      teo.setMood('cry', L('Chưa kịp chế giấy nữa đã bị đuổi rồi 😭', 'Kicked out before I could even forge a pass 😭'));
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('📏 THIẾU GIẤY PHÉP!', '📏 NO GATE PASS!'),
          L('Thầy Hiệu Trưởng đang canh cứng Cổng Trước — tay không tới xin là thua liền 🤡', 'The Principal is locking down the Front Gate—showing up empty-handed is an instant loss 🤡')
        );
      });
    });

    principal.onUse(['giay_trang', 'cuc_tay_tron', 'con_dau_tuong_ot', 'tuong_ot'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      principal.setMood('rage', L(`Đưa ${item.name} ra trước mặt thầy làm gì?! Muốn chép phạt thêm à?!`, `Why are you waving ${item.name} in my face?! Want extra penalty lines?!`));
      teo.setMood('cry', L('Á lỡ tay đưa nguyên liệu thô cho thầy coi rồi 😭', 'Oops, accidentally showed the raw ingredients to The Principal 😭'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('🤡 NỘP NHẦM ĐỒ RỒI!', '🤡 WRONG ITEM!'),
          L('Thầy Hiệu Trưởng không bị lừa bởi mấy món nửa vời này đâu 🤡', 'The Principal won\'t fall for half-baked crafting materials 🤡')
        );
      });
    });

    principal.onUse('giay_chu_ky_john', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      teo.setMood('troll', L('Thưa thầy, có thầy Mr. John ký bảo lãnh cho em vô lớp ạ! ✍️🇬🇧', 'Sir, Mr. John signed a vouching pass for me to enter class! ✍️🇬🇧'));
      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood(
          'rage',
          L('MR. JOHN LÀ GIÁO VIÊN THỈNH GIẢNG, KHÔNG THUỘC BIÊN CHẾ TRƯỜNG!! Đem chữ ký thầy thỉnh giảng ra xin vào cổng hả Tèo?! ĐỨNG NGOÀI!! 🤬', 'MR. JOHN IS A VISITING GUEST TEACHER, NOT PERMANENT STAFF!! Bringing a guest signature to the gate?! STAY OUTSIDE!! 🤬')
        );
        teo.setMood('cry', L('Á quên mất thầy John chỉ là giáo viên thỉnh giảng huhu 😭', 'Oops, forgot Mr. John is only a visiting lecturer 😭'));
        await ctx.wait(1150);
        ctx.lose(
          L('🤬 BỊ HIỆU TRƯỞNG CHỬI SẤP MẶT!', '🤬 ROASTED BY THE PRINCIPAL!'),
          L('Mr. John chỉ là giáo viên thỉnh giảng (không thuộc biên chế trường) nên chữ ký không có giá trị — nộp cho Thầy Hiệu Trưởng bị chửi bay nóc luôn 🤡', 'Mr. John is only a visiting teacher (not official school staff), so his signature is invalid—handing it to The Principal got you roasted into orbit 🤡')
        );
      });
    });

    principal.onUse('giay_mao_su_dia', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      teo.setMood('troll', L('Thưa thầy, Cô Sử - Địa ký giấy cho phép em vào lớp rồi ạ! 📝🤡', 'Sir, Ms. History-Geo signed permission for me to enter class! 📝🤡'));
      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood(
          'rage',
          L('NÉT CHỮ NGUỆCH NGOẠC DÍNH DẦU MỠ XIÊN BẨN NÀY MÀ ĐÒI LÀ CHỮ KÝ CÔ SỬ - ĐỊA À?! DÁM MẠO CHỮ KÝ GIÁO VIÊN HẢ TÈO?! MỜI PHỤ HUYNH!! 🤬', 'THIS CHICKEN SCRATCH COVERED IN SKEWER GREASE IS SUPPOSED TO BE MS. HISTORY-GEO\'S SIGNATURE?! FORGING A TEACHER\'S SIGNATURE?! PARENT CONFERENCE!! 🤬')
        );
        teo.setMood('panic', L('Á quên chùi vết mỡ cá viên trên tờ giấy rồi!! 😭🍢', 'Ack, forgot to wipe the fishball grease off the paper!! 😭🍢'));
        await ctx.wait(1150);
        ctx.lose(
          L('🚨 TỘI MẠO CHỮ KÝ GIÁO VIÊN!', '🚨 FORGING A FACULTY SIGNATURE!'),
          L('Nhờ Cô Xiên Bẩn ký giả mạo chữ ký Cô Sử - Địa — Thầy Hiệu Trưởng liếc phát nhận ra ngay nét chữ lẫn mùi dầu chiên, ăn chửi bay nóc luôn 🤡', 'Having the Skewer Vendor forge a teacher\'s signature—one glance at the handwriting and frying-oil smell gave it right away 🤡')
        );
      });
    });

    principal.onUse('giay_phep_gia', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      teo.setMood('troll', L('Thưa thầy, em có Giấy Thông Hành đóng dấu đỏ rồi ạ! 📜🔴', 'Sir, I\'ve got my official Red-Stamped Gate Pass right here! 📜🔴'));
      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood('rage', L('*Khịt khịt* Cái mùi TƯƠNG ỚT XE XIÊN BẨN CÔ BA này là sao hả Tèo?! DÁM LÀM GIẢ CON DẤU À?! 🌶️🤬', '*Sniff sniff* Why does this smell like STREET CART CHILI SAUCE?! DID YOU FAKE THE STAMP?! 🌶️🤬'));
        teo.setMood('panic', L('Á quên mất mũi thầy thính như máy quét!! 😱', 'Oh no, his nose is sharper than a scanner!! 😱'));
        await ctx.wait(1150);
        ctx.lose(
          L('🌶️ LỘ MÙI TƯƠNG ỚT!', '🌶️ BUSTED BY CHILI AROMA!'),
          L('Thầy Hiệu Trưởng ngửi phát nhận ra ngay dấu đỏ làm bằng tương ớt! Phải tìm người nào "vô tri" hơn để nộp 🤡', 'The Principal sniffed out the chili-sauce stamp instantly! Find someone way more "clueless" to show it to 🤡')
        );
      });
    });

    principal.onUse(['xien_que', 'xien_sieu_cay'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      principal.setMood('rage', L(`Đem ${item.name} tới dụ thầy hả?! Đứng ngoài đó luôn đi em!!`, `Trying to tempt me with ${item.name}?! Stay outside forever!!`));
      teo.setMood('cry', L('Thầy cạch xiên bẩn rồi huhu 😭', 'He\'s totally sworn off street skewers 😭'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('🍢 KHÔNG NHẬN HỐI LỘ!', '🍢 NO SNACK BRIBES!'),
          L('Thầy Hiệu Trưởng miễn nhiễm với đồ ăn vặt cổng trường rồi 🤡', 'The Principal is immune to street food bribes now 🤡')
        );
      });
    });

    // Tương tác với Bác Bảo Vệ vô tri ở Cổng Sau
    const guardLines = [
      L('Chốt trước nắng quá nên tui ra Cổng Sau ngồi cho mát... tui vẫn vô tri nha.', 'Front booth was too sunny so I moved to the Back Gate for shade... still clueless though.'),
      L('Thầy Hiệu Trưởng dặn tui: "Có giấy đóng dấu đỏ tròn tròn mới cho mở cổng sau"... chứ tui cũng chẳng rành dấu thật trông sao 🤔', 'The Principal told me: "Only open the back gate for paper with a round red stamp"... no clue what the real stamp looks like though 🤔'),
      L('Mũi tui nay hơi nghẹt, không ngửi thấy gì đâu... miễn có tờ giấy đóng dấu đỏ là tui mở liền.', 'My nose is stuffed up today, can\'t smell a thing... long as there\'s a round red stamp on paper, I\'ll open up.')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'back' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    guard.onUse(
      ['giay_trang', 'cuc_tay_tron', 'tuong_ot'],
      item => {
        if (currentScene !== 'back' || ctx.isFinished()) return false;
        guard.say(L(`Cái ${item.name} này chưa phải tờ giấy có dấu đỏ... tui không dám mở cổng đâu, lỡ bị trừ lương 🤔`, `This ${item.name} isn't a red-stamped paper... I daren't open the gate or my pay gets docked 🤔`));
        return false;
      },
      { consume: false }
    );

    guard.onUse(
      'con_dau_tuong_ot',
      () => {
        if (currentScene !== 'back' || ctx.isFinished()) return false;
        guard.say(L('Ủa đưa tui cục tẩy dính tương ớt làm gì? Phải đóng lên tờ giấy trắng mới thành giấy phép chứ 🤔', 'Why hand me a chili-stained eraser? Gotta stamp it onto white paper to make a pass 🤔'));
        return false;
      },
      { consume: false }
    );

    guard.onUse(
      'xien_que',
      () => {
        if (currentScene !== 'back' || ctx.isFinished()) return false;
        guard.say(L('Cảm ơn cháu mà sáng tui ăn 2 ổ bánh mì rồi, có giấy đóng dấu đỏ mới qua được nha...', 'Thanks kiddo, but I had 2 banh mi for breakfast—only a red-stamped pass gets you through...'));
        return false;
      },
      { consume: false }
    );

    guard.onUse('giay_mao_su_dia', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      lostPaperReason = 'vendor';
      sfx.blip();
      guard.say(
        L('Ủa chữ ký Cô Sử - Địa hả? Tui không rành nét chữ đâu, mà thầy dặn phải có DẤU ĐỎ tròn tròn mới mở cổng nha! Tờ này dính dầu mỡ quá, để tui giữ làm miếng lót ly trà đá lát vứt sọt rác cho đỡ xả rác nha, cháu ra tiệm Cô Ba lấy tờ khác đi 🤔🧋', 'Oh, Ms. History-Geo\'s signature? I can\'t read cursive, and the boss said it needs a round RED STAMP! This sheet is greasy anyway—I\'ll use it as an iced tea coaster then bin it. Go grab another sheet at Ms. Ba\'s 🤔🧋')
      );
      teo.setMood('confused', L('Ủa tờ giấy thành miếng lót ly trà đá luôn rồi!! Thôi chạy về tiệm Photo Cô Ba lấy tờ Giấy Trắng mới vậy 😭📄', 'Wait, my note just became a drink coaster!! Guess I\'ll run back to Ms. Ba\'s Copy Shop for fresh White Paper 😭📄'));
      return true;
    });

    guard.onUse('giay_chu_ky_john', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      lostPaperReason = 'john';
      sfx.blip();
      guard.say(
        L('Ủa chữ ký Mr. John hả? Thầy này là giáo viên thỉnh giảng, không nằm trong biên chế giáo viên chính của trường! Tui không dám nhận đâu — tờ này tui giữ lại nộp báo cáo nha, cháu quay lại tiệm Cô Ba lấy tờ khác đi 🤔', 'Oh, Mr. John\'s signature? He\'s a visiting guest teacher, not permanent staff! Can\'t accept that—I\'ll keep this for my report. Go grab another sheet at Ms. Ba\'s 🤔')
      );
      teo.setMood('confused', L('Ủa mất luôn tờ giấy rồi!! Thôi chạy về tiệm Photo Cô Ba lấy tờ Giấy Trắng mới vậy 😭📄', 'Aw, he confiscated the paper!! Back to Ms. Ba\'s Copy Shop for fresh White Paper 😭📄'));
      return true;
    });

    guard.onUse('xien_sieu_cay', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      guard.say(L('Ngoàm ngoàm... Cũng bình thường à, có cay gì đâu. Mà giấy đóng dấu đỏ đâu cháu? (Bụng thép)', 'Nom nom... Mild at best, barely spicy. Anyway, where\'s that red-stamped pass? (Iron stomach)'));
      ctx.run(async () => {
        await ctx.wait(1000);
        teo.setMood(
          'cry',
          L('Trời ơi!! Dạ dày bác vẫn làm bằng titan như Màn 18 hả?! Hết sạch tương ớt đóng dấu luôn rồi!! 😭', 'Oh come on!! Is your stomach still lined with titanium like in Level 18?! Now I\'m out of chili sauce for the stamp!! 😭')
        );
        await ctx.wait(1050);
        ctx.lose(
          L('🛡️ DẠ DÀY THÉP KHÔNG GỈ!', '🛡️ STAINLESS STEEL STOMACH!'),
          L('Đưa Xiên Siêu Cay cho Bác Bảo Vệ bụng thép là bác xơi tái ngon lành trong 1 nốt nhạc — hết cả tương ớt để làm con dấu đỏ luôn 🤡', 'Giving the Inferno Skewer to the iron-stomached Guard just gave him a free snack—and wasted all your chili sauce for the red stamp 🤡')
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Đưa Giấy Phép Dấu Đỏ (đóng bằng tương ớt) cho Bác Bảo Vệ vô tri ở Cổng Sau!
    guard.onUse('giay_phep_gia', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();

      teo.setMood('troll', L('Bác Bảo Vệ ơi! Em có Giấy Phép đóng dấu đỏ của Thầy Hiệu Trưởng nè! 📜🔴', 'Mr. Guard! I got The Principal\'s Red-Stamped Gate Pass right here! 📜🔴'));
      ctx.run(async () => {
        await ctx.wait(1050);
        guard.say(L('Để tui coi... ừm, có tờ giấy trắng... có dấu hình tròn... màu đỏ chót... đúng chuẩn rồi đó 🤔', 'Let\'s see... uh-huh, white paper... round circle... bright red stamp... checks all the boxes 🤔'));
        await ctx.wait(1350);
        guard.say(L('Mà nay dấu trường thơm mùi tương ớt dữ ta... chắc loại mực mới. Thôi đủ dấu đỏ là tui mở cổng sau nha!', 'School ink sure smells strongly of chili sauce today... must be a new brand. Anyway, red stamp means I open the back gate!'));
        await ctx.wait(950);

        sfx.clock();
        ctx.scene.setState('gateOpen', true);
        teo.setMood('troll', L('Cảm ơn Bác Bảo Vệ siêu vô tri ạ!! Vô lớp thôi 🤡💨', 'Thank you, wonderfully clueless Security Guard!! Off to class 🤡💨'));
        await ctx.wait(550);

        await teo.moveTo({ left: '72%', duration: 1200 });
        await teo.fadeOut(500);

        ctx.win(
          L('🎉 QUA MÀN 26 — CON DẤU TƯƠNG ỚT!', '🎉 LEVEL 26 CLEARED — CHILI SAUCE SEAL!'),
          L('Chế con dấu đỏ bằng cục tẩy nhúng tương ớt — Thầy Hiệu Trưởng ngửi phát bắt bài ngay, nhưng Bác Bảo Vệ vô tri nghẹt mũi ở Cổng Sau lại tin sái cổ mở cổng luôn 🤡🌶️', 'Crafted a red stamp out of a round eraser and chili sauce—The Principal sniffed it out instantly, but the stuffy-nosed clueless Guard at the Back Gate bought it completely 🤡🌶️')
        );
      });
    });

    // Setup từng cảnh
    function wireFrontScene() {
      vendor.setVisible(false);
      mrJohn.setVisible(false);
      guard.setVisible(false);
      principal.setVisible(true);
      principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      const triggerElectricGate = () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        ctx.finish();
        hideNavButtons();
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', L('Á á cổng trước vẫn có điện 220V!! ⚡', 'Ow! Front gate is still wired with 220V!! ⚡'));
        principal.setMood('rage', L('Còn dám sờ cổng nữa hả?!', 'Still daring to touch that gate?!'));
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'),
            L('Cổng trước vẫn giật điện như mọi khi nha em 🤡', 'Front gate still packs 220V like always 🤡')
          );
        });
      };
      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate, { allowWithItem: true });
      ctx.scene.hotspot('#rules-board').onClick(
        () => teo.say(L('Nội quy ghi: "Ra vào cổng phải có giấy đóng dấu đỏ của Ban Giám Hiệu" 📜', 'Rules say: "Entry requires a pass bearing the Administration\'s red stamp" 📜')),
        { allowWithItem: true }
      );
      updateNavButtons();
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      mrJohn.setVisible(true);
      mrJohn.setMood('normal', '');
      teo.setPos({ left: '46%', bottom: '12%', zIndex: 10 });

      // 1. Cybernet — Bẫy bỏ học đi net
      ctx.scene.hotspot('#net-glass-door').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          ctx.finish();
          hideNavButtons();
          teo.setMood('troll', L('Thôi làm giấy mệt quá, vô làm ván game tới trưa cho khỏe... 🎮', 'Forging passes is tiring, might as well game till noon... 🎮'));
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 900 });
            await teo.fadeOut(450);
            await ctx.wait(400);
            ctx.lose(
              L('🎮 BỎ HỌC ĐI NET!', '🎮 DITCHED FOR GAMING!'),
              L('Vô Cybernet cày rank thì sướng thật nhưng Tèo vẫn chưa vào trường đâu nha 🤡', 'Grinding ranked in the Cybernet feels great, except Tèo still isn\'t in school 🤡')
            );
          });
        },
        { allowWithItem: true }
      );

      // 2. Chồng giấy (#paper-stack) & Kệ giấy A4 (#paper-shelf) ở tiệm Photo Cô Ba -> Nhặt Tờ Giấy Trắng
      const pickWhitePaper = () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        if (inventory.has('giay_trang')) {
          teo.say(L('Đang cầm sẵn 1 tờ Giấy Trắng rồi, lấy nhiều cô Ba la á!', 'Already holding 1 White Paper—take more and Ms. Ba will yell!'));
          return;
        }
        if (inventory.has('giay_phep_gia')) {
          teo.say(L('Đóng dấu xong Giấy Dấu Đỏ rồi nè, mang ra Cổng Sau đưa Bác Bảo Vệ thôi! 📜', 'Red-Stamped Pass is ready! Bring it to the Guard at the Back Gate! 📜'));
          return;
        }
        inventory.add({
          id: 'giay_trang',
          name: L('Giấy Trắng', 'White Paper'),
          icon: '📄',
          desc: L('Tờ giấy trắng tinh — cần đóng thêm "con dấu đỏ" cho uy tín!', 'Crisp blank sheet — needs a "red stamp" to look legit!')
        });
        if (lostPaperReason === 'john') {
          lostPaperReason = null;
          teo.say(L('May quá tiệm Cô Ba vẫn còn giấy! Lấy lại tờ Giấy Trắng mới rồi — lần này đừng đưa Mr. John ký bậy nữa 📄', 'Phew, Ms. Ba still had paper! Got a fresh White Paper — no more asking Mr. John to sign 📄'));
        } else if (lostPaperReason === 'vendor') {
          lostPaperReason = null;
          teo.say(L('Lấy lại tờ Giấy Trắng mới rồi! Nhờ Cô Xiên Bẩn ký tiếp là thành miếng lót ly trà đá nữa đó 📄🧋', 'Got a fresh White Paper! Ask the Skewer Vendor to sign again and it\'ll just be another drink coaster 📄🧋'));
        } else {
          teo.say(L('Xin được tờ Giấy A4 trắng tinh ở tiệm Photo Cô Ba nè! 📄', 'Scored a crisp blank A4 sheet from Ms. Ba\'s Copy Shop! 📄'));
        }
      };
      ctx.scene.hotspot('#paper-stack').onClick(pickWhitePaper, { allowWithItem: true });
      ctx.scene.hotspot('#paper-shelf').onClick(pickWhitePaper, { allowWithItem: true });

      // Máy photocopy -> Troll nhẹ nếu đưa giấy trắng vào photo
      ctx.scene.hotspot('#photocopier').onUse(
        'giay_trang',
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return false;
          sfx.click();
          teo.say(L('Photo tờ giấy trắng thì nó... vẫn ra tờ giấy trắng thôi mà 🤡', 'Photocopying blank paper just gives you... more blank paper 🤡'));
          return false;
        },
        { consume: false }
      );
      ctx.scene.hotspot('#photocopier').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (!inventory.has('giay_trang') && !inventory.has('giay_phep_gia')) {
            teo.say(L('Chồng giấy trắng để ngay góc máy Photo hoặc trên kệ phía sau kìa, bấm lấy 1 tờ thử xem! 📄', 'There\'s a stack of white paper by the Photocopier or on the back shelf—grab a sheet! 📄'));
          } else {
            teo.say(L('Lấy được Giấy Trắng rồi, giờ kiếm "mực dấu đỏ" với "con dấu" đóng lên thôi! 🔴', 'Got the White Paper—now find "red ink" and a "stamp" to press onto it! 🔴'));
          }
        },
        { allowWithItem: true }
      );

      // 3. Chai Tương Ớt trên xe Cô Xiên Bẩn -> Nhặt Tương Ớt Đỏ
      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookChili) {
            teo.say(L('Lấy chai Tương Ớt rồi! Màu đỏ chót y như mực dấu luôn 🌶️', 'Already took the Chili Sauce! Bright red just like stamp ink 🌶️'));
            return;
          }
          tookChili = true;
          ctx.scene.hotspot('#chili-bottle').setVisible(false);
          inventory.add({
            id: 'tuong_ot',
            name: L('Tương Ớt Đỏ', 'Red Chili Sauce'),
            icon: '🌶️',
            desc: L('Đỏ rực như mực con dấu... chỉ hơi nồng mùi ớt!', 'Vibrant red like stamp ink... just slightly spicy-smelling!')
          });
          teo.setMood('troll', L('Chôm được chai Tương Ớt đỏ chót! Màu này làm mực dấu bao chuẩn 🌶️🤡', 'Snagged the bright red Chili Sauce! This color makes top-tier stamp ink 🌶️🤡'));
        },
        { allowWithItem: true }
      );

      // 4. Khay xiên bẩn (đồ ăn đánh lạc hướng / bẫy)
      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookSkewer) {
            teo.say(L('Lấy một xiên thôi, ăn nhiều đau bụng á!', 'Just one skewer—eat too many and your stomach\'s doomed!'));
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: L('Xiên Bẩn', 'Street Skewer'),
            icon: '🍢',
            desc: L('Xiên nướng 5k trước cổng trường — ăn vô chưa biết hên xui.', '5k street skewer — eating it is pure Russian roulette.')
          });
          teo.say(L('Làm thêm cây Xiên Bẩn bỏ túi phòng hờ nè 🍢', 'Pocketed a Street Skewer just in case 🍢'));
        },
        { allowWithItem: true }
      );

      // Nhà sách -> Nhắc nhẹ về con dấu
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          teo.say(L('Nhà sách hết bán mực dấu đỏ mất tiêu rồi... chắc phải tự chế dấu từ đồ khác! 🤔', 'The bookstore is out of red stamp pads... guess I\'ll have to DIY a stamp! 🤔'));
        },
        { allowWithItem: true }
      );

      updateNavButtons();
    }

    function wireBackScene() {
      vendor.setVisible(false);
      mrJohn.setVisible(false);
      principal.setVisible(false);
      guard.setVisible(true);
      guard.setPos({ left: '44%', bottom: '13%', zIndex: 11 });
      guard.setState('outsideMode', true).setState('hasBread', false);
      guard.say(L('Ra Cổng Sau ngồi cho mát... ai có giấy đóng dấu đỏ thì tui mới mở cổng nha.', 'Moved to the Back Gate for a breeze... only opening for folks with a red-stamped pass.'));
      teo.setPos({ left: '15%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      // 1. Thùng rác xanh ở Cổng Sau -> Nhặt Cục Tẩy Khắc Tròn
      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'back' || ctx.isFinished()) return;
          if (tookEraser) {
            teo.say(L('Lấy được Cục Tẩy Khắc Tròn trong thùng rác rồi! 🧽', 'Already grabbed the Round Eraser from the trash! 🧽'));
            return;
          }
          tookEraser = true;
          inventory.add({
            id: 'cuc_tay_tron',
            name: L('Cục Tẩy Tròn', 'Round Eraser'),
            icon: '🧽',
            desc: L('Cục tẩy cũ bị ai khắc thành hình tròn y chang mặt con dấu!', 'An old eraser carved into a circle just like a stamp face!')
          });
          teo.setMood('troll', L('Á! Nhặt được Cục Tẩy bị khắc hình tròn y như mặt con dấu nè! Giờ kiếm gì màu đỏ nhúng vô thôi 🧽🤡', 'Aha! Found a Round Eraser carved just like a stamp! Now find something red to dip it in 🧽🤡'));
        },
        { allowWithItem: true }
      );

      // 2. Cổng sau & ổ khóa
      const promptBackGate = () => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        guard.say(L('Cổng sau khóa cứng rồi, đưa tui xem Giấy Phép Đóng Dấu Đỏ thì tui mới mở cho vào nha.', 'Back gate is locked tight—show me a Red-Stamped Gate Pass and I\'ll open it.'));
      };
      ctx.scene.hotspot('#gate-doors').onClick(promptBackGate, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(promptBackGate, { allowWithItem: true });

      // 3. Nắp cống & Camera
      ctx.scene.hotspot('#back-manhole').onClick(
        () => teo.say(L('Nắp cống hàn chết luôn rồi, hết chui cống như Màn 12 nha!', 'Manhole cover is welded shut—no sewer sneaking like Level 12!')),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#back-camera').onClick(
        () => guard.say(L('Camera cổng sau tắt nguồn tiết kiệm điện rồi, có mỗi tui ngồi canh thôi...', 'Back gate camera is powered off to save electricity—just me watching here...')),
        { allowWithItem: true }
      );

      updateNavButtons();
    }

    // Điều hướng qua lại giữa 3 cảnh
    ctx.on(leftBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        wireStreetScene();
      } else if (currentScene === 'back') {
        currentScene = 'front';
        ctx.setScene('school_front');
        wireFrontScene();
      }
    });

    ctx.on(rightBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'back';
        ctx.setScene('school_back');
        wireBackScene();
      } else if (currentScene === 'street') {
        currentScene = 'front';
        ctx.setScene('school_front');
        wireFrontScene();
      }
    });

    wireFrontScene();
  }
};
