/**
 * Reusable Takedown / Maintenance Placeholder Level.
 *
 * Usage when taking down any levelN:
 *   import { createPlaceholderLevel } from '../placeholder/placeholderLevel.js';
 *   export const levelN = {
 *     id: 'level_N',
 *     ...createPlaceholderLevel({ levelNumber: N })
 *   };
 */
export function createPlaceholderLevel({ levelNumber = '?', reason } = {}) {
  const numLabel = String(levelNumber);
  const defaultReasonVi =
    'Nội dung màn này đã được gỡ / bảo trì theo yêu cầu (Takedown). Cáo Tác Giả và Geminy đang dọn bãi trước cổng!';
  const defaultReasonEn =
    'This level has been taken down / archived upon request. Author Fox and Geminy are clearing the front gate!';

  const reasonVi = reason?.vi || defaultReasonVi;
  const reasonEn = reason?.en || defaultReasonEn;

  return {
    styles: [new URL('./placeholderLevel.css', import.meta.url).href],
    category: 'meta',
    title: {
      vi: `Màn ${numLabel}: [Đã Gỡ / Placeholder] 🦊🤖`,
      en: `Level ${numLabel}: [Taken Down / Placeholder] 🦊🤖`
    },
    hint: {
      vi: 'Màn này đang tạm đóng theo yêu cầu takedown — gặp Cáo Tác Giả & Geminy trước cổng để đi tiếp nhé 🤡',
      en: 'This level is replaced by a takedown placeholder — talk to Author Fox & Geminy at the gate to continue 🤡'
    },
    hints: [
      {
        vi: 'Màn này không có câu đố đâu! Cứ bấm vào Cáo Tác Giả, Geminy hoặc nút "Quay xe" trên bảng để bị đuổi qua màn luôn 🦊🤖',
        en: 'No puzzle here! Just click Author Fox, Geminy, or the "Head out" button on the banner to get chased onward 🦊🤖'
      }
    ],
    scene: 'school_front',
    showInventory: false,
    actors: {
      author_fox: {
        left: '58%',
        bottom: '13%',
        zIndex: 11,
        mood: 'smug',
        speech: {
          vi: 'Ủa Tèo? Màn này bị takedown gỡ nội dung rồi nha, Cáo đang đứng gác bãi nè 🦊🚧',
          en: 'Oh, Tèo? This level was taken down—Author Fox is guarding the empty lot 🦊🚧'
        }
      },
      ai_geminy: {
        left: '74%',
        bottom: '13%',
        zIndex: 10,
        mood: 'normal',
        speech: {
          vi: 'Geminy đã quét sạch 1.000.000 token màn này theo yêu cầu rồi! Mời Tèo quay xe lẹ kẻo bị đuổi 🤖✨',
          en: 'Geminy wiped all 1,000,000 tokens of this level! Better turn around before we shoo you out 🤖✨'
        }
      },
      teo: {
        left: '14%',
        bottom: '13%',
        zIndex: 10,
        mood: 'confused',
        speech: {
          vi: 'Ủa khoan... Thầy Hiệu Trưởng đâu rồi? Sao hôm nay lại là Cáo với con robot đứng cổng vậy?! 🤔🦊🤖',
          en: 'Wait... where is the Principal? Why are a Fox and a robot guarding the gate today?! 🤔🦊🤖'
        }
      }
    },

    setup(ctx) {
      const { hud, sfx, L } = ctx;
      const fox = ctx.actor('author_fox');
      const geminy = ctx.actor('ai_geminy');
      const teo = ctx.actor('teo');

      let busy = false;

      hud.setBadge(L('🚧 TAKEDOWN', '🚧 TAKEDOWN'), {
        variant: 'warn'
      });

      ctx.scene.setState('gateOpen', false);

      const bannerEl = document.createElement('div');
      bannerEl.className = 'tk-placeholder-banner';
      bannerEl.innerHTML = `
        <div class="tk-placeholder-text">
          <div class="tk-placeholder-title">${L(`🚧 MÀN ${numLabel} ĐÃ ĐƯỢC GỠ (PLACEHOLDER)`, `🚧 LEVEL ${numLabel} TAKEN DOWN (PLACEHOLDER)`)}</div>
          <div class="tk-placeholder-desc">${L(reasonVi, reasonEn)}</div>
        </div>
        <button type="button" class="tk-placeholder-btn">${L('Quay xe! 🏃‍♂️', 'Head out! 🏃‍♂️')}</button>
      `;
      ctx.overlay(bannerEl);

      const chaseTeoOut = () => {
        if (busy || ctx.isFinished()) return;
        busy = true;
        ctx.finish();
        sfx.zap();

        fox.setMood('rage', L(
          'Đã bảo màn này bị gỡ rồi mà cứ đứng ngó! Biến lẹ cho Cáo với Geminy dọn bãi!! 🦊💢',
          'We told you this level is gone! Shoo so Fox and Geminy can clean up!! 🦊💢'
        ));
        geminy.setMood('troll', L(
          'Xác nhận takedown! Đang tiễn Tèo ra khỏi bán kính 1.000.000 token!! 🤖💨',
          'Takedown confirmed! Escorting Tèo out of the 1,000,000-token radius!! 🤖💨'
        ));
        teo.setMood('panic', L(
          'Á á!! Mới tới cổng đã bị Cáo với AI đuổi như tà vậy?! Chạy lẹeee!! 😭💨',
          'Aaaah!! Getting chased away by a Fox and an AI?! RUUUUUN!! 😭💨'
        ));

        ctx.run(async () => {
          await ctx.wait(700);
          teo.setMood('cry', L('Huhu qua màn khác chơi cho lành!! 😭', 'Waaah off to the next level then!! 😭'));
          await teo.moveTo({ left: '-18%', duration: 850 });
          await teo.fadeOut(180);
          teo.setVisible(false);
          sfx.win();
          ctx.win(
            L(`🚧 MÀN ${numLabel}: ĐÃ GỠ (PLACEHOLDER)`, `🚧 LEVEL ${numLabel}: REMOVED (PLACEHOLDER)`),
            L(
              'Cáo Tác Giả và Geminy đã tiễn Tèo rời khỏi màn bảo trì/takedown — tiến độ màn chơi vẫn được giữ nguyên để bạn đi tiếp! 🦊🤖',
              'Author Fox and Geminy escorted Tèo out of this takedown placeholder—your progression stays intact so you can keep playing! 🦊🤖'
            )
          );
        });
      };

      ctx.on(bannerEl.querySelector('.tk-placeholder-btn'), 'click', e => {
        e.stopPropagation();
        chaseTeoOut();
      });

      fox.onClick(chaseTeoOut, { allowWithItem: true });
      geminy.onClick(chaseTeoOut, { allowWithItem: true });
      teo.onClick(chaseTeoOut, { allowWithItem: true });
      ctx.scene.hotspot('#gate-doors').onClick(chaseTeoOut, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(chaseTeoOut, { allowWithItem: true });
    }
  };
}
