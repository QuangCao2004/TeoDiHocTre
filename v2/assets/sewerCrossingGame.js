/**
 * Shared top-down sewer log-jumping minigame & coordinate helpers for TrollKit v2.
 * Mirrors roadCrossingGame.js conventions (sewer_front <-> sewer_back via sewer_crossing).
 */
import { getBackdropMetrics, worldToStage } from '../shared/layout.js';
import { drawTopDownNinjaLead } from './roadCrossingGame.js';

export { getBackdropMetrics, worldToStage };

export const SEWER_LANE_Y = [68, 178, 288, 360, 432, 544, 662];

const WATER_STEP_TO_LANE = { 1: 0, 2: 1, 4: 2, 5: 3 };

const WATER_LANES = [
  { step: 1, y: 178, dir: -1, baseSpeed: 135, types: ['log', 'foam', 'log'] },
  { step: 2, y: 288, dir: 1, baseSpeed: 112, types: ['raft', 'log', 'foam'] },
  { step: 4, y: 432, dir: -1, baseSpeed: 128, types: ['log', 'raft', 'log'] },
  { step: 5, y: 544, dir: 1, baseSpeed: 145, types: ['foam', 'log', 'raft'] }
];

const PLATFORM_SPECS = {
  log: { w: 184, h: 48 },
  foam: { w: 122, h: 52 },
  raft: { w: 162, h: 56 }
};

function drawFloatingPlatform(c2d, p, toxicMode) {
  const hw = p.w / 2;
  const hh = p.h / 2;

  c2d.save();
  c2d.translate(p.x, p.y);

  // Gợn sóng quanh mép vật nổi
  c2d.strokeStyle = toxicMode ? 'rgba(217, 249, 157, 0.55)' : 'rgba(167, 243, 208, 0.45)';
  c2d.lineWidth = 3;
  c2d.beginPath();
  c2d.roundRect(-hw - 5, -hh - 4, p.w + 10, p.h + 8, 16);
  c2d.stroke();

  // Bóng đổ dưới nước
  c2d.fillStyle = 'rgba(2, 6, 23, 0.35)';
  c2d.beginPath();
  c2d.roundRect(-hw + 3, -hh + 6, p.w, p.h, 12);
  c2d.fill();

  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3;

  if (p.type === 'log') {
    c2d.fillStyle = '#92400e';
    c2d.beginPath();
    c2d.roundRect(-hw, -hh, p.w, p.h, 16);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#fde68a';
    c2d.beginPath();
    c2d.ellipse(-hw + 8, 0, 8, hh - 4, 0, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();

    c2d.strokeStyle = '#78350f';
    c2d.lineWidth = 2.6;
    c2d.beginPath();
    c2d.moveTo(-hw + 26, -10);
    c2d.lineTo(hw - 26, -10);
    c2d.moveTo(-hw + 38, 6);
    c2d.lineTo(hw - 18, 6);
    c2d.moveTo(-hw + 20, 15);
    c2d.lineTo(hw - 42, 15);
    c2d.stroke();

    // Chỏm rêu xanh bám trên gỗ
    c2d.fillStyle = '#22c55e';
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.ellipse(22, -hh + 5, 18, 6, 0, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();

    if (p.hasRat) {
      c2d.save();
      c2d.translate(p.ratOffsetX, 0);
      c2d.fillStyle = '#94a3b8';
      c2d.strokeStyle = '#0f172a';
      c2d.lineWidth = 2.2;
      c2d.beginPath();
      c2d.ellipse(0, 0, 12, 9, 0, 0, Math.PI * 2);
      c2d.fill();
      c2d.stroke();
      c2d.fillStyle = '#fda4af';
      c2d.beginPath();
      c2d.arc(-5, -8, 4.5, 0, Math.PI * 2);
      c2d.arc(5, -8, 4.5, 0, Math.PI * 2);
      c2d.fill();
      c2d.stroke();
      c2d.fillStyle = '#0f172a';
      c2d.beginPath();
      c2d.arc(-3, -1, 1.8, 0, Math.PI * 2);
      c2d.arc(3, -1, 1.8, 0, Math.PI * 2);
      c2d.fill();
      c2d.fillStyle = '#fb7185';
      c2d.beginPath();
      c2d.arc(0, 4, 2.2, 0, Math.PI * 2);
      c2d.fill();
      c2d.restore();
    }
  } else if (p.type === 'foam') {
    c2d.fillStyle = '#f8fafc';
    c2d.beginPath();
    c2d.roundRect(-hw, -hh, p.w, p.h, 8);
    c2d.fill();
    c2d.stroke();

    c2d.strokeStyle = '#cbd5e1';
    c2d.lineWidth = 2;
    c2d.strokeRect(-hw + 8, -hh + 8, p.w - 16, p.h - 16);

    c2d.fillStyle = '#facc15';
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 2;
    c2d.fillRect(-10, -hh, 20, p.h);
    c2d.strokeRect(-10, -hh, 20, p.h);
    c2d.fillRect(-hw, -7, p.w, 14);
    c2d.strokeRect(-hw, -7, p.w, 14);
  } else {
    const poles = 4;
    const poleH = p.h / poles;
    for (let i = 0; i < poles; i++) {
      const py = -hh + i * poleH;
      c2d.fillStyle = i % 2 === 0 ? '#65a30d' : '#84cc16';
      c2d.beginPath();
      c2d.roundRect(-hw, py, p.w, poleH, 6);
      c2d.fill();
      c2d.stroke();

      c2d.strokeStyle = '#365314';
      c2d.lineWidth = 2;
      c2d.beginPath();
      c2d.moveTo(-26, py + 2);
      c2d.lineTo(-26, py + poleH - 2);
      c2d.moveTo(28, py + 2);
      c2d.lineTo(28, py + poleH - 2);
      c2d.stroke();
      c2d.strokeStyle = '#0f172a';
      c2d.lineWidth = 3;
    }

    c2d.fillStyle = '#d97706';
    c2d.fillRect(-hw + 18, -hh - 1, 10, p.h + 2);
    c2d.strokeRect(-hw + 18, -hh - 1, 10, p.h + 2);
    c2d.fillRect(hw - 28, -hh - 1, 10, p.h + 2);
    c2d.strokeRect(hw - 28, -hh - 1, 10, p.h + 2);
  }

  c2d.restore();
}

function drawTopDownTeo(c2d, x, y, dirY, hopScale, fell, rot = 0) {
  c2d.save();
  c2d.translate(x, y);
  if (rot) c2d.rotate(rot);
  c2d.scale(hopScale, hopScale);
  if (dirY < 0) c2d.rotate(Math.PI);

  c2d.fillStyle = 'rgba(15, 23, 42, 0.3)';
  c2d.beginPath();
  c2d.ellipse(0, 4, 21, 18, 0, 0, Math.PI * 2);
  c2d.fill();

  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3;

  // Cặp cam
  c2d.fillStyle = '#ea580c';
  c2d.beginPath();
  c2d.roundRect(-15, -24, 30, 13, 5);
  c2d.fill();
  c2d.stroke();

  // Áo trắng
  c2d.fillStyle = '#ffffff';
  c2d.beginPath();
  c2d.ellipse(0, -4, 21, 13, 0, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  // Khăn quàng đỏ
  c2d.fillStyle = '#dc2626';
  c2d.beginPath();
  c2d.moveTo(-7, 2);
  c2d.lineTo(7, 2);
  c2d.lineTo(0, 13);
  c2d.closePath();
  c2d.fill();
  c2d.stroke();

  // Hai tay
  c2d.fillStyle = '#fdba74';
  c2d.beginPath();
  c2d.arc(-15, 0, 4.5, 0, Math.PI * 2);
  c2d.arc(15, 0, 4.5, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  // Đầu + tóc đen
  c2d.fillStyle = '#fed7aa';
  c2d.beginPath();
  c2d.arc(0, 3, 14, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#1e293b';
  c2d.beginPath();
  c2d.arc(0, -1, 14.5, Math.PI * 0.92, Math.PI * 2.08);
  c2d.quadraticCurveTo(6, 5, 0, 2);
  c2d.quadraticCurveTo(-6, 5, -14.5, 1);
  c2d.fill();
  c2d.stroke();

  if (fell) {
    c2d.fillStyle = '#5eead4';
    c2d.font = '900 18px "Segoe UI", sans-serif';
    c2d.textAlign = 'center';
    c2d.fillText('💦😵', 0, -28);
  }

  c2d.restore();
}

/**
 * Mounts the shared sewer log-jumping canvas + HUD onto ctx.overlay.
 * Returns { start, stop, hideUI, isActive, hudEl }.
 */
export function createSewerCrossingController(ctx) {
  const { stageEl, sfx, L } = ctx;

  let active = false;
  let rafId = null;
  let crossingAbort = null;

  const canvas = document.createElement('canvas');
  canvas.id = 'sewer-crossing-canvas';
  ctx.overlay(canvas);

  const hudEl = document.createElement('div');
  hudEl.id = 'sewer-crossing-hud';
  hudEl.innerHTML = `
    <button type="button" class="sewer-back-btn" id="sewer-btn-back"></button>
    <div class="sewer-cross-info">
      <div class="sewer-cross-title" id="sewer-cross-dir"></div>
      <div class="sewer-cross-sub" id="sewer-cross-sub">${L('Dùng ⬆️⬇️⬅️➡️ / WASD để nhảy khúc gỗ!', 'Use ⬆️⬇️⬅️➡️ / WASD to hop across logs!')}</div>
    </div>
    <div class="sewer-dpad-grid">
      <button type="button" class="sewer-pad-btn sewer-pad-up" id="sewer-btn-up" aria-label="${L('Đi lên', 'Move up')}">⬆️</button>
      <button type="button" class="sewer-pad-btn sewer-pad-left" id="sewer-btn-left" aria-label="${L('Sang trái', 'Move left')}">⬅️</button>
      <button type="button" class="sewer-pad-btn sewer-pad-down" id="sewer-btn-down" aria-label="${L('Đi xuống', 'Move down')}">⬇️</button>
      <button type="button" class="sewer-pad-btn sewer-pad-right" id="sewer-btn-right" aria-label="${L('Sang phải', 'Move right')}">➡️</button>
    </div>
  `;
  ctx.overlay(hudEl);

  const crossDirEl = hudEl.querySelector('#sewer-cross-dir');
  const crossSubEl = hudEl.querySelector('#sewer-cross-sub');
  const btnBack = hudEl.querySelector('#sewer-btn-back');
  const btnUp = hudEl.querySelector('#sewer-btn-up');
  const btnDown = hudEl.querySelector('#sewer-btn-down');
  const btnLeft = hudEl.querySelector('#sewer-btn-left');
  const btnRight = hudEl.querySelector('#sewer-btn-right');

  const stop = () => {
    active = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (crossingAbort) {
      crossingAbort.abort();
      crossingAbort = null;
    }
  };

  const hideUI = () => {
    canvas.style.display = 'none';
    hudEl.classList.remove('show');
  };

  ctx.onCleanup(() => {
    stop();
    hideUI();
  });

  const start = ({
    direction = 'to_back',
    toxicMode = false,
    darkMode = false,
    fastCurrent = false,
    ninjaLeadAmbush = null,
    onBeforeStart = null,
    onSuccess = null,
    onBack = null,
    onFall = null
  } = {}) => {
    if (active || ctx.isFinished()) return;
    active = true;
    onBeforeStart?.();

    ctx.setScene('sewer_crossing');
    ctx.scene.setState('toxicMode', toxicMode);
    ctx.scene.setState('darkMode', darkMode);
    ctx.scene.setState('fastCurrent', fastCurrent);
    canvas.style.display = 'block';
    hudEl.classList.add('show');

    const speedMult = fastCurrent ? 1.45 : 1.0;
    const startStep = direction === 'to_back' ? 0 : SEWER_LANE_Y.length - 1;
    const goalStep = direction === 'to_back' ? SEWER_LANE_Y.length - 1 : 0;

    let teoStep = startStep;
    let teoX = 640;
    let teoY = SEWER_LANE_Y[startStep];
    let hopTimer = 0;
    let fell = false;
    let hitByNinja = false;
    let reachedGoal = false;
    let splashPos = null;
    let crashTextPos = null;
    let fallReason = '';
    let ambushState = 'idle'; // 'idle' | 'charging'
    let ninjaLead = null;
    let teoLaunch = { x: teoX, y: teoY, vx: 0, vy: 0, rot: 0, vrot: 0 };
    const ambushCfg = ninjaLeadAmbush;
    const ambushTriggerStep = ambushCfg?.triggerStep ?? 3;

    const defaultSubText = L(
      'Đứng trên gỗ sẽ trôi theo dòng! Nhấn ⬅️ / ➡️ để căn nhịp!',
      'Logs drift with the current! Use ⬅️ / ➡️ to adjust position!'
    );

    crossDirEl.textContent =
      direction === 'to_back'
        ? L('🪵 Cống Trước → Cống Sau (⬇️)', '🪵 Sewer Front → Sewer Back (⬇️)')
        : L('🪵 Cống Sau → Cống Trước (⬆️)', '🪵 Sewer Back → Sewer Front (⬆️)');
    crossSubEl.textContent = defaultSubText;
    btnBack.textContent =
      direction === 'to_back'
        ? L('⬅️ Về Cống Trước', '⬅️ Back to Front')
        : L('⬅️ Về Cống Sau', '⬅️ Back to Back');

    const syncBackBtnState = () => {
      const canBack = teoStep === startStep;
      btnBack.classList.toggle('is-locked', !canBack);
      btnBack.title = canBack
        ? L('Quay lại bờ xuất phát', 'Return to starting bank')
        : L('Đứng trên bờ xuất phát mới quay lại được!', 'Step back onto the starting bank first!');
    };
    syncBackBtnState();

    const makePlatform = (laneIdx, x) => {
      const cfg = WATER_LANES[laneIdx];
      const type = cfg.types[Math.floor(Math.random() * cfg.types.length)];
      const spec = PLATFORM_SPECS[type];
      return {
        laneIdx,
        step: cfg.step,
        y: cfg.y,
        dir: cfg.dir,
        baseSpeed: cfg.baseSpeed + Math.random() * 26,
        type,
        w: spec.w,
        h: spec.h,
        x,
        hasRat: type === 'log' && Math.random() < 0.25,
        ratOffsetX: (Math.random() > 0.5 ? 1 : -1) * 44
      };
    };

    // Thưa hơn nữa: mỗi làn chỉ đặt 2 platform khởi đầu cách nhau rộng (560..730px)
    const platforms = [];
    const laneTimers = WATER_LANES.map(() => 1.0 + Math.random() * 1.1);
    WATER_LANES.forEach((cfg, li) => {
      let cursor = cfg.dir > 0 ? 520 + Math.random() * 160 : 760 - Math.random() * 160;
      for (let i = 0; i < 2; i++) {
        platforms.push(makePlatform(li, cursor));
        const gap = 560 + Math.random() * 170;
        cursor += cfg.dir > 0 ? -gap : gap;
      }
    });

    const moveVertical = delta => {
      if (!active || fell || hitByNinja || reachedGoal || ctx.isFinished()) return;
      if (ambushState === 'charging') {
        sfx.click();
        crossSubEl.textContent = L(
          '😱 ỦA DƯỚI CỐNG SAO CÓ XE MÁY LAO TỚI VẬY?! ĐỨNG HÌNH KHÔNG KỊP NÉ!! 🛵💨',
          '😱 WHY IS THERE A SCOOTER DOWN IN THE SEWER?! FROZEN IN SHOCK!! 🛵💨'
        );
        return;
      }
      const next = Math.max(0, Math.min(SEWER_LANE_Y.length - 1, teoStep + delta));
      if (next === teoStep) return;
      teoStep = next;
      hopTimer = 0.14;
      sfx.blip();
      syncBackBtnState();
      if (ambushCfg && ambushState === 'idle' && teoStep === ambushTriggerStep) {
        ambushState = 'charging';
        const dir = ambushCfg.dir ?? -1;
        ninjaLead = {
          x: dir < 0 ? 1420 : -140,
          y: SEWER_LANE_Y[ambushTriggerStep],
          dir,
          speed: ambushCfg.speed ?? 1020,
          speech: ambushCfg.speech || L('Đường tắt dưới cống cũng của cô nha!! 🛵💨', 'Sewer shortcut is MY lane too!! 🛵💨')
        };
        crossSubEl.textContent = L(
          '⚠️ CẨN THẬN!! CÓ TIẾNG CÒI XE HONDA LEAD GIỮA CỐNG?! 🛵💨',
          '⚠️ WAIT!! IS THAT A HONDA LEAD HORN IN THE SEWER?! 🛵💨'
        );
      } else if (teoStep === startStep) {
        crossSubEl.textContent = defaultSubText;
      }
    };

    const moveHorizontal = deltaX => {
      if (!active || fell || hitByNinja || reachedGoal || ctx.isFinished() || ambushState === 'charging') return;
      teoX = Math.max(44, Math.min(1236, teoX + deltaX));
      hopTimer = 0.1;
      sfx.blip();
    };

    const onKeyDown = e => {
      if (!active || fell || hitByNinja || reachedGoal || ctx.isFinished()) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        if (!e.repeat) moveVertical(-1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        if (!e.repeat) moveVertical(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        if (!e.repeat) moveHorizontal(-48);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        if (!e.repeat) moveHorizontal(48);
      }
    };

    const onBackBtn = e => {
      e.stopPropagation();
      if (!active || fell || reachedGoal || ctx.isFinished()) return;
      if (teoStep !== startStep) {
        sfx.click();
        crossSubEl.textContent = L(
          '⚠️ Đang đứng giữa dòng không quay về được đâu — nhảy về bờ xuất phát đã!',
          '⚠️ Can\'t turn back mid-canal — hop back onto the starting bank first!'
        );
        return;
      }
      sfx.click();
      stop();
      ctx.run(async () => {
        if (ctx.isFinished()) return;
        onBack?.(direction);
        await ctx.wait(60);
      });
    };

    crossingAbort = new AbortController();
    const { signal } = crossingAbort;

    window.addEventListener('keydown', onKeyDown, { signal });
    btnUp.addEventListener('click', e => { e.stopPropagation(); moveVertical(-1); }, { signal });
    btnDown.addEventListener('click', e => { e.stopPropagation(); moveVertical(1); }, { signal });
    btnLeft.addEventListener('click', e => { e.stopPropagation(); moveHorizontal(-48); }, { signal });
    btnRight.addEventListener('click', e => { e.stopPropagation(); moveHorizontal(48); }, { signal });
    btnBack.addEventListener('click', onBackBtn, { signal });

    ctx.run(
      () =>
        new Promise(resolve => {
          let lastTs = performance.now();
          signal.addEventListener('abort', () => resolve(), { once: true });
          const c2d = canvas.getContext('2d');

          const tick = now => {
            if (!active || ctx.isFinished() || signal.aborted) {
              resolve();
              return;
            }

            const dt = Math.min(0.05, (now - lastTs) / 1000);
            lastTs = now;

            if (hitByNinja && ninjaLead) {
              teoLaunch.x += teoLaunch.vx * dt;
              teoLaunch.y += teoLaunch.vy * dt;
              teoLaunch.rot += teoLaunch.vrot * dt;
              ninjaLead.x += ninjaLead.dir * ninjaLead.speed * dt;
            }

            if (!fell && !hitByNinja && !reachedGoal) {
              // Spawn platform mới thưa hơn nữa (minDist > 480, timer 2.85..4.5s)
              for (let li = 0; li < WATER_LANES.length; li++) {
                const cfg = WATER_LANES[li];
                laneTimers[li] -= dt;
                if (laneTimers[li] <= 0) {
                  const spawnX = cfg.dir > 0 ? -160 : 1440;
                  const minDist = platforms
                    .filter(p => p.laneIdx === li)
                    .reduce((m, p) => Math.min(m, Math.abs(p.x - spawnX)), Infinity);
                  if (minDist > 480) {
                    platforms.push(makePlatform(li, spawnX));
                    laneTimers[li] = (2.85 + Math.random() * 1.65) / speedMult;
                  } else {
                    laneTimers[li] = 0.4;
                  }
                }
              }

              for (let i = platforms.length - 1; i >= 0; i--) {
                const p = platforms[i];
                p.x += p.dir * p.baseSpeed * speedMult * dt;
                if (p.x < -280 || p.x > 1560) platforms.splice(i, 1);
              }
            }

            const targetY = SEWER_LANE_Y[teoStep];
            teoY += (targetY - teoY) * Math.min(1, dt * 22);
            if (Math.abs(targetY - teoY) < 0.8) teoY = targetY;
            if (hopTimer > 0) hopTimer = Math.max(0, hopTimer - dt);

            if (!fell && !hitByNinja && !reachedGoal) {
              if (ambushState === 'charging' && ninjaLead) {
                ninjaLead.x += ninjaLead.dir * ninjaLead.speed * dt;
                if (Math.abs(ninjaLead.x - teoX) < 52) {
                  hitByNinja = true;
                  teoLaunch = {
                    x: teoX + ninjaLead.dir * 32,
                    y: teoY - 14,
                    vx: ninjaLead.dir * 720,
                    vy: -420,
                    rot: ninjaLead.dir * 0.65,
                    vrot: ninjaLead.dir * 14
                  };
                  crashTextPos = { x: teoX, y: teoY - 36 };
                }
              }

              const isWaterLane = WATER_STEP_TO_LANE[teoStep] !== undefined;
              if (!hitByNinja && isWaterLane && Math.abs(teoY - targetY) < 12) {
                const riding = platforms.find(
                  p => p.step === teoStep && Math.abs(teoX - p.x) <= p.w / 2 - 6
                );
                if (riding) {
                  teoX += riding.dir * riding.baseSpeed * speedMult * dt;
                  if (teoX < 36 || teoX > 1244) {
                    fell = true;
                    splashPos = { x: teoX, y: teoY };
                    fallReason = L(
                      'Mải đứng hóng gió trên khúc gỗ — trôi tuột ra ngoài rìa cống luôn 🤡🌊',
                      'Zone-out riding the log—drifted straight off the edge of the sewer 🤡🌊'
                    );
                  }
                } else {
                  fell = true;
                  splashPos = { x: teoX, y: teoY };
                  fallReason = L(
                    'Nhảy hụt khúc gỗ! Tèo thành cá trê luôn rồi 🤡',
                    'Missed the log! Tèo just became a sewer catfish 🤡'
                  );
                }
              }

              if (!fell && teoStep === goalStep && Math.abs(teoY - targetY) < 3) {
                reachedGoal = true;
              }
            }

            if (c2d) {
              const m = getBackdropMetrics(stageEl);
              const dpr = Math.min(window.devicePixelRatio || 1, 2);
              const targetW = Math.round(m.w * dpr);
              const targetH = Math.round(m.h * dpr);
              if (canvas.width !== targetW || canvas.height !== targetH) {
                canvas.width = targetW;
                canvas.height = targetH;
              }

              c2d.setTransform(1, 0, 0, 1, 0, 0);
              c2d.clearRect(0, 0, targetW, targetH);
              c2d.setTransform(dpr * m.scale, 0, 0, dpr * m.scale, dpr * m.offsetX, dpr * m.offsetY);

              // Vẽ vòng đích xanh lá trên bờ đích
              c2d.save();
              c2d.strokeStyle = '#22c55e';
              c2d.fillStyle = 'rgba(34, 197, 94, 0.25)';
              c2d.lineWidth = 3;
              c2d.beginPath();
              c2d.arc(640, SEWER_LANE_Y[goalStep], 22, 0, Math.PI * 2);
              c2d.fill();
              c2d.stroke();
              c2d.restore();

              platforms.forEach(p => drawFloatingPlatform(c2d, p, toxicMode));

              const hopScale = hopTimer > 0 ? 1 + Math.sin((hopTimer / 0.14) * Math.PI) * 0.2 : 1;
              if (hitByNinja) {
                drawTopDownTeo(c2d, teoLaunch.x, teoLaunch.y, direction === 'to_back' ? 1 : -1, 1.05, true, teoLaunch.rot);
              } else {
                drawTopDownTeo(c2d, teoX, teoY, direction === 'to_back' ? 1 : -1, hopScale, fell);
              }

              if (ninjaLead && ninjaLead.x > -300 && ninjaLead.x < 1600) {
                drawTopDownNinjaLead(c2d, ninjaLead, now);
              }

              if (hitByNinja && crashTextPos) {
                c2d.save();
                c2d.fillStyle = '#ef4444';
                c2d.strokeStyle = '#0f172a';
                c2d.lineWidth = 4;
                c2d.font = '900 28px "Segoe UI", sans-serif';
                c2d.textAlign = 'center';
                c2d.strokeText('💥 RẦM!!', crashTextPos.x, crashTextPos.y);
                c2d.fillText('💥 RẦM!!', crashTextPos.x, crashTextPos.y);
                c2d.restore();
              } else if (fell && splashPos) {
                c2d.save();
                c2d.strokeStyle = '#5eead4';
                c2d.lineWidth = 4;
                c2d.beginPath();
                c2d.arc(splashPos.x, splashPos.y, 34, 0, Math.PI * 2);
                c2d.stroke();

                c2d.font = '900 30px "Segoe UI", sans-serif';
                c2d.textAlign = 'center';
                c2d.lineWidth = 5;
                c2d.strokeStyle = '#0f172a';
                c2d.fillStyle = '#5eead4';
                c2d.strokeText('💦 TŨM!!', splashPos.x, splashPos.y - 34);
                c2d.fillText('💦 TŨM!!', splashPos.x, splashPos.y - 34);
                c2d.restore();
              }
            }

            if (hitByNinja) {
              stop();
              ctx.finish();
              sfx.zap();
              ctx.shakeStage(380);
              ctx.run(async () => {
                await ctx.wait(720);
                if (ambushCfg?.onCrash) {
                  ambushCfg.onCrash();
                } else {
                  ctx.lose(
                    L('🛵 NINJA LEAD ĐỘN THỔ!!', '🛵 UNDERGROUND NINJA LEAD!!'),
                    L(
                      'Dưới cống ngầm giữa đảo nghỉ mà cô vẫn phóng xe tay ga tới tông Tèo được?! Game troll mà đòi hỏi gì 🤡🛵💨',
                      'Even on a concrete island 5 meters underground, Ninja Lead still finds you?! It’s a troll game, what did you expect 🤡🛵💨'
                    )
                  );
                }
              });
              resolve();
              return;
            }

            if (fell) {
              stop();
              ctx.finish();
              sfx.zap();
              ctx.shakeStage(380);
              ctx.run(async () => {
                await ctx.wait(560);
                if (onFall) {
                  onFall(fallReason);
                } else {
                  ctx.lose(
                    L('🤢 RỚT XUỐNG NƯỚC CỐNG!', '🤢 FELL INTO THE SEWER!'),
                    fallReason
                  );
                }
              });
              resolve();
              return;
            }

            if (reachedGoal) {
              stop();
              sfx.pickup();
              ctx.run(async () => {
                await ctx.wait(240);
                if (ctx.isFinished()) return;
                onSuccess?.(direction);
                await ctx.wait(60);
              });
              resolve();
              return;
            }

            rafId = requestAnimationFrame(tick);
          };

          rafId = requestAnimationFrame(tick);
          if (ctx.isFinished()) stop();
        })
    );
  };

  return {
    start,
    stop,
    hideUI,
    isActive: () => active,
    hudEl
  };
}
