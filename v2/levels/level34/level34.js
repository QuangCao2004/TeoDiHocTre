export const level34 = {
  id: 'level_34',
  styles: [new URL('./level34.css', import.meta.url).href],
  category: 'meta',
  title: { vi: 'Màn 34: Thế Giới Lộn Ngược', en: 'Level 34: Upside-Down World' },
  hint: {
    vi: 'Trời đất đảo lộn 180° hết rồi! Đừng có vội chữa chóng mặt cho Thầy... nhưng cũng đừng để Tèo sảng theo nha 🙃😵‍💫',
    en: "Everything is flipped 180° upside down! Don't cure the Principal's dizziness too soon... but don't let Tèo lose his grip either 🙃😵‍💫"
  },
  hints: [
    {
      vi: 'Cả ngôi trường, cổng chính, Bác Bảo Vệ lẫn Tèo đều bị lật ngược 180°, còn Thầy Hiệu Trưởng thì đang chóng mặt! Đừng bấm "⬆️ Lật về 0°" khi Thầy còn đứng ở cổng kẻo Thầy tỉnh táo tóm Tèo ngay.',
      en: 'The whole school, gate, Security Guard, and Tèo are flipped 180°, and the Principal is super dizzy! Do NOT hit "⬆️ Flip to 0°" while the Principal is still at the gate or he\'ll recover and catch Tèo.'
    },
    {
      vi: 'Bấm "🌀 Xoay Mòng Mòng!" 3 lần cho Thầy Hiệu Trưởng tiền đình chạy vô WC trước — nhưng nhớ: Thầy đi rồi thì phải bấm "⬆️ Lật về 0°" lại ngay kẻo Tèo bị lộn ngược sảng quá rơi từ trên cao xuống đất!',
      en: 'Click "🌀 Spin Wildly!" 3 times to make the Principal get vertigo and run to the restroom first—then immediately click "⬆️ Flip to 0°" before Tèo gets too dizzy and plummets from above!'
    },
    {
      text: {
        vi: '1) Bấm "🌀 Xoay Mòng Mòng!" (#m34-btn-spin) 3 lần để Thầy tiền đình chạy vô WC.\n2) Sau khi Thầy chạy mất, bấm "⬆️ Lật về 0°" (#m34-btn-upright) để lật thế giới lại trước khi Tèo rơi xuống đất!',
        en: '1) Click "🌀 Spin Wildly!" (#m34-btn-spin) 3 times until vertigo sends the Principal to the WC.\n2) Once he bolts, click "⬆️ Flip to 0°" (#m34-btn-upright) to right the world before Tèo falls!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.principalGone) {
          return [{ el: '#m34-btn-spin', label: ctx.L('1️⃣ Quay 3 lần đuổi Thầy!', '1️⃣ Spin 3x to drive him off!') }];
        }
        return [{ el: '#m34-btn-upright', label: ctx.L('2️⃣ Mau lật lại về 0°!', '2️⃣ Flip back to 0° now!') }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Tui ngồi lộn ngược quen rồi... nhìn Thầy kia sắp tiền đình tới nơi rồi đó 🙃',
        en: "I'm used to sitting upside down... look at the Principal, he's about to get mega vertigo 🙃"
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Á á sao cả thế giới lộn ngược 180° hết rồi?! Đầu óc quay mòng mòng luôn 🙃',
        en: 'Whoa, why is the entire world flipped 180°?! My head is spinning 🙃'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'dizzy',
      speech: {
        vi: 'Ui da... trời đất quay cuồng quá... nhưng thầy vẫn canh cổng nha em... 😵‍💫',
        en: "Oof... everything is spinning... yet I'm still guarding this gate... 😵‍💫"
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let angle = 180;
    let spinCount = 0;
    let spinning = false;
    let principalGone = false;

    ctx.state.getHintState = () => ({ principalGone });

    scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:45 (🙃)', '⏰ 07:45 (🙃)'), {
      variant: 'danger',
      title: L('Đồng hồ cũng lộn ngược luôn rồi!', 'Even the clock is upside down!'),
      date: L('Thứ 3, 24/03/20XX', 'Tue, 24/03/20XX')
    });

    stageEl.classList.add('m34-active');
    stageEl.style.setProperty('--m34-angle', `${angle}deg`);

    ctx.onCleanup(() => {
      stageEl.classList.remove('m34-active');
      stageEl.style.removeProperty('--m34-angle');
    });

    // Thanh điều khiển góc xoay thế giới
    const rotBarEl = document.createElement('div');
    rotBarEl.id = 'm34-rot-bar';
    rotBarEl.innerHTML = `
      <span id="m34-angle-label">${L('🌍 Thế giới: 180° (Lộn ngược!)', '🌍 World: 180° (Upside down!)')}</span>
      <button type="button" id="m34-btn-upright" class="tk-btn">${L('⬆️ Lật về 0°', '⬆️ Flip to 0°')}</button>
      <button type="button" id="m34-btn-spin" class="tk-btn tk-btn-primary">${L('🌀 Xoay Mòng Mòng!', '🌀 Spin Wildly!')}</button>
    `;
    ctx.overlay(rotBarEl);

    const angleLabelEl = rotBarEl.querySelector('#m34-angle-label');
    const uprightBtn = rotBarEl.querySelector('#m34-btn-upright');
    const spinBtn = rotBarEl.querySelector('#m34-btn-spin');

    // Tèo bị sảng vì lộn ngược quá lâu -> Rơi thẳng từ trên cao xuống đáy màn hình!
    const fallFromUpsideDown = (spinFirst = false) => {
      if (ctx.isFinished() || spinning) return;
      ctx.finish();
      rotBarEl.style.display = 'none';
      if (spinFirst) {
        angle += 360;
        stageEl.style.setProperty('--m34-angle', `${angle}deg`);
      }
      sfx.zap();
      teo.setMood(
        'panic',
        L(
          'Á Á TÈO CŨNG SẢNG LẮM RỒI!! RỚT TỪ TRÊN CAO XUỐNG ĐẤT LUÔN!! 😱🙃',
          "AAAH I'M TOO DIZZY TOO!! FALLING FROM THE CEILING!! 😱🙃"
        )
      );

      ctx.run(async () => {
        await ctx.wait(spinFirst ? 650 : 480);
        await teo.moveTo({ bottom: '118%', duration: 760, easing: 'ease-in' });
        ctx.lose(
          L('🙃 SẢNG QUÁ RỚT ĐÀI!', '🙃 DIZZY WIPEOUT!'),
          L(
            'Thầy chạy vô WC rồi mà không chịu lật thế giới lại — Tèo bị treo ngược sảng quá rơi thẳng từ trên cao xuống đất luôn 🤡',
            'The Principal already bolted to the WC, yet you never flipped the world back—Tèo got too dizzy hanging upside down and plummeted 🤡'
          )
        );
      });
    };

    // Bấm ⬆️ Lật về 0°:
    // - Nếu Thầy vẫn còn ở cổng -> Thầy hết chóng mặt & bắt Tèo!
    // - Nếu Thầy đã chạy vô WC -> Lật xuôi lại an toàn, Tèo bước vào lớp & THẮNG!
    ctx.on(uprightBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || spinning) return;
      ctx.finish();
      sfx.clock();
      angle -= 180;
      stageEl.style.setProperty('--m34-angle', `${angle}deg`);
      rotBarEl.style.display = 'none';

      if (!principalGone) {
        angleLabelEl.textContent = L('🌍 Thế giới: 0° (Bình thường!)', '🌍 World: 0° (Normal!)');
        ctx.run(async () => {
          await ctx.wait(550);
          principal.setMood(
            'strict',
            L('Á! Trời đất hết quay rồi!! TÈO — ĐỨNG LẠI NGAY CHO THẦY!! 📏😠', 'Aha! The spinning stopped!! TÈO — FREEZE RIGHT THERE!! 📏😠')
          );
          teo.setMood('cry', L('Á tự dưng chữa hết chóng mặt cho Thầy luôn rồi!! 😭', 'Ack, I just cured the Principal\'s dizziness for him!! 😭'));
          await ctx.wait(900);
          ctx.lose(
            L('🙃 CHỮA BỆNH GIÚP THẦY RỒI!', '🙃 CURED YOUR OWN ENEMY!'),
            L(
              'Lật thế giới về 0° khi Thầy còn đứng ở cổng giúp Thầy hết chóng mặt ngay lập tức — đúng là tự hủy 🤡',
              'Flipping the world to 0° while the Principal was still at the gate cured his dizziness instantly—classic self-sabotage 🤡'
            )
          );
        });
        return;
      }

      angleLabelEl.textContent = L('🌍 Thế giới: 0° (An toàn!)', '🌍 World: 0° (Safe!)');
      ctx.run(async () => {
        await ctx.wait(750);
        teo.setMood(
          'troll',
          L('Hú hồn!! May mà lật xuôi lại kịp không thì rớt cắm đầu rồi — vô lớp thôi!! 🤡✨', 'Phew!! Good thing we flipped right-side up in time—off to class!! 🤡✨')
        );
        await ctx.wait(850);
        await teo.moveTo({ left: '76%', duration: 1150 });
        await teo.fadeOut(450);
        ctx.win(
          L('🎉 QUA MÀN 34!', '🎉 LEVEL 34 CLEARED!'),
          L(
            'Xoay cho Thầy tiền đình chạy vào WC rồi lật thế giới lại cứu Tèo — pha lật kèo 180° hoàn hảo 🤡',
            'Spun The Principal dizzy into the WC, then flipped gravity back for Tèo — a literal 180° comeback 🤡'
          )
        );
      });
    });

    // Bấm 🌀 Xoay Mòng Mòng!:
    // - Lần 1..2: Thầy chóng mặt tăng dần
    // - Lần 3: Thầy tiền đình chạy vô WC (nhưng thế giới vẫn ngược -> buộc phải lật về 0°!)
    // - Lần 4+: Quay nữa là Tèo sảng rơi từ trên cao xuống đất luôn!
    ctx.on(spinBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || spinning) return;

      if (principalGone) {
        fallFromUpsideDown(true);
        return;
      }

      spinning = true;
      spinCount += 1;
      angle += 360;
      sfx.clock();
      stageEl.style.setProperty('--m34-angle', `${angle}deg`);
      angleLabelEl.textContent = L(`🌍 Đang quay vòng thứ ${spinCount}... 🌀`, `🌍 Spinning lap ${spinCount}... 🌀`);

      if (spinCount === 1) {
        principal.setMood(
          'dizzy',
          L('Ối trời ơi... ai đang xoay cả ngôi trường vậy?! Chóng mặt quá!! 😵‍💫', 'Oh dear... who is spinning the whole school?! So dizzy!! 😵‍💫')
        );
        teo.say(L('Thầy bắt đầu lảo đảo rồi kìa! Xoay thêm nữa đi!! 🌀', "He's starting to wobble! Spin it more!! 🌀"));
        ctx.run(async () => {
          await ctx.wait(720);
          spinning = false;
          angleLabelEl.textContent = L('🌍 Thế giới: 180° (Chóng mặt x1)', '🌍 World: 180° (Dizzy x1)');
        });
        return;
      }

      if (spinCount === 2) {
        principal.setMood(
          'dizzy',
          L('Khoan... đất trời quay như cái máy giặt rồi... buồn nôn quá!! 🤢💫', 'Wait... the world is a washing machine... gonna hurl!! 🤢💫')
        );
        teo.say(
          L(
            'Sắp gục rồi! Thêm 1 vòng nữa là Thầy tiền đình luôn — nhưng Tèo cũng sắp sảng theo rồi á!! 🌀😵',
            'Almost down! One more spin and he gets full vertigo—though I\'m getting dizzy too!! 🌀😵'
          )
        );
        ctx.run(async () => {
          await principal.shake(450);
          await ctx.wait(300);
          spinning = false;
          angleLabelEl.textContent = L('🌍 Thế giới: 180° (Chóng mặt x2)', '🌍 World: 180° (Dizzy x2)');
        });
        return;
      }

      // Lần 3: Thầy chạy vô WC, Tèo bắt đầu sảng và bám tường kêu cứu lật lại!
      principalGone = true;
      sfx.zap();
      principal.setMood('rage', L('ÓE!! TIỀN ĐÌNH TÁI PHÁT RỒI!! NHÀ VỆ SINH ĐÂU?!! 🤢🏃', 'BLEGH!! VERTIGO STRIKES AGAIN!! WHERE IS THE WC?!! 🤢🏃'));
      teo.setMood(
        'panic',
        L(
          'Thầy chạy mất rồi... nhưng TÈO CŨNG SẢNG LẮM RỒI!! Mau lật thế giới lại kẻo rớt xuống đất bây giờ!! 😱🙃',
          "He bolted... but I'M LOSING MY GRIP TOO!! Flip the world back before I fall!! 😱🙃"
        )
      );

      ctx.run(async () => {
        await ctx.wait(700);
        await principal.moveTo({ left: '84%', duration: 700 });
        await principal.fadeOut(320);
        spinning = false;
        angleLabelEl.textContent = L('🌍 Thế giới: 180° (Tèo sắp rơi!!)', '🌍 World: 180° (Tèo about to fall!!)');
      });
    });

    // Tương tác trên map lộn ngược
    const onGateOrPrincipalClick = () => {
      if (ctx.isFinished() || spinning) return;
      if (principalGone) {
        // Cố bước đi khi vẫn còn lộn ngược -> Sảng quá rơi thẳng xuống đất!
        fallFromUpsideDown(false);
        return;
      }
      ctx.finish();
      rotBarEl.style.display = 'none';
      sfx.zap();
      principal.setMood(
        'dizzy',
        L('Tuy chóng mặt quay cuồng nhưng thầy vẫn tóm trúng em nha Tèo!! 😵‍💫📏', 'Even spinning like crazy, I can still catch you, Tèo!! 😵‍💫📏')
      );
      teo.setMood('cry', L('Ủa chóng mặt vậy mà thầy vẫn bắt chính xác luôn hả?! 😭', 'How did he still catch me with pinpoint accuracy while dizzy?! 😭'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('😵‍💫 CHÓNG MẶT VẪN BẮT ĐƯỢC!', '😵‍💫 DIZZY YET DEADLY!'),
          L(
            'Thầy mới chóng mặt sương sương thôi nên vẫn tóm gọn Tèo ngay cổng — phải quay cho Thầy gục hẳn trước đã 🤡',
            'He was only mildly dizzy so he still nabbed Tèo at the gate—spin him until he completely gives out first 🤡'
          )
        );
      });
    };

    principal.onClick(onGateOrPrincipalClick);
    scene.hotspot('#gate-doors').onClick(onGateOrPrincipalClick);

    const guardLines = [
      L('Tui ngồi ngược quen rồi... máu dồn lên não mà não O(0) nên cũng không thấy gì 🙃🗿', 'I\'m used to hanging upside down... blood rushed to my head, good thing my brain is O(0) 🙃🗿'),
      L(
        'Thấy mặt Thầy kia xanh lè rồi kìa... lỡ lật về 0° sớm quá chắc Thầy tỉnh liền á 🗿',
        'Principal\'s face is turning green... if someone flips back to 0° too early he\'d probably recover right away 🗿'
      ),
      L(
        'Treo ngược lâu quá coi chừng chính cháu chóng mặt rớt cái bịch xuống đất đó 🗿',
        'Stay upside down too long and you might get dizzy and plop onto the ground yourself 🗿'
      )
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (ctx.isFinished() || spinning) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    teo.onClick(() => {
      if (ctx.isFinished() || spinning) return;
      if (principalGone) {
        teo.say(
          L(
            'Sảng lắm rồi sắp tuột tay rơi xuống đất rồi!! Mau bấm "⬆️ Lật về 0°" đi!! 😱🙃',
            'So dizzy, my grip is slipping!! Hit "⬆️ Flip to 0°" NOW!! 😱🙃'
          )
        );
      } else {
        teo.say(
          L(
            'Máu dồn lên não hết rồi!! Quay cho Thầy chạy đi trước đã!! 🙃',
            'All the blood is rushing to my head!! Spin the Principal out of here first!! 🙃'
          )
        );
      }
    });

    scene.hotspot('#rules-board').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say(
        L(
          'Nội quy treo ngược lộn tùng phèo hết rồi, đọc trẹo cả cổ! 📜🙃',
          'The ruleboard is upside down too—almost snapped my neck trying to read it! 📜🙃'
        )
      );
    });

    scene.hotspot('#trash-can').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say(
        L(
          'Thùng rác lộn ngược đổ hết rác lên trời rồi 🗑️🙃',
          'The upside-down trash can spilled garbage straight into the sky 🗑️🙃'
        )
      );
    });

    scene.hotspot('#foreground-bushes').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say(L('Bụi cây treo ngược lơ lửng trên đầu luôn 🌿🙃', 'The bushes are floating upside down overhead 🌿🙃'));
    });

    scene.hotspot('#left-wall').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      if (principalGone) {
        fallFromUpsideDown(false);
        return;
      }
      teo.say(L('Tường cũng lộn ngược luôn, trèo là rớt xuống đất đó!', 'The wall is upside down too—climb it and you\'ll fall!'));
    });

    hud.onBadgeClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say(
        L(
          'Đồng hồ cũng lộn ngược theo rồi, dùng thanh điều khiển ở trên kìa!',
          'Even the clock is upside down—use the control bar up top!'
        )
      );
    });

    // Bẫy Cáo Tác Giả khi bấm nút 🐞 Debug
    const bannerEl = stageEl.querySelector('.tk-banner');
    let foxDebugTriggered = false;
    if (bannerEl) {
      ctx.on(
        bannerEl,
        'click',
        e => {
          if (!e.target.closest('.tk-btn-debug')) return;
          if (foxDebugTriggered || spinning || ctx.isFinished()) return;

          foxDebugTriggered = true;
          e.stopPropagation();
          ctx.finish();
          rotBarEl.style.display = 'none';
          sfx.blip();

          const fox = ctx.spawn('author_fox', {
            left: '40%',
            bottom: '13%',
            zIndex: 14,
            width: 'clamp(124px, 12.4vw, 174px)',
            height: 'clamp(158px, 15.8vw, 222px)',
            mood: 'smug',
            speech: principalGone
              ? L(
                  'Ủa?! Thầy chạy vô WC rồi mà sao vẫn bấm Debug 🐞 nhờ anh làm hộ hả?! 🦊🙃',
                  'Wait?! The Principal already ran to the WC—why hit Debug 🐞 asking me to do the rest?! 🦊🙃'
                )
              : L(
                  'Ủa ai bật Debug 🐞 vậy?! Chết cha, quên xóa transform: rotate(180deg) lúc test CSS hả trời?! 🦊🙃',
                  'Whoa, who opened Debug 🐞?! Shoot, did I forget to remove transform: rotate(180deg) after testing CSS?! 🦊🙃'
                )
          });
          fox.el.style.opacity = '0';

          ctx.run(async () => {
            await fox.fadeIn(350);
            await ctx.wait(1150);

            if (principalGone) {
              fox.setMood(
                'caught',
                L('Mơ đi nha em! Lười bấm Lật 0° thì anh quay cho rớt đài luôn 🦊🤡', 'Dream on, kid! Too lazy to click Flip 0°? Let me spin you straight off the map 🦊🤡')
              );
              angle += 360;
              stageEl.style.setProperty('--m34-angle', `${angle}deg`);
              sfx.zap();
              teo.setMood(
                'panic',
                L('Á Á ANH CÁO ĐỪNG QUAY NỮA EM SẢNG RỚT XUỐNG ĐẤT LUÔN RỒI!! 😱🙃', "NOO MR. FOX STOP SPINNING I'M FALLING RIGHT OFF!! 😱🙃")
              );
              await ctx.wait(650);
              await teo.moveTo({ bottom: '118%', duration: 760, easing: 'ease-in' });
              ctx.lose(
                L('🦊 KHÔNG CHO QUA BẰNG DEBUG!', '🦊 NO DEBUG SHORTCUTS!'),
                L(
                  'Đã đuổi được Thầy rồi thì tự bấm "⬆️ Lật về 0°" đi chứ ai lại bấm Debug 🐞 nhờ Tác Giả làm giùm 🤡',
                  'You already drove the Principal off—click "⬆️ Flip to 0°" yourself instead of calling Debug 🐞 for the Dev to finish it 🤡'
                )
              );
              return;
            }

            const sRect = stageEl.getBoundingClientRect();
            const inspectEl = document.createElement('div');
            inspectEl.id = 'debug-inspect-box';
            inspectEl.style.left = '24px';
            inspectEl.style.top = '72px';
            inspectEl.style.width = `${Math.max(120, Math.round(sRect.width - 48))}px`;
            inspectEl.style.height = `${Math.max(120, Math.round(sRect.height - 96))}px`;
            inspectEl.innerHTML = `<span class="debug-inspect-tag">.tk-stage { transform: rotate(180deg → 0deg); }</span>`;
            ctx.overlay(inspectEl);

            fox.setMood(
              'caught',
              L('Để dev gõ lại rotate(0deg) fix lỗi hiển thị giùm cho nha... 🦊⌨️', 'Let the dev type rotate(0deg) and patch that display bug for ya... 🦊⌨️')
            );
            await ctx.wait(1150);

            sfx.clock();
            angle -= 180;
            stageEl.style.setProperty('--m34-angle', `${angle}deg`);
            inspectEl.classList.add('deleting');
            await ctx.wait(700);
            inspectEl.remove();

            principal.setMood(
              'strict',
              L('Á! Trời đất hết quay rồi!! TÈO — ĐỨNG LẠI NGAY CHO THẦY!! 📏😠', 'Aha! The spinning stopped!! TÈO — FREEZE RIGHT THERE!! 📏😠')
            );
            teo.setMood(
              'cry',
              L('Khoan đã anh Cáo!! Anh fix CSS giúp luôn Thầy hết chóng mặt bắt em rồi!! 😭', 'Wait Mr. Fox!! Your CSS hotfix just cured his dizziness and got me busted!! 😭')
            );
            await ctx.wait(950);

            fox.setMood(
              'caught',
              L('Màn 25 bị lừa xóa cổng rồi, lần này anh fix chuẩn lắm — đứng chịu phạt đi em 🦊🤡', 'Fell for deleting the gate in Level 25—not this time! Enjoy detention 🦊🤡')
            );
            await ctx.wait(1150);
            ctx.lose(
              L('🦊 DEV FIX BUG HỘ THẦY!', '🦊 DEV PATCHED IT FOR THE PRINCIPAL!'),
              L(
                'Tưởng bấm Debug 🐞 sẽ được Cáo Tác Giả xóa cổng như Màn 25 hả? Anh Cáo sửa CSS về 0° giúp Thầy Hiệu Trưởng tỉnh táo tóm cổ Tèo luôn rồi 🤡',
                'Thought clicking Debug 🐞 would make Author Fox delete the gate like Level 25? He fixed CSS back to 0° and woke the Principal right up to nab you 🤡'
              )
            );
          });
        },
        { capture: true }
      );
    }
  }
};
