export const level34 = {
  id: 'level_34',
  title: 'Màn 34: Thế Giới Lộn Ngược',
  hint: 'Trời đất đảo lộn 180° hết rồi! Đừng có vội chữa chóng mặt cho Thầy... nhưng cũng đừng để Tèo sảng theo nha 🙃😵‍💫',
  hints: [
    'Cả ngôi trường, cổng chính, Bác Bảo Vệ lẫn Tèo đều bị lật ngược 180°, còn Thầy Hiệu Trưởng thì đang chóng mặt! Đừng bấm "⬆️ Lật về 0°" khi Thầy còn đứng ở cổng kẻo Thầy tỉnh táo tóm Tèo ngay.',
    'Bấm "🌀 Xoay Mòng Mòng!" 3 lần cho Thầy Hiệu Trưởng tiền đình chạy vô WC trước — nhưng nhớ: Thầy đi rồi thì phải bấm "⬆️ Lật về 0°" lại ngay kẻo Tèo bị lộn ngược sảng quá rơi từ trên cao xuống đất!',
    {
      text: '1) Bấm "🌀 Xoay Mòng Mòng!" (#m34-btn-spin) 3 lần để Thầy tiền đình chạy vô WC.\n2) Sau khi Thầy chạy mất, bấm "⬆️ Lật về 0°" (#m34-btn-upright) để lật thế giới lại trước khi Tèo rơi xuống đất!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.principalGone) {
          return [{ el: '#m34-btn-spin', label: '1️⃣ Quay 3 lần đuổi Thầy!' }];
        }
        return [{ el: '#m34-btn-upright', label: '2️⃣ Mau lật lại về 0°!' }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Tui ngồi lộn ngược quen rồi... nhìn Thầy kia sắp tiền đình tới nơi rồi đó 🙃'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Á á sao cả thế giới lộn ngược 180° hết rồi?! Đầu óc quay mòng mòng luôn 🙃'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'dizzy',
      speech: 'Ui da... trời đất quay cuồng quá... nhưng thầy vẫn canh cổng nha em... 😵‍💫'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let angle = 180;
    let spinCount = 0;
    let spinning = false;
    let principalGone = false;

    ctx.state.getHintState = () => ({ principalGone });

    scene.setState('gateOpen', true);
    hud.setBadge('⏰ 07:45 (🙃)', {
      variant: 'danger',
      title: 'Đồng hồ cũng lộn ngược luôn rồi!',
      date: 'Thứ 3, 24/03/20XX'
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
      <span id="m34-angle-label">🌍 Thế giới: 180° (Lộn ngược!)</span>
      <button type="button" id="m34-btn-upright" class="tk-btn">⬆️ Lật về 0°</button>
      <button type="button" id="m34-btn-spin" class="tk-btn tk-btn-primary">🌀 Xoay Mòng Mòng!</button>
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
      teo.setMood('panic', 'Á Á TÈO CŨNG SẢNG LẮM RỒI!! RỚT TỪ TRÊN CAO XUỐNG ĐẤT LUÔN!! 😱🙃');

      ctx.run(async () => {
        await ctx.wait(spinFirst ? 650 : 480);
        await teo.moveTo({ bottom: '118%', duration: 760, easing: 'ease-in' });
        ctx.lose(
          '🙃 SẢNG QUÁ RỚT ĐÀI!',
          'Thầy chạy vô WC rồi mà không chịu lật thế giới lại — Tèo bị treo ngược sảng quá rơi thẳng từ trên cao xuống đất luôn 🤡'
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
        angleLabelEl.textContent = '🌍 Thế giới: 0° (Bình thường!)';
        ctx.run(async () => {
          await ctx.wait(550);
          principal.setMood('strict', 'Á! Trời đất hết quay rồi!! TÈO — ĐỨNG LẠI NGAY CHO THẦY!! 📏😠');
          teo.setMood('cry', 'Á tự dưng chữa hết chóng mặt cho Thầy luôn rồi!! 😭');
          await ctx.wait(900);
          ctx.lose(
            '🙃 CHỮA BỆNH GIÚP THẦY RỒI!',
            'Lật thế giới về 0° khi Thầy còn đứng ở cổng giúp Thầy hết chóng mặt ngay lập tức — đúng là tự hủy 🤡'
          );
        });
        return;
      }

      angleLabelEl.textContent = '🌍 Thế giới: 0° (An toàn!)';
      ctx.run(async () => {
        await ctx.wait(750);
        teo.setMood('troll', 'Hú hồn!! May mà lật xuôi lại kịp không thì rớt cắm đầu rồi — vô lớp thôi!! 🤡✨');
        await ctx.wait(850);
        await teo.moveTo({ left: '76%', duration: 1150 });
        await teo.fadeOut(450);
        ctx.win(
          '🤢 ĐỈNH CAO TIỀN ĐÌNH!',
          'Quay cho Thầy Hiệu Trưởng tiền đình chạy vô WC rồi mới lật thế giới về 0° cứu Tèo — pha lật kèo 180° hoàn hảo 🤡🙃'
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
      angleLabelEl.textContent = `🌍 Đang quay vòng thứ ${spinCount}... 🌀`;

      if (spinCount === 1) {
        principal.setMood('dizzy', 'Ối trời ơi... ai đang xoay cả ngôi trường vậy?! Chóng mặt quá!! 😵‍💫');
        teo.say('Thầy bắt đầu lảo đảo rồi kìa! Xoay thêm nữa đi!! 🌀');
        ctx.run(async () => {
          await ctx.wait(720);
          spinning = false;
          angleLabelEl.textContent = '🌍 Thế giới: 180° (Chóng mặt x1)';
        });
        return;
      }

      if (spinCount === 2) {
        principal.setMood('dizzy', 'Khoan... đất trời quay như cái máy giặt rồi... buồn nôn quá!! 🤢💫');
        teo.say('Sắp gục rồi! Thêm 1 vòng nữa là Thầy tiền đình luôn — nhưng Tèo cũng sắp sảng theo rồi á!! 🌀😵');
        ctx.run(async () => {
          await principal.shake(450);
          await ctx.wait(300);
          spinning = false;
          angleLabelEl.textContent = '🌍 Thế giới: 180° (Chóng mặt x2)';
        });
        return;
      }

      // Lần 3: Thầy chạy vô WC, Tèo bắt đầu sảng và bám tường kêu cứu lật lại!
      principalGone = true;
      sfx.zap();
      principal.setMood('rage', 'ÓE!! TIỀN ĐÌNH TÁI PHÁT RỒI!! NHÀ VỆ SINH ĐÂU?!! 🤢🏃');
      teo.setMood('panic', 'Thầy chạy mất rồi... nhưng TÈO CŨNG SẢNG LẮM RỒI!! Mau lật thế giới lại kẻo rớt xuống đất bây giờ!! 😱🙃');

      ctx.run(async () => {
        await ctx.wait(700);
        await principal.moveTo({ left: '84%', duration: 700 });
        await principal.fadeOut(320);
        spinning = false;
        angleLabelEl.textContent = '🌍 Thế giới: 180° (Tèo sắp rơi!!)';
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
      principal.setMood('dizzy', 'Tuy chóng mặt quay cuồng nhưng thầy vẫn tóm trúng em nha Tèo!! 😵‍💫📏');
      teo.setMood('cry', 'Ủa chóng mặt vậy mà thầy vẫn bắt chính xác luôn hả?! 😭');
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          '😵‍💫 CHÓNG MẶT VẪN BẮT ĐƯỢC!',
          'Thầy mới chóng mặt sương sương thôi nên vẫn tóm gọn Tèo ngay cổng — phải quay cho Thầy gục hẳn trước đã 🤡'
        );
      });
    };

    principal.onClick(onGateOrPrincipalClick);
    scene.hotspot('#gate-doors').onClick(onGateOrPrincipalClick);

    const guardLines = [
      'Tui ngồi ngược quen rồi... nhìn mặt Thầy kia xanh lè rồi kìa 🙃',
      'Đừng dại bấm "Lật về 0°" khi Thầy còn ở đây nha cháu — chờ Thầy chạy vô WC rồi mới lật lại!',
      'Cứ treo ngược hoài là chính cháu cũng sảng rồi rơi tuột xuống đất đó 🤡'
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
        teo.say('Sảng lắm rồi sắp tuột tay rơi xuống đất rồi!! Mau bấm "⬆️ Lật về 0°" đi!! 😱🙃');
      } else {
        teo.say('Máu dồn lên não hết rồi!! Quay cho Thầy chạy đi trước đã!! 🙃');
      }
    });

    scene.hotspot('#rules-board').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say('Nội quy treo ngược lộn tùng phèo hết rồi, đọc trẹo cả cổ! 📜🙃');
    });

    scene.hotspot('#trash-can').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say('Thùng rác lộn ngược đổ hết rác lên trời rồi 🗑️🙃');
    });

    scene.hotspot('#foreground-bushes').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say('Bụi cây treo ngược lơ lửng trên đầu luôn 🌿🙃');
    });

    scene.hotspot('#left-wall').onClick(() => {
      if (ctx.isFinished() || spinning) return;
      if (principalGone) {
        fallFromUpsideDown(false);
        return;
      }
      teo.say('Tường cũng lộn ngược luôn, trèo là rớt xuống đất đó!');
    });

    hud.onBadgeClick(() => {
      if (ctx.isFinished() || spinning) return;
      teo.say('Đồng hồ cũng lộn ngược theo rồi, dùng thanh điều khiển ở trên kìa!');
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
              ? 'Ủa?! Thầy chạy vô WC rồi mà sao vẫn bấm Debug 🐞 nhờ anh làm hộ hả?! 🦊🙃'
              : 'Ủa ai bật Debug 🐞 vậy?! Chết cha, quên xóa transform: rotate(180deg) lúc test CSS hả trời?! 🦊🙃'
          });
          fox.el.style.opacity = '0';

          ctx.run(async () => {
            await fox.fadeIn(350);
            await ctx.wait(1150);

            if (principalGone) {
              fox.setMood('caught', 'Mơ đi nha em! Lười bấm Lật 0° thì anh quay cho rớt đài luôn 🦊🤡');
              angle += 360;
              stageEl.style.setProperty('--m34-angle', `${angle}deg`);
              sfx.zap();
              teo.setMood('panic', 'Á Á ANH CÁO ĐỪNG QUAY NỮA EM SẢNG RỚT XUỐNG ĐẤT LUÔN RỒI!! 😱🙃');
              await ctx.wait(650);
              await teo.moveTo({ bottom: '118%', duration: 760, easing: 'ease-in' });
              ctx.lose(
                '🦊 KHÔNG CHO QUA BẰNG DEBUG!',
                'Đã đuổi được Thầy rồi thì tự bấm "⬆️ Lật về 0°" đi chứ ai lại bấm Debug 🐞 nhờ Tác Giả làm giùm 🤡'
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

            fox.setMood('caught', 'Để dev gõ lại rotate(0deg) fix lỗi hiển thị giùm cho nha... 🦊⌨️');
            await ctx.wait(1150);

            sfx.clock();
            angle -= 180;
            stageEl.style.setProperty('--m34-angle', `${angle}deg`);
            inspectEl.classList.add('deleting');
            await ctx.wait(700);
            inspectEl.remove();

            principal.setMood('strict', 'Á! Trời đất hết quay rồi!! TÈO — ĐỨNG LẠI NGAY CHO THẦY!! 📏😠');
            teo.setMood('cry', 'Khoan đã anh Cáo!! Anh fix CSS giúp luôn Thầy hết chóng mặt bắt em rồi!! 😭');
            await ctx.wait(950);

            fox.setMood('caught', 'Màn 25 bị lừa xóa cổng rồi, lần này anh fix chuẩn lắm — đứng chịu phạt đi em 🦊🤡');
            await ctx.wait(1150);
            ctx.lose(
              '🦊 DEV FIX BUG HỘ THẦY!',
              'Tưởng bấm Debug 🐞 sẽ được Cáo Tác Giả xóa cổng như Màn 25 hả? Anh Cáo sửa CSS về 0° giúp Thầy Hiệu Trưởng tỉnh táo tóm cổ Tèo luôn rồi 🤡'
            );
          });
        },
        { capture: true }
      );
    }
  }
};
