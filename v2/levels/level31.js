export const level31 = {
  id: 'level_31',
  title: 'Màn 31: Idol Đỉnh Lưu Trung Hoa',
  hint: '7h30 rồi! Ngoài Phố có anh Vlogger Trung Quốc toàn bắn tiếng Trung gây hoang mang... rủ ảnh đi troll Thầy thử xem? 🎥🇨🇳',
  hints: [
    'Sang "⬅️ Phố Cổng Trường": anh Vlogger A Kiệt đang đứng quay clip và nói 100% tiếng Trung! Dù nghe hơi hoang mang nhưng ảnh đang khát nước — hãy lấy ly Trà Tắc (#kumquat-tea) bên xe Cô Xiên Bẩn mời ảnh uống.',
    'Uống Trà Tắc xong, A Kiệt sẽ chịu làm đồng minh và chui thẳng vào Túi đồ ("🎥 A Kiệt (Vlogger)")! Bạn có thể cầm anh này bấm lên đủ thứ (Cô Xiên Bẩn, Bác Bảo Vệ, Quán Net, Thầy Hiệu Trưởng...) để bày muôn vàn trò troll!',
    {
      text: '1) Sang Phố Cổng Trường: lấy Trà Tắc (#kumquat-tea) đưa cho A Kiệt (cn_vlogger) để thu phục ảnh vào Túi đồ.\n2) Về Cổng Trường: chọn "🎥 A Kiệt" trong Túi đồ rồi bấm lên Thầy Hiệu Trưởng để mở Bảng Kịch Bản Livestream.\n3) Chọn "🎤 Phỏng Vấn Quốc Tế 1 Triệu View" (hoặc dùng A Kiệt quay Cô Xiên Bẩn lấy Xiên Siêu Cay rồi chọn "🌶️ Thách Mukbang" đều thắng!).',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.panelOpen) {
          return [{ el: '#m31-btn-interview', label: '3️⃣ Chọn kịch bản này để thắng!' }];
        }

        if (!inv.has('a_kiet')) {
          if (!inv.has('tra_tac')) {
            if (s.currentScene !== 'street') {
              return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố Cổng Trường' }];
            }
            return [{ el: '#kumquat-tea', label: '1️⃣ Lấy Trà Tắc' }];
          }
          if (s.currentScene !== 'street') {
            return [{ el: '#scene-switch-btn', label: '1️⃣ Sang Phố gặp A Kiệt' }];
          }
          if (inv.getSelected()?.id !== 'tra_tac') {
            return [{ selector: '.tk-inv-slot[data-item-id="tra_tac"]', label: '1️⃣ Chọn Trà Tắc' }];
          }
          return [{ el: s.vloggerEl, label: '1️⃣ Mời A Kiệt uống!' }];
        }

        if (s.currentScene !== 'front') {
          return [{ el: '#scene-switch-btn', label: '2️⃣ Về Cổng Trường' }];
        }
        if (inv.getSelected()?.id !== 'a_kiet') {
          return [{ selector: '.tk-inv-slot[data-item-id="a_kiet"]', label: '2️⃣ Chọn 🎥 A Kiệt' }];
        }
        return [{ el: ctx.actor('principal')?.el, label: '2️⃣ Dùng lên Thầy Hiệu Trưởng!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Ngoài phố mới có anh Vlogger Trung Quốc qua quay clip, nói tiếng Tàu như bắn rap luôn á...'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: '7h30 rồi! Nghe bảo ngoài phố có idol Vlogger Trung Quốc gì đó... ra hóng thử coi sao 🤔🎥'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: '07:30 rồi!! Đừng hòng bày trò gì qua mặt thầy hôm nay nhé Tèo!! 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory } = ctx;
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
      'Khách Trung Quốc kia nãy giờ xổ tiếng Tàu liên thanh làm cô hoang mang ngang luôn á 😵‍💫',
      'Ảnh cứ chỉ chỉ vô ly Trà Tắc bên xe cô... chắc khát nước lắm rồi đó con 🍋',
      'Nếu quay clip review xe xiên cô lên mạng bên Trung, cô tặng luôn xiên chấm tương ớt địa ngục nha 🍢🔥'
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
        teo.say('Ủa ổng bắn toàn tiếng Trung làm hoang mang quá... mà hình như đang chỉ vô ly nước? 🤔🍋');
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
      teo.setMood('troll', 'Đỉnh luôn! Ổng uống Trà Tắc xong chịu làm cameraman riêng cho mình rồi!! 🤡');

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
          name: 'A Kiệt (Vlogger)',
          icon: '🎥',
          desc: 'Dùng lên Thầy Hiệu Trưởng, Bác Bảo Vệ, Cô Xiên Bẩn hoặc đồ vật để bày đủ trò troll!'
        });
        teo.say('Cầm luôn 🎥 A Kiệt trong túi! Dùng ảnh lên Thầy Hiệu Trưởng (hoặc khắp nơi) để troll thôi! 🤡');
      });
    });

    // Dùng A Kiệt (consume: false) lên Cô Xiên Bẩn -> Quay mukbang nhận Xiên Siêu Cay miễn phí!
    vendor.onUse(
      'a_kiet',
      () => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return false;
        if (gotSpicySkewer) {
          vendor.say('Clip mukbang nãy triệu view rồi con, mang Xiên Siêu Cay đi troll Thầy đi kìa 🍢🔥');
          return false;
        }
        busy = true;
        sfx.combine();
        vlogger.setPos({ left: '54%', bottom: '12%', zIndex: 10 });
        vlogger.setVisible(true);
        vlogger.setMood('troll', '家人们看过来！越南校门口的超级辣烤串，香迷糊了！！🍢🔴');
        vendor.say('Ối lên sóng bên Trung luôn hả?! Cô tặng con 1 cây Xiên Bẩn Tương Ớt Địa Ngục nè!! 🌶️');

        ctx.run(async () => {
          await ctx.wait(1500);
          if (ctx.isFinished()) return;
          gotSpicySkewer = true;
          busy = false;
          vlogger.setVisible(false);
          inventory.add({
            id: 'xien_sieu_cay',
            name: 'Xiên Siêu Cay',
            icon: '🍢',
            desc: 'Xiên bẩn chấm tương ớt địa ngục — kết hợp với livestream của A Kiệt thì bá cháy!'
          });
          teo.say('Ngon lành! Có thêm 🍢 Xiên Siêu Cay để bày trò trên sóng LIVE với Thầy rồi 🤡🌶️');
        });
        return false;
      },
      { consume: false }
    );

    // Overlay Livestream HUD + Danmaku tiếng Trung + Bảng Đạo Diễn Mưu Hèn Kế Bẩn
    const liveHudEl = document.createElement('div');
    liveHudEl.id = 'm31-live-hud';
    liveHudEl.innerHTML = `<span class="m31-live-dot"></span> 🔴 LIVE • 999,999 Đang xem`;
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
        <span>🎬 ĐẠO DIỄN LIVESTREAM CÙNG A KIỆT</span>
        <button type="button" id="m31-panel-close" class="tk-btn">✖ Đóng</button>
      </div>
      <div class="m31-panel-sub">A Kiệt đã chĩa camera vào Thầy Hiệu Trưởng! Chọn mưu hèn kế bẩn để lên sóng LIVE:</div>
      <div class="m31-prank-grid">
        <button type="button" id="m31-btn-dance" class="m31-prank-btn">
          <span class="m31-prank-cn">💃 一二三跳！</span>
          <b>Rủ Thầy Nhảy Trend TikTok</b>
          <small>Bật nhạc xập xình quay Thầy quẩy</small>
        </button>
        <button type="button" id="m31-btn-filter" class="m31-prank-btn">
          <span class="m31-prank-cn">🐷 美颜猪头！</span>
          <b>Bật Filter Mặt Heo Zoom Cận</b>
          <small>Gắn tai heo lên mặt Thầy trên LIVE</small>
        </button>
        <button type="button" id="m31-btn-interview" class="m31-prank-btn">
          <span class="m31-prank-cn">🎤 国际采访！</span>
          <b>Phỏng Vấn "Thầy Bao Dung 1M View"</b>
          <small>Nịnh Thầy trước 1 triệu khán giả Trung Quốc</small>
        </button>
        <button type="button" id="m31-btn-mukbang" class="m31-prank-btn">
          <span class="m31-prank-cn">🌶️ 吃播挑战！</span>
          <b>Thách Thầy Mukbang Xiên Bẩn</b>
          <small>Cần có 🍢 Xiên Siêu Cay trong túi</small>
        </button>
      </div>
    `;
    ctx.overlay(prankPanelEl);

    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.className = 'is-left';
    switchBtn.textContent = '⬅️ Phố Cổng Trường';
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
      teo.setMood('troll', 'Thầy ơi quẩy một bài lên xu hướng nào!! 🕺');
      principal.setMood('rage', 'DÁM BẬT NHẠC ÉP THẦY NHẢY TIKTOK TRƯỚC CỔNG HẢ?! TỊCH THU MÁY!! 🤬📏');

      ctx.run(async () => {
        await principal.shake(450);
        await ctx.wait(850);
        ctx.lose(
          '📱 BAY KÊNH TRIỆU VIEW!',
          'Thầy Hiệu Trưởng không thích bắt trend TikTok — tịch thu luôn gậy selfie của A Kiệt 🤡'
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
      teo.setMood('panic', 'Á thầy phát hiện mặt mình biến thành con heo trên màn hình rồi!! Chạy!! 🏃💨');
      principal.setMood('rage', 'ĐỨNG LẠI HAI ĐỨA KIA!! DÁM GẮN TAI HEO LÊN MẶT THẦY HẢ?! 🤬🔥');

      ctx.run(async () => {
        await ctx.wait(400);
        await Promise.all([
          vlogger.moveTo({ left: '-16%', duration: 850 }),
          teo.moveTo({ left: '-20%', duration: 900 })
        ]);
        await ctx.wait(350);
        ctx.lose(
          '🐷 BỊ RƯỢT SẬP LIVESTREAM!',
          'Dí filter mặt heo zoom cận mặt Thầy trước 999k người xem — chạy té khói luôn 🤡'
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
          'Thầy ơi! 1 triệu fan Trung Quốc đang khen Thầy là Hiệu trưởng bao dung nhất vũ trụ, luôn mở cổng cho học sinh đi trễ đó ạ! 🤡'
        );
        await ctx.wait(1200);
        principal.setMood(
          'dizzy',
          'Hả?! 1 triệu khán giả quốc tế đang xem trực tiếp á?! Khụ khụ... Đúng rồi, thầy hiền lắm — mời em Tèo vào lớp!! 😅✨'
        );
        ctx.scene.setState('gateOpen', true);
        await ctx.wait(900);
        await teo.moveTo({ left: '78%', duration: 1150 });
        await teo.fadeOut(450);
        ctx.win(
          '🎉 SĨ DIỆN QUỐC TẾ!',
          'Nhờ A Kiệt quay livestream 1 triệu view tâng bốc tới nóc, Thầy Hiệu Trưởng tự tay mở toang cổng để giữ hình tượng trước bạn bè quốc tế 🤡🎥'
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
        teo.say('Chưa có 🍢 Xiên Siêu Cay! Sang Phố dùng A Kiệt quay Cô Xiên Bẩn lấy 1 xiên miễn phí (hoặc chọn Chiêu Phỏng Vấn luôn cũng được)!');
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
          'Hừ, tưởng thầy không dám ăn trước 999k người xem hả?! Cắn một miếng cho biết mặt!! 😤🍢'
        );
        await ctx.wait(1100);
        sfx.zap();
        await principal.shake(420);
        principal.setMood(
          'rage',
          'KHỤ... CAY XÉ LƯỠI RỒI!! TƯƠNG ỚT ĐỊA NGỤC HẢ?! NHÀ VỆ SINH ĐÂU?!! 🔥🏃'
        );
        await principal.moveTo({ left: '92%', duration: 750 });
        await principal.fadeOut(350);
        ctx.scene.setState('gateOpen', true);
        teo.setMood('troll', 'A Kiệt đúng đỉnh lưu — Thầy chạy vô WC luôn rồi!! 🤡🔥');
        await ctx.wait(500);
        await teo.moveTo({ left: '78%', duration: 1100 });
        await teo.fadeOut(450);
        ctx.win(
          '🌶️ ĐẠI TIỆC MUKBANG!',
          'A Kiệt rủ Thầy thử thách mukbang trước 999k mắt xem — Thầy sĩ diện cắn Xiên Siêu Cay rồi chạy thẳng vô WC bỏ trống cổng trường 🤡🔥'
        );
      });
    });

    // Bác Bảo Vệ (hỏi chuyện & dùng A Kiệt phỏng vấn)
    const guardLines = [
      'Ngoài phố có anh Vlogger Trung Quốc mới qua quay clip á... nói tiếng Tàu nhanh như gió luôn 🇨🇳',
      'Nghe bảo ảnh khát nước muốn uống Trà Tắc mát lạnh của Cô Xiên Bẩn á 🥤🍋',
      'Thầy Hiệu Trưởng sĩ diện mạng xã hội lắm, gặp ống kính livestream là diễn sâu liền 🤡'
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
        guard.say('... Vô tri nhưng lên hình vẫn đẹp trai nha cháu ✌️🗿 (Thử dùng A Kiệt lên Thầy kìa!)');
        return false;
      },
      { consume: false }
    );
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say('Đừng đưa tui, tui chỉ ngồi chốt vô tri hóng livestream thôi...');
    });

    // Thầy Hiệu Trưởng (bấm tay không -> mắng; dùng A Kiệt -> mở Bảng Đạo Diễn Livestream!)
    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('cry', 'Thầy ơi em lỡ trễ 30 phút thôi mà 😭');
      principal.setMood('rage', '07:30 rồi còn xin xỏ tay không?! Về nhà ngủ tiếp đi em!! 📏');
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose('📏 TAY KHÔNG BỊ ĐUỔI!', 'Chưa có kế hoạch gì mà đứng năn nỉ thì Thầy không tha đâu 🤡');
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
      teo.setMood('cry', 'Ủa thầy không thèm ăn luôn hả?! 😭');
      principal.setMood('rage', 'Đưa xiên bẩn trực tiếp hả?! Thầy cạch mặt đồ ăn vặt lâu rồi — trừ khi có thử thách gì oai lắm mới thèm!! 😤');
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          '🍢 ĐƯA TRỰC TIẾP BỊ BẮT BÀI!',
          'Đưa xiên bẩn tay không thì Thầy né ngay — phải dùng 🎥 A Kiệt bật livestream lên kích sĩ diện của Thầy chứ 🤡'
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
        teo.setMood('cry', 'Á á cổng khóa có điện 220V!! ⚡');
        principal.setMood('rage', 'Còn sờ cổng nữa hả?!');
        ctx.run(async () => {
          await ctx.wait(700);
          ctx.lose('⚡ CỔNG ĐIỆN 220V!', 'Cổng sắt vẫn giật điện 220V như mọi ngày 🤡');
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
        teo.setMood('cry', 'Á A Kiệt kêu thử thách phá cổng xong giật chung luôn rồi!! ⚡😭');
        ctx.shakeStage();
        ctx.run(async () => {
          await ctx.wait(850);
          ctx.lose(
            '⚡ LIVESTREAM TẮT ĐÀI!',
            'A Kiệt vừa hô "100k view đập cổng" thì bị điện 220V giật bay cả gậy selfie 🤡'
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
        teo.say('Nội quy ghi sau 7h00 cấm vào... phải đánh vào điểm yếu sĩ diện của Thầy mới được!');
      });

      ctx.scene.hotspot('#rules-board').onUse(
        'a_kiet',
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return false;
          sfx.blip();
          vlogger.setPos({ left: '46%', bottom: '12%', zIndex: 12 });
          vlogger.setVisible(true);
          vlogger.setMood('shock', '零七点零零… 迟到一分钟回家睡觉？！这也太狠了吧！📜😱');
          principal.say('Quay bảng nội quy làm gì? Dùng đúng người đi chứ — thầy đứng ngay đây nè!');
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
        teo.say('Tường cao vút, nay không có thang đâu — sang Phố kiếm đồng minh thôi!');
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy || panelOpen) return;
        teo.say('Trong bụi cây không có wifi cho A Kiệt livestream đâu 🌿📶');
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
          name: 'Trà Tắc',
          icon: '🥤',
          desc: 'Trà tắc mát lạnh giải nhiệt mùa hè — hợp để mời khách phương xa!'
        });
        teo.say(
          recruited
            ? 'Lấy thêm ly Trà Tắc uống cho đỡ khát!'
            : 'Lấy được Trà Tắc rồi! Đưa cho anh Vlogger Trung Quốc uống thử xem 🥤🇨🇳'
        );
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say('Xiên bẩn này phải để Cô Xiên Bẩn lên sóng mukbang mới chịu tặng miễn phí cơ 🍢');
      });

      ctx.scene.hotspot('#chili-bottle').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say('Tương ớt địa ngục của cô bán hàng! Ai ăn vô là chạy thẳng vô WC 🔥');
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say('Quán Net Hỏa Long sáng sớm chưa mở cửa đón học sinh đâu 🎮');
      });

      ctx.scene.hotspot('#net-glass-door').onUse(
        'a_kiet',
        () => {
          if (currentScene !== 'street' || ctx.isFinished() || busy) return false;
          sfx.blip();
          vlogger.setPos({ left: '18%', bottom: '12%', zIndex: 10 });
          vlogger.setVisible(true);
          vlogger.setMood('troll', '突发直播！带大家看看越南网吧大神怎么五杀！🖥️🎥');
          teo.say('Trong quán kéo rèm cái rầm luôn kìa — có mấy ông anh đang trốn tiết sợ lên hình 😂');
          return false;
        },
        { consume: false }
      );

      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say('Nhà sách bán toàn bút vở, không có từ điển Trung-Việt đâu 📚😅');
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || busy) return;
        teo.say('Máy photo hôm nay hết giấy rồi, khỏi photo giấy phép giả nhé 📄');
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

    hud.setBadge('⏰ 07:30 (TRỄ!)', { variant: 'danger', date: 'Thứ 6, 20/03/20XX' });
    wireFrontScene();
  }
};
