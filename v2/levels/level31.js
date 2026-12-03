export const level31 = {
  id: 'level_31',
  category: 'craft',
  title: { vi: 'Màn 31: Idol Đỉnh Lưu Trung Hoa', en: 'Level 31: Top Chinese Livestream Idol' },
  hint: {
    vi: '7h30 rồi! Ngoài Phố có anh Vlogger Trung Quốc toàn bắn tiếng Trung gây hoang mang... rủ ảnh đi troll Thầy thử xem? 🎥🇨🇳',
    en: "It's 7:30 AM! A Chinese Vlogger outside is speaking rapid-fire Mandarin and confusing everyone... recruit him to troll the Principal? 🎥🇨🇳"
  },
  hints: [
    {
      vi: 'Sang "⬅️ Phố Cổng Trường": anh Vlogger A Kiệt đang đứng quay clip và nói 100% tiếng Trung! Dù nghe hơi hoang mang nhưng ảnh đang khát nước — hãy lấy ly Trà Tắc (#kumquat-tea) bên xe Cô Xiên Bẩn mời ảnh uống.',
      en: 'Go to "⬅️ School Street": Vlogger A Jie is filming a clip and speaking 100% Mandarin! It sounds confusing, but he is thirsty — grab the Kumquat Tea (#kumquat-tea) by the Street Vendor cart and offer it to him.'
    },
    {
      vi: 'Uống Trà Tắc xong, A Kiệt sẽ chịu làm đồng minh và chui thẳng vào Túi đồ ("🎥 A Kiệt (Vlogger)")! Bạn có thể cầm anh này bấm lên đủ thứ (Cô Xiên Bẩn, Bác Bảo Vệ, Quán Net, Thầy Hiệu Trưởng...) để bày muôn vàn trò troll!',
      en: 'After drinking the Kumquat Tea, A Jie becomes your ally and hops into your Inventory ("🎥 A Jie (Vlogger)")! You can use him on everything (Street Vendor, Security Guard, Cyber Cafe, the Principal...) to pull all kinds of pranks!'
    },
    {
      text: {
        vi: '1) Sang Phố Cổng Trường: lấy Trà Tắc (#kumquat-tea) đưa cho A Kiệt (cn_vlogger) để thu phục ảnh vào Túi đồ.\n2) Về Cổng Trường: chọn "🎥 A Kiệt" trong Túi đồ rồi bấm lên Thầy Hiệu Trưởng để mở Bảng Kịch Bản Livestream.\n3) Chọn "🎤 Phỏng Vấn Quốc Tế 1 Triệu View" (hoặc dùng A Kiệt quay Cô Xiên Bẩn lấy Xiên Siêu Cay rồi chọn "🌶️ Thách Mukbang" đều thắng!).',
        en: '1) Go to School Street: grab Kumquat Tea (#kumquat-tea) and give it to A Jie (cn_vlogger) to recruit him into your Inventory.\n2) Return to School Gate: select "🎥 A Jie" in your Inventory and use him on the Principal to open the Livestream Director Panel.\n3) Pick "🎤 1M-View International Interview" (or use A Jie to film the Street Vendor for an Extra Spicy Skewer and pick "🌶️ Mukbang Challenge" — both win!).'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.panelOpen) {
          return [{ el: '#m31-btn-interview', label: ctx.L('3️⃣ Chọn kịch bản này để thắng!', '3️⃣ Pick this script to win!') }];
        }

        if (!inv.has('a_kiet')) {
          if (!inv.has('tra_tac')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
            }
            return [{ el: '#kumquat-tea', label: ctx.L('1️⃣ Lấy Trà Tắc', '1️⃣ Grab Kumquat Tea') }];
          }
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Phố gặp A Kiệt', '1️⃣ Go to Street to meet A Jie') }];
          }
          if (inv.getSelected()?.id !== 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: ctx.L('1️⃣ Chọn Trà Tắc', '1️⃣ Select Kumquat Tea') }];
          }
          return [{ el: s.vloggerEl, label: ctx.L('1️⃣ Mời A Kiệt uống!', '1️⃣ Offer to A Jie!') }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Về Cổng Trường', '2️⃣ Return to School Gate') }];
        }
        if (inv.getSelected()?.id !== 'a_kiet') {
          return [{ selector: '.tk-inv-slot[data-item-id="a_kiet"]', label: ctx.L('2️⃣ Chọn 🎥 A Kiệt', '2️⃣ Select 🎥 A Jie') }];
        }
        return [{ el: ctx.actor('principal')?.el, label: ctx.L('2️⃣ Dùng lên Thầy Hiệu Trưởng!', '2️⃣ Use on the Principal!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Ngoài phố mới có anh Vlogger Trung Quốc qua quay clip, nói tiếng Tàu như bắn rap luôn á...',
        en: 'A Chinese Vlogger just showed up on the street filming clips, spitting Mandarin like a rapper...'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '7h30 rồi! Nghe bảo ngoài phố có idol Vlogger Trung Quốc gì đó... ra hóng thử coi sao 🤔🎥',
        en: "7:30 already! Heard there's some Chinese Vlogger idol on the street... let's check him out 🤔🎥"
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:30 rồi!! Đừng hòng bày trò gì qua mặt thầy hôm nay nhé Tèo!! 📏',
        en: "07:30 already!! Don't even think about pulling any tricks past me today, Tèo!! 📏"
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street'
    let recruited = false;
    let tookTea = false;
    let gotSpicySkewer = false;
    let panelOpen = false;
    let busy = false;

    // Cô Xiên Bẩn (trên Phố)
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
        'Khách Trung Quốc kia nãy giờ xổ tiếng Tàu liên thanh làm cô hoang mang ngang luôn á 😵‍💫',
        'That Chinese customer has been speaking non-stop Mandarin and my head is spinning 😵‍💫'
      ),
      L(
        'Ảnh cứ chỉ chỉ vô ly Trà Tắc bên xe cô... chắc khát nước lắm rồi đó con 🍋',
        'He keeps pointing at the Kumquat Tea on my cart... he must be super thirsty, kiddo 🍋'
      ),
      L(
        'Nếu quay clip review xe xiên cô lên mạng bên Trung, cô tặng luôn xiên chấm tương ớt địa ngục nha 🍢🔥',
        "If you film a review of my skewer cart for Chinese social media, I'll gift you a Hell Chili Skewer 🍢🔥"
      )
    ];
    let vendorIdx = 0;
    vendor.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished() || busy) return;
      vendor.say(vendorLines[vendorIdx]);
      vendorIdx = (vendorIdx + 1) % vendorLines.length;
    });

    // Khách mời mới: A Kiệt (Vlogger Trung Quốc chính hiệu!)
    const vlogger = ctx.spawn('cn_vlogger', {
      left: '27%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(108px, 10.8vw, 152px)',
      height: 'clamp(148px, 14.8vw, 208px)',
      mood: 'normal',
      speech: ''
    });
    vlogger.setVisible(false);

    const vloggerConfusionLines = [
      '哈喽家人们！我是阿杰！今天来拍越南校园Vlog！🎥🇨🇳',
      '好热好渴啊… 谁能请我喝杯冰冰凉凉的金桔茶呀？🥤🍋',
      '只要有爆款大瓜，我立马开直播冲一百万观看！！🔴📱',
      '小老弟别发呆了！快帮我找点超级好笑的整活素材吧！😎🔥'
    ];
    let vloggerLineIdx = 0;
    vlogger.onClick(() => {
      if (currentScene !== 'street' || ctx.isFinished() || busy || recruited) return;
      sfx.blip();
      vlogger.setMood('normal', vloggerConfusionLines[vloggerLineIdx]);
      vloggerLineIdx = (vloggerLineIdx + 1) % vloggerConfusionLines.length;
      if (vloggerLineIdx === 2) {
        teo.say(
          L(
            'Ủa ổng bắn toàn tiếng Trung làm hoang mang quá... mà hình như đang chỉ vô ly nước? 🤔🍋',
            "Whoa, he's speaking 100% Mandarin and it's so confusing... wait, is he pointing at that drink? 🤔🍋"
          )
        );
      }
    });

    vlogger.onWrongItem(item => {
      if (currentScene !== 'street' || ctx.isFinished() || busy || recruited) return;
      sfx.click();
      vlogger.setMood('shock', `这是${item.name}吗？太干了，我想喝冰茶啊兄弟！！🥵🥤`);
    });

    // Thu phục A Kiệt bằng Trà Tắc -> chui thẳng vào Túi đồ để Tèo dùng troll mọi thứ!
    vlogger.onUse('tra_tac', () => {
      if (currentScene !== 'street' || ctx.isFinished() || busy || recruited) return false;
      busy = true;
      sfx.combine();
      vlogger.setMood('troll', '哇塞！！越南金桔茶太绝了！！小老弟，哥以后就跟你混，全听你的！🎥🔥');
      teo.setMood(
        'troll',
        L(
          'Đỉnh luôn! Ổng uống Trà Tắc xong chịu làm cameraman riêng cho mình rồi!! 🤡',
          'Awesome! One sip of Kumquat Tea and he agreed to be my personal cameraman!! 🤡'
        )
      );

      ctx.run(async () => {
        await ctx.wait(1100);
        if (ctx.isFinished()) return;
        recruited = true;
        busy = false;
        await vlogger.fadeOut(380);
        vlogger.setVisible(false);
        vlogger.el.style.opacity = '1';
        inventory.add({
          id: 'a_kiet',
          name: L('A Kiệt (Vlogger)', 'A Jie (Vlogger)'),
          icon: '🎥',
          desc: L(
            'Dùng lên Thầy Hiệu Trưởng, Bác Bảo Vệ, Cô Xiên Bẩn hoặc đồ vật để bày đủ trò troll!',
            'Use on the Principal, Security Guard, Street Vendor, or objects to pull all kinds of pranks!'
          )
        });
        teo.say(
          L(
            'Cầm luôn 🎥 A Kiệt trong túi! Dùng ảnh lên Thầy Hiệu Trưởng (hoặc khắp nơi) để troll thôi! 🤡',
            'Got 🎥 A Jie right in my pocket! Use him on the Principal (or anywhere) to troll! 🤡'
          )
        );
      });
    });

    // Dùng A Kiệt (consume: false) lên Cô Xiên Bẩn -> Quay mukbang nhận Xiên Siêu Cay miễn phí!
    vendor.onUse(
      'a_kiet',
      () => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return false;
        if (gotSpicySkewer) {
          vendor.say(
            L(
              'Clip mukbang nãy triệu view rồi con, mang Xiên Siêu Cay đi troll Thầy đi kìa 🍢🔥',
              'That mukbang clip already hit a million views! Go troll the Principal with the Extra Spicy Skewer 🍢🔥'
            )
          );
          return false;
        }
        busy = true;
        sfx.combine();
        vlogger.setPos({ left: '54%', bottom: '12%', zIndex: 10 });
        vlogger.setVisible(true);
        vlogger.setMood('troll', '家人们看过来！越南校门口的超级辣烤串，香迷糊了！！🍢🔴');
        vendor.say(
          L(
            'Ối lên sóng bên Trung luôn hả?! Cô tặng con 1 cây Xiên Bẩn Tương Ớt Địa Ngục nè!! 🌶️',
            "Whoa, I'm live in China?! Here's a free Hell Chili Street Skewer for you!! 🌶️"
          )
        );

        ctx.run(async () => {
          await ctx.wait(1500);
          if (ctx.isFinished()) return;
          gotSpicySkewer = true;
          busy = false;
          vlogger.setVisible(false);
          inventory.add({
            id: 'xien_sieu_cay',
            name: L('Xiên Siêu Cay', 'Extra Spicy Skewer'),
            icon: '🍢',
            desc: L(
              'Xiên bẩn chấm tương ớt địa ngục — kết hợp với livestream của A Kiệt thì bá cháy!',
              "Street skewer dipped in hellfire chili sauce — lethal paired with A Jie's livestream!"
            )
          });
          teo.say(
            L(
              'Ngon lành! Có thêm 🍢 Xiên Siêu Cay để bày trò trên sóng LIVE với Thầy rồi 🤡🌶️',
              'Sweet! Got the 🍢 Extra Spicy Skewer ready for a LIVE prank on the Principal 🤡🌶️'
            )
          );
        });
        return false;
      },
      { consume: false }
    );

    // Overlay Livestream HUD + Danmaku tiếng Trung + Bảng Đạo Diễn Mưu Hèn Kế Bẩn
    const liveHudEl = document.createElement('div');
    liveHudEl.id = 'm31-live-hud';
    liveHudEl.innerHTML = `<span class="m31-live-dot"></span> ${L('🔴 LIVE • 999,999 Đang xem', '🔴 LIVE • 999,999 Watching')}`;
    ctx.overlay(liveHudEl);

    const danmakuLayerEl = document.createElement('div');
    danmakuLayerEl.id = 'm31-danmaku-layer';
    const danmakuMsgs = [
      { text: '666666 哈哈哈哈 😂', top: '16%', delay: '0s', dur: '5.5s', color: '#fef08a' },
      { text: '榜一大哥刷火箭了！！🚀', top: '24%', delay: '0.7s', dur: '6.2s', color: '#38bdf8' },
      { text: '这个校长好严肃啊 📏😱', top: '33%', delay: '1.2s', dur: '5.8s', color: '#ffffff' },
      { text: '快给小老弟开门！！🏫', top: '20%', delay: '2.1s', dur: '5.2s', color: '#4ade80' },
      { text: '笑死我了什么神仙学校 🤡', top: '39%', delay: '2.8s', dur: '6.0s', color: '#fda4af' }
    ];
    danmakuLayerEl.innerHTML = danmakuMsgs
      .map(
        d =>
          `<span class="m31-danmaku" style="top:${d.top};animation-delay:${d.delay};animation-duration:${d.dur};color:${d.color};">${d.text}</span>`
      )
      .join('');
    ctx.overlay(danmakuLayerEl);

    const prankPanelEl = document.createElement('div');
    prankPanelEl.id = 'm31-prank-panel';
    prankPanelEl.innerHTML = `
      <div class="m31-panel-header">
        <span>${L('🎬 ĐẠO DIỄN LIVESTREAM CÙNG A KIỆT', '🎬 LIVESTREAM DIRECTOR WITH A JIE')}</span>
        <button type="button" id="m31-panel-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
      </div>
      <div class="m31-panel-sub">${L('A Kiệt đã chĩa camera vào Thầy Hiệu Trưởng! Chọn mưu hèn kế bẩn để lên sóng LIVE:', 'A Jie has aimed the camera at the Principal! Pick a dirty prank to go LIVE:')}</div>
      <div class="m31-prank-grid">
        <button type="button" id="m31-btn-dance" class="m31-prank-btn">
          <span class="m31-prank-cn">💃 一二三跳！</span>
          <b>${L('Rủ Thầy Nhảy Trend TikTok', 'Make Principal Dance TikTok')}</b>
          <small>${L('Bật nhạc xập xình quay Thầy quẩy', 'Blast dance beats & film him groove')}</small>
        </button>
        <button type="button" id="m31-btn-filter" class="m31-prank-btn">
          <span class="m31-prank-cn">🐷 美颜猪头！</span>
          <b>${L('Bật Filter Mặt Heo Zoom Cận', 'Zoom-In Pig Face Filter')}</b>
          <small>${L('Gắn tai heo lên mặt Thầy trên LIVE', 'Slap pig ears on his face LIVE')}</small>
        </button>
        <button type="button" id="m31-btn-interview" class="m31-prank-btn">
          <span class="m31-prank-cn">🎤 国际采访！</span>
          <b>${L('Phỏng Vấn "Thầy Bao Dung 1M View"', '1M-View "Kind Principal" Interview')}</b>
          <small>${L('Nịnh Thầy trước 1 triệu khán giả Trung Quốc', 'Flatter him before 1M Chinese viewers')}</small>
        </button>
        <button type="button" id="m31-btn-mukbang" class="m31-prank-btn">
          <span class="m31-prank-cn">🌶️ 吃播挑战！</span>
          <b>${L('Thách Thầy Mukbang Xiên Bẩn', 'Spicy Skewer Mukbang Dare')}</b>
          <small>${L('Cần có 🍢 Xiên Siêu Cay trong túi', 'Requires 🍢 Extra Spicy Skewer in bag')}</small>
        </button>
      </div>
    `;
    ctx.overlay(prankPanelEl);

    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
    ctx.overlay(switchBtn);

    ctx.onCleanup(() => {
      liveHudEl.classList.remove('show');
      danmakuLayerEl.classList.remove('show');
      prankPanelEl.classList.remove('show');
    });

    const closePrankPanel = (hideVlogger = true) => {
      panelOpen = false;
      prankPanelEl.classList.remove('show');
      if (hideVlogger) {
        liveHudEl.classList.remove('show');
        danmakuLayerEl.classList.remove('show');
        if (currentScene === 'front') vlogger.setVisible(false);
      }
    };

    ctx.on(prankPanelEl.querySelector('#m31-panel-close'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      closePrankPanel(true);
    });

    // Chiêu 1: Nhảy TikTok -> Thầy nổi điên
    ctx.on(prankPanelEl.querySelector('#m31-btn-dance'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      closePrankPanel(false);
      sfx.blip();
      vlogger.setMood('troll', '家人们一起摇起来！一二三跳！！💃🎵');
      teo.setMood('troll', L('Thầy ơi quẩy một bài lên xu hướng nào!! 🕺', "Principal, let's bust a trending move!! 🕺"));
      principal.setMood(
        'rage',
        L(
          'DÁM BẬT NHẠC ÉP THẦY NHẢY TIKTOK TRƯỚC CỔNG HẢ?! TỊCH THU MÁY!! 🤬📏',
          'HOW DARE YOU BLAST MUSIC AND FORCE ME TO DANCE TIKTOK AT THE GATE?! CONFISCATED!! 🤬📏'
        )
      );

      ctx.run(async () => {
        await principal.shake(450);
        await ctx.wait(850);
        ctx.lose(
          L('📱 BAY KÊNH TRIỆU VIEW!', '📱 MILLION-VIEW CHANNEL BANNED!'),
          L(
            'Thầy Hiệu Trưởng không thích bắt trend TikTok — tịch thu luôn gậy selfie của A Kiệt 🤡',
            "The Principal isn't into TikTok trends — he confiscated A Jie's selfie stick on the spot 🤡"
          )
        );
      });
    });

    // Chiêu 2: Filter Mặt Heo -> Bị rượt chạy khắp phố
    ctx.on(prankPanelEl.querySelector('#m31-btn-filter'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      closePrankPanel(false);
      sfx.zap();
      vlogger.setMood('shock', '哈哈哈猪头特效太好笑了！！快跑啊兄弟！！🐷😱');
      teo.setMood(
        'panic',
        L(
          'Á thầy phát hiện mặt mình biến thành con heo trên màn hình rồi!! Chạy!! 🏃💨',
          'Yikes, he noticed his face turned into a pig on screen!! RUN!! 🏃💨'
        )
      );
      principal.setMood(
        'rage',
        L(
          'ĐỨNG LẠI HAI ĐỨA KIA!! DÁM GẮN TAI HEO LÊN MẶT THẦY HẢ?! 🤬🔥',
          'GET BACK HERE YOU TWO!! HOW DARE YOU PUT PIG EARS ON MY FACE?! 🤬🔥'
        )
      );

      ctx.run(async () => {
        await ctx.wait(400);
        await Promise.all([
          vlogger.moveTo({ left: '-16%', duration: 850 }),
          teo.moveTo({ left: '-20%', duration: 900 })
        ]);
        await ctx.wait(350);
        ctx.lose(
          L('🐷 BỊ RƯỢT SẬP LIVESTREAM!', '🐷 CHASED OFF LIVESTREAM!'),
          L(
            'Dí filter mặt heo zoom cận mặt Thầy trước 999k người xem — chạy té khói luôn 🤡',
            'Zooming a pig-face filter onto the Principal in front of 999k viewers — time to sprint for your life 🤡'
          )
        );
      });
    });

    // Chiêu 3 (THẮNG 1): Phỏng vấn ngoại giao nịnh Thầy trước 1 triệu khán giả Trung Quốc!
    ctx.on(prankPanelEl.querySelector('#m31-btn-interview'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      closePrankPanel(false);
      sfx.clock();
      vlogger.setMood('troll', '家人们看好了！这位就是全越南最善良、最会体谅学生的神仙校长！！🎤✨');

      ctx.run(async () => {
        await ctx.wait(1100);
        teo.setMood(
          'troll',
          L(
            'Thầy ơi! 1 triệu fan Trung Quốc đang khen Thầy là Hiệu trưởng bao dung nhất vũ trụ, luôn mở cổng cho học sinh đi trễ đó ạ! 🤡',
            'Sir! 1 million Chinese fans are praising you as the most merciful Principal in the universe, always opening the gate for late students! 🤡'
          )
        );
        await ctx.wait(1200);
        principal.setMood(
          'dizzy',
          L(
            'Hả?! 1 triệu khán giả quốc tế đang xem trực tiếp á?! Khụ khụ... Đúng rồi, thầy hiền lắm — mời em Tèo vào lớp!! 😅✨',
            "What?! 1 million international viewers watching LIVE?! Ahem... Yes, I'm super kind — please come inside, Tèo!! 😅✨"
          )
        );
        ctx.scene.setState('gateOpen', true);
        await ctx.wait(900);
        await teo.moveTo({ left: '78%', duration: 1150 });
        await teo.fadeOut(450);
        ctx.win(
          L('🎉 SĨ DIỆN QUỐC TẾ!', '🎉 INTERNATIONAL CLOUT!'),
          L(
            'Nhờ A Kiệt quay livestream 1 triệu view tâng bốc tới nóc, Thầy Hiệu Trưởng tự tay mở toang cổng để giữ hình tượng trước bạn bè quốc tế 🤡🎥',
            "Thanks to A Jie's 1M-view livestream buttering him up to the moon, the Principal opened the gate himself to save face before international viewers 🤡🎥"
          )
        );
      });
    });

    // Chiêu 4 (THẮNG 2 nếu có Xiên Siêu Cay): Thách Thầy Mukbang Xiên Bẩn trên sóng LIVE!
    ctx.on(prankPanelEl.querySelector('#m31-btn-mukbang'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;

      if (!inventory.has('xien_sieu_cay')) {
        sfx.click();
        closePrankPanel(true);
        vlogger.setPos({ left: '44%', bottom: '12%', zIndex: 12 });
        vlogger.setVisible(true);
        vlogger.setMood('shock', '哎呀！忘记拿烤串了… 找卖串阿姨拍个视频拿一串吧！🍢😅');
        teo.say(
          L(
            'Chưa có 🍢 Xiên Siêu Cay! Sang Phố dùng A Kiệt quay Cô Xiên Bẩn lấy 1 xiên miễn phí (hoặc chọn Chiêu Phỏng Vấn luôn cũng được)!',
            "No 🍢 Extra Spicy Skewer yet! Go to the Street and film the Street Vendor with A Jie for a free skewer (or just pick the Interview option)!"
          )
        );
        return;
      }

      ctx.finish();
      switchBtn.style.display = 'none';
      closePrankPanel(false);
      inventory.remove('xien_sieu_cay');
      sfx.combine();
      vlogger.setMood('troll', '榜一大哥刷十个火箭！只要校长敢吃一口，全场点赞破百万！！🚀🌶️');

      ctx.run(async () => {
        await ctx.wait(1000);
        principal.setMood(
          'troll',
          L(
            'Hừ, tưởng thầy không dám ăn trước 999k người xem hả?! Cắn một miếng cho biết mặt!! 😤🍢',
            "Hmph, think I'm scared to eat it in front of 999k viewers?! Watch me take a bite!! 😤🍢"
          )
        );
        await ctx.wait(1100);
        sfx.zap();
        await principal.shake(420);
        principal.setMood(
          'rage',
          L(
            'KHỤ... CAY XÉ LƯỠI RỒI!! TƯƠNG ỚT ĐỊA NGỤC HẢ?! NHÀ VỆ SINH ĐÂU?!! 🔥🏃',
            'COUGH... MY TONGUE IS ON FIRE!! HELL CHILI?! WHERE IS THE RESTROOM?!! 🔥🏃'
          )
        );
        await principal.moveTo({ left: '92%', duration: 750 });
        await principal.fadeOut(350);
        ctx.scene.setState('gateOpen', true);
        teo.setMood(
          'troll',
          L(
            'A Kiệt đúng đỉnh lưu — Thầy chạy vô WC luôn rồi!! 🤡🔥',
            'A Jie is peak influencer — the Principal bolted straight to the restroom!! 🤡🔥'
          )
        );
        await ctx.wait(500);
        await teo.moveTo({ left: '78%', duration: 1100 });
        await teo.fadeOut(450);
        ctx.win(
          L('🌶️ ĐẠI TIỆC MUKBANG!', '🌶️ MUKBANG FIESTA!'),
          L(
            'A Kiệt rủ Thầy thử thách mukbang trước 999k mắt xem — Thầy sĩ diện cắn Xiên Siêu Cay rồi chạy thẳng vô WC bỏ trống cổng trường 🤡🔥',
            'A Jie dared the Principal to a mukbang before 999k viewers — too proud to back down, he bit the Extra Spicy Skewer and sprinted straight to the WC 🤡🔥'
          )
        );
      });
    });

    // Bác Bảo Vệ (hỏi chuyện & dùng A Kiệt phỏng vấn)
    const guardLines = [
      L(
        'Ngoài phố có anh Vlogger Trung Quốc mới qua quay clip á... nói tiếng Tàu nhanh như gió luôn 🇨🇳',
        'A Chinese Vlogger just showed up on the street filming clips... speaking Mandarin faster than the wind 🇨🇳'
      ),
      L(
        'Nghe bảo ảnh khát nước muốn uống Trà Tắc mát lạnh của Cô Xiên Bẩn á 🥤🍋',
        "Word is he's parched and craving an ice-cold Kumquat Tea from the Street Vendor 🥤🍋"
      ),
      L(
        'Thầy Hiệu Trưởng sĩ diện mạng xã hội lắm, gặp ống kính livestream là diễn sâu liền 🤡',
        'The Principal cares way too much about social media clout — put him on a livestream and he starts acting saintly 🤡'
      )
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onUse(
      'a_kiet',
      () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return false;
        sfx.blip();
        vlogger.setPos({ left: '43%', bottom: '12%', zIndex: 12 });
        vlogger.setVisible(true);
        vlogger.setMood('normal', '叔叔请问您每天在保安亭发呆累不累？🎤🎥');
        guard.say(
          L(
            '... Vô tri nhưng lên hình vẫn đẹp trai nha cháu ✌️🗿 (Thử dùng A Kiệt lên Thầy kìa!)',
            '...Clueless, yet still handsome on camera kiddo ✌️🗿 (Try using A Jie on the Principal!)'
          )
        );
        return false;
      },
      { consume: false }
    );
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(
        L(
          'Đừng đưa tui, tui chỉ ngồi chốt vô tri hóng livestream thôi...',
          "Don't give it to me, I'm just chilling in my booth watching the livestream..."
        )
      );
    });

    // Thầy Hiệu Trưởng (bấm tay không -> mắng; dùng A Kiệt -> mở Bảng Đạo Diễn Livestream!)
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('cry', L('Thầy ơi em lỡ trễ 30 phút thôi mà 😭', "Sir, I'm only 30 minutes late 😭"));
      principal.setMood(
        'rage',
        L('07:30 rồi còn xin xỏ tay không?! Về nhà ngủ tiếp đi em!! 📏', '07:30 and begging empty-handed?! Go back home and sleep!! 📏')
      );
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('📏 TAY KHÔNG BỊ ĐUỔI!', '📏 TURNED AWAY EMPTY-HANDED!'),
          L('Chưa có kế hoạch gì mà đứng năn nỉ thì Thầy không tha đâu 🤡', "Begging without a plan won't ever get you past the Principal 🤡")
        );
      });
    });

    principal.onUse(
      'a_kiet',
      () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return false;
        sfx.blip();
        panelOpen = true;
        vlogger.setPos({ left: '44%', bottom: '12%', zIndex: 12 });
        vlogger.setVisible(true);
        vlogger.setMood('troll', '家人们把666打在公屏上！直播现场开始整活！！🔴🎥');
        liveHudEl.classList.add('show');
        danmakuLayerEl.classList.add('show');
        prankPanelEl.classList.add('show');
        return false;
      },
      { consume: false }
    );

    principal.onUse('xien_sieu_cay', () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('cry', L('Ủa thầy không thèm ăn luôn hả?! 😭', "Wait, you don't even want a bite?! 😭"));
      principal.setMood(
        'rage',
        L(
          'Đưa xiên bẩn trực tiếp hả?! Thầy cạch mặt đồ ăn vặt lâu rồi — trừ khi có thử thách gì oai lắm mới thèm!! 😤',
          'Handing me street skewers directly?! I quit junk food ages ago — unless there is some epic challenge!! 😤'
        )
      );
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('🍢 ĐƯA TRỰC TIẾP BỊ BẮT BÀI!', '🍢 TOO OBVIOUS!'),
          L(
            'Đưa xiên bẩn tay không thì Thầy né ngay — phải dùng 🎥 A Kiệt bật livestream lên kích sĩ diện của Thầy chứ 🤡',
            'Offering a skewer directly gets rejected — use 🎥 A Jie to go LIVE and bait his ego instead 🤡'
          )
        );
      });
    });

    ctx.state.getHintState = () => ({
      currentScene,
      panelOpen,
      vloggerEl: vlogger.el
    });

    // Bind hotspot theo từng scene
    function wireFrontScene() {
      vendor.setVisible(false);
      guard.setVisible(true);
      principal.setVisible(true);
      vlogger.setVisible(false);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      const triggerElectricGate = () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', L('Á á cổng khóa có điện 220V!! ⚡', 'Ow ow, the gate is wired with 220V!! ⚡'));
        principal.setMood('rage', L('Còn sờ cổng nữa hả?!', 'Still touching the gate?!'));
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose(
            L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'),
            L('Cổng sắt vẫn giật điện 220V như mọi ngày 🤡', 'The iron gate still shocks at 220V like every other day 🤡')
          );
        });
      };

      const triggerVloggerBreakGate = () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return false;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        vlogger.setPos({ left: '46%', bottom: '12%', zIndex: 12 });
        vlogger.setVisible(true);
        vlogger.setMood('shock', '卧槽！！这铁门带电啊！！直播间黑屏了！！⚡😱');
        teo.setMood(
          'cry',
          L(
            'Á A Kiệt kêu thử thách phá cổng xong giật chung luôn rồi!! ⚡😭',
            'Ack, A Jie yelled "gate-smashing challenge" and we both got fried!! ⚡😭'
          )
        );
        ctx.shakeStage();
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            L('⚡ LIVESTREAM TẮT ĐÀI!', '⚡ LIVESTREAM ZAPPED OFFLINE!'),
            L(
              'A Kiệt vừa hô "100k view đập cổng" thì bị điện 220V giật bay cả gậy selfie 🤡',
              'A Jie yelled "100k views to smash the gate" and got blasted along with his selfie stick by 220V 🤡'
            )
          );
        });
        return false;
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-doors').onUse('a_kiet', triggerVloggerBreakGate, { consume: false });
      ctx.scene.hotspot('#gate-lock').onUse('a_kiet', triggerVloggerBreakGate, { consume: false });

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
        teo.say(
          L(
            'Nội quy ghi sau 7h00 cấm vào... phải đánh vào điểm yếu sĩ diện của Thầy mới được!',
            'The rules say no entry after 7:00... I gotta target the Principal\'s fragile ego!'
          )
        );
      });

      ctx.scene.hotspot('#rules-board').onUse(
        'a_kiet',
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return false;
          sfx.blip();
          vlogger.setPos({ left: '46%', bottom: '12%', zIndex: 12 });
          vlogger.setVisible(true);
          vlogger.setMood('shock', '零七点零零… 迟到一分钟回家睡觉？！这也太狠了吧！📜😱');
          principal.say(
            L(
              'Quay bảng nội quy làm gì? Dùng đúng người đi chứ — thầy đứng ngay đây nè!',
              "Why film the ruleboard? Point it at the right person — I'm standing right here!"
            )
          );
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
        teo.say(
          L(
            'Tường cao vút, nay không có thang đâu — sang Phố kiếm đồng minh thôi!',
            'The wall is sky-high and there is no ladder today — better find an ally on the Street!'
          )
        );
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
        teo.say(
          L(
            'Trong bụi cây không có wifi cho A Kiệt livestream đâu 🌿📶',
            "There's no Wi-Fi in the bushes for A Jie to livestream 🌿📶"
          )
        );
      });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(true);
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });

      if (!recruited) {
        vlogger.setPos({ left: '27%', bottom: '12%', zIndex: 10 });
        vlogger.setVisible(true);
      } else {
        vlogger.setVisible(false);
      }

      if (tookTea) {
        ctx.scene.hotspot('#kumquat-tea').setVisible(false);
      }

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy || tookTea) return;
        tookTea = true;
        ctx.scene.hotspot('#kumquat-tea').setVisible(false);
        inventory.add({
          id: 'tra_tac',
          name: L('Trà Tắc', 'Kumquat Tea'),
          icon: '🥤',
          desc: L(
            'Trà tắc mát lạnh giải nhiệt mùa hè — hợp để mời khách phương xa!',
            'Ice-cold kumquat tea — perfect to refresh a traveler from afar!'
          )
        });
        teo.say(
          recruited
            ? L('Lấy thêm ly Trà Tắc uống cho đỡ khát!', 'Grabbed another Kumquat Tea to cool off!')
            : L(
                'Lấy được Trà Tắc rồi! Đưa cho anh Vlogger Trung Quốc uống thử xem 🥤🇨🇳',
                'Got the Kumquat Tea! Let\'s offer it to the Chinese Vlogger 🥤🇨🇳'
              )
        );
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Xiên bẩn này phải để Cô Xiên Bẩn lên sóng mukbang mới chịu tặng miễn phí cơ 🍢',
            'The Street Vendor only gives out free skewers if you feature her on a mukbang stream 🍢'
          )
        );
      });

      ctx.scene.hotspot('#chili-bottle').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Tương ớt địa ngục của cô bán hàng! Ai ăn vô là chạy thẳng vô WC 🔥',
            "The vendor's hellfire chili sauce! One taste sends anyone straight to the restroom 🔥"
          )
        );
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Quán Net Hỏa Long sáng sớm chưa mở cửa đón học sinh đâu 🎮',
            "Fire Dragon Cyber Cafe isn't letting students in this early 🎮"
          )
        );
      });

      ctx.scene.hotspot('#net-glass-door').onUse(
        'a_kiet',
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || busy) return false;
          sfx.blip();
          vlogger.setPos({ left: '18%', bottom: '12%', zIndex: 10 });
          vlogger.setVisible(true);
          vlogger.setMood('troll', '突发直播！带大家看看越南网吧大神怎么五杀！🖥️🎥');
          teo.say(
            L(
              'Trong quán kéo rèm cái rầm luôn kìa — có mấy ông anh đang trốn tiết sợ lên hình 😂',
              'They slammed the curtains shut inside — must be seniors ditching class hiding from the camera 😂'
            )
          );
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Nhà sách bán toàn bút vở, không có từ điển Trung-Việt đâu 📚😅',
            'The bookstore only sells notebooks and pens — no Mandarin dictionary here 📚😅'
          )
        );
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Máy photo hôm nay hết giấy rồi, khỏi photo giấy phép giả nhé 📄',
            "Photocopier's out of paper today — no fake permission slips for you 📄"
          )
        );
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished() || busy) return;
      sfx.click();
      closePrankPanel(true);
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

    hud.setBadge(L('⏰ 07:30 (TRỄ!)', '⏰ 07:30 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 20/03/20XX', 'Fri, 20/03/20XX')
    });
    wireFrontScene();
  }
};
