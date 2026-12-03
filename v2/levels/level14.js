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
  title: 'Màn 14: Thuật Toán Hiệu Trưởng',
  hint: 'Nhập độ phức tạp O(_) ở trên để làm não Thầy bị lag nặng nhất có thể!',
  hints: [
    'Nếu nhập độ phức tạp quá nhanh như O(1), O(log n) hay O(n), não Thầy chạy siêu mượt và tóm Tèo ngay! Cần nhập hàm cực chậm (TLE).',
    'Hãy nhập các độ phức tạp bùng nổ như O(n!), O(2^n), O(n^n) hoặc O(n^2) vào ô phía trên.',
    {
      text: 'Bấm vào ô O( ... ) phía trên, gõ `n!` (hoặc `2^n`, `n^2`) rồi bấm nút "▶ Chạy" để làm não Thầy lag cứng đơ!',
      getTargets: () => [
        { el: '#bigo-input', label: '1️⃣ Gõ n! hoặc 2^n' },
        { el: '#bigo-run-btn', label: '2️⃣ Bấm Chạy!' }
      ]
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Não tui O(0)... khỏi cần suy nghĩ gì hết.'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Não Thầy đang chạy thuật toán canh cổng... làm sao cho Thầy lag bây giờ?! 💻'
    },
    principal: {
      left: '67%',
      mood: 'strict',
      speech: 'Bộ não thầy đang chạy siêu mượt! Đừng hòng qua!'
    }
  },

  setup(ctx) {
    const { scene, hud } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    hud.setBadge('⏰ 07:59 (TRỄ!)', { variant: 'danger', date: 'Thứ 2, 16/10/20XX' });

    ctx.onCleanup(() => principal.el.classList.remove('boss-lag'));

    // Ô nhập Big-O ở phía trên
    const bigoBoxEl = document.createElement('div');
    bigoBoxEl.id = 'bigo-box';
    bigoBoxEl.innerHTML = `
      <span class="bigo-label">🧠 Độ phức tạp não Thầy:</span>
      <span class="bigo-formula">O( <input id="bigo-input" type="text" placeholder="..." maxlength="14" autocomplete="off" /> )</span>
      <button id="bigo-run-btn" type="button">▶ Chạy</button>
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
        principal.setMood('dizzy', `O(${verdict.clean})... CPU... 100%... Đang... load... TLE rồi!! 😵‍💫⏳`);
        teo.setMood('troll', 'Thầy lag giật tung chảo luôn rồi! Em đi bộ qua cổng đây 🤡💻');

        ctx.run(async () => {
          await ctx.wait(900);
          await teo.moveTo({ left: '76%', duration: 1900 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(800);
          ctx.win(
            '🎉 QUA MÀN 14!',
            `Chỉnh độ phức tạp thành O(${verdict.clean}) làm não Thầy dính Time Limit Exceeded (lag cứng đơ), Tèo ung dung vào lớp 🤡`
          );
        });
      } else if (verdict.type === 'fast') {
        // Nhập quá nhanh (O(1), O(log n), O(n)...) -> Thầy lướt tới tóm ngay lập tức!
        ctx.finish();
        inputEl.disabled = true;
        runBtn.disabled = true;

        principal.setMood(
          'troll',
          `O(${verdict.clean}) chạy trong 0.0001ms! Thầy bắt em tốc độ ánh sáng luôn!! ⚡🤡`
        );
        teo.setMood('panic', 'Á thầy chạy nhanh hơn cả mạng cáp quang!! 😭');

        ctx.run(async () => {
          await principal.moveTo({ left: '24%', duration: 450, easing: 'ease-out' });
          await ctx.wait(600);
          ctx.lose(
            `⚡ PHẢN XẠ O(${verdict.clean}) QUÁ NHANH!`,
            'Tối ưu code cho Thầy chạy mượt quá chi để Thầy lướt tới tóm trong 1 nốt nhạc vậy em 🤡'
          );
        });
      } else {
        // Nhập bậy bạ -> Compile Error / Syntax Error!
        ctx.finish();
        inputEl.disabled = true;
        runBtn.disabled = true;

        principal.setMood('rage', `SyntaxError: O(${verdict.clean || '???'}) là cái gì?! 0 điểm Tin học!!`);
        teo.setMood('cry', 'Á em gõ bậy bị Compile Error luôn rồi 😭🐛');

        ctx.run(async () => {
          await ctx.wait(950);
          ctx.lose(
            '🐛 COMPILE ERROR!',
            'Nhập bậy bạ vô hàm O(_) bị lỗi cú pháp — Thầy cho 0 điểm môn Tin học luôn 🤡'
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
      principal.setMood('rage', 'Não thầy đang 60 FPS mượt mà! Đứng lại!!');
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose('🤬 BỊ TÓM TẠI TRẬN!', 'Thầy chưa bị lag mà dám đi thẳng vô cổng hả em 🤡');
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught);
    principal.onClick(triggerCaught);

    guard.onClick(() => {
      guard.say('Tui chạy thuật toán vô tri O(0) á...');
    });
  }
};
