export const level30 = {
  id: 'level_30',
  title: 'Màn 30: Đường Ai Nấy Đi',
  hint: 'Vẽ đường cho Tèo vào Cổng Phụ và Thầy vào Cổng Chính sao cho 2 đường KHÔNG giao nhau! ✏️',
  hints: [
    'Nếu nối thẳng chéo qua nhau thành chữ X thì hai đường sẽ cắt nhau — và Thầy Hiệu Trưởng sẽ tự canh tốc độ để gõ đầu Tèo đúng ngay tại điểm giao nhau!',
    'Cả mép trái (sau lưng Tèo & Thầy) lẫn mép phải (phía sau 2 cổng) đều còn rất nhiều khoảng trống! Hãy vẽ cho 1 người đi vòng ra ngoài né đường người kia — và nhớ né ô "🎮 Quán Net" màu xanh ở dưới nhé!',
    {
      text: '1) Kéo từ Tèo (xanh) nối thẳng xuống 🚪 Cổng Phụ.\n2) Kéo từ Thầy Hiệu Trưởng (đỏ) vòng sang mép trái rồi vòng qua trên đầu Tèo để vào 🏫 Cổng Chính (không cắt đường xanh)!',
      getTargets: () => [
        { el: '#m30-node-teo', label: '1️⃣ Kéo Tèo -> Cổng Phụ' },
        { el: '#m30-gate-sub', label: '🚪 Đích của Tèo' },
        { el: '#m30-node-principal', label: '2️⃣ Vòng né -> Cổng Chính' },
        { el: '#m30-gate-main', label: '🏫 Đích của Thầy' }
      ]
    }
  ],
  scene: 'school_front',
  actors: {
    teo: {
      left: '24%',
      bottom: '50%',
      zIndex: 14,
      width: 'clamp(72px, 7.2vw, 98px)',
      height: 'clamp(96px, 9.6vw, 130px)',
      mood: 'confused',
      speech: ''
    },
    principal: {
      left: '24%',
      bottom: '20%',
      zIndex: 14,
      width: 'clamp(76px, 7.6vw, 104px)',
      height: 'clamp(100px, 10vw, 136px)',
      mood: 'strict',
      speech: ''
    }
  },

  setup(ctx) {
    const { hud, sfx, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');

    hud.setBadge('⏰ 09:30 (TRỄ!)', { variant: 'danger', date: 'Thứ 4, 12/03/20XX' });

    // Bảng Top-Down tối giản phủ lên stage
    const boardEl = document.createElement('div');
    boardEl.id = 'm30-board';
    boardEl.innerHTML = `
      <div class="m30-topbar">
        <span>✏️ Kéo vẽ đường: <b class="c-teo">Tèo ➔ 🚪 Cổng Phụ</b> &amp; <b class="c-pri">Thầy ➔ 🏫 Cổng Chính</b> (Không được cắt nhau!)</span>
        <button type="button" id="m30-clear-btn" class="tk-btn">🧹 Vẽ lại</button>
      </div>
      <svg id="m30-svg" xmlns="http://www.w3.org/2000/svg">
        <path id="m30-path-teo" fill="none" stroke="#0284c7" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 8" />
        <path id="m30-path-principal" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 8" />
        <circle id="m30-hit-marker" cx="0" cy="0" r="18" fill="rgba(239,68,68,0.28)" stroke="#dc2626" stroke-width="4" style="display:none;" />
      </svg>
      <div id="m30-node-teo" class="m30-ring m30-ring-teo"><span>TÈO</span></div>
      <div id="m30-node-principal" class="m30-ring m30-ring-pri"><span>THẦY</span></div>
      <div id="m30-gate-main" class="m30-gate m30-gate-main">
        <div class="m30-gate-icon">🏫</div>
        <div class="m30-gate-title">CỔNG CHÍNH</div>
        <div class="m30-gate-note">(Của Thầy)</div>
      </div>
      <div id="m30-gate-sub" class="m30-gate m30-gate-sub">
        <div class="m30-gate-icon">🚪</div>
        <div class="m30-gate-title">CỔNG PHỤ</div>
        <div class="m30-gate-note">(Của Tèo)</div>
      </div>
      <div id="m30-net-cafe" class="m30-gate m30-gate-sub m30-gate-net">
        <div class="m30-gate-icon">🎮</div>
        <div class="m30-gate-title">QUÁN NET</div>
        <div class="m30-gate-note">(Mở 24/7)</div>
      </div>
    `;
    ctx.overlay(boardEl);

    const bonkFxEl = document.createElement('div');
    bonkFxEl.id = 'm30-bonk-fx';
    bonkFxEl.textContent = '💥 BỐP!!';
    ctx.overlay(bonkFxEl);

    const svgEl = boardEl.querySelector('#m30-svg');
    const pathTeoEl = boardEl.querySelector('#m30-path-teo');
    const pathPriEl = boardEl.querySelector('#m30-path-principal');
    const hitMarkerEl = boardEl.querySelector('#m30-hit-marker');
    const clearBtn = boardEl.querySelector('#m30-clear-btn');

    const nodeTeoEl = boardEl.querySelector('#m30-node-teo');
    const nodePriEl = boardEl.querySelector('#m30-node-principal');
    const gateMainEl = boardEl.querySelector('#m30-gate-main');
    const gateSubEl = boardEl.querySelector('#m30-gate-sub');
    const netCafeEl = boardEl.querySelector('#m30-net-cafe');

    // Đặt cả 2 actor căn tâm theo (x, y) của bảng top-down
    [teo, principal].forEach(actor => {
      actor.el.style.bottom = 'auto';
      actor.el.style.transform = 'translate(-50%, -50%)';
      actor.el.style.pointerEvents = 'none';
      actor.el.style.zIndex = '14';
    });

    const getBoardAnchors = () => {
      const rect = boardEl.getBoundingClientRect();
      return {
        rect,
        teoStart: { x: rect.width * 0.24, y: rect.height * 0.36 },
        priStart: { x: rect.width * 0.24, y: rect.height * 0.72 },
        gateMain: { x: rect.width * 0.76, y: rect.height * 0.36 },
        gateSub: { x: rect.width * 0.76, y: rect.height * 0.72 },
        netCafe: { x: rect.width * 0.5, y: rect.height * 0.84 }
      };
    };

    const placeActorAt = (actor, pt) => {
      actor.el.style.left = `${pt.x}px`;
      actor.el.style.top = `${pt.y}px`;
    };

    const syncStaticLayout = () => {
      const a = getBoardAnchors();
      svgEl.setAttribute('viewBox', `0 0 ${a.rect.width} ${a.rect.height}`);

      const placeBox = (el, pt) => {
        el.style.left = `${pt.x}px`;
        el.style.top = `${pt.y}px`;
      };
      placeBox(nodeTeoEl, a.teoStart);
      placeBox(nodePriEl, a.priStart);
      placeBox(gateMainEl, a.gateMain);
      placeBox(gateSubEl, a.gateSub);
      placeBox(netCafeEl, a.netCafe);

      if (!running) {
        placeActorAt(teo, a.teoStart);
        placeActorAt(principal, a.priStart);
      }
    };

    let teoPoints = null;
    let teoTarget = null; // 'gateSub' | 'netCafe' | null
    let priPoints = null;
    let activeDraw = null; // { who: 'teo' | 'pri', points: [{x,y}] }
    let running = false;
    let rafId = null;

    ctx.onCleanup(() => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      teo.el.style.transform = '';
      teo.el.style.pointerEvents = '';
      principal.el.style.transform = '';
      principal.el.style.pointerEvents = '';
    });

    const toSvgPath = pts => {
      if (!pts || pts.length === 0) return '';
      return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    };

    const renderPaths = () => {
      const tPts = activeDraw?.who === 'teo' ? activeDraw.points : teoPoints;
      const pPts = activeDraw?.who === 'pri' ? activeDraw.points : priPoints;
      pathTeoEl.setAttribute('d', toSvgPath(tPts));
      pathPriEl.setAttribute('d', toSvgPath(pPts));
      nodeTeoEl.classList.toggle('done', Boolean(teoPoints));
      nodePriEl.classList.toggle('done', Boolean(priPoints));
      gateSubEl.classList.toggle('done', Boolean(teoPoints && teoTarget === 'gateSub'));
      netCafeEl.classList.toggle('done', Boolean(teoPoints && teoTarget === 'netCafe'));
      gateMainEl.classList.toggle('done', Boolean(priPoints));
    };

    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

    // Hình học giải tích: tính giao điểm đầu tiên của 2 đường polyline
    const computeCumulativeDistances = pts => {
      const cum = [0];
      for (let i = 1; i < pts.length; i++) {
        cum.push(cum[i - 1] + dist(pts[i - 1], pts[i]));
      }
      return cum;
    };

    const sampleAtDistance = (pts, cum, targetDist) => {
      if (targetDist <= 0) return pts[0];
      const total = cum[cum.length - 1];
      if (targetDist >= total) return pts[pts.length - 1];
      for (let i = 1; i < cum.length; i++) {
        if (targetDist <= cum[i]) {
          const segLen = cum[i] - cum[i - 1] || 1;
          const t = (targetDist - cum[i - 1]) / segLen;
          return {
            x: pts[i - 1].x + t * (pts[i].x - pts[i - 1].x),
            y: pts[i - 1].y + t * (pts[i].y - pts[i - 1].y)
          };
        }
      }
      return pts[pts.length - 1];
    };

    const segmentIntersection = (a1, a2, b1, b2) => {
      const dxA = a2.x - a1.x;
      const dyA = a2.y - a1.y;
      const dxB = b2.x - b1.x;
      const dyB = b2.y - b1.y;
      const denom = dxA * dyB - dyA * dxB;
      if (Math.abs(denom) < 1e-6) return null;

      const dxAB = b1.x - a1.x;
      const dyAB = b1.y - a1.y;
      const t = (dxAB * dyB - dyAB * dxB) / denom;
      const u = (dxAB * dyA - dyAB * dxA) / denom;

      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
        return {
          t,
          u,
          point: { x: a1.x + t * dxA, y: a1.y + t * dyA }
        };
      }
      return null;
    };

    const findFirstIntersection = (ptsA, ptsB) => {
      const cumA = computeCumulativeDistances(ptsA);
      const cumB = computeCumulativeDistances(ptsB);
      let best = null;

      for (let i = 0; i < ptsA.length - 1; i++) {
        for (let j = 0; j < ptsB.length - 1; j++) {
          const hit = segmentIntersection(ptsA[i], ptsA[i + 1], ptsB[j], ptsB[j + 1]);
          if (!hit) continue;
          const dA = cumA[i] + hit.t * dist(ptsA[i], ptsA[i + 1]);
          const dB = cumB[j] + hit.u * dist(ptsB[j], ptsB[j + 1]);
          const score = dA + dB;
          if (!best || score < best.score) {
            best = { point: hit.point, dA, dB, score };
          }
        }
      }

      return { cumA, cumB, hit: best };
    };

    // Kiểm tra xem đường đi của Tèo có chạm vào Quán Net (bẫy màu xanh) hay không
    const findNetHitDistance = (pts, cum, netCenter, radius = 44) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const lenSq = dx * dx + dy * dy;
        const t = lenSq > 0 ? Math.max(0, Math.min(1, ((netCenter.x - a.x) * dx + (netCenter.y - a.y) * dy) / lenSq)) : 0;
        const closest = { x: a.x + t * dx, y: a.y + t * dy };
        if (dist(closest, netCenter) <= radius) {
          return cum[i] + t * Math.sqrt(lenSq);
        }
      }
      return null;
    };

    const animateAlong = (durationMs, onStep) =>
      new Promise((resolve, reject) => {
        const start = performance.now();
        const tick = now => {
          if (ctx.isFinished() && !running) {
            reject(new Error('aborted'));
            return;
          }
          const progress = Math.min(1, (now - start) / durationMs);
          onStep(progress);
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            rafId = null;
            resolve();
          }
        };
        rafId = requestAnimationFrame(tick);
      });

    const startSimulation = () => {
      if (running || ctx.isFinished() || !teoPoints || !priPoints) return;
      running = true;
      ctx.finish();
      clearBtn.style.display = 'none';

      const { cumA, cumB, hit } = findFirstIntersection(teoPoints, priPoints);
      const totalTeo = cumA[cumA.length - 1];
      const totalPri = cumB[cumB.length - 1];

      // ƯU TIÊN 1: ĐỤNG THẦY TRƯỚC MỚI TỚI ĐỊA ĐIỂM!
      if (hit) {
        // HAI ĐƯỜNG GIAO NHAU -> Scale tốc độ sao cho cả hai cùng chạm điểm giao nhau ở đúng 1 tích tắc!
        const hitDuration = Math.max(950, Math.min(2200, Math.max(hit.dA, hit.dB) * 3.1));
        teo.setMood('troll', 'Chạy lẹ thôi... ủa khoan?! 🏃');
        principal.setMood('troll', 'Hehe để thầy chỉnh tốc độ khớp đúng ngã tư nhé em 🤡📏');

        ctx.run(async () => {
          await animateAlong(hitDuration, p => {
            placeActorAt(teo, sampleAtDistance(teoPoints, cumA, p * hit.dA));
            placeActorAt(principal, sampleAtDistance(priPoints, cumB, p * hit.dB));
          });

          sfx.zap();
          hitMarkerEl.setAttribute('cx', hit.point.x.toFixed(1));
          hitMarkerEl.setAttribute('cy', hit.point.y.toFixed(1));
          hitMarkerEl.style.display = 'block';
          bonkFxEl.style.left = `${hit.point.x}px`;
          bonkFxEl.style.top = `${hit.point.y - 42}px`;
          bonkFxEl.style.display = 'block';
          await ctx.shakeStage(320);

          principal.setMood('rage', 'BỐP!! Tới đúng điểm giao nhau cùng một giây luôn nha Tèo!! 📏💥');
          teo.setMood('cry', 'Á!! Sao thầy tự scale tốc độ khớp từng mili-giây luôn vậy?! 😭💥');
          await ctx.wait(1150);

          ctx.lose(
            '💥 ĐỤNG ĐẦU NGAY NGÃ TƯ!',
            'Hai đường đi giao nhau — Thầy Hiệu Trưởng tự điều chỉnh tốc độ để gặp Tèo đúng điểm giao nhau và gõ đầu tại trận 🤡📏'
          );
        });
        return;
      }

      // ƯU TIÊN 2: Không đụng Thầy, kiểm tra xem Tèo có rẽ vào Quán Net (bẫy màu xanh) không!
      const a = getBoardAnchors();
      const netDist = teoTarget === 'netCafe' ? totalTeo : findNetHitDistance(teoPoints, cumA, a.netCafe);
      if (netDist !== null) {
        const ratio = totalTeo > 0 ? netDist / totalTeo : 1;
        const priStopDist = ratio * totalPri;
        const netDuration = Math.max(1050, Math.min(2300, Math.max(netDist, priStopDist) * 3.0));
        teo.setMood('troll', 'Ô màu xanh đẹp quá!! Vô Quán Net làm ván game thôi!! 🎮🤡');
        principal.setMood('strict', 'Thầy đi về Cổng Chính đây... ủa khoan nó chạy đi đâu vậy?!');

        ctx.run(async () => {
          await animateAlong(netDuration, p => {
            placeActorAt(teo, sampleAtDistance(teoPoints, cumA, p * netDist));
            placeActorAt(principal, sampleAtDistance(priPoints, cumB, p * priStopDist));
          });

          sfx.zap();
          await teo.fadeOut(420);
          principal.setMood('troll', 'À... thấy Quán Net màu xanh nên tưởng là cổng trường luôn hả em?! Cúp học nhé 🤡');
          await ctx.wait(950);

          ctx.lose(
            '🎮 BỎ HỌC ĐI NET!',
            'Quán Net cũng màu xanh giống Tèo nhưng là bẫy đó! Không đụng Thầy nhưng Tèo lại chui thẳng vô quán game rồi 🤡'
          );
        });
        return;
      }

      // KHÔNG GIAO NHAU -> Đường ai nấy đi, Tèo vào Cổng Phụ bình yên!
      const walkDuration = Math.max(1250, Math.min(2500, Math.max(totalTeo, totalPri) * 3.0));
      teo.setMood('troll', 'Đường ai nấy đi nha thầy!! Em lủi Cổng Phụ đây 🤡💨');
      principal.setMood('strict', 'Khoan... sao thầy chạy thẳng ra Cổng Chính không đụng em chỗ nào vậy?!');

      ctx.run(async () => {
        await animateAlong(walkDuration, p => {
          placeActorAt(teo, sampleAtDistance(teoPoints, cumA, p * totalTeo));
          placeActorAt(principal, sampleAtDistance(priPoints, cumB, p * totalPri));
        });

        sfx.clock();
        await Promise.all([teo.fadeOut(450), principal.fadeOut(450)]);
        await ctx.wait(350);

        ctx.win(
          '🎉 QUA MÀN 30 — ĐƯỜNG AI NẤY ĐI!',
          'Vẽ đường vòng né nhau hoàn hảo! Thầy Hiệu Trưởng chạy thẳng vô Cổng Chính còn Tèo lủi êm qua Cổng Phụ — tạm nghỉ ở đây chờ các màn cập nhật bựa hơn phía sau nhé! 🤡🚀'
        );
      });
    };

    const getBoardPos = e => {
      const rect = boardEl.getBoundingClientRect();
      return {
        x: Math.max(14, Math.min(rect.width - 14, e.clientX - rect.left)),
        y: Math.max(66, Math.min(rect.height - 14, e.clientY - rect.top))
      };
    };

    ctx.on(boardEl, 'pointerdown', e => {
      if (running || ctx.isFinished() || e.target.closest('#m30-clear-btn')) return;
      const a = getBoardAnchors();
      const pos = getBoardPos(e);

      const hitTeo = dist(pos, a.teoStart) <= 56;
      const hitPri = dist(pos, a.priStart) <= 56;
      if (!hitTeo && !hitPri) return;

      sfx.click();
      boardEl.setPointerCapture?.(e.pointerId);
      if (hitTeo) {
        teoPoints = null;
        teoTarget = null;
        activeDraw = { who: 'teo', points: [a.teoStart] };
        teo.say('Kéo tới 🚪 Cổng Phụ (né Thầy & né Quán Net!)');
      } else {
        priPoints = null;
        activeDraw = { who: 'pri', points: [a.priStart] };
        principal.say('Kéo thầy về 🏫 Cổng Chính đi em...');
      }
      renderPaths();
    });

    ctx.on(boardEl, 'pointermove', e => {
      if (!activeDraw || running || ctx.isFinished()) return;
      const pos = getBoardPos(e);
      const pts = activeDraw.points;
      if (dist(pts[pts.length - 1], pos) >= 10) {
        pts.push(pos);
        renderPaths();
      }
    });

    const finishStroke = e => {
      if (!activeDraw || running || ctx.isFinished()) return;
      const a = getBoardAnchors();
      const pos = getBoardPos(e);
      const { who, points } = activeDraw;
      activeDraw = null;

      if (who === 'teo') {
        if (dist(pos, a.gateMain) <= 58) {
          sfx.zap();
          teo.say('Ơ kìa! Đó là 🏫 Cổng Chính của Thầy mà, Tèo phải đi 🚪 Cổng Phụ cơ!');
          renderPaths();
          return;
        }
        if (dist(pos, a.netCafe) <= 60 && points.length >= 2) {
          points.push(a.netCafe);
          teoPoints = points;
          teoTarget = 'netCafe';
          sfx.blip();
          teo.say('Xong đường của Tèo rồi! ✅');
        } else if (dist(pos, a.gateSub) <= 64 && points.length >= 2) {
          points.push(a.gateSub);
          teoPoints = points;
          teoTarget = 'gateSub';
          sfx.blip();
          teo.say('Xong đường của Tèo rồi! ✅');
        }
      } else {
        if (dist(pos, a.gateSub) <= 58) {
          sfx.zap();
          principal.say('Nhầm rồi! Thầy Hiệu Trưởng phải về 🏫 Cổng Chính ở trên cơ!');
          renderPaths();
          return;
        }
        if (dist(pos, a.netCafe) <= 58) {
          sfx.zap();
          principal.say('Thầy đi dạy chứ có vô 🎮 Quán Net chơi game đâu!! Kéo về 🏫 Cổng Chính cơ!');
          renderPaths();
          return;
        }
        if (dist(pos, a.gateMain) <= 64 && points.length >= 2) {
          points.push(a.gateMain);
          priPoints = points;
          sfx.blip();
          principal.say('Xong đường của Thầy! ✅');
        }
      }

      renderPaths();
      if (teoPoints && priPoints) {
        startSimulation();
      }
    };

    ctx.on(boardEl, 'pointerup', finishStroke);
    ctx.on(boardEl, 'pointercancel', () => {
      activeDraw = null;
      renderPaths();
    });

    ctx.on(clearBtn, 'click', e => {
      e.stopPropagation();
      if (running || ctx.isFinished()) return;
      sfx.click();
      teoPoints = null;
      teoTarget = null;
      priPoints = null;
      activeDraw = null;
      renderPaths();
    });

    requestAnimationFrame(syncStaticLayout);
    ctx.on(window, 'resize', () => {
      if (!running && !ctx.isFinished()) {
        teoPoints = null;
        teoTarget = null;
        priPoints = null;
        activeDraw = null;
        syncStaticLayout();
        renderPaths();
      }
    });
  }
};
