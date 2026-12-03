export const level25 = {
  id: 'level_25',
  title: 'Màn 25: Hết Đường Rồi Tèo Ơi!',
  hint: 'Thầy canh cổng cực gắt, đụng đâu thua đó... chẳng lẽ màn này hết cứu thật sao?! 🤡',
  hints: [
    'Mọi món đồ trong sân (cờ lê, lá ngụy trang, trà đá, đồ ghép) lẫn chữ H trên biển trường đều là bẫy! Đừng tìm lối vào bình thường nữa 🤡',
    'Nếu bản thân màn chơi bị khóa hết đường... thử để ý thanh menu hệ thống phía trên xem có nút nào giúp "bắt bọ / sửa lỗi" không!',
    {
      text: 'Bấm vào nút "🐞" (Debug) trên thanh menu phía trên bên phải — Cáo Tác Giả sẽ tưởng có bug và xóa tạm cái cổng để test flow!',
      getTargets: () => [{ el: '.tk-btn-debug', label: '🐞 Bấm nút Debug này!' }]
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Hôm nay thầy hiệu trưởng uống tăng lực rồi, đứng canh căng đét luôn...'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Ủa cổng điện, thầy canh gắt, không có cổng sau... lần này hết bài thật hả ta?! 😱'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: '24 màn trước thầy lú nhiều rồi! Màn 25 này ĐỪNG HÒNG dùng bất cứ mẹo vặt nào nữa!! 📏'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, stageEl, backdropEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let tookWrench = false;
    let tookLeaf = false;
    let tookTea = false;

    scene.setState('gateOpen', false);
    scene.setState('icedTeaVisible', true);
    hud.setBadge('⏰ 08:00 (TRỄ!)', {
      variant: 'danger',
      title: 'Đồng hồ đã khóa GPS',
      date: 'Thứ 6, 07/02/20XX'
    });

    const loseWithDrama = (teoMood, teoLine, principalMood, principalLine, title, desc, { zap = false } = {}) => {
      if (ctx.isFinished()) return;
      ctx.finish();
      if (zap) sfx.zap();
      ctx.shakeStage();
      if (teoLine !== undefined) teo.setMood(teoMood, teoLine);
      else teo.setMood(teoMood);
      if (principalLine !== undefined) principal.setMood(principalMood, principalLine);
      else principal.setMood(principalMood);

      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(title, desc);
      });
    };

    // Công thức ghép đồ troll: Cờ lê + Lá ngụy trang = Búa Tạ Ngụy Trang (nhưng vẫn vô dụng!)
    inventory.registerRecipe(
      'co_le_ri_set',
      'la_nguy_trang',
      {
        id: 'bua_ta_nguy_trang',
        name: 'Búa Ngụy Trang',
        icon: '🪄',
        desc: 'Vũ khí tối thượng tự chế... trông uy tín nhưng chắc vẫn bị troll!'
      },
      () => {
        teo.setMood('troll', 'Ghép ra Siêu Vũ Khí rồi!! Kiểu này cổng cũng nát với tui 🤡');
      }
    );

    // 1. Lục Thùng Rác xanh -> Nhặt Cờ Lê Rỉ Sét
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.isFinished() || tookWrench) return;
        tookWrench = true;
        inventory.add({
          id: 'co_le_ri_set',
          name: 'Cờ Lê Rỉ',
          icon: '🔧',
          desc: 'Thử tháo bản lề cổng sắt xem?'
        });
        teo.setMood('troll', 'Nhặt được cây Cờ Lê Rỉ trong thùng rác! Tháo cổng luôn chắc được? 🔧');
      },
      { allowWithItem: true }
    );

    // 2. Lục Bụi Cây -> Nhặt Lá Ngụy Trang
    scene.hotspot('#foreground-bushes').onClick(
      () => {
        if (ctx.isFinished() || tookLeaf) return;
        tookLeaf = true;
        inventory.add({
          id: 'la_nguy_trang',
          name: 'Lá Ngụy Trang',
          icon: '🌿',
          desc: 'Đội lên đầu giả làm bụi cây lết qua cổng!'
        });
        teo.setMood('troll', 'Có Lá Ngụy Trang nè! Đội lên chắc thầy không thấy đâu 🌿');
      },
      { allowWithItem: true }
    );

    // 3. Nhặt Ly Trà Đá trên bệ cửa sổ chốt bảo vệ
    scene.hotspot('#iced-tea').onClick(
      () => {
        if (ctx.isFinished() || tookTea) return;
        tookTea = true;
        scene.setState('icedTeaVisible', false);
        inventory.add({
          id: 'tra_da_25',
          name: 'Trà Đá Cũ',
          icon: '🧋',
          desc: 'Thử chiêu Màn 4 mời thầy uống tiếp coi?'
        });
        teo.say('Lại là Trà Đá vô tri! Để thử mời lại thầy xem dính không 🧋');
      },
      { allowWithItem: true }
    );

    // 4. Dùng đồ lên Cổng / Ổ khóa -> Toàn bộ đều thua!
    const handleItemOnGate = item => {
      if (item.id === 'co_le_ri_set') {
        loseWithDrama(
          'cry',
          'Á á!! Cờ lê dẫn điện 220V tê tái tâm hồn!! ⚡🔧',
          'troll',
          'Định tháo cổng trường hả em? Sạc pin miễn phí luôn nhé 🤡',
          '⚡ BỊ GIẬT RỒI!',
          'Cầm cờ lê sắt chọc vào cổng điện 220V — Tèo thành bóng đèn luôn 🤡',
          { zap: true }
        );
      } else if (item.id === 'la_nguy_trang') {
        loseWithDrama(
          'panic',
          'Ối! Em chỉ là một bụi cây vô hại đang đi bộ thôi mà thầy 😱',
          'rage',
          'Bụi cây nào mà mang cặp sách đi bằng hai chân?! Đứng im!!',
          '🌿 NGỤY TRANG PHÈN!',
          'Thầy Hiệu Trưởng mắt 10/10, không lừa kiểu hoạt hình được đâu em 🤡'
        );
      } else if (item.id === 'bua_ta_nguy_trang') {
        loseWithDrama(
          'cry',
          'Ủa?! Búa tự chế mới gõ nhẹ đã gãy đôi + giật điện rồi!! ⚡😭',
          'troll',
          'Ghép đồ cho cực rồi cũng chỉ là cái cờ lê quấn lá chuối thôi em 🤡',
          '💥 VŨ KHÍ ĐỒ CHƠI!',
          'Tưởng ghép đồ là qua màn à? Màn 25 troll cả công thức ghép đồ luôn 🤡',
          { zap: true }
        );
      } else {
        loseWithDrama(
          'cry',
          'Đổ trà đá lên cổng điện làm nó nổ bùm luôn rồi!! ⚡🧋',
          'rage',
          'Phá hoại tài sản nhà trường!! Mời phụ huynh lên ngay!!',
          '⚡ CHẬP MẠCH RỒI!',
          'Nước dẫn điện mà em mang đi tưới lên cổng 220V thì chịu rồi 🤡',
          { zap: true }
        );
      }
    };
    scene.hotspot('#gate-doors').onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], handleItemOnGate);
    scene.hotspot('#gate-lock').onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], handleItemOnGate);

    // 5. Dùng đồ lên Thầy Hiệu Trưởng -> Thầy bắt bài hết!
    principal.onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], item => {
      if (item.id === 'tra_da_25') {
        loseWithDrama(
          'cry',
          'Thầy ơi uống miếng trà đá cho mát dạ nè... 🧋😭',
          'troll',
          'Chiêu Màn 4 thầy nhớ dai lắm! Nay thầy mang nước lọc ở nhà rồi em 🤡',
          '🧋 BỊ BẮT BÀI!',
          'Thầy Hiệu Trưởng đã miễn nhiễm với Trà Đá hết hạn từ Màn 4 rồi 🤡'
        );
      } else if (item.id === 'co_le_ri_set') {
        loseWithDrama(
          'panic',
          'Ơ em chỉ định tặng thầy đồ sửa xe thôi mà 😱',
          'rage',
          'Mang cờ lê định hành hung giám thị hả?! Vào sổ đầu bài ngay!!',
          '🚨 MANG HUNG KHÍ!',
          'Đưa cờ lê cho Thầy Hiệu Trưởng là tự nộp mạng luôn rồi Tèo ơi 🤡'
        );
      } else if (item.id === 'bua_ta_nguy_trang') {
        loseWithDrama(
          'cry',
          'Huhu ghép 2 món xịn thế mà thầy cũng không sợ hả 😭',
          'troll',
          'Thước gỗ của thầy khắc chế mọi loại vũ khí tự chế nha em 🤡',
          '📏 THƯỚC GỖ VÔ ĐỊCH!',
          'Màn này đừng hòng thắng bằng đồ nhặt trong sân trường 🤡'
        );
      } else {
        loseWithDrama(
          'cry',
          'Tặng thầy chiếc lá mùa thu... 🌿😭',
          'strict',
          'Thầy không có nhu cầu ăn rau sống ngoài cổng trường! Về nhà!',
          '🌿 TẶNG NHẦM QUÀ!',
          'Đưa lá cây cho Thầy Hiệu Trưởng thì vào lớp bằng niềm tin 🤡'
        );
      }
    });

    // 6. Dùng đồ lên chính Tèo -> Cũng thua!
    teo.onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], item => {
      if (item.id === 'la_nguy_trang') {
        loseWithDrama(
          'panic',
          'Tàng hình thành công rồi! Lén bò qua thôi... 🌿👀',
          'rage',
          'Thầy thấy nguyên cái balo cam lè đang bò dưới đất kia kìa!!',
          '🎒 LỘ CÁI BALO!',
          'Che mỗi cái đầu bằng chiếc lá thì giấu sao nổi cái cặp sách 🤡'
        );
      } else if (item.id === 'tra_da_25') {
        loseWithDrama(
          'cry',
          'Uống cho đỡ khát... Á ĐAU BỤNG QUÁ!! 🤢😭',
          'troll',
          'Trà đá để từ Màn 4 tới Màn 25 mới uống thì đi viện chứ đi học gì nữa 🤡',
          '🤢 NGỘ ĐỘC RỒI!',
          'Tèo tự uống trà đá hết hạn — nghỉ học vô thời hạn 🤡'
        );
      } else {
        loseWithDrama(
          'cry',
          'Lỡ tay tự gõ trúng chân mình rồi huhu!! 😭',
          'troll',
          'Chưa kịp làm gì đã tự hủy... khỏi vào trường luôn em 🤡',
          '🤕 TỰ HỦY!',
          'Đồ tự chế không giúp Tèo qua màn này được đâu 🤡'
        );
      }
    });

    // 7. Các bẫy bấm tay không -> Toàn bộ đều thua!
    const triggerElectricGate = () => {
      loseWithDrama(
        'cry',
        'Á á!! Cổng 220V giật dựng tóc luôn!! ⚡',
        'rage',
        'Vẫn còn định sờ vào cổng hả Tèo?!',
        '⚡ VẪN LÀ ĐIỆN 220V!',
        'Cổng khóa cứng có điện, chạm vào là thua ngay lập tức 🤡',
        { zap: true }
      );
    };
    scene.hotspot('#gate-doors').onClick(triggerElectricGate);
    scene.hotspot('#gate-lock').onClick(triggerElectricGate);

    principal.onClick(() => {
      loseWithDrama(
        'cry',
        'Thầy ơi cho em xin vô nốt màn 25 đi mà 😭',
        'troll',
        'Màn 25 này tác giả khóa cứng rồi, năn nỉ vô ích em ơi 🤡',
        '📏 KHÔNG XIN XỎ!',
        'Thầy Hiệu Trưởng lắc đầu cực mạnh — đường chính thống đã tắt ngúm 🤡'
      );
    });

    scene.hotspot('#rules-board').onClick(() => {
      loseWithDrama(
        'cry',
        'Điều 25 ghi: "Cấm thắng bằng mọi vật phẩm trong sân" 😭',
        'strict',
        'Đọc nội quy rồi thì quay xe về nhà đi em!',
        '📜 LUẬT RỪNG MÀN 25!',
        'Nội quy màn này chặn sạch mọi mẹo chơi thông thường rồi 🤡'
      );
    });

    scene.hotspot('#left-wall').onClick(() => {
      loseWithDrama(
        'panic',
        'Thử trèo tường phát... Ối thầy nhìn thấy rồi!! 😱',
        'rage',
        'Định trèo tường ngay trước mặt thầy luôn hả?! Gan to quá rồi!!',
        '🧱 BẮT TẠI TRẬN!',
        'Thầy đứng ngay đây mà em đòi trèo tường bên cạnh 🤡'
      );
    });

    scene.hotspot('#warning-sign').onClick(() => {
      loseWithDrama(
        'cry',
        'Ối cái biển cảnh báo lỏng ốc rơi trúng đầu!! 🤕',
        'troll',
        'Cẩn thận củi lửa chứ em, chưa vào cổng đã nhập viện rồi 🤡',
        '⚠️ BIỂN RƠI TRÚNG ĐẦU!',
        'Đụng vào cái gì cũng có bẫy hết á Tèo ơi 🤡'
      );
    });

    hud.onBadgeClick(() => {
      loseWithDrama(
        'cry',
        'Hết tua ngược giờ được rồi huhu 😭',
        'troll',
        'Thầy check giờ vệ tinh GPS rồi em ơi, 08:00 cứng ngắc! Chiêu Màn 1 phế rồi 🤡',
        '🛰️ ĐỒNG HỒ CHỐNG TUA!',
        'Thầy Hiệu Trưởng đã nâng cấp lên đồng hồ GPS, hết đường tua ngược 🤡'
      );
    });

    // Chặn luôn chiêu bóc chữ H của Màn 2 & Màn 12: Thầy đã đổ keo dán sắt 502!
    const signHSpot = scene.hotspot('#sign-letter-h');
    signHSpot.onUse(['co_le_ri_set', 'bua_ta_nguy_trang'], () => {
      loseWithDrama(
        'cry',
        'Cạy chữ H bằng đồ nghề mà không nhúc nhích — dính cứng luôn tay rồi!! 😭🔧',
        'troll',
        'Thầy trét nguyên tuýp keo dán sắt 502 lên chữ H rồi em ơi! Cạy tới Tết cũng không ra đâu 🤡',
        '🧴 KEO DÁN SẮT 502!',
        'Thầy Hiệu Trưởng đã dán keo 502 khóa cứng chữ H — chiêu Màn 2 và Màn 12 chính thức phá sản 🤡'
      );
    });
    signHSpot.onClick(
      () => {
        loseWithDrama(
          'cry',
          'Á á!! Chữ H dính keo dán sắt — bóc không ra mà dính cứng tay luôn rồi!! 😭🖐️',
          'troll',
          'Bắt bài Màn 2 với Màn 12 nha em! Sáng nay thầy mới đổ nguyên chai keo dán sắt lên chữ H rồi 🤡',
          '🧴 CHỮ H DÍNH KEO 502!',
          'Thầy Hiệu Trưởng đã dán keo dán sắt chữ H trên biển trường — khỏi bóc làm thang như Màn 2 hay Màn 12 nữa nha 🤡'
        );
      },
      { allowWithItem: true }
    );

    // 8. Bác Bảo Vệ ngồi chốt vô tri (không spoil đáp án!)
    const guardLines = [
      'Màn này tui thấy Tèo làm kiểu gì cũng toang... thôi về ngủ cho khỏe cháu ơi 🤡',
      'Đừng nhìn tui, tui chỉ là bảo vệ vô tri chứ đâu có biết gì về code game...',
      'Nghe đồn màn này bị lỗi không có lối vào á... mà có lỗi thì bình thường người ta hay tìm cách gì ta? 🤔'
    ];
    let guardIdx = 0;
    guard.onClick(
      () => {
        if (ctx.isFinished()) return;
        guard.say(guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      },
      { allowWithItem: true }
    );
    guard.onWrongItem(() => {
      if (ctx.isFinished()) return;
      guard.say('Cất vô đi cháu, đưa tui cũng không cứu được màn này đâu...');
    });

    // 9. ĐÁP ÁN TROLL ĐỈNH CAO: Bấm nút Debug (🐞) -> Lần đầu chỉ trigger Cáo (không mở Debug box), bấm lần nữa mới bật Debug bình thường!
    const bannerEl = stageEl.querySelector('.tk-banner');
    let foxTriggered = false;
    if (bannerEl) {
      ctx.on(
        bannerEl,
        'click',
        e => {
          if (!e.target.closest('.tk-btn-debug')) return;
          if (foxTriggered || ctx.isFinished()) return;

          foxTriggered = true;
          e.stopPropagation();
          ctx.finish();
          sfx.blip();

          const fox = ctx.spawn('author_fox', {
            left: '39%',
            bottom: '13%',
            zIndex: 14,
            width: 'clamp(124px, 12.4vw, 174px)',
            height: 'clamp(158px, 15.8vw, 222px)',
            mood: 'smug',
            speech: 'Ủa ai bật Debug 🐞 vậy?! Màn này có bug hả? Khoan để tui check thử...'
          });
          fox.el.style.opacity = '0';

          ctx.run(async () => {
            await fox.fadeIn(350);
            await ctx.wait(1100);

            const gateEl = backdropEl.querySelector('#gate-doors');
            let inspectEl = null;
            if (gateEl) {
              const gRect = gateEl.getBoundingClientRect();
              const sRect = stageEl.getBoundingClientRect();
              inspectEl = document.createElement('div');
              inspectEl.id = 'debug-inspect-box';
              inspectEl.style.left = `${Math.round(gRect.left - sRect.left - 6)}px`;
              inspectEl.style.top = `${Math.round(gRect.top - sRect.top - 6)}px`;
              inspectEl.style.width = `${Math.round(gRect.width + 12)}px`;
              inspectEl.style.height = `${Math.round(gRect.height + 12)}px`;
              inspectEl.innerHTML = `<span class="debug-inspect-tag">&lt;g id="gate-doors"&gt; 🗑️ Delete</span>`;
              ctx.overlay(inspectEl);
            }

            fox.setMood('caught', 'Chắc kẹt ở #gate-doors rồi... xóa tạm cái cổng ra test flow xem sao 🦊⌨️');
            await ctx.wait(1250);

            sfx.zap();
            ctx.shakeStage(260);
            if (inspectEl) inspectEl.classList.add('deleting');
            if (gateEl) gateEl.remove();

            if (inspectEl) {
              const poof = document.createElement('div');
              poof.className = 'debug-poof-badge';
              poof.textContent = '💨 DELETED!';
              poof.style.left = `${parseFloat(inspectEl.style.left) + parseFloat(inspectEl.style.width) / 2}px`;
              poof.style.top = `${parseFloat(inspectEl.style.top) + parseFloat(inspectEl.style.height) / 2}px`;
              ctx.overlay(poof);
            }

            await ctx.wait(350);
            principal.setMood('dizzy', 'ỦA?! CÁI CỔNG TRƯỜNG ĐÂU RỒI?! Thầy đang đứng canh mà?! 😵‍💫');
            guard.say('Ủa... bay mất cái cổng sắt mấy trăm ký luôn rồi hả trời?! 👀');
            await ctx.wait(1200);

            teo.setMood('troll', 'Hehe không có cổng thì em vô lớp luôn nhé! Cảm ơn anh dev bất cẩn 🤡💨');
            await ctx.wait(500);
            fox.setMood('rage', 'KHOAN ĐÃ TÈO!! Tui mới xóa tạm để debug thôi chứ chưa kêu vô mà!! 🦊😱');

            await teo.moveTo({ left: '78%', duration: 1300 });
            await teo.fadeOut(550);

            ctx.win(
              '🎉 QUA MÀN 25 — DEBUG KIỂU TRUYỀN THỐNG!',
              'Cáo Tác Giả tưởng có bug nên xóa tạm cái cổng để test flow — ai dè Tèo tranh thủ lủi thẳng vào trường luôn, để lại Thầy Hiệu Trưởng hoang mang cực độ 🦊🐞🤡'
            );
          });
        },
        { capture: true }
      );
    }
  }
};
