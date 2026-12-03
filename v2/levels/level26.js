export const level26 = {
  id: 'level_26',
  title: 'Màn 26: Con Dấu Đỏ Quyền Lực',
  hint: 'Thầy đòi "giấy có dấu đỏ", còn Bác Bảo Vệ lại ra Cổng Sau ngồi hóng mát... chế thử xem sao?',
  hints: [
    'Thầy Hiệu Trưởng ở Cổng Trước cực kỳ tinh mắt — có làm giả giấy gì đưa Thầy cũng bị bắt bài! Hãy để ý sang Cổng Sau (bên phải), Bác Bảo Vệ đang ngồi gác ở đó hơi bị... vô tri.',
    'Bác Bảo Vệ chỉ cần thấy tờ giấy có "dấu tròn màu đỏ" là mở cổng! Hãy tìm: 1) Cục Tẩy Tròn trong thùng rác Cổng Sau, 2) Tương Ớt và Giấy Trắng bên Phố Cổng Trường — rồi ghép 2 lần trong túi đồ.',
    {
      text: '1) Sang Cổng Sau lục Thùng Rác lấy Cục Tẩy Tròn.\n2) Sang Phố Cổng Trường lấy Tương Ớt (#chili-bottle) + Giấy Trắng (#paper-stack).\n3) Ghép Cục Tẩy Tròn + Tương Ớt -> Con Dấu Tương Ớt; rồi ghép tiếp với Giấy Trắng -> Giấy Phép Dấu Đỏ.\n4) Mang ra Cổng Sau đưa cho Bác Bảo Vệ!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!inv.has('giay_phep_gia')) {
          if (!inv.has('con_dau_tuong_ot')) {
            if (!inv.has('cuc_tay_tron')) {
              if (s.currentScene === 'back') {
                return [{ el: '#trash-can', label: '1️⃣ Lục thùng rác lấy Cục Tẩy' }];
              }
              if (s.currentScene === 'front') {
                return [{ el: '#scene-switch-right', label: '1️⃣ Sang Cổng Sau' }];
              }
              return [{ el: '#scene-switch-right', label: '1️⃣ Về Cổng Trường' }];
            }

            if (!inv.has('tuong_ot')) {
              if (s.currentScene === 'street') {
                return [{ el: '#chili-bottle', label: '2️⃣ Lấy Chai Tương Ớt' }];
              }
              return [{ el: '#scene-switch-left', label: '2️⃣ Sang hướng Phố' }];
            }

            if (inv.getSelected()?.id === 'cuc_tay_tron') {
              return [{ selector: '.tk-inv-slot[data-item-id="tuong_ot"]', label: '3️⃣ Ghép với Tương Ớt!' }];
            }
            return [{ selector: '.tk-inv-slot[data-item-id="cuc_tay_tron"]', label: '3️⃣ Chọn Cục Tẩy để ghép' }];
          }

          if (!inv.has('giay_trang')) {
            if (s.currentScene === 'street') {
              return [{ el: '#paper-stack', label: '3️⃣ Lấy Tờ Giấy Trắng' }];
            }
            return [{ el: '#scene-switch-left', label: '3️⃣ Sang hướng Phố' }];
          }

          if (inv.getSelected()?.id === 'con_dau_tuong_ot') {
            return [{ selector: '.tk-inv-slot[data-item-id="giay_trang"]', label: '4️⃣ Đóng dấu lên Giấy!' }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="con_dau_tuong_ot"]', label: '4️⃣ Chọn Con Dấu Tương Ớt' }];
        }

        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-right', label: '5️⃣ Sang hướng Cổng Sau' }];
        }
        if (inv.getSelected()?.id !== 'giay_phep_gia') {
          return [{ selector: '.tk-inv-slot[data-item-id="giay_phep_gia"]', label: '5️⃣ Chọn Giấy Phép Dấu Đỏ' }];
        }
        return [{ el: ctx.actor('guard')?.el, label: '5️⃣ Đưa cho Bác Bảo Vệ!' }];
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
      speech: 'Thầy bắt phải có giấy đóng dấu đỏ mới cho vô... kiếm đâu ra con dấu bây giờ ta?! 🤔'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Không có Giấy Thông Hành ĐÓNG DẤU ĐỎ của thầy thì đứng ngoài tới chiều nha Tèo!! 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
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
      'Xiên bẩn 5k, tương ớt siêu đỏ... cô bán vô tri thôi nha con 🍢',
      'Tương ớt nhà cô pha màu thực phẩm đỏ chót luôn á, dính vô áo là khỏi giặt 🌶️',
      'Thấy Bác Bảo Vệ hồi sáng xách ghế ra Cổng Sau ngồi hóng mát rồi đó.'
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
        vendor.say('Hồi nãy cô ký nháy cho một tờ rồi còn gì, đừng lạm dụng kẻo lên đồn cả đám nha con 🍢');
        return false;
      }
      sfx.combine();
      vendor.say('Cô Sử - Địa hả? Dễ ợt, để cô ký giả chữ ký cô ấy cho... nét chữ hơi dính mỡ cá viên xíu nha con ✍️🍢');
      inventory.add({
        id: 'giay_mao_su_dia',
        name: 'Giấy "Sử-Địa"',
        icon: '📝',
        desc: 'Giấy mạo danh chữ ký Cô Sử - Địa do Cô Xiên Bẩn ký hộ — toàn mùi dầu chiên!'
      });
      teo.setMood('troll', 'Á đù!! Cô Xiên Bẩn ký giả chữ ký Cô Sử - Địa luôn hả?! Đem trình thử coi 🤡✍️');
    });

    vendor.onWrongItem(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      vendor.say('Đừng đưa cô cái đó, cô chỉ đứng bán xiên bẩn vô tri thôi...');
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
        name: 'Giấy Ký John',
        icon: '✍️',
        desc: 'Giấy có chữ ký thầy thỉnh giảng Mr. John — không thuộc biên chế trường!'
      });
      teo.setMood('troll', 'Xin được chữ ký thầy Tây rồi! Đem vô trình diện thử coi 🤡✍️');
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
        leftBtn.textContent = '⬅️ Phố Cổng Trường';
        rightBtn.style.display = 'block';
        rightBtn.classList.remove('is-street-return');
        rightBtn.textContent = '➡️ Cổng Sau';
      } else if (currentScene === 'street') {
        leftBtn.style.display = 'none';
        rightBtn.style.display = 'block';
        rightBtn.classList.add('is-street-return');
        rightBtn.textContent = '➡️ Về Cổng Trường';
      } else {
        leftBtn.style.display = 'block';
        leftBtn.textContent = '⬅️ Về Cổng Trường';
        rightBtn.style.display = 'none';
      }
    };

    const hideNavButtons = () => {
      leftBtn.style.display = 'none';
      rightBtn.style.display = 'none';
    };

    hud.setBadge('⏰ 07:35 (TRỄ!)', { variant: 'danger', date: 'Thứ 7, 08/02/20XX' });

    // Công thức ghép đồ (Crafting)
    // 1. Cục Tẩy Tròn + Tương Ớt -> Con Dấu Tương Ớt
    inventory.registerRecipe(
      'cuc_tay_tron',
      'tuong_ot',
      {
        id: 'con_dau_tuong_ot',
        name: 'Con Dấu Đỏ',
        icon: '🔴',
        desc: 'Cục tẩy khắc tròn nhúng đẫm tương ớt — nhìn y chang con dấu mộc!'
      },
      () => {
        teo.setMood('troll', 'Úi giời! Đỏ chót y như dấu mộc hiệu trưởng luôn 🔴🤡');
      }
    );

    // 2. Con Dấu Tương Ớt + Tờ Giấy Trắng -> Giấy Phép Dấu Đỏ (?)
    inventory.registerRecipe(
      'con_dau_tuong_ot',
      'giay_trang',
      {
        id: 'giay_phep_gia',
        name: 'Giấy Dấu Đỏ',
        icon: '📜',
        desc: 'Giấy trắng đóng dấu tròn đỏ lòm... thơm nồng mùi tương ớt!'
      },
      () => {
        teo.setMood('troll', 'CỘP! Xong tờ Giấy Phép Dấu Đỏ uy tín 100% (chỉ hơi cay) 📜🤡');
      }
    );

    // Bẫy ghép đồ troll: Xiên Bẩn + Tương Ớt -> Xiên Siêu Cay
    inventory.registerRecipe(
      'xien_que',
      'tuong_ot',
      {
        id: 'xien_sieu_cay',
        name: 'Xiên Siêu Cay',
        icon: '🔥',
        desc: 'Xiên nướng ngập tương ớt địa ngục — ăn vô chắc bay màu!'
      },
      () => {
        teo.say('Nhìn cay chảy nước mắt luôn... đừng có xài bậy nha 🔥');
      }
    );

    // Bẫy dùng đồ lên Thầy Hiệu Trưởng ở Cổng Trước (Thầy cực tinh, bắt bài hết!)
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      hideNavButtons();
      principal.setMood('rage', 'Tay không tới xin xỏ gì?! Giấy đóng dấu đỏ của thầy đâu?!');
      teo.setMood('cry', 'Chưa kịp chế giấy nữa đã bị đuổi rồi 😭');
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          '📏 THIẾU GIẤY PHÉP!',
          'Thầy Hiệu Trưởng đang canh cứng Cổng Trước — tay không tới xin là thua liền 🤡'
        );
      });
    });

    principal.onUse(['giay_trang', 'cuc_tay_tron', 'con_dau_tuong_ot', 'tuong_ot'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      principal.setMood('rage', `Đưa ${item.name} ra trước mặt thầy làm gì?! Muốn chép phạt thêm à?!`);
      teo.setMood('cry', 'Á lỡ tay đưa nguyên liệu thô cho thầy coi rồi 😭');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          '🤡 NỘP NHẦM ĐỒ RỒI!',
          'Thầy Hiệu Trưởng không bị lừa bởi mấy món nửa vời này đâu 🤡'
        );
      });
    });

    principal.onUse('giay_chu_ky_john', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      teo.setMood('troll', 'Thưa thầy, có thầy Mr. John ký bảo lãnh cho em vô lớp ạ! ✍️🇬🇧');
      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood(
          'rage',
          'MR. JOHN LÀ GIÁO VIÊN THỈNH GIẢNG, KHÔNG THUỘC BIÊN CHẾ TRƯỜNG!! Đem chữ ký thầy thỉnh giảng ra xin vào cổng hả Tèo?! ĐỨNG NGOÀI!! 🤬'
        );
        teo.setMood('cry', 'Á quên mất thầy John chỉ là giáo viên thỉnh giảng huhu 😭');
        await ctx.wait(1150);
        ctx.lose(
          '🤬 BỊ HIỆU TRƯỞNG CHỬI SẤP MẶT!',
          'Mr. John chỉ là giáo viên thỉnh giảng (không thuộc biên chế trường) nên chữ ký không có giá trị — nộp cho Thầy Hiệu Trưởng bị chửi bay nóc luôn 🤡'
        );
      });
    });

    principal.onUse('giay_mao_su_dia', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      teo.setMood('troll', 'Thưa thầy, Cô Sử - Địa ký giấy cho phép em vào lớp rồi ạ! 📝🤡');
      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood(
          'rage',
          'NÉT CHỮ NGUỆCH NGOẠC DÍNH DẦU MỠ XIÊN BẨN NÀY MÀ ĐÒI LÀ CHỮ KÝ CÔ SỬ - ĐỊA À?! DÁM MẠO CHỮ KÝ GIÁO VIÊN HẢ TÈO?! MỜI PHỤ HUYNH!! 🤬'
        );
        teo.setMood('panic', 'Á quên chùi vết mỡ cá viên trên tờ giấy rồi!! 😭🍢');
        await ctx.wait(1150);
        ctx.lose(
          '🚨 TỘI MẠO CHỮ KÝ GIÁO VIÊN!',
          'Nhờ Cô Xiên Bẩn ký giả mạo chữ ký Cô Sử - Địa — Thầy Hiệu Trưởng liếc phát nhận ra ngay nét chữ lẫn mùi dầu chiên, ăn chửi bay nóc luôn 🤡'
        );
      });
    });

    principal.onUse('giay_phep_gia', () => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      teo.setMood('troll', 'Thưa thầy, em có Giấy Thông Hành đóng dấu đỏ rồi ạ! 📜🔴');
      ctx.run(async () => {
        await ctx.wait(900);
        principal.setMood('rage', '*Khịt khịt* Cái mùi TƯƠNG ỚT XE XIÊN BẨN CÔ BA này là sao hả Tèo?! DÁM LÀM GIẢ CON DẤU À?! 🌶️🤬');
        teo.setMood('panic', 'Á quên mất mũi thầy thính như máy quét!! 😱');
        await ctx.wait(1150);
        ctx.lose(
          '🌶️ LỘ MÙI TƯƠNG ỚT!',
          'Thầy Hiệu Trưởng ngửi phát nhận ra ngay dấu đỏ làm bằng tương ớt! Phải tìm người nào "vô tri" hơn để nộp 🤡'
        );
      });
    });

    principal.onUse(['xien_que', 'xien_sieu_cay'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      principal.setMood('rage', `Đem ${item.name} tới dụ thầy hả?! Đứng ngoài đó luôn đi em!!`);
      teo.setMood('cry', 'Thầy cạch xiên bẩn rồi huhu 😭');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          '🍢 KHÔNG NHẬN HỐI LỘ!',
          'Thầy Hiệu Trưởng miễn nhiễm với đồ ăn vặt cổng trường rồi 🤡'
        );
      });
    });

    // Tương tác với Bác Bảo Vệ vô tri ở Cổng Sau
    const guardLines = [
      'Chốt trước nắng quá nên tui ra Cổng Sau ngồi cho mát... tui vẫn vô tri nha.',
      'Thầy Hiệu Trưởng dặn tui: "Có giấy đóng dấu đỏ tròn tròn mới cho mở cổng sau"... chứ tui cũng chẳng rành dấu thật trông sao 🤔',
      'Mũi tui nay hơi nghẹt, không ngửi thấy gì đâu... miễn có tờ giấy đóng dấu đỏ là tui mở liền.'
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
        guard.say(`Cái ${item.name} này chưa phải tờ giấy có dấu đỏ... tui không dám mở cổng đâu, lỡ bị trừ lương 🤔`);
        return false;
      },
      { consume: false }
    );

    guard.onUse(
      'con_dau_tuong_ot',
      () => {
        if (currentScene !== 'back' || ctx.isFinished()) return false;
        guard.say('Ủa đưa tui cục tẩy dính tương ớt làm gì? Phải đóng lên tờ giấy trắng mới thành giấy phép chứ 🤔');
        return false;
      },
      { consume: false }
    );

    guard.onUse(
      'xien_que',
      () => {
        if (currentScene !== 'back' || ctx.isFinished()) return false;
        guard.say('Cảm ơn cháu mà sáng tui ăn 2 ổ bánh mì rồi, có giấy đóng dấu đỏ mới qua được nha...');
        return false;
      },
      { consume: false }
    );

    guard.onUse('giay_mao_su_dia', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      lostPaperReason = 'vendor';
      sfx.blip();
      guard.say(
        'Ủa chữ ký Cô Sử - Địa hả? Tui không rành nét chữ đâu, mà thầy dặn phải có DẤU ĐỎ tròn tròn mới mở cổng nha! Tờ này dính dầu mỡ quá, để tui giữ làm miếng lót ly trà đá lát vứt sọt rác cho đỡ xả rác nha, cháu ra tiệm Cô Ba lấy tờ khác đi 🤔🧋'
      );
      teo.setMood('confused', 'Ủa tờ giấy thành miếng lót ly trà đá luôn rồi!! Thôi chạy về tiệm Photo Cô Ba lấy tờ Giấy Trắng mới vậy 😭📄');
      return true;
    });

    guard.onUse('giay_chu_ky_john', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      lostPaperReason = 'john';
      sfx.blip();
      guard.say(
        'Ủa chữ ký Mr. John hả? Thầy này là giáo viên thỉnh giảng, không nằm trong biên chế giáo viên chính của trường! Tui không dám nhận đâu — tờ này tui giữ lại nộp báo cáo nha, cháu quay lại tiệm Cô Ba lấy tờ khác đi 🤔'
      );
      teo.setMood('confused', 'Ủa mất luôn tờ giấy rồi!! Thôi chạy về tiệm Photo Cô Ba lấy tờ Giấy Trắng mới vậy 😭📄');
      return true;
    });

    guard.onUse('xien_sieu_cay', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();
      guard.say('Ngoàm ngoàm... Cũng bình thường à, có cay gì đâu. Mà giấy đóng dấu đỏ đâu cháu? (Bụng thép)');
      ctx.run(async () => {
        await ctx.wait(1000);
        teo.setMood(
          'cry',
          'Trời ơi!! Dạ dày bác vẫn làm bằng titan như Màn 18 hả?! Hết sạch tương ớt đóng dấu luôn rồi!! 😭'
        );
        await ctx.wait(1050);
        ctx.lose(
          '🛡️ DẠ DÀY THÉP KHÔNG GỈ!',
          'Đưa Xiên Siêu Cay cho Bác Bảo Vệ bụng thép là bác xơi tái ngon lành trong 1 nốt nhạc — hết cả tương ớt để làm con dấu đỏ luôn 🤡'
        );
      });
    });

    // ĐÁP ÁN QUA MÀN: Đưa Giấy Phép Dấu Đỏ (đóng bằng tương ớt) cho Bác Bảo Vệ vô tri ở Cổng Sau!
    guard.onUse('giay_phep_gia', () => {
      if (currentScene !== 'back' || ctx.isFinished()) return false;
      ctx.finish();
      hideNavButtons();

      teo.setMood('troll', 'Bác Bảo Vệ ơi! Em có Giấy Phép đóng dấu đỏ của Thầy Hiệu Trưởng nè! 📜🔴');
      ctx.run(async () => {
        await ctx.wait(1050);
        guard.say('Để tui coi... ừm, có tờ giấy trắng... có dấu hình tròn... màu đỏ chót... đúng chuẩn rồi đó 🤔');
        await ctx.wait(1350);
        guard.say('Mà nay dấu trường thơm mùi tương ớt dữ ta... chắc loại mực mới. Thôi đủ dấu đỏ là tui mở cổng sau nha!');
        await ctx.wait(950);

        sfx.clock();
        ctx.scene.setState('gateOpen', true);
        teo.setMood('troll', 'Cảm ơn Bác Bảo Vệ siêu vô tri ạ!! Vô lớp thôi 🤡💨');
        await ctx.wait(550);

        await teo.moveTo({ left: '72%', duration: 1200 });
        await teo.fadeOut(500);

        ctx.win(
          '🎉 QUA MÀN 26 — CON DẤU TƯƠNG ỚT!',
          'Chế con dấu đỏ bằng cục tẩy nhúng tương ớt — Thầy Hiệu Trưởng ngửi phát bắt bài ngay, nhưng Bác Bảo Vệ vô tri nghẹt mũi ở Cổng Sau lại tin sái cổ mở cổng luôn 🤡🌶️'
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
        teo.setMood('cry', 'Á á cổng trước vẫn có điện 220V!! ⚡');
        principal.setMood('rage', 'Còn dám sờ cổng nữa hả?!');
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            '⚡ CỔNG ĐIỆN 220V!',
            'Cổng trước vẫn giật điện như mọi khi nha em 🤡'
          );
        });
      };
      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate, { allowWithItem: true });
      ctx.scene.hotspot('#rules-board').onClick(
        () => teo.say('Nội quy ghi: "Ra vào cổng phải có giấy đóng dấu đỏ của Ban Giám Hiệu" 📜'),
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
          teo.setMood('troll', 'Thôi làm giấy mệt quá, vô làm ván game tới trưa cho khỏe... 🎮');
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 900 });
            await teo.fadeOut(450);
            await ctx.wait(400);
            ctx.lose(
              '🎮 BỎ HỌC ĐI NET!',
              'Vô Cybernet cày rank thì sướng thật nhưng Tèo vẫn chưa vào trường đâu nha 🤡'
            );
          });
        },
        { allowWithItem: true }
      );

      // 2. Chồng giấy (#paper-stack) & Kệ giấy A4 (#paper-shelf) ở tiệm Photo Cô Ba -> Nhặt Tờ Giấy Trắng
      const pickWhitePaper = () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        if (inventory.has('giay_trang')) {
          teo.say('Đang cầm sẵn 1 tờ Giấy Trắng rồi, lấy nhiều cô Ba la á!');
          return;
        }
        if (inventory.has('giay_phep_gia')) {
          teo.say('Đóng dấu xong Giấy Dấu Đỏ rồi nè, mang ra Cổng Sau đưa Bác Bảo Vệ thôi! 📜');
          return;
        }
        inventory.add({
          id: 'giay_trang',
          name: 'Giấy Trắng',
          icon: '📄',
          desc: 'Tờ giấy trắng tinh — cần đóng thêm "con dấu đỏ" cho uy tín!'
        });
        if (lostPaperReason === 'john') {
          lostPaperReason = null;
          teo.say('May quá tiệm Cô Ba vẫn còn giấy! Lấy lại tờ Giấy Trắng mới rồi — lần này đừng đưa Mr. John ký bậy nữa 📄');
        } else if (lostPaperReason === 'vendor') {
          lostPaperReason = null;
          teo.say('Lấy lại tờ Giấy Trắng mới rồi! Nhờ Cô Xiên Bẩn ký tiếp là thành miếng lót ly trà đá nữa đó 📄🧋');
        } else {
          teo.say('Xin được tờ Giấy A4 trắng tinh ở tiệm Photo Cô Ba nè! 📄');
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
          teo.say('Photo tờ giấy trắng thì nó... vẫn ra tờ giấy trắng thôi mà 🤡');
          return false;
        },
        { consume: false }
      );
      ctx.scene.hotspot('#photocopier').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (!inventory.has('giay_trang') && !inventory.has('giay_phep_gia')) {
            teo.say('Chồng giấy trắng để ngay góc máy Photo hoặc trên kệ phía sau kìa, bấm lấy 1 tờ thử xem! 📄');
          } else {
            teo.say('Lấy được Giấy Trắng rồi, giờ kiếm "mực dấu đỏ" với "con dấu" đóng lên thôi! 🔴');
          }
        },
        { allowWithItem: true }
      );

      // 3. Chai Tương Ớt trên xe Cô Xiên Bẩn -> Nhặt Tương Ớt Đỏ
      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookChili) {
            teo.say('Lấy chai Tương Ớt rồi! Màu đỏ chót y như mực dấu luôn 🌶️');
            return;
          }
          tookChili = true;
          ctx.scene.hotspot('#chili-bottle').setVisible(false);
          inventory.add({
            id: 'tuong_ot',
            name: 'Tương Ớt Đỏ',
            icon: '🌶️',
            desc: 'Đỏ rực như mực con dấu... chỉ hơi nồng mùi ớt!'
          });
          teo.setMood('troll', 'Chôm được chai Tương Ớt đỏ chót! Màu này làm mực dấu bao chuẩn 🌶️🤡');
        },
        { allowWithItem: true }
      );

      // 4. Khay xiên bẩn (đồ ăn đánh lạc hướng / bẫy)
      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookSkewer) {
            teo.say('Lấy một xiên thôi, ăn nhiều đau bụng á!');
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: 'Xiên Bẩn',
            icon: '🍢',
            desc: 'Xiên nướng 5k trước cổng trường — ăn vô chưa biết hên xui.'
          });
          teo.say('Làm thêm cây Xiên Bẩn bỏ túi phòng hờ nè 🍢');
        },
        { allowWithItem: true }
      );

      // Nhà sách -> Nhắc nhẹ về con dấu
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          teo.say('Nhà sách hết bán mực dấu đỏ mất tiêu rồi... chắc phải tự chế dấu từ đồ khác! 🤔');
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
      guard.say('Ra Cổng Sau ngồi cho mát... ai có giấy đóng dấu đỏ thì tui mới mở cổng nha.');
      teo.setPos({ left: '15%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      // 1. Thùng rác xanh ở Cổng Sau -> Nhặt Cục Tẩy Khắc Tròn
      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'back' || ctx.isFinished()) return;
          if (tookEraser) {
            teo.say('Lấy được Cục Tẩy Khắc Tròn trong thùng rác rồi! 🧽');
            return;
          }
          tookEraser = true;
          inventory.add({
            id: 'cuc_tay_tron',
            name: 'Cục Tẩy Tròn',
            icon: '🧽',
            desc: 'Cục tẩy cũ bị ai khắc thành hình tròn y chang mặt con dấu!'
          });
          teo.setMood('troll', 'Á! Nhặt được Cục Tẩy bị khắc hình tròn y như mặt con dấu nè! Giờ kiếm gì màu đỏ nhúng vô thôi 🧽🤡');
        },
        { allowWithItem: true }
      );

      // 2. Cổng sau & ổ khóa
      const promptBackGate = () => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        guard.say('Cổng sau khóa cứng rồi, đưa tui xem Giấy Phép Đóng Dấu Đỏ thì tui mới mở cho vào nha.');
      };
      ctx.scene.hotspot('#gate-doors').onClick(promptBackGate, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(promptBackGate, { allowWithItem: true });

      // 3. Nắp cống & Camera
      ctx.scene.hotspot('#back-manhole').onClick(
        () => teo.say('Nắp cống hàn chết luôn rồi, hết chui cống như Màn 12 nha!'),
        { allowWithItem: true }
      );
      ctx.scene.hotspot('#back-camera').onClick(
        () => guard.say('Camera cổng sau tắt nguồn tiết kiệm điện rồi, có mỗi tui ngồi canh thôi...'),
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
