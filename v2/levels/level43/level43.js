import { getBackdropMetrics, worldToStage } from '../../shared/layout.js';

export const level43 = {
  id: 'level_43',
  styles: [new URL('./level43.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 43: Git Tree Giao Hàng (Git Troll)',
    en: 'Level 43: Git Tree Delivery Troll'
  },
  hint: {
    vi: 'Thầy chỉ mở cổng khi có đơn giao hàng! Thử nghịch chiếc Laptop trên bàn xem sao 💻📦',
    en: 'Gate opens only for deliveries! Check out that Laptop on the desk 💻📦'
  },
  hints: [
    {
      vi: 'Thầy chỉ mở cổng cho đơn giao hàng tới thôi! Bấm vào chiếc 💻 Laptop hack app đặt trên bàn gỗ ở vỉa hè cạnh Tèo để mở Bảng Điều Phối Cây Nhánh Git Tree.',
      en: 'The Principal only opens the gate for deliveries! Click the 💻 Laptop on the sidewalk desk beside Tèo to open the Git Tree Dispatch Hacker.'
    },
    {
      vi: 'Trong Laptop có cây Git Graph với 2 nhánh đang bị kẹp commit bẫy: "feat/xe" (dính 🚨 Còi Cảnh Sát) và "feat/hang" (dính 🐟 Cá Mắm Thối). Hãy bấm từng node tròn để soi commit, rồi dùng "🍒 git cherry-pick" bốc lẻ ĐÚNG 2 commit sạch là f1a2c3 (🚕 Vỏ Taxi) + d4e5f6 (📦 Thùng Giao Hàng) — đừng bấm "🔀 git merge" kẻo kéo luôn commit bẫy đó!',
      en: 'Inside the Laptop Git Graph, two branches contain trap commits: "feat/xe" (has 🚨 Police Siren) and "feat/hang" (has 🐟 Rotten Fish). Click each commit circle to inspect it, then use "🍒 git cherry-pick" to pick ONLY the 2 clean commits: f1a2c3 (🚕 Yellow Taxi) + d4e5f6 (📦 Delivery Box)—avoid "🔀 git merge" or 🔥 Nitro!'
    },
    {
      text: {
        vi: '1) Bấm 💻 Laptop trên bàn gỗ (#m43-git-laptop) để mở Git Graph.\n2) Bấm soi commit f1a2c3 (feat/xe) rồi bấm "🍒 git cherry-pick f1a2c3".\n3) Bấm soi commit d4e5f6 (feat/hang) rồi bấm "🍒 git cherry-pick d4e5f6".\n4) Bấm "🚀 git push & Gọi Xe Tới Cổng!" để gửi đơn hàng troll dụ Thầy mở cổng!',
        en: '1) Click the 💻 Laptop on the desk (#m43-git-laptop) to open the Git Graph.\n2) Inspect commit f1a2c3 (feat/xe) and click "🍒 git cherry-pick f1a2c3".\n3) Inspect commit d4e5f6 (feat/hang) and click "🍒 git cherry-pick d4e5f6".\n4) Click "🚀 git push & Summon Vehicle!" to send a prank delivery and bait The Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.modalOpen) {
          return [{ el: '#m43-git-laptop', label: ctx.L('1️⃣ Mở Laptop Git Graph!', '1️⃣ Open Git Graph Laptop!') }];
        }
        const parts = s.getEffectiveParts?.() || new Set();
        if (parts.has('police') || parts.has('fish') || parts.has('nitro')) {
          return [{ el: '#m43-reset-btn', label: ctx.L('⚠️ Lỡ dính commit lỗi — bấm Reset!', '⚠️ Buggy commit merged — Reset!') }];
        }
        if (!parts.has('taxi')) {
          if (s.selectedId !== 'taxi') {
            return [{ selector: '.git-node-group[data-commit-id="taxi"]', label: ctx.L('2️⃣ Bấm soi commit f1a2c3!', '2️⃣ Inspect commit f1a2c3!') }];
          }
          return [{ el: '#m43-btn-cherry', label: ctx.L('2️⃣ Cherry-pick 🚕 Vỏ Taxi!', '2️⃣ Cherry-pick 🚕 Taxi!') }];
        }
        if (!parts.has('delivery')) {
          if (s.selectedId !== 'delivery') {
            return [{ selector: '.git-node-group[data-commit-id="delivery"]', label: ctx.L('3️⃣ Bấm soi commit d4e5f6!', '3️⃣ Inspect commit d4e5f6!') }];
          }
          return [{ el: '#m43-btn-cherry', label: ctx.L('3️⃣ Cherry-pick 📦 Giao Hàng!', '3️⃣ Cherry-pick 📦 Delivery!') }];
        }
        return [{ el: '#m43-deploy-btn', label: ctx.L('4️⃣ Push & Gọi Xe Taxi Giao Hàng!', '4️⃣ Push & Summon Taxi!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Thấy Tèo ôm 💻 Laptop ngồi ngoài vỉa hè lầm bầm Git Tree gì đó... tui nhìn không hiểu chữ nào 🗿💻',
        en: 'Saw Tèo hugging a Laptop on the sidewalk muttering about Git Trees... didn\'t understand a single word 🗿💻'
      }
    },
    teo: {
      left: '11%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: {
        vi: 'Nghe bảo Thầy chỉ mở cổng khi có xe giao hàng tới! Để Tèo thử hack app trên chiếc Laptop này coi gọi được đơn nào tới troll Thầy không 😈💻',
        en: 'Heard The Principal only opens the gate for deliveries! Let\'s see what I can summon by hacking the app on this Laptop 😈💻'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:25 rồi! Cổng khóa điện 220V rồi, trừ khi có đơn giao hàng khẩn cấp cho thầy thì còn lâu thầy mới mở cổng nhé! 📏',
        en: '07:25 already! Gate is 220V locked—unless an urgent delivery for me arrives, this gate stays shut! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const police = ctx.spawn('police', {
      left: '50%',
      bottom: '13%',
      zIndex: 12,
      mood: 'normal',
      speech: ''
    });
    police.setVisible(false);

    let modalOpen = false;
    let deployed = false;
    const inspected = new Set(['c0']);
    let selectedId = null;
    let mainHistory = [];

    const LANES = {
      main: { x: 76, color: '#38bdf8', label: 'main' },
      'feat/xe': { x: 186, color: '#facc15', label: 'feat/xe' },
      'feat/hang': { x: 292, color: '#4ade80', label: 'feat/hang' },
      'hotfix/nitro': { x: 396, color: '#f97316', label: 'hotfix/nitro' }
    };

    const SOURCE_COMMITS = [
      {
        id: 'c0',
        hash: '0000a1',
        branch: 'main',
        x: LANES.main.x,
        y: 318,
        part: 'chassis',
        icon: '🚗',
        title: L('init: Khung xe cơ bản', 'init: Base vehicle chassis'),
        author: 'system_root',
        time: L('10 phút trước', '10m ago'),
        diffs: ['+ chassis_frame.obj', '+ 4_wheels_basic.mesh'],
        isRoot: true,
        isTip: false
      },
      {
        id: 'taxi',
        hash: 'f1a2c3',
        branch: 'feat/xe',
        x: LANES['feat/xe'].x,
        y: 230,
        part: 'taxi',
        icon: '🚕',
        title: L('feat: lắp 🚕 Vỏ Taxi Vàng', 'feat: install 🚕 Yellow Taxi body'),
        author: 'teo_dev',
        time: L('6 phút trước', '6m ago'),
        diffs: ['+ taxi_body.obj', '+ shiny_wheels.png'],
        isRoot: false,
        isTip: false
      },
      {
        id: 'police',
        hash: '999bad',
        branch: 'feat/xe',
        x: LANES['feat/xe'].x,
        y: 132,
        part: 'police',
        icon: '🚨',
        title: L('fix: gắn thêm 🚨 Còi Cảnh Sát cho oách', 'fix: bolt on 🚨 Police Siren for vibes'),
        author: 'thuc_tap_sinh',
        time: L('2 phút trước', '2m ago'),
        diffs: ['+ siren_113.mp3', '+ red_blue_strobe.svg'],
        isRoot: false,
        isTip: true,
        branchParts: ['taxi', 'police']
      },
      {
        id: 'delivery',
        hash: 'd4e5f6',
        branch: 'feat/hang',
        x: LANES['feat/hang'].x,
        y: 230,
        part: 'delivery',
        icon: '📦',
        title: L('feat: chất 📦 Thùng Giao Hàng', 'feat: load 📦 Delivery Box'),
        author: 'teo_dev',
        time: L('5 phút trước', '5m ago'),
        diffs: ['+ cardboard_box.obj', '+ principal_order.pdf'],
        isRoot: false,
        isTip: false
      },
      {
        id: 'fish',
        hash: '666thoi',
        branch: 'feat/hang',
        x: LANES['feat/hang'].x,
        y: 132,
        part: 'fish',
        icon: '🐟',
        title: L('chore: nhét thêm 🐟 Cá Mắm Thối', 'chore: stuff in 🐟 Rotten Fish'),
        author: 'anh_ba_cho_ca',
        time: L('1 phút trước', '1m ago'),
        diffs: ['+ rotten_fish_100y.bin', '+ lethal_stench.fx'],
        isRoot: false,
        isTip: true,
        branchParts: ['delivery', 'fish']
      },
      {
        id: 'nitro',
        hash: '777bom',
        branch: 'hotfix/nitro',
        x: LANES['hotfix/nitro'].x,
        y: 184,
        part: 'nitro',
        icon: '🔥',
        title: L('hotfix: độ 🔥 Tên Lửa Nitro giao cho lẹ', 'hotfix: strap 🔥 Nitro Rocket for fast shipping'),
        author: 'teo_toc_do',
        time: L('vừa xong', 'just now'),
        diffs: ['+ jet_thruster.obj', '+ rocket_fuel.cfg'],
        isRoot: false,
        isTip: true,
        branchParts: ['nitro']
      }
    ];

    const getEffectiveParts = () => {
      const parts = new Set();
      mainHistory.forEach(entry => {
        entry.parts.forEach(p => parts.add(p));
      });
      return parts;
    };

    ctx.state.getHintState = () => ({ modalOpen, selectedId, getEffectiveParts });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:25 (TRỄ!)', '⏰ 07:25 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 10/04/20XX', 'Fri, 10/04/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Laptop Git, Modal Git Tree, Xe Triệu Hồi & Thùng Hàng Troll
    // ---------------------------------------------------------------------
    const laptopEl = document.createElement('div');
    laptopEl.id = 'm43-git-laptop';
    laptopEl.setAttribute('role', 'button');
    laptopEl.setAttribute('aria-label', L('Laptop Hack App Giao Hàng', 'Delivery App Hacker Laptop'));
    laptopEl.title = L('Bấm để mở Git Tree Hack App Giao Hàng!', 'Click to open Git Tree Delivery Hacker!');
    laptopEl.innerHTML = `
      <svg viewBox="0 0 124 114" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <!-- Bóng đổ dưới chân bàn trên mặt gạch vỉa hè -->
        <ellipse cx="62" cy="105" rx="48" ry="6.5" fill="rgba(15,23,42,0.28)" />
        <!-- 4 chân bàn gỗ nhỏ đứng vững trên vỉa hè -->
        <rect x="24" y="64" width="7" height="40" rx="2" fill="#78350f" stroke="#0f172a" stroke-width="2.5" />
        <rect x="93" y="64" width="7" height="40" rx="2" fill="#78350f" stroke="#0f172a" stroke-width="2.5" />
        <rect x="34" y="64" width="6" height="32" rx="2" fill="#92400e" stroke="#0f172a" stroke-width="2.2" />
        <rect x="84" y="64" width="6" height="32" rx="2" fill="#92400e" stroke="#0f172a" stroke-width="2.2" />
        <!-- Mặt bàn gỗ -->
        <rect x="14" y="56" width="96" height="12" rx="3.5" fill="#d97706" stroke="#0f172a" stroke-width="3" />
        <line x1="18" y1="60" x2="106" y2="60" stroke="#fde68a" stroke-width="2" opacity="0.5" />
        <!-- Màn hình laptop xanh đen kiểu Git terminal -->
        <rect x="28" y="10" width="68" height="42" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="3.2" />
        <rect x="33" y="15" width="58" height="32" rx="2" fill="#020617" />
        <!-- Hình nhánh Git mini phát sáng -->
        <line x1="42" y1="37" x2="80" y2="23" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" />
        <line x1="42" y1="37" x2="61" y2="37" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" />
        <line x1="61" y1="37" x2="80" y2="37" stroke="#facc15" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="42" cy="37" r="3.5" fill="#38bdf8" />
        <circle cx="61" cy="37" r="3.5" fill="#facc15" />
        <circle cx="80" cy="23" r="3.5" fill="#4ade80" />
        <circle cx="80" cy="37" r="3.5" fill="#facc15" />
        <!-- Đế bàn phím laptop -->
        <polygon points="22,52 102,52 106,57 18,57" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
      </svg>
    `;
    ctx.overlay(laptopEl);

    const vehicleFgEl = document.createElement('div');
    vehicleFgEl.id = 'm43-vehicle-fg';
    ctx.overlay(vehicleFgEl);

    const prankBoxEl = document.createElement('div');
    prankBoxEl.id = 'm43-prank-box';
    ctx.overlay(prankBoxEl);

    const treeModalEl = document.createElement('div');
    treeModalEl.id = 'm43-tree-modal';
    treeModalEl.innerHTML = `
      <div class="m43-modal-card">
        <div class="m43-modal-header">
          <div class="m43-modal-title">${L('🌳 GIT GRAPH ĐIỀU PHỐI XE — CHERRY-PICK & MERGE', '🌳 GIT GRAPH DISPATCHER — CHERRY-PICK & MERGE')}</div>
          <button type="button" id="m43-modal-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m43-modal-sub">${L('Bấm vào từng node tròn để soi commit bên trong. Dùng <strong class="is-cherry">🍒 Cherry-pick</strong> để bốc lẻ từng commit sạch, hoặc <strong class="is-merge">🔀 Merge</strong> cả nhánh vào <code>HEAD</code>!', 'Click each commit circle to inspect it. Use <strong class="is-cherry">🍒 Cherry-pick</strong> to grab clean commits, or <strong class="is-merge">🔀 Merge</strong> the whole branch into <code>HEAD</code>!')}</div>

        <div class="m43-head-bar" id="m43-head-bar"></div>

        <div class="m43-main-grid">
          <div class="m43-graph-panel">
            <div class="m43-panel-label">
              <span>${L('🌿 Git Graph (Bấm node tròn để soi)', '🌿 Git Graph (Click circle to inspect)')}</span>
              <span class="m43-panel-hint">${L('? = chưa soi', '? = uninspected')}</span>
            </div>
            <svg id="m43-git-svg" viewBox="0 0 460 360" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg"></svg>
          </div>

          <div class="m43-inspector-panel">
            <div class="m43-inspector-card" id="m43-inspector-card"></div>
            <div class="m43-terminal" id="m43-terminal">
              <div class="m43-term-muted"># TrollKit Git Shell v2.43 — ready</div>
              <div class="m43-term-cmd">$ git status</div>
              <div>On branch <span class="m43-term-branch">main</span> (HEAD -&gt; 0000a1)</div>
            </div>
          </div>
        </div>

        <div class="m43-modal-footer">
          <button type="button" id="m43-reset-btn" class="tk-btn">↩️ git reset --hard C0</button>
          <button type="button" id="m43-deploy-btn" class="tk-btn tk-btn-primary">${L('🚀 git push & Gọi Xe Tới Cổng!', '🚀 git push & Summon Vehicle!')}</button>
        </div>
      </div>
    `;
    ctx.overlay(treeModalEl);

    const headBarEl = treeModalEl.querySelector('#m43-head-bar');
    const svgEl = treeModalEl.querySelector('#m43-git-svg');
    const inspectorEl = treeModalEl.querySelector('#m43-inspector-card');
    const terminalEl = treeModalEl.querySelector('#m43-terminal');

    const getCommitById = id => SOURCE_COMMITS.find(c => c.id === id);

    const logTerminal = (cmd, output, isWarn = false) => {
      const cmdLine = document.createElement('div');
      cmdLine.className = 'm43-term-cmd';
      cmdLine.textContent = `$ ${cmd}`;
      const outLine = document.createElement('div');
      outLine.className = isWarn ? 'm43-term-warn' : 'm43-term-ok';
      outLine.textContent = output;
      terminalEl.appendChild(cmdLine);
      terminalEl.appendChild(outLine);
      terminalEl.scrollTop = terminalEl.scrollHeight;
    };

    const renderGitGraph = () => {
      const activeParts = getEffectiveParts();
      const partsSvg = [];

      Object.values(LANES).forEach(lane => {
        const w = lane.label.length * 6.8 + 18;
        partsSvg.push(`
          <g>
            <rect x="${lane.x - w / 2}" y="12" width="${w}" height="22" rx="11" fill="#0f172a" stroke="${lane.color}" stroke-width="2" />
            <text x="${lane.x}" y="26.5" text-anchor="middle" fill="${lane.color}" font-family="ui-monospace, monospace" font-size="10" font-weight="900">${lane.label}</text>
          </g>
        `);
      });

      const c0 = getCommitById('c0');
      const drawBranchCurve = (x1, y1, x2, y2, color) => {
        const midY = (y1 + y2) / 2;
        return `<path d="M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round" />`;
      };

      partsSvg.push(drawBranchCurve(c0.x, c0.y, LANES['feat/xe'].x, 230, LANES['feat/xe'].color));
      partsSvg.push(`<line x1="${LANES['feat/xe'].x}" y1="230" x2="${LANES['feat/xe'].x}" y2="132" stroke="${LANES['feat/xe'].color}" stroke-width="4" stroke-linecap="round" />`);
      partsSvg.push(drawBranchCurve(c0.x, c0.y, LANES['feat/hang'].x, 230, LANES['feat/hang'].color));
      partsSvg.push(`<line x1="${LANES['feat/hang'].x}" y1="230" x2="${LANES['feat/hang'].x}" y2="132" stroke="${LANES['feat/hang'].color}" stroke-width="4" stroke-linecap="round" />`);
      partsSvg.push(drawBranchCurve(c0.x, c0.y, LANES['hotfix/nitro'].x, 184, LANES['hotfix/nitro'].color));

      const stepY = mainHistory.length > 3 ? 48 : 62;
      let prevMainY = c0.y;
      const mainNodesCoords = [];

      mainHistory.forEach((entry, idx) => {
        const ny = Math.max(58, c0.y - (idx + 1) * stepY);
        mainNodesCoords.push({ ...entry, x: LANES.main.x, y: ny });
        partsSvg.push(`<line x1="${LANES.main.x}" y1="${prevMainY}" x2="${LANES.main.x}" y2="${ny}" stroke="${LANES.main.color}" stroke-width="4.5" stroke-linecap="round" />`);
        entry.sourceNodes.forEach(src => {
          const ctrlX = (src.x + LANES.main.x) / 2;
          partsSvg.push(`<path d="M ${src.x} ${src.y} C ${ctrlX} ${src.y}, ${ctrlX} ${ny}, ${LANES.main.x} ${ny}" fill="none" stroke="${entry.color}" stroke-width="2.6" stroke-dasharray="5 4" opacity="0.88" />`);
        });
        prevMainY = ny;
      });

      SOURCE_COMMITS.forEach(node => {
        const laneColor = LANES[node.branch].color;
        const isSeen = inspected.has(node.id);
        const isSelected = selectedId === node.id;
        const isPicked = !node.isRoot && activeParts.has(node.part);
        const centerText = isSeen ? node.icon : '?';
        const fontSize = isSeen ? '14' : '15';

        partsSvg.push(`
          <g class="git-node-group" data-commit-id="${node.id}">
            ${isSelected ? `<circle cx="${node.x}" cy="${node.y}" r="22" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-dasharray="4 3" class="node-selected-halo" />` : ''}
            <circle class="git-node-circle" cx="${node.x}" cy="${node.y}" r="16" fill="${isSeen ? '#1e293b' : '#0f172a'}" stroke="${laneColor}" stroke-width="4" />
            <text x="${node.x}" y="${node.y + 5.5}" text-anchor="middle" fill="${isSeen ? '#ffffff' : laneColor}" font-family="'Segoe UI', sans-serif" font-size="${fontSize}" font-weight="900">${centerText}</text>
            <rect x="${node.x - 24}" y="${node.y + 20}" width="48" height="15" rx="4" fill="#020617" stroke="#334155" stroke-width="1" />
            <text x="${node.x}" y="${node.y + 30.5}" text-anchor="middle" fill="#cbd5e1" font-family="ui-monospace, monospace" font-size="9" font-weight="700">${node.hash}</text>
            ${isPicked ? `
              <circle cx="${node.x + 13}" cy="${node.y - 13}" r="7.5" fill="#22c55e" stroke="#0f172a" stroke-width="2" />
              <text x="${node.x + 13}" y="${node.y - 9.5}" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="900">✓</text>
            ` : ''}
          </g>
        `);
      });

      mainNodesCoords.forEach(mn => {
        const iconLabel = mn.type === 'merge' ? '🔀' : '🍒';
        partsSvg.push(`
          <g>
            <circle cx="${mn.x}" cy="${mn.y}" r="14" fill="#0c4a6e" stroke="${LANES.main.color}" stroke-width="3.5" />
            <text x="${mn.x}" y="${mn.y + 4.5}" text-anchor="middle" font-size="11">${iconLabel}</text>
            <text x="${mn.x - 20}" y="${mn.y + 3.5}" text-anchor="end" fill="#7dd3fc" font-family="ui-monospace, monospace" font-size="8.5" font-weight="800">${mn.hash}</text>
          </g>
        `);
      });

      const headY = mainNodesCoords.length ? mainNodesCoords[mainNodesCoords.length - 1].y : c0.y;
      partsSvg.push(`
        <g transform="translate(8, ${headY - 29})">
          <rect x="0" y="0" width="60" height="17" rx="5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
          <text x="30" y="11.5" text-anchor="middle" fill="#0f172a" font-family="ui-monospace, monospace" font-size="8.5" font-weight="900">HEAD ▼</text>
        </g>
      `);

      svgEl.innerHTML = partsSvg.join('');
    };

    const renderHeadBar = () => {
      const parts = getEffectiveParts();
      const chips = [`<span class="m43-chip">🚗 ${L('Khung Xe', 'Chassis')}</span>`];
      if (parts.has('taxi')) chips.push(`<span class="m43-chip good">🚕 ${L('Vỏ Taxi', 'Taxi')}</span>`);
      if (parts.has('delivery')) chips.push(`<span class="m43-chip good">📦 ${L('Giao Hàng', 'Delivery')}</span>`);
      if (parts.has('police')) chips.push(`<span class="m43-chip warn">🚨 ${L('Còi Cảnh Sát', 'Police Siren')}</span>`);
      if (parts.has('fish')) chips.push(`<span class="m43-chip warn">🐟 ${L('Cá Thối', 'Rotten Fish')}</span>`);
      if (parts.has('nitro')) chips.push(`<span class="m43-chip warn">🔥 ${L('Nitro', 'Nitro')}</span>`);

      let previewText = L('🚗 Khung Xe Trống', '🚗 Empty Chassis');
      if (parts.has('nitro')) previewText = L('🔥 Xe Tên Lửa Nitro', '🔥 Nitro Rocket Car');
      else if (parts.has('police')) previewText = L('🚓 Xe Cảnh Sát 113', '🚓 113 Police Cruiser');
      else if (parts.has('fish')) previewText = L('🚛 Xe Chở Cá Thối', '🚛 Rotten Fish Truck');
      else if (parts.has('taxi') && parts.has('delivery')) previewText = L('🚕 Taxi Giao Hàng (Chuẩn!)', '🚕 Delivery Taxi (Ready!)');
      else if (parts.has('taxi')) previewText = L('🚕 Taxi Thường', '🚕 Passenger Taxi');
      else if (parts.has('delivery')) previewText = L('📦 Xe Ba Gác Chở Hàng', '📦 Cargo Pushcart');

      headBarEl.innerHTML = `
        <div class="m43-head-chips">
          <span class="m43-head-label">HEAD:</span>
          ${chips.join('<span class="m43-head-plus">+</span>')}
        </div>
        <div class="m43-head-preview-badge">${previewText}</div>
      `;
    };

    const renderInspector = () => {
      if (!selectedId) {
        inspectorEl.innerHTML = `
          <div class="m43-insp-empty">
            <div class="m43-insp-empty-icon">🔍</div>
            <div class="m43-insp-empty-title">Commit Inspector</div>
            <p class="m43-insp-empty-desc">
              ${L('👈 Bấm vào 1 hình tròn commit trên cây Git để soi code bên trong!', '👈 Click any commit circle on the Git graph to inspect its code!')}
            </p>
          </div>
        `;
        return;
      }

      const node = getCommitById(selectedId);
      const lane = LANES[node.branch];
      const activeParts = getEffectiveParts();
      const alreadyPicked = !node.isRoot && activeParts.has(node.part);
      const alreadyMergedAll = node.isTip && node.branchParts.every(p => activeParts.has(p));

      inspectorEl.innerHTML = `
        <div class="m43-insp-body">
          <div class="m43-insp-top">
            <span class="m43-insp-branch" style="color:${lane.color};border-color:${lane.color};">${node.branch}</span>
            <span class="m43-insp-hash">commit <strong>${node.hash}</strong></span>
          </div>
          <div class="m43-insp-title">${node.title}</div>
          <div class="m43-insp-meta">
            <span>👤 <strong>${node.author}</strong></span>
            <span>🕒 ${node.time}</span>
          </div>
          <div class="m43-diff-box">
            <div class="m43-diff-head">Files changed (+${node.diffs.length}):</div>
            ${node.diffs.map(d => `<div>${d}</div>`).join('')}
          </div>
        </div>
        <div class="m43-action-row">
          ${node.isRoot ? `
            <div class="m43-root-note">
              ${L('🏁 Đây là commit gốc C0 trên nhánh main', '🏁 Base commit C0 on main branch')}
            </div>
          ` : `
            <button type="button" id="m43-btn-cherry" class="m43-git-btn cherry" ${alreadyPicked ? 'disabled' : ''}>
              ${alreadyPicked ? L('✅ Đã có trên main', '✅ Already on main') : `🍒 git cherry-pick ${node.hash}`}
            </button>
            ${node.isTip ? `
              <button type="button" id="m43-btn-merge" class="m43-git-btn merge" ${alreadyMergedAll ? 'disabled' : ''}>
                ${alreadyMergedAll ? L('✅ Đã merge nhánh', '✅ Branch merged') : `🔀 git merge ${node.branch}`}
              </button>
            ` : ''}
          `}
        </div>
      `;
    };

    const renderGraphUI = () => {
      renderGitGraph();
      renderHeadBar();
      renderInspector();
    };

    const syncOverlays = () => {
      const p = worldToStage(stageEl, 316, 514);
      laptopEl.style.left = `${Math.round(p.x)}px`;
      laptopEl.style.top = `${Math.round(p.y)}px`;
      laptopEl.style.width = `${Math.round(110 * p.scale)}px`;
      laptopEl.style.height = `${Math.round(100 * p.scale)}px`;

      const m = getBackdropMetrics(stageEl);
      vehicleFgEl.style.left = `${Math.round(m.offsetX)}px`;
      vehicleFgEl.style.top = `${Math.round(m.offsetY)}px`;
      vehicleFgEl.style.width = `${Math.round(1280 * m.scale)}px`;
      vehicleFgEl.style.height = `${Math.round(720 * m.scale)}px`;

      const bp = worldToStage(stageEl, 675, 520);
      prankBoxEl.style.left = `${Math.round(bp.x)}px`;
      prankBoxEl.style.top = `${Math.round(bp.y)}px`;
    };

    ctx.onCleanup(() => {
      treeModalEl.classList.remove('show');
      vehicleFgEl.style.display = 'none';
      prankBoxEl.style.display = 'none';
    });

    ctx.on(window, 'resize', syncOverlays);
    syncOverlays();

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC MODAL GIT GRAPH (CHERRY-PICK & MERGE)
    // ---------------------------------------------------------------------
    const openModal = () => {
      if (ctx.isFinished() || deployed) return;
      sfx.click();
      modalOpen = true;
      treeModalEl.classList.add('show');
      renderGraphUI();
    };

    const closeModal = () => {
      modalOpen = false;
      treeModalEl.classList.remove('show');
    };

    ctx.on(laptopEl, 'click', e => {
      e.stopPropagation();
      openModal();
    });

    ctx.on(treeModalEl.querySelector('#m43-modal-close'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      closeModal();
    });

    ctx.on(svgEl, 'click', e => {
      const g = e.target.closest?.('.git-node-group');
      if (!g) return;
      e.stopPropagation();
      const cid = g.dataset.commitId;
      if (!cid) return;
      sfx.click();
      selectedId = cid;
      inspected.add(cid);
      renderGraphUI();
    });

    ctx.on(inspectorEl, 'click', e => {
      const cherryBtn = e.target.closest?.('#m43-btn-cherry');
      if (cherryBtn && !cherryBtn.disabled) {
        e.stopPropagation();
        const node = getCommitById(selectedId);
        if (!node || node.isRoot) return;
        const lane = LANES[node.branch];
        const newHash = Math.random().toString(16).slice(2, 8);
        mainHistory.push({
          hash: newHash,
          parts: [node.part],
          type: 'cherry',
          color: lane.color,
          sourceNodes: [node]
        });
        sfx.blip();
        logTerminal(`git cherry-pick ${node.hash}`, `[main ${newHash}] ${node.title}`);
        renderGraphUI();
        return;
      }

      const mergeBtn = e.target.closest?.('#m43-btn-merge');
      if (mergeBtn && !mergeBtn.disabled) {
        e.stopPropagation();
        const node = getCommitById(selectedId);
        if (!node || !node.isTip) return;
        const lane = LANES[node.branch];
        const newHash = Math.random().toString(16).slice(2, 8);
        const srcNodes = SOURCE_COMMITS.filter(c => c.branch === node.branch);
        mainHistory.push({
          hash: newHash,
          parts: [...node.branchParts],
          type: 'merge',
          color: lane.color,
          sourceNodes: srcNodes
        });
        sfx.combine();
        logTerminal(
          `git merge ${node.branch}`,
          L(
            `Merge branch '${node.branch}' into main (${newHash}) — gộp ${node.branchParts.length} commit!`,
            `Merge branch '${node.branch}' into main (${newHash}) — merged ${node.branchParts.length} commits!`
          ),
          true
        );
        renderGraphUI();
      }
    });

    ctx.on(treeModalEl.querySelector('#m43-reset-btn'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      mainHistory = [];
      terminalEl.innerHTML = `
        <div class="m43-term-muted"># TrollKit Git Shell v2.43 — reset</div>
        <div class="m43-term-cmd">$ git reset --hard 0000a1</div>
        <div class="m43-term-ok">${L('HEAD is now at 0000a1 init: Khung xe cơ bản', 'HEAD is now at 0000a1 init: Base vehicle chassis')}</div>
      `;
      renderGraphUI();
    });

    // ---------------------------------------------------------------------
    // RENDER & CUTSCENE TRIỆU HỒI XE THEO KẾT QUẢ MERGE
    // ---------------------------------------------------------------------
    const buildVehicleSvg = kind => {
      // Toàn bộ xe đặt ở mép đường nhựa trước cổng trường (x=540..950, y=515..705), vẽ theo style comic viền đen sắc nét
      const renderWheel = (cx, cy, r = 24) => `
        <g>
          <circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#0f172a" />
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
          <circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.56)}" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.24)}" fill="#64748b" stroke="#0f172a" stroke-width="1.8" />
          <line x1="${cx - Math.round(r * 0.45)}" y1="${cy}" x2="${cx + Math.round(r * 0.45)}" y2="${cy}" stroke="#94a3b8" stroke-width="2" />
          <line x1="${cx}" y1="${cy - Math.round(r * 0.45)}" x2="${cx}" y2="${cy + Math.round(r * 0.45)}" stroke="#94a3b8" stroke-width="2" />
        </g>
      `;

      const renderCheckerStrip = (startX, y, count) => {
        let cells = '';
        for (let i = 0; i < count; i++) {
          const x = startX + i * 12;
          cells += `<rect x="${x}" y="${y}" width="12" height="7" fill="${i % 2 === 0 ? '#0f172a' : '#ffffff'}" />`;
          cells += `<rect x="${x}" y="${y + 7}" width="12" height="7" fill="${i % 2 === 0 ? '#ffffff' : '#0f172a'}" />`;
        }
        return `<g stroke="#0f172a" stroke-width="0.6">${cells}</g>`;
      };

      const renderSedanShell = ({ bodyFill, shadeFill, doorFill = null, trimHtml = '', roofHtml = '', tailHtml = '' }) => `
        <g id="m43-vehicle-group">
          <ellipse cx="745" cy="700" rx="192" ry="12" fill="rgba(15,23,42,0.42)" />
          ${tailHtml}
          ${roofHtml}
          <!-- Thân xe sedan bo tròn mượt mà -->
          <path d="M562 632 Q564 606 592 602 L636 596 L678 558 Q690 548 708 548 L826 548 Q846 548 860 562 L898 598 L924 604 Q938 608 938 626 L938 666 Q938 674 926 674 L574 674 Q560 674 560 662 Z"
            fill="${bodyFill}" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
          <!-- Bóng đổ gầm & phần dưới thân xe -->
          <path d="M564 648 L934 648 L934 666 Q934 672 924 672 L574 672 Q564 672 564 662 Z" fill="${shadeFill}" opacity="0.65" />
          ${doorFill ? `<rect x="668" y="600" width="174" height="68" rx="6" fill="${doorFill}" stroke="#0f172a" stroke-width="2.5" />` : ''}

          <!-- Cửa kính trước & sau + vệt phản chiếu chéo -->
          <path d="M648 598 L684 560 Q692 554 706 554 L744 554 L744 598 Z" fill="#bae6fd" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M754 554 L822 554 Q836 554 846 564 L882 598 L754 598 Z" fill="#bae6fd" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <path d="M666 594 L696 560 M682 594 L710 560 M772 594 L802 560 M790 594 L818 560" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.55" />

          <!-- Đường khe cửa & tay nắm cửa -->
          <line x1="749" y1="556" x2="749" y2="668" stroke="#0f172a" stroke-width="2.6" />
          <line x1="668" y1="600" x2="668" y2="664" stroke="#0f172a" stroke-width="2" opacity="0.7" />
          <line x1="842" y1="600" x2="842" y2="664" stroke="#0f172a" stroke-width="2" opacity="0.7" />
          <rect x="720" y="612" width="16" height="5" rx="2.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6" />
          <rect x="814" y="612" width="16" height="5" rx="2.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6" />

          <!-- Gương chiếu hậu bên trái -->
          <rect x="650" y="592" width="16" height="11" rx="4" fill="${bodyFill}" stroke="#0f172a" stroke-width="2.5" />

          ${trimHtml}

          <!-- Đèn pha trước & đèn hậu sau + cản xe chrome -->
          <path d="M561 614 Q574 614 576 626 Q574 634 561 634 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.5" />
          <rect x="561" y="634" width="10" height="7" rx="2" fill="#fb923c" stroke="#0f172a" stroke-width="1.8" />
          <path d="M937 616 L925 616 L925 636 L937 636 Z" fill="#ef4444" stroke="#0f172a" stroke-width="2.4" />
          <rect x="553" y="656" width="22" height="12" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.8" />
          <rect x="923" y="656" width="22" height="12" rx="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.8" />

          <!-- Hốc bánh xe tối -->
          <path d="M608 674 A32 32 0 0 1 672 674 Z" fill="#0f172a" />
          <path d="M826 674 A32 32 0 0 1 890 674 Z" fill="#0f172a" />
          ${renderWheel(640, 676, 23)}
          ${renderWheel(858, 676, 23)}
        </g>
      `;

      if (kind === 'police') {
        return renderSedanShell({
          bodyFill: '#f8fafc',
          shadeFill: '#cbd5e1',
          doorFill: '#1d4ed8',
          roofHtml: `
            <!-- Đèn còi cảnh sát đỏ-xanh phát sáng -->
            <rect x="720" y="532" width="60" height="16" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
            <rect x="722" y="534" width="27" height="12" rx="3" fill="#ef4444" />
            <rect x="751" y="534" width="27" height="12" rx="3" fill="#38bdf8" />
            <circle cx="735" cy="540" r="14" fill="#ef4444" opacity="0.24" />
            <circle cx="765" cy="540" r="14" fill="#38bdf8" opacity="0.24" />
          `,
          trimHtml: `
            <rect x="568" y="625" width="364" height="12" fill="#1e40af" stroke="#0f172a" stroke-width="1.5" />
            <rect x="686" y="618" width="138" height="24" rx="5" fill="#0f172a" opacity="0.88" />
            <text x="755" y="635" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="13.5" font-weight="900">★ CẢNH SÁT 113 ★</text>
          `
        });
      }

      if (kind === 'fish_truck') {
        return `
          <g id="m43-vehicle-group">
            <ellipse cx="750" cy="700" rx="205" ry="12" fill="rgba(15,23,42,0.42)" />
            <!-- Mây mùi xanh lè bốc lên -->
            <g opacity="0.85">
              <path d="M700 526 Q690 508 706 498 M756 520 Q768 502 752 490 M818 526 Q830 508 814 496" fill="none" stroke="#84cc16" stroke-width="4" stroke-linecap="round" />
            </g>
            <!-- Thùng xe tải lạnh màu xanh rêu có gân thùng & chốt khóa -->
            <rect x="634" y="536" width="292" height="136" rx="10" fill="#65a30d" stroke="#0f172a" stroke-width="4" />
            <rect x="642" y="544" width="276" height="12" rx="4" fill="#84cc16" opacity="0.7" />
            <g stroke="#3f6212" stroke-width="2.5" opacity="0.55">
              <line x1="686" y1="546" x2="686" y2="664" />
              <line x1="738" y1="546" x2="738" y2="664" />
              <line x1="790" y1="546" x2="790" y2="664" />
              <line x1="842" y1="546" x2="842" y2="664" />
              <line x1="894" y1="546" x2="894" y2="664" />
            </g>
            <rect x="658" y="576" width="244" height="58" rx="8" fill="#ecfccb" stroke="#0f172a" stroke-width="3" />
            <text x="780" y="603" text-anchor="middle" fill="#365314" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="900">🐟 CÁ MẮM THỐI</text>
            <text x="780" y="623" text-anchor="middle" fill="#b91c1c" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">HÀNG ĐẶC SẢN 100 NĂM</text>
            <!-- Giọt nước rỉ màu xanh từ thùng xe -->
            <path d="M680 672 Q684 686 680 692 Q676 686 680 672 Z" fill="#84cc16" stroke="#0f172a" stroke-width="1.5" />
            <path d="M895 672 Q899 684 895 690 Q891 684 895 672 Z" fill="#84cc16" stroke="#0f172a" stroke-width="1.5" />

            <!-- Cabin xe tải bo tròn -->
            <path d="M554 614 Q556 588 574 574 L634 574 L634 672 L554 672 Z" fill="#a3e635" stroke="#0f172a" stroke-width="4" stroke-linejoin="round" />
            <path d="M566 584 L622 584 L622 622 L560 622 Q560 600 566 584 Z" fill="#bae6fd" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <path d="M572 616 L592 588 M586 616 L606 588" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.6" />
            <rect x="556" y="636" width="16" height="12" rx="3" fill="#fef08a" stroke="#0f172a" stroke-width="2.4" />
            <rect x="548" y="656" width="24" height="12" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
            <path d="M582 672 A30 30 0 0 1 642 672 Z" fill="#0f172a" />
            <path d="M824 672 A30 30 0 0 1 884 672 Z" fill="#0f172a" />
            ${renderWheel(612, 676, 23)}
            ${renderWheel(854, 676, 23)}
          </g>
        `;
      }

      if (kind === 'cart') {
        return `
          <g id="m43-vehicle-group">
            <ellipse cx="755" cy="698" rx="135" ry="10" fill="rgba(15,23,42,0.36)" />
            <!-- Tay đẩy kim loại & khung xe ba gác -->
            <path d="M850 644 L886 582 L904 582" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M850 644 L886 582 L904 582" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="646" y="640" width="212" height="18" rx="5" fill="#78350f" stroke="#0f172a" stroke-width="3.5" />
            <!-- Thùng hàng carton dán băng keo kỹ lưỡng -->
            <rect x="684" y="556" width="132" height="84" rx="7" fill="#d97706" stroke="#0f172a" stroke-width="3.8" />
            <rect x="684" y="556" width="132" height="18" rx="5" fill="#f59e0b" stroke="#0f172a" stroke-width="3" />
            <rect x="742" y="556" width="16" height="84" fill="#fef08a" opacity="0.82" stroke="#0f172a" stroke-width="1.5" />
            <rect x="700" y="588" width="100" height="32" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.2" />
            <text x="750" y="608" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="12.5" font-weight="900">📦 GIAO HÀNG</text>
            ${renderWheel(690, 674, 22)}
            ${renderWheel(818, 674, 22)}
          </g>
        `;
      }

      if (kind === 'empty') {
        return `
          <g id="m43-vehicle-group">
            <ellipse cx="755" cy="698" rx="135" ry="9" fill="rgba(15,23,42,0.34)" />
            <!-- Khung thép trần + vô lăng chĩa lên -->
            <line x1="654" y1="646" x2="668" y2="606" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
            <ellipse cx="668" cy="604" rx="14" ry="5" fill="none" stroke="#0f172a" stroke-width="4" />
            <rect x="642" y="644" width="226" height="14" rx="4" fill="#94a3b8" stroke="#0f172a" stroke-width="3.2" />
            <rect x="702" y="622" width="108" height="22" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2" />
            <text x="756" y="637" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="11" font-weight="900">KHUNG XE 404</text>
            ${renderWheel(684, 674, 18)}
            ${renderWheel(826, 674, 18)}
          </g>
        `;
      }

      // Taxi (Thường / Giao Hàng / Nitro)
      const hasBox = kind === 'delivery_taxi';
      const hasNitro = kind === 'nitro';
      return renderSedanShell({
        bodyFill: '#facc15',
        shadeFill: '#eab308',
        roofHtml: hasBox
          ? `
            <!-- Giá nóc + Thùng Giao Hàng Hỏa Tốc buộc dây chắc chắn -->
            <rect x="692" y="540" width="128" height="8" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
            <rect x="696" y="492" width="120" height="50" rx="6" fill="#d97706" stroke="#0f172a" stroke-width="3.5" />
            <rect x="696" y="492" width="120" height="12" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="2.5" />
            <rect x="708" y="510" width="96" height="24" rx="4" fill="#fef08a" stroke="#0f172a" stroke-width="2.2" />
            <text x="756" y="526" text-anchor="middle" fill="#dc2626" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">🎁 ĐƠN HIỆU TRƯỞNG</text>
          `
          : `
            <!-- Hộp đèn TAXI trên nóc -->
            <path d="M718 548 L724 528 Q726 524 732 524 L778 524 Q784 524 786 528 L792 548 Z" fill="#0f172a" stroke="#facc15" stroke-width="2.5" />
            <text x="755" y="541" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="12" font-weight="900">TAXI</text>
          `,
        tailHtml: hasNitro
          ? `
            <!-- Ống phản lực Nitro + Lửa phụt tầng -->
            <rect x="920" y="612" width="44" height="32" rx="7" fill="#dc2626" stroke="#0f172a" stroke-width="3.2" />
            <rect x="954" y="616" width="14" height="24" rx="3" fill="#475569" stroke="#0f172a" stroke-width="2.5" />
            <polygon points="968,616 1044,628 968,640" fill="#ef4444" />
            <polygon points="968,620 1022,628 968,636" fill="#f97316" />
            <polygon points="968,624 1002,628 968,632" fill="#fef08a" />
          `
          : '',
        trimHtml: `
          ${renderCheckerStrip(586, 634, 28)}
          <rect x="688" y="608" width="136" height="22" rx="5" fill="#0f172a" opacity="0.88" />
          <text x="756" y="623" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="11.5" font-weight="900">${hasBox ? 'TAXI GIAO HÀNG 24/7' : 'TAXI CHỞ KHÁCH'}</text>
        `
      });
    };

    ctx.on(treeModalEl.querySelector('#m43-deploy-btn'), 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || deployed) return;
      deployed = true;
      closeModal();
      ctx.finish();

      const parts = getEffectiveParts();
      let kind = 'empty';
      if (parts.has('nitro')) kind = 'nitro';
      else if (parts.has('police')) kind = 'police';
      else if (parts.has('fish')) kind = 'fish_truck';
      else if (parts.has('taxi') && parts.has('delivery')) kind = 'delivery_taxi';
      else if (parts.has('taxi')) kind = 'plain_taxi';
      else if (parts.has('delivery')) kind = 'cart';

      vehicleFgEl.innerHTML = `<svg viewBox="0 0 1280 720" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${buildVehicleSvg(kind)}</svg>`;
      vehicleFgEl.style.display = 'block';
      const vGroup = vehicleFgEl.querySelector('#m43-vehicle-group');
      void vehicleFgEl.offsetWidth;
      vGroup?.classList.add('drive-in');

      if (kind === 'delivery_taxi') {
        sfx.combine();
        teo.setMood(
          'troll',
          L('Merge chuẩn 100%!! 🚕 Taxi Giao Hàng tới cổng rồi — chuẩn bị xem kịch hay thôi 🤡📦', '100% clean Merge!! 🚕 Delivery Taxi just pulled up—grab the popcorn 🤡📦')
        );
        ctx.run(async () => {
          await ctx.wait(1100);
          principal.setMood(
            'troll',
            L('Ủa có đơn hàng "QUÀ TRI ÂN HIỆU TRƯỞNG" hả?! Để thầy mở cổng ra ký nhận xem nào 🎁✨', 'Wait, a "GIFT FOR PRINCIPAL" delivery?! Let me open the gate and sign for it 🎁✨')
          );
          ctx.scene.setState('gateOpen', true);
          await ctx.wait(850);

          await principal.moveTo({ left: '54%', duration: 750 });
          prankBoxEl.innerHTML = `<div class="m43-jack-popup">🤡💥 ${L('CHÚC MỪNG THẦY MỞ CỔNG GIÙM TÈO!', 'THANKS FOR OPENING THE GATE!')}</div>`;
          prankBoxEl.style.display = 'block';
          sfx.zap();
          await ctx.shakeStage(320);

          principal.setMood(
            'dizzy',
            L('Á!! ĐƠN HÀNG BẬT LÒ XO TRÒ HỀ À?! THÈNG TÈO ĐÂU RỒI?! 😱🤡', 'ACK!! A JACK-IN-THE-BOX PRANK?! WHERE DID TÈO GO?! 😱🤡')
          );
          teo.say(L('Cảm ơn thầy đã ký nhận đơn hàng mở cổng nha!! Em vô lớp đây 🤡💨', 'Thanks for signing the gate-opening delivery, sir!! Heading to class 🤡💨'));
          await teo.moveTo({ left: '76%', duration: 1350 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(500);

          ctx.win(
            L('🎉 QUA MÀN 43!', '🎉 LEVEL 43 CLEARED!'),
            L(
              'Cherry-pick chuẩn 2 commit sạch (f1a2c3 + d4e5f6) né hết commit bẫy — dụ Thầy tự mở cổng ký nhận hộp hề lò xo 🤡',
              'Cherry-picked ONLY the 2 clean commits (f1a2c3 + d4e5f6) — baiting The Principal into a prank parcel 🤡'
            )
          );
        });
        return;
      }

      // Các nhánh sai -> Troll Lose!
      ctx.run(async () => {
        await ctx.wait(950);
        sfx.zap();

        if (kind === 'nitro') {
          await ctx.shakeStage(420);
          vGroup.style.transition = 'transform 0.4s ease-in';
          vGroup.style.transform = 'translateX(-1100px)';
          teo.setMood('panic', L('ÁÁÁ XE NITRO CHẠY LỐ QUA TRƯỜNG LUÔN RỒI!! 🔥😱', 'AAAHHH THE NITRO TAXI BLASTED PAST THE SCHOOL!! 🔥😱'));
          await ctx.wait(650);
          ctx.lose(
            L('🔥 MERGE NHÁNH NITRO QUÁ LỐ!', '🔥 OVERPOWERED NITRO MERGE!'),
            L('Lấy nhầm commit 🔥 Tên Lửa Nitro làm xe bay tốc độ bàn thờ xuyên qua cổng luôn — không phanh kịp 🤡🚀', 'Picking 🔥 Nitro Rocket sent the vehicle blasting past the gate at Mach 5 🤡🚀')
          );
        } else if (kind === 'police') {
          police.setVisible(true);
          police.setMood('shock', L('Ai gọi xe 113 tới cổng trường gây rối trật tự vậy?! Tịch thu laptop!! 🚓🚨', 'Who summoned a 113 police cruiser to the school gate?! Laptop confiscated!! 🚓🚨'));
          teo.setMood('cry', L('Á lỡ Merge cả nhánh dính 🚨 Còi Cảnh Sát mất tiêu 😭', 'Oops I merged the whole branch with 🚨 Police Siren 😭'));
          await ctx.wait(1100);
          ctx.lose(
            L('🚓 MERGE NHẦM CÒI CẢNH SÁT!', '🚓 MERGED THE POLICE SIREN!'),
            L('Lười bấm 🔀 Merge cả nhánh feat/xe thay vì Cherry-pick lẻ — dính commit 999bad triệu hồi thẳng Chú Công An tới hốt luôn 🤡🚓', 'Merged the whole feat/xe branch instead of cherry-picking—dragged in 999bad and summoned Traffic Police to the gate 🤡🚓')
          );
        } else if (kind === 'fish_truck') {
          await ctx.shakeStage(320);
          principal.setMood('rage', L('ỌE!! XE CÁ MẮM THỐI Ở ĐÂU CHUI TỚI CỔNG TRƯỜNG VẬY?! ĐUỔI NGAY!! 🤢🤬', 'BLEH!! WHO ORDERED A ROTTEN FISH TRUCK TO THE GATE?! EXPELLED!! 🤢🤬'));
          teo.setMood('cry', L('Lỡ Merge cả nhánh dính 🐟 Cá Mắm Thối rồi... thúi quá 😭🐟', 'Merged the whole branch with 🐟 Rotten Fish... so stinky 😭🐟'));
          await ctx.wait(1100);
          ctx.lose(
            L('🐟 MERGE DÍNH CÁ MẮM THỐI!', '🐟 ROTTEN FISH MERGE CONFLICT!'),
            L('Lười bấm 🔀 Merge cả nhánh feat/hang nên dính commit 666thoi — xe bốc mùi hủy diệt làm Thầy nổi điên luôn 🤡🤢', 'Merged all of feat/hang—commit 666thoi filled the gate with toxic stench and enraged The Principal 🤡🤢')
          );
        } else if (kind === 'plain_taxi') {
          principal.setMood('rage', L('Taxi chở khách thường không có hàng gì giao hết! Đi ra chỗ khác đậu!! 🚕📏', 'Regular passenger taxi with zero deliveries! Clear out of the gate!! 🚕📏'));
          teo.setMood('cry', L('Ủa quên Cherry-pick thêm 📦 Thùng Giao Hàng mất rồi 😭', 'Oops, forgot to cherry-pick 📦 Delivery Box 😭'));
          await ctx.wait(1000);
          ctx.lose(
            L('🚕 THIẾU COMMIT GIAO HÀNG!', '🚕 MISSING DELIVERY COMMIT!'),
            L('Mới lấy 🚕 Vỏ Taxi thôi chứ thiếu 📦 Thùng Giao Hàng (d4e5f6) — không đủ đồ chơi khăm Thầy mở cổng 🤡', 'Picked 🚕 Taxi without 📦 Delivery Box (d4e5f6)—nothing to trick The Principal into opening the gate 🤡')
          );
        } else if (kind === 'cart') {
          principal.setMood('rage', L('Xe ba gác cồng kềnh thế này không phải đơn giao hàng của thầy! Về nhà!! 📦📏', 'A bulky pushcart is NOT my delivery! Go home!! 📦📏'));
          teo.setMood('cry', L('Thiếu mất commit 🚕 Vỏ Taxi Vàng rồi 😭', 'Missing the 🚕 Yellow Taxi commit 😭'));
          await ctx.wait(1000);
          ctx.lose(
            L('📦 THIẾU COMMIT TAXI!', '📦 MISSING TAXI COMMIT!'),
            L('Mới lấy 📦 Thùng Giao Hàng mà quên cherry-pick 🚕 Vỏ Taxi Vàng (f1a2c3) — Thầy không cho đậu trước cổng đâu 🤡', 'Picked 📦 Delivery Box without 🚕 Yellow Taxi (f1a2c3)—rejected at the gate 🤡')
          );
        } else {
          principal.setMood('rage', L('Đẩy cái khung xe trống trơn tới cổng trường phá rối hả?! Cút ngay!! 📏', 'Pushing an empty metal frame to the school gate?! Get out!! 📏'));
          teo.setMood('cry', L('Chưa cherry-pick commit nào đã bấm Push rồi 😭', 'Hit Push before picking anything 😭'));
          await ctx.wait(1000);
          ctx.unlockAchievement('empty_repo_push');
          ctx.lose(
            L('⚠️ TREE TRỐNG RỖNG!', '⚠️ EMPTY GIT MAIN!'),
            L('Chưa cherry-pick commit nào hết mà đã gọi xe — triệu hồi ra đúng cái khung sắt trống trơn 🤡', 'Pushed without picking any commits—summoned a bare metal frame 🤡')
          );
        }
      });
    });

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CỔNG TRƯỜNG
    // ---------------------------------------------------------------------
    const triggerGateTrap = () => {
      if (ctx.isFinished() || deployed) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng vẫn giật 220V!! ⚡', 'Ow ow the gate is STILL 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ CỔNG VẪN 220V!', '⚡ STILL 220V!'),
          L('Mở Laptop trên bàn để hack Git Tree trước đi Tèo ơi, đừng sờ cổng điện nữa 🤡', 'Use the Laptop on the desk to hack the Git Tree first—stop touching the electric gate 🤡')
        );
      });
    };

    ctx.scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    ctx.scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    principal.onClick(() => {
      if (ctx.isFinished() || deployed) return;
      ctx.finish();
      principal.setMood('rage', L('Tay không lại xin vô hả?! Không có đơn giao hàng thì đừng hòng mở cổng!! 📏', 'Empty-handed again?! Unless there\'s an urgent delivery, this gate stays shut!! 📏'));
      teo.setMood('cry', L('Á để em quay lại mở Laptop bày kế dụ Thầy 😭', 'Ack let me get back to my Laptop scheme 😭'));
      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('📏 THẦY KHÔNG MỞ CỔNG!', '📏 GATE STAYS LOCKED!'),
          L('Phải bấm Laptop hack cây Git Tree ra đúng 🚕 Taxi Giao Hàng mới lừa được Thầy tự tay mở cổng 🤡', 'Use the Laptop to Split & Merge the Git Tree into a 🚕 Delivery Taxi to bait The Principal 🤡')
        );
      });
    });

    const guardLines = [
      L('Trên bàn gỗ có cái 💻 Laptop chạy mấy nhánh cây màu mè... tui tưởng game xếp hình 🗿', 'There\'s a 💻 Laptop on that wooden desk running colorful tree branches... thought it was a puzzle game 🗿'),
      L('Nhìn mấy nhánh có 🚨 Còi Cảnh Sát với 🐟 Cá Thối thấy ghê ghê... chắc không ai dại gộp chung vô đâu ha 🗿', 'Those branches with 🚨 Police Sirens and 🐟 Rotten Fish look sketchy... nobody would merge those in, right 🗿')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (ctx.isFinished() || deployed) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    teo.onClick(() => {
      if (ctx.isFinished() || deployed) return;
      teo.say(L('Bấm 💻 Laptop trên bàn gỗ cạnh mình để mở Git Graph, cherry-pick đúng commit sạch tạo 🚕 Taxi Giao Hàng dụ Thầy mở cổng nhé!', 'Click the 💻 Laptop on the desk beside me to open the Git Graph, cherry-pick the clean commits into a 🚕 Delivery Taxi!'));
    });

    ctx.scene.hotspot('#rules-board').onClick(() => {
      teo.say(L('Nội quy: "Đi trễ cấm vào — trừ trường hợp khẩn cấp hoặc nhận bưu kiện!"... quá ngon để lách luật 🤡📦', 'Rulebook: "No late entry—except emergencies or parcel deliveries!"... time to exploit this loophole 🤡📦'));
    });
  }
};
