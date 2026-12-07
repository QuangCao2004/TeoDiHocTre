import { showDebugInspectBox, spawnPoofBadge } from '../../shared/ui.js';

const DRIFT_ARROWS = [
  { angle: 0, icon: '➡️' },
  { angle: Math.PI / 4, icon: '↗️' },
  { angle: Math.PI / 2, icon: '⬆️' },
  { angle: (3 * Math.PI) / 4, icon: '↖️' },
  { angle: Math.PI, icon: '⬅️' },
  { angle: (-3 * Math.PI) / 4, icon: '↙️' },
  { angle: -Math.PI / 2, icon: '⬇️' },
  { angle: -Math.PI / 4, icon: '↘️' }
];

export const level63 = {
  id: 'level_63',
  styles: [new URL('./level63.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 63: Chuyến Xe Ngoại Khóa',
    en: 'Level 63: Missed the Field Trip'
  },
  hint: {
    vi: 'Xe buýt đi tỉnh hết rồi, chỉ còn mỗi Bác Bảo Vệ với ly trà đá... làm sao theo kịp đây?! 🚌💨',
    en: 'The buses all left for the trip—just the Guard and his iced tea left... how do we catch up?! 🚌💨'
  },
  hints: [
    {
      vi: 'Thầy Hiệu Trưởng đi tỉnh rồi nên không có ai để troll đâu! Lục Thùng Rác (#trash-can) lấy ⌨️ Phím F12, rồi xóa 2 thứ trên sân trường để triệu hồi Cáo Dev.',
      en: 'The Principal left too! Search the Trash Can (#trash-can) for the ⌨️ F12 Key, then delete 2 props on screen to summon Author Fox.'
    },
    {
      vi: 'Trong chiều không gian tím 0 & 1: Tèo bị drift đổi hướng liên tục! Chỉ được đụng trúng PORT :3000 màu xanh lá — né Cáo Dev, né PUT/PATCH/DELETE/CONNECT (thua ngay!), và tránh GET/HEAD/TRACE kẻo bị che kín màn hình!',
      en: 'In the purple 0 & 1 void: Tèo drifts in shifting directions! Touch ONLY the glowing green PORT :3000—dodge Author Fox, PUT/PATCH/DELETE/CONNECT (instant loss!), and GET/HEAD/TRACE (screen blockers!).'
    },
    {
      text: {
        vi: '1) Bấm Thùng Rác (#trash-can) nhặt ⌨️ Phím F12.\n2) Chọn ⌨️ Phím F12 xóa 2 món (Cổng trường, Bảng Nội Quy...) triệu hồi Cáo Dev.\n3) Trong Cyber Void, giữ ⬆️⬇️⬅️➡️ / WASD chống drift, né các HTTP Port bẫy và bay chạm PORT :3000!',
        en: '1) Click Trash Can (#trash-can) for ⌨️ F12 Key.\n2) Delete 2 props with ⌨️ F12 to summon Author Fox.\n3) Inside Cyber Void, fight the shifting drift with ⬆️⬇️⬅️➡️ / WASD, dodge trap HTTP ports, and touch PORT :3000!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.phase === 'cyber') {
          const postEl = ctx.stageEl.querySelector('.m63-http-port.is-win');
          if (postEl) {
            return [{ el: postEl, label: ctx.L('3️⃣ Chạm POST /api/tinh xanh lá!', '3️⃣ Hit green POST /api/tinh!') }];
          }
          return [{ el: '#m63-cyber-hud', label: ctx.L('3️⃣ Chờ & chạm POST xanh lá!', '3️⃣ Watch for green POST!') }];
        }
        if (s.phase === 'cutscene') {
          return [];
        }
        if (!inv.has('f12_key')) {
          return [{ el: '#trash-can', label: ctx.L('1️⃣ Lục thùng rác tìm đồ quậy!', '1️⃣ Search trash can!') }];
        }
        if (inv.getSelected()?.id !== 'f12_key') {
          return [{ selector: '.tk-inv-slot[data-item-id="f12_key"]', label: ctx.L('2️⃣ Chọn ⌨️ Phím F12', '2️⃣ Select ⌨️ F12 Key') }];
        }
        if (!s.deletedProps.has('gate')) {
          return [{ el: '#gate-doors', label: ctx.L('2️⃣ Xóa Cổng Trường bằng F12!', '2️⃣ Delete Gate with F12!') }];
        }
        return [{ el: '#rules-board', label: ctx.L('2️⃣ Xóa thêm Bảng Nội Quy!', '2️⃣ Delete Rules Board too!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Xe buýt chở cả trường đi ngoại khóa ở tỉnh từ 6h30 rồi... giờ còn mỗi bác với ly trà đá thôi 🗿',
        en: '... (Blank) School buses left for the province field trip at 6:30... just me and my iced tea left here 🗿'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'cry',
      speech: {
        vi: 'Á á ngủ quên tới 07:30, xe buýt trường đi tỉnh bỏ tui lại luôn rồi!! Làm sao dịch chuyển theo kịp bây giờ?! 😭🚌',
        en: 'Nooo I overslept till 07:30 and missed the field trip buses!! How do I teleport there now?! 😭🚌'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const guard = ctx.actor('guard');

    let phase = 'gate'; // 'gate' | 'cutscene' | 'cyber' | 'ended'
    let pickedF12 = false;
    let tamperCount = 0;
    const deletedProps = new Set();

    ctx.state.getHintState = () => ({
      phase,
      deletedProps
    });

    // Hiện ly trà đá của Bác Bảo Vệ!
    ctx.scene.setState('gateOpen', false);
    ctx.scene.setState('icedTeaVisible', true);
    hud.setBadge(L('⏰ 07:30 (TRỄ XE!)', '⏰ 07:30 (MISSED BUS!)'), {
      variant: 'danger',
      date: L('Thứ 6, 08/05/20XX • Ngoại khóa', 'Fri, 08/05/20XX • Field Trip')
    });

    const authorFox = ctx.spawn('author_fox', {
      left: '66%',
      bottom: '12%',
      zIndex: 14,
      mood: 'caught',
      speech: ''
    });
    authorFox.setVisible(false);

    ctx.onCleanup(() => {
      stageEl.classList.remove('m63-warping', 'm63-cyber-mode');
      teo.el.classList.remove('is-tilt-left', 'is-tilt-right', 'is-port-suck', 'is-corrupted', 'is-proxied');
    });

    // ---------------------------------------------------------------------
    // OVERLAYS CHO CHIỀU KHÔNG GIAN TÍM 0 & 1
    // ---------------------------------------------------------------------
    const httpLayerEl = document.createElement('div');
    httpLayerEl.id = 'm63-http-layer';
    ctx.overlay(httpLayerEl);

    const blockerLayerEl = document.createElement('div');
    blockerLayerEl.id = 'm63-blocker-layer';
    ctx.overlay(blockerLayerEl);

    const cyberHudEl = document.createElement('div');
    cyberHudEl.id = 'm63-cyber-hud';
    cyberHudEl.innerHTML = `
      <div class="m63-hud-info">
        <div class="m63-hud-title">${L('💜 LÕI BACKEND (0 & 1)', '💜 BACKEND VOID (0 & 1)')}</div>
        <div class="m63-hud-drift" id="m63-hud-drift">💨 Drift: ➡️</div>
        <div class="m63-hud-sub" id="m63-hud-sub">${L('Chạm POST xanh lá! Né PUT/PATCH/DELETE/CONNECT!', 'Hit green POST! Dodge PUT/PATCH/DELETE/CONNECT!')}</div>
      </div>
      <div class="m63-dpad-grid">
        <button type="button" class="m63-pad-btn m63-pad-up" data-dir="up" aria-label="${L('Bay lên', 'Move up')}">⬆️</button>
        <button type="button" class="m63-pad-btn m63-pad-left" data-dir="left" aria-label="${L('Sang trái', 'Move left')}">⬅️</button>
        <button type="button" class="m63-pad-btn m63-pad-down" data-dir="down" aria-label="${L('Bay xuống', 'Move down')}">⬇️</button>
        <button type="button" class="m63-pad-btn m63-pad-right" data-dir="right" aria-label="${L('Sang phải', 'Move right')}">➡️</button>
      </div>
    `;
    ctx.overlay(cyberHudEl);
    const hudDriftEl = cyberHudEl.querySelector('#m63-hud-drift');
    const hudSubEl = cyberHudEl.querySelector('#m63-hud-sub');

    // ---------------------------------------------------------------------
    // CÁC LOẠI HTTP PORT BAY NGANG & HIỆU ỨNG CẢN MÀN HÌNH / THUA
    // ---------------------------------------------------------------------
    const HTTP_SPECS = [
      { method: 'POST', sub: '/api/tinh :3000', kind: 'win' },
      { method: 'GET', sub: '/cache-rac', kind: 'blocker' },
      { method: 'HEAD', sub: '/headers', kind: 'blocker' },
      { method: 'TRACE', sub: '/debug', kind: 'blocker' },
      { method: 'OPTIONS', sub: 'CORS preflight', kind: 'options' },
      { method: 'PUT', sub: '/teo', kind: 'lethal' },
      { method: 'PATCH', sub: '/teo', kind: 'lethal' },
      { method: 'DELETE', sub: '/api/teo', kind: 'lethal' },
      { method: 'CONNECT', sub: 'proxy:443', kind: 'lethal' }
    ];
    const TRAP_HTTP_SPECS = HTTP_SPECS.filter(s => s.kind !== 'win');
    const POST_SPEC = HTTP_SPECS[0];

    const spawnScreenBlocker = method => {
      const card = document.createElement('div');
      const leftPct = 10 + Math.random() * 40;
      const topPct = 14 + Math.random() * 44;
      card.style.left = `${leftPct.toFixed(1)}%`;
      card.style.top = `${topPct.toFixed(1)}%`;

      if (method === 'GET') {
        card.className = 'm63-screen-blocker is-get';
        card.innerHTML = `
          <div class="m63-blocker-head">📦 200 OK • GET /cache-rac.json</div>
          <div class="m63-blocker-body">{
  "trash": "01010101010101010101",
  "note": "${L('Đọc đống JSON này che hết màn hình chơi nè 🤡', 'Have fun reading this huge JSON blocking your screen 🤡')}",
  "bus_status": "LEFT_WITHOUT_TEO",
  "loading_more_junk": "████████████ 99%"
}</div>
        `;
      } else if (method === 'HEAD') {
        card.className = 'm63-screen-blocker is-head';
        card.innerHTML = `
          <div class="m63-blocker-head">📋 HTTP/1.1 200 OK • HEAD /headers</div>
          <div class="m63-blocker-body">Server: Cao-Dev-Engine/2.0
X-Powered-By: Tra-Da-Bao-Ve
X-Teo-Rank: Dong-Doan-3AM
Content-Length: 999999999
X-Troll-Level: MAX_BLINDNESS 🤡</div>
        `;
      } else {
        card.className = 'm63-screen-blocker is-trace';
        card.innerHTML = `
          <div class="m63-blocker-head">🔍 TRACE /debug HTTP/1.1 • ECHO!</div>
          <div class="m63-blocker-body">TRACE /teo HTTP/1.1
Host: school-void.local
X-Security-Alert: ${L('CÁO DEV ĐANG NHÌN BẠN CHỬI!! 🦊🤬', 'AUTHOR FOX IS ROASTING YOUR SECURITY!! 🦊🤬')}
Via: 1.1 che-man-hinh-tiep 🤡</div>
        `;
      }

      blockerLayerEl.appendChild(card);
      ctx.run(async () => {
        await ctx.wait(3200);
        card.remove();
      });
    };

    // ---------------------------------------------------------------------
    // PHASE 2: CHIỀU KHÔNG GIAN TÍM 0 & 1 (SIDE-VIEW + DRIFT + HTTP CHAOS)
    // ---------------------------------------------------------------------
    const startCyberDimension = () => {
      phase = 'cyber';
      inventory.clearSelection();
      inventory.setVisible(false);

      stageEl.classList.remove('m63-warping');
      void stageEl.offsetWidth;
      stageEl.classList.add('m63-warping', 'm63-cyber-mode');

      ctx.setScene('cyber_void');
      guard.setVisible(false);
      teo.setVisible(true);
      authorFox.setVisible(true);

      hud.setBadge(L('💜 0101 • BACKEND VOID', '💜 0101 • BACKEND VOID'), {
        variant: 'info',
        date: L('localhost:3000', 'localhost:3000')
      });

      httpLayerEl.style.display = 'block';
      cyberHudEl.classList.add('show');

      let teoX = 12; // % left
      let teoY = 24; // % bottom
      let foxCenterX = 50;
      let foxCenterY = 40;

      // Drift liên tục & đổi hướng liên tục
      let driftIdx = 1;
      let driftTimer = 2.4;
      const driftSpeed = 16.5; // %/s

      const syncDriftHud = () => {
        const d = DRIFT_ARROWS[driftIdx];
        hudDriftEl.textContent = `💨 Drift: ${d.icon}`;
      };
      syncDriftHud();

      let velKnockX = 0;
      let velKnockY = 0;
      let foxHitCooldown = 0;
      let foxBanterTimer = 2.6;
      let banterIdx = 0;

      const foxBanters = [
        L('01001101... gió Backend thổi lệch hướng rồi kìa!! 🦊🌀', '01001101... backend drift just shifted!! 🦊🌀'),
        L('Né PUT / PATCH / DELETE / CONNECT ra nha cưng!! 💀', 'Dodge PUT / PATCH / DELETE / CONNECT, kiddo!! 💀'),
        L('Đụng GET / HEAD / TRACE là che mù mắt ráng chịu 🤡', 'Bump GET / HEAD / TRACE and enjoy reading walls of text 🤡'),
        L('Quay đều quay đều... canh mà đụng trúng POST xanh lá đi!! 🦊🔌', 'Spin to win... catch that glowing green POST!! 🦊🔌')
      ];

      teo.setPos({ left: `${teoX}%`, bottom: `${teoY}%`, zIndex: 12 });
      teo.setMood(
        'panic',
        L('Á á toàn 0 với 1 tím lịm, lại còn bị drift trôi lung tung nữa!! Bay đụng POST /api/tinh màu xanh lá mau!! 💜🔌', 'Whoa purple 0s and 1s, AND shifting drift!! Catch the green POST /api/tinh!! 💜🔌')
      );
      authorFox.setMood('smug', L('Chào mừng tới Backend!! Quay đều quay đều 🦊🌀', 'Welcome to the Backend!! Spin to win 🦊🌀'));

      // Quản lý HTTP ports bay ngang màn hình (bao gồm cả POST xanh lá bay chậm hơn)
      const flyingPorts = [];
      let httpSpawnTimer = 0.7;
      let postCooldownTimer = 0.4;

      const spawnHttpPort = (forceSpec = null) => {
        const hasWinPort = flyingPorts.some(p => p.kind === 'win');
        const spec =
          forceSpec ||
          (!hasWinPort && postCooldownTimer <= 0
            ? POST_SPEC
            : TRAP_HTTP_SPECS[Math.floor(Math.random() * TRAP_HTTP_SPECS.length)]);
        const dir = Math.random() < 0.5 ? 1 : -1;
        const x = dir > 0 ? -10 : 110;
        const y = spec.kind === 'win' ? 18 + Math.random() * 44 : 14 + Math.random() * 54;
        // POST bay chậm rãi để dễ canh hơn mấy port bẫy
        const speed = spec.kind === 'win' ? 11 + Math.random() * 3.5 : 22 + Math.random() * 14;

        if (spec.kind === 'win') {
          postCooldownTimer = 2.0;
        }

        const kindClass =
          spec.kind === 'win'
            ? 'is-win'
            : spec.kind === 'lethal'
              ? 'is-lethal'
              : spec.kind === 'options'
                ? 'is-options'
                : 'is-blocker';
        const el = document.createElement('div');
        el.className = `m63-http-port ${kindClass}`;
        el.innerHTML = `
          <span class="m63-http-method">${spec.kind === 'win' ? '🔌 ' : ''}${spec.method}</span>
          <span class="m63-http-sub">${spec.sub}</span>
        `;
        el.style.left = `${x}%`;
        el.style.bottom = `${y}%`;
        httpLayerEl.appendChild(el);

        flyingPorts.push({ ...spec, dir, x, y, speed, el, hit: false });
      };

      // Spawn sẵn 1 POST bay chậm bên phải & 1 port bẫy bên trái
      spawnHttpPort(POST_SPEC);
      flyingPorts[0].x = 76;
      flyingPorts[0].dir = -1;
      spawnHttpPort(TRAP_HTTP_SPECS[0]);
      flyingPorts[1].x = 34;

      const keysDown = new Set();
      const cyberAbort = new AbortController();
      const { signal } = cyberAbort;
      ctx.onCleanup(() => {
        cyberAbort.abort();
        httpLayerEl.innerHTML = '';
        blockerLayerEl.innerHTML = '';
      });

      const dirMap = {
        ArrowUp: 'up', w: 'up', W: 'up',
        ArrowDown: 'down', s: 'down', S: 'down',
        ArrowLeft: 'left', a: 'left', A: 'left',
        ArrowRight: 'right', d: 'right', D: 'right'
      };

      window.addEventListener(
        'keydown',
        e => {
          if (phase !== 'cyber' || ctx.isFinished()) return;
          const dir = dirMap[e.key];
          if (dir) {
            e.preventDefault();
            keysDown.add(dir);
          }
        },
        { signal }
      );
      window.addEventListener(
        'keyup',
        e => {
          const dir = dirMap[e.key];
          if (dir) keysDown.delete(dir);
        },
        { signal }
      );

      cyberHudEl.querySelectorAll('.m63-pad-btn').forEach(btn => {
        const dir = btn.dataset.dir;
        const press = e => {
          e.preventDefault();
          e.stopPropagation();
          keysDown.add(dir);
        };
        const release = () => keysDown.delete(dir);
        btn.addEventListener('pointerdown', press, { signal });
        btn.addEventListener('pointerup', release, { signal });
        btn.addEventListener('pointercancel', release, { signal });
        btn.addEventListener('pointerleave', release, { signal });
      });

      let rafId = null;
      ctx.onCleanup(() => {
        if (rafId !== null) cancelAnimationFrame(rafId);
      });

      const triggerHttpLose = (method, teoCenterX, teoCenterY) => {
        phase = 'ended';
        ctx.finish();
        cyberAbort.abort();
        cyberHudEl.classList.remove('show');
        sfx.zap();
        ctx.shakeStage(360);

        if (method === 'PUT' || method === 'PATCH') {
          teo.el.classList.add('is-corrupted');
          authorFox.setMood(
            'caught',
            L(`Ôi thôi!! ${method} /teo ghi đè sai schema làm Tèo thành undefined luôn rồi!! 🦊💥`, `Oops!! ${method} /teo overwrote the wrong schema and corrupted Tèo!! 🦊💥`),
            { autoHide: false }
          );
          teo.setMood('cry', L('LỖI 422!! NGƯỜI EM BỊ MÉO XẸO THÀNH NaN RỒI!! 😵‍💫', '422 ERROR!! MY BODY MUTATED INTO NaN!! 😵‍💫'));
          ctx.run(async () => {
            await ctx.wait(750);
            ctx.lose(
              L(`🛠️ ${method} HỎNG SCHEMA TÈO!`, `🛠️ ${method} CORRUPTED TÈO!`),
              L(
                `Đụng trúng ${method} /teo — Backend sửa nhầm cấu trúc dữ liệu khiến Tèo biến dạng bay màu khỏi hệ thống luôn 🤡💥`,
                `Hit ${method} /teo—Backend patched the wrong fields and corrupted Tèo out of existence 🤡💥`
              )
            );
          });
          return;
        }

        if (method === 'DELETE') {
          const box = showDebugInspectBox(ctx, { targetEl: teo.el, tagHtml: 'DELETE /api/teo' });
          authorFox.setMood(
            'smug',
            L('200 OK!! DELETE /api/teo thành công — xóa sổ Tèo khỏi database!! 🦊🗑️', '200 OK!! DELETE /api/teo succeeded—wiped Tèo from the database!! 🦊🗑️'),
            { autoHide: false }
          );
          teo.setMood('panic', L('Á Á ĐANG BỊ XÓA KHỎI DATABASE!! 💨😭', 'AAAH BEING DELETED FROM THE DB!! 💨😭'));
          ctx.run(async () => {
            await ctx.wait(220);
            box.triggerDelete();
            spawnPoofBadge(ctx, { inspectBox: box, text: '💨 DELETED!' });
            await teo.fadeOut(320);
            box.el.remove();
            await ctx.wait(320);
            ctx.lose(
              L('🗑️ DELETE: BAY MÀU KHỎI DATA!', '🗑️ DELETE: WIPED FROM DATA!'),
              L(
                'Đụng trúng DELETE /api/teo — không còn bản ghi nào tên Tèo trong database trường nữa luôn 🤡🗑️',
                'Touched DELETE /api/teo—not a single Tèo record remains in the school database 🤡🗑️'
              )
            );
          });
          return;
        }

        // CONNECT -> Proxy tunnel bắn Tèo bay mất dạng!
        teo.el.classList.add('is-proxied');
        authorFox.setMood(
          'smug',
          L('CONNECT tunnel:443!! Proxy tưởng Tèo là gói tin nên bắn qua server khác luôn rồi!! 🦊🌐', 'CONNECT tunnel:443!! Proxy mistook Tèo for a packet and forwarded him away!! 🦊🌐'),
          { autoHide: false }
        );
        teo.setMood('cry', L('Á Á BỊ PROXY TUNNEL BẮN RA NGOÀI TRÁI ĐẤT RỒI!! 🌐🚀', 'AAAH PROXY-TUNNELLED ACROSS THE PLANET!! 🌐🚀'));
        ctx.run(async () => {
          const exitLeft = teoCenterX > 50 ? '-28%' : '122%';
          await teo.moveTo({ left: exitLeft, bottom: '115%', duration: 560, easing: 'ease-in' });
          ctx.lose(
            L('🔀 CONNECT: PROXY TUNNEL BAY MÀU!', '🔀 CONNECT: PROXY-TUNNELLED!'),
            L(
              'Đụng trúng CONNECT proxy:443 — Proxy tunnel gói Tèo thành packet bắn thẳng sang server châu Âu luôn rồi 🤡🌐',
              'Hit CONNECT proxy:443—the proxy encapsulated Tèo as a packet and blasted him to a European server 🤡🌐'
            )
          );
        });
      };

      ctx.run(
        () =>
          new Promise(resolve => {
            let lastTs = performance.now();
            let elapsed = 0;
            signal.addEventListener('abort', () => resolve(), { once: true });

            const tick = now => {
              if (phase !== 'cyber' || ctx.isFinished() || signal.aborted) {
                resolve();
                return;
              }

              const dt = Math.min(0.05, (now - lastTs) / 1000);
              lastTs = now;
              elapsed += dt;

              // 1. Đổi chiều Drift liên tục mỗi 2.2 - 3.0s
              driftTimer -= dt;
              if (driftTimer <= 0) {
                driftTimer = 2.2 + Math.random() * 0.8;
                const nextIdx = (driftIdx + 1 + Math.floor(Math.random() * (DRIFT_ARROWS.length - 1))) % DRIFT_ARROWS.length;
                driftIdx = nextIdx;
                syncDriftHud();
                sfx.blip();
              }

              const driftAngle = DRIFT_ARROWS[driftIdx].angle;
              const driftVx = Math.cos(driftAngle) * driftSpeed;
              const driftVy = Math.sin(driftAngle) * driftSpeed;

              // 2. Di chuyển Tèo (manual thruster + continuous shifting drift)
              let dx = 0;
              let dy = 0;
              if (keysDown.has('left')) dx -= 1;
              if (keysDown.has('right')) dx += 1;
              if (keysDown.has('up')) dy += 1;
              if (keysDown.has('down')) dy -= 1;
              if (dx !== 0 && dy !== 0) {
                const inv = 1 / Math.SQRT2;
                dx *= inv;
                dy *= inv;
              }

              const manualSpeed = 46;
              teoX = Math.max(3, Math.min(87, teoX + (dx * manualSpeed + driftVx + velKnockX) * dt));
              teoY = Math.max(7, Math.min(68, teoY + (dy * manualSpeed + driftVy + velKnockY) * dt));

              velKnockX *= Math.pow(0.02, dt);
              velKnockY *= Math.pow(0.02, dt);

              teo.el.classList.toggle('is-tilt-left', dx < 0);
              teo.el.classList.toggle('is-tilt-right', dx > 0);
              teo.setPos({ left: `${teoX.toFixed(2)}%`, bottom: `${teoY.toFixed(2)}%`, zIndex: 12 });

              // 3. Cáo Dev quay vòng vòng & lượn số 8
              foxCenterX = 50 + Math.sin(elapsed * 1.45) * 20;
              foxCenterY = 40 + Math.sin(elapsed * 2.9) * 18;
              authorFox.setPos({
                left: `${(foxCenterX - 7.5).toFixed(2)}%`,
                bottom: `${(foxCenterY - 15).toFixed(2)}%`,
                zIndex: 14
              });

              foxBanterTimer -= dt;
              if (foxBanterTimer <= 0) {
                foxBanterTimer = 3.2;
                authorFox.say(foxBanters[banterIdx % foxBanters.length], { silent: true });
                banterIdx++;
              }

              // 4. Spawn & thổi các HTTP Port (kể cả POST xanh lá) bay ngang màn hình
              if (postCooldownTimer > 0) postCooldownTimer -= dt;
              httpSpawnTimer -= dt;
              if (httpSpawnTimer <= 0 && flyingPorts.length < 5) {
                spawnHttpPort();
                httpSpawnTimer = 1.05 + Math.random() * 0.6;
              }

              const teoCenterX = teoX + 5.5;
              const teoCenterY = teoY + 11;

              for (let i = flyingPorts.length - 1; i >= 0; i--) {
                const hp = flyingPorts[i];
                hp.x += hp.dir * hp.speed * dt;
                hp.el.style.left = `${hp.x.toFixed(2)}%`;

                if (!hp.hit) {
                  const hitRadius = hp.kind === 'win' ? 9.0 : 8.2;
                  const dHttp = Math.hypot(teoCenterX - hp.x, (teoCenterY - hp.y) * 0.72);
                  if (dHttp < hitRadius) {
                    hp.hit = true;
                    if (hp.kind === 'win') {
                      const winX = hp.x;
                      const winY = hp.y;
                      phase = 'ended';
                      ctx.finish();
                      cyberAbort.abort();
                      cyberHudEl.classList.remove('show');
                      blockerLayerEl.innerHTML = '';
                      sfx.win();

                      authorFox.setMood(
                        'caught',
                        L('200 OK!! POST /api/tinh THÀNH CÔNG — DEPLOY TÈO TỚI TỈNH LUÔN!! 🦊🚀', '200 OK!! POST /api/tinh SUCCEEDED—DEPLOYING TÈO TO THE TRIP!! 🦊🚀'),
                        { autoHide: false }
                      );
                      teo.el.classList.remove('is-tilt-left', 'is-tilt-right');
                      teo.el.classList.add('is-port-suck');
                      teo.setMood('troll', L('DỊCH CHUYỂN THÀNH CÔNG!! TỚI TỈNH RỒI!! 💜🤡🚀', 'TELEPORT SUCCESS!! SEE YA AT THE TRIP!! 💜🤡🚀'));

                      ctx.run(async () => {
                        await teo.moveTo({
                          left: `${Math.max(4, Math.min(86, winX - 5.5)).toFixed(1)}%`,
                          bottom: `${Math.max(6, Math.min(68, winY - 11)).toFixed(1)}%`,
                          duration: 420
                        });
                        await teo.fadeOut(380);
                        ctx.win(
                          L('🚀 200 OK: POST /api/tinh THÀNH CÔNG!', '🚀 200 OK: POST /api/tinh SUCCEEDED!'),
                          L(
                            'Chống chọi giữa cơn bão Drift, né sạch PUT/PATCH/DELETE/CONNECT và hàng tá GET/HEAD/TRACE che màn hình để bắt trúng POST /api/tinh — Tèo đáp thẳng tới khu ngoại khóa kịp giờ luôn! 🦊💜🤡',
                            'Fought the shifting drift, dodged PUT/PATCH/DELETE/CONNECT and screen-blocking GET/HEAD/TRACE spam to catch POST /api/tinh—Tèo warped straight to the field trip! 🦊💜🤡'
                          )
                        );
                      });
                      resolve();
                      return;
                    }

                    if (hp.kind === 'lethal') {
                      hp.el.remove();
                      flyingPorts.splice(i, 1);
                      triggerHttpLose(hp.method, teoCenterX, teoCenterY);
                      resolve();
                      return;
                    }

                    if (hp.kind === 'options') {
                      sfx.combine();
                      blockerLayerEl.innerHTML = '';
                      driftIdx = (driftIdx + 1 + Math.floor(Math.random() * (DRIFT_ARROWS.length - 1))) % DRIFT_ARROWS.length;
                      driftTimer = 2.4;
                      syncDriftHud();
                      authorFox.setMood(
                        'smug',
                        L(
                          'OPTIONS 204 (CORS Preflight)! Allow: GET, POST, PUT, DELETE... tự chọn cổng mà đụng nha cưng!! 🦊💜',
                          'OPTIONS 204 (CORS Preflight)! Allow: GET, POST, PUT, DELETE... pick your poison!! 🦊💜'
                        )
                      );
                      hudSubEl.textContent = L(
                        '💜 OPTIONS 204: Dọn sạch màn hình & đổi gió Drift — tự chọn đường nhé 🤡',
                        '💜 OPTIONS 204: Cleared screen blockers & shifted Drift—your choice 🤡'
                      );
                      hp.el.remove();
                      flyingPorts.splice(i, 1);
                      if (flyingPorts.length < 4) {
                        spawnHttpPort(TRAP_HTTP_SPECS[Math.floor(Math.random() * TRAP_HTTP_SPECS.length)]);
                      }
                      continue;
                    }

                    // Blocker: GET / HEAD / TRACE
                    sfx.clock();
                    spawnScreenBlocker(hp.method);
                    if (hp.method === 'TRACE') {
                      authorFox.setMood(
                        'rage',
                        L(
                          'Ê!! ĐỨA NÀO BẬT HTTP TRACE VẬY?! LỖ HỔNG BẢO MẬT XST CƠ BẢN THẾ MÀ CŨNG ĐỤNG VÀO À ĐỒ GÀ!! 🦊🤬',
                          'HEY!! WHO LEFT HTTP TRACE ENABLED?! BASIC XST VULNERABILITY—WHAT A NOOB!! 🦊🤬'
                        )
                      );
                      hudSubEl.textContent = L('🤬 Cáo Dev đang chửi um sùm vì bạn đụng TRACE!!', '🤬 Author Fox is roasting you for hitting TRACE!!');
                    } else {
                      hudSubEl.textContent = L(
                        `📦 Đụng ${hp.method}! Cản hết màn hình rồi — né để canh POST xanh lá!`,
                        `📦 Hit ${hp.method}! Screen blocked—keep looking for green POST!`
                      );
                    }
                    hp.el.remove();
                    flyingPorts.splice(i, 1);
                    continue;
                  }
                }

                if (hp.x < -16 || hp.x > 116) {
                  hp.el.remove();
                  flyingPorts.splice(i, 1);
                }
              }

              if (foxHitCooldown > 0) foxHitCooldown -= dt;

              // 5. Đụng Cáo Dev đang quay vòng vòng -> văng ra nhẹ
              const distFox = Math.hypot(teoCenterX - foxCenterX, (teoCenterY - foxCenterY) * 0.72);
              if (distFox < 11.5 && foxHitCooldown <= 0) {
                foxHitCooldown = 0.85;
                sfx.zap();
                ctx.shakeStage(160);
                const angle = Math.atan2(teoCenterY - foxCenterY, teoCenterX - foxCenterX);
                velKnockX = Math.cos(angle) * 78;
                velKnockY = Math.sin(angle) * 78;
                authorFox.setMood('rage', L('500 INTERNAL ERROR!! Né tui ra, canh POST xanh lá kìa!! 🦊🌀', '500 INTERNAL ERROR!! Dodge me and catch green POST!! 🦊🌀'));
              }

              rafId = requestAnimationFrame(tick);
            };

            rafId = requestAnimationFrame(tick);
          })
      );
    };

    // ---------------------------------------------------------------------
    // PHASE 1: CỔNG TRƯỜNG VẮNG TANH -> QUẬY F12 TRIỆU HỒI CÁO DEV
    // ---------------------------------------------------------------------
    const summonAuthorFox = () => {
      if (phase !== 'gate' || ctx.isFinished()) return;
      phase = 'cutscene';
      ctx.run(async () => {
        sfx.zap();
        ctx.shakeStage(320);
        authorFox.setVisible(true);
        authorFox.setMood(
          'caught',
          L(
            'Á À!! BẮT QUẢ TANG DÙNG F12 XÓA DOM PHÁ GAME CỦA TUI NHA TÈO!! 🦊🚨',
            'AHA!! CAUGHT YOU USING F12 TO DELETE DOM ELEMENTS IN MY GAME, TÈO!! 🦊🚨'
          ),
          { autoHide: false }
        );
        await ctx.wait(1700);

        teo.setMood(
          'cry',
          L(
            'Huhu Cáo Dev ơi!! Xe buýt trường đi ngoại khóa ở tỉnh bỏ em ở lại một mình với Bác Bảo Vệ vô tri nè!! Dịch chuyển em đi theo với!! 😭🚌',
            'Boohoo Author Fox!! The school buses left for the field trip and stranded me here with the deadpan Guard!! Teleport me there!! 😭🚌'
          ),
          { autoHide: false }
        );
        await ctx.wait(2200);

        authorFox.setMood(
          'smug',
          L(
            'Nghe cũng thảm thiệt... thôi được rồi 🤡 Vào chiều không gian Backend 0 & 1 của tui mà tự đụng trúng PORT :3000 dịch chuyển đi tỉnh nha!! 🦊💜',
            'Alright that actually sounds pretty sad 🤡 Hop into my 0 & 1 Backend void and touch PORT :3000 to teleport yourself!! 🦊💜'
          ),
          { autoHide: false }
        );
        await ctx.wait(1800);

        sfx.combine();
        inventory.remove('f12_key');
        startCyberDimension();
      });
    };

    const tamperProp = (propKey, targetSelector, labelTag, onDeleted) => {
      if (phase !== 'gate' || ctx.isFinished()) return false;
      if (deletedProps.has(propKey)) {
        teo.say(L('Cái này xóa mất tiêu rồi, quậy chỗ khác thử coi! 🤡', 'Already deleted this one—mess with something else! 🤡'));
        return false;
      }
      deletedProps.add(propKey);
      tamperCount += 1;
      const shouldSummon = tamperCount >= 2;
      if (shouldSummon) {
        phase = 'cutscene';
      }

      const targetEl = ctx.scene.hotspot(targetSelector).el;
      const box = showDebugInspectBox(ctx, { targetEl, tagHtml: labelTag });
      sfx.zap();
      ctx.shakeStage(180);

      ctx.run(async () => {
        await ctx.wait(220);
        box.triggerDelete();
        spawnPoofBadge(ctx, { inspectBox: box, text: '💨 DELETED!' });
        onDeleted?.();
        await ctx.wait(320);
        box.el.remove();

        if (shouldSummon) {
          phase = 'gate';
          summonAuthorFox();
        } else {
          teo.setMood(
            'troll',
            L(
              'Ối giời ơi xóa DOM thiệt luôn kìa!! Quậy thêm 1 món nữa cho Cáo Dev tức mình chui ra liền!! 🤡⌨️',
              'Whoa I actually deleted it from the DOM!! Delete 1 more thing so Author Fox pops out!! 🤡⌨️'
            )
          );
        }
      });
      return false;
    };

    const s = ctx.scene;

    guard.onClick(
      () => {
        if (phase !== 'gate' || ctx.isFinished()) return;
        guard.say(
          pickedF12
            ? L('... (Vô tri) Cầm nút F12 quậy banh cái cổng xem Cáo Tác Giả có ra không cháu 🗿🦊', '... (Blank) Go wreck the gate with that F12 key and see if Author Fox shows up 🗿🦊')
            : L('... (Vô tri) Xe đi tỉnh hết rồi... bác mới thấy ai vứt cái nút F12 trong thùng rác đó 🗿', '... (Blank) Buses all left... saw someone toss an F12 key in the trash can 🗿')
        );
      },
      { allowWithItem: true }
    );

    s.hotspot('#iced-tea').onClick(
      () => {
        if (phase !== 'gate' || ctx.isFinished()) return;
        sfx.click();
        guard.say(L('... (Vô tri) Trà đá của bác, nay không có Thầy Hiệu Trưởng để troll đâu cháu 🗿🧋', '... (Blank) My iced tea—the Principal isn’t even here to prank today 🗿🧋'));
      },
      { allowWithItem: true }
    );

    s.hotspot('#iced-tea').onUse(
      'f12_key',
      () => {
        if (phase !== 'gate' || ctx.isFinished()) return false;
        sfx.click();
        guard.say(L('... (Vô tri) Đừng có Inspect Element ly trà đá của bác nha cháu 🗿🧋', '... (Blank) Don’t Inspect Element my iced tea, kiddo 🗿🧋'));
        return false;
      },
      { consume: false }
    );

    s.hotspot('#trash-can').onClick(
      () => {
        if (phase !== 'gate' || ctx.isFinished()) return;
        if (pickedF12) {
          teo.say(L('Thùng rác hết đồ rồi! Dùng ⌨️ Phím F12 xóa mấy thứ quanh cổng đi!', 'Trash can is empty now! Use the ⌨️ F12 Key to delete stuff around the gate!'));
          return;
        }
        pickedF12 = true;
        sfx.pickup();
        inventory.add({
          id: 'f12_key',
          name: L('Phím F12 Rơi', 'Dropped F12 Key'),
          icon: '⌨️',
          desc: L(
            'Nút F12 thần thánh! Dùng để xóa/quậy DOM trường học cho tới khi Cáo Dev phải xuất hiện.',
            'Legendary F12 key! Use it to delete school DOM elements until Author Fox appears.'
          )
        });
        teo.setMood(
          'troll',
          L(
            'Nhặt được ⌨️ Phím F12 Rơi trong thùng rác rồi!! Chọn nó rồi bấm xóa Cổng Trường / Bảng Nội Quy để triệu hồi Cáo Dev!! 🤡⌨️',
            'Found a ⌨️ Dropped F12 Key!! Select it and delete the Gate / Rules Board to summon Author Fox!! 🤡⌨️'
          )
        );
      },
      { allowWithItem: true }
    );

    s.hotspot('#gate-doors').onClick(() => {
      if (phase !== 'gate' || ctx.isFinished()) return;
      sfx.click();
      teo.say(L('Cổng khóa mà trong trường cũng vắng tanh có ma nào đâu! Phải kiếm cách dịch chuyển đi tỉnh theo xe buýt cơ 🚌', 'Gate’s locked and the school is empty anyway! Need a way to teleport after the buses 🚌'));
    });

    s.hotspot('#gate-lock').onClick(() => {
      if (phase !== 'gate' || ctx.isFinished()) return;
      sfx.click();
      teo.say(L('Chắc nay không cắm điện 220V đâu... nhưng vào trường cũng làm gì có ai!', 'Probably not even electrified today... still nobody inside though!'));
    });

    s.hotspot('#rules-board').onClick(() => {
      if (phase !== 'gate' || ctx.isFinished()) return;
      sfx.click();
      teo.say(L('"Cấm bấm F12 chỉnh sửa HTML/DOM kẻo Cáo Tác Giả triệu hồi ngay lập tức!"... Ủa nghe hấp dẫn vậy?! 👀🦊', '"Do NOT press F12 to edit HTML/DOM or Author Fox spawns instantly!"... Wait, sounds promising?! 👀🦊'));
    });

    s.hotspot('#gate-doors').onUse(
      'f12_key',
      () => tamperProp('gate', '#gate-doors', '&lt;g id="gate-doors"&gt;', () => {
        s.hotspot('#gate-doors').setVisible(false);
      }),
      { consume: false }
    );
    s.hotspot('#gate-lock').onUse(
      'f12_key',
      () => tamperProp('gate', '#gate-doors', '&lt;g id="gate-doors"&gt;', () => {
        s.hotspot('#gate-doors').setVisible(false);
      }),
      { consume: false }
    );
    s.hotspot('#rules-board').onUse(
      'f12_key',
      () => tamperProp('rules', '#rules-board', '&lt;g id="rules-board"&gt;', () => {
        s.hotspot('#rules-board').setVisible(false);
      }),
      { consume: false }
    );
    s.hotspot('#school-clock').onUse(
      'f12_key',
      () => tamperProp('clock', '#school-clock', '&lt;g id="school-clock"&gt;', () => {
        s.hotspot('#school-clock').setVisible(false);
      }),
      { consume: false }
    );
    s.hotspot('#warning-sign').onUse(
      'f12_key',
      () => tamperProp('warn', '#warning-sign', '&lt;g id="warning-sign"&gt;', () => {
        s.hotspot('#warning-sign').setVisible(false);
      }),
      { consume: false }
    );
  }
};
