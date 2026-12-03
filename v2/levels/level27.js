export const level27 = {
  id: 'level_27',
  title: 'Màn 27: Thống Kê Trường Học',
  hint: 'Xác suất qua cổng là 0.01%... đừng trông chờ nhân phẩm, thử phân tích dữ liệu Thống Kê coi! 📊',
  hints: [
    'Nút "🎲 Roll (0.01%)" là hàng bịp 100% thua đó! Chạy "📈 Luật Số Lớn (n=1000)" cũng vô ích vì 0 × 1000 vẫn bằng 0.',
    'Bấm "📊 Biểu Đồ Chuẩn" trên thanh XSTK để soi độ lệch chuẩn (z-score) của từng người trong sân! Có một người lệch chuẩn tới +9.8σ (Outlier) làm méo toàn bộ dữ liệu...',
    {
      text: '1) Bấm "📊 Biểu Đồ Chuẩn".\n2) Bấm chọn chấm đỏ "Thầy Hiệu Trưởng (+9.8σ)" trên biểu đồ để đánh dấu Outlier.\n3) Bấm "🧹 Loại bỏ Outlier" để xóa nhiễu Thầy Hiệu Trưởng khỏi sân trường!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.taggedOutlier === 'principal') {
          return [{ el: '.stat-btn[data-act="clean"]', label: '3️⃣ Bấm Loại bỏ Outlier!' }];
        }
        if (!s.chartOpen) {
          return [{ el: '.stat-btn[data-act="chart"]', label: '1️⃣ Mở Biểu Đồ Chuẩn' }];
        }
        return [{ el: '#stat-dot-principal', label: '2️⃣ Đánh dấu Outlier (+9.8σ)' }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: 'Độ lệch chuẩn của tui là 0.0σ... vô tri đúng chuẩn trung bình.'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Cổng mở toang mà bảng thống kê ghi P(Qua) = 0.01%... có mùi bịp rồi nha 🤔📊'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Theo số liệu thống kê, xác suất em qua mắt thầy là 0.01% (làm tròn từ 0%) nha em! 📏'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    scene.setState('gateOpen', true);
    hud.setBadge('⏰ 07:40 (TRỄ!)', {
      variant: 'danger',
      date: 'Thứ 2, 17/02/20XX'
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
        <span class="stat-label">📊 XSTK:</span>
        <span id="stats-prob-pill" class="stat-prob-pill is-danger" title="Xác suất lọt qua Thầy Hiệu Trưởng">P(Qua) = 0.01%</span>
      </div>
      <div class="stats-toolbar-actions">
        <button type="button" class="stat-btn" data-act="roll">🎲 Roll (0.01%)</button>
        <button type="button" class="stat-btn" data-act="lln">📈 Luật Số Lớn (n=1000)</button>
        <button type="button" class="stat-btn" data-act="chart">📊 Biểu Đồ Chuẩn</button>
        <button type="button" class="stat-btn stat-btn-clean" data-act="clean">🧹 Loại bỏ Outlier</button>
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
        <span>📈 Phân Phối Độ Gắt &amp; Đi Trễ (Bell Curve)</span>
        <button type="button" class="stats-chart-close" aria-label="Đóng biểu đồ">✖</button>
      </div>
      <div class="stats-chart-sub">Bấm vào một điểm dữ liệu trên biểu đồ để gắn nhãn <b>Outlier</b> trước khi lọc nhiễu!</div>
      <div class="stats-chart-svg-wrap">
        <svg viewBox="0 0 460 195" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <!-- Vùng bình thường (-3σ .. +3σ) -->
          <rect x="42" y="22" width="276" height="128" rx="6" fill="rgba(56, 189, 248, 0.12)" stroke="#94a3b8" stroke-dasharray="4 3" />
          <text x="180" y="38" text-anchor="middle" fill="#0369a1" font-size="10.5" font-weight="800">Vùng Bình Thường (|z| ≤ 3σ)</text>

          <!-- Vùng Outlier (> +3σ) -->
          <rect x="326" y="22" width="118" height="128" rx="6" fill="rgba(239, 68, 68, 0.12)" stroke="#ef4444" stroke-dasharray="4 3" />
          <text x="385" y="38" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="900">⚠️ Vùng Outlier</text>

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
            <text x="180" y="109" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">Bảo Vệ (0σ)</text>
          </g>

          <!-- Điểm 2: Tèo (+0.4σ) -->
          <g id="stat-dot-teo" class="stat-dot" role="button">
            <circle cx="212" cy="136" r="10" fill="#facc15" stroke="#0f172a" stroke-width="2.5" />
            <text x="228" y="122" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">Tèo (+0.4σ)</text>
          </g>

          <!-- Điểm 3: Thầy Hiệu Trưởng (+9.8σ - OUTLIER!) -->
          <g id="stat-dot-principal" class="stat-dot is-outlier" role="button">
            <circle cx="396" cy="136" r="12" fill="#ef4444" stroke="#0f172a" stroke-width="3" />
            <text x="388" y="114" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="900">Hiệu Trưởng</text>
            <text x="396" y="184" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="900">(Độ gắt: 9999!)</text>
          </g>
        </svg>
      </div>
      <div class="stats-chart-status">Chưa gắn nhãn Outlier nào.</div>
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
      statusEl.textContent = '❌ Bác Bảo Vệ (0.0σ) chuẩn mực tuyệt đối — hệ thống không cho xóa điểm trung bình!';
      guard.say('Tui 0.0σ tròn trĩnh luôn, sao mà làm Outlier được 🤔');
    });

    ctx.on(dotTeo, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.blip();
      taggedOutlier = taggedOutlier === 'teo' ? null : 'teo';
      syncChartUI();
      if (taggedOutlier === 'teo') {
        statusEl.textContent = '⚠️ Đã gắn nhãn Outlier: Tèo (+0.4σ) — Khoan, tự đánh dấu mình hả?!';
        teo.say('Ủa tự đánh dấu mình là Outlier luôn hả... có ổn không vậy?! 😰');
      } else {
        statusEl.textContent = 'Chưa gắn nhãn Outlier nào.';
      }
    });

    ctx.on(dotPrincipal, 'click', () => {
      if (ctx.isFinished()) return;
      sfx.blip();
      taggedOutlier = taggedOutlier === 'principal' ? null : 'principal';
      syncChartUI();
      if (taggedOutlier === 'principal') {
        statusEl.textContent = '🎯 Đã gắn nhãn Outlier: Thầy Hiệu Trưởng (+9.8σ)! Bấm "🧹 Loại bỏ Outlier" để lọc nhiễu!';
        teo.setMood('troll', 'Bắt quả tang rồi!! Độ gắt của Thầy lệch tới +9.8σ — bấm "🧹 Loại bỏ Outlier" đi!! 📊🤡');
      } else {
        statusEl.textContent = 'Chưa gắn nhãn Outlier nào.';
      }
    });

    // Bẫy bấm trực tiếp cổng / Thầy
    const loseDirect = () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      chartOpen = false;
      syncChartUI();
      principal.setMood('rage', 'Xác suất đi bộ thẳng qua mặt thầy là tròn trĩnh 0.00% nha em!! 📏');
      teo.setMood('cry', 'Chưa gì đã rơi vô vùng bác bỏ rồi 😭');
      ctx.run(async () => {
        await ctx.wait(750);
        ctx.lose(
          '📏 P(QUA) = 0.00%!',
          'Thầy đứng canh ngay cửa — xông thẳng qua không cần toán học là thua chắc 🤡'
        );
      });
    };
    scene.hotspot('#gate-doors').onClick(loseDirect);
    principal.onClick(loseDirect);

    guard.onClick(() => {
      if (ctx.isFinished()) return;
      guard.say('Tui 0.0σ vô tri thôi... còn ông Hiệu Trưởng kia gắt lệch chuẩn quá trời luôn 🤔');
    });

    // Nút 1: Roll Gacha 0.01% -> CODE CỨNG 100% KHÔNG BAO GIỜ RA!
    ctx.on(toolbarEl.querySelector('.stat-btn[data-act="roll"]'), 'click', () => {
      if (ctx.isFinished()) return;
      ctx.finish();
      chartOpen = false;
      syncChartUI();
      sfx.click();

      teo.setMood('troll', 'Thử vận may 0.01% coi sao... ĐANG ROLL... 🎲');
      ctx.run(async () => {
        setProbPill('🎲 Rolling: 47.2%...');
        await ctx.wait(280);
        setProbPill('🎲 Rolling: 0.08%...');
        await ctx.wait(280);
        setProbPill('🎲 TRƯỢT (99.99%)');
        sfx.zap();
        await ctx.shakeStage(240);

        principal.setMood('troll', 'Đã bảo 0.01% là làm tròn từ 0% rồi mà!! Trong code cứng 100% không có cửa thắng đâu em 🤡');
        teo.setMood('cry', 'Bịp!! Game gacha lừa đảo trắng trợn 😭🎲');
        await ctx.wait(1050);

        ctx.lose(
          '🎲 NHÂN PHẨM = 0%!',
          'Nút Roll 0.01% được code cứng 100% thất bại — đừng ngồi cày gacha vô ích nữa em ơi 🤡'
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

      teo.setMood('troll', 'Áp dụng Luật Số Lớn chạy thử 1.000 lần luôn!! 📈');
      ctx.run(async () => {
        setProbPill('📈 n=1000: 0/1000');
        await ctx.wait(650);
        await ctx.shakeStage(320);

        principal.setMood('rage', '0% nhân 1.000 lần thì vẫn bằng 0, nhưng em vừa ăn đủ 1.000 thước vào đầu nha!! 📏💥');
        teo.setMood('cry', 'U đầu 1.000 cục vì Luật Số Lớn luôn rồi huhu 😭');
        await ctx.wait(1050);

        ctx.lose(
          '📈 LUẬT SỐ LỚN PHẢN CHỦ!',
          'Thử 1.000 lần với xác suất thật bằng 0% thì chỉ tổ bị Thầy gõ thước đủ 1.000 cái thôi 🤡'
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
        teo.say('Chưa gắn nhãn Outlier cho ai trên biểu đồ! Bấm "📊 Biểu Đồ Chuẩn" xem ai bị lệch chuẩn kìa 🔍');
        return;
      }

      if (taggedOutlier === 'teo') {
        // Bẫy: Tự xóa chính mình!
        ctx.finish();
        chartOpen = false;
        syncChartUI();
        sfx.zap();
        teo.setMood('panic', 'Ối sao tui lại tự bấm xóa chính mình khỏi tập dữ liệu vậy nè?! 😱');
        teo.el.classList.add('outlier-erased');
        ctx.run(async () => {
          await teo.fadeOut(650);
          principal.setMood('troll', 'Tự đánh dấu Outlier rồi tự Clean Data bay màu luôn... cảm ơn em đã tự giác 🤡');
          await ctx.wait(1000);
          ctx.lose(
            '🧹 TỰ XÓA SỔ BẢN THÂN!',
            'Em tự gắn mác Outlier cho Tèo rồi bấm Loại bỏ — hệ thống xóa luôn Tèo khỏi trường rồi 🤡'
          );
        });
        return;
      }

      // ĐÁP ÁN: Loại bỏ Thầy Hiệu Trưởng (+9.8σ) khỏi tập dữ liệu!
      ctx.finish();
      chartOpen = false;
      syncChartUI();
      sfx.zap();
      setProbPill('🧹 ĐÃ LỌC OUTLIER → P(Qua) = 100%', true);

      principal.setMood(
        'dizzy',
        'KHOAN?! CÁI GÌ ĐANG XÓA THẦY VẬY?! Thầy chỉ gắt hơn chuẩn có 9.8σ thôi mà!! 😵‍💫'
      );
      principal.el.classList.add('outlier-erased');

      ctx.run(async () => {
        await ctx.shakeStage(280);
        await principal.fadeOut(750);
        principal.setVisible(false);

        guard.say('Ủa... xóa xong dữ liệu sân trường cân đối đẹp hẳn ra luôn á 👀');
        teo.setMood('troll', 'Outlier bay màu rồi! Phân phối giờ chuẩn 100%, vào lớp thôi 🤡📊');
        await ctx.wait(700);

        await teo.moveTo({ left: '76%', duration: 1300 });
        await teo.fadeOut(550);

        ctx.win(
          '🎉 QUA MÀN 27 — SẠCH NHIỄU OUTLIER!',
          'Roll 0.01% hay Luật Số Lớn đều bị code cứng 100% thua — nhưng chỉ cần đánh dấu Thầy Hiệu Trưởng (+9.8σ) là Outlier rồi Clean Data là Thầy bay màu khỏi biểu đồ luôn 🤡📊'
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
            speech: 'Ủa?! Lại bấm Debug 🐞 nữa hả? Tưởng có bug nên tui vào test flow tiếp đây...'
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

            fox.setMood('caught', 'Khoan để tui xóa đại một node ra debug coi kẹt chỗ nào... 🦊⌨️');
            teo.setMood('panic', 'Khoan đã anh Cáo!! Sao cái khung chọn nó lại bọc lên người em vậy?! 😱');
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
            fox.setMood('rage', 'ỦA CHẾT CHA!! Tay nhanh hơn não xóa nhầm luôn Tèo khỏi DOM rồi!! 🦊😱');
            principal.setMood('troll', 'Bắt bài Màn 25 nha em! Tự gọi tác giả ra xóa luôn nhân vật chính — đỡ tốn công thầy đuổi 🤡');
            guard.say('Ủa... nhân vật chính bay màu rồi, nghỉ chơi luôn hả? 👀');
            await ctx.wait(1250);

            ctx.lose(
              '🗑️ XÓA NHẦM NHÂN VẬT CHÍNH!',
              'Định xài lại chiêu nút Debug 🐞 của Màn 25 — ai dè Cáo Tác Giả vô tình xóa nhầm luôn Tèo khỏi DOM 🦊🤡'
            );
          });
        },
        { capture: true }
      );
    }
  }
};
