function classifyBigO(raw) {
  const clean = raw.trim().toLowerCase().replace(/\s+/g, '');
  if (!clean) return { type: 'error', clean };

  // Độ phức tạp gây LAG / TLE: giai thừa, hàm mũ, đa thức bậc >= 2, vô cực
  const lagPatterns = [
    /^\(?n\)?!$/,
    /^(2|3|4|5|10|e)\^n$/,
    /^n\^n$/,
    /^n\^([2-9]|\d{2,})$/,
    /^n\*n(\*n)*$/,
    /^(infinity|inf|∞)$/
  ];
  if (lagPatterns.some(re => re.test(clean))) {
    return { type: 'lag', clean };
  }

  // Độ phức tạp quá nhanh -> Thầy phản xạ tức thì!
  const fastPatterns = [
    /^(\d+|c|const)$/,
    /^(logn|log\(n\)|log2\(n\)|lgn)$/,
    /^(n|n\^1|sqrt\(n\))$/,
    /^(nlogn|n\*logn|nlog\(n\)|n\*log\(n\))$/
  ];
  if (fastPatterns.some(re => re.test(clean))) {
    return { type: 'fast', clean };
  }

  return { type: 'error', clean };
}

export const level14 = {
  id: 'level_14',
  styles: [new URL('./level14.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 14: Thuật Toán Hiệu Trưởng',
    en: 'Level 14: Principal\'s Algorithm'
  },
  hint: {
    vi: 'Nhập độ phức tạp O(_) ở trên để làm não Thầy bị lag nặng nhất có thể!',
    en: 'Enter a time complexity O(_) above to lag The Principal\'s brain as hard as possible!'
  },
  hints: [
    {
      vi: 'Nếu nhập độ phức tạp quá nhanh như O(1), O(log n) hay O(n), não Thầy chạy siêu mượt và tóm Tèo ngay! Cần nhập hàm cực chậm (TLE).',
      en: 'If you enter something fast like O(1), O(log n), or O(n), The Principal\'s brain runs butter-smooth and catches Tèo instantly! You need an ultra-slow complexity (TLE).'
    },
    {
      vi: 'Hãy nhập các độ phức tạp bùng nổ như O(n!), O(2^n), O(n^n) hoặc O(n^2) vào ô phía trên.',
      en: 'Try entering explosive complexities like O(n!), O(2^n), O(n^n), or O(n^2) into the input box above.'
    },
    {
      text: {
        vi: 'Bấm vào ô O( ... ) phía trên, gõ `n!` (hoặc `2^n`, `n^2`) rồi bấm nút "▶ Chạy" để làm não Thầy lag cứng đơ!',
        en: 'Click the O( ... ) box above, type `n!` (or `2^n`, `n^2`), then click "▶ Run" to freeze The Principal\'s brain!'
      },
      getTargets: ctx => [
        { el: '#bigo-input', label: ctx.L('1️⃣ Gõ n! hoặc 2^n', '1️⃣ Type n! or 2^n') },
        { el: '#bigo-run-btn', label: ctx.L('2️⃣ Bấm Chạy!', '2️⃣ Click Run!') }
      ]
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Não tui O(0)... khỏi cần suy nghĩ gì hết.',
        en: 'My brain runs in O(0)... zero thoughts needed.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Não Thầy đang chạy thuật toán canh cổng... làm sao cho Thầy lag bây giờ?! 💻',
        en: 'The Principal\'s brain is running a gatekeeping algorithm... how do I make him lag?! 💻'
      }
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: {
        vi: 'Bộ não thầy đang chạy siêu mượt! Đừng hòng qua!',
        en: 'My brain is running silky-smooth! You\'re not getting past!'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:59 (TRỄ!)', '⏰ 07:59 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 16/10/20XX', 'Mon, 16/10/20XX')
    });

    ctx.onCleanup(() => principal.el.classList.remove('boss-lag'));

    // Ô nhập Big-O ở phía trên
    const bigoBoxEl = document.createElement('div');
    bigoBoxEl.id = 'bigo-box';
    bigoBoxEl.innerHTML = `
      <span class="bigo-label">${L('🧠 Độ phức tạp não Thầy:', '🧠 Principal Brain Complexity:')}</span>
      <span class="bigo-formula">O( <input id="bigo-input" type="text" placeholder="..." maxlength="14" autocomplete="off" /> )</span>
      <button id="bigo-run-btn" type="button">${L('▶ Chạy', '▶ Run')}</button>
    `;
    ctx.overlay(bigoBoxEl);

    const inputEl = bigoBoxEl.querySelector('#bigo-input');
    const runBtn = bigoBoxEl.querySelector('#bigo-run-btn');

    function runComplexity() {
      if (ctx.isFinished()) return;
      const verdict = classifyBigO(inputEl.value);

      if (verdict.type === 'lag') {
        // ĐÁP ÁN ĐÚNG: Làm Thầy bị lag / Time Limit Exceeded!
        ctx.finish();
        inputEl.disabled = true;
        runBtn.disabled = true;

        principal.el.classList.add('boss-lag');
        principal.setMood(
          'dizzy',
          L(
            `O(${verdict.clean})... CPU... 100%... Đang... load... TLE rồi!! 😵‍💫⏳`,
            `O(${verdict.clean})... CPU... 100%... Still... loading... TLE!! 😵‍💫⏳`
          )
        );
        teo.setMood(
          'troll',
          L(
            'Thầy lag giật tung chảo luôn rồi! Em đi bộ qua cổng đây 🤡💻',
            'Principal is lagging out of his mind! Walking right through the gate 🤡💻'
          )
        );

        ctx.run(async () => {
          await ctx.wait(900);
          await teo.moveTo({ left: '76%', duration: 1900 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(800);
          ctx.win(
            L('🎉 QUA MÀN 14!', '🎉 LEVEL 14 CLEARED!'),
            L(
              `Chỉnh độ phức tạp thành O(${verdict.clean}) làm não Thầy dính Time Limit Exceeded (lag cứng đơ), Tèo ung dung vào lớp 🤡`,
              `Set complexity to O(${verdict.clean}) and gave The Principal's brain a Time Limit Exceeded freeze — Tèo strolled straight to class 🤡`
            )
          );
        });
      } else if (verdict.type === 'fast') {
        // Nhập quá nhanh (O(1), O(log n), O(n)...) -> Thầy lướt tới tóm ngay lập tức!
        ctx.finish();
        inputEl.disabled = true;
        runBtn.disabled = true;

        principal.setMood(
          'troll',
          L(
            `O(${verdict.clean}) chạy trong 0.0001ms! Thầy bắt em tốc độ ánh sáng luôn!! ⚡🤡`,
            `O(${verdict.clean}) runs in 0.0001ms! Catching you at lightspeed!! ⚡🤡`
          )
        );
        teo.setMood(
          'panic',
          L(
            'Á thầy chạy nhanh hơn cả mạng cáp quang!! 😭',
            'Aaaah he\'s faster than fiber internet!! 😭'
          )
        );

        ctx.run(async () => {
          await principal.moveTo({ left: '24%', duration: 450, easing: 'ease-out' });
          await ctx.wait(600);
          ctx.lose(
            L(
              `⚡ PHẢN XẠ O(${verdict.clean}) QUÁ NHANH!`,
              `⚡ O(${verdict.clean}) REFLEXES TOO FAST!`
            ),
            L(
              'Tối ưu code cho Thầy chạy mượt quá chi để Thầy lướt tới tóm trong 1 nốt nhạc vậy em 🤡',
              'You optimized The Principal\'s brain so well he dashed over and nabbed you in 1ms 🤡'
            )
          );
        });
      } else {
        // Nhập bậy bạ -> Compile Error / Syntax Error!
        ctx.finish();
        inputEl.disabled = true;
        runBtn.disabled = true;

        principal.setMood(
          'rage',
          L(
            `SyntaxError: O(${verdict.clean || '???'}) là cái gì?! 0 điểm Tin học!!`,
            `SyntaxError: What on earth is O(${verdict.clean || '???'})?! 0/100 in CS class!!`
          )
        );
        teo.setMood(
          'cry',
          L('Á em gõ bậy bị Compile Error luôn rồi 😭🐛', 'Aaaah my typo triggered a Compile Error 😭🐛')
        );

        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            L('🐛 COMPILE ERROR!', '🐛 COMPILE ERROR!'),
            L(
              'Nhập bậy bạ vô hàm O(_) bị lỗi cú pháp — Thầy cho 0 điểm môn Tin học luôn 🤡',
              'Typed gibberish into O(_) and got a syntax error — instant F in Computer Science 🤡'
            )
          );
        });
      }
    }

    ctx.on(runBtn, 'click', e => {
      e.stopPropagation();
      runComplexity();
    });
    ctx.on(inputEl, 'keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter') runComplexity();
    });

    // Bẫy: Đi thẳng vào cổng hoặc bấm Thầy khi chưa làm Thầy lag
    const triggerCaught = () => {
      ctx.finish();
      principal.setMood(
        'rage',
        L('Não thầy đang 60 FPS mượt mà! Đứng lại!!', 'My brain is running at a locked 60 FPS! Freeze!!')
      );
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('🤬 BỊ TÓM TẠI TRẬN!', '🤬 CAUGHT RED-HANDED!'),
          L(
            'Thầy chưa bị lag mà dám đi thẳng vô cổng hả em 🤡',
            'Walking straight through the gate before lagging The Principal? Bold move 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught);
    principal.onClick(triggerCaught);

    guard.onClick(() => {
      guard.say(L('Tui chạy thuật toán vô tri O(0) á...', 'I run on an O(0) cluelessness algorithm...'));
    });
  }
};
