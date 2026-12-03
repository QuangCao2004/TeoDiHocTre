export const level29 = {
  id: 'level_29',
  title: 'Màn 29: Vòng Xuyên Thấu Einstein',
  hint: '9h00 giờ ra chơi rồi mà Thầy vẫn chặn cổng! Kiếm gì tròn tròn nhờ Thầy KHTN phù phép thử xem? ⚗️🕳️',
  hints: [
    'Sang "⬅️ Phố Cổng Trường": Thầy Thể Dục đang giữ cái Vòng Lắc Hông (⭕), nhưng bấm lấy thẳng là bị thầy cản ngay! Hãy lấy Trà Tắc (#kumquat-tea) mời thầy uống để đánh lạc hướng rồi chôm vòng.',
    'Đưa Vòng Lắc Hông cho Thầy KHTN phù phép thành "🕳️ Vòng Xuyên Thấu", rồi về Cổng Trường gắn lên Bức Tường Trái (#left-wall). Gắn xong nhớ đọc kỹ điều kiện phương trình Wormhole để scale bán kính r cho chuẩn (nhỏ quá thành Blackhole sập game, to quá lại sập đóng ngay)!',
    {
      text: '1) Sang Phố: lấy Trà Tắc (#kumquat-tea) đưa Thầy Thể Dục, rồi chôm Vòng Lắc Hông (#hula-hoop-prop).\n2) Đưa Vòng Lắc Hông cho Thầy KHTN để phù phép thành Vòng Xuyên Thấu.\n3) Về Cổng Trường gắn Vòng Xuyên Thấu lên Bức Tường Trái (#left-wall).\n4) Kéo thanh bán kính r vào khoảng Wormhole ổn định (1.5m – 2.0m) rồi bấm "⚡ Kích hoạt Vòng"!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.calibrating) {
          if (s.scaleVal >= 1.5 && s.scaleVal <= 2.0) {
            return [{ el: '#wormhole-activate-btn', label: '4️⃣ Kích hoạt Wormhole!' }];
          }
          return [{ el: '#wormhole-slider', label: '4️⃣ Kéo r về 1.5m - 2.0m!' }];
        }

        if (!inv.has('vong_xuyen_thau')) {
          if (!inv.has('vong_lac_hong')) {
            if (!s.peDistracted) {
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

            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: '2️⃣ Sang Phố lấy Vòng' }];
            }
            return [{ el: '#hula-hoop-prop', label: '2️⃣ Chôm Vòng Lắc Hông!' }];
          }

          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: '3️⃣ Sang Phố gặp Thầy KHTN' }];
          }
          if (inv.getSelected()?.id !== 'vong_lac_hong') {
            return [{ selector: '.tk-inv-slot[data-item-id="vong_lac_hong"]', label: '3️⃣ Chọn Vòng Lắc Hông' }];
          }
          return [{ el: s.sciEl, label: '3️⃣ Nhờ Thầy KHTN phù phép!' }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '4️⃣ Về Cổng Trường' }];
        }
        if (inv.getSelected()?.id !== 'vong_xuyen_thau') {
          return [{ selector: '.tk-inv-slot[data-item-id="vong_xuyen_thau"]', label: '4️⃣ Chọn Vòng Xuyên Thấu' }];
        }
        return [{ el: '#left-wall', label: '4️⃣ Gắn lên Bức Tường Trái!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: '9h00 ra chơi rồi... ngoài phố có Thầy Thể Dục đang lắc vòng với Thầy KHTN đang giảng Thuyết Tương Đối á 🤔'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Tới tận 9h00 giờ ra chơi mới lết tới trường... Thầy chặn cứng ngắc luôn rồi! 😰'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: '9 giờ sáng rồi mới đi học hả Tèo?! Đứng ngoài đó hết tiết luôn cho thầy!! 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let peDistracted = false;
    let tookHoop = false;
    let tookTea = false;
    let tookSkewer = false;
    let tookChili = false;
    let enchanting = false;
    let calibrating = false;
    let scaleVal = 0.8;

    ctx.onCleanup(() => {
      teo.el.classList.remove('portal-enter');
      portalEl.classList.remove('blackhole-collapse', 'portal-shut');
    });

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
      'Giờ ra chơi 9h rồi mà vắng hoe... cô bán xiên bẩn vô tri thôi nha con 🍢',
      'Thầy Thể Dục nãy giờ lắc vòng mệt phờ râu đang thèm Trà Tắc kìa 🧋',
      'Còn ông Thầy KHTN bên kia nãy giờ cứ lẩm bẩm "bẻ cong không-thời gian"... nghe sợ ghê 🌌'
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
      vendor.say('Đừng đưa cô cái đó, cô chỉ đứng bán xiên que vô tri thôi...');
    });

    // Thầy KHTN — chuyên gia Thuyết Tương Đối Rộng Einstein
    const scienceTeacher = ctx.spawn('science_teacher', {
      left: '22%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(112px, 11.2vw, 156px)',
      height: 'clamp(156px, 15.6vw, 218px)',
      mood: 'normal',
      speech: ''
    });
    scienceTeacher.setVisible(false);

    const sciLines = [
      'Theo Thuyết Tương Đối Rộng của Einstein, khối lượng và năng lượng có thể bẻ cong không-thời gian! 🌌',
      'Nếu bẻ cong đủ mạnh bên trong một hình tròn, hai mặt bức tường sẽ nối liền thành Lỗ Sâu (Wormhole) đi xuyên qua được đó! 🕳️',
      'Kiếm vật gì hình tròn khép kín đưa thầy đi, thầy thử phù phép Vật lý cho mà xem! ⚗️🧲'
    ];
    let sciIdx = 0;
    scienceTeacher.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
      scienceTeacher.say(sciLines[sciIdx]);
      sciIdx = (sciIdx + 1) % sciLines.length;
    });

    // Thầy Thể Dục — chủ nhân Vòng Lắc Hông giờ ra chơi
    const peTeacher = ctx.spawn('pe_teacher', {
      left: '56%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(110px, 11vw, 154px)',
      height: 'clamp(154px, 15.4vw, 216px)',
      mood: 'normal',
      speech: ''
    });
    peTeacher.setVisible(false);

    const peLines = [
      '9h00 giờ ra chơi rồi, lắc vòng tập eo sương sương cho khỏe người! ⭕💪',
      'Khát nước quá trời... giá có ly Trà Tắc mát lạnh tu bằng 2 tay cho đã thì hay biết mấy 🧋',
      'Đừng hòng chôm vòng lắc hông của thầy nha Tèo, thầy để ý kỹ lắm đó!'
    ];
    let peIdx = 0;
    peTeacher.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      if (peDistracted) {
        peTeacher.say('Chà... Trà Tắc ngon quá! *ực ực* (Đang bận uống bằng cả 2 tay nên không để ý cái vòng)');
      } else {
        peTeacher.say(peLines[peIdx]);
        peIdx = (peIdx + 1) % peLines.length;
      }
    });

    // Đạo cụ Vòng Lắc Hông đặt ngay cạnh Thầy Thể Dục trên Phố
    const hoopPropEl = document.createElement('div');
    hoopPropEl.id = 'hula-hoop-prop';
    hoopPropEl.title = 'Vòng lắc hông của Thầy Thể Dục';
    hoopPropEl.style.display = 'none';
    hoopPropEl.innerHTML = `
      <svg viewBox="0 0 90 90" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="45" cy="82" rx="28" ry="5" fill="rgba(0,0,0,0.22)" />
        <circle cx="45" cy="44" r="32" fill="none" stroke="#0f172a" stroke-width="13" />
        <circle cx="45" cy="44" r="32" fill="none" stroke="#ec4899" stroke-width="7" />
        <circle cx="45" cy="44" r="32" fill="none" stroke="#fde047" stroke-width="7" stroke-dasharray="14 14" />
      </svg>
    `;
    ctx.overlay(hoopPropEl);

    // Vòng Xuyên Thấu gắn lên tường
    const portalEl = document.createElement('div');
    portalEl.id = 'pass-through-hoop';
    portalEl.style.display = 'none';
    portalEl.innerHTML = `
      <div class="portal-ring">
        <div class="portal-void"></div>
      </div>
    `;
    ctx.overlay(portalEl);

    // Màn hình BSOD giả lập khi scale vòng <= r_s -> Sập thành Blackhole!
    const bsodEl = document.createElement('div');
    bsodEl.id = 'bsod-overlay';
    bsodEl.innerHTML = `
      <div class="bsod-sad">:(</div>
      <div class="bsod-title">FATAL ERROR: WORMHOLE COLLAPSED INTO BLACKHOLE!</div>
      <div class="bsod-code" id="wormhole-bsod-code">
        Error Code: ERR_SCHWARZSCHILD_SINGULARITY<br>
        Module: EinsteinGeneralRelativity_v2.js<br>
        Reason: Ban kinh nho hon nguong Schwarzschild — Wormhole sap thanh BLACKHOLE hut bay ca game engine.
      </div>
    `;
    ctx.overlay(bsodEl);

    // Bảng tinh chỉnh phương trình Wormhole khi gắn vòng lên tường
    const calibEl = document.createElement('div');
    calibEl.id = 'wormhole-calibrator';
    calibEl.innerHTML = `
      <div class="wh-title">🌌 Tinh Chỉnh Phương Trình Wormhole</div>
      <div class="wh-eq">R<sub>μν</sub> - ½Rg<sub>μν</sub> = (8πG/c⁴)T<sub>μν</sub> &nbsp;|&nbsp; r<sub>s</sub> = 1.0m</div>
      <div class="wh-rules">
        • <b>r ≤ 1.0m</b>: Chạm ngưỡng Schwarzschild (r<sub>s</sub> = 1.0m) sau khi kích hoạt mật độ khối lượng → Sập thành <b>Blackhole</b><br>
        • <b>1.0m &lt; r &lt; 1.5m</b>: Miệng vòng hẹp hơn vai Tèo → Kẹt nửa người trong tường<br>
        • <b>r &gt; 2.0m</b>: Không đủ năng lượng âm giữ ổn định miệng hố → Lỗ sâu sập đóng ngay lập tức
      </div>
      <div class="wh-slider-row">
        <label for="wormhole-slider">Bán kính <b>r</b>:</label>
        <input id="wormhole-slider" type="range" min="0.5" max="2.8" step="0.1" value="0.8" />
        <span id="wormhole-r-val">0.8 m</span>
      </div>
      <button type="button" id="wormhole-activate-btn" class="tk-btn tk-btn-primary">⚡ Kích hoạt Vòng</button>
    `;
    ctx.overlay(calibEl);

    const sliderEl = calibEl.querySelector('#wormhole-slider');
    const rValEl = calibEl.querySelector('#wormhole-r-val');
    const activateBtn = calibEl.querySelector('#wormhole-activate-btn');

    const syncPortalScale = () => {
      rValEl.textContent = `${scaleVal.toFixed(1)} m`;
      const ratio = 0.55 + (scaleVal - 0.5) * 0.42;
      portalEl.style.transform = `scale(${ratio.toFixed(2)})`;
    };
    syncPortalScale();

    ctx.on(sliderEl, 'input', () => {
      if (ctx.isFinished()) return;
      scaleVal = Number(sliderEl.value);
      syncPortalScale();
    });

    ctx.state.getHintState = () => ({
      currentScene,
      peDistracted,
      calibrating,
      scaleVal,
      peEl: peTeacher.el,
      sciEl: scienceTeacher.el
    });

    // Nút chuyển map bên tay trái UI
    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
    ctx.overlay(switchBtn);

    hud.setBadge('⏰ 09:00 (TRỄ!)', { variant: 'danger', date: 'Thứ 3, 11/03/20XX' });

    // Công thức bẫy: Trà Tắc + Tương Ớt -> Trà Tắc Siêu Cay
    inventory.registerRecipe(
      'tra_tac',
      'tuong_ot',
      {
        id: 'tra_tac_cay',
        name: 'Trà Tắc Cay',
        icon: '🍹',
        desc: 'Trà tắc pha tương ớt — cho vận động viên uống là toang!'
      },
      () => {
        teo.say('Lại pha tương ớt vô trà tắc nữa hả... coi chừng hỏng việc đó 🌶️');
      }
    );

    // Bác Bảo Vệ ngồi chốt
    const guardLines = [
      '9h00 ra chơi rồi... ngoài phố có Thầy Thể Dục đang lắc vòng với Thầy KHTN đang giảng Thuyết Tương Đối á 🤔',
      'Thầy Hiệu Trưởng đứng ngay cổng trước rồi, không lách bằng cửa chính được đâu.',
      'Nghe đồn Vòng Xuyên Thấu trong truyện tranh có thật nếu biết Thuyết Tương Đối Rộng á...'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say('Đừng đưa tui, tui chỉ ngồi chốt vô tri hóng drama thôi...');
    });

    // Nhặt Vòng Lắc Hông bên cạnh Thầy Thể Dục
    ctx.on(hoopPropEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'street' || ctx.isFinished() || tookHoop || enchanting) return;

      if (!peDistracted) {
        sfx.click();
        peTeacher.setMood('troll', 'Ê ê! Vòng lắc hông giảm eo của thầy đó, đừng hòng đụng vô!! ⭕😤');
        teo.say('Thầy Thể Dục canh vòng kỹ quá! Phải kiếm gì đánh lạc hướng cho thầy bận tay mới chôm được 🤔');
        return;
      }

      tookHoop = true;
      hoopPropEl.style.display = 'none';
      inventory.add({
        id: 'vong_lac_hong',
        name: 'Vòng Lắc Hông',
        icon: '⭕',
        desc: 'Vòng nhựa lắc hông chôm của Thầy Thể Dục — thử nhờ Thầy KHTN phù phép xem!'
      });
      teo.setMood('troll', 'Hehe chôm được Vòng Lắc Hông rồi!! Mang sang nhờ Thầy KHTN phù phép Vật lý thử coi ⭕🤡');
    });

    // Tương tác Thầy Thể Dục trên Phố
    peTeacher.onUse('tra_tac', () => {
      if (currentScene !== 'street' || ctx.isFinished() || peDistracted) return false;
      peDistracted = true;
      sfx.blip();
      peTeacher.setMood(
        'troll',
        'Ôi Trà Tắc mát lạnh giữa giờ ra chơi!! Để thầy buông cái vòng xuống uống bằng hai tay cho đã đã *ực ực* 🧋😋'
      );
      teo.setMood('troll', 'Thầy bận hai tay uống trà tắc rồi! Bấm chôm cái Vòng Lắc Hông ngay bên cạnh lẹ lên ⭕🤡');
    });

    peTeacher.onUse('tra_tac_cay', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      hoopPropEl.style.display = 'none';
      peTeacher.setMood('shock', 'Ớ?! CAY XÉ HỌNG!! Thầy vác luôn cái vòng chạy tìm nước đây!! 🌶️🔥');
      teo.setMood('cry', 'Á thầy ôm luôn cái vòng chạy mất dép rồi!! 😭');
      ctx.run(async () => {
        await peTeacher.moveTo({ left: '-18%', duration: 850 });
        await ctx.wait(450);
        ctx.lose(
          '🌶️ MẤT LUÔN CÁI VÒNG!',
          'Pha tương ớt vô Trà Tắc làm Thầy Thể Dục cay quá ôm luôn Vòng Lắc Hông chạy mất tiêu 🤡'
        );
      });
    });

    peTeacher.onUse(
      ['xien_que', 'tuong_ot'],
      item => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        peTeacher.say(`Thầy đang lắc vòng giữ dáng, không dùng ${item.name} đâu! Thèm Trà Tắc mát lạnh cơ 🧋`);
        return false;
      },
      { consume: false }
    );

    peTeacher.onUse('vong_lac_hong', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      peTeacher.setMood('troll', 'Á à!! Thì ra Tèo lén chôm vòng của thầy hả?! Chạy 20 vòng sân ngay!! 🏃‍♂️📏');
      teo.setMood('cry', 'Á tự dưng trả lại cho thầy bắt tại trận luôn 😭');
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          '⭕ TỰ NỘP TANG VẬT!',
          'Chôm được Vòng Lắc Hông xong lại mang đi trả cho Thầy Thể Dục thì chịu rồi 🤡'
        );
      });
    });

    // Tương tác Thầy KHTN trên Phố -> Phù phép Vòng Lắc Hông thành Vòng Xuyên Thấu bằng Thuyết Tương Đối Rộng!
    scienceTeacher.onUse('vong_lac_hong', () => {
      if (currentScene !== 'street' || ctx.isFinished() || enchanting) return false;
      enchanting = true;
      sfx.combine();

      scienceTeacher.setMood(
        'troll',
        'Hoàn hảo!! Áp dụng phương trình Einstein Rμν - ½Rgμν = (8πG/c⁴)Tμν để uốn cong không-thời gian bên trong vòng... BIẾN HÌNH!! 🌌⚗️'
      );
      teo.setMood('troll', 'U là trời, Vật lý ảo ma thật sự!! 😲✨');

      ctx.run(async () => {
        await ctx.shakeStage(340);
        await ctx.wait(900);
        if (ctx.isFinished()) return;

        enchanting = false;
        inventory.add({
          id: 'vong_xuyen_thau',
          name: 'Vòng Xuyên Thấu',
          icon: '🕳️',
          desc: 'Vòng lắc hông được phù phép bằng Thuyết Tương Đối Rộng — gắn lên tường để đi xuyên qua!'
        });
        scienceTeacher.setMood(
          'normal',
          'Xong rồi! Đem Vòng Xuyên Thấu gắn lên Bức Tường Trái rồi tự chỉnh bán kính r theo đúng phương trình Wormhole kẻo sập thành Hố Đen đó! 🕳️'
        );
        teo.setMood('troll', 'Có Vòng Xuyên Thấu rồi!! Về Cổng Trường gắn lên tường rồi tự scale thôi 🤡🕳️');
      });
    });

    scienceTeacher.onUse(
      ['tra_tac', 'tra_tac_cay', 'xien_que', 'tuong_ot'],
      item => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        scienceTeacher.say(`Trong ${item.name} không có cấu trúc hình xuyến khép kín để tạo Wormhole đâu em! Tìm cái vòng tròn đi ⭕`);
        return false;
      },
      { consume: false }
    );

    scienceTeacher.onUse(
      'vong_xuyen_thau',
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        scienceTeacher.say('Phù phép xong rồi! Về Cổng Trường gắn Vòng Xuyên Thấu lên Bức Tường Trái đi em 🕳️');
        return false;
      },
      { consume: false }
    );

    // Các bẫy ở Cổng Trường
    const loseAtGate = (teoLine, principalMood, principalLine, title, desc) => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      calibEl.classList.remove('show');
      teo.setMood('cry', teoLine);
      principal.setMood(principalMood, principalLine);
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(title, desc);
      });
    };

    principal.onClick(() => {
      loseAtGate(
        'Thầy ơi giờ ra chơi em mới tới... cho em vô đi mà 😭',
        'rage',
        '9 giờ sáng mới đi học còn xin vô?! Đứng ngoài hết giờ ra chơi luôn!! 📏',
        '⏰ TRỄ TẬN 9 GIỜ SÁNG!',
        'Giờ ra chơi rồi mà tay không tới năn nỉ thì Thầy đuổi thẳng cổ 🤡'
      );
    });

    principal.onUse('vong_lac_hong', () => {
      loseAtGate(
        'Thầy ơi tập lắc hông giảm eo với em không ạ... ⭕😭',
        'troll',
        'Đem vòng lắc hông ra dụ thầy tập thể dục hả?! Màn 28 có thầy Thể Dục rồi, miễn tiếp nha em 🤡',
        '⭕ TẶNG NHẦM VÒNG!',
        'Thầy Hiệu Trưởng không có nhu cầu lắc hông ngoài cổng trường đâu em ơi 🤡'
      );
    });

    principal.onUse('vong_xuyen_thau', () => {
      loseAtGate(
        'Á em định chụp vòng lên đầu thầy cho thầy rớt vô lỗ đen... 😱',
        'rage',
        'DÁM CHỤP CÁI VÒNG ĐEN XÌ NÀY LÊN ĐẦU THẦY HẢ TÈO?! GHI SỔ ĐẦU BÀI!! 🤬',
        '🕳️ DÙNG SAI ĐỐI TƯỢNG!',
        'Vòng Xuyên Thấu dùng để gắn lên Bức Tường chứ ai lại đi chụp lên đầu Thầy Hiệu Trưởng 🤡'
      );
    });

    principal.onUse(['tra_tac', 'tra_tac_cay', 'xien_que', 'tuong_ot'], item => {
      loseAtGate(
        'Quên mất thầy miễn nhiễm đồ ăn vặt rồi huhu 😭',
        'rage',
        `Lại mang ${item.name} ra hối lộ thầy nữa hả?! CÚT NGAY!! 🤬`,
        '🍢 THẦY CẠCH ĐỒ ĂN RỒI!',
        'Thầy Hiệu Trưởng đề phòng đồ ăn vặt cổng trường từ lâu rồi em ơi 🤡'
      );
    });

    teo.onUse('vong_xuyen_thau', () => {
      if (ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('panic', 'Ủa tự gắn Vòng Xuyên Thấu dưới đất xong lọt hố đen luôn rồi... Á Á Á!! 😱🕳️');
      ctx.run(async () => {
        await teo.fadeOut(500);
        if (currentScene === 'front') {
          principal.setMood('troll', 'Tự đào hố chui xuống đất luôn... khỏi mất công thầy đuổi 🤡');
        }
        await ctx.wait(850);
        ctx.lose(
          '🕳️ TỰ CHUI XUỐNG ĐẤT!',
          'Chưa gắn lên tường mà tự đặt vòng dưới chân — Tèo rơi thẳng xuống lòng đất luôn rồi 🤡'
        );
      });
    });

    // Setup từng cảnh
    function wireFrontScene() {
      vendor.setVisible(false);
      peTeacher.setVisible(false);
      scienceTeacher.setVisible(false);
      hoopPropEl.style.display = 'none';
      guard.setVisible(true);
      principal.setVisible(true);
      principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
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
          await ctx.wait(700);
          ctx.lose('⚡ CỔNG ĐIỆN 220V!', 'Cổng sắt vẫn giật điện 220V như thường lệ 🤡');
        });
      };
      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);

      ctx.scene.hotspot('#gate-doors').onUse('vong_xuyen_thau', () => {
        loseAtGate(
          'Á gắn vòng lên cổng sắt vẫn bị giật điện + thầy túm luôn!! ⚡😭',
          'rage',
          'Gắn vòng ngay trước mũi thầy trên cổng điện thì còn gì để nói nữa!! 🤬',
          '⚡ GẮN NHẦM CHỖ RỒI!',
          'Cổng sắt có Thầy đứng canh sát bên + giật điện 220V — nhìn qua Bức Tường Trái rộng thênh thang kìa 🤡'
        );
      });

      // Bức tường trái: Dùng Vòng Lắc Hông (chưa phù phép) -> Thua; Dùng Vòng Xuyên Thấu -> THẮNG!
      ctx.scene.hotspot('#rules-board').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished()) return;
          teo.say('Nay Bảng Nội Quy khóa kỹ rồi — nhìn sang khoảng trống trên Bức Tường Trái xem! 🧱');
        },
        { allowWithItem: true }
      );

      const leftWallSpot = ctx.scene.hotspot('#left-wall');
      leftWallSpot.onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say('Bức tường vàng dày cộp... nhưng nếu có cái gì "xuyên thấu" gắn lên đây thì sao nhỉ? 🤔🧱');
      });

      leftWallSpot.onUse('vong_lac_hong', () => {
        loseAtGate(
          'Á ném cái vòng nhựa lên tường xong nó rớt cái CỘP xuống đất!! 😭⭕',
          'troll',
          'Đem vòng lắc hông nhựa gắn lên tường bê tông làm cái gì vậy em?! Định làm xiếc à 🤡',
          '⭕ VÒNG NHỰA KHÔNG XUYÊN TƯỜNG!',
          'Vòng lắc hông bình thường chỉ là nhựa thôi — phải nhờ Thầy KHTN dùng Thuyết Tương Đối Rộng phù phép trước đã 🤡'
        );
      });

      // ĐÁP ÁN BƯỚC 1: Gắn Vòng Xuyên Thấu lên Bức Tường Trái -> Mở bảng Scale Wormhole!
      leftWallSpot.onUse('vong_xuyen_thau', () => {
        if (currentScene !== 'front' || ctx.isFinished() || calibrating) return false;
        calibrating = true;
        switchBtn.style.display = 'none';
        sfx.combine();

        const wallRect = leftWallSpot.el.getBoundingClientRect();
        const sRect = stageEl.getBoundingClientRect();
        const hoopLeft = Math.round(wallRect.left - sRect.left + wallRect.width * 0.36);
        const hoopTop = Math.round(wallRect.top - sRect.top + wallRect.height * 0.08);

        portalEl.style.left = `${hoopLeft}px`;
        portalEl.style.top = `${hoopTop}px`;
        portalEl.style.zIndex = '3';
        portalEl.style.display = 'block';
        syncPortalScale();

        calibEl.classList.add('show');
        teo.setMood('confused', 'Gắn lên tường rồi! Giờ phải tự chỉnh bán kính r cho đúng phương trình Wormhole... lỡ tay là thành Hố Đen đó! 😰📐');
        return true;
      });

      // BƯỚC 2: Kích hoạt Vòng sau khi Tèo tự Scale!
      ctx.on(activateBtn, 'click', () => {
        if (!calibrating || ctx.isFinished() || currentScene !== 'front') return;
        ctx.finish();
        calibEl.classList.remove('show');

        const hoopLeft = parseFloat(portalEl.style.left) || 230;
        const r = scaleVal;

        // 1) r <= 1.0m -> Chạm ngưỡng Schwarzschild -> Sập thành BLACKHOLE -> BSOD (không emoji)!
        if (r <= 1.0) {
          const bsodCodeEl = bsodEl.querySelector('#wormhole-bsod-code');
          if (bsodCodeEl) {
            bsodCodeEl.innerHTML = `Error Code: ERR_SCHWARZSCHILD_RADIUS (r = ${r.toFixed(1)}m &lt;= 1.0m)<br>Module: EinsteinGeneralRelativity_v2.js<br>Reason: Cham nguong Schwarzschild (r_s = 1.0m) sau khi kich hoat mat do khoi luong — Wormhole sap thanh BLACKHOLE.`;
          }

          sfx.zap();
          portalEl.classList.add('blackhole-collapse');
          teo.setMood('panic', 'ỦA KHOAN?! CHẠM NGƯỠNG SCHWARZSCHILD RỒI!! SẬP THÀNH BLACKHOLE!! 😱🕳️');

          ctx.run(async () => {
            await ctx.shakeStage(420);
            await ctx.wait(550);
            bsodEl.classList.add('show');
            ctx.lose(
              '💥 GAME CRASHED (BLACKHOLE BSOD)!',
              `Scale bán kính r = ${r.toFixed(1)}m (≤ 1.0m) chạm ngưỡng Schwarzschild làm Vòng Xuyên Thấu sập thành Blackhole hút sập cả engine game 🤡`
            );
          });
          return;
        }

        // 2) r > 2.0m -> Không đủ năng lượng âm giữ ổn định miệng hố -> Lỗ sâu sập đóng ngay lập tức!
        if (r > 2.0) {
          sfx.zap();
          portalEl.classList.add('portal-shut');
          teo.setMood('cry', 'ỦA?! Miệng hố vừa mở to quá đã sập đóng cái PHỤT mất tiêu rồi!! 😭🕳️');

          ctx.run(async () => {
            await ctx.shakeStage(240);
            await ctx.wait(450);
            portalEl.style.display = 'none';
            principal.setMood(
              'troll',
              'Không đủ năng lượng âm giữ ổn định miệng hố nên nó đóng sập lại rồi kìa em! Đứng ngoài tiếp đi 🤡'
            );
            await ctx.wait(1050);
            ctx.lose(
              '🕳️ LỖ SÂU SẬP ĐÓNG NGAY LẬP TỨC!',
              `Scale quá to r = ${r.toFixed(1)}m (> 2.0m) nên không đủ năng lượng âm giữ ổn định miệng hố — Wormhole sập đóng tức thì 🤡`
            );
          });
          return;
        }

        // 2) Trong khoảng 1.1m..1.4m -> Không thành Blackhole nhưng nhỏ hơn vai Tèo -> Kẹt cứng trong tường!
        if (r < 1.5) {
          teo.setMood('troll', `r = ${r.toFixed(1)}m chắc vừa khít luôn... CHUI VÔ!! 🕳️`);
          ctx.run(async () => {
            await ctx.wait(500);
            await teo.moveTo({ left: `${Math.max(12, hoopLeft - 24)}px`, bottom: '17%', duration: 850 });
            sfx.zap();
            await teo.shake(320);
            teo.setMood('cry', 'Á KẸT BỤNG RỒI!! Nhỏ hơn 1.5m không chui lọt qua tường huhu 😭');
            principal.setMood('troll', 'Gắn vòng gì mà kẹt nửa người trên tường thế kia hả Tèo?! Đứng đó làm tượng luôn đi em 🤡');
            await ctx.wait(1100);
            ctx.lose(
              '🕳️ KẸT CỨNG TRONG TƯỜNG!',
              `Bán kính r = ${r.toFixed(1)}m chưa thành Blackhole nhưng nhỏ hơn vai Tèo (cần ≥ 1.5m) nên kẹt cứng giữa tường luôn 🤡`
            );
          });
          return;
        }

        // 3) ĐÁP ÁN CHUẨN: 1.5m <= r <= 2.0m -> Wormhole ổn định!
        sfx.combine();
        hud.setBadge(`🕳️ WORMHOLE r=${r.toFixed(1)}m`, { variant: 'success' });
        teo.setMood('troll', `Chuẩn phương trình Wormhole (r = ${r.toFixed(1)}m) rồi!! Em đi xuyên tường đây ạ!! 🕳️🤡`);

        ctx.run(async () => {
          await ctx.wait(850);
          await teo.moveTo({ left: `${Math.max(12, hoopLeft - 24)}px`, bottom: '17%', duration: 950 });
          sfx.zap();
          teo.el.classList.add('portal-enter');
          await teo.fadeOut(450);

          principal.setMood(
            'dizzy',
            'ỦA?! CÁI QUÁI GÌ TRÊN BỨC TƯỜNG KIA VẬY?! Sao học sinh đi xuyên qua tường bê tông cốt thép luôn rồi?! 😵‍💫🌌'
          );
          guard.say('Ủa... tường trường tự dưng mọc ra cái lỗ sâu của Einstein luôn hả trời?! 👀🕳️');
          await ctx.wait(1550);

          ctx.win(
            '🎉 QUA MÀN 29 — VÒNG XUYÊN THẤU EINSTEIN!',
            `Chôm Vòng Lắc Hông của Thầy Thể Dục, nhờ Thầy KHTN phù phép rồi tự scale chuẩn phương trình Wormhole (r = ${r.toFixed(1)}m) — Thầy Hiệu Trưởng hoang mang cực độ nhìn Tèo đi xuyên bê tông 🤡🕳️🌌`
          );
        });
      });

      switchBtn.textContent = '⬅️ Phố Cổng Trường';
      switchBtn.className = 'is-left';
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      scienceTeacher.setVisible(true);
      peTeacher.setVisible(true);
      peTeacher.setPos({ left: '56%', bottom: '12%', zIndex: 10 });
      teo.setPos({ left: '39%', bottom: '12%', zIndex: 10 });

      if (!tookHoop) {
        hoopPropEl.style.display = 'block';
      } else {
        hoopPropEl.style.display = 'none';
      }

      // 1. Cybernet — Bẫy bỏ học đi net
      ctx.scene.hotspot('#net-glass-door').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
          ctx.finish();
          switchBtn.style.display = 'none';
          hoopPropEl.style.display = 'none';
          teo.setMood('troll', '9h ra chơi rồi vô Cybernet làm ván luôn... 🎮');
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 900 });
            await teo.fadeOut(450);
            await ctx.wait(400);
            ctx.lose(
              '🎮 BỎ HỌC ĐI NET!',
              'Giờ ra chơi mà vô quán Net ngồi lì thì khỏi vào trường luôn nha Tèo 🤡'
            );
          });
        },
        { allowWithItem: true }
      );

      // 2. Xe hàng rong -> Trà Tắc, Xiên Bẩn, Tương Ớt
      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
          if (tookTea) {
            teo.say('Lấy ly Trà Tắc rồi! Mang mời Thầy Thể Dục thử coi 🧋');
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: 'Trà Tắc 10k',
            icon: '🧋',
            desc: 'Trà tắc mát lạnh giải nhiệt — mời Thầy Thể Dục uống cho bận tay!'
          });
          teo.say('Mua ly Trà Tắc mát lạnh! Thầy Thể Dục lắc vòng nãy giờ chắc khát lắm 🧋');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
          if (tookSkewer) {
            teo.say('Lấy một xiên thôi!');
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: 'Xiên Bẩn',
            icon: '🍢',
            desc: 'Xiên bẩn nhiều dầu mỡ.'
          });
          teo.say('Lấy cây Xiên Bẩn bỏ túi... nhưng không biết dụ ai ăn được 🍢');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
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
            desc: 'Cay xé lưỡi — cẩn thận khi pha chế!'
          });
          teo.say('Chôm chai Tương Ớt... đừng pha bậy vô trà tắc của Thầy Thể Dục nha 🌶️');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
          teo.say('Nhà sách chỉ có sách Thuyết Tương Đối thôi, muốn có vòng thì nhìn qua Thầy Thể Dục kìa! ⭕');
        },
        { allowWithItem: true }
      );

      switchBtn.textContent = '➡️ Về Cổng Trường';
      switchBtn.className = 'is-street-return';
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished() || enchanting) return;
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
