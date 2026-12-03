export const level27 = {
  id: 'level_27',
  category: 'academic',
  title: {
    vi: 'Màn 27: Thống Kê Trường Học',
    en: 'Level 27: Schoolyard Statistics'
  },
  hint: {
    vi: 'Xác suất qua cổng là 0.01%... đừng trông chờ nhân phẩm, thử phân tích dữ liệu Thống Kê coi! 📊',
    en: 'Gate pass probability is 0.01%... forget RNG luck, try analyzing the Statistics data! 📊'
  },
  hints: [
    {
      vi: 'Nút "🎲 Roll (0.01%)" là hàng bịp 100% thua đó! Chạy "📈 Luật Số Lớn (n=1000)" cũng vô ích vì 0 × 1000 vẫn bằng 0.',
      en: 'The "🎲 Roll (0.01%)" button is rigged to fail 100%! Running "📈 Law of Large Numbers (n=1000)" is also useless since 0 × 1000 is still 0.'
    },
    {
      vi: 'Bấm "📊 Biểu Đồ Chuẩn" trên thanh XSTK để soi độ lệch chuẩn (z-score) của từng người trong sân! Có một người lệch chuẩn tới +9.8σ (Outlier) làm méo toàn bộ dữ liệu...',
      en: 'Click "📊 Normal Distribution" on the STATS bar to inspect everyone\'s z-score! Someone is a massive +9.8σ Outlier skewing the entire dataset...'
    },
    {
      text: {
        vi: '1) Bấm "📊 Biểu Đồ Chuẩn".\n2) Bấm chọn chấm đỏ "Thầy Hiệu Trưởng (+9.8σ)" trên biểu đồ để đánh dấu Outlier.\n3) Bấm "🧹 Loại bỏ Outlier" để xóa nhiễu Thầy Hiệu Trưởng khỏi sân trường!',
        en: '1) Click "📊 Normal Distribution".\n2) Click the red dot "Principal (+9.8σ)" on the chart to tag the Outlier.\n3) Click "🧹 Remove Outlier" to scrub The Principal from the schoolyard dataset!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.taggedOutlier === 'principal') {
          return [{ el: '.stat-btn[data-act="clean"]', label: ctx.L('3️⃣ Bấm Loại bỏ Outlier!', '3️⃣ Click Remove Outlier!') }];
        }
        if (!s.chartOpen) {
          return [{ el: '.stat-btn[data-act="chart"]', label: ctx.L('1️⃣ Mở Biểu Đồ Chuẩn', '1️⃣ Open Normal Distribution') }];
        }
        return [{ el: '#stat-dot-principal', label: ctx.L('2️⃣ Đánh dấu Outlier (+9.8σ)', '2️⃣ Tag Outlier (+9.8σ)') }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Độ lệch chuẩn của tui là 0.0σ... vô tri đúng chuẩn trung bình.',
        en: 'My standard deviation is 0.0σ... clueless right at the exact mean.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng mở toang mà bảng thống kê ghi P(Qua) = 0.01%... có mùi bịp rồi nha 🤔📊',
        en: 'The gate\'s wide open yet the stats say P(Pass) = 0.01%... smells rigged 🤔📊'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Theo số liệu thống kê, xác suất em qua mắt thầy là 0.01% (làm tròn từ 0%) nha em! 📏',
        en: 'Statistically, your odds of getting past me are 0.01% (rounded up from 0%)! 📏'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:40 (TRỄ!)', '⏰ 07:40 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 17/02/20XX', 'Mon, 17/02/20XX')
    });

    let chartOpen = false;
    let taggedOutlier = null; // null | 'teo' | 'principal'
    ctx.state.getHintState = () => ({ chartOpen, taggedOutlier });

    ctx.onCleanup(() => {
      principal.el.classList.remove('outlier-erased');
      teo.el.classList.remove('outlier-erased');
    });

    // Thanh công cụ Xác Suất Thống Kê phía trên màn chơi
    const toolbarEl = document.createElement('div');
    toolbarEl.id = 'stats-toolbar';
    toolbarEl.innerHTML = `
      <div class="stats-toolbar-head">
        <span class="stat-label">${L('📊 XSTK:', '📊 STATS:')}</span>
        <span id="stats-prob-pill" class="stat-prob-pill is-danger" title="${L('Xác suất lọt qua Thầy Hiệu Trưởng', 'Probability of sneaking past The Principal')}">${L('P(Qua) = 0.01%', 'P(Pass) = 0.01%')}</span>
      </div>
      <div class="stats-toolbar-actions">
        <button type="button" class="stat-btn" data-act="roll">🎲 Roll (0.01%)</button>
        <button type="button" class="stat-btn" data-act="lln">${L('📈 Luật Số Lớn (n=1000)', '📈 Law of Large Numbers (n=1000)')}</button>
        <button type="button" class="stat-btn" data-act="chart">${L('📊 Biểu Đồ Chuẩn', '📊 Normal Distribution')}</button>
        <button type="button" class="stat-btn stat-btn-clean" data-act="clean">${L('🧹 Loại bỏ Outlier', '🧹 Remove Outlier')}</button>
      </div>
    `;
    ctx.overlay(toolbarEl);
    const probPillEl = toolbarEl.querySelector('#stats-prob-pill');
    const setProbPill = (text, isSuccess = false) => {
      if (!probPillEl) return;
      probPillEl.textContent = text;
      probPillEl.classList.toggle('is-success', isSuccess);
      probPillEl.classList.toggle('is-danger', !isSuccess);
    };

    // Panel Biểu Đồ Phân Phối Chuẩn (Bell Curve)
    const chartEl = document.createElement('div');
    chartEl.id = 'stats-chart-panel';
    chartEl.innerHTML = `
      <div class="stats-chart-head">
        <span>${L('📈 Phân Phối Độ Gắt &amp; Đi Trễ (Bell Curve)', '📈 Strictness &amp; Tardiness Distribution (Bell Curve)')}</span>
        <button type="button" class="stats-chart-close" aria-label="${L('Đóng biểu đồ', 'Close chart')}">✖</button>
      </div>
      <div class="stats-chart-sub">${L('Bấm vào một điểm dữ liệu trên biểu đồ để gắn nhãn <b>Outlier</b> trước khi lọc nhiễu!', 'Click a data point on the chart to tag an <b>Outlier</b> before cleaning the data!')}</div>
      <div class="stats-chart-svg-wrap">
        <svg viewBox="0 0 460 195" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <!-- Vùng bình thường (-3σ .. +3σ) -->
          <rect x="42" y="22" width="276" height="128" rx="6" fill="rgba(56, 189, 248, 0.12)" stroke="#94a3b8" stroke-dasharray="4 3" />
          <text x="180" y="38" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="800">${L('Vùng Bình Thường (|z| ≤ 3σ)', 'Normal Range (|z| ≤ 3σ)')}</text>

          <!-- Vùng Outlier (> +3σ) -->
          <rect x="326" y="22" width="118" height="128" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" stroke-dasharray="4 3" />
          <text x="385" y="38" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="900">${L('⚠️ Vùng Outlier', '⚠️ Outlier Zone')}</text>

          <!-- Đường trục ngang -->
          <line x1="26" y1="150" x2="444" y2="150" stroke="#0f172a" stroke-width="2.5" />
          <!-- Đường cong phân phối chuẩn -->
          <path d="M 38 148 C 86 148, 118 52, 180 52 C 242 52, 274 148, 322 148" fill="rgba(14, 165, 233, 0.18)" stroke="#0284c7" stroke-width="3" />
          <line x1="180" y1="52" x2="180" y2="150" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3" />

          <!-- Nhãn trục z -->
          <text x="58" y="167" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">-3σ</text>
          <text x="180" y="167" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="900">μ (0σ)</text>
          <text x="302" y="167" text-anchor="middle" fill="#475569" font-size="10" font-weight="700">+3σ</text>
          <text x="396" y="167" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="900">+9.8σ</text>

          <!-- Điểm 1: Bác Bảo Vệ (0.0σ) -->
          <g id="stat-dot-guard" class="stat-dot" role="button">
            <circle cx="180" cy="126" r="10" fill="#38bdf8" stroke="#0f172a" stroke-width="2.5" />
            <text x="180" y="109" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">${L('Bảo Vệ (0σ)', 'Guard (0σ)')}</text>
          </g>

          <!-- Điểm 2: Tèo (+0.4σ) -->
          <g id="stat-dot-teo" class="stat-dot" role="button">
            <circle cx="212" cy="136" r="10" fill="#facc15" stroke="#0f172a" stroke-width="2.5" />
            <text x="228" y="122" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">Tèo (+0.4σ)</text>
          </g>

          <!-- Điểm 3: Thầy Hiệu Trưởng (+9.8σ - OUTLIER!) -->
          <g id="stat-dot-principal" class="stat-dot is-outlier" role="button">
            <circle cx="396" cy="136" r="12" fill="#ef4444" stroke="#0f172a" stroke-width="3" />
            <text x="388" y="114" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="900">${L('Hiệu Trưởng', 'Principal')}</text>
            <text x="396" y="184" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="900">${L('(Độ gắt: 9999!)', '(Strictness: 9999!)')}</text>
          </g>
        </svg>
      </div>
      <div class="stats-chart-status">${L('Chưa gắn nhãn Outlier nào.', 'No Outlier tagged yet.')}</div>
    `;
    ctx.overlay(chartEl);

    const chartBtn = toolbarEl.querySelector('.stat-btn[data-act="chart"]');
    const statusEl = chartEl.querySelector('.stats-chart-status');
    const dotGuard = chartEl.querySelector('#stat-dot-guard');
    const dotTeo = chartEl.querySelector('#stat-dot-teo');
    const dotPrincipal = chartEl.querySelector('#stat-dot-principal');

    const syncChartUI = () => {
      chartEl.classList.toggle('show', chartOpen);
      chartBtn?.classList.toggle('active', chartOpen);
      dotTeo?.classList.toggle('selected', taggedOutlier === 'teo');
      dotPrincipal?.classList.toggle('selected', taggedOutlier === 'principal');
    };

    ctx.on(chartEl.querySelector('.stats-chart-close'), 'click', () => {
      sfx.click();
      chartOpen = false;
      syncChartUI();
    });

    ctx.on(dotGuard, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      statusEl.textContent = L('❌ Bác Bảo Vệ (0.0σ) chuẩn mực tuyệt đối — hệ thống không cho xóa điểm trung bình!', '❌ Security Guard (0.0σ) is dead-on average — system refuses to delete the mean!');
      guard.say(L('Tui 0.0σ tròn trĩnh luôn, sao mà làm Outlier được 🤔', 'I\'m a flat 0.0σ, how could I ever be an Outlier 🤔'));
    });

    ctx.on(dotTeo, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.blip();
      taggedOutlier = taggedOutlier === 'teo' ? null : 'teo';
      syncChartUI();
      if (taggedOutlier === 'teo') {
        statusEl.textContent = L('⚠️ Đã gắn nhãn Outlier: Tèo (+0.4σ) — Khoan, tự đánh dấu mình hả?!', '⚠️ Tagged Outlier: Tèo (+0.4σ) — Wait, tagging yourself?!');
        teo.say(L('Ủa tự đánh dấu mình là Outlier luôn hả... có ổn không vậy?! 😰', 'Wait, tagging MYSELF as the Outlier... is this really a good idea?! 😰'));
      } else {
        statusEl.textContent = L('Chưa gắn nhãn Outlier nào.', 'No Outlier tagged yet.');
      }
    });

    ctx.on(dotPrincipal, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.blip();
      taggedOutlier = taggedOutlier === 'principal' ? null : 'principal';
      syncChartUI();
      if (taggedOutlier === 'principal') {
        statusEl.textContent = L('🎯 Đã gắn nhãn Outlier: Thầy Hiệu Trưởng (+9.8σ)! Bấm "🧹 Loại bỏ Outlier" để lọc nhiễu!', '🎯 Tagged Outlier: Principal (+9.8σ)! Click "🧹 Remove Outlier" to clean the data!');
        teo.setMood('troll', L('Bắt quả tang rồi!! Độ gắt của Thầy lệch tới +9.8σ — bấm "🧹 Loại bỏ Outlier" đi!! 📊🤡', 'Caught in 4K!! His strictness is +9.8σ off the charts — hit "🧹 Remove Outlier"!! 📊🤡'));
      } else {
        statusEl.textContent = L('Chưa gắn nhãn Outlier nào.', 'No Outlier tagged yet.');
      }
    });

    // Bẫy bấm trực tiếp cổng / Thầy
    const loseDirect = () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      chartOpen = false;
      syncChartUI();
      principal.setMood('rage', L('Xác suất đi bộ thẳng qua mặt thầy là tròn trĩnh 0.00% nha em!! 📏', 'Odds of strolling straight past me are a flat 0.00%!! 📏'));
      teo.setMood('cry', L('Chưa gì đã rơi vô vùng bác bỏ rồi 😭', 'Already fell into the rejection region 😭'));
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          L('📏 P(QUA) = 0.00%!', '📏 P(PASS) = 0.00%!'),
          L('Thầy đứng canh ngay cửa — xông thẳng qua không cần toán học là thua chắc 🤡', 'The Principal is guarding the doorway—charging straight in without math guarantees defeat 🤡')
        );
      });
    };
    scene.hotspot('#gate-doors').onClick(loseDirect);
    principal.onClick(loseDirect);

    guard.onClick(() => {
      if (ctx.isFinished()) return;
      guard.say(L('Tui 0.0σ vô tri thôi... còn ông Hiệu Trưởng kia gắt lệch chuẩn quá trời luôn 🤔', 'I\'m just a clueless 0.0σ... whereas The Principal over there is wildly off-standard 🤔'));
    });

    // Nút 1: Roll Gacha 0.01% -> CODE CỨNG 100% KHÔNG BAO GIỜ RA!
    ctx.on(toolbarEl.querySelector('.stat-btn[data-act="roll"]'), 'click', () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      chartOpen = false;
      syncChartUI();
      sfx.click();

      teo.setMood('troll', L('Thử vận may 0.01% coi sao... ĐANG ROLL... 🎲', 'Testing my 0.01% luck... ROLLING... 🎲'));
      ctx.run(async () => {
        setProbPill(L('🎲 Rolling: 47.2%...', '🎲 Rolling: 47.2%...'));
        await ctx.wait(280);
        setProbPill(L('🎲 Rolling: 0.08%...', '🎲 Rolling: 0.08%...'));
        await ctx.wait(280);
        setProbPill(L('🎲 TRƯỢT (99.99%)', '🎲 MISSED (99.99%)'));
        sfx.zap();
        await ctx.shakeStage(240);

        principal.setMood('troll', L('Đã bảo 0.01% là làm tròn từ 0% rồi mà!! Trong code cứng 100% không có cửa thắng đâu em 🤡', 'Told you 0.01% was rounded up from 0%!! Hardcoded 100% fail rate, kiddo 🤡'));
        teo.setMood('cry', L('Bịp!! Game gacha lừa đảo trắng trợn 😭🎲', 'Scam!! Rigged gacha rates 😭🎲'));
        await ctx.wait(1050);

        ctx.lose(
          L('🎲 NHÂN PHẨM = 0%!', '🎲 RNG LUCK = 0%!'),
          L('Nút Roll 0.01% được code cứng 100% thất bại — đừng ngồi cày gacha vô ích nữa em ơi 🤡', 'The 0.01% Roll button is hardcoded to fail 100% of the time—stop grinding gacha for nothing 🤡')
        );
      });
    });

    // Nút 2: Luật Số Lớn (n = 1000) -> 0 × 1000 vẫn bằng 0!
    ctx.on(toolbarEl.querySelector('.stat-btn[data-act="lln"]'), 'click', () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      chartOpen = false;
      syncChartUI();
      sfx.blip();

      teo.setMood('troll', L('Áp dụng Luật Số Lớn chạy thử 1.000 lần luôn!! 📈', 'Applying the Law of Large Numbers—running 1,000 trials!! 📈'));
      ctx.run(async () => {
        setProbPill('📈 n=1000: 0/1000');
        await ctx.wait(650);
        await ctx.shakeStage(320);

        principal.setMood('rage', L('0% nhân 1.000 lần thì vẫn bằng 0, nhưng em vừa ăn đủ 1.000 thước vào đầu nha!! 📏💥', '0% times 1,000 is still 0—and you just ate 1,000 yardstick bonks to the head!! 📏💥'));
        teo.setMood('cry', L('U đầu 1.000 cục vì Luật Số Lớn luôn rồi huhu 😭', 'Got 1,000 bumps from the Law of Large Numbers 😭'));
        await ctx.wait(1050);

        ctx.lose(
          L('📈 LUẬT SỐ LỚN PHẢN CHỦ!', '📈 LAW OF LARGE NUMBERS BACKFIRED!'),
          L('Thử 1.000 lần với xác suất thật bằng 0% thì chỉ tổ bị Thầy gõ thước đủ 1.000 cái thôi 🤡', 'Running 1,000 trials on a true 0% probability just earns you 1,000 yardstick bonks 🤡')
        );
      });
    });

    // Nút 3: Bật/Tắt Biểu Đồ Chuẩn
    ctx.on(chartBtn, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.click();
      chartOpen = !chartOpen;
      syncChartUI();
    });

    // Nút 4: Loại bỏ Outlier!
    ctx.on(toolbarEl.querySelector('.stat-btn[data-act="clean"]'), 'click', () => {
      if (ctx.isFinished()) return;

      if (!taggedOutlier) {
        sfx.click();
        teo.say(L('Chưa gắn nhãn Outlier cho ai trên biểu đồ! Bấm "📊 Biểu Đồ Chuẩn" xem ai bị lệch chuẩn kìa 🔍', 'No Outlier tagged on the chart yet! Click "📊 Normal Distribution" to spot who\'s way off-mean 🔍'));
        return;
      }

      if (taggedOutlier === 'teo') {
        // Bẫy: Tự xóa chính mình!
        ctx.finish();
        chartOpen = false;
        syncChartUI();
        sfx.zap();
        teo.setMood('panic', L('Ối sao tui lại tự bấm xóa chính mình khỏi tập dữ liệu vậy nè?! 😱', 'Whoa, why did I just delete myself from the dataset?! 😱'));
        teo.el.classList.add('outlier-erased');
        ctx.run(async () => {
          await teo.fadeOut(650);
          principal.setMood('troll', L('Tự đánh dấu Outlier rồi tự Clean Data bay màu luôn... cảm ơn em đã tự giác 🤡', 'Tagged yourself as the Outlier and scrubbed yourself out... appreciate the cooperation 🤡'));
          await ctx.wait(1000);
          ctx.lose(
            L('🧹 TỰ XÓA SỔ BẢN THÂN!', '🧹 SELF-SCRUBBED FROM DATASET!'),
            L('Em tự gắn mác Outlier cho Tèo rồi bấm Loại bỏ — hệ thống xóa luôn Tèo khỏi trường rồi 🤡', 'You tagged Tèo as the Outlier and clicked Remove—the system deleted Tèo from school 🤡')
          );
        });
        return;
      }

      // ĐÁP ÁN: Loại bỏ Thầy Hiệu Trưởng (+9.8σ) khỏi tập dữ liệu!
      ctx.finish();
      chartOpen = false;
      syncChartUI();
      sfx.zap();
      setProbPill(L('🧹 ĐÃ LỌC OUTLIER → P(Qua) = 100%', '🧹 OUTLIER REMOVED → P(Pass) = 100%'), true);

      principal.setMood(
        'dizzy',
        L('KHOAN?! CÁI GÌ ĐANG XÓA THẦY VẬY?! Thầy chỉ gắt hơn chuẩn có 9.8σ thôi mà!! 😵‍💫', 'WAIT?! WHAT\'S DELETING ME?! I\'m only 9.8σ stricter than average!! 😵‍💫')
      );
      principal.el.classList.add('outlier-erased');

      ctx.run(async () => {
        await ctx.shakeStage(280);
        await principal.fadeOut(750);
        principal.setVisible(false);

        guard.say(L('Ủa... xóa xong dữ liệu sân trường cân đối đẹp hẳn ra luôn á 👀', 'Whoa... once we scrubbed that, the schoolyard distribution looks spotless 👀'));
        teo.setMood('troll', L('Outlier bay màu rồi! Phân phối giờ chuẩn 100%, vào lớp thôi 🤡📊', 'Outlier deleted! Distribution is 100% normal now—time for class 🤡📊'));
        await ctx.wait(700);

        await teo.moveTo({ left: '76%', duration: 1300 });
        await teo.fadeOut(550);

        ctx.win(
          L('🎉 QUA MÀN 27 — SẠCH NHIỄU OUTLIER!', '🎉 LEVEL 27 CLEARED — OUTLIER SCRUBBED!'),
          L('Roll 0.01% hay Luật Số Lớn đều bị code cứng 100% thua — nhưng chỉ cần đánh dấu Thầy Hiệu Trưởng (+9.8σ) là Outlier rồi Clean Data là Thầy bay màu khỏi biểu đồ luôn 🤡📊', 'Both the 0.01% Roll and Law of Large Numbers were hardcoded to lose—all it took was tagging The Principal (+9.8σ) as an Outlier and cleaning the data 🤡📊')
        );
      });
    });

    // Bẫy Troll Màn 25: Bấm nút Debug (🐞) -> Vô tình gọi Cáo Tác Giả ra và Cáo XÓA NHẦM TÈO!
    const bannerEl = stageEl.querySelector('.tk-banner');
    let foxDebugTriggered = false;
    if (bannerEl) {
      ctx.on(
        bannerEl,
        'click',
        e => {
          if (!e.target.closest('.tk-btn-debug')) return;
          if (foxDebugTriggered || ctx.isFinished()) return;

          foxDebugTriggered = true;
          e.stopPropagation();
          ctx.finish();
          chartOpen = false;
          syncChartUI();
          sfx.blip();

          const fox = ctx.spawn('author_fox', {
            left: '40%',
            bottom: '13%',
            zIndex: 14,
            width: 'clamp(124px, 12.4vw, 174px)',
            height: 'clamp(158px, 15.8vw, 222px)',
            mood: 'smug',
            speech: L('Ủa?! Lại bấm Debug 🐞 nữa hả? Tưởng có bug nên tui vào test flow tiếp đây...', 'Huh?! Pressing Debug 🐞 again? Thought there was a bug so I jumped in to test the flow...')
          });
          fox.el.style.opacity = '0';

          ctx.run(async () => {
            await fox.fadeIn(350);
            await ctx.wait(1050);

            const tRect = teo.el.getBoundingClientRect();
            const sRect = stageEl.getBoundingClientRect();
            const inspectEl = document.createElement('div');
            inspectEl.id = 'debug-inspect-box';
            inspectEl.style.left = `${Math.round(tRect.left - sRect.left - 6)}px`;
            inspectEl.style.top = `${Math.round(tRect.top - sRect.top - 6)}px`;
            inspectEl.style.width = `${Math.round(tRect.width + 12)}px`;
            inspectEl.style.height = `${Math.round(tRect.height + 12)}px`;
            inspectEl.innerHTML = `<span class="debug-inspect-tag">&lt;div class="tk-actor-teo"&gt; 🗑️ Delete</span>`;
            ctx.overlay(inspectEl);

            fox.setMood('caught', L('Khoan để tui xóa đại một node ra debug coi kẹt chỗ nào... 🦊⌨️', 'Hold on, let me delete a random node to see where it\'s stuck... 🦊⌨️'));
            teo.setMood('panic', L('Khoan đã anh Cáo!! Sao cái khung chọn nó lại bọc lên người em vậy?! 😱', 'Wait Mr. Fox!! Why is that selection box around ME?! 😱'));
            await ctx.wait(1200);

            sfx.zap();
            ctx.shakeStage(260);
            inspectEl.classList.add('deleting');
            teo.setVisible(false);

            const poof = document.createElement('div');
            poof.className = 'debug-poof-badge';
            poof.textContent = '💨 DELETED!';
            poof.style.left = `${parseFloat(inspectEl.style.left) + parseFloat(inspectEl.style.width) / 2}px`;
            poof.style.top = `${parseFloat(inspectEl.style.top) + parseFloat(inspectEl.style.height) / 2}px`;
            ctx.overlay(poof);

            await ctx.wait(450);
            fox.setMood('rage', L('ỦA CHẾT CHA!! Tay nhanh hơn não xóa nhầm luôn Tèo khỏi DOM rồi!! 🦊😱', 'OH CRAP!! My fingers moved faster than my brain and deleted Tèo from the DOM!! 🦊😱'));
            principal.setMood('troll', L('Bắt bài Màn 25 nha em! Tự gọi tác giả ra xóa luôn nhân vật chính — đỡ tốn công thầy đuổi 🤡', 'Countered Level 25! Called the dev out to delete the protagonist—saves me the trouble of kicking you out 🤡'));
            guard.say(L('Ủa... nhân vật chính bay màu rồi, nghỉ chơi luôn hả? 👀', 'Huh... the main character just got deleted, game over I guess? 👀'));
            await ctx.wait(1250);

            ctx.lose(
              L('🗑️ XÓA NHẦM NHÂN VẬT CHÍNH!', '🗑️ ACCIDENTALLY DELETED THE PROTAGONIST!'),
              L('Định xài lại chiêu nút Debug 🐞 của Màn 25 — ai dè Cáo Tác Giả vô tình xóa nhầm luôn Tèo khỏi DOM 🦊🤡', 'Tried reusing the Level 25 Debug 🐞 trick—Author Fox accidentally deleted Tèo from the DOM instead 🦊🤡')
            );
          });
        },
        { capture: true }
      );
    }
  }
};
