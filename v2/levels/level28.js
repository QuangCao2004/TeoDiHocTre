export const level28 = {
  id: 'level_28',
  category: 'meta',
  title: {
    vi: 'Màn 28: Tẩy Bảng Nội Quy',
    en: 'Level 28: Rulebook Rewrite'
  },
  hint: {
    vi: '07:20 rồi! Bảng Nội Quy ghi 07:00 vào lớp... làm sao lén sửa mà Thầy không thấy ta? 🖍️',
    en: 'It\'s 7:20! The Rulebook says class starts at 07:00... how can you sneakily edit it without The Principal noticing? 🖍️'
  },
  hints: [
    {
      vi: 'Nếu dùng Bút Xóa lên Bảng Nội Quy ngay trước mặt Thầy Hiệu Trưởng là bị tóm tại trận! Phải tìm cách kéo Thầy quay mặt đi chỗ khác đã.',
      en: 'Using Correction Pen on the Rulebook right in front of The Principal gets you busted! Find a way to make him look away first.'
    },
    {
      vi: 'Sang "⬅️ Phố Cổng Trường": Thầy Thể Dục tiết 3 mới dạy nên đang đứng chill ngoài phố! Hãy lấy Trà Tắc mời Thầy Thể Dục để thầy sung sức chạy qua rủ Thầy Hiệu Trưởng tập thể dục; đồng thời vào Nhà Sách lấy Bút Xóa + Bút Dạ.',
      en: 'Go to "⬅️ School Street": the PE Teacher doesn\'t teach until Period 3, so he\'s chilling outside! Give him Kumquat Tea so he runs over to stretch with The Principal; meanwhile grab Correction Pen + Red Marker at the Bookstore.'
    },
    {
      text: {
        vi: '1) Ở Phố: lấy Trà Tắc (#kumquat-tea) đưa Thầy Thể Dục, và bấm kệ Nhà Sách (#stationery-shelves) lấy cả Bút Xóa + Bút Dạ.\n2) Về Cổng Trường: dùng Bút Xóa tẩy chữ trên Bảng Nội Quy (#rules-board), rồi dùng Bút Dạ viết lại thành "07:30".\n3) Bấm vào Cổng hoặc Thầy Hiệu Trưởng để qua màn!',
        en: '1) On the Street: give Kumquat Tea (#kumquat-tea) to the PE Teacher, and click the Bookstore shelves (#stationery-shelves) twice for Correction Pen + Red Marker.\n2) Back at the Gate: use Correction Pen on the Rulebook (#rules-board), then use Red Marker to write "07:30".\n3) Click the Gate or The Principal to clear the level!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!s.distracted) {
          if (!inv.has('tra_tac')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
            }
            return [{ el: '#kumquat-tea', label: ctx.L('1️⃣ Lấy Trà Tắc', '1️⃣ Take Kumquat Tea') }];
          }
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố mời Thầy Thể Dục', '1️⃣ Go serve PE Teacher') }];
          }
          if (inv.getSelected()?.id !== 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: ctx.L('1️⃣ Chọn Trà Tắc', '1️⃣ Select Kumquat Tea') }];
          }
          return [{ el: s.peEl, label: ctx.L('1️⃣ Mời Thầy Thể Dục!', '1️⃣ Serve PE Teacher!') }];
        }

        if (!s.erased && !inv.has('but_xoa')) {
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố lấy Bút Xóa', '2️⃣ Go get Correction Pen') }];
          }
          return [{ el: '#stationery-shelves', label: ctx.L('2️⃣ Lấy Bút Xóa & Bút Dạ', '2️⃣ Get Correction Pen & Marker') }];
        }

        if (!s.writtenRule && !inv.has('but_da')) {
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố lấy Bút Dạ', '2️⃣ Go get Red Marker') }];
          }
          return [{ el: '#stationery-shelves', label: ctx.L('2️⃣ Lấy thêm Bút Dạ', '2️⃣ Get Red Marker too') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Về Cổng Trường', '2️⃣ Back to School Gate') }];
        }

        if (!s.erased) {
          if (inv.getSelected()?.id !== 'but_xoa') {
            return [{ selector: '.tk-inv-slot[data-item-id="but_xoa"]', label: ctx.L('2️⃣ Chọn Bút Xóa', '2️⃣ Select Correction Pen') }];
          }
          return [{ el: '#rules-board', label: ctx.L('2️⃣ Tẩy Bảng Nội Quy!', '2️⃣ White-out Rulebook!') }];
        }

        if (!s.writtenRule) {
          if (s.writeModalOpen) {
            return [{ el: '.rules-opt-btn[data-val="07:30"]', label: ctx.L('2️⃣ Chọn "07:30"!', '2️⃣ Choose "07:30"!') }];
          }
          if (inv.getSelected()?.id !== 'but_da') {
            return [{ selector: '.tk-inv-slot[data-item-id="but_da"]', label: ctx.L('2️⃣ Chọn Bút Dạ', '2️⃣ Select Red Marker') }];
          }
          return [{ el: '#rules-board', label: ctx.L('2️⃣ Viết lại "07:30"!', '2️⃣ Write "07:30"!') }];
        }

        return [{ el: '#gate-doors', label: ctx.L('3️⃣ Vào trường thôi!', '3️⃣ Head into school!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Thầy Thể Dục tiết 3 mới dạy nên đang đứng ngoài Phố Cổng Trường á...',
        en: 'The PE Teacher has Period 3 so he\'s hanging out on School Street...'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Mới 7h20 mà Bảng Nội Quy ghi 7h00 vào lớp... giá mà tẩy sửa nhẹ cái bảng kia được nhỉ 🤔🖍️',
        en: 'It\'s only 7:20 yet the Rulebook says 7:00 sharp... if only I could tweak that board a tiny bit 🤔🖍️'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Nội quy ghi rành rành: Sau 07:00 = CẤM VÀO! Em tới lúc 07:20 rồi, đứng ngoài!! 📏',
        en: 'Rules state clearly: After 07:00 = NO ENTRY! You arrived at 07:20, stay outside!! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let distracted = false;
    let erased = false;
    let writtenRule = null; // null | '07:30' | '12:00' | 'bonus10'
    let tookEraser = false;
    let tookMarker = false;
    let tookTea = false;
    let tookSkewer = false;
    let tookChili = false;

    // Cô Xiên Bẩn (vô tri bên xe đẩy)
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
      L('Xiên bẩn 5k, trà tắc 10k... cô chỉ đứng bán vô tri thôi nha con 🍢', '5k skewers, 10k kumquat tea... I\'m just vibing and selling snacks here, kiddo 🍢'),
      L('Thầy Thể Dục tiết 3 mới dạy nên nãy giờ đứng than buồn ngủ quá trời.', 'PE Teacher doesn\'t have class until Period 3—he\'s been yawning nonstop out here.'),
      L('Nhà Sách Tri Thức bán đầy đủ bút xóa, bút dạ đó — nhưng đừng có sửa bậy nha con 🤡', 'Tri Thức Bookstore sells correction pens and markers—don\'t go vandalizing anything 🤡')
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
    vendor.onWrongItem(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      vendor.say(L('Đừng đưa cô cái đó, cô chỉ đứng bán hàng rong vô tri thôi...', 'Don\'t hand me that, I\'m just a clueless street vendor...'));
    });

    // Thầy Thể Dục — Tiết 3 mới dạy nên đang đứng ngoài Phố Cổng Trường!
    const peTeacher = ctx.spawn('pe_teacher', {
      left: '57%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(110px, 11vw, 154px)',
      height: 'clamp(154px, 15.4vw, 216px)',
      mood: 'normal',
      speech: ''
    });
    peTeacher.setVisible(false);

    const peLines = [
      L('Hôm nay tiết 3 thầy mới dạy nên ra phố hóng gió sớm... ủa Tèo chưa vô lớp hả? ⏱️', 'I only teach Period 3 today so I\'m getting some fresh air... wait, why aren\'t you in class, Tèo? ⏱️'),
      L('Thầy buồn ngủ quá, giá có ly Trà Tắc mát lạnh nạp năng lượng rồi sang trường rủ Hiệu Trưởng tập thể dục chung thì đã! 🧋', 'So sleepy... wish I had an iced Kumquat Tea to recharge and go drag The Principal into a quick workout! 🧋'),
      L('Đừng đưa thầy đồ ăn dầu mỡ hay đồ cay nha, vận động viên phải giữ dáng!', 'Don\'t offer me greasy or spicy food—an athlete\'s gotta watch his figure!')
    ];
    let peIdx = 0;
    peTeacher.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      peTeacher.say(peLines[peIdx]);
      peIdx = (peIdx + 1) % peLines.length;
    });

    ctx.state.getHintState = () => ({
      currentScene,
      distracted,
      erased,
      writtenRule,
      writeModalOpen: writeModalEl.classList.contains('show'),
      peEl: peTeacher.el
    });

    // Nhãn hiển thị trạng thái giờ trên Bảng Nội Quy ở Cổng Trường
    const boardTagEl = document.createElement('div');
    boardTagEl.id = 'rules-board-tag';
    boardTagEl.style.display = 'none';
    ctx.overlay(boardTagEl);

    const syncBoardTag = () => {
      if (currentScene !== 'front' || ctx.isFinished()) {
        boardTagEl.style.display = 'none';
        return;
      }
      const boardEl = ctx.scene.hotspot('#rules-board')?.el;
      if (!boardEl) {
        boardTagEl.style.display = 'none';
        return;
      }
      const bRect = boardEl.getBoundingClientRect();
      const sRect = stageEl.getBoundingClientRect();
      boardTagEl.style.display = 'block';
      boardTagEl.style.left = `${Math.round(bRect.left + bRect.width / 2 - sRect.left)}px`;
      boardTagEl.style.top = `${Math.round(bRect.top - sRect.top - 30)}px`;

      if (!erased) {
        boardTagEl.className = 'rules-tag-orig';
        boardTagEl.textContent = L('📜 Vào: 07:00', '📜 Bell: 07:00');
      } else if (!writtenRule) {
        boardTagEl.className = 'rules-tag-erased';
        boardTagEl.textContent = L('📜 Vào: [⬜⬜⬜]', '📜 Bell: [⬜⬜⬜]');
      } else if (writtenRule === '07:30') {
        boardTagEl.className = 'rules-tag-edited';
        boardTagEl.textContent = L('📜 Vào: 07:30 ✍️', '📜 Bell: 07:30 ✍️');
      } else if (writtenRule === '12:00') {
        boardTagEl.className = 'rules-tag-edited';
        boardTagEl.textContent = L('📜 Vào: 12:00 ✍️', '📜 Bell: 12:00 ✍️');
      } else {
        boardTagEl.className = 'rules-tag-edited';
        boardTagEl.textContent = L('📜 Trễ: +10 điểm ✍️', '📜 Late: +10 pts ✍️');
      }
    };

    ctx.on(window, 'resize', () => {
      if (!ctx.isFinished()) syncBoardTag();
    });

    // Bảng chọn nội dung viết lại bằng Bút Dạ
    const writeModalEl = document.createElement('div');
    writeModalEl.id = 'rules-write-modal';
    writeModalEl.innerHTML = `
      <div class="rules-write-card">
        <div class="rules-write-title">${L('🖊️ Viết lại Bảng Nội Quy', '🖊️ Rewrite the Rulebook')}</div>
        <div class="rules-write-sub">${L('Chọn dòng chữ Tèo sẽ viết đè lên chỗ vừa tẩy trắng:', 'Choose what Tèo will write over the whited-out spot:')}</div>
        <div class="rules-write-opts">
          <button type="button" class="tk-btn rules-opt-btn" data-val="12:00">${L('🕛 Sửa thành: "Vào học lúc 12:00"', '🕛 Edit to: "Class starts at 12:00"')}</button>
          <button type="button" class="tk-btn rules-opt-btn" data-val="07:30">${L('🕢 Sửa thành: "Vào học lúc 07:30"', '🕢 Edit to: "Class starts at 07:30"')}</button>
          <button type="button" class="tk-btn rules-opt-btn" data-val="bonus10">${L('⭐ Sửa thành: "Đi trễ được +10 điểm"', '⭐ Edit to: "Being late grants +10 pts"')}</button>
        </div>
        <button type="button" class="tk-btn rules-opt-cancel">${L('✖ Để sau', '✖ Later')}</button>
      </div>
    `;
    ctx.overlay(writeModalEl);

    writeModalEl.querySelectorAll('.rules-opt-btn').forEach(btn => {
      ctx.on(btn, 'click', () => {
        if (ctx.isFinished()) return;
        const val = btn.dataset.val;
        writtenRule = val;
        writeModalEl.classList.remove('show');
        inventory.remove('but_da');
        sfx.combine();
        syncBoardTag();

        if (val === '07:30') {
          teo.setMood('troll', L('Ghi khéo thành 07:30 nhìn uy tín như in luôn! Giờ đi qua cổng thử coi 🤡✍️', 'Neat 07:30 looks practically printed! Let\'s walk up to the gate now 🤡✍️'));
        } else if (val === '12:00') {
          teo.setMood('troll', L('Sửa hẳn thành 12:00 trưa luôn cho thoải mái 🤡', 'Changed it straight to 12:00 noon for maximum chill 🤡'));
        } else {
          teo.setMood('troll', L('Đi trễ cộng hẳn 10 điểm thi đua... quá hợp lý luôn 🤡', 'Being late awards +10 conduct points... totally reasonable 🤡'));
        }
      });
    });

    ctx.on(writeModalEl.querySelector('.rules-opt-cancel'), 'click', () => {
      sfx.click();
      writeModalEl.classList.remove('show');
    });

    // Nút chuyển map bên tay trái UI
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    hud.setBadge(L('⏰ 07:20 (TRỄ!)', '⏰ 07:20 (LATE!)'), { variant: 'danger', date: L('Thứ 2, 10/03/20XX', 'Mon, 10/03/20XX') });

    // Công thức bẫy: Trà Tắc + Tương Ớt -> Trà Tắc Siêu Cay (làm Thầy Thể Dục đau bụng chạy mất!)
    inventory.registerRecipe(
      'tra_tac',
      'tuong_ot',
      {
        id: 'tra_tac_cay',
        name: L('Trà Tắc Cay', 'Spicy Kumquat Tea'),
        icon: '🍹',
        desc: L('Trà tắc pha tương ớt — cho vận động viên uống chắc gục!', 'Kumquat tea spiked with chili sauce — guaranteed to knock out an athlete!')
      },
      () => {
        teo.say(L('Pha tương ớt vô trà tắc chi nữa vậy... coi chừng phản tác dụng nha 🌶️', 'Why\'d I spike the kumquat tea again... hope this doesn\'t backfire 🌶️'));
      }
    );

    // Bác Bảo Vệ ngồi chốt
    const guardLines = [
      L('Thầy Thể Dục tiết 3 mới dạy nên đang đứng ngoài Phố Cổng Trường á...', 'PE Teacher teaches Period 3 so he\'s hanging out on School Street...'),
      L('Thầy Hiệu Trưởng soi cái Bảng Nội Quy kỹ lắm, đừng hòng tẩy xóa trước mặt thầy!', 'The Principal watches that Rulebook like a hawk—don\'t try editing it in front of him!'),
      L('Tui chỉ là bảo vệ vô tri, ngồi coi thôi chứ không giữ bút xóa đâu.', 'I\'m just a clueless guard sitting here—no correction pens in my pocket.')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(L('Đừng đưa tui, tui ngồi chốt vô tri chứ có chấm thi đua đâu...', 'Don\'t give that to me, I\'m just a clueless guard—not grading attendance...'));
    });

    // Tương tác Thầy Thể Dục ở Phố Cổng Trường
    peTeacher.onUse('tra_tac', () => {
      if (currentScene !== 'street' || ctx.isFinished() || distracted) return false;
      sfx.combine();
      distracted = true;
      peTeacher.setMood(
        'troll',
        L('Trà tắc mát lạnh đã quá!! Để thầy chạy sang trường rủ Hiệu Trưởng tập khởi động 30 giây, Tèo đợi ngoài này nha! 🧋🏃‍♂️', 'Ice-cold kumquat tea hits the spot!! Gonna run over and drag The Principal into a 30-second warm-up—wait out here, Tèo! 🧋🏃‍♂️')
      );
      teo.setMood('troll', L('Thầy Thể Dục chạy sang Cổng Trường kéo Hiệu Trưởng rồi! Giờ lén đi tẩy Bảng Nội Quy thôi 🤡🖍️', 'PE Teacher ran to distract The Principal! Time to sneak over and white-out the Rulebook 🤡🖍️'));
      ctx.run(async () => {
        await ctx.wait(900);
        if (currentScene !== 'street' || ctx.isFinished()) return;
        await peTeacher.moveTo({ left: '96%', duration: 850 });
        if (currentScene !== 'street' || ctx.isFinished()) return;
        peTeacher.setVisible(false);
      });
    });

    peTeacher.onUse('tra_tac_cay', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      peTeacher.setMood('shock', L('Ớ?! Sao trà tắc lại cay xé họng thế này?! ĐAU BỤNG QUÁ!! 🌶️🔥', 'ACK?! Why is this kumquat tea burning my throat?! STOMACH CRAMPS!! 🌶️🔥'));
      teo.setMood('cry', L('Á lỡ pha tương ớt làm Thầy Thể Dục chạy mất rồi 😭', 'Oh no, spiked it with chili and made the PE Teacher bolt away 😭'));
      ctx.run(async () => {
        await peTeacher.moveTo({ left: '-18%', duration: 850 });
        await ctx.wait(500);
        ctx.lose(
          L('🌶️ HỎNG KÈO ĐÁNH LẠC HƯỚNG!', '🌶️ DISTRACTION RUINED!'),
          L('Cho Thầy Thể Dục uống trà tắc pha tương ớt làm thầy chạy thẳng tìm WC — hết người kéo Thầy Hiệu Trưởng quay đi rồi 🤡', 'Giving the PE Teacher chili-spiked tea sent him sprinting to the restroom—now nobody\'s left to distract The Principal 🤡')
        );
      });
    });

    peTeacher.onUse(
      ['xien_que', 'tuong_ot'],
      item => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        peTeacher.say(L(`Thầy đang giữ dáng thể thao, không dùng ${item.name} đâu! Kiếm ly Trà Tắc mát lạnh đi em 🧋`, `Watching my athletic physique—no ${item.name} for me! Bring me a chilled Kumquat Tea instead 🧋`));
        return false;
      },
      { consume: false }
    );

    peTeacher.onUse(
      ['but_xoa', 'but_da'],
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        peTeacher.say(L('Đưa thầy bút viết làm gì, thầy dạy Thể Dục chứ có dạy Văn đâu!', 'Why hand me stationery? I teach PE, not Literature!'));
        return false;
      },
      { consume: false }
    );

    // Bẫy ở Cổng Trường: Năn nỉ / Kiểm tra qua cổng
    const checkEnterGate = () => {
      if (currentScene !== 'front' || ctx.isFinished()) return;

      if (!distracted) {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', L('Nội quy ghi 07:00 vào lớp, em tới lúc 07:20 rồi! ĐỨNG NGOÀI!! 📏', 'The Rulebook says 07:00 start, and you\'re here at 07:20! STAY OUTSIDE!! 📏'));
        teo.setMood('cry', L('Không qua nổi mắt Thầy rồi huhu 😭', 'Can\'t get past his eagle eyes 😭'));
        ctx.run(async () => {
          await ctx.wait(750);
          ctx.lose(
            L('📏 TRỄ 20 PHÚT RỒI!', '📏 20 MINUTES LATE!'),
            L('Bảng Nội Quy ghi rành rành 07:00, Thầy Hiệu Trưởng đang nhìn chằm chằm nên không lách nổi đâu 🤡', 'The Rulebook clearly says 07:00, and The Principal is staring straight at you 🤡')
          );
        });
        return;
      }

      if (!erased) {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', L('Khoan đã Tèo! Thầy tập thể dục chứ mắt vẫn liếc cổng nha — Bảng Nội Quy vẫn ghi 07:00 kìa!! 📏', 'Hold it Tèo! I\'m stretching, not blind—the Rulebook still says 07:00!! 📏'));
        teo.setMood('cry', L('Á quên tẩy sửa Bảng Nội Quy trước khi đi qua rồi 😭', 'Oops, forgot to edit the Rulebook before walking past 😭'));
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            L('📜 QUÊN TẨY NỘI QUY!', '📜 FORGOT TO EDIT THE RULEBOOK!'),
            L('Kéo Thầy quay đi được rồi mà chưa tẩy sửa Bảng Nội Quy thì Thầy vẫn soi đồng hồ đuổi về nha 🤡', 'You distracted The Principal, but since you didn\'t change the Rulebook he still kicked you out 🤡')
          );
        });
        return;
      }

      if (!writtenRule) {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', L('Ủa sao ô giờ vào học trên Bảng Nội Quy bị bôi trắng nhách thế này?! Không ghi giờ nghĩa là ĐÓNG CỬA CẢ NGÀY!! 🤬', 'Why is the start time on the Rulebook completely whited out?! No time listed means SCHOOL\'S CLOSED ALL DAY!! 🤬'));
        teo.setMood('cry', L('Á tẩy xong quên dùng Bút Dạ viết giờ mới vô rồi 😭', 'Oh no, whited it out and forgot to write a new time with the Marker 😭'));
        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            L('⬜ TẨY MÀ QUÊN VIẾT LẠI!', '⬜ WHITED OUT WITHOUT REWRITING!'),
            L('Tẩy trắng trơn không viết giờ mới khiến Thầy Hiệu Trưởng phát hiện ra bảng bị bôi xóa ngay lập tức 🤡', 'Leaving the board blank instantly tipped off The Principal that it was tampered with 🤡')
          );
        });
        return;
      }

      if (writtenRule === '12:00') {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', L('VÀO HỌC LÚC 12:00 TRƯA?! Trường nào đi học giữa trưa nắng chang chang vậy Tèo?! Dám sửa bậy bảng nội quy hả?! 🤬', 'CLASS STARTS AT 12:00 NOON?! What school starts at high noon?! Caught tampering with the Rulebook!! 🤬'));
        teo.setMood('panic', L('Á sửa lố quá bị bắt bài rồi 😱', 'Ack, went way too overboard and got busted 😱'));
        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            L('🕛 SỬA LỐ QUÁ RỒI!', '🕛 WAY TOO OBVIOUS!'),
            L('Ghi 12:00 trưa thì vô lý hết sức — Thầy Hiệu Trưởng nhìn phát biết ngay có đứa sửa lậu 🤡', 'Writing 12:00 noon is ridiculously fake—The Principal spotted the forgery instantly 🤡')
          );
        });
        return;
      }

      if (writtenRule === 'bonus10') {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', L('"ĐI TRỄ ĐƯỢC CỘNG 10 ĐIỂM"?! Em tưởng thầy lú tới mức tin câu này hả Tèo?! Vào sổ đầu bài!! 🤬', '"BEING LATE GRANTS +10 POINTS"?! Do I look senile enough to believe that, Tèo?! Detention!! 🤬'));
        teo.setMood('panic', L('Hic câu này hơi xạo quá thiệt 😭', 'Okay yeah, that one was a bit too unbelievable 😭'));
        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            L('⭐ NỘI QUY XẠO KE!', '⭐ ABSURD RULE EDIT!'),
            L('Viết "đi trễ cộng 10 điểm" thì lộ liễu quá — phải sửa con số giờ hợp lý một chút chứ 🤡', 'Writing "being late gives +10 points" is way too blatant—pick a believable start time 🤡')
          );
        });
        return;
      }

      // ĐÁP ÁN QUA MÀN: Sửa thành "07:30" trong lúc đồng hồ là "07:20"!
      ctx.finish();
      switchBtn.style.display = 'none';
      boardTagEl.style.display = 'none';
      hud.setBadge(L('⏰ 07:20 (SỚM!)', '⏰ 07:20 (EARLY!)'), { variant: 'success', date: L('Thứ 2, 10/03/20XX', 'Mon, 10/03/20XX') });

      teo.setMood('troll', L('Thưa thầy, mới 07:20 mà Bảng Nội Quy ghi 07:30 mới vào lớp ạ! 📜🤡', 'Sir, it\'s only 07:20 and the Rulebook clearly says class starts at 07:30! 📜🤡'));
      ctx.run(async () => {
        await ctx.wait(1050);
        principal.setMood(
          'dizzy',
          L('Ủa?! Bảng Nội Quy ghi "Vào học lúc 07:30" thiệt hả?! Bây giờ mới 07:20... chẳng lẽ nãy giờ thầy nhớ nhầm giờ à?! 😵‍💫', 'Wait?! Does the Rulebook really say "Class starts at 07:30"?! It\'s only 07:20... did I misremember the bell time all morning?! 😵‍💫')
        );
        peTeacher.setMood('shock', L('Ủa sếp mắt kém rồi hả, hay tại nãy tập hít đất chóng mặt?! 👀', 'Boss, did your eyesight go bad or are those push-ups making you dizzy?! 👀'));
        await ctx.wait(1350);

        teo.setMood('troll', L('Dạ em đi học sớm hẳn 10 phút luôn ạ! Chúc hai thầy tập thể dục vui vẻ nhé 🤡✨', 'I\'m a whole 10 minutes early! Have a great workout, teachers 🤡✨'));
        await ctx.wait(500);

        await teo.moveTo({ left: '76%', duration: 1300 });
        await teo.fadeOut(550);

        ctx.win(
          L('🎉 QUA MÀN 28 — BẬC THẦY TẨY XÓA!', '🎉 LEVEL 28 CLEARED — MASTER OF REDACTION!'),
          L('Nhờ Thầy Thể Dục rảnh tiết 3 kéo Thầy Hiệu Trưởng qua góc sân khởi động, Tèo tranh thủ tẩy Bảng Nội Quy từ 07:00 thành 07:30 — Thầy đọc xong tự thấy mình nhớ nhầm luôn 🤡🖍️', 'Got the free PE Teacher to distract The Principal with warm-ups while Tèo whited out 07:00 and wrote 07:30—convincing The Principal he misremembered his own school schedule 🤡🖍️')
        );
      });
    };

    principal.onClick(checkEnterGate);
    principal.onUse(['tra_tac', 'tra_tac_cay', 'xien_que', 'tuong_ot'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      boardTagEl.style.display = 'none';
      principal.setMood(
        'rage',
        L(`Lại định dùng ${item.name} hối lộ thầy nữa hả Tèo?! Thầy đề phòng chiêu đồ ăn vặt này từ mấy màn trước rồi — ĐỨNG NGOÀI!! 🤬`, `Trying to bribe me with ${item.name} again?! I've been guarding against street food traps for levels—STAY OUTSIDE!! 🤬`)
      );
      teo.setMood('cry', L('Á quên mất thầy miễn nhiễm với đồ ăn vặt cổng trường rồi huhu 😭', 'Oops, forgot he\'s immune to street snacks now 😭'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('🍢 THẦY ĐỀ PHÒNG RỒI!', '🍢 FOOLPROOF DEFENSE!'),
          L(`Đem ${item.name} tới dụ Thầy Hiệu Trưởng là thua chắc — thầy nhớ dai lắm em ơi 🤡`, `Bringing ${item.name} to The Principal is an instant fail—he holds a long grudge 🤡`)
        );
      });
    });

    principal.onUse(['but_xoa', 'but_da'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      boardTagEl.style.display = 'none';
      principal.setMood('rage', L(`Cầm ${item.name} định vẽ bậy lên mặt thầy hả Tèo?! Đứng ngoài!! 🤬`, `Planning to doodle on my face with ${item.name}?! Stay outside!! 🤬`));
      teo.setMood('cry', L('Á đưa nhầm cho thầy mất rồi 😭', 'Oops, handed it straight to The Principal 😭'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('🖊️ CHƠI DẠI TRƯỚC MẶT THẦY!', '🖊️ BAD IDEA IN FRONT OF BOSS!'),
          L('Cầm bút xóa / bút dạ dí thẳng mặt Thầy Hiệu Trưởng thì chịu rồi 🤡', 'Shoving a correction pen or marker in The Principal\'s face never ends well 🤡')
        );
      });
    });

    // Cảnh Cổng Trường
    function wireFrontScene() {
      vendor.setVisible(false);
      guard.setVisible(true);
      principal.setVisible(true);
      ctx.scene.setState('gateOpen', true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });

      if (distracted) {
        principal.setPos({ left: '74%', bottom: '13%', zIndex: 11 });
        principal.setMood('dizzy', L('Ủa tập xoay cổ tay kiểu gì thầy Thể Dục? Khoan... 1, 2, 3... 💪', 'Wait, how do we do wrist rotations, coach? Like... 1, 2, 3... 💪'));
        peTeacher.el.style.transition = 'none';
        peTeacher.el.style.opacity = '1';
        peTeacher.setVisible(true);
        peTeacher.setPos({ left: '84%', bottom: '13%', zIndex: 11 });
        peTeacher.setMood('troll', L('Đúng rồi sếp, xoay mạnh lên! Nay tiết 3 em mới dạy nên tập 15 phút luôn nhé! 🏃‍♂️', 'That\'s it boss, twist harder! I don\'t have class till Period 3 so let\'s do 15 minutes! 🏃‍♂️'));
      } else {
        principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
        peTeacher.setVisible(false);
      }

      ctx.scene.hotspot('#gate-doors').onClick(checkEnterGate, { allowWithItem: true });

      const rulesSpot = ctx.scene.hotspot('#rules-board');
      rulesSpot.onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        if (!distracted) {
          teo.say(L('Thầy Hiệu Trưởng đang đứng ngay đây soi — đụng vô Bảng Nội Quy là ăn thước liền! Phải đánh lạc hướng thầy trước đã 👀', 'The Principal is watching closely—touch the Rulebook now and eat yardstick! Gotta distract him first 👀'));
        } else if (!erased) {
          teo.say(L('Thầy quay qua tập thể dục rồi! Chọn Bút Xóa (🖍️) để tẩy chữ 07:00 trên Bảng Nội Quy lẹ lên!', 'He\'s distracted working out! Select Correction Pen (🖍️) to white out 07:00 on the Rulebook fast!'));
        } else if (!writtenRule) {
          teo.say(L('Tẩy trắng rồi! Chọn Bút Dạ (🖊️) bấm vào Bảng Nội Quy để viết giờ mới đè lên!', 'Whited out! Select Red Marker (🖊️) and click the Rulebook to write the new time!'));
        } else {
          teo.say(L('Sửa xong bảng rồi! Bấm vào Cổng hoặc Thầy Hiệu Trưởng để qua màn thôi 🤡', 'Board edited! Click the Gate or The Principal to clear the level 🤡'));
        }
      });

      rulesSpot.onUse('but_xoa', () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        if (!distracted) {
          ctx.finish();
          switchBtn.style.display = 'none';
          boardTagEl.style.display = 'none';
          principal.setMood('rage', L('DÁM TẨY BẢNG NỘI QUY NGAY TRƯỚC MẶT THẦY HẢ TÈO?! BẮT TẠI TRẬN!! 🤬', 'WHITING OUT THE RULEBOOK RIGHT IN FRONT OF MY FACE?! CAUGHT RED-HANDED!! 🤬'));
          teo.setMood('panic', L('Á quên kéo thầy quay đi trước khi tẩy bảng rồi!! 😱', 'Oh no, forgot to distract him before erasing the board!! 😱'));
          ctx.run(async () => {
            await ctx.wait(850);
            ctx.lose(
              L('🚨 BỊ BẮT TẠI TRẬN!', '🚨 CAUGHT IN THE ACT!'),
              L('Thầy Hiệu Trưởng đang đứng nhìn chằm chằm mà em dám cầm bút xóa ra tẩy Bảng Nội Quy 🤡', 'Using correction fluid on the Rulebook while The Principal is staring right at it 🤡')
            );
          });
          return true;
        }
        if (erased) {
          teo.say(L('Tẩy xong rồi mà! Giờ dùng Bút Dạ (🖊️) viết lại giờ mới lên đi!', 'Already whited out! Now use Red Marker (🖊️) to write the new time!'));
          return false;
        }
        erased = true;
        sfx.combine();
        syncBoardTag();
        teo.setMood('troll', L('Tẩy sạch số 07:00 rồi!! Giờ dùng Bút Dạ (🖊️) viết đè lên thôi 🤡🖍️', '07:00 is gone!! Now grab the Red Marker (🖊️) and rewrite it 🤡🖍️'));
        return true;
      });

      rulesSpot.onUse(
        'but_da',
        () => {
          if (currentScene !== 'front' || ctx.isFinished()) return false;
          if (!distracted) {
            ctx.finish();
            switchBtn.style.display = 'none';
            boardTagEl.style.display = 'none';
            principal.setMood('rage', L('CẦM BÚT DẠ ĐỊNH VẼ BẬY LÊN BẢNG NỘI QUY HẢ?! ĐỨNG IM!! 🤬', 'HOLDING A MARKER TO VANDALIZE THE RULEBOOK?! FREEZE!! 🤬'));
            teo.setMood('panic', L('Á chưa đánh lạc hướng thầy mà dám cầm bút ra sửa bảng!! 😱', 'Ack, tried editing the board before distracting him!! 😱'));
            ctx.run(async () => {
              await ctx.wait(850);
              ctx.lose(
                L('🚨 BỊ BẮT TẠI TRẬN!', '🚨 CAUGHT IN THE ACT!'),
                L('Phải rủ Thầy Thể Dục đánh lạc hướng Thầy Hiệu Trưởng trước khi sửa Bảng Nội Quy 🤡', 'Get the PE Teacher to distract The Principal before touching the Rulebook 🤡')
              );
            });
            return false;
          }
          if (!erased) {
            teo.say(L('Chữ 07:00 in đậm lè trên bảng, phải dùng Bút Xóa (🖍️) tẩy trắng trước mới viết đè lên được!', '07:00 is printed in bold ink—use Correction Pen (🖍️) to white it out before writing over it!'));
            return false;
          }
          sfx.click();
          writeModalEl.classList.add('show');
          return false;
        },
        { consume: false }
      );

      switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
      switchBtn.className = 'is-left';
      requestAnimationFrame(syncBoardTag);
    }

    // Cảnh Phố Cổng Trường
    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      boardTagEl.style.display = 'none';
      writeModalEl.classList.remove('show');
      vendor.setVisible(true);
      teo.setPos({ left: '46%', bottom: '12%', zIndex: 10 });

      if (!distracted) {
        peTeacher.setVisible(true);
        peTeacher.setPos({ left: '57%', bottom: '12%', zIndex: 10 });
        peTeacher.setMood('normal', '');
      } else {
        peTeacher.setVisible(false);
      }

      // 1. Cybernet — Bẫy bỏ học đi net
      ctx.scene.hotspot('#net-glass-door').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          ctx.finish();
          switchBtn.style.display = 'none';
          teo.setMood('troll', L('Thôi sửa bảng mệt quá, vô Cybernet làm ván game... 🎮', 'Editing boards is too much work, gonna game at the Cybernet... 🎮'));
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 900 });
            await teo.fadeOut(450);
            await ctx.wait(400);
            ctx.lose(
              L('🎮 BỎ HỌC ĐI NET!', '🎮 DITCHED FOR GAMING!'),
              L('Vô quán Net cày rank thì sướng nhưng không vào trường được đâu nha Tèo 🤡', 'Grinding ranked is fun, except Tèo still never entered school 🤡')
            );
          });
        },
        { allowWithItem: true }
      );

      // 2. Nhà Sách Tri Thức -> Lấy Bút Xóa & Bút Dạ
      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (!tookEraser) {
            tookEraser = true;
            inventory.add({
              id: 'but_xoa',
              name: L('Bút Xóa Nước', 'Correction Pen'),
              icon: '🖍️',
              desc: L('Tẩy xóa siêu sạch — dùng lên Bảng Nội Quy lúc thầy không để ý!', 'Ultra-clean white-out — use on the Rulebook when nobody\'s looking!')
            });
            teo.setMood('troll', L('Mua được cây Bút Xóa Nước nè! Bấm kệ sách phát nữa coi còn Bút Dạ không 🖍️', 'Bought a Correction Pen! Click the shelf again to see if there\'s a Marker 🖍️'));
          } else if (!tookMarker) {
            tookMarker = true;
            inventory.add({
              id: 'but_da',
              name: L('Bút Dạ Đỏ', 'Red Marker'),
              icon: '🖊️',
              desc: L('Bút dạ nét to dùng để viết đè giờ mới lên chỗ đã tẩy!', 'Bold red marker for writing a new start time over the white-out!')
            });
            teo.setMood('troll', L('Có luôn cây Bút Dạ Đỏ rồi! Đủ combo tẩy + viết lại Bảng Nội Quy 🖊️🤡', 'Scored the Red Marker too! Full erase + rewrite combo unlocked 🖊️🤡'));
          } else {
            teo.say(L('Lấy đủ Bút Xóa với Bút Dạ rồi, không cần mua thêm nữa!', 'Already got both Correction Pen and Red Marker—no need to buy more!'));
          }
        },
        { allowWithItem: true }
      );

      // 3. Xe hàng rong -> Trà Tắc (đúng), Xiên Bẩn & Tương Ớt (bẫy)
      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookTea) {
            teo.say(L('Lấy ly Trà Tắc rồi! Mang mời Thầy Thể Dục thử coi 🧋', 'Got the Kumquat Tea! Try offering it to the PE Teacher 🧋'));
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: L('Trà Tắc 10k', '10k Kumquat Tea'),
            icon: '🧋',
            desc: L('Trà tắc mát lạnh giải nhiệt cho Thầy Thể Dục!', 'Refreshing iced kumquat tea to wake up the PE Teacher!')
          });
          teo.say(L('Mua được ly Trà Tắc 10k mát lạnh! Thầy Thể Dục đứng ngoài chắc khát lắm 🧋', 'Bought an iced 10k Kumquat Tea! PE Teacher must be parched out here 🧋'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookSkewer) {
            teo.say(L('Lấy một xiên là đủ rồi!', 'One skewer is enough!'));
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: L('Xiên Bẩn', 'Street Skewer'),
            icon: '🍢',
            desc: L('Xiên cá viên nhiều dầu mỡ — vận động viên chắc không thích đâu.', 'Greasy fried fishball skewer — athletes probably hate these.')
          });
          teo.say(L('Làm thêm cây Xiên Bẩn bỏ túi... nhưng không biết thầy Thể Dục ăn không 🍢', 'Pocketed a Street Skewer... doubt the PE Teacher eats greasy snacks though 🍢'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookChili) {
            teo.say(L('Lấy chai Tương Ớt rồi!', 'Already grabbed the Chili Sauce!'));
            return;
          }
          tookChili = true;
          ctx.scene.setState('chiliVisible', false);
          inventory.add({
            id: 'tuong_ot',
            name: L('Tương Ớt', 'Chili Sauce'),
            icon: '🌶️',
            desc: L('Đừng pha bậy vô trà tắc nha!', 'Don\'t accidentally spike the kumquat tea with this!')
          });
          teo.say(L('Nhặt chai Tương Ớt... mà pha vô trà tắc là hại Thầy Thể Dục luôn đó 🌶️', 'Picked up Chili Sauce... spiking the tea would sabotage the PE Teacher 🌶️'));
        },
        { allowWithItem: true }
      );

      switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to School Gate');
      switchBtn.className = 'is-street-return';
    }

    // Nút chuyển cảnh
    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'street';
        ctx.setScene('school_street');
        wireStreetScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        wireFrontScene();
      }
    });

    wireFrontScene();
  }
};
