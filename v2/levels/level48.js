export const level48 = {
  id: 'level_48',
  category: 'meta',
  title: {
    vi: 'Màn 48: Build Lỗi 404?!',
    en: 'Level 48: Unfinished Build 404?!'
  },
  hint: {
    vi: 'Ủa sao màn này nhân vật bay lơ lửng tùm lum rồi lại hiện bảng báo lỗi thế này?! 🚧🤡',
    en: 'Wait why is everyone floating midair and why is there a Dev Error popup?! 🚧🤡'
  },
  hints: [
    {
      vi: 'Đừng bấm mấy nút "🐛 Báo Lỗi", "⏭️ Skip Màn" hay "🔧 Tự Fix Code" trên bảng thông báo — toàn bẫy troll đó! Hãy bấm nút "✖" góc phải để tắt cái bảng đi xem phía sau có gì!',
      en: 'Don\'t click "🐛 Report Bug", "⏭️ Skip Level", or "🔧 Hotfix" on that popup—they\'re all traps! Hit "✖" in the top-right to close it and inspect the scene behind!'
    },
    {
      vi: 'Dev ngủ quên nên quên code luôn cả ổ khóa cổng lẫn trọng lực! Cổng trường đang mở toang phía sau kìa — bấm thẳng vào Cổng Trường (hoặc bấm vào Tèo đang bay) để lẻn thẳng vào lớp!',
      en: 'The dev fell asleep and forgot to code both gravity and the gate lock! The gate is wide open—click the open School Gate (or floating Tèo) to glide straight into class!'
    },
    {
      text: {
        vi: '1) Bấm nút "✖" ở góc trên bên phải bảng thông báo lỗi của Dev để tắt nó đi.\n2) Bấm thẳng vào Cổng Trường đang mở toang (#gate-doors) để Tèo bay lơ lửng qua cổng vào lớp!',
        en: '1) Click "✖" in the top-right of the Dev Error popup to dismiss it.\n2) Click the wide-open School Gate (#gate-doors) so floating Tèo glides straight into class!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.modalOpen) {
          return [{ el: '#m48-dev-close', label: ctx.L('1️⃣ Tắt bảng thông báo lỗi đi!', '1️⃣ Close the Error popup!') }];
        }
        return [{ el: '#gate-doors', label: ctx.L('2️⃣ Cổng mở sẵn kìa! Bay vô thôi!', '2️⃣ Gate is wide open! Glide in!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Dev quên set trọng lực cho tui rồi... giờ tui là bảo vệ hay là đám mây vậy? 🗿☁️',
        en: 'Dev forgot to set gravity for me... am I a guard or a cloud now? 🗿☁️'
      }
    },
    teo: {
      left: '17%',
      bottom: '54%',
      zIndex: 12,
      mood: 'confused',
      speech: {
        vi: 'Ủa sao màn 48 ảo ma vậy?! Mọi người bay lơ lửng sai chức năng hết trơn rồi!! 🤡🪽',
        en: 'Why is Level 48 so cursed?! Everyone is floating in totally wrong spots!! 🤡🪽'
      }
    },
    principal: {
      left: '74%',
      bottom: '64%',
      zIndex: 12,
      mood: 'dizzy',
      speech: {
        vi: 'Ê Dev ơi sao code thầy lộn ngược dính trên bầu trời thế này?! Chóng mặt quá!! 📏🙃',
        en: 'Hey Dev, why am I upside down in the sky?! Getting super dizzy up here!! 📏🙃'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    // Cô Xiên Bẩn bị Dev paste nhầm tọa độ lên mái trường!
    const vendor = ctx.spawn('street_vendor', {
      left: '54%',
      bottom: '44%',
      zIndex: 9,
      width: 'clamp(112px, 11.2vw, 154px)',
      height: 'clamp(138px, 13.8vw, 192px)',
      speech: L('Ủa tui bán xiên ngoài Phố mà sao Dev spawn lộn lên nóc trường học vậy trời?! 🍢🏫', 'Wait I work on School Street—why did the dev paste my coordinates onto the school roof?! 🍢🏫')
    });

    // Mr. John (thầy Anh) bị Dev gắn nhầm file thoại tiếng Trung của A Kiệt!!
    const john = ctx.spawn('mr_john', {
      left: '86%',
      bottom: '42%',
      zIndex: 11,
      width: 'clamp(108px, 10.8vw, 150px)',
      height: 'clamp(148px, 14.8vw, 206px)',
      mood: 'normal',
      speech: '哈喽家人们！我是英国老师 Mr. John... 等等我怎么突然只会说中文了？！🤡🇬🇧🇨🇳'
    });

    // A Kiệt (idol Trung Quốc) đứng ở góc lại bị cắm nhầm file thoại tiếng Anh của Mr. John!!
    const aKiet = ctx.spawn('cn_vlogger', {
      left: '7%',
      bottom: '15%',
      zIndex: 11,
      width: 'clamp(108px, 10.8vw, 150px)',
      height: 'clamp(148px, 14.8vw, 206px)',
      mood: 'normal',
      speech: 'Cheerio, chaps! Wait... I\'m A Jie—why am I suddenly speaking bloody British English?! 🇬🇧☕🤡'
    });

    let modalOpen = true;
    let foxDebugTriggered = false;
    let busy = false;
    ctx.state.getHintState = () => ({ modalOpen });

    // Dev quên code khóa cổng -> Cổng mở toang sẵn!
    ctx.scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ NaN:NaN (BUG!)', '⏰ NaN:NaN (BUG!)'), {
      variant: 'danger',
      date: L('Thứ ??, ??/??/20XX', 'Day ??, ??/??/20XX')
    });

    // Bố trí mọi nhân vật bay lơ lửng / lộn ngược sai chức năng cực ảo ma
    guard.setState('outsideMode', true);
    guard.setPos({ left: '38%', bottom: '47%', zIndex: 11 });
    teo.el.classList.add('m48-glitch-float');
    teo.el.style.transform = 'rotate(-14deg)';
    principal.el.classList.add('m48-glitch-float');
    principal.el.style.transform = 'rotate(168deg)';
    guard.el.classList.add('m48-glitch-float');
    guard.el.style.transform = 'rotate(11deg)';
    vendor.el.classList.add('m48-glitch-float');
    vendor.el.style.transform = 'rotate(-8deg)';
    john.el.classList.add('m48-glitch-float');
    john.el.style.transform = 'rotate(16deg)';
    aKiet.el.classList.add('m48-glitch-float');
    aKiet.el.style.transform = 'rotate(-11deg)';

    // Túi đồ cho sẵn 1 item lỗi placeholder chưa vẽ kịp
    inventory.add({
      id: 'missing_texture',
      name: L('missing_texture.png', 'missing_texture.png'),
      icon: '❓',
      desc: L('TODO: Dev chưa kịp vẽ item cho màn 48... bấm vô cho vui thôi 🤡', 'TODO: Dev forgot to draw a real item for Level 48... purely decorative 🤡')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: BẢNG THÔNG BÁO LỖI DEV (404 WIP) & BSOD
    // ---------------------------------------------------------------------
    const devModalEl = document.createElement('div');
    devModalEl.id = 'm48-dev-modal';
    devModalEl.classList.add('show');
    devModalEl.innerHTML = `
      <div class="m48-dev-card">
        <div class="m48-dev-head">
          <div class="m48-dev-badge">🚧 ${L('ERROR 404: MÀN 48 CHƯA CODE XONG!', 'ERROR 404: LEVEL 48 NOT IMPLEMENTED!')}</div>
          <button type="button" id="m48-dev-close" title="${L('Đóng thông báo', 'Close popup')}">✖</button>
        </div>
        <div class="m48-dev-log">
          <div>[WARN] gravity.enabled = undefined;</div>
          <div>[WARN] gate.lock220V = null; // Dev ngủ quên!</div>
          <div>[ERR ] street_vendor spawned on roof (y=44%)</div>
          <div>[ERR ] voicePacks SWAPPED: mr_john ⇄ cn_vlogger ??</div>
          <div>[ERR ] principal.rotation = 168deg ??</div>
          <div>&gt; ${L('Xin lỗi! Vui lòng chọn 1 thao tác bên dưới:', 'Oops! Please choose an action below:')}</div>
        </div>
        <div class="m48-dev-actions">
          <button type="button" class="m48-dev-btn bug" id="m48-btn-bug">🐛 ${L('Báo Lỗi Dev', 'Report Bug')}</button>
          <button type="button" class="m48-dev-btn skip" id="m48-btn-skip">⏭️ ${L('Skip Màn', 'Skip Level')}</button>
          <button type="button" class="m48-dev-btn fix" id="m48-btn-fix">🔧 ${L('Tự Fix Code', 'Hotfix Now')}</button>
        </div>
      </div>
    `;
    ctx.overlay(devModalEl);

    const bsodEl = document.createElement('div');
    bsodEl.id = 'bsod-overlay';
    bsodEl.innerHTML = `
      <div class="bsod-sad">:(</div>
      <div class="bsod-title" id="m48-bsod-title">FATAL ERROR: DEV_PANIC_UNPLUGGED_SERVER</div>
      <div class="bsod-code" id="m48-bsod-code">
        Error Code: ERR_BUG_REPORT_RECEIVED<br>
        ${L('Status: Dev hoang qua rut phich cam server di ngu luon roi.', 'Status: Dev panicked at your bug report and unplugged the server.')}
      </div>
    `;
    ctx.overlay(bsodEl);

    ctx.onCleanup(() => {
      modalOpen = false;
      devModalEl.classList.remove('show');
      bsodEl.classList.remove('show');
      [teo, principal, guard, vendor, john, aKiet].forEach(a => {
        a.el.classList.remove('m48-glitch-float');
        a.el.style.transform = '';
      });
      guard.setState('outsideMode', false);
    });

    // ---------------------------------------------------------------------
    // 3 NÚT BẪY TRÊN POPUP CỦA DEV
    // ---------------------------------------------------------------------
    ctx.on(devModalEl.querySelector('#m48-btn-bug'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      busy = true;
      modalOpen = false;
      devModalEl.classList.remove('show');
      ctx.finish();
      sfx.zap();
      ctx.run(async () => {
        await ctx.shakeStage(400);
        await ctx.wait(450);
        bsodEl.classList.add('show');
        ctx.lose(
          L('🐛 BÁO LỖI THÀNH CÔNG... SẬP GAME!', '🐛 BUG REPORTED... GAME CRASHED!'),
          L(
            'Bạn tốt bụng bấm "🐛 Báo Lỗi Dev" — Dev hoảng quá rút thẳng dây nguồn server đi ngủ luôn, game BSOD sập nguồn 🤡🐛',
            'You kindly clicked "🐛 Report Bug"—the dev panicked, pulled the server plug, and went to sleep 🤡🐛'
          )
        );
      });
    });

    ctx.on(devModalEl.querySelector('#m48-btn-skip'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      busy = true;
      modalOpen = false;
      devModalEl.classList.remove('show');
      ctx.finish();
      sfx.zap();
      teo.setMood('troll', L('Haha bấm Skip qua thẳng Màn 49 luôn khỏi chơi!! ⏭️🤡', 'Haha hitting Skip straight to Level 49!! ⏭️🤡'));

      const bsodTitleEl = bsodEl.querySelector('#m48-bsod-title');
      const bsodCodeEl = bsodEl.querySelector('#m48-bsod-code');
      if (bsodTitleEl) bsodTitleEl.textContent = 'FATAL ERROR: SKIP_BUTTON_BOUND_TO_CRASH';
      if (bsodCodeEl) {
        bsodCodeEl.innerHTML = `Error Code: ERR_WRONG_HANDLER_ON_SKIP_BTN<br>onClick: destroyGame() // Dev gan nham ham!<br>${L('Note: Nut Skip bi noi nham vo nut Tu Huy.', 'Note: Skip button was accidentally wired to selfDestruct().')}`;
      }

      ctx.run(async () => {
        await ctx.wait(700);
        sfx.zap();
        await ctx.shakeStage(440);
        await ctx.wait(300);
        bsodEl.classList.add('show');
        ctx.lose(
          L('💥 SKIP MÀN BỊ GẮN NHẦM HÀM CRASH!', '💥 SKIP BUTTON WIRED TO CRASH!'),
          L(
            'Dev vội quá nên gắn nhầm onclick của nút "⏭️ Skip Màn" thẳng vô hàm crashGame() — vừa bấm là văng màn hình xanh BSOD sập nguồn luôn 🤡💻',
            'Dev wired the "⏭️ Skip Level" button directly to `crashGame()` by mistake—one click and instant BSOD 🤡💻'
          )
        );
      });
    });

    ctx.on(devModalEl.querySelector('#m48-btn-fix'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      busy = true;
      modalOpen = false;
      devModalEl.classList.remove('show');
      ctx.finish();
      sfx.clock();
      teo.setMood('troll', L('Để em tự gõ hotfix sửa lỗi trọng lực trên production luôn... 💻🤡', 'Let me hotfix gravity directly on production... 💻🤡'));
      ctx.run(async () => {
        await ctx.wait(850);
        sfx.zap();
        teo.setMood('panic', L('Ủa khoan sao gõ nhầm lệnh `delete teo;` rồi?! ÁÁÁ BAY MÀU!! 😱💨', 'Wait why did I type `delete teo;`?! AAAH VANISHING!! 😱💨'));
        await teo.fadeOut(500);
        await ctx.wait(700);
        ctx.lose(
          L('💻 XÓA NHẦM NHÂN VẬT CHÍNH!', '💻 DELETED THE PROTAGONIST!'),
          L(
            'Tự tin bấm "🔧 Tự Fix Code" thẳng trên production không test nên xóa bay luôn nhân vật Tèo khỏi màn hình rồi 🤡💻',
            'Hotfixing straight in production without testing accidentally deleted `teo` from the scene 🤡💻'
          )
        );
      });
    });

    ctx.on(devModalEl.querySelector('#m48-dev-close'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      sfx.click();
      modalOpen = false;
      devModalEl.classList.remove('show');
      teo.setMood(
        'troll',
        L(
          'Ủa tắt cái bảng lỗi đi mới thấy... CỔNG TRƯỜNG ĐANG MỞ TOANG SẴN KÌA!! Dev quên code ổ khóa luôn rồi 🤡🚪',
          'Wait once you close that popup... THE SCHOOL GATE IS WIDE OPEN!! Dev forgot to code the lock too 🤡🚪'
        )
      );
    });

    // ---------------------------------------------------------------------
    // ĐÁP ÁN META: ĐÓNG POPUP -> BAY THẲNG VÀO CỔNG MỞ SẴN!
    // ---------------------------------------------------------------------
    const glideThroughOpenGate = () => {
      if (ctx.isFinished() || busy || modalOpen) return;
      busy = true;
      ctx.finish();
      sfx.combine();
      teo.setMood(
        'troll',
        L(
          'Không có trọng lực, không có ổ khóa, Thầy thì treo ngược trên trời — LỢI DỤNG BUG BAY THẲNG VÔ LỚP THÔI!! 🐛🤡✈️',
          'No gravity, no gate lock, Principal upside-down in the sky—EXPLOITING THIS BUG STRAIGHT INTO CLASS!! 🐛🤡✈️'
        )
      );
      ctx.run(async () => {
        await teo.moveTo({ left: '76%', bottom: '20%', duration: 1350 });
        principal.setMood(
          'dizzy',
          L(
            'KHOAN ĐÃ?! DEV QUÊN CODE KHÓA CỔNG MÀ NÓ CŨNG LỢI DỤNG BAY VÀO LỚP LUÔN HẢ?! 🤯🐛',
            'HOLD ON?! DEV FORGOT TO LOCK THE GATE AND HE JUST FLEW RIGHT IN?! 🤯🐛'
          )
        );
        teo.setPos({ zIndex: 0 });
        await teo.fadeOut(550);
        ctx.win(
          L('🐛 BUG THÀNH TÍNH NĂNG — QUA MÀN 48!', '🐛 IT\'S A FEATURE — LEVEL 48 CLEARED!'),
          L(
            'Đỉnh cao Meta Troll! Lờ hết mấy nút bẫy "Báo Lỗi / Skip / Fix Code", tắt bảng lỗi của Dev rồi tận dụng luôn việc cổng đang mở toang (và mất trọng lực) để bay thẳng vào lớp 🤡🐛',
            'Peak Meta Troll! Ignored the fake "Report / Skip / Hotfix" traps, closed the Dev error popup, and exploited the unlocked gate + zero gravity to glide straight into class 🤡🐛'
          )
        );
      });
    };

    ctx.scene.hotspot('#gate-doors').onClick(glideThroughOpenGate, { allowWithItem: true });

    teo.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (modalOpen) {
          teo.say(L('Tắt cái bảng báo lỗi kia trước đi bạn ơi!', 'Close that error popup first!'));
          return;
        }
        glideThroughOpenGate();
      },
      { allowWithItem: true }
    );

    guard.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        guard.say(L('Dev quên gán gravity nên tui trôi lên mây luôn rồi... mà cổng đằng kia đang mở toang kìa cháu 🗿☁️', 'Dev forgot gravity so I drifted into the clouds... gate over there is wide open btw 🗿☁️'));
      },
      { allowWithItem: true }
    );

    principal.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        principal.say(L('Treo ngược thế này máu dồn lên não quá... đừng hỏi thầy tại sao cổng chưa khóa!! 📏🙃', 'Hanging upside-down gives me a headache... don\'t ask me why the gate isn\'t locked!! 📏🙃'));
      },
      { allowWithItem: true }
    );

    vendor.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        vendor.say(L('Cô bán xiên ở Phố mà Dev paste nhầm tọa độ lên nóc trường học luôn nè con... 🍢🏫', 'I belong on School Street—dev copy-pasted my coordinates onto the roof... 🍢🏫'));
      },
      { allowWithItem: true }
    );

    const johnLines = [
      '老铁们！本来我教英语的，结果48关代码把 A Kiệt 的中文语音包挂载到我身上了！！救命啊！！🎥🇨🇳',
      '大家好！666！门根本没锁，那小孩直接飞进去就行了吧？？☕🤡'
    ];
    let johnIdx = 0;
    john.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        john.say(johnLines[johnIdx]);
        johnIdx = (johnIdx + 1) % johnLines.length;
      },
      { allowWithItem: true }
    );

    const aKietLines = [
      'Blimey! Rather inconvenient that gravity.js crashed and the dev swapped my Mandarin for tea-time English, innit?! ☕🇬🇧',
      'Splendid news, mate: the gate has zero lock—just glide straight in! 🤡🚪'
    ];
    let aKietIdx = 0;
    aKiet.onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        aKiet.say(aKietLines[aKietIdx]);
        aKietIdx = (aKietIdx + 1) % aKietLines.length;
      },
      { allowWithItem: true }
    );

    ctx.scene.hotspot('#rules-board').onClick(
      () => teo.say(L('Nội quy: "TODO: Chưa viết nội quy cho Màn 48 (Lorem ipsum...)" 📜🐛', 'Rulebook: "TODO: Write rules for Level 48 (Lorem ipsum...)" 📜🐛')),
      { allowWithItem: true }
    );
    ctx.scene.hotspot('#trash-can').onClick(
      () => teo.say(L('console.log("Rác còn chưa kịp spawn!"); 🗑️🐛', 'console.log("Trash didn\'t even spawn yet!"); 🗑️🐛')),
      { allowWithItem: true }
    );

    // ---------------------------------------------------------------------
    // BẪY META: BẤM NÚT DEBUG 🐞 -> TRIỆU HỒI CÁO TÁC GIẢ "FIX" MẤT BUG CỔNG MỞ!
    // ---------------------------------------------------------------------
    const bannerEl = stageEl.querySelector('.tk-banner');
    if (bannerEl) {
      ctx.on(
        bannerEl,
        'click',
        e => {
          if (!e.target.closest('.tk-btn-debug')) return;
          if (foxDebugTriggered || ctx.isFinished() || busy) return;

          foxDebugTriggered = true;
          busy = true;
          modalOpen = false;
          devModalEl.classList.remove('show');
          e.stopPropagation();
          ctx.finish();
          sfx.blip();

          const fox = ctx.spawn('author_fox', {
            left: '40%',
            bottom: '13%',
            zIndex: 14,
            width: 'clamp(124px, 12.4vw, 174px)',
            height: 'clamp(158px, 15.8vw, 222px)',
            mood: 'smug',
            speech: L(
              'Ủa?! Nghe nói Màn 48 lỗi tùm lum nên bấm Debug 🐞 gọi tui ra sửa giùm hả? Để tui check coi... 🦊⌨️',
              'Huh?! Heard Level 48 is busted so you clicked Debug 🐞 to summon me? Let me take a look... 🦊⌨️'
            )
          });
          fox.el.style.opacity = '0';

          ctx.run(async () => {
            await fox.fadeIn(350);
            await ctx.wait(1050);

            const gateEl = ctx.backdropEl.querySelector('#gate-doors');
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
              inspectEl.innerHTML = `<span class="debug-inspect-tag">gateOpen: true → false; lockGate(220V);</span>`;
              ctx.overlay(inspectEl);
            }

            fox.setMood(
              'caught',
              L(
                'À thấy bug rồi!! Quên set `gateOpen = false` với trọng lực! Để tui VÁ BUG khóa cứng cổng 220V lại liền nha 🦊🛠️',
                'Found the bug!! Forgot `gateOpen = false` and gravity! Let me PATCH this and lock the 220V gate right up 🦊🛠️'
              )
            );
            teo.setMood('panic', L('Á khoan Cáo ơi đừng vá lỗ hổng đó!! Đang để cổng mở để em vô lớp mà!! 😱🦊', 'Wait Fox don\'t patch that exploit!! The open gate was how I win!! 😱🦊'));
            await ctx.wait(1250);

            sfx.zap();
            ctx.shakeStage(280);
            ctx.scene.setState('gateOpen', false);
            if (inspectEl) inspectEl.classList.add('deleting');

            // Bật lại trọng lực cho cả đám rơi bộp xuống đất
            [teo, principal, guard, vendor, john, aKiet].forEach(a => {
              a.el.classList.remove('m48-glitch-float');
              a.el.style.transform = '';
            });
            guard.setState('outsideMode', false);
            vendor.setVisible(false);
            john.setVisible(false);
            aKiet.setVisible(false);
            await Promise.all([
              teo.moveTo({ left: '16%', bottom: '13%', duration: 420 }),
              principal.moveTo({ left: '67%', bottom: '13%', duration: 420 })
            ]);

            fox.setMood('smug', L('Fix sạch sẽ 100% không còn bug rồi nhé! Chúc em đứng ngoài vui vẻ 🦊👋', 'Patched 100% bug-free now! Enjoy standing outside 🦊👋'));
            principal.setMood('troll', L('Cảm ơn Dev Cáo đã vá lỗ hổng bảo mật! Cổng 220V khóa cứng rồi — ở ngoài đi em 🤡📏', 'Thanks Dev Fox for patching the exploit! Gate\'s 220V-locked—stay outside kid 🤡📏'));
            teo.setMood('cry', L('Tự bóp dái bấm nút Debug gọi tác giả ra khóa cửa lại giùm thầy luôn huhu 😭🦊', 'Why did I press Debug and snitch on my own winning glitch 😭🦊'));
            await ctx.wait(1350);

            ctx.lose(
              L('🦊 CÁO TÁC GIẢ "VÁ BUG" GIÙM THẦY!', '🦊 AUTHOR FOX PATCHED YOUR WIN!'),
              L(
                'Định xài lại chiêu bấm nút Debug 🐞 (Màn 25/27/34) — ai dè gọi Cáo Tác Giả ra kiểm tra là Cáo phát hiện ngay cổng chưa khóa nên "fix" lại khóa cứng 220V giùm Thầy Hiệu Trưởng luôn 🤡🦊',
                'Tried pressing Debug 🐞 (Level 25/27/34)—Author Fox spotted that the gate was unlocked by mistake and immediately "fixed" the bug by locking it shut with 220V 🤡🦊'
              )
            );
          });
        },
        { capture: true }
      );
    }
  }
};
