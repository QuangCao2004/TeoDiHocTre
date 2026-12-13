import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createBsodOverlay } from '../../shared/ui.js';

export const level69 = {
  id: 'level_69',
  styles: [new URL('./level69.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 69: 9',
    en: 'Level 69: 9'
  },
  hint: {
    vi: 'Ủa cổng mở sẵn, Thầy đứng đơ... mà sao nay lại ghi Màn 9 thế kia?! 🦊🤡',
    en: 'Wait—gate is open, Principal is frozen... and why does it say Level 9 up there?! 🦊🤡'
  },
  hints: [
    {
      vi: 'Đừng suy nghĩ sâu xa làm gì! Không ai hiểu tại sao Cáo Dev lại leo lên đứng trên thanh tiêu đề, còn cổng trường thì mở toang sẵn...',
      en: "Don't overthink it! Nobody has any idea why Dev Fox is standing on the title bar while the school gate is wide open..."
    },
    {
      vi: 'Thầy Hiệu Trưởng đang hoang mang tột độ vì tưởng hôm nay là Màn 9 — tranh thủ lúc thầy chưa kịp load, bấm thẳng vào Cổng Trường đang mở là xong.',
      en: 'The Principal is too bewildered thinking today is somehow Level 9 — while his brain is buffering, just click the open School Gate.'
    },
    {
      text: {
        vi: 'Bấm thẳng vào Cổng Trường đang mở sẵn ở bên phải để Tèo đi thẳng vào lớp qua màn luôn! 🤡🚪',
        en: 'Click directly on the wide-open School Gate on the right so Tèo walks straight into class! 🤡🚪'
      },
      getTargets: ctx => [
        {
          el: '#m69-gate-hitbox',
          label: ctx.L('Cổng mở sẵn! Bấm vào đây qua luôn 🤡', 'Gate is open! Click here to win 🤡')
        }
      ]
    }
  ],
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: {
      mood: 'blank'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ủa... sao nay tự dưng thành Màn 9 rồi?! Cổng thì mở sẵn, Thầy thì đứng đơ, còn Cáo Dev leo lên trên kia đứng làm gì không biết?! 🤡',
        en: 'Wait... why is it Level 9 all of a sudden?! Gate is wide open, Principal is frozen, and what is Dev Fox even doing up there?! 🤡'
      }
    },
    principal: {
      left: '83%',
      bottom: '13%',
      zIndex: 11,
      mood: 'dizzy',
      speech: {
        vi: 'Ủa... khoan đã... hôm nay là Màn 9 hả?! Sao cổng mở toang mà trên đầu lại có con Cáo đứng ngay thanh tiêu đề vậy?! 😵‍💫🦊',
        en: 'Wait... hold on... is today Level 9?! Why is the gate wide open and why is a Fox standing on the title bar?! 😵‍💫🦊'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let won = false;

    scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 15/05/20XX', 'Fri, 15/05/20XX')
    });

    // Tách chữ số "6" trong "Màn 69" / "Level 69" để Cáo Dev đứng che đúng chỗ đó mà vẫn chừa số "9"
    const titleEl = stageEl.querySelector('.tk-level-title');
    const rawTitle = titleEl?.textContent || '';
    const idx69 = rawTitle.indexOf('69');
    if (titleEl && idx69 >= 0) {
      const before = rawTitle.slice(0, idx69);
      const after = rawTitle.slice(idx69 + 1);
      titleEl.textContent = '';
      titleEl.appendChild(document.createTextNode(before));
      const sixSpan = document.createElement('span');
      sixSpan.className = 'm69-six';
      sixSpan.textContent = '6';
      titleEl.appendChild(sixSpan);
      titleEl.appendChild(document.createTextNode(after));
    }

    ctx.onCleanup(() => {
      if (titleEl && titleEl.isConnected && rawTitle) {
        titleEl.textContent = rawTitle;
      }
    });

    // Spawn Cáo Dev và đưa lên lớp stage overlay (z-index 33 > .tk-banner 30) để đứng che số "6"
    const foxIntroLine = L(
      'À... không có gì đâu! Tui đứng đây test độ bền thanh tiêu đề chút thôi... Cổng mở kìa, bạn đi vô học lẹ đi nha 🦊🕶️',
      "Oh... nothing to see here! Just stress-testing the title bar a little... Gate's open, go ahead into class! 🦊🕶️"
    );
    const fox = ctx.spawn('author_fox', {
      left: '38%',
      bottom: 'auto',
      zIndex: 33,
      mood: 'smug',
      speech: foxIntroLine,
      autoHideInitialSpeech: false
    });
    ctx.overlay(fox.el);
    fox.say(foxIntroLine, { silent: true, autoHide: 8500 });

    // Hitbox phủ trọn khoảng trống cánh cổng đang mở để bấm chỗ nào trong cổng cũng thắng
    const gateHitbox = document.createElement('button');
    gateHitbox.id = 'm69-gate-hitbox';
    gateHitbox.type = 'button';
    gateHitbox.setAttribute('aria-label', L('Cổng trường đang mở', 'Open school gate'));
    ctx.overlay(gateHitbox);

    const syncLayout = () => {
      const sixEl = titleEl?.querySelector('.m69-six');
      const stageRect = stageEl.getBoundingClientRect();
      if (sixEl && stageRect.width) {
        const sixRect = sixEl.getBoundingClientRect();
        if (sixRect.width > 0) {
          const uiScale =
            parseFloat(getComputedStyle(stageEl).getPropertyValue('--tk-ui-scale')) || 1;
          const foxW = 68 * uiScale;
          const foxH = 92 * uiScale;
          const sixCenterX = sixRect.left - stageRect.left + sixRect.width / 2;
          const sixCenterY = sixRect.top - stageRect.top + sixRect.height / 2;
          const leftPx = sixCenterX - foxW * 0.5;
          const topPx = Math.max(0, sixCenterY - foxH * 0.27);

          fox.el.style.left = `${leftPx.toFixed(1)}px`;
          fox.el.style.top = `${topPx.toFixed(1)}px`;
          fox.el.style.bottom = 'auto';
          fox.el.style.width = `${foxW.toFixed(1)}px`;
          fox.el.style.height = `${foxH.toFixed(1)}px`;
        }
      }

      const tl = worldToStage(stageEl, 836, 326);
      const br = worldToStage(stageEl, 1088, 542);
      gateHitbox.style.left = `${Math.round(tl.x)}px`;
      gateHitbox.style.top = `${Math.round(tl.y)}px`;
      gateHitbox.style.width = `${Math.max(24, Math.round(br.x - tl.x))}px`;
      gateHitbox.style.height = `${Math.max(24, Math.round(br.y - tl.y))}px`;
    };

    syncLayout();
    observeStageLayout(ctx, syncLayout);
    ctx.run(async () => {
      await ctx.wait(40);
      syncLayout();
      if (document.fonts?.ready) {
        await document.fonts.ready;
        if (!ctx.isFinished()) syncLayout();
      }
    });

    // ---------------------------------------------------------------------
    // CÁCH THẮNG DUY NHẤT: BẤM VÀO CỔNG TRƯỜNG ĐANG MỞ SẴN!
    // ---------------------------------------------------------------------
    const handleWin = () => {
      if (won || ctx.isFinished()) return;
      won = true;
      gateHitbox.style.pointerEvents = 'none';
      gateHitbox.classList.add('is-done');
      ctx.finish();
      sfx.combine();

      teo.setMood(
        'troll',
        L(
          'Cổng mở sẵn, Thầy thì đứng lag, Cáo Dev thì tự dưng đứng hóng gió trên kia... Em xin phép đi thẳng vào lớp luôn nha!! 🤡💨',
          "Gate's wide open, Principal's brain is buffering, and Dev Fox is randomly chilling up there... Don't mind if I just walk right in!! 🤡💨"
        )
      );
      principal.setMood(
        'dizzy',
        L(
          'Ơ... khoan... nó đi vào thật luôn kìa?! Màn 9 kiểu gì mà kỳ cục vậy trời?! 😵‍💫📏',
          'Wait... hold on... he actually walked right in?! What kind of Level 9 is this?! 😵‍💫📏'
        )
      );
      fox.setMood(
        'caught',
        L(
          'À ừ đúng rồi, cứ vô học đi bạn ơi!! Tui... tui chỉ đứng đây ngắm mây xíu nữa thôi, đừng nhìn lại nha!! 🦊💦',
          "Yeah yeah, go right ahead to class!! I'm... I'm just gonna admire the clouds from up here a bit longer, don't look back!! 🦊💦"
        )
      );

      ctx.run(async () => {
        await ctx.wait(850);
        await teo.moveTo({ left: '72%', duration: 1150 });
        await teo.fadeOut(450);
        ctx.win(
          L('Qua Màn 9', 'Level 9'),
          'Nice'
        );
      });
    };

    ctx.on(gateHitbox, 'click', e => {
      e.stopPropagation();
      handleWin();
    });
    scene.hotspot('#gate-doors').onClick(handleWin);

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC TẤU HÀI VỚI NHÂN VẬT & CẢNH
    // ---------------------------------------------------------------------
    const foxLines = [
      {
        mood: 'caught',
        text: L(
          'Ủa đừng có đẩy tui! Tui đang làm nhiệm vụ... bảo trì pixel ngay chỗ này thôi, không có che cái gì hết á 🤡🦊',
          "Hey don't push me! I'm just doing... routine pixel maintenance right here, definitely not hiding anything 🤡🦊"
        )
      },
      {
        mood: 'smug',
        text: L(
          'Trên đây mát lắm, view cổng trường hơi bị chill. Cổng mở sẵn rồi kìa, bạn vô lớp đi chứ đứng ngó tui hoài vậy?! 🦊💦',
          "It's breezy up here, great view of the school gate. Gate's wide open—go to class already, why keep staring at me?! 🦊💦"
        )
      },
      {
        mood: 'rage',
        text: L(
          'Thiệt sự chỉ là đứng hóng gió thôi! Ở dưới ghi Màn 9 rõ ràng thế còn gì, hỏi lắm thế!! 🦊🔥',
          "Seriously, I'm just catching a breeze! It clearly says Level 9 right there, stop asking questions!! 🦊🔥"
        )
      }
    ];
    const bsod = createBsodOverlay(ctx, {
      title: L(
        'FATAL ERROR: CAO_TAC_GIA_PATIENCE_OVERFLOW',
        'FATAL ERROR: AUTHOR_FOX_PATIENCE_OVERFLOW'
      ),
      codeHtml: `
        Error Code: 0x00000069 (ERR_NHAY_QUA_MUC)<br>
        Module: AuthorFox_Level69_Banner.js<br>
        ${L(
          'Reason: Cong mo san khong chiu vo, bam choc Cao toi 9 lan (chui lan 3) lam sap nguon game...',
          'Reason: Gate was wide open, yet you poked Author Fox 9 times (3rd rage) and crashed the game...'
        )}
      `
    });

    let foxIdx = 0;
    let foxRageCount = 0;
    let foxBsodTriggered = false;
    fox.onClick(() => {
      if (won || foxBsodTriggered || ctx.isFinished()) return;
      const line = foxLines[foxIdx];
      foxIdx = (foxIdx + 1) % foxLines.length;
      sfx.blip();
      fox.setMood(line.mood, line.text);
      fox.shake(260);

      if (line.mood === 'rage') {
        foxRageCount += 1;
        if (foxRageCount >= 3) {
          foxBsodTriggered = true;
          ctx.finish();
          ctx.run(async () => {
            sfx.zap();
            await ctx.shakeStage(360);
            await ctx.wait(900);
            sfx.lose();
            bsod.show();
            ctx.lose(
              L('💻 BSOD: Bị Cáo Cho Sập Nguồn!', '💻 BSOD: Crashed by Author Fox!'),
              L(
                'Bấm nhây 9 lần khiến Cáo Tác Giả chửi tới lần thứ 3 rồi sập nguồn ném thẳng Màn Hình Xanh (0x00000069) vào mặt! Lần sau vô thẳng cổng trường đi nha 🦊🤡',
                'You poked Author Fox 9 times and made him snap 3 times—instant Blue Screen (0x00000069) for being too stubborn! Just walk through the open gate next time 🦊🤡'
              )
            );
          });
        }
      }
    });

    const principalLines = [
      L(
        'Thầy còn đang chưa load nổi... rõ ràng hôm qua mới Màn 68 mà nay tự dưng quay lại Màn 9 là sao?! 😵‍💫',
        "I still can't process this... yesterday was Level 68, how did we suddenly loop back to Level 9?! 😵‍💫"
      ),
      L(
        'Không hiểu sao cổng lại mở sẵn, cũng không hiểu sao Cáo Dev lại leo lên đứng ngay chữ... chắc lỗi hiển thị? 🗿',
        "No idea why the gate is open, and no idea why Dev Fox is standing on the title... maybe a UI glitch? 🗿"
      ),
      L(
        'Thầy lú thật sự rồi, trên bảng ghi mỗi số 9 thế kia thì thầy biết xử lý kiểu gì bây giờ?! 😵‍💫',
        'My brain is completely fried—if the banner only says 9, how am I supposed to enforce the rules?! 😵‍💫'
      )
    ];
    let principalIdx = 0;
    principal.onClick(() => {
      if (ctx.isFinished()) return;
      sfx.blip();
      principal.say(principalLines[principalIdx]);
      principalIdx = (principalIdx + 1) % principalLines.length;
    });

    const guardLines = [
      L(
        '... (Vô tri) Màn 9 hả? Tui cũng không hiểu sao hôm nay lại là Màn 9 luôn 🗿',
        '... (Blank) Level 9? Yeah, I have no clue why we are at Level 9 today either 🗿'
      ),
      L(
        '... (Vô tri) Tự dưng có con cáo đứng trên thanh tiêu đề, chắc nó thích chỗ cao. Cổng mở kìa, vô đi cháu 🗿',
        '... (Blank) Random fox standing on the title bar—guess he likes high places. Gate is open, head on in kiddo 🗿'
      )
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    teo.onClick(() => {
      if (ctx.isFinished()) return;
      teo.setMood(
        'troll',
        L(
          'Cổng mở toang sẵn rồi kìa! Bấm thẳng vào cổng trường để đi vô luôn đi chờ chi nữa 🤡🚪',
          "The gate's wide open! Click right on the school gate and stroll in, what are you waiting for?! 🤡🚪"
        )
      );
    });

    hud.onBadgeClick(() => {
      if (ctx.isFinished()) return;
      sfx.clock();
      fox.setMood(
        'smug',
        L(
          'Đừng tua giờ nữa bạn ơi, bấm thẳng vô cái cổng đang mở sẵn kia kìa!! 🦊⏰',
          'Stop messing with the clock, click the wide-open gate right there!! 🦊⏰'
        )
      );
    });

    scene.hotspot('#rules-board').onClick(() => {
      if (ctx.isFinished()) return;
      teo.say(L('Nội quy Màn 9: "Ủa sao cổng mở sẵn vậy?" — Không hiểu luôn 📜🤔', 'Level 9 Rules: "Wait why is the gate already open?" — Nobody knows 📜🤔'));
    });

    scene.hotspot('#trash-can').onClick(() => {
      if (ctx.isFinished()) return;
      teo.say(
        L(
          'Trong thùng rác toàn giấy note ghi "Màn 9"... ủa khoan sao lại là số 9?! 🗑️🤡',
          'Trash can is full of sticky notes saying "Level 9"... wait why is it 9?! 🗑️🤡'
        )
      );
    });

    scene.hotspot('#foreground-bushes').onClick(() => {
      if (ctx.isFinished()) return;
      teo.say(
        L(
          'Bụi cây cũng đứng hình không hiểu chuyện gì đang xảy ra... 🌿😶',
          'Even the bushes are frozen, completely clueless about what is going on... 🌿😶'
        )
      );
    });

    scene.hotspot('#school-clock').onClick(() => {
      if (ctx.isFinished()) return;
      teo.say(
        L(
          'Đồng hồ chỉ 07:15 mà tiêu đề lại ghi Màn 9, chắc vũ trụ bị lag nhẹ ⏰😵‍💫',
          'Clock says 07:15 while the title says Level 9—must be a slight lag in the universe ⏰😵‍💫'
        )
      );
    });

    scene.hotspot('#left-wall').onClick(() => {
      if (ctx.isFinished()) return;
      teo.say(
        L(
          'Cổng mở toang rồi ai thèm trèo tường nữa trời?! 🧱🤡',
          'The gate is wide open—who on earth would climb the wall?! 🧱🤡'
        )
      );
    });
  }
};
