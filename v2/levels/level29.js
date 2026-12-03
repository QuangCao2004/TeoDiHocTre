export const level29 = {
  id: 'level_29',
  category: 'academic',
  title: {
    vi: 'Màn 29: Vòng Xuyên Thấu Einstein',
    en: 'Level 29: Einstein\'s Pass-Through Hoop'
  },
  hint: {
    vi: '9h00 giờ ra chơi rồi mà Thầy vẫn chặn cổng! Kiếm gì tròn tròn nhờ Thầy KHTN phù phép thử xem? ⚗️🕳️',
    en: '9:00 AM recess already and The Principal\'s still blocking the gate! Find something round for the Science Teacher to enchant? ⚗️🕳️'
  },
  hints: [
    {
      vi: 'Sang "⬅️ Phố Cổng Trường": Thầy Thể Dục đang giữ cái Vòng Lắc Hông (⭕), nhưng bấm lấy thẳng là bị thầy cản ngay! Hãy lấy Trà Tắc (#kumquat-tea) mời thầy uống để đánh lạc hướng rồi chôm vòng.',
      en: 'Go to "⬅️ School Street": the PE Teacher is guarding his Hula Hoop (⭕)—clicking it directly won\'t work! Grab Kumquat Tea (#kumquat-tea) to keep his hands busy, then swipe the hoop.'
    },
    {
      vi: 'Đưa Vòng Lắc Hông cho Thầy KHTN phù phép thành "🕳️ Vòng Xuyên Thấu", rồi về Cổng Trường gắn lên Bức Tường Trái (#left-wall). Gắn xong nhớ đọc kỹ điều kiện phương trình Wormhole để scale bán kính r cho chuẩn (nhỏ quá thành Blackhole sập game, to quá lại sập đóng ngay)!',
      en: 'Give the Hula Hoop to the Science Teacher to enchant into a "🕳️ Pass-Through Hoop", then attach it to the Left Wall (#left-wall) at the School Gate. Read the Wormhole equation conditions carefully before scaling radius r (too small collapses into a Blackhole, too big collapses shut)!'
    },
    {
      text: {
        vi: '1) Sang Phố: lấy Trà Tắc (#kumquat-tea) đưa Thầy Thể Dục, rồi chôm Vòng Lắc Hông (#hula-hoop-prop).\n2) Đưa Vòng Lắc Hông cho Thầy KHTN để phù phép thành Vòng Xuyên Thấu.\n3) Về Cổng Trường gắn Vòng Xuyên Thấu lên Bức Tường Trái (#left-wall).\n4) Kéo thanh bán kính r vào khoảng Wormhole ổn định (1.5m – 2.0m) rồi bấm "⚡ Kích hoạt Vòng"!',
        en: '1) On the Street: give Kumquat Tea (#kumquat-tea) to the PE Teacher, then swipe the Hula Hoop (#hula-hoop-prop).\n2) Give the Hula Hoop to the Science Teacher to enchant it into a Pass-Through Hoop.\n3) Back at the Gate: attach the Pass-Through Hoop onto the Left Wall (#left-wall).\n4) Slide radius r into the stable Wormhole zone (1.5m – 2.0m) and click "⚡ Activate Hoop"!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.calibrating) {
          if (s.scaleVal >= 1.5 && s.scaleVal <= 2.0) {
            return [{ el: '#wormhole-activate-btn', label: ctx.L('4️⃣ Kích hoạt Wormhole!', '4️⃣ Activate Wormhole!') }];
          }
          return [{ el: '#wormhole-slider', label: ctx.L('4️⃣ Kéo r về 1.5m - 2.0m!', '4️⃣ Set r to 1.5m - 2.0m!') }];
        }

        if (!inv.has('vong_xuyen_thau')) {
          if (!inv.has('vong_lac_hong')) {
            if (!s.peDistracted) {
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

            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Sang Phố lấy Vòng', '2️⃣ Go grab the Hoop') }];
            }
            return [{ el: '#hula-hoop-prop', label: ctx.L('2️⃣ Chôm Vòng Lắc Hông!', '2️⃣ Swipe the Hula Hoop!') }];
          }

          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Sang Phố gặp Thầy KHTN', '3️⃣ Go see Science Teacher') }];
          }
          if (inv.getSelected()?.id !== 'vong_lac_hong') {
            return [{ selector: '.tk-inv-slot[data-item-id="vong_lac_hong"]', label: ctx.L('3️⃣ Chọn Vòng Lắc Hông', '3️⃣ Select Hula Hoop') }];
          }
          return [{ el: s.sciEl, label: ctx.L('3️⃣ Nhờ Thầy KHTN phù phép!', '3️⃣ Enchant with Science!') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Về Cổng Trường', '4️⃣ Back to School Gate') }];
        }
        if (inv.getSelected()?.id !== 'vong_xuyen_thau') {
          return [{ selector: '.tk-inv-slot[data-item-id="vong_xuyen_thau"]', label: ctx.L('4️⃣ Chọn Vòng Xuyên Thấu', '4️⃣ Select Pass-Through Hoop') }];
        }
        return [{ el: '#left-wall', label: ctx.L('4️⃣ Gắn lên Bức Tường Trái!', '4️⃣ Attach to Left Wall!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '9h00 ra chơi rồi... ngoài phố có Thầy Thể Dục đang lắc vòng với Thầy KHTN đang giảng Thuyết Tương Đối á 🤔',
        en: '9:00 recess already... PE Teacher\'s hula-hooping outside while the Science Teacher lectures on General Relativity 🤔'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Tới tận 9h00 giờ ra chơi mới lết tới trường... Thầy chặn cứng ngắc luôn rồi! 😰',
        en: 'Dragged myself to school at 9:00 AM recess... and The Principal is blocking the gate solid! 😰'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '9 giờ sáng rồi mới đi học hả Tèo?! Đứng ngoài đó hết tiết luôn cho thầy!! 📏',
        en: 'Showing up at 9 AM, Tèo?! Stand outside for the rest of class!! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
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
      L('Giờ ra chơi 9h rồi mà vắng hoe... cô bán xiên bẩn vô tri thôi nha con 🍢', '9 AM recess and it\'s dead quiet... I\'m just a clueless skewer vendor, kiddo 🍢'),
      L('Thầy Thể Dục nãy giờ lắc vòng mệt phờ râu đang thèm Trà Tắc kìa 🧋', 'PE Teacher\'s exhausted from hula-hooping—he\'s craving Kumquat Tea 🧋'),
      L('Còn ông Thầy KHTN bên kia nãy giờ cứ lẩm bẩm "bẻ cong không-thời gian"... nghe sợ ghê 🌌', 'And that Science Teacher over there keeps muttering "bending spacetime"... kinda creepy 🌌')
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
      vendor.say(L('Đừng đưa cô cái đó, cô chỉ đứng bán xiên que vô tri thôi...', 'Don\'t hand me that, I\'m just a clueless street skewer vendor...'));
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
      L('Theo Thuyết Tương Đối Rộng của Einstein, khối lượng và năng lượng có thể bẻ cong không-thời gian! 🌌', 'According to Einstein\'s General Relativity, mass and energy can warp spacetime! 🌌'),
      L('Nếu bẻ cong đủ mạnh bên trong một hình tròn, hai mặt bức tường sẽ nối liền thành Lỗ Sâu (Wormhole) đi xuyên qua được đó! 🕳️', 'Curve spacetime hard enough inside a closed loop, and two sides of a wall connect into a traversable Wormhole! 🕳️'),
      L('Kiếm vật gì hình tròn khép kín đưa thầy đi, thầy thử phù phép Vật lý cho mà xem! ⚗️🧲', 'Bring me something circular and closed—watch me enchant it with pure Physics! ⚗️🧲')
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
      L('9h00 giờ ra chơi rồi, lắc vòng tập eo sương sương cho khỏe người! ⭕💪', '9:00 AM recess—doing a little hula-hoop core workout! ⭕💪'),
      L('Khát nước quá trời... giá có ly Trà Tắc mát lạnh tu bằng 2 tay cho đã thì hay biết mấy 🧋', 'So parched... would love a cold Kumquat Tea to guzzle down with both hands 🧋'),
      L('Đừng hòng chôm vòng lắc hông của thầy nha Tèo, thầy để ý kỹ lắm đó!', 'Don\'t even think about swiping my hula hoop, Tèo—I\'m watching it like a hawk!')
    ];
    let peIdx = 0;
    peTeacher.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished()) return;
      if (peDistracted) {
        peTeacher.say(L('Chà... Trà Tắc ngon quá! *ực ực* (Đang bận uống bằng cả 2 tay nên không để ý cái vòng)', 'Mmm... delicious Kumquat Tea! *gulp gulp* (Too busy holding the cup with both hands to watch the hoop)'));
      } else {
        peTeacher.say(peLines[peIdx]);
        peIdx = (peIdx + 1) % peLines.length;
      }
    });

    // Đạo cụ Vòng Lắc Hông đặt ngay cạnh Thầy Thể Dục trên Phố
    const hoopPropEl = document.createElement('div');
    hoopPropEl.id = 'hula-hoop-prop';
    hoopPropEl.title = L('Vòng lắc hông của Thầy Thể Dục', "PE Teacher's hula hoop");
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
        ${L('Reason: Ban kinh nho hon nguong Schwarzschild — Wormhole sap thanh BLACKHOLE hut bay ca game engine.', 'Reason: Radius below Schwarzschild threshold — Wormhole collapsed into a BLACKHOLE and devoured the entire game engine.')}
      </div>
    `;
    ctx.overlay(bsodEl);

    // Bảng tinh chỉnh phương trình Wormhole khi gắn vòng lên tường
    const calibEl = document.createElement('div');
    calibEl.id = 'wormhole-calibrator';
    calibEl.innerHTML = `
      <div class="wh-title">${L('🌌 Tinh Chỉnh Phương Trình Wormhole', '🌌 Calibrate Wormhole Equation')}</div>
      <div class="wh-eq">R<sub>μν</sub> - ½Rg<sub>μν</sub> = (8πG/c⁴)T<sub>μν</sub> &nbsp;|&nbsp; r<sub>s</sub> = 1.0m</div>
      <div class="wh-rules">
        ${L('• <b>r ≤ 1.0m</b>: Chạm ngưỡng Schwarzschild (r<sub>s</sub> = 1.0m) sau khi kích hoạt mật độ khối lượng → Sập thành <b>Blackhole</b><br>• <b>1.0m &lt; r &lt; 1.5m</b>: Miệng vòng hẹp hơn vai Tèo → Kẹt nửa người trong tường<br>• <b>r &gt; 2.0m</b>: Không đủ năng lượng âm giữ ổn định miệng hố → Lỗ sâu sập đóng ngay lập tức', '• <b>r ≤ 1.0m</b>: Hits Schwarzschild radius (r<sub>s</sub> = 1.0m) after mass-density activation → Collapses into a <b>Blackhole</b><br>• <b>1.0m &lt; r &lt; 1.5m</b>: Narrower than Tèo\'s shoulders → Stuck halfway in the wall<br>• <b>r &gt; 2.0m</b>: Insufficient negative energy to stabilize aperture → Wormhole collapses shut instantly')}
      </div>
      <div class="wh-slider-row">
        <label for="wormhole-slider">${L('Bán kính <b>r</b>:', 'Radius <b>r</b>:')}</label>
        <input id="wormhole-slider" type="range" min="0.5" max="2.8" step="0.1" value="0.8" />
        <span id="wormhole-r-val">0.8 m</span>
      </div>
      <button type="button" id="wormhole-activate-btn" class="tk-btn tk-btn-primary">${L('⚡ Kích hoạt Vòng', '⚡ Activate Hoop')}</button>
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
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    hud.setBadge(L('⏰ 09:00 (TRỄ!)', '⏰ 09:00 (LATE!)'), { variant: 'danger', date: L('Thứ 3, 11/03/20XX', 'Tue, 11/03/20XX') });

    // Công thức bẫy: Trà Tắc + Tương Ớt -> Trà Tắc Siêu Cay
    inventory.registerRecipe(
      'tra_tac',
      'tuong_ot',
      {
        id: 'tra_tac_cay',
        name: L('Trà Tắc Cay', 'Spicy Kumquat Tea'),
        icon: '🍹',
        desc: L('Trà tắc pha tương ớt — cho vận động viên uống là toang!', 'Kumquat tea spiked with chili sauce — guaranteed disaster for an athlete!')
      },
      () => {
        teo.say(L('Lại pha tương ớt vô trà tắc nữa hả... coi chừng hỏng việc đó 🌶️', 'Spiking kumquat tea with chili again... careful it doesn\'t ruin everything 🌶️'));
      }
    );

    // Bác Bảo Vệ ngồi chốt
    const guardLines = [
      L('9h00 ra chơi rồi... ngoài phố có Thầy Thể Dục đang lắc vòng với Thầy KHTN đang giảng Thuyết Tương Đối á 🤔', '9:00 recess already... PE Teacher\'s hula-hooping outside while the Science Teacher lectures on General Relativity 🤔'),
      L('Thầy Hiệu Trưởng đứng ngay cổng trước rồi, không lách bằng cửa chính được đâu.', 'The Principal is guarding the front gate—no sneaking through the main door.'),
      L('Nghe đồn Vòng Xuyên Thấu trong truyện tranh có thật nếu biết Thuyết Tương Đối Rộng á...', 'Heard manga Pass-Through Hoops are actually real if you know General Relativity...')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(L('Đừng đưa tui, tui chỉ ngồi chốt vô tri hóng drama thôi...', 'Don\'t give that to me, I\'m just sitting here cluelessly waiting for drama...'));
    });

    // Nhặt Vòng Lắc Hông bên cạnh Thầy Thể Dục
    ctx.on(hoopPropEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'street' || ctx.isFinished() || tookHoop || enchanting) return;

      if (!peDistracted) {
        sfx.click();
        peTeacher.setMood('troll', L('Ê ê! Vòng lắc hông giảm eo của thầy đó, đừng hòng đụng vô!! ⭕😤', 'Hey! That\'s my waist-slimming hula hoop—hands off!! ⭕😤'));
        teo.say(L('Thầy Thể Dục canh vòng kỹ quá! Phải kiếm gì đánh lạc hướng cho thầy bận tay mới chôm được 🤔', 'He\'s watching his hoop closely! Need something to keep both his hands busy so I can swipe it 🤔'));
        return;
      }

      tookHoop = true;
      hoopPropEl.style.display = 'none';
      inventory.add({
        id: 'vong_lac_hong',
        name: L('Vòng Lắc Hông', 'Hula Hoop'),
        icon: '⭕',
        desc: L('Vòng nhựa lắc hông chôm của Thầy Thể Dục — thử nhờ Thầy KHTN phù phép xem!', 'Plastic hula hoop swiped from the PE Teacher — ask the Science Teacher to enchant it!')
      });
      teo.setMood('troll', L('Hehe chôm được Vòng Lắc Hông rồi!! Mang sang nhờ Thầy KHTN phù phép Vật lý thử coi ⭕🤡', 'Hehe swiped the Hula Hoop!! Let\'s take it to the Science Teacher for some physics magic ⭕🤡'));
    });

    // Tương tác Thầy Thể Dục trên Phố
    peTeacher.onUse('tra_tac', () => {
      if (currentScene !== 'street' || ctx.isFinished() || peDistracted) return false;
      peDistracted = true;
      sfx.blip();
      peTeacher.setMood(
        'troll',
        L('Ôi Trà Tắc mát lạnh giữa giờ ra chơi!! Để thầy buông cái vòng xuống uống bằng hai tay cho đã đã *ực ực* 🧋😋', 'Ice-cold Kumquat Tea at recess!! Let me put the hoop down and chug this with both hands *gulp gulp* 🧋😋')
      );
      teo.setMood('troll', L('Thầy bận hai tay uống trà tắc rồi! Bấm chôm cái Vòng Lắc Hông ngay bên cạnh lẹ lên ⭕🤡', 'Both his hands are busy drinking tea! Grab the Hula Hoop right next to him fast ⭕🤡'));
    });

    peTeacher.onUse('tra_tac_cay', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      hoopPropEl.style.display = 'none';
      peTeacher.setMood('shock', L('Ớ?! CAY XÉ HỌNG!! Thầy vác luôn cái vòng chạy tìm nước đây!! 🌶️🔥', 'ACK?! SCORCHING HOT!! Grabbing my hoop and sprinting for water!! 🌶️🔥'));
      teo.setMood('cry', L('Á thầy ôm luôn cái vòng chạy mất dép rồi!! 😭', 'Oh no, he grabbed the hoop and ran off with it!! 😭'));
      ctx.run(async () => {
        await peTeacher.moveTo({ left: '-18%', duration: 850 });
        await ctx.wait(450);
        ctx.lose(
          L('🌶️ MẤT LUÔN CÁI VÒNG!', '🌶️ LOST THE HOOP TOO!'),
          L('Pha tương ớt vô Trà Tắc làm Thầy Thể Dục cay quá ôm luôn Vòng Lắc Hông chạy mất tiêu 🤡', 'Spiking Kumquat Tea with chili made the PE Teacher sprint away with his Hula Hoop 🤡')
        );
      });
    });

    peTeacher.onUse(
      ['xien_que', 'tuong_ot'],
      item => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        peTeacher.say(L(`Thầy đang lắc vòng giữ dáng, không dùng ${item.name} đâu! Thèm Trà Tắc mát lạnh cơ 🧋`, `Keeping fit with my hula hoop—no ${item.name}! Craving icy Kumquat Tea though 🧋`));
        return false;
      },
      { consume: false }
    );

    peTeacher.onUse('vong_lac_hong', () => {
      if (currentScene !== 'street' || ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      peTeacher.setMood('troll', L('Á à!! Thì ra Tèo lén chôm vòng của thầy hả?! Chạy 20 vòng sân ngay!! 🏃‍♂️📏', 'Aha!! So YOU stole my hula hoop?! 20 laps around the yard, NOW!! 🏃‍♂️📏'));
      teo.setMood('cry', L('Á tự dưng trả lại cho thầy bắt tại trận luôn 😭', 'Oops, literally handed the stolen goods right back to him 😭'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('⭕ TỰ NỘP TANG VẬT!', '⭕ RETURNED THE EVIDENCE!'),
          L('Chôm được Vòng Lắc Hông xong lại mang đi trả cho Thầy Thể Dục thì chịu rồi 🤡', 'Stealing the Hula Hoop just to hand it right back to the PE Teacher—genius move 🤡')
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
        L('Hoàn hảo!! Áp dụng phương trình Einstein Rμν - ½Rgμν = (8πG/c⁴)Tμν để uốn cong không-thời gian bên trong vòng... BIẾN HÌNH!! 🌌⚗️', 'Perfection!! Applying Einstein\'s field equations Rμν - ½Rgμν = (8πG/c⁴)Tμν to curve spacetime inside the loop... TRANSFORM!! 🌌⚗️')
      );
      teo.setMood('troll', L('U là trời, Vật lý ảo ma thật sự!! 😲✨', 'Whoa, Physics is basically dark magic!! 😲✨'));

      ctx.run(async () => {
        await ctx.shakeStage(340);
        await ctx.wait(900);
        if (ctx.isFinished()) return;

        enchanting = false;
        inventory.add({
          id: 'vong_xuyen_thau',
          name: L('Vòng Xuyên Thấu', 'Pass-Through Hoop'),
          icon: '🕳️',
          desc: L('Vòng lắc hông được phù phép bằng Thuyết Tương Đối Rộng — gắn lên tường để đi xuyên qua!', 'Hula hoop enchanted with General Relativity — stick it on a wall to walk right through!')
        });
        scienceTeacher.setMood(
          'normal',
          L('Xong rồi! Đem Vòng Xuyên Thấu gắn lên Bức Tường Trái rồi tự chỉnh bán kính r theo đúng phương trình Wormhole kẻo sập thành Hố Đen đó! 🕳️', 'Done! Stick the Pass-Through Hoop on the Left Wall and calibrate radius r carefully so it doesn\'t collapse into a Blackhole! 🕳️')
        );
        teo.setMood('troll', L('Có Vòng Xuyên Thấu rồi!! Về Cổng Trường gắn lên tường rồi tự scale thôi 🤡🕳️', 'Got the Pass-Through Hoop!! Back to the Gate to stick it on the wall and calibrate it 🤡🕳️'));
      });
    });

    scienceTeacher.onUse(
      ['tra_tac', 'tra_tac_cay', 'xien_que', 'tuong_ot'],
      item => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        scienceTeacher.say(L(`Trong ${item.name} không có cấu trúc hình xuyến khép kín để tạo Wormhole đâu em! Tìm cái vòng tròn đi ⭕`, `${item.name} lacks a closed toroidal topology to stabilize a Wormhole! Find something circular ⭕`));
        return false;
      },
      { consume: false }
    );

    scienceTeacher.onUse(
      'vong_xuyen_thau',
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return false;
        scienceTeacher.say(L('Phù phép xong rồi! Về Cổng Trường gắn Vòng Xuyên Thấu lên Bức Tường Trái đi em 🕳️', 'Enchantment complete! Head back to the Gate and attach the Pass-Through Hoop to the Left Wall 🕳️'));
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
        L('Thầy ơi giờ ra chơi em mới tới... cho em vô đi mà 😭', 'Sir, I only missed morning classes... let me in for recess 😭'),
        'rage',
        L('9 giờ sáng mới đi học còn xin vô?! Đứng ngoài hết giờ ra chơi luôn!! 📏', 'Showing up at 9 AM and begging?! Stand outside through recess too!! 📏'),
        L('⏰ TRỄ TẬN 9 GIỜ SÁNG!', '⏰ SHOWED UP AT 9 AM!'),
        L('Giờ ra chơi rồi mà tay không tới năn nỉ thì Thầy đuổi thẳng cổ 🤡', 'Showing up empty-handed at recess gets you booted straight out 🤡')
      );
    });

    principal.onUse('vong_lac_hong', () => {
      loseAtGate(
        L('Thầy ơi tập lắc hông giảm eo với em không ạ... ⭕😭', 'Sir, wanna do some waist-slimming hula hoops with me... ⭕😭'),
        'troll',
        L('Đem vòng lắc hông ra dụ thầy tập thể dục hả?! Màn 28 có thầy Thể Dục rồi, miễn tiếp nha em 🤡', 'Trying to distract me with exercise?! We already did that in Level 28 with the PE Teacher 🤡'),
        L('⭕ TẶNG NHẦM VÒNG!', '⭕ WRONG HOOP TARGET!'),
        L('Thầy Hiệu Trưởng không có nhu cầu lắc hông ngoài cổng trường đâu em ơi 🤡', 'The Principal has zero interest in hula-hooping at the front gate 🤡')
      );
    });

    principal.onUse('vong_xuyen_thau', () => {
      loseAtGate(
        L('Á em định chụp vòng lên đầu thầy cho thầy rớt vô lỗ đen... 😱', 'Ack, tried dropping the portal ring over his head... 😱'),
        'rage',
        L('DÁM CHỤP CÁI VÒNG ĐEN XÌ NÀY LÊN ĐẦU THẦY HẢ TÈO?! GHI SỔ ĐẦU BÀI!! 🤬', 'DID YOU JUST TRY TO SLIP A VOID RING OVER MY HEAD?! DETENTION LOG!! 🤬'),
        L('🕳️ DÙNG SAI ĐỐI TƯỢNG!', '🕳️ WRONG TARGET!'),
        L('Vòng Xuyên Thấu dùng để gắn lên Bức Tường chứ ai lại đi chụp lên đầu Thầy Hiệu Trưởng 🤡', 'The Pass-Through Hoop goes on the Wall—not over The Principal\'s head 🤡')
      );
    });

    principal.onUse(['tra_tac', 'tra_tac_cay', 'xien_que', 'tuong_ot'], item => {
      loseAtGate(
        L('Quên mất thầy miễn nhiễm đồ ăn vặt rồi huhu 😭', 'Oops, forgot he\'s immune to street snacks 😭'),
        'rage',
        L(`Lại mang ${item.name} ra hối lộ thầy nữa hả?! CÚT NGAY!! 🤬`, `Trying to bribe me with ${item.name} again?! SCRAM!! 🤬`),
        L('🍢 THẦY CẠCH ĐỒ ĂN RỒI!', '🍢 SNACK BRIBES RETIRED!'),
        L('Thầy Hiệu Trưởng đề phòng đồ ăn vặt cổng trường từ lâu rồi em ơi 🤡', 'The Principal has been immune to street food traps for ages 🤡')
      );
    });

    teo.onUse('vong_xuyen_thau', () => {
      if (ctx.isFinished()) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('panic', L('Ủa tự gắn Vòng Xuyên Thấu dưới đất xong lọt hố đen luôn rồi... Á Á Á!! 😱🕳️', 'Wait, slapped the Pass-Through Hoop on the ground and fell straight into the void... AHHH!! 😱🕳️'));
      ctx.run(async () => {
        await teo.fadeOut(500);
        if (currentScene === 'front') {
          principal.setMood('troll', L('Tự đào hố chui xuống đất luôn... khỏi mất công thầy đuổi 🤡', 'Literally dug his own hole and vanished... saves me the effort 🤡'));
        }
        await ctx.wait(850);
        ctx.lose(
          L('🕳️ TỰ CHUI XUỐNG ĐẤT!', '🕳️ FELL INTO THE EARTH!'),
          L('Chưa gắn lên tường mà tự đặt vòng dưới chân — Tèo rơi thẳng xuống lòng đất luôn rồi 🤡', 'Putting a portal ring under your own feet instead of a wall—Tèo dropped straight underground 🤡')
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
        teo.setMood('cry', L('Á á cổng khóa có điện 220V!! ⚡', 'Ow! Locked gate is still 220V!! ⚡'));
        principal.setMood('rage', L('Còn sờ cổng nữa hả?!', 'Still touching the gate?!'));
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'), L('Cổng sắt vẫn giật điện 220V như thường lệ 🤡', 'Iron gate is still zapping at 220V as usual 🤡'));
        });
      };
      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);

      ctx.scene.hotspot('#gate-doors').onUse('vong_xuyen_thau', () => {
        loseAtGate(
          L('Á gắn vòng lên cổng sắt vẫn bị giật điện + thầy túm luôn!! ⚡😭', 'Ow! Slapping it on the iron gate still zapped me AND got me caught!! ⚡😭'),
          'rage',
          L('Gắn vòng ngay trước mũi thầy trên cổng điện thì còn gì để nói nữa!! 🤬', 'Sticking a portal on the electric gate right under my nose?! Brilliant!! 🤬'),
          L('⚡ GẮN NHẦM CHỖ RỒI!', '⚡ WRONG PLACEMENT!'),
          L('Cổng sắt có Thầy đứng canh sát bên + giật điện 220V — nhìn qua Bức Tường Trái rộng thênh thang kìa 🤡', 'The iron gate is both guarded AND electrified—look at that wide-open Left Wall instead 🤡')
        );
      });

      // Bức tường trái: Dùng Vòng Lắc Hông (chưa phù phép) -> Thua; Dùng Vòng Xuyên Thấu -> THẮNG!
      ctx.scene.hotspot('#rules-board').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished()) return;
          teo.say(L('Nay Bảng Nội Quy khóa kỹ rồi — nhìn sang khoảng trống trên Bức Tường Trái xem! 🧱', 'Rulebook\'s locked tight today—check out that empty space on the Left Wall! 🧱'));
        },
        { allowWithItem: true }
      );

      const leftWallSpot = ctx.scene.hotspot('#left-wall');
      leftWallSpot.onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(L('Bức tường vàng dày cộp... nhưng nếu có cái gì "xuyên thấu" gắn lên đây thì sao nhỉ? 🤔🧱', 'Thick yellow brick wall... what if I stuck something "pass-through" onto it? 🤔🧱'));
      });

      leftWallSpot.onUse('vong_lac_hong', () => {
        loseAtGate(
          L('Á ném cái vòng nhựa lên tường xong nó rớt cái CỘP xuống đất!! 😭⭕', 'Ow, threw the plastic hoop at the wall and it bounced straight to the ground!! 😭⭕'),
          'troll',
          L('Đem vòng lắc hông nhựa gắn lên tường bê tông làm cái gì vậy em?! Định làm xiếc à 🤡', 'Tossing a plastic hula hoop at a concrete wall?! Joining the circus, Tèo? 🤡'),
          L('⭕ VÒNG NHỰA KHÔNG XUYÊN TƯỜNG!', '⭕ PLASTIC DOESN\'T WARP WALLS!'),
          L('Vòng lắc hông bình thường chỉ là nhựa thôi — phải nhờ Thầy KHTN dùng Thuyết Tương Đối Rộng phù phép trước đã 🤡', 'An ordinary plastic hula hoop is just plastic—ask the Science Teacher to enchant it with General Relativity first 🤡')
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
        teo.setMood('confused', L('Gắn lên tường rồi! Giờ phải tự chỉnh bán kính r cho đúng phương trình Wormhole... lỡ tay là thành Hố Đen đó! 😰📐', 'Attached to the wall! Now calibrate radius r for the Wormhole equation... mess up and it\'s a Blackhole! 😰📐'));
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
            bsodCodeEl.innerHTML = `Error Code: ERR_SCHWARZSCHILD_RADIUS (r = ${r.toFixed(1)}m &lt;= 1.0m)<br>Module: EinsteinGeneralRelativity_v2.js<br>${L('Reason: Cham nguong Schwarzschild (r_s = 1.0m) sau khi kich hoat mat do khoi luong — Wormhole sap thanh BLACKHOLE.', 'Reason: Hit Schwarzschild threshold (r_s = 1.0m) after mass-density activation — Wormhole collapsed into a BLACKHOLE.')}`;
          }

          sfx.zap();
          portalEl.classList.add('blackhole-collapse');
          teo.setMood('panic', L('ỦA KHOAN?! CHẠM NGƯỠNG SCHWARZSCHILD RỒI!! SẬP THÀNH BLACKHOLE!! 😱🕳️', 'WAIT HOLD ON?! HIT SCHWARZSCHILD RADIUS!! COLLAPSING INTO A BLACKHOLE!! 😱🕳️'));

          ctx.run(async () => {
            await ctx.shakeStage(420);
            await ctx.wait(550);
            bsodEl.classList.add('show');
            ctx.lose(
              L('💥 GAME CRASHED (BLACKHOLE BSOD)!', '💥 GAME CRASHED (BLACKHOLE BSOD)!'),
              L(`Scale bán kính r = ${r.toFixed(1)}m (≤ 1.0m) chạm ngưỡng Schwarzschild làm Vòng Xuyên Thấu sập thành Blackhole hút sập cả engine game 🤡`, `Scaling radius r = ${r.toFixed(1)}m (≤ 1.0m) crossed the Schwarzschild threshold, collapsing the hoop into a Blackhole that swallowed the entire game engine 🤡`)
            );
          });
          return;
        }

        // 2) r > 2.0m -> Không đủ năng lượng âm giữ ổn định miệng hố -> Lỗ sâu sập đóng ngay lập tức!
        if (r > 2.0) {
          sfx.zap();
          portalEl.classList.add('portal-shut');
          teo.setMood('cry', L('ỦA?! Miệng hố vừa mở to quá đã sập đóng cái PHỤT mất tiêu rồi!! 😭🕳️', 'HUH?! Opened too wide and it snapped shut in an instant!! 😭🕳️'));

          ctx.run(async () => {
            await ctx.shakeStage(240);
            await ctx.wait(450);
            portalEl.style.display = 'none';
            principal.setMood(
              'troll',
              L('Không đủ năng lượng âm giữ ổn định miệng hố nên nó đóng sập lại rồi kìa em! Đứng ngoài tiếp đi 🤡', 'Not enough negative energy to stabilize the aperture—it snapped right shut! Stay outside 🤡')
            );
            await ctx.wait(1050);
            ctx.lose(
              L('🕳️ LỖ SÂU SẬP ĐÓNG NGAY LẬP TỨC!', '🕳️ WORMHOLE COLLAPSED SHUT!'),
              L(`Scale quá to r = ${r.toFixed(1)}m (> 2.0m) nên không đủ năng lượng âm giữ ổn định miệng hố — Wormhole sập đóng tức thì 🤡`, `Scaling too wide at r = ${r.toFixed(1)}m (> 2.0m) lacked enough negative energy to keep it open—Wormhole collapsed shut instantly 🤡`)
            );
          });
          return;
        }

        // 2) Trong khoảng 1.1m..1.4m -> Không thành Blackhole nhưng nhỏ hơn vai Tèo -> Kẹt cứng trong tường!
        if (r < 1.5) {
          teo.setMood('troll', L(`r = ${r.toFixed(1)}m chắc vừa khít luôn... CHUI VÔ!! 🕳️`, `r = ${r.toFixed(1)}m looks snug enough... DIVING IN!! 🕳️`));
          ctx.run(async () => {
            await ctx.wait(500);
            await teo.moveTo({ left: `${Math.max(12, hoopLeft - 24)}px`, bottom: '17%', duration: 850 });
            sfx.zap();
            await teo.shake(320);
            teo.setMood('cry', L('Á KẸT BỤNG RỒI!! Nhỏ hơn 1.5m không chui lọt qua tường huhu 😭', 'OW MY BELLY IS STUCK!! Under 1.5m is too tight to squeeze through 😭'));
            principal.setMood('troll', L('Gắn vòng gì mà kẹt nửa người trên tường thế kia hả Tèo?! Đứng đó làm tượng luôn đi em 🤡', 'Got yourself wedged halfway in the wall, Tèo?! Enjoy being a lawn ornament 🤡'));
            await ctx.wait(1100);
            ctx.lose(
              L('🕳️ KẸT CỨNG TRONG TƯỜNG!', '🕳️ WEDGED IN THE WALL!'),
              L(`Bán kính r = ${r.toFixed(1)}m chưa thành Blackhole nhưng nhỏ hơn vai Tèo (cần ≥ 1.5m) nên kẹt cứng giữa tường luôn 🤡`, `Radius r = ${r.toFixed(1)}m avoided a Blackhole, but it's narrower than Tèo's shoulders (needs ≥ 1.5m)—stuck solid in the brick wall 🤡`)
            );
          });
          return;
        }

        // 3) ĐÁP ÁN CHUẨN: 1.5m <= r <= 2.0m -> Wormhole ổn định!
        sfx.combine();
        hud.setBadge(`🕳️ WORMHOLE r=${r.toFixed(1)}m`, { variant: 'success' });
        teo.setMood('troll', L(`Chuẩn phương trình Wormhole (r = ${r.toFixed(1)}m) rồi!! Em đi xuyên tường đây ạ!! 🕳️🤡`, `Perfect Wormhole calibration (r = ${r.toFixed(1)}m)!! Phasing straight through the wall now!! 🕳️🤡`));

        ctx.run(async () => {
          await ctx.wait(850);
          await teo.moveTo({ left: `${Math.max(12, hoopLeft - 24)}px`, bottom: '17%', duration: 950 });
          sfx.zap();
          teo.el.classList.add('portal-enter');
          await teo.fadeOut(450);

          principal.setMood(
            'dizzy',
            L('ỦA?! CÁI QUÁI GÌ TRÊN BỨC TƯỜNG KIA VẬY?! Sao học sinh đi xuyên qua tường bê tông cốt thép luôn rồi?! 😵‍💫🌌', 'WAIT?! WHAT ON EARTH IS ON THAT WALL?! Did a student just phase straight through reinforced concrete?! 😵‍💫🌌')
          );
          guard.say(L('Ủa... tường trường tự dưng mọc ra cái lỗ sâu của Einstein luôn hả trời?! 👀🕳️', 'Wait... did the school wall just sprout an Einstein-Rosen bridge?! 👀🕳️'));
          await ctx.wait(1550);

          ctx.win(
            L('🎉 QUA MÀN 29 — VÒNG XUYÊN THẤU EINSTEIN!', '🎉 LEVEL 29 CLEARED — EINSTEIN\'S WORMHOLE HOOP!'),
            L(`Chôm Vòng Lắc Hông của Thầy Thể Dục, nhờ Thầy KHTN phù phép rồi tự scale chuẩn phương trình Wormhole (r = ${r.toFixed(1)}m) — Thầy Hiệu Trưởng hoang mang cực độ nhìn Tèo đi xuyên bê tông 🤡🕳️🌌`, `Swiped the PE Teacher's Hula Hoop, enchanted it via the Science Teacher, and calibrated the Wormhole perfectly (r = ${r.toFixed(1)}m)—leaving The Principal stunned as Tèo phased straight through solid concrete 🤡🕳️🌌`)
          );
        });
      });

      switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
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
          teo.setMood('troll', L('9h ra chơi rồi vô Cybernet làm ván luôn... 🎮', '9 AM recess already, might as well game at the Cybernet... 🎮'));
          ctx.run(async () => {
            await teo.moveTo({ left: '11%', duration: 900 });
            await teo.fadeOut(450);
            await ctx.wait(400);
            ctx.lose(
              L('🎮 BỎ HỌC ĐI NET!', '🎮 DITCHED FOR GAMING!'),
              L('Giờ ra chơi mà vô quán Net ngồi lì thì khỏi vào trường luôn nha Tèo 🤡', 'Camping inside the Cybernet at recess won\'t get you into school 🤡')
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
            teo.say(L('Lấy ly Trà Tắc rồi! Mang mời Thầy Thể Dục thử coi 🧋', 'Got the Kumquat Tea! Offer it to the PE Teacher 🧋'));
            return;
          }
          tookTea = true;
          inventory.add({
            id: 'tra_tac',
            name: L('Trà Tắc 10k', '10k Kumquat Tea'),
            icon: '🧋',
            desc: L('Trà tắc mát lạnh giải nhiệt — mời Thầy Thể Dục uống cho bận tay!', 'Refreshing kumquat tea — give it to the PE Teacher to keep his hands full!')
          });
          teo.say(L('Mua ly Trà Tắc mát lạnh! Thầy Thể Dục lắc vòng nãy giờ chắc khát lắm 🧋', 'Bought an iced Kumquat Tea! The PE Teacher must be thirsty after all that hula-hooping 🧋'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
          if (tookSkewer) {
            teo.say(L('Lấy một xiên thôi!', 'Just one skewer!'));
            return;
          }
          tookSkewer = true;
          inventory.add({
            id: 'xien_que',
            name: L('Xiên Bẩn', 'Street Skewer'),
            icon: '🍢',
            desc: L('Xiên bẩn nhiều dầu mỡ.', 'Greasy street skewer.')
          });
          teo.say(L('Lấy cây Xiên Bẩn bỏ túi... nhưng không biết dụ ai ăn được 🍢', 'Pocketed a Street Skewer... no clue who would actually eat this 🍢'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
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
            desc: L('Cay xé lưỡi — cẩn thận khi pha chế!', 'Tongue-melting spicy — handle with care!')
          });
          teo.say(L('Chôm chai Tương Ớt... đừng pha bậy vô trà tắc của Thầy Thể Dục nha 🌶️', 'Snagged Chili Sauce... better not spike the PE Teacher\'s tea with it 🌶️'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#stationery-shelves').onClick(
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || enchanting) return;
          teo.say(L('Nhà sách chỉ có sách Thuyết Tương Đối thôi, muốn có vòng thì nhìn qua Thầy Thể Dục kìa! ⭕', 'Only General Relativity textbooks here—for a hoop, look at the PE Teacher! ⭕'));
        },
        { allowWithItem: true }
      );

      switchBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to School Gate');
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
