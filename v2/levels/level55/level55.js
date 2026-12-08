import { createModal } from '../../shared/ui.js';

const START_HOUR = 6;
const START_MIN = 45; // 06:45 xuất phát từ P. Ngủ Nướng; 07:00 cổng đóng!
const OPTIMAL_COST = 14; // 06:45 + 14p = 06:59
const NODE_RADIUS = 25;
const ARROW_TRIM = 30;

const ICONIC_BUS_COLORS = {
  '08': '#0284c7',
  '36': '#16a34a',
  '77': '#ea580c',
  '99': '#9333ea'
};

function formatClock(totalMinutesFromMidnight) {
  const hh = String(Math.floor(totalMinutesFromMidnight / 60)).padStart(2, '0');
  const mm = String(totalMinutesFromMidnight % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function rollTransferBuses() {
  const reserved = new Set(['08', '36', '77', '99']);
  const pool = [];
  for (let n = 10; n <= 98; n++) {
    const code = String(n);
    if (!reserved.has(code)) pool.push(code);
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 4);
}

export const level55 = {
  id: 'level_55',
  styles: [new URL('./level55.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 55: Dijkstra Bằng Cơm',
    en: 'Level 55: Hand-Cranked Dijkstra'
  },
  hint: {
    vi: 'Dậy trễ lúc 06:45 mà 07:00 cổng trường đóng rồi! Vào trường kịp giờ bằng cách nào đây?! ⏰🚌',
    en: 'Woke up at 06:45 and the gate locks at 07:00! How on earth do we make it in time?! ⏰🚌'
  },
  hints: [
    {
      vi: 'Tắt báo thức gọi Tèo dậy, chộp 🎒 Cặp Sách cạnh bàn rồi bấm 🚪 Cửa Phòng để mở Bản Đồ Xe Buýt Dijkstra. Cẩn thận 2 ngõ cụt bắt nhầm chiều xe (H. Vô Định 3p & H. Gãy Cánh 1p) — bước vào là kẹt ∞ thua luôn đó!',
      en: 'Wake Tèo up, grab the 🎒 Backpack, then click 🚪 Door for the Dijkstra Bus Map. Beware the 2 reverse-direction dead ends (Nowhere County 3m & Broken-Wing 1m)—entering either gives dist = ∞ and loses immediately!'
    },
    {
      vi: 'Tuyến 08 đi thẳng P. Ngủ Nướng → Trường mất tới 18p (07:03 trễ!). Mọi đường qua H. Kẹt Xe (77) hay P. Lên Rank (99) đều tốn 16–17p (07:01–07:02). Hãy đi đường tổng ≤ 14p để cập bến đúng 06:59!',
      en: 'Direct Bus 08 takes 18m (07:03 late!). Routes via Gridlock Alley (77) or Ranked Ward (99) cost 16–17m (07:01–07:02). Find the total ≤ 14m path to arrive at 06:59!'
    },
    {
      text: {
        vi: '1) Gọi Tèo dậy & bấm nhặt 🎒 Cặp Sách (#room-backpack) rồi mở 🚪 Cửa Phòng (#room-door).\n2) Trên Bản Đồ Dijkstra, đi lộ trình 14 phút: 🏠 P. Ngủ Nướng (H) → 💸 P. Hết Tiền (B, 5p) → ☁️ P. Mộng Mơ (C, Tuyến 36 - 2p) → 🏫 P. Trễ Học / Trường (S, Tuyến 36 - 7p) = 14p → 06:59!\n3) Bấm "🏃 Bắt Xe Ngay!" để lao tới trường đúng 06:59!',
        en: '1) Wake Tèo, click 🎒 Backpack (#room-backpack), then click 🚪 Door (#room-door).\n2) On the Dijkstra Map, take the 14-min shortest path: 🏠 Sleep-In Ward (H) → 💸 Broke Ward (B, 5m) → ☁️ Dreamy Ward (C, Bus 36 - 2m) → 🏫 School (S, Bus 36 - 7m) = 14m → 06:59!\n3) Click "🏃 Board Buses!" to arrive right at 06:59!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.inDeadEnd) {
          return [{ el: '#m55-undo-btn', label: ctx.L('↩️ Ngõ cụt ∞ rồi! Bấm Lùi 1 Trạm!', '↩️ Dead end ∞! Click Undo!') }];
        }
        if (!s.awake) {
          return [{ el: '#room-alarm-clock', label: ctx.L('1️⃣ Bấm gọi Tèo dậy!', '1️⃣ Wake Tèo up!') }];
        }
        if (!s.hasBackpack) {
          return [{ el: '#room-backpack', label: ctx.L('1️⃣ Nhặt Cặp Sách!', '1️⃣ Grab Backpack!') }];
        }
        if (!s.mapOpen) {
          return [{ el: '#room-door', label: ctx.L('2️⃣ Mở cửa xem Bản Đồ Xe Buýt!', '2️⃣ Open Door for Bus Map!') }];
        }
        const optNodes = ['H', 'B', 'C', 'S'];
        const chosen = s.chosenNodes || ['H'];
        const matchesPrefix = chosen.every((id, idx) => optNodes[idx] === id);
        if (!matchesPrefix) {
          return [{ el: '#m55-reset-btn', label: ctx.L('🔄 Bấm Chọn Lại để đi đường 14 phút!', '🔄 Reset to take the 14-min route!') }];
        }
        if (chosen.length === optNodes.length) {
          return [{ el: '#m55-go-btn', label: ctx.L('3️⃣ Bắt xe ngay để tới lúc 06:59!', '3️⃣ Board buses to arrive at 06:59!') }];
        }
        const nextId = optNodes[chosen.length];
        return [{ el: `#m55-node-${nextId}`, label: ctx.L(`2️⃣ Chọn trạm tiếp theo (${nextId})`, `2️⃣ Pick next station (${nextId})`) }];
      }
    }
  ],
  scene: 'teo_bedroom',
  showInventory: false,
  actors: {
    teo: {
      left: '29%',
      bottom: '17%',
      width: 'clamp(142px, 14.5vw, 205px)',
      height: 'clamp(186px, 19vw, 270px)',
      zIndex: 10,
      mood: 'sleep',
      speech: {
        vi: 'Zzz... Tối qua cày đồ án Thuật Toán tới 3h sáng... Dijkstra gì tầm này... Khò...',
        en: 'Zzz... Crammed Algorithms homework till 3 AM... Dijkstra can wait... Snore...'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict'
    },
    guard: {
      mood: 'blank'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    principal.setVisible(false);
    guard.setVisible(false);

    let awake = false;
    let hasBackpack = false;
    let busy = false;

    const NODES = {
      V: {
        id: 'V',
        x: 112,
        y: 62,
        icon: '🌫️',
        name: L('H. Vô Định', 'Nowhere Co.'),
        deadEnd: true,
        admin: {
          level: L('Huyện', 'County'),
          name: L('Huyện Vô Định', 'Nowhere County'),
          district: L('Ngoại tỉnh', 'Out-of-Province'),
          city: L('Tỉnh Mất Sóng (Tỉnh khác)', 'No-Signal Province'),
          vibe: L(
            'NGÕ CỤT NGOẠI TỈNH (dist = ∞)! Đứng nhầm bên đường bắt ngược chiều Tuyến 77 (3p) là chở thẳng sang tỉnh khác mất sóng luôn!',
            'OUT-OF-PROVINCE DEAD END (dist = ∞)! Catching reverse Bus 77 (3m) dumps you across the border with zero signal!'
          )
        }
      },
      H: {
        id: 'H',
        x: 78,
        y: 230,
        icon: '🏠',
        name: L('P. Ngủ Nướng', 'Sleep-In Ward'),
        deadEnd: false,
        admin: {
          level: L('Phường', 'Ward'),
          name: L('Phường Ngủ Nướng', 'Sleep-In Ward'),
          district: L('Quận Báo Thức', 'Alarm District'),
          city: L('TP. Đi Học Trễ', 'Late-for-School City'),
          vibe: L(
            'Nhà Tèo — Xuất phát lúc 06:45. Tuyến 08 đi thẳng tới Trường nhưng vòng 89 trạm!',
            "Tèo's Home — Depart 06:45. Direct Bus 08 loops 89 stops before reaching School!"
          )
        }
      },
      A: {
        id: 'A',
        x: 268,
        y: 150,
        icon: '🚦',
        name: L('H. Kẹt Xe', 'Gridlock Co.'),
        deadEnd: false,
        admin: {
          level: L('Huyện', 'County'),
          name: L('Huyện Kẹt Xe', 'Gridlock County'),
          district: L('Huyện ngoại thành', 'Suburban County'),
          city: L('TP. Đi Học Trễ', 'Late-for-School City'),
          vibe: L(
            'Huyện ngoại thành kẹt cứng từ 6h sáng, trạm trung chuyển Tuyến 77 (Cam). Coi chừng đứng nhầm chiều xe là bay sang tỉnh khác!',
            'Gridlocked since 6 AM! Orange Bus 77 hub—catch the wrong side of the street and end up out of province!'
          )
        }
      },
      B: {
        id: 'B',
        x: 268,
        y: 306,
        icon: '💸',
        name: L('P. Hết Tiền', 'Broke Ward'),
        deadEnd: false,
        admin: {
          level: L('Phường', 'Ward'),
          name: L('Phường Hết Tiền', 'Broke Ward'),
          district: L('Quận Cháy Túi', 'Empty-Wallet District'),
          city: L('TP. Đi Học Trễ', 'Late-for-School City'),
          vibe: L(
            'Đầu bến Tuyến 36 (Xanh lá), đường thoáng không một bóng người vì ai cũng ở nhà tiết kiệm tiền.',
            'Green Bus 36 hub—wide-open empty roads because everyone stayed home saving cash.'
          )
        }
      },
      D: {
        id: 'D',
        x: 472,
        y: 150,
        icon: '🎮',
        name: L('P. Lên Rank', 'Ranked Ward'),
        deadEnd: false,
        admin: {
          level: L('Phường', 'Ward'),
          name: L('Phường Lên Rank', 'Ranked Ward'),
          district: L('Quận Cày Đêm', 'All-Nighter District'),
          city: L('TP. Đi Học Trễ', 'Late-for-School City'),
          vibe: L(
            'Đầu bến Tuyến 99 (Tím), đầy quán CyberNet Hỏa Long. Đứng nhầm bên đường là bắt ngược chiều xuống H. Gãy Cánh!',
            'Purple Bus 99 hub full of internet cafes. Wrong curb sends you backwards to Broken-Wing County!'
          )
        }
      },
      C: {
        id: 'C',
        x: 472,
        y: 306,
        icon: '☁️',
        name: L('P. Mộng Mơ', 'Dreamy Ward'),
        deadEnd: false,
        admin: {
          level: L('Phường', 'Ward'),
          name: L('Phường Mộng Mơ', 'Dreamy Ward'),
          district: L('Quận Ngủ Gật', 'Daydream District'),
          city: L('TP. Đi Học Trễ', 'Late-for-School City'),
          vibe: L(
            'Trạm trung chuyển Tuyến 36 (Xanh lá), chạy thẳng vèo một mạch tới Cổng Trường!',
            'Green Bus 36 transfer stop—express lane straight to the School Gate!'
          )
        }
      },
      G: {
        id: 'G',
        x: 758,
        y: 56,
        icon: '🪽',
        name: L('H. Gãy Cánh', 'Broken-Wing Co.'),
        deadEnd: true,
        admin: {
          level: L('Huyện', 'County'),
          name: L('Huyện Gãy Cánh', 'Broken-Wing County'),
          district: L('Huyện ngoại thành', 'Suburban County'),
          city: L('TP. Đi Học Trễ', 'Late-for-School City'),
          vibe: L(
            'NGÕ CỤT (dist = ∞)! Bắt nhầm Tuyến 99 ngược chiều giá siêu rẻ 1p — lao thẳng xuống huyện chuỗi thua x8, hết đường tới Trường!',
            'DEAD END (dist = ∞)! Tempting 1m reverse Bus 99 launches you straight into 8-loss-streak County—no route back to School!'
          )
        }
      },
      S: {
        id: 'S',
        x: 782,
        y: 230,
        icon: '🏫',
        name: L('P. Trễ Học', 'School Gate'),
        deadEnd: false,
        admin: {
          level: L('Phường', 'Ward'),
          name: L('Phường Trễ Học', 'Tardy Ward'),
          district: L('Quận Kỷ Luật', 'Discipline District'),
          city: L('TP. Đi Học Trễ', 'Late-for-School City'),
          vibe: L(
            'ĐÍCH ĐẾN: Trường THCS Troll! Cổng khóa điện 220V đúng 07:00 (phải tới ≤ 06:59, tức tổng ≤ 14 phút).',
            'GOAL: Troll Middle School! Gate locks 220V sharp at 07:00 (must arrive ≤ 06:59, total ≤ 14 min).'
          )
        }
      }
    };

    const [randHA, randHB, randAD, randDC] = rollTransferBuses();
    const EDGES = [
      {
        id: 'H-A',
        from: 'H',
        to: 'A',
        cost: 2,
        bus: randHA,
        labelX: 170,
        labelY: 186,
        note: L(
          `Bắt Tuyến ${randHA} (2p) sang H. Kẹt Xe — rẻ bèo nhưng coi chừng bẫy Tham Lam!`,
          `Took Bus ${randHA} (2m) to Gridlock County—cheap first hop, beware Greedy traps!`
        )
      },
      {
        id: 'H-B',
        from: 'H',
        to: 'B',
        cost: 5,
        bus: randHB,
        labelX: 170,
        labelY: 270,
        note: L(
          `Bắt Tuyến ${randHB} (5p) tới P. Hết Tiền — đường vắng tanh thoáng đãng!`,
          `Took Bus ${randHB} (5m) to Broke Ward—wide open road!`
        )
      },
      {
        id: 'H-S',
        from: 'H',
        to: 'S',
        cost: 18,
        bus: '08',
        curveC: [148, 488, 692, 488],
        labelX: 430,
        labelY: 420,
        note: L(
          'Tuyến tủ 08 chạy thẳng P. Ngủ Nướng → Trường nhưng vòng 89 trạm mất 18p (07:03 TRỄ!)',
          "Tèo's direct Bus 08 stops 89 times today—18m total (07:03 LATE!)"
        )
      },
      {
        id: 'A-V',
        from: 'A',
        to: 'V',
        cost: 3,
        bus: '77',
        curveQ: [204, 72],
        labelX: 204,
        labelY: 88,
        note: L(
          '🚫 NGÕ CỤT NGOẠI TỈNH (dist = ∞)! Đứng nhầm bên đường bắt ngược chiều Tuyến 77 ra thẳng Tỉnh Mất Sóng!',
          '🚫 DEAD END OUT-OF-PROVINCE (dist = ∞)! Boarded reverse Bus 77 straight to No-Signal Province!'
        )
      },
      {
        id: 'A-D',
        from: 'A',
        to: 'D',
        cost: 4,
        bus: randAD,
        labelX: 370,
        labelY: 150,
        note: L(`Nối Tuyến ${randAD} (4p) sang P. Lên Rank.`, `Transferred to Bus ${randAD} (4m) to Ranked Ward.`)
      },
      {
        id: 'A-S',
        from: 'A',
        to: 'S',
        cost: 15,
        bus: '77',
        curveQ: [540, -14],
        labelX: 468,
        labelY: 74,
        note: L(
          'Bắt đúng chiều Tuyến 77 (15p) từ H. Kẹt Xe → Trường — kẹt cứng nguyên đoạn cầu vượt!',
          'Boarded Bus 77 (15m) from Gridlock County → School—jammed across the flyover!'
        )
      },
      {
        id: 'D-G',
        from: 'D',
        to: 'G',
        cost: 1,
        bus: '99',
        curveQ: [600, 86],
        labelX: 654,
        labelY: 82,
        note: L(
          '🚫 NGÕ CỤT (dist = ∞)! Bắt nhầm Tuyến 99 ngược chiều giá 1p lao thẳng xuống H. Gãy Cánh!',
          '🚫 DEAD END (dist = ∞)! Tempting 1m reverse Bus 99 dropped you into Broken-Wing County!'
        )
      },
      {
        id: 'D-C',
        from: 'D',
        to: 'C',
        cost: 3,
        bus: randDC,
        labelX: 472,
        labelY: 228,
        note: L(`Bắt Tuyến ${randDC} (3p) vòng xuống P. Mộng Mơ.`, `Took Bus ${randDC} (3m) down to Dreamy Ward.`)
      },
      {
        id: 'D-S',
        from: 'D',
        to: 'S',
        cost: 10,
        bus: '99',
        curveQ: [642, 174],
        labelX: 635,
        labelY: 184,
        note: L(
          'Chặng cuối đúng chiều Tuyến 99 (10p) từ P. Lên Rank → Trường.',
          'Final leg forward Bus 99 (10m) from Ranked Ward → School.'
        )
      },
      {
        id: 'B-C',
        from: 'B',
        to: 'C',
        cost: 2,
        bus: '36',
        labelX: 370,
        labelY: 306,
        note: L(
          'Lên Tuyến 36 (2p) chặng 1 từ P. Hết Tiền vèo sang P. Mộng Mơ!',
          'Hopped on Bus 36 (2m) leg 1 from Broke Ward → Dreamy Ward!'
        )
      },
      {
        id: 'C-S',
        from: 'C',
        to: 'S',
        cost: 7,
        bus: '36',
        curveQ: [642, 286],
        labelX: 635,
        labelY: 274,
        note: L(
          'Tuyến 36 (7p) chặng 2 từ P. Mộng Mơ phóng thẳng tới Cổng Trường!',
          'Bus 36 (7m) leg 2 from Dreamy Ward straight to the School Gate!'
        )
      }
    ];

    let chosenEdges = [];
    let chosenNodes = ['H'];
    let inspectedNodeId = 'H';
    let lastFeed = L(
      'Bấm vào trạm tiếp theo (xanh dương) hoặc nhãn tuyến để đi — bấm bất kỳ trạm nào để soi thông tin hành chính!',
      'Click the next reachable station (blue) or bus pill to ride—click ANY station to inspect!'
    );

    teo.setState('hideBackpack', true);
    scene.setState('alarmRinging', true);
    scene.setState('doorOpen', false);

    hud.setBadge(L('⏰ 06:45 (SỚM!)', '⏰ 06:45 (EARLY!)'), {
      variant: 'danger',
      title: L('07:00 cổng đóng! Tổng thời gian xe buýt phải ≤ 14 phút!', 'Gate shuts at 07:00! Total bus travel must be ≤ 14 min!'),
      date: L('Thứ 6, 24/04/20XX', 'Fri, 24/04/20XX')
    });

    const backpackSpot = scene.hotspot('#room-backpack');
    if (backpackSpot?.el) backpackSpot.el.style.display = '';

    const mapModal = createModal(ctx, {
      id: 'm55-map-modal',
      title: L('🗺️ Bản Đồ Xe Buýt Dijkstra (06:45 → Khóa cổng 07:00)', '🗺️ Dijkstra Bus Map (06:45 → Gate Locks 07:00)'),
      closeOnBackdrop: false,
      canClose: () => !busy,
      bodyHtml: `
        <div class="m55-summary">
          <div class="m55-path-readout" id="m55-path-readout"></div>
          <div class="m55-time-pill" id="m55-time-pill">⏱️ +0p → 06:45</div>
        </div>
        <div class="m55-legend-bar">
          <span>${L('Tuyến ghé Cổng Trường:', 'Buses reaching School:')}</span>
          <span class="m55-legend-pill" style="background:#0284c7;">🚌 08: ${L('Ngủ Nướng ↔ Trễ Học', 'Sleep-In ↔ School')}</span>
          <span class="m55-legend-pill" style="background:#16a34a;">🚌 36: ${L('Hết Tiền ↔ Mộng Mơ', 'Broke ↔ Dreamy')}</span>
          <span class="m55-legend-pill" style="background:#ea580c;">🚌 77: ${L('Kẹt Xe ↔ Vô Định', 'Gridlock ↔ Nowhere')}</span>
          <span class="m55-legend-pill" style="background:#9333ea;">🚌 99: ${L('Lên Rank ↔ Gãy Cánh', 'Ranked ↔ Broken-Wing')}</span>
        </div>
        <div class="m55-graph-wrap">
          <svg id="m55-graph-svg" viewBox="0 0 860 450" xmlns="http://www.w3.org/2000/svg"></svg>
        </div>
        <div class="m55-station-info" id="m55-station-info"></div>
        <div class="m55-feed" id="m55-feed"></div>
        <div class="m55-actions">
          <button type="button" class="m55-btn" id="m55-undo-btn">${L('↩️ Lùi 1 Trạm', '↩️ Undo')}</button>
          <button type="button" class="m55-btn" id="m55-reset-btn">${L('🔄 Chọn Lại', '🔄 Reset')}</button>
          <button type="button" class="m55-btn primary" id="m55-go-btn" disabled>${L('🏃 Bắt Xe Ngay!', '🏃 Board Buses!')}</button>
        </div>
      `
    });

    const readoutEl = mapModal.bodyEl.querySelector('#m55-path-readout');
    const timePillEl = mapModal.bodyEl.querySelector('#m55-time-pill');
    const graphSvg = mapModal.bodyEl.querySelector('#m55-graph-svg');
    const stationInfoEl = mapModal.bodyEl.querySelector('#m55-station-info');
    const feedEl = mapModal.bodyEl.querySelector('#m55-feed');
    const undoBtn = mapModal.bodyEl.querySelector('#m55-undo-btn');
    const resetBtn = mapModal.bodyEl.querySelector('#m55-reset-btn');
    const goBtn = mapModal.bodyEl.querySelector('#m55-go-btn');

    ctx.state.getHintState = () => {
      const currentId = chosenNodes[chosenNodes.length - 1];
      return {
        awake,
        hasBackpack,
        mapOpen: mapModal.isOpen(),
        chosenNodes: [...chosenNodes],
        inDeadEnd: Boolean(NODES[currentId]?.deadEnd)
      };
    };

    const getTotalMinutes = () => chosenEdges.reduce((sum, e) => sum + e.cost, 0);

    const buildEdgePathD = edge => {
      const a = NODES[edge.from];
      const b = NODES[edge.to];
      if (edge.curveC) {
        const [c1x, c1y, c2x, c2y] = edge.curveC;
        const dx = b.x - c2x;
        const dy = b.y - c2y;
        const len = Math.hypot(dx, dy) || 1;
        const ex = b.x - (dx / len) * ARROW_TRIM;
        const ey = b.y - (dy / len) * ARROW_TRIM;
        return `M ${a.x} ${a.y} C ${c1x} ${c1y} ${c2x} ${c2y} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      }
      if (edge.curveQ) {
        const [cx, cy] = edge.curveQ;
        const dx = b.x - cx;
        const dy = b.y - cy;
        const len = Math.hypot(dx, dy) || 1;
        const ex = b.x - (dx / len) * ARROW_TRIM;
        const ey = b.y - (dy / len) * ARROW_TRIM;
        return `M ${a.x} ${a.y} Q ${cx} ${cy} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const sx = a.x + (dx / len) * NODE_RADIUS;
      const sy = a.y + (dy / len) * NODE_RADIUS;
      const ex = b.x - (dx / len) * ARROW_TRIM;
      const ey = b.y - (dy / len) * ARROW_TRIM;
      return `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`;
    };

    const renderStationInfo = () => {
      const node = NODES[inspectedNodeId] || NODES.H;
      const adm = node.admin;
      const isDistrict = node.id === 'V' || node.id === 'A' || node.id === 'G';
      const currentId = chosenNodes[chosenNodes.length - 1];
      const isTrappedDeadEnd = Boolean(node.deadEnd && currentId === node.id);

      const passingBuses = [
        ...new Set(EDGES.filter(e => e.from === node.id || e.to === node.id).map(e => `${L('Tuyến', 'Bus')} ${e.bus}`))
      ];

      stationInfoEl.classList.toggle('is-deadend-alert', isTrappedDeadEnd);
      stationInfoEl.innerHTML = `
        <div class="m55-station-main">
          <div class="m55-station-icon">${node.icon}</div>
          <div>
            <div class="m55-station-title-row">
              <span class="m55-station-name">${adm.name} (${node.id})</span>
              <span class="m55-admin-badge ${isDistrict ? 'district' : 'ward'}">${adm.level}</span>
              ${isTrappedDeadEnd ? `<span class="m55-admin-badge" style="background:#dc2626;color:#fff;">🚫 ${L('NGÕ CỤT • dist = ∞', 'DEAD END • dist = ∞')}</span>` : ''}
            </div>
            <div class="m55-station-hier">📍 ${adm.district} • ${adm.city}</div>
            <div class="m55-station-buses">🚌 ${L('Đi qua:', 'Routes:')} ${passingBuses.join(', ')}</div>
          </div>
        </div>
        <div class="m55-station-vibe">"${adm.vibe}"</div>
      `;
    };

    const renderMap = () => {
      const currentId = chosenNodes[chosenNodes.length - 1];
      const currentNode = NODES[currentId];
      const totalMin = getTotalMinutes();
      const arrivalClock = formatClock(START_HOUR * 60 + START_MIN + totalMin);
      const reachedSchool = currentId === 'S';
      const inDeadEnd = Boolean(currentNode.deadEnd);

      readoutEl.textContent = chosenNodes.map(id => `${NODES[id].icon} ${NODES[id].name}`).join(' → ');

      if (inDeadEnd) {
        timePillEl.textContent = L('⏱️ dist = ∞ (Vô cực — Ngõ cụt!)', '⏱️ dist = ∞ (Infinity — Dead End!)');
      } else {
        timePillEl.textContent = L(`⏱️ +${totalMin}p → Tới lúc ${arrivalClock}`, `⏱️ +${totalMin}m → ETA ${arrivalClock}`);
      }
      timePillEl.classList.toggle('is-ok', reachedSchool && totalMin <= OPTIMAL_COST);
      timePillEl.classList.toggle('is-late', totalMin > OPTIMAL_COST || inDeadEnd);

      feedEl.textContent = lastFeed;
      feedEl.classList.toggle('is-danger', inDeadEnd);

      undoBtn.disabled = busy || chosenEdges.length === 0;
      resetBtn.disabled = busy;
      goBtn.disabled = busy || (!reachedSchool && !inDeadEnd);
      goBtn.textContent = inDeadEnd
        ? L('🏃 Bắt Xe Ngay! (dist = ∞)', '🏃 Board Now! (dist = ∞)')
        : reachedSchool
          ? L(`🏃 Bắt Xe Ngay! (Tới ${arrivalClock})`, `🏃 Board Now! (${arrivalClock})`)
          : L('🏃 Bắt Xe Ngay!', '🏃 Board Buses!');

      const availableEdges = inDeadEnd ? [] : EDGES.filter(e => e.from === currentId);
      const chosenEdgeIds = new Set(chosenEdges.map(e => e.id));
      const availableNextIds = new Set(availableEdges.map(e => e.to));

      const edgesMarkup = EDGES.map(edge => {
        const isChosen = chosenEdgeIds.has(edge.id);
        const isAvailable = !inDeadEnd && edge.from === currentId;
        const stateCls = isChosen ? 'is-chosen' : isAvailable ? 'is-available' : 'is-dimmed';
        const markerId = isChosen ? 'm55-arr-chosen' : isAvailable ? 'm55-arr-avail' : 'm55-arr-dim';
        const d = buildEdgePathD(edge);

        const iconicColor = ICONIC_BUS_COLORS[edge.bus];
        const pillW = iconicColor ? 66 : 60;
        const pillStyle = iconicColor ? `style="fill:${iconicColor};stroke:#0f172a;stroke-width:2;"` : '';
        const textFill = iconicColor ? '#ffffff' : '#0f172a';
        const labelTxt = iconicColor ? `🚌${edge.bus}·${edge.cost}p` : `${edge.bus} · ${edge.cost}p`;

        return `
          <g class="m55-edge-group ${stateCls}" data-edge-id="${edge.id}">
            <path d="${d}" fill="none" stroke="transparent" stroke-width="18" />
            <path class="m55-edge-line" d="${d}" marker-end="url(#${markerId})" />
            <rect class="m55-edge-pill-bg" ${pillStyle} x="${edge.labelX - pillW / 2}" y="${edge.labelY - 11}" width="${pillW}" height="22" rx="11" />
            <text x="${edge.labelX}" y="${edge.labelY + 3.5}" text-anchor="middle" fill="${textFill}" font-family="'Segoe UI', sans-serif" font-size="10.2" font-weight="900">${labelTxt}</text>
          </g>
        `;
      }).join('');

      const nodesMarkup = Object.values(NODES)
        .map(node => {
          const isCurrent = node.id === currentId;
          const isVisited = chosenNodes.includes(node.id) && !isCurrent;
          const isAvailable = availableNextIds.has(node.id);
          const isGoalReady = node.id === 'S' && reachedSchool && totalMin <= OPTIMAL_COST;
          const isDeadEndTrapped = Boolean(node.deadEnd && isCurrent);
          const isInspected = node.id === inspectedNodeId;

          const classes = [
            'm55-node-group',
            isCurrent ? 'is-current' : '',
            isVisited ? 'is-visited' : '',
            isAvailable ? 'is-available' : '',
            isGoalReady ? 'is-goal-ready' : '',
            isDeadEndTrapped ? 'is-deadend-trapped' : ''
          ]
            .filter(Boolean)
            .join(' ');

          return `
            <g id="m55-node-${node.id}" class="${classes}" data-node-id="${node.id}">
              ${isInspected ? `<circle class="m55-inspect-ring" cx="${node.x}" cy="${node.y}" r="${NODE_RADIUS + 6}" />` : ''}
              <circle class="m55-node-circle" cx="${node.x}" cy="${node.y}" r="${NODE_RADIUS}" />
              <text x="${node.x}" y="${node.y - 1}" text-anchor="middle" font-size="15.5">${node.icon}</text>
              <text x="${node.x}" y="${node.y + 15}" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900">${isDeadEndTrapped ? '∞' : node.id}</text>
              <rect x="${node.x - 45}" y="${node.y + 29}" width="90" height="17" rx="8.5" fill="rgba(255,255,255,0.92)" />
              <text x="${node.x}" y="${node.y + 41}" text-anchor="middle" fill="#1e293b" font-family="'Segoe UI', sans-serif" font-size="9.8" font-weight="800">${node.name}</text>
            </g>
          `;
        })
        .join('');

      graphSvg.innerHTML = `
        <defs>
          <pattern id="m55-dot-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#cbd5e1" opacity="0.6" />
          </pattern>
          <marker id="m55-arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#cbd5e1" />
          </marker>
          <marker id="m55-arr-avail" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
          </marker>
          <marker id="m55-arr-chosen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c" />
          </marker>
        </defs>
        <rect x="0" y="0" width="860" height="450" fill="url(#m55-dot-grid)" />
        <g class="m55-edges-layer">${edgesMarkup}</g>
        <g class="m55-nodes-layer">${nodesMarkup}</g>
      `;

      renderStationInfo();
    };

    const pickEdge = edge => {
      if (!edge || busy || ctx.isFinished()) return;
      const currentId = chosenNodes[chosenNodes.length - 1];
      if (edge.from !== currentId) return;
      chosenEdges.push(edge);
      chosenNodes.push(edge.to);
      inspectedNodeId = edge.to;
      lastFeed = edge.note;

      const targetNode = NODES[edge.to];
      if (targetNode?.deadEnd) {
        sfx.clock();
      } else {
        sfx.blip();
      }
      renderMap();
    };

    ctx.on(graphSvg, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished()) return;
      const currentId = chosenNodes[chosenNodes.length - 1];
      const edgeEl = e.target.closest('[data-edge-id]');
      if (edgeEl) {
        const edge = EDGES.find(item => item.id === edgeEl.dataset.edgeId);
        if (edge && edge.from === currentId) {
          pickEdge(edge);
        } else if (edge) {
          sfx.click();
          inspectedNodeId = edge.to;
          lastFeed = L(
            `🔎 Đang soi tuyến 🚌${edge.bus} (${edge.cost}p): ${NODES[edge.from].name} → ${NODES[edge.to].name}.`,
            `🔎 Inspecting Bus 🚌${edge.bus} (${edge.cost}m): ${NODES[edge.from].name} → ${NODES[edge.to].name}.`
          );
          renderMap();
        }
        return;
      }

      const nodeEl = e.target.closest('[data-node-id]');
      if (nodeEl) {
        const targetId = nodeEl.dataset.nodeId;
        inspectedNodeId = targetId;
        const edge = EDGES.find(item => item.from === currentId && item.to === targetId);
        if (edge) {
          pickEdge(edge);
        } else {
          sfx.click();
          const adm = NODES[targetId].admin;
          lastFeed = `🔎 ${L('Đang soi:', 'Inspecting:')} ${adm.name} (${adm.district} • ${adm.city}).`;
          renderMap();
        }
      }
    });

    ctx.on(undoBtn, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished() || chosenEdges.length === 0) return;
      sfx.click();
      chosenEdges.pop();
      chosenNodes.pop();
      inspectedNodeId = chosenNodes[chosenNodes.length - 1];
      lastFeed = L('Đã lùi lại 1 trạm — thử nhánh khác xem sao!', 'Stepped back 1 station—try another branch!');
      renderMap();
    });

    ctx.on(resetBtn, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished()) return;
      sfx.click();
      chosenEdges = [];
      chosenNodes = ['H'];
      inspectedNodeId = 'H';
      lastFeed = L(
        'Đã đặt lại từ 🏠 Phường Ngủ Nướng (06:45). Nhớ tránh bẫy Tham Lam & ngõ cụt dist = ∞!',
        'Reset to 🏠 Sleep-In Ward (06:45). Watch out for Greedy traps & ∞ dead ends!'
      );
      renderMap();
    });

    ctx.on(goBtn, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished()) return;
      const currentId = chosenNodes[chosenNodes.length - 1];
      const currentNode = NODES[currentId];
      const inDeadEnd = Boolean(currentNode?.deadEnd);
      if (currentId !== 'S' && !inDeadEnd) return;

      busy = true;
      const totalMin = getTotalMinutes();
      const arrivalClock = formatClock(START_HOUR * 60 + START_MIN + totalMin);
      const busSummary = chosenEdges.map(edge => `${L('Tuyến', 'Bus')} ${edge.bus} (${edge.cost}p)`).join(' + ');
      const isOptimal = !inDeadEnd && totalMin <= OPTIMAL_COST;

      mapModal.close();
      ctx.finish();
      sfx.pickup();
      scene.setState('doorOpen', true);
      teo.setMood(
        'troll',
        inDeadEnd
          ? L(
              `Chốt đơn ${busSummary}!! Lên xe thẳng tiến thôi nào!! 🏃💨🚌`,
              `Locked in ${busSummary}!! Sprinting straight to the bus stop!! 🏃💨🚌`
            )
          : L(
              `Chốt đơn ${busSummary} = ${totalMin} phút! Phóng ra trạm xe buýt thôi!! 🏃💨🚌`,
              `Locked in ${busSummary} = ${totalMin} min! Sprinting to the bus stop!! 🏃💨🚌`
            )
      );

      ctx.run(async () => {
        await ctx.wait(450);
        await teo.moveTo({ left: '78%', duration: 850 });
        await teo.fadeOut(300);
        teo.setVisible(false);

        if (inDeadEnd) {
          hud.setBadge(L('⏰ ∞:∞ (NGÕ CỤT!)', '⏰ ∞:∞ (DEAD END!)'), {
            variant: 'danger',
            date: L('Thứ 6, 24/04/20XX', 'Fri, 24/04/20XX')
          });
          sfx.zap();
          ctx.shakeStage(240);
          const isOutOfProvince = currentNode.id === 'V';
          ctx.lose(
            isOutOfProvince
              ? L('♾️ LẠC SANG TỈNH MẤT SÓNG (dist = ∞)!', '♾️ LOST OUT OF PROVINCE (dist = ∞)!')
              : L('♾️ LẠC VÀO HUYỆN GÃY CÁNH (dist = ∞)!', '♾️ STUCK IN BROKEN-WING COUNTY (dist = ∞)!'),
            L(
              `Tèo lật đật phóng ra bắt ${busSummary} và... chui thẳng vào ngõ cụt ${currentNode.admin.name}! Khoảng cách tới Trường theo Dijkstra = ∞ (Vô cực), khỏi tới cổng trường luôn! 🤡🗺️∞`,
              `Tèo bolted out to catch ${busSummary}... straight into dead-end ${currentNode.admin.name}! Dijkstra distance to School = ∞ (Infinity)—never even saw the school gate! 🤡🗺️∞`
            )
          );
          return;
        }

        // Chuyển cảnh tới Cổng Trường với tổng thời gian đã cộng!
        ctx.setScene('school_front');
        ctx.scene.setState('gateOpen', isOptimal);
        teo.el.style.width = 'clamp(110px, 11vw, 160px)';
        teo.el.style.height = 'clamp(145px, 14.5vw, 210px)';
        teo.el.style.opacity = '1';
        teo.setState('hideBackpack', false);

        guard.setVisible(true);
        principal.setVisible(true);
        principal.setPos({ left: '66%', bottom: '13%', zIndex: 11 });
        teo.setVisible(true);
        teo.setPos({ left: '18%', bottom: '13%', zIndex: 12 });

        if (isOptimal) {
          hud.setBadge(L(`⏰ ${arrivalClock} (SỚM!)`, `⏰ ${arrivalClock} (EARLY!)`), {
            variant: 'success',
            date: L('Thứ 6, 24/04/20XX', 'Fri, 24/04/20XX')
          });
          sfx.combine();
          principal.setMood(
            'dizzy',
            L(
              `Ủa khoan... mới ${arrivalClock} đã lù lù tới cổng rồi hả Tèo?! Cổng 07:00 mới khóa nên thầy chưa kịp đóng luôn!! 🤯⏱️`,
              `Hold on... it's only ${arrivalClock} and you're already here?! Gate locks at 07:00 so I can't even stop you!! 🤯⏱️`
            )
          );
          guard.setMood(
            'blank',
            L(
              `... (${arrivalClock}... lần đầu trong lịch sử thấy thằng Tèo tới trước 07:00 luôn đó trời 🗿⏰)`,
              `... (${arrivalClock}... first time in history Tèo arrived before 07:00 🗿⏰)`
            )
          );
          teo.setMood(
            'troll',
            L(
              `06:45 + ${totalMin} phút = ${arrivalClock}!! Bỏ xe tủ 08 để chạy Dijkstra: ${busSummary} → chào thầy em vào lớp trước nha 🤡🚌📐`,
              `06:45 + ${totalMin} min = ${arrivalClock}!! Skipped direct Bus 08 for Dijkstra (${busSummary})—bye Principal, heading to class 🤡🚌📐`
            )
          );

          // Tách bong bóng thoại: Hiệu Trưởng lệch trái & cao hơn, Tèo lệch phải (không chồng nhau ở cả vi/en)
          const prSpeech = principal.el.querySelector('.tk-speech');
          if (prSpeech) {
            prSpeech.style.transform = 'translateX(-85%) scale(var(--tk-speech-scale, 1))';
            prSpeech.style.bottom = 'calc(100% + 30px)';
          }
          const teoSpeech = teo.el.querySelector('.tk-speech');
          if (teoSpeech) {
            teoSpeech.style.transform = 'translateX(-10%) scale(var(--tk-speech-scale, 1))';
          }

          await ctx.wait(700);
          await teo.moveTo({ left: '72%', bottom: '20%', duration: 950 });
          // Tèo chui vào trường: ẩn sprite (giữ lại bong bóng thoại)
          const teoVisual = teo.el.querySelector('.tk-actor-visual');
          if (teoVisual) {
            teoVisual.style.transition = 'opacity 0.35s ease';
            teoVisual.style.opacity = '0';
          }
          ctx.win(
            L('🎉 QUA MÀN 55!', '🎉 LEVEL 55 CLEARED!'),
            L(
              `Tính chuẩn thuật toán Dijkstra: ${busSummary} = ${totalMin} phút! Từ 06:45 tới cổng trường đúng ${arrivalClock} trước giờ khóa cổng 07:00 nên Tèo hiên ngang vào thẳng lớp luôn 🤡🚌📐`,
              `Solved Dijkstra perfectly: ${busSummary} = ${totalMin} min! Arrived at ${arrivalClock} from 06:45 right before the 07:00 lock—Tèo strolled straight into class 🤡🚌📐`
            )
          );
        } else {
          hud.setBadge(L(`⏰ ${arrivalClock} (TRỄ!)`, `⏰ ${arrivalClock} (LATE!)`), {
            variant: 'danger',
            date: L('Thứ 6, 24/04/20XX', 'Fri, 24/04/20XX')
          });
          sfx.clock();
          principal.setMood(
            'troll',
            L(
              `ĐÃ ${arrivalClock} RỒI TÈO ƠI!! Cổng đóng từ 07:00 rồi — ai bảo chọn lộ trình ${totalMin} phút cho sập bẫy Tham Lam hả?! 📏⚡🤡`,
              `IT'S ALREADY ${arrivalClock}, TÈO!! Gate locked at 07:00—that's what a Greedy ${totalMin}-minute route gets you!! 📏⚡🤡`
            )
          );
          guard.setMood(
            'blank',
            L(
              `... (Đi mất ${totalMin} phút tới nơi lúc ${arrivalClock}... thầy đóng cổng cái rụp hồi 07:00 rồi cháu 🗿🔒)`,
              `... (Took ${totalMin} min and arrived at ${arrivalClock}... Principal slammed the gate shut at 07:00 🗿🔒)`
            )
          );
          teo.setMood(
            'cry',
            L(
              `Toang rồi!! Tưởng đi đường này lẹ mà tổng hết ${totalMin} phút → ${arrivalClock} đóng cửa mất tiêu!! 😭🗺️`,
              `Doomed!! Thought that shortcut was faster, total ${totalMin} min → ${arrivalClock}, gate's shut!! 😭🗺️`
            )
          );

          await ctx.wait(1100);
          ctx.lose(
            L(`⏰ TRỄ HỌC LÚC ${arrivalClock}!`, `⏰ LATE AT ${arrivalClock}!`),
            L(
              `Lộ trình ${busSummary} mất tổng cộng ${totalMin} phút (06:45 → ${arrivalClock})! Cổng trường đã khóa lúc 07:00 nên Thầy Hiệu Trưởng chặn ngoài luôn — hãy tìm lộ trình tối ưu 14 phút (06:59) bằng Dijkstra nhé 🤡📐`,
              `Your route (${busSummary}) took ${totalMin} min (06:45 → ${arrivalClock})! The gate locked at 07:00—find the optimal 14-min Dijkstra route (06:59) instead 🤡📐`
            )
          );
        }
      });
    });

    const wakeUp = customSpeech => {
      if (awake || ctx.isFinished()) return;
      awake = true;
      sfx.clock();
      scene.setState('alarmRinging', false);
      teo.setPos({ left: '29%', bottom: '16.5%' });
      teo.setMood(
        'panic',
        customSpeech ||
          L(
            'ỐI GIỜI ƠI 06:45 RỒI!! Cổng trường 07:00 đóng cửa — phải chộp cặp rồi tính đường xe buýt nhanh nhất (≤ 14p) mới kịp 06:59!! 😱🚌',
            "OH NO IT'S 06:45!! Gate locks at 07:00—gotta grab my bag and find the fastest bus path (≤ 14m) to make 06:59!! 😱🚌"
          )
      );
    };

    teo.onClick(
      () => {
        if (!awake) {
          wakeUp();
          return;
        }
        teo.say(
          hasBackpack
            ? L('Bấm vào 🚪 Cửa Phòng để xem Bản Đồ Xe Buýt Dijkstra ngay kẻo trễ!! 🗺️', 'Click the 🚪 Door to open the Dijkstra Bus Map before we run late!! 🗺️')
            : L('Chộp lẹ 🎒 Cặp Sách cạnh bàn rồi mở cửa tính đường xe buýt thôi!! 🎒', 'Grab the 🎒 Backpack by the desk, then check the door map!! 🎒')
        );
      },
      { allowWithItem: true }
    );

    const onAlarmClick = () => {
      if (!awake) {
        wakeUp();
      } else {
        sfx.clock();
        teo.say(
          L(
            'Đang là 06:45! Cần tổng thời gian đi xe buýt ≤ 14 phút để tới cổng lúc 06:59! ⏰',
            'It is 06:45! Need total bus time ≤ 14 min to reach school by 06:59! ⏰'
          )
        );
      }
    };
    scene.hotspot('#room-alarm-clock').onClick(onAlarmClick, { allowWithItem: true });
    hud.onBadgeClick(onAlarmClick);

    scene.hotspot('#room-pc').onClick(() => {
      if (!awake) {
        wakeUp(L('Á 06:45 rồi!! Tối qua cày thuật toán tới 3h sáng nên ngủ quên luôn!! 💻😱', 'AHH 06:45!! Algorithms grind till 3 AM wrecked my alarm!! 💻😱'));
        return;
      }
      sfx.blip();
      teo.say(L('Mất mạng rồi không mở Google Maps được — lát ra cửa tự chạy Dijkstra bằng cơm vậy!! 💻🤡', 'Wi-Fi is dead, no Google Maps—gotta run hand-cranked Dijkstra on the bus map by the door!! 💻🤡'));
    });

    scene.hotspot('#room-calendar').onClick(() => {
      sfx.blip();
      teo.say(L('Lịch ghi: Hôm nay kiểm tra Tin học bài Thuật Toán Tìm Đường Ngắn Nhất — áp dụng thực chiến luôn! 📅📐', 'Calendar note: CS quiz on Shortest Path today—time for a real-life speedrun! 📅📐'));
    });

    scene.hotspot('#room-poster').onClick(() => {
      sfx.blip();
      teo.say(L('Poster: "Tham lam (Greedy) ở bước 1 đôi khi dẫn thẳng tới... ngõ cụt dist = ∞" 🤡', 'Poster: "Being Greedy on step 1 leads straight to... a dist = ∞ dead end" 🤡'));
    });

    scene.hotspot('#room-bed').onClick(() => {
      if (!awake) {
        wakeUp(L('Ưm... cho xin trọng số cạnh = 0 để ngủ tiếp... KHOAN 06:45 RỒI!! 😱', 'Mmm... give me edge weight = 0 to sleep more... WAIT IT IS 06:45!! 😱'));
        return;
      }
      sfx.blip();
      teo.say(L('Không kịp nằm nữa đâu, đường đi ngắn nhất từ giường tới trường đang chờ kia kìa! 🛏️', 'No time for naps—the shortest path from bed to school awaits! 🛏️'));
    });

    scene.hotspot('#room-window').onClick(() => {
      sfx.blip();
      teo.say(L('Ngoài đường xe buýt chạy nườm nượp rồi — bắt nhầm chiều là lạc vô ngõ cụt dist = ∞ ngay! ☀️🚌', 'Morning buses are rolling—board the wrong curb and end up in a dist = ∞ dead end! ☀️🚌'));
    });

    backpackSpot.onClick(() => {
      if (ctx.isFinished() || busy) return;
      if (hasBackpack) return;
      hasBackpack = true;
      sfx.pickup();
      if (!awake) {
        awake = true;
        scene.setState('alarmRinging', false);
        teo.setPos({ left: '29%', bottom: '16.5%' });
      }
      backpackSpot.el.style.display = 'none';
      teo.setState('hideBackpack', false);
      teo.setMood(
        'troll',
        L(
          'Đeo 🎒 Cặp Sách xong rồi!! Giờ bấm vào 🚪 Cửa Phòng để coi Bản Đồ Xe Buýt Dijkstra trước khi phóng ra nhé! 🗺️🚌',
          '🎒 Backpack equipped!! Now click the 🚪 Door to check the Dijkstra Bus Map before dashing out! 🗺️🚌'
        )
      );
    });

    scene.hotspot('#room-door').onClick(() => {
      if (ctx.isFinished() || busy) return;
      if (!awake) {
        wakeUp(L('Khoan!! Chưa lấy 🎒 Cặp Sách cạnh bàn mà định chạy đi đâu vậy?! 😱', 'Hold on!! Where am I running without grabbing the 🎒 Backpack?! 😱'));
        return;
      }
      if (!hasBackpack) {
        sfx.click();
        teo.say(L('Trên cửa có dán tờ giấy "ĐỪNG QUÊN CẶP!" chà bá kìa — bấm nhặt 🎒 Cặp Sách đã!!', 'Look at the huge "DON\'T FORGET BACKPACK!" note on the door—grab the 🎒 Backpack first!!'));
        return;
      }
      sfx.click();
      renderMap();
      mapModal.open();
    });
  }
};
