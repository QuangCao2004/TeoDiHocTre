import { getBackdropMetrics, worldToStage } from '../assets/roadCrossingGame.js';

export const level43 = {
  id: 'level_43',
  category: 'academic',
  title: {
    vi: 'Màn 43: Git Tree Giao Hàng (Git Troll)',
    en: 'Level 43: Git Tree Delivery Troll'
  },
  hint: {
    vi: 'Thầy chỉ mở cổng cho đơn giao hàng! Hack Git Tree trên Laptop dụ Thầy xem 🌳💻',
    en: 'Gate opens only for deliveries! Hack the Git Tree on the Laptop to bait him 🌳💻'
  },
  hints: [
    {
      vi: 'Thầy chỉ mở cổng cho đơn giao hàng tới thôi! Bấm vào chiếc 💻 Laptop hack app đặt trên bàn gỗ ở vỉa hè cạnh Tèo để mở Bảng Điều Phối Cây Nhánh Git Tree.',
      en: 'The Principal only opens the gate for deliveries! Click the 💻 Laptop on the sidewalk desk beside Tèo to open the Git Tree Dispatch Hacker.'
    },
    {
      vi: 'Trong hệ thống app giao hàng có 2 nhánh đang bị gộp lỗi: "feat/phuong-tien" (dính 🚨 Còi Cảnh Sát) và "feat/don-hang" (dính 🐟 Cá Mắm Thối). Hãy bấm "✂️ Split" cả 2 nhánh đó, rồi chỉ "🔀 Merge" đúng 2 nhánh sạch là 🚕 Vỏ Taxi + 📦 Thùng Giao Hàng (tránh 🔥 Nitro ra nhé)!',
      en: 'Inside the dispatch app, two branches are bundled with traps: "feat/phuong-tien" (has 🚨 Police Siren) and "feat/don-hang" (has 🐟 Rotten Fish). Click "✂️ Split" on both, then "🔀 Merge" ONLY 🚕 Yellow Taxi + 📦 Delivery Box (skip 🔥 Nitro)!'
    },
    {
      text: {
        vi: '1) Bấm 💻 Laptop trên bàn gỗ (#m43-git-laptop) để hack app điều phối xe.\n2) Bấm ✂️ Split ở nhánh feat/phuong-tien và feat/don-hang.\n3) Bấm 🔀 Merge ở đúng 2 node: 🚕 Vỏ Taxi Vàng và 📦 Thùng Giao Hàng.\n4) Bấm "🚀 Merge & Gọi Xe Tới Cổng!" để gửi đơn hàng troll dụ Thầy mở cổng!',
        en: '1) Click the 💻 Laptop on the desk (#m43-git-laptop) to hack the dispatch app.\n2) Click ✂️ Split on both feat/phuong-tien and feat/don-hang.\n3) Click 🔀 Merge on ONLY 🚕 Yellow Taxi and 📦 Delivery Box.\n4) Click "🚀 Merge & Summon Vehicle!" to send a prank delivery and bait The Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.modalOpen) {
          return [{ el: '#m43-git-laptop', label: ctx.L('1️⃣ Mở Laptop Git Tree!', '1️⃣ Open Git Tree Laptop!') }];
        }
        if (!s.splitVeh) {
          return [{ el: '#m43-split-veh', label: ctx.L('2️⃣ Bấm Split tách nhánh xe!', '2️⃣ Split vehicle bundle!') }];
        }
        if (!s.splitPkg) {
          return [{ el: '#m43-split-pkg', label: ctx.L('2️⃣ Bấm Split tách nhánh hàng!', '2️⃣ Split cargo bundle!') }];
        }
        if (!s.merged.has('taxi')) {
          return [{ el: '#m43-merge-taxi', label: ctx.L('3️⃣ Merge 🚕 Vỏ Taxi Vàng!', '3️⃣ Merge 🚕 Yellow Taxi!') }];
        }
        if (!s.merged.has('delivery')) {
          return [{ el: '#m43-merge-delivery', label: ctx.L('3️⃣ Merge 📦 Thùng Giao Hàng!', '3️⃣ Merge 📦 Delivery Box!') }];
        }
        if (s.merged.has('police') || s.merged.has('fish') || s.merged.has('nitro')) {
          const badId = s.merged.has('police')
            ? '#m43-merge-police'
            : s.merged.has('fish')
              ? '#m43-merge-fish'
              : '#m43-merge-nitro';
          return [{ el: badId, label: ctx.L('⚠️ Bỏ nhánh lỗi này ra!', '⚠️ Unmerge this buggy branch!') }];
        }
        return [{ el: '#m43-deploy-btn', label: ctx.L('4️⃣ Bấm Gọi Xe Taxi Giao Hàng!', '4️⃣ Deploy Delivery Taxi!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Thấy Tèo lén vác cái Laptop ra vỉa hè hack app giao hàng bằng Git Tree... coi chừng nối lộn nhánh gọi nhầm Công An tới đó cháu 🗿💻',
        en: 'Saw Tèo sneak a laptop onto the sidewalk to hack a delivery app with Git Trees... watch out you don\'t summon the Police by mistake, kiddo 🗿💻'
      }
    },
    teo: {
      left: '11%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: {
        vi: 'Nghe bảo Thầy chỉ mở cổng khi có xe giao hàng tới! Để Tèo dùng kiến thức Git Tree hack app gọi đúng 🚕 Taxi Giao Hàng tới chơi khăm Thầy mới được 😈💻',
        en: 'Heard The Principal only opens the gate for deliveries! Time to use Git Tree skills to hack the app and summon a 🚕 Delivery Taxi prank 😈💻'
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

    let splitVeh = false;
    let splitPkg = false;
    let modalOpen = false;
    let deployed = false;
    const merged = new Set(); // 'veh_bundle', 'pkg_bundle', 'taxi', 'police', 'delivery', 'fish', 'nitro'

    ctx.state.getHintState = () => ({ modalOpen, splitVeh, splitPkg, merged });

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
          <div class="m43-modal-title">${L('🌳 GIT TREE ĐIỀU PHỐI XE — SPLIT & MERGE', '🌳 GIT TREE DISPATCHER — SPLIT & MERGE')}</div>
          <button type="button" id="m43-modal-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>
        <div class="m43-modal-sub">${L('Tách (Split) các nhánh bị dính bug rồi nối (Merge) đúng các nhánh cần thiết vào HEAD để triệu hồi 🚕 Taxi Giao Hàng!', 'Split the buggy feature bundles, then Merge ONLY the clean branches into HEAD to summon a 🚕 Delivery Taxi!')}</div>

        <div class="m43-head-bar" id="m43-head-bar"></div>

        <div class="m43-graph-wrap" id="m43-graph-wrap">
          <svg id="m43-graph-svg"></svg>
          <div class="m43-graph-cols">
            <!-- Cột 1: Root -->
            <div class="m43-col">
              <div class="m43-col-label">${L('1. Nhánh Gốc', '1. Root')}</div>
              <div class="m43-node is-root" id="m43-node-root">
                <span class="m43-node-tag">main • C0</span>
                <div class="m43-node-title">🚗 ${L('Khung Xe Cơ Bản', 'Base Chassis')}</div>
              </div>
            </div>

            <!-- Cột 2: Cụm nhánh nguồn (Bundles) -->
            <div class="m43-col">
              <div class="m43-col-label">${L('2. Nhánh Nguồn', '2. Feature Bundles')}</div>
              <div class="m43-node" id="m43-node-veh-bundle">
                <span class="m43-node-tag">feat/phuong-tien</span>
                <div class="m43-node-title" id="m43-veh-bundle-title">🚕 ${L('Vỏ Taxi', 'Taxi Body')} + 🚨 ${L('Còi Cảnh Sát', 'Police Siren')}</div>
                <div class="m43-node-actions">
                  <button type="button" class="m43-mini-btn split" id="m43-split-veh">✂️ Split</button>
                  <button type="button" class="m43-mini-btn merge" id="m43-merge-veh-bundle">🔀 Merge</button>
                </div>
              </div>

              <div class="m43-node" id="m43-node-pkg-bundle">
                <span class="m43-node-tag">feat/don-hang</span>
                <div class="m43-node-title" id="m43-pkg-bundle-title">📦 ${L('Thùng Giao Hàng', 'Delivery Box')} + 🐟 ${L('Cá Mắm Thối', 'Rotten Fish')}</div>
                <div class="m43-node-actions">
                  <button type="button" class="m43-mini-btn split" id="m43-split-pkg">✂️ Split</button>
                  <button type="button" class="m43-mini-btn merge" id="m43-merge-pkg-bundle">🔀 Merge</button>
                </div>
              </div>

              <div class="m43-node" id="m43-node-nitro">
                <span class="m43-node-tag">hotfix/nitro</span>
                <div class="m43-node-title">🔥 ${L('Tên Lửa Nitro', 'Nitro Rocket')}</div>
                <div class="m43-node-actions">
                  <button type="button" class="m43-mini-btn merge" id="m43-merge-nitro">🔀 Merge</button>
                </div>
              </div>
            </div>

            <!-- Cột 3: Nhánh con sau khi Split -->
            <div class="m43-col">
              <div class="m43-col-label">${L('3. Nhánh Sau Split', '3. Split Leaves')}</div>
              <div class="m43-node" id="m43-node-taxi" style="display:none;">
                <span class="m43-node-tag">split/taxi</span>
                <div class="m43-node-title">🚕 ${L('Vỏ Taxi Vàng', 'Yellow Taxi')}</div>
                <div class="m43-node-actions">
                  <button type="button" class="m43-mini-btn merge" id="m43-merge-taxi">🔀 Merge</button>
                </div>
              </div>
              <div class="m43-node" id="m43-node-police" style="display:none;">
                <span class="m43-node-tag">split/coi-hu</span>
                <div class="m43-node-title">🚨 ${L('Còi Cảnh Sát', 'Police Siren')}</div>
                <div class="m43-node-actions">
                  <button type="button" class="m43-mini-btn merge" id="m43-merge-police">🔀 Merge</button>
                </div>
              </div>

              <div class="m43-node" id="m43-node-delivery" style="display:none;">
                <span class="m43-node-tag">split/giao-hang</span>
                <div class="m43-node-title">📦 ${L('Thùng Giao Hàng', 'Delivery Box')}</div>
                <div class="m43-node-actions">
                  <button type="button" class="m43-mini-btn merge" id="m43-merge-delivery">🔀 Merge</button>
                </div>
              </div>
              <div class="m43-node" id="m43-node-fish" style="display:none;">
                <span class="m43-node-tag">split/ca-thoi</span>
                <div class="m43-node-title">🐟 ${L('Cá Mắm Thối', 'Rotten Fish')}</div>
                <div class="m43-node-actions">
                  <button type="button" class="m43-mini-btn merge" id="m43-merge-fish">🔀 Merge</button>
                </div>
              </div>

              <div id="m43-split-placeholder" style="text-align:center;color:#64748b;font-size:0.75rem;font-weight:800;padding:18px 8px;border:2px dashed #334155;border-radius:12px;">
                ${L('Bấm ✂️ Split ở cột 2 để tách các nhánh con ra!', 'Click ✂️ Split in column 2 to separate branches!')}
              </div>
            </div>

            <!-- Cột 4: HEAD Output -->
            <div class="m43-col">
              <div class="m43-col-label">${L('4. Kết Quả (HEAD)', '4. Output (HEAD)')}</div>
              <div class="m43-node is-head" id="m43-node-head">
                <span class="m43-node-tag">HEAD -> release</span>
                <div class="m43-node-title" id="m43-head-preview">🚗 ${L('Khung Xe Trống', 'Empty Chassis')}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="m43-modal-footer">
          <button type="button" id="m43-reset-btn" class="tk-btn">${L('↩️ Reset Tree', '↩️ Reset Tree')}</button>
          <button type="button" id="m43-deploy-btn" class="tk-btn tk-btn-primary">${L('🚀 Merge & Gọi Xe Tới Cổng!', '🚀 Merge & Summon Vehicle!')}</button>
        </div>
      </div>
    `;
    ctx.overlay(treeModalEl);

    const headBarEl = treeModalEl.querySelector('#m43-head-bar');
    const graphWrapEl = treeModalEl.querySelector('#m43-graph-wrap');
    const graphSvgEl = treeModalEl.querySelector('#m43-graph-svg');
    const headPreviewEl = treeModalEl.querySelector('#m43-head-preview');
    const splitPlaceholderEl = treeModalEl.querySelector('#m43-split-placeholder');

    const rootNodeEl = treeModalEl.querySelector('#m43-node-root');
    const vehBundleEl = treeModalEl.querySelector('#m43-node-veh-bundle');
    const pkgBundleEl = treeModalEl.querySelector('#m43-node-pkg-bundle');
    const nitroNodeEl = treeModalEl.querySelector('#m43-node-nitro');
    const taxiNodeEl = treeModalEl.querySelector('#m43-node-taxi');
    const policeNodeEl = treeModalEl.querySelector('#m43-node-police');
    const deliveryNodeEl = treeModalEl.querySelector('#m43-node-delivery');
    const fishNodeEl = treeModalEl.querySelector('#m43-node-fish');
    const headNodeEl = treeModalEl.querySelector('#m43-node-head');

    const splitVehBtn = treeModalEl.querySelector('#m43-split-veh');
    const splitPkgBtn = treeModalEl.querySelector('#m43-split-pkg');
    const mergeVehBundleBtn = treeModalEl.querySelector('#m43-merge-veh-bundle');
    const mergePkgBundleBtn = treeModalEl.querySelector('#m43-merge-pkg-bundle');
    const mergeNitroBtn = treeModalEl.querySelector('#m43-merge-nitro');
    const mergeTaxiBtn = treeModalEl.querySelector('#m43-merge-taxi');
    const mergePoliceBtn = treeModalEl.querySelector('#m43-merge-police');
    const mergeDeliveryBtn = treeModalEl.querySelector('#m43-merge-delivery');
    const mergeFishBtn = treeModalEl.querySelector('#m43-merge-fish');

    const getEffectiveParts = () => {
      const parts = new Set();
      if (merged.has('veh_bundle')) {
        parts.add('taxi');
        parts.add('police');
      }
      if (merged.has('pkg_bundle')) {
        parts.add('delivery');
        parts.add('fish');
      }
      ['taxi', 'police', 'delivery', 'fish', 'nitro'].forEach(k => {
        if (merged.has(k)) parts.add(k);
      });
      return parts;
    };

    const drawGraphEdges = () => {
      if (!modalOpen) return;
      const wRect = graphWrapEl.getBoundingClientRect();
      if (!wRect.width || !wRect.height) return;

      const anchor = (el, side) => {
        const r = el.getBoundingClientRect();
        return {
          x: (side === 'right' ? r.right : r.left) - wRect.left,
          y: r.top + r.height / 2 - wRect.top
        };
      };

      const curve = (a, b, color, width = 3, dashed = false) => {
        const dx = Math.max(26, Math.abs(b.x - a.x) * 0.45);
        const dash = dashed ? 'stroke-dasharray="6 4"' : '';
        return `<path d="M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${dash} />`;
      };

      const paths = [];
      const rootOut = anchor(rootNodeEl, 'right');
      const headIn = anchor(headNodeEl, 'left');

      // Root -> bundles/hotfix
      [vehBundleEl, pkgBundleEl, nitroNodeEl].forEach(el => {
        paths.push(curve(rootOut, anchor(el, 'left'), '#334155', 2.5));
      });

      // Split edges
      if (splitVeh) {
        const bOut = anchor(vehBundleEl, 'right');
        paths.push(curve(bOut, anchor(taxiNodeEl, 'left'), '#facc15', 2.5, true));
        paths.push(curve(bOut, anchor(policeNodeEl, 'left'), '#f87171', 2.5, true));
      }
      if (splitPkg) {
        const bOut = anchor(pkgBundleEl, 'right');
        paths.push(curve(bOut, anchor(deliveryNodeEl, 'left'), '#facc15', 2.5, true));
        paths.push(curve(bOut, anchor(fishNodeEl, 'left'), '#f87171', 2.5, true));
      }

      // Active merge edges into HEAD
      const mergeMap = [
        { key: 'veh_bundle', el: vehBundleEl, color: '#ef4444' },
        { key: 'pkg_bundle', el: pkgBundleEl, color: '#ef4444' },
        { key: 'nitro', el: nitroNodeEl, color: '#f97316' },
        { key: 'taxi', el: taxiNodeEl, color: '#4ade80' },
        { key: 'police', el: policeNodeEl, color: '#ef4444' },
        { key: 'delivery', el: deliveryNodeEl, color: '#4ade80' },
        { key: 'fish', el: fishNodeEl, color: '#ef4444' }
      ];
      let hasAnyMerge = false;
      mergeMap.forEach(({ key, el, color }) => {
        if (merged.has(key) && el.style.display !== 'none') {
          hasAnyMerge = true;
          paths.push(curve(anchor(el, 'right'), headIn, color, 3.5));
        }
      });
      if (!hasAnyMerge) {
        paths.push(curve(rootOut, headIn, '#475569', 2, true));
      }

      graphSvgEl.setAttribute('viewBox', `0 0 ${wRect.width} ${wRect.height}`);
      graphSvgEl.innerHTML = paths.join('');
    };

    const renderTreeUI = () => {
      splitPlaceholderEl.style.display = !splitVeh && !splitPkg ? 'block' : 'none';

      vehBundleEl.classList.toggle('is-split', splitVeh);
      splitVehBtn.style.display = splitVeh ? 'none' : 'inline-block';
      mergeVehBundleBtn.style.display = splitVeh ? 'none' : 'inline-block';
      taxiNodeEl.style.display = splitVeh ? 'flex' : 'none';
      policeNodeEl.style.display = splitVeh ? 'flex' : 'none';

      pkgBundleEl.classList.toggle('is-split', splitPkg);
      splitPkgBtn.style.display = splitPkg ? 'none' : 'inline-block';
      mergePkgBundleBtn.style.display = splitPkg ? 'none' : 'inline-block';
      deliveryNodeEl.style.display = splitPkg ? 'flex' : 'none';
      fishNodeEl.style.display = splitPkg ? 'flex' : 'none';

      const toggleMergeBtn = (nodeEl, btnEl, key) => {
        const on = merged.has(key);
        nodeEl.classList.toggle('is-merged', on);
        btnEl.classList.toggle('active', on);
        btnEl.textContent = on ? L('✖ Bỏ Merge', '✖ Unmerge') : '🔀 Merge';
      };

      toggleMergeBtn(vehBundleEl, mergeVehBundleBtn, 'veh_bundle');
      toggleMergeBtn(pkgBundleEl, mergePkgBundleBtn, 'pkg_bundle');
      toggleMergeBtn(nitroNodeEl, mergeNitroBtn, 'nitro');
      toggleMergeBtn(taxiNodeEl, mergeTaxiBtn, 'taxi');
      toggleMergeBtn(policeNodeEl, mergePoliceBtn, 'police');
      toggleMergeBtn(deliveryNodeEl, mergeDeliveryBtn, 'delivery');
      toggleMergeBtn(fishNodeEl, mergeFishBtn, 'fish');

      const parts = getEffectiveParts();
      const chips = [`<span class="m43-chip">🚗 ${L('Khung Xe', 'Chassis')}</span>`];
      if (parts.has('taxi')) chips.push(`<span class="m43-chip good">🚕 ${L('Vỏ Taxi', 'Taxi')}</span>`);
      if (parts.has('delivery')) chips.push(`<span class="m43-chip good">📦 ${L('Giao Hàng', 'Delivery')}</span>`);
      if (parts.has('police')) chips.push(`<span class="m43-chip warn">🚨 ${L('Còi Cảnh Sát', 'Police Siren')}</span>`);
      if (parts.has('fish')) chips.push(`<span class="m43-chip warn">🐟 ${L('Cá Thối', 'Rotten Fish')}</span>`);
      if (parts.has('nitro')) chips.push(`<span class="m43-chip warn">🔥 ${L('Nitro', 'Nitro')}</span>`);

      headBarEl.innerHTML = `<span style="color:#fde047;">HEAD:</span> ${chips.join('<span>+</span>')}`;

      if (parts.has('nitro')) {
        headPreviewEl.textContent = L('🔥 Xe Tên Lửa Nitro', '🔥 Nitro Rocket Car');
      } else if (parts.has('police')) {
        headPreviewEl.textContent = L('🚓 Xe Cảnh Sát Tuần Tra', '🚓 Police Patrol Car');
      } else if (parts.has('fish')) {
        headPreviewEl.textContent = L('🚛 Xe Chở Cá Thối', '🚛 Rotten Fish Truck');
      } else if (parts.has('taxi') && parts.has('delivery')) {
        headPreviewEl.textContent = L('🚕 Taxi Giao Hàng (Chuẩn!)', '🚕 Delivery Taxi (Ready!)');
      } else if (parts.has('taxi')) {
        headPreviewEl.textContent = L('🚕 Taxi Chở Khách Thường', '🚕 Passenger Taxi');
      } else if (parts.has('delivery')) {
        headPreviewEl.textContent = L('📦 Xe Ba Gác Chở Hàng', '📦 Cargo Cart');
      } else {
        headPreviewEl.textContent = L('🚗 Khung Xe Trống', '🚗 Empty Chassis');
      }

      requestAnimationFrame(drawGraphEdges);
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

      if (modalOpen) drawGraphEdges();
    };

    ctx.onCleanup(() => {
      treeModalEl.classList.remove('show');
      vehicleFgEl.style.display = 'none';
      prankBoxEl.style.display = 'none';
    });

    ctx.on(window, 'resize', syncOverlays);
    syncOverlays();

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC MODAL GIT TREE
    // ---------------------------------------------------------------------
    const openModal = () => {
      if (ctx.isFinished() || deployed) return;
      sfx.click();
      modalOpen = true;
      treeModalEl.classList.add('show');
      renderTreeUI();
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

    ctx.on(splitVehBtn, 'click', e => {
      e.stopPropagation();
      if (splitVeh) return;
      sfx.combine();
      splitVeh = true;
      merged.delete('veh_bundle');
      renderTreeUI();
    });

    ctx.on(splitPkgBtn, 'click', e => {
      e.stopPropagation();
      if (splitPkg) return;
      sfx.combine();
      splitPkg = true;
      merged.delete('pkg_bundle');
      renderTreeUI();
    });

    const bindMergeToggle = (btnEl, key) => {
      ctx.on(btnEl, 'click', e => {
        e.stopPropagation();
        sfx.blip();
        if (merged.has(key)) merged.delete(key);
        else merged.add(key);
        renderTreeUI();
      });
    };

    bindMergeToggle(mergeVehBundleBtn, 'veh_bundle');
    bindMergeToggle(mergePkgBundleBtn, 'pkg_bundle');
    bindMergeToggle(mergeNitroBtn, 'nitro');
    bindMergeToggle(mergeTaxiBtn, 'taxi');
    bindMergeToggle(mergePoliceBtn, 'police');
    bindMergeToggle(mergeDeliveryBtn, 'delivery');
    bindMergeToggle(mergeFishBtn, 'fish');

    ctx.on(treeModalEl.querySelector('#m43-reset-btn'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      splitVeh = false;
      splitPkg = false;
      merged.clear();
      renderTreeUI();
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
            L('Á!! ĐƠN HÀNG BẬT LÒ XO MẶT HỀ À?! THÈNG TÈO ĐÂU RỒI?! 😱🤡', 'ACK!! A JACK-IN-THE-BOX PRANK?! WHERE DID TÈO GO?! 😱🤡')
          );
          teo.say(L('Cảm ơn thầy đã ký nhận đơn hàng mở cổng nha!! Em vô lớp đây 🤡💨', 'Thanks for signing the gate-opening delivery, sir!! Heading to class 🤡💨'));
          await teo.moveTo({ left: '76%', duration: 1350 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(500);

          ctx.win(
            L('🌳 QUA MÀN 43!', '🌳 LEVEL 43 CLEARED!'),
            L(
              'Split sạch nhánh lỗi 🚨 Còi Cảnh Sát & 🐟 Cá Thối rồi Merge đúng 🚕 Taxi + 📦 Giao Hàng — lừa Thầy Hiệu Trưởng tự tay mở cổng ký nhận hộp hề lò xo 🤡📦',
              'Split away the buggy 🚨 Police Siren & 🐟 Rotten Fish branches and Merged 🚕 Taxi + 📦 Delivery—tricking The Principal into opening the gate for a prank parcel 🤡📦'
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
            L('Gắn nhánh 🔥 Tên Lửa Nitro làm xe bay tốc độ bàn thờ xuyên qua cổng luôn — không phanh kịp 🤡🚀', 'Merging 🔥 Nitro Rocket sent the vehicle blasting past the gate at Mach 5 🤡🚀')
          );
        } else if (kind === 'police') {
          police.setVisible(true);
          police.setMood('shock', L('Ai gọi xe 113 tới cổng trường gây rối trật tự vậy?! Tịch thu laptop!! 🚓🚨', 'Who summoned a 113 police cruiser to the school gate?! Laptop confiscated!! 🚓🚨'));
          teo.setMood('cry', L('Á em quên Split nhánh 🚨 Còi Cảnh Sát ra mất tiêu 😭', 'Oops I forgot to Split out 🚨 Police Siren 😭'));
          await ctx.wait(1100);
          ctx.lose(
            L('🚓 MERGE NHẦM CÒI CẢNH SÁT!', '🚓 MERGED THE POLICE SIREN!'),
            L('Chưa Split bỏ 🚨 Còi Cảnh Sát khỏi feat/phuong-tien mà đã Merge — triệu hồi thẳng Chú Công An tới hốt luôn 🤡🚓', 'Forgot to Split 🚨 Police Siren out of feat/phuong-tien before Merging—summoned Traffic Police straight to the gate 🤡🚓')
          );
        } else if (kind === 'fish_truck') {
          await ctx.shakeStage(320);
          principal.setMood('rage', L('ỌE!! XE CÁ MẮM THỐI Ở ĐÂU CHUI TỚI CỔNG TRƯỜNG VẬY?! ĐUỔI NGAY!! 🤢🤬', 'BLEH!! WHO ORDERED A ROTTEN FISH TRUCK TO THE GATE?! EXPELLED!! 🤢🤬'));
          teo.setMood('cry', L('Quên Split nhánh 🐟 Cá Mắm Thối ra rồi... thúi quá 😭🐟', 'Forgot to Split out 🐟 Rotten Fish... so stinky 😭🐟'));
          await ctx.wait(1100);
          ctx.lose(
            L('🐟 MERGE DÍNH CÁ MẮM THỐI!', '🐟 ROTTEN FISH MERGE CONFLICT!'),
            L('Chưa Split nhánh 🐟 Cá Mắm Thối ra khỏi feat/don-hang — xe bốc mùi hủy diệt làm Thầy nổi điên luôn 🤡🤢', 'Forgot to Split 🐟 Rotten Fish out of feat/don-hang—the toxic stench enraged The Principal 🤡🤢')
          );
        } else if (kind === 'plain_taxi') {
          principal.setMood('rage', L('Taxi chở khách thường không có hàng gì giao hết! Đi ra chỗ khác đậu!! 🚕📏', 'Regular passenger taxi with zero deliveries! Clear out of the gate!! 🚕📏'));
          teo.setMood('cry', L('Ủa quên Merge thêm 📦 Thùng Giao Hàng mất rồi 😭', 'Oops, forgot to Merge 📦 Delivery Box 😭'));
          await ctx.wait(1000);
          ctx.lose(
            L('🚕 THIẾU NHÁNH GIAO HÀNG!', '🚕 MISSING DELIVERY BRANCH!'),
            L('Mới Merge có 🚕 Vỏ Taxi thôi chứ thiếu 📦 Thùng Giao Hàng — không đủ đồ chơi khăm Thầy mở cổng 🤡', 'You Merged 🚕 Taxi without 📦 Delivery Box—nothing to trick The Principal into opening the gate 🤡')
          );
        } else if (kind === 'cart') {
          principal.setMood('rage', L('Xe ba gác cồng kềnh thế này không phải đơn giao hàng của thầy! Về nhà!! 📦📏', 'A bulky pushcart is NOT my delivery! Go home!! 📦📏'));
          teo.setMood('cry', L('Thiếu mất nhánh 🚕 Vỏ Taxi Vàng rồi 😭', 'Missing the 🚕 Yellow Taxi branch 😭'));
          await ctx.wait(1000);
          ctx.lose(
            L('📦 THIẾU NHÁNH TAXI!', '📦 MISSING TAXI BRANCH!'),
            L('Mới Merge 📦 Thùng Giao Hàng mà quên Merge 🚕 Vỏ Taxi Vàng — Thầy không cho đậu trước cổng đâu 🤡', 'Merged 📦 Delivery Box without 🚕 Yellow Taxi—rejected at the gate 🤡')
          );
        } else {
          principal.setMood('rage', L('Đẩy cái khung xe trống trơn tới cổng trường phá rối hả?! Cút ngay!! 📏', 'Pushing an empty metal frame to the school gate?! Get out!! 📏'));
          teo.setMood('cry', L('Chưa Merge nhánh nào đã bấm Deploy rồi 😭', 'Hit Deploy before Merging anything 😭'));
          await ctx.wait(1000);
          ctx.lose(
            L('⚠️ TREE TRỐNG RỖNG!', '⚠️ EMPTY MERGE TREE!'),
            L('Chưa Merge nhánh nào hết mà đã gọi xe — triệu hồi ra đúng cái khung sắt trống trơn 🤡', 'Deployed without Merging any branches—summoned a bare metal frame 🤡')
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
      L('Bấm vô 💻 Laptop trên bàn gỗ kia kìa, Tèo đang hack app giao hàng bằng Git Tree đó 🗿', 'Click the 💻 Laptop on that wooden desk—Tèo is hacking a delivery app with Git Trees 🗿'),
      L('Nhớ bấm ✂️ Split tách mấy nhánh dính 🚨 Còi Cảnh Sát với 🐟 Cá Thối ra trước khi Merge!', 'Remember to hit ✂️ Split to separate 🚨 Police Siren and 🐟 Rotten Fish before Merging!')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (ctx.isFinished() || deployed) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    teo.onClick(() => {
      if (ctx.isFinished() || deployed) return;
      teo.say(L('Bấm 💻 Laptop trên bàn gỗ cạnh mình để hack Git Tree, tách nhánh lỗi rồi Merge ra 🚕 Taxi Giao Hàng dụ Thầy mở cổng nhé!', 'Click the 💻 Laptop on the desk beside me to hack the Git Tree, split buggy branches, and merge a 🚕 Delivery Taxi!'));
    });

    ctx.scene.hotspot('#rules-board').onClick(() => {
      teo.say(L('Nội quy: "Đi trễ cấm vào — trừ trường hợp khẩn cấp hoặc nhận bưu kiện!"... quá ngon để lách luật 🤡📦', 'Rulebook: "No late entry—except emergencies or parcel deliveries!"... time to exploit this loophole 🤡📦'));
    });
  }
};
