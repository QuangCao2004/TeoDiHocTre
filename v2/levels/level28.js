export const level28 = {
  id: 'level_28',
  title: 'Màn 28: Tẩy Bảng Nội Quy',
  hint: '07:20 rồi! Bảng Nội Quy ghi 07:00 vào lớp... làm sao lén sửa mà Thầy không thấy ta? 🖍️',
  hints: [
    'Nếu dùng Bút Xóa lên Bảng Nội Quy ngay trước mặt Thầy Hiệu Trưởng là bị tóm tại trận! Phải tìm cách kéo Thầy quay mặt đi chỗ khác đã.',
    'Sang "⬅️ Phố Cổng Trường": Thầy Thể Dục tiết 3 mới dạy nên đang đứng chill ngoài phố! Hãy lấy Trà Tắc mời Thầy Thể Dục để thầy sung sức chạy qua rủ Thầy Hiệu Trưởng tập thể dục; đồng thời vào Nhà Sách lấy Bút Xóa + Bút Dạ.',
    {
      text: '1) Ở Phố: lấy Trà Tắc (#kumquat-tea) đưa Thầy Thể Dục, và bấm kệ Nhà Sách (#stationery-shelves) lấy cả Bút Xóa + Bút Dạ.\n2) Về Cổng Trường: dùng Bút Xóa tẩy chữ trên Bảng Nội Quy (#rules-board), rồi dùng Bút Dạ viết lại thành "07:30".\n3) Bấm vào Cổng hoặc Thầy Hiệu Trưởng để qua màn!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (!s.distracted) {
          if (!inv.has('tra_tac')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố Cổng Trường' }];
            }
            return [{ el: '#kumquat-tea', label: '1️⃣ Lấy Trà Tắc' }];
          }
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố mời Thầy Thể Dục' }];
          }
          if (inv.getSelected()?.id !== 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: '1️⃣ Chọn Trà Tắc' }];
          }
          return [{ el: s.peEl, label: '1️⃣ Mời Thầy Thể Dục!' }];
        }

        if (!s.erased && !inv.has('but_xoa')) {
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Phố lấy Bút Xóa' }];
          }
          return [{ el: '#stationery-shelves', label: '2️⃣ Lấy Bút Xóa & Bút Dạ' }];
        }

        if (!s.writtenRule && !inv.has('but_da')) {
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Phố lấy Bút Dạ' }];
          }
          return [{ el: '#stationery-shelves', label: '2️⃣ Lấy thêm Bút Dạ' }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '2️⃣ Về Cổng Trường' }];
        }

        if (!s.erased) {
          if (inv.getSelected()?.id !== 'but_xoa') {
            return [{ selector: '.tk-inv-slot[data-item-id="but_xoa"]', label: '2️⃣ Chọn Bút Xóa' }];
          }
          return [{ el: '#rules-board', label: '2️⃣ Tẩy Bảng Nội Quy!' }];
        }

        if (!s.writtenRule) {
          if (s.writeModalOpen) {
            return [{ el: '.rules-opt-btn[data-val="07:30"]', label: '2️⃣ Chọn "07:30"!' }];
          }
          if (inv.getSelected()?.id !== 'but_da') {
            return [{ selector: '.tk-inv-slot[data-item-id="but_da"]', label: '2️⃣ Chọn Bút Dạ' }];
          }
          return [{ el: '#rules-board', label: '2️⃣ Viết lại "07:30"!' }];
        }

        return [{ el: '#gate-doors', label: '3️⃣ Vào trường thôi!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Thầy Thể Dục tiết 3 mới dạy nên đang đứng ngoài Phố Cổng Trường á...'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Mới 7h20 mà Bảng Nội Quy ghi 7h00 vào lớp... giá mà tẩy sửa nhẹ cái bảng kia được nhỉ 🤔🖍️'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Nội quy ghi rành rành: Sau 07:00 = CẤM VÀO! Em tới lúc 07:20 rồi, đứng ngoài!! 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl } = ctx;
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
      'Xiên bẩn 5k, trà tắc 10k... cô chỉ đứng bán vô tri thôi nha con 🍢',
      'Thầy Thể Dục tiết 3 mới dạy nên nãy giờ đứng than buồn ngủ quá trời.',
      'Nhà Sách Tri Thức bán đầy đủ bút xóa, bút dạ đó — nhưng đừng có sửa bậy nha con 🤡'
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
      vendor.say('Đừng đưa cô cái đó, cô chỉ đứng bán hàng rong vô tri thôi...');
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
      'Hôm nay tiết 3 thầy mới dạy nên ra phố hóng gió sớm... ủa Tèo chưa vô lớp hả? ⏱️',
      'Thầy buồn ngủ quá, giá có ly Trà Tắc mát lạnh nạp năng lượng rồi sang trường rủ Hiệu Trưởng tập thể dục chung thì đã! 🧋',
      'Đừng đưa thầy đồ ăn dầu mỡ hay đồ cay nha, vận động viên phải giữ dáng!'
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
        boardTagEl.textContent = '📜 Vào: 07:00';
      } else if (!writtenRule) {
        boardTagEl.className = 'rules-tag-erased';
        boardTagEl.textContent = '📜 Vào: [⬜⬜⬜]';
      } else if (writtenRule === '07:30') {
        boardTagEl.className = 'rules-tag-edited';
        boardTagEl.textContent = '📜 Vào: 07:30 ✍️';
      } else if (writtenRule === '12:00') {
        boardTagEl.className = 'rules-tag-edited';
        boardTagEl.textContent = '📜 Vào: 12:00 ✍️';
      } else {
        boardTagEl.className = 'rules-tag-edited';
        boardTagEl.textContent = '📜 Trễ: +10 điểm ✍️';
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
        <div class="rules-write-title">🖊️ Viết lại Bảng Nội Quy</div>
        <div class="rules-write-sub">Chọn dòng chữ Tèo sẽ viết đè lên chỗ vừa tẩy trắng:</div>
        <div class="rules-write-opts">
          <button type="button" class="tk-btn rules-opt-btn" data-val="12:00">🕛 Sửa thành: "Vào học lúc 12:00"</button>
          <button type="button" class="tk-btn rules-opt-btn" data-val="07:30">🕢 Sửa thành: "Vào học lúc 07:30"</button>
          <button type="button" class="tk-btn rules-opt-btn" data-val="bonus10">⭐ Sửa thành: "Đi trễ được +10 điểm"</button>
        </div>
        <button type="button" class="tk-btn rules-opt-cancel">✖ Để sau</button>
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
          teo.setMood('troll', 'Ghi khéo thành 07:30 nhìn uy tín như in luôn! Giờ đi qua cổng thử coi 🤡✍️');
        } else if (val === '12:00') {
          teo.setMood('troll', 'Sửa hẳn thành 12:00 trưa luôn cho thoải mái 🤡');
        } else {
          teo.setMood('troll', 'Đi trễ cộng hẳn 10 điểm thi đua... quá hợp lý luôn 🤡');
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
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
    ctx.overlay(switchBtn);

    hud.setBadge('⏰ 07:20 (TRỄ!)', { variant: 'danger', date: 'Thứ 2, 10/03/20XX' });

    // Công thức bẫy: Trà Tắc + Tương Ớt -> Trà Tắc Siêu Cay (làm Thầy Thể Dục đau bụng chạy mất!)
    inventory.registerRecipe(
      'tra_tac',
      'tuong_ot',
      {
        id: 'tra_tac_cay',
        name: 'Trà Tắc Cay',
        icon: '🍹',
        desc: 'Trà tắc pha tương ớt — cho vận động viên uống chắc gục!'
      },
      () => {
        teo.say('Pha tương ớt vô trà tắc chi nữa vậy... coi chừng phản tác dụng nha 🌶️');
      }
    );

    // Bác Bảo Vệ ngồi chốt
    const guardLines = [
      'Thầy Thể Dục tiết 3 mới dạy nên đang đứng ngoài Phố Cổng Trường á...',
      'Thầy Hiệu Trưởng soi cái Bảng Nội Quy kỹ lắm, đừng hòng tẩy xóa trước mặt thầy!',
      'Tui chỉ là bảo vệ vô tri, ngồi coi thôi chứ không giữ bút xóa đâu.'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say('Đừng đưa tui, tui ngồi chốt vô tri chứ có chấm thi đua đâu...');
    });

    // Tương tác Thầy Thể Dục ở Phố Cổng Trường
    peTeacher.onUse('tra_tac', () => {
      if (currentScene !== 'street' || ctx.isFinished() || distracted) return false;
      sfx.combine();
      distracted = true;
      peTeacher.setMood(
        'troll',
        'Trà tắc mát lạnh đã quá!! Để thầy chạy sang trường rủ Hiệu Trưởng tập khởi động 30 giây, Tèo đợi ngoài này nha! 🧋🏃‍♂️'
      );
      teo.setMood('troll', 'Thầy Thể Dục chạy sang Cổng Trường kéo Hiệu Trưởng rồi! Giờ lén đi tẩy Bảng Nội Quy thôi 🤡🖍️');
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
      peTeacher.setMood('shock', 'Ớ?! Sao trà tắc lại cay xé họng thế này?! ĐAU BỤNG QUÁ!! 🌶️🔥');
      teo.setMood('cry', 'Á lỡ pha tương ớt làm Thầy Thể Dục chạy mất rồi 😭');
      ctx.run(async () => {
        await peTeacher.moveTo({ left: '-18%', duration: 850 });
        await ctx.wait(500);
        ctx.lose(
          '🌶️ HỎNG KÈO ĐÁNH LẠC HƯỚNG!',
          'Cho Thầy Thể Dục uống trà tắc pha tương ớt làm thầy chạy thẳng tìm WC — hết người kéo Thầy Hiệu Trưởng quay đi rồi 🤡'
        );
      });
    });

    peTeacher.onUse(
      ['xien_que', 'tuong_ot'],
      item => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        peTeacher.say(`Thầy đang giữ dáng thể thao, không dùng ${item.name} đâu! Kiếm ly Trà Tắc mát lạnh đi em 🧋`);
        return false;
      },
      { consume: false }
    );

    peTeacher.onUse(
      ['but_xoa', 'but_da'],
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        peTeacher.say('Đưa thầy bút viết làm gì, thầy dạy Thể Dục chứ có dạy Văn đâu!');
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
        principal.setMood('rage', 'Nội quy ghi 07:00 vào lớp, em tới lúc 07:20 rồi! ĐỨNG NGOÀI!! 📏');
        teo.setMood('cry', 'Không qua nổi mắt Thầy rồi huhu 😭');
        ctx.run(async () => {
          await ctx.wait(750);
          ctx.lose(
            '📏 TRỄ 20 PHÚT RỒI!',
            'Bảng Nội Quy ghi rành rành 07:00, Thầy Hiệu Trưởng đang nhìn chằm chằm nên không lách nổi đâu 🤡'
          );
        });
        return;
      }

      if (!erased) {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', 'Khoan đã Tèo! Thầy tập thể dục chứ mắt vẫn liếc cổng nha — Bảng Nội Quy vẫn ghi 07:00 kìa!! 📏');
        teo.setMood('cry', 'Á quên tẩy sửa Bảng Nội Quy trước khi đi qua rồi 😭');
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            '📜 QUÊN TẨY NỘI QUY!',
            'Kéo Thầy quay đi được rồi mà chưa tẩy sửa Bảng Nội Quy thì Thầy vẫn soi đồng hồ đuổi về nha 🤡'
          );
        });
        return;
      }

      if (!writtenRule) {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', 'Ủa sao ô giờ vào học trên Bảng Nội Quy bị bôi trắng nhách thế này?! Không ghi giờ nghĩa là ĐÓNG CỬA CẢ NGÀY!! 🤬');
        teo.setMood('cry', 'Á tẩy xong quên dùng Bút Dạ viết giờ mới vô rồi 😭');
        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            '⬜ TẨY MÀ QUÊN VIẾT LẠI!',
            'Tẩy trắng trơn không viết giờ mới khiến Thầy Hiệu Trưởng phát hiện ra bảng bị bôi xóa ngay lập tức 🤡'
          );
        });
        return;
      }

      if (writtenRule === '12:00') {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', 'VÀO HỌC LÚC 12:00 TRƯA?! Trường nào đi học giữa trưa nắng chang chang vậy Tèo?! Dám sửa bậy bảng nội quy hả?! 🤬');
        teo.setMood('panic', 'Á sửa lố quá bị bắt bài rồi 😱');
        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            '🕛 SỬA LỐ QUÁ RỒI!',
            'Ghi 12:00 trưa thì vô lý hết sức — Thầy Hiệu Trưởng nhìn phát biết ngay có đứa sửa lậu 🤡'
          );
        });
        return;
      }

      if (writtenRule === 'bonus10') {
        ctx.finish();
        switchBtn.style.display = 'none';
        boardTagEl.style.display = 'none';
        principal.setMood('rage', '"ĐI TRỄ ĐƯỢC CỘNG 10 ĐIỂM"?! Em tưởng thầy lú tới mức tin câu này hả Tèo?! Vào sổ đầu bài!! 🤬');
        teo.setMood('panic', 'Hic câu này hơi xạo quá thiệt 😭');
        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            '⭐ NỘI QUY XẠO KE!',
            'Viết "đi trễ cộng 10 điểm" thì lộ liễu quá — phải sửa con số giờ hợp lý một chút chứ 🤡'
          );
        });
        return;
      }

      // ĐÁP ÁN QUA MÀN: Sửa thành "07:30" trong lúc đồng hồ là "07:20"!
      ctx.finish();
      switchBtn.style.display = 'none';
      boardTagEl.style.display = 'none';
      hud.setBadge('⏰ 07:20 (SỚM!)', { variant: 'success', date: 'Thứ 2, 10/03/20XX' });

      teo.setMood('troll', 'Thưa thầy, mới 07:20 mà Bảng Nội Quy ghi 07:30 mới vào lớp ạ! 📜🤡');
      ctx.run(async () => {
        await ctx.wait(1050);
        principal.setMood(
          'dizzy',
          'Ủa?! Bảng Nội Quy ghi "Vào học lúc 07:30" thiệt hả?! Bây giờ mới 07:20... chẳng lẽ nãy giờ thầy nhớ nhầm giờ à?! 😵‍💫'
        );
        peTeacher.setMood('shock', 'Ủa sếp mắt kém rồi hả, hay tại nãy tập hít đất chóng mặt?! 👀');
        await ctx.wait(1350);

        teo.setMood('troll', 'Dạ em đi học sớm hẳn 10 phút luôn ạ! Chúc hai thầy tập thể dục vui vẻ nhé 🤡✨');
        await ctx.wait(500);

        await teo.moveTo({ left: '76%', duration: 1300 });
        await teo.fadeOut(550);

        ctx.win(
          '🎉 QUA MÀN 28 — BẬC THẦY TẨY XÓA!',
          'Nhờ Thầy Thể Dục rảnh tiết 3 kéo Thầy Hiệu Trưởng qua góc sân khởi động, Tèo tranh thủ tẩy Bảng Nội Quy từ 07:00 thành 07:30 — Thầy đọc xong tự thấy mình nhớ nhầm luôn 🤡🖍️'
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
        `Lại định dùng ${item.name} hối lộ thầy nữa hả Tèo?! Thầy đề phòng chiêu đồ ăn vặt này từ mấy màn trước rồi — ĐỨNG NGOÀI!! 🤬`
      );
      teo.setMood('cry', 'Á quên mất thầy miễn nhiễm với đồ ăn vặt cổng trường rồi huhu 😭');
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          '🍢 THẦY ĐỀ PHÒNG RỒI!',
          `Đem ${item.name} tới dụ Thầy Hiệu Trưởng là thua chắc — thầy nhớ dai lắm em ơi 🤡`
        );
      });
    });

    principal.onUse(['but_xoa', 'but_da'], item => {
      if (currentScene !== 'front' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      boardTagEl.style.display = 'none';
      principal.setMood('rage', `Cầm ${item.name} định vẽ bậy lên mặt thầy hả Tèo?! Đứng ngoài!! 🤬`);
      teo.setMood('cry', 'Á đưa nhầm cho thầy mất rồi 😭');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          '🖊️ CHƠI DẠI TRƯỚC MẶT THẦY!',
          'Cầm bút xóa / bút dạ dí thẳng mặt Thầy Hiệu Trưởng thì chịu rồi 🤡'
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
        principal.setMood('dizzy', 'Ủa tập xoay cổ tay kiểu gì thầy Thể Dục? Khoan... 1, 2, 3... 💪');
        peTeacher.el.style.transition = 'none';
        peTeacher.el.style.opacity = '1';
        peTeacher.setVisible(true);
        peTeacher.setPos({ left: '84%', bottom: '13%', zIndex: 11 });
        peTeacher.setMood('troll', 'Đúng rồi sếp, xoay mạnh lên! Nay tiết 3 em mới dạy nên tập 15 phút luôn nhé! 🏃‍♂️');
      } else {
        principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
        peTeacher.setVisible(false);
      }

      ctx.scene.hotspot('#gate-doors').onClick(checkEnterGate, { allowWithItem: true });

      const rulesSpot = ctx.scene.hotspot('#rules-board');
      rulesSpot.onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        if (!distracted) {
          teo.say('Thầy Hiệu Trưởng đang đứng ngay đây soi — đụng vô Bảng Nội Quy là ăn thước liền! Phải đánh lạc hướng thầy trước đã 👀');
        } else if (!erased) {
          teo.say('Thầy quay qua tập thể dục rồi! Chọn Bút Xóa (🖍️) để tẩy chữ 07:00 trên Bảng Nội Quy lẹ lên!');
        } else if (!writtenRule) {
          teo.say('Tẩy trắng rồi! Chọn Bút Dạ (🖊️) bấm vào Bảng Nội Quy để viết giờ mới đè lên!');
        } else {
          teo.say('Sửa xong bảng rồi! Bấm vào Cổng hoặc Thầy Hiệu Trưởng để qua màn thôi 🤡');
        }
      });

      rulesSpot.onUse('but_xoa', () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        if (!distracted) {
          ctx.finish();
          switchBtn.style.display = 'none';
          boardTagEl.style.display = 'none';
          principal.setMood('rage', 'DÁM TẨY BẢNG NỘI QUY NGAY TRƯỚC MẶT THẦY HẢ TÈO?! BẮT TẠI TRẬN!! 🤬');
          teo.setMood('panic', 'Á quên kéo thầy quay đi trước khi tẩy bảng rồi!! 😱');
          ctx.run(async () => {
            await ctx.wait(850);
            ctx.lose(
              '🚨 BỊ BẮT TẠI TRẬN!',
              'Thầy Hiệu Trưởng đang đứng nhìn chằm chằm mà em dám cầm bút xóa ra tẩy Bảng Nội Quy 🤡'
            );
          });
          return true;
        }
        if (erased) {
          teo.say('Tẩy xong rồi mà! Giờ dùng Bút Dạ (🖊️) viết lại giờ mới lên đi!');
          return false;
        }
        erased = true;
        sfx.combine();
        syncBoardTag();
        teo.setMood('troll', 'Tẩy sạch số 07:00 rồi!! Giờ dùng Bút Dạ (🖊️) viết đè lên thôi 🤡🖍️');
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
            principal.setMood('rage', 'CẦM BÚT DẠ ĐỊNH VẼ BẬY LÊN BẢNG NỘI QUY HẢ?! ĐỨNG IM!! 🤬');
            teo.setMood('panic', 'Á chưa đánh lạc hướng thầy mà dám cầm bút ra sửa bảng!! 😱');
            ctx.run(async () => {
              await ctx.wait(850);
              ctx.lose(
                '🚨 BỊ BẮT TẠI TRẬN!',
                'Phải rủ Thầy Thể Dục đánh lạc hướng Thầy Hiệu Trưởng trước khi sửa Bảng Nội Quy 🤡'
              );
            });
            return false;
          }
          if (!erased) {
            teo.say('Chữ 07:00 in đậm lè trên bảng, phải dùng Bút Xóa (🖍️) tẩy trắng trước mới viết đè lên được!');
            return false;
          }
          sfx.click();
          writeModalEl.classList.add('show');
          return false;
        },
        { consume: false }
      );

      switchBtn.textContent = '⬅️ Phố Cổng Trường';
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
          teo.setMood('troll', 'Thôi sửa bảng mệt quá, vô Cybernet làm ván game... 🎮');
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 900 });
            await teo.fadeOut(450);
            await ctx.wait(400);
            ctx.lose(
              '🎮 BỎ HỌC ĐI NET!',
              'Vô quán Net cày rank thì sướng nhưng không vào trường được đâu nha Tèo 🤡'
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
              name: 'Bút Xóa Nước',
              icon: '🖍️',
              desc: 'Tẩy xóa siêu sạch — dùng lên Bảng Nội Quy lúc thầy không để ý!'
            });
            teo.setMood('troll', 'Mua được cây Bút Xóa Nước nè! Bấm kệ sách phát nữa coi còn Bút Dạ không 🖍️');
          } else if (!tookMarker) {
            tookMarker = true;
            inventory.add({
              id: 'but_da',
              name: 'Bút Dạ Đỏ',
              icon: '🖊️',
              desc: 'Bút dạ nét to dùng để viết đè giờ mới lên chỗ đã tẩy!'
            });
            teo.setMood('troll', 'Có luôn cây Bút Dạ Đỏ rồi! Đủ combo tẩy + viết lại Bảng Nội Quy 🖊️🤡');
          } else {
            teo.say('Lấy đủ Bút Xóa với Bút Dạ rồi, không cần mua thêm nữa!');
          }
        },
        { allowWithItem: true }
      );

      // 3. Xe hàng rong -> Trà Tắc (đúng), Xiên Bẩn & Tương Ớt (bẫy)
      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookTea) {
            teo.say('Lấy ly Trà Tắc rồi! Mang mời Thầy Thể Dục thử coi 🧋');
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: 'Trà Tắc 10k',
            icon: '🧋',
            desc: 'Trà tắc mát lạnh giải nhiệt cho Thầy Thể Dục!'
          });
          teo.say('Mua được ly Trà Tắc 10k mát lạnh! Thầy Thể Dục đứng ngoài chắc khát lắm 🧋');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookSkewer) {
            teo.say('Lấy một xiên là đủ rồi!');
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: 'Xiên Bẩn',
            icon: '🍢',
            desc: 'Xiên cá viên nhiều dầu mỡ — vận động viên chắc không thích đâu.'
          });
          teo.say('Làm thêm cây Xiên Bẩn bỏ túi... nhưng không biết thầy Thể Dục ăn không 🍢');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished()) return;
          if (tookChili) {
            teo.say('Lấy chai Tương Ớt rồi!');
            return;
          }
          tookChili = true;
          ctx.scene.setState('chiliVisible', false);
          inventory.add({
            id: 'tuong_ot',
            name: 'Tương Ớt',
            icon: '🌶️',
            desc: 'Đừng pha bậy vô trà tắc nha!'
          });
          teo.say('Nhặt chai Tương Ớt... mà pha vô trà tắc là hại Thầy Thể Dục luôn đó 🌶️');
        },
        { allowWithItem: true }
      );

      switchBtn.textContent = '➡️ Về Cổng Trường';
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
