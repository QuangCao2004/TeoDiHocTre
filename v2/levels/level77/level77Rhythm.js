/**
 * FNF-style 4-lane rhythm battle controller for Level 77.
 * Phase 1 (Warmup, 0..8.8s): Friendly 115 BPM call-and-response.
 * Phase 2 (Ballistic Ruler, 8.8s+): Absurd FNF mod spam + Ruler Mines + health drain!
 */
import { LANE_META, buildArrowSvg } from './level77Assets.js';

const KEY_TO_LANE = {
  ArrowLeft: 0,
  ArrowDown: 1,
  ArrowUp: 2,
  ArrowRight: 3
};

const SONG_DURATION = 60.0; // 1-minute full FNF track
const PHASE2_START_TIME = 8.8; // seconds into battle
const HIT_SICK = 0.065;
const HIT_GOOD = 0.125;
const HIT_BAD = 0.175;
const MISS_WINDOW = 0.195;

function buildWarmupChart() {
  const beat = 60 / 115; // ~0.5217s
  const notes = [];
  let id = 1;

  // Bar 1-2: Principal sings 4 notes (last note held!), Tèo answers 4 notes
  const p1 = [0, 2, 1, 3];
  p1.forEach((lane, i) => {
    notes.push({
      id: id++,
      side: 'boss',
      lane,
      time: 0.8 + i * beat * 0.75,
      kind: 'normal',
      duration: i === p1.length - 1 ? 0.38 : 0
    });
  });
  p1.forEach((lane, i) => {
    notes.push({
      id: id++,
      side: 'player',
      lane,
      time: 0.8 + (4 + i) * beat * 0.75,
      kind: 'normal',
      duration: i === p1.length - 1 ? 0.38 : 0
    });
  });

  // Bar 3-4: Principal sings 6 notes (last note held!), Tèo answers 6 notes
  const p2 = [1, 2, 3, 2, 0, 3];
  const base2 = 0.8 + 8.5 * beat * 0.75;
  p2.forEach((lane, i) => {
    notes.push({
      id: id++,
      side: 'boss',
      lane,
      time: base2 + i * beat * 0.65,
      kind: 'normal',
      duration: i === p2.length - 1 ? 0.45 : 0
    });
  });
  p2.forEach((lane, i) => {
    notes.push({
      id: id++,
      side: 'player',
      lane,
      time: base2 + (6.5 + i) * beat * 0.65,
      kind: 'normal',
      duration: i === p2.length - 1 ? 0.45 : 0
    });
  });

  return notes;
}

export function createFnfRhythmController({
  bossTrackEl,
  playerTrackEl,
  bossReceptors,
  playerReceptors,
  audio,
  onBeat,
  onSing,
  onJudge,
  onStats,
  onPhase2,
  onGameOver,
  onSongClear
}) {
  let running = false;
  let paused = false;
  let pauseStartedAt = 0;
  let rafId = null;
  let startPerf = 0;
  let songTime = 0;
  let phase = 1;
  let nextBeatStep = 0;
  let nextSpamTime = PHASE2_START_TIME + 0.55;
  let nextNoteId = 1000;
  let playerLaneBusyUntil = [0, 0, 0, 0];

  let health = 50; // 0 (Principal wins) .. 100 (Tèo wins)
  let score = 0;
  let misses = 0;
  let combo = 0;
  let lastTickTime = 0;
  let heldLanes = new Set();

  /** @type {Array<{id:number, side:'boss'|'player', lane:number, time:number, duration:number, kind:'normal'|'ruler', hit:boolean, holding:boolean, el:HTMLElement|null, tailEl:HTMLElement|null}>} */
  let notes = [];

  function clampHealth(v) {
    return Math.max(0, Math.min(100, v));
  }

  function emitStats() {
    onStats?.({
      health,
      score,
      misses,
      combo,
      phase,
      elapsed: Math.min(SONG_DURATION, Math.max(0, songTime)),
      duration: SONG_DURATION
    });
  }

  function clearNoteElements() {
    notes.forEach(n => n.el?.remove());
    notes = [];
  }

  function spawnNoteEl(note) {
    const el = document.createElement('div');
    const isHold = (note.duration || 0) > 0;
    el.className = `m77-note m77-lane-${note.lane}${note.kind === 'ruler' ? ' is-ruler' : ''}${isHold ? ' is-hold' : ''}`;

    let tailEl = null;
    if (isHold) {
      tailEl = document.createElement('div');
      tailEl.className = 'm77-sustain-tail';
      tailEl.style.setProperty('--m77-tail-color', LANE_META[note.lane]?.color || '#38bdf8');
      el.appendChild(tailEl);
    }

    const head = document.createElement('div');
    head.className = 'm77-note-head';
    head.innerHTML = buildArrowSvg(note.lane, note.kind === 'ruler' ? 'ruler' : 'note');
    el.appendChild(head);

    const host = note.side === 'boss' ? bossTrackEl : playerTrackEl;
    host?.appendChild(el);
    note.el = el;
    note.tailEl = tailEl;
  }

  function flashReceptor(side, lane, cls = 'is-hit') {
    const arr = side === 'boss' ? bossReceptors : playerReceptors;
    const btn = arr?.[lane];
    if (!btn) return;
    btn.classList.remove('is-hit', 'is-miss');
    void btn.offsetWidth;
    btn.classList.add(cls);
    setTimeout(() => btn.classList.remove(cls), 140);
  }

  function pickFreePlayerLane(atTime, exclude = -1) {
    const candidates = [0, 1, 2, 3].filter(
      l => l !== exclude && playerLaneBusyUntil[l] <= atTime
    );
    if (candidates.length === 0) return -1;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function enqueueSpamBurst(t) {
    // Challenging FNF Mod Spam: sustain notes do NOT pause the other 3 lanes!
    const bossLane = Math.floor(Math.random() * 4);
    const pTime1 = t + 0.1;
    const pLane1 = pickFreePlayerLane(pTime1);
    if (pLane1 < 0) return;

    const roll = Math.random();
    const isHold = roll < 0.18 && pTime1 + 0.55 <= SONG_DURATION - 1.2;
    const isRuler = !isHold && roll >= 0.18 && roll < 0.34;
    const hasDouble = !isHold && !isRuler && roll >= 0.34 && roll < 0.72;
    const holdDur = isHold ? 0.38 + Math.random() * 0.24 : 0;

    notes.push({
      id: nextNoteId++,
      side: 'boss',
      lane: bossLane,
      time: t,
      duration: isHold ? holdDur : 0,
      kind: 'normal',
      hit: false,
      holding: false,
      el: null,
      tailEl: null
    });

    notes.push({
      id: nextNoteId++,
      side: 'player',
      lane: pLane1,
      time: pTime1,
      duration: holdDur,
      kind: isRuler ? 'ruler' : 'normal',
      hit: false,
      holding: false,
      el: null,
      tailEl: null
    });
    if (holdDur > 0) {
      playerLaneBusyUntil[pLane1] = pTime1 + holdDur + 0.08;
    }

    if (hasDouble) {
      const pTime2 = t + 0.205;
      const pLane2 = pickFreePlayerLane(pTime2, pLane1);
      if (pLane2 >= 0) {
        notes.push({
          id: nextNoteId++,
          side: 'player',
          lane: pLane2,
          time: pTime2,
          duration: 0,
          kind: 'normal',
          hit: false,
          holding: false,
          el: null,
          tailEl: null
        });
      }
    }
  }

  function handlePlayerInput(lane) {
    if (!running) return;
    heldLanes.add(lane);
    flashReceptor('player', lane, 'is-hit');

    // Find closest unhit, non-holding player note in this lane within HIT_BAD
    let best = null;
    let bestAbs = Infinity;
    for (const n of notes) {
      if (n.side !== 'player' || n.hit || n.holding || n.lane !== lane) continue;
      const diff = Math.abs(n.time - songTime);
      if (diff <= HIT_BAD && diff < bestAbs) {
        best = n;
        bestAbs = diff;
      }
    }

    if (!best) {
      // Classic FNF: NO ghost-tapping! Wrong/empty presses always penalize in both phases
      audio.playMiss();
      flashReceptor('player', lane, 'is-miss');
      misses += 1;
      combo = 0;
      score = Math.max(0, score - 10);
      health = clampHealth(health - (phase === 1 ? 4.0 : 4.5));
      onJudge?.('miss');
      emitStats();
      if (health <= 0) {
        triggerGameOver();
      }
      return;
    }

    if (best.kind === 'ruler') {
      best.hit = true;
      best.el?.remove();
      best.el = null;
      best.tailEl = null;
      audio.playBonk();
      misses += 1;
      combo = 0;
      health = clampHealth(health - 22);
      onJudge?.('ruler');
      onSing?.('boss', lane, true);
      emitStats();
      if (health <= 0) {
        triggerGameOver();
      }
      return;
    }

    const holdDur = best.duration || 0;
    if (holdDur > 0) {
      best.holding = true;
      best.el?.classList.add('is-holding');
      audio.playVocal('teo', lane, { duration: Math.max(0.18, holdDur) });
    } else {
      best.hit = true;
      best.el?.remove();
      best.el = null;
      best.tailEl = null;
      audio.playVocal('teo', lane, { duration: 0.13 });
    }

    onSing?.('teo', lane);
    combo += 1;

    if (bestAbs <= HIT_SICK) {
      score += 350;
      health = clampHealth(health + (phase === 1 ? 6 : 4.0));
      onJudge?.('sick');
    } else if (bestAbs <= HIT_GOOD) {
      score += 200;
      health = clampHealth(health + (phase === 1 ? 4 : 2.4));
      onJudge?.('good');
    } else {
      score += 100;
      health = clampHealth(health + (phase === 1 ? 2 : 0.9));
      onJudge?.('bad');
    }
    emitStats();
  }

  function triggerGameOver() {
    if (!running) return;
    running = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    onGameOver?.({ score, misses, phase });
  }

  function tick() {
    if (!running || paused) return;
    songTime = (performance.now() - startPerf) / 1000;
    const frameDt = Math.max(0, Math.min(0.1, songTime - lastTickTime));
    lastTickTime = songTime;

    if (songTime >= SONG_DURATION) {
      running = false;
      clearNoteElements();
      emitStats();
      onSongClear?.({ score, misses, health });
      return;
    }

    // Trigger Phase 2 (Ballistic Ruler Spam!)
    if (phase === 1 && songTime >= PHASE2_START_TIME) {
      phase = 2;
      audio.playScratch();
      onPhase2?.();
      emitStats();
    }

    // Beat sequencer
    const stepDur = phase === 1 ? 60 / 115 / 2 : 60 / 164 / 2;
    const expectedStep = Math.floor(songTime / stepDur);
    if (expectedStep > nextBeatStep) {
      nextBeatStep = expectedStep;
      audio.playBeatStep(expectedStep, phase === 2);
      if (expectedStep % 2 === 0) {
        onBeat?.(phase);
      }
      emitStats();
    }

    // Continuously enqueue challenging playable spam in Phase 2 until 1.6s before track end
    if (phase === 2) {
      while (nextSpamTime < songTime + 1.5 && nextSpamTime <= SONG_DURATION - 1.6) {
        enqueueSpamBurst(nextSpamTime);
        nextSpamTime += 0.21;
      }
    }

    const scrollWindow = phase === 1 ? 1.22 : 0.78; // faster, punchier FNF scroll speed
    const trackH = playerTrackEl?.clientHeight || 360;
    const receptorH = playerReceptors?.[0]?.offsetHeight || 68;
    const travelPx = Math.max(120, trackH - receptorH);

    for (let i = notes.length - 1; i >= 0; i--) {
      const n = notes[i];
      if (n.hit) {
        notes.splice(i, 1);
        continue;
      }

      const dt = n.time - songTime;

      // Active sustain/hold notes
      if (n.holding) {
        const remaining = n.time + (n.duration || 0) - songTime;
        if (n.side === 'player') {
          if (!heldLanes.has(n.lane) && remaining > 0.14) {
            n.hit = true;
            n.holding = false;
            n.el?.remove();
            n.el = null;
            n.tailEl = null;
            audio.playMiss();
            flashReceptor('player', n.lane, 'is-miss');
            misses += 1;
            combo = 0;
            score = Math.max(0, score - 10);
            health = clampHealth(health - 3.5);
            onJudge?.('miss');
            emitStats();
            if (health <= 0) {
              triggerGameOver();
              return;
            }
            notes.splice(i, 1);
            continue;
          }
          score += Math.round(180 * frameDt);
          health = clampHealth(health + 4.5 * frameDt);
          if (Math.random() < 0.15) flashReceptor('player', n.lane, 'is-hit');
        }

        if (remaining <= 0) {
          n.hit = true;
          n.holding = false;
          n.el?.remove();
          n.el = null;
          n.tailEl = null;
          if (n.side === 'player') {
            emitStats();
          }
          notes.splice(i, 1);
          continue;
        }

        if (n.el) {
          n.el.style.transform = `translate3d(0, 0px, 0)`;
        }
        if (n.tailEl) {
          const tailH = Math.max(0, Math.round((remaining / scrollWindow) * travelPx));
          n.tailEl.style.height = `${tailH}px`;
        }
        continue;
      }

      // Auto-sing boss notes on time
      if (n.side === 'boss' && dt <= 0) {
        const holdDur = n.duration || 0;
        flashReceptor('boss', n.lane, 'is-hit');
        audio.playVocal('boss', n.lane, { duration: holdDur > 0 ? holdDur : phase === 1 ? 0.13 : 0.08 });
        onSing?.('boss', n.lane);
        if (phase === 2) {
          health = Math.max(10, health - 1.25);
          emitStats();
        }
        if (holdDur > 0) {
          n.holding = true;
          n.el?.classList.add('is-holding');
        } else {
          n.hit = true;
          n.el?.remove();
          n.el = null;
          n.tailEl = null;
          notes.splice(i, 1);
        }
        continue;
      }

      // Missed player note
      if (n.side === 'player' && dt < -MISS_WINDOW) {
        n.hit = true;
        n.el?.remove();
        n.el = null;
        n.tailEl = null;
        if (n.kind === 'normal') {
          audio.playMiss();
          misses += 1;
          combo = 0;
          score = Math.max(0, score - 10);
          flashReceptor('player', n.lane, 'is-miss');
          if (phase === 1) {
            health = Math.max(28, health - 5);
          } else {
            health = clampHealth(health - 6.8);
          }
          onJudge?.('miss');
          emitStats();
          if (health <= 0) {
            triggerGameOver();
            return;
          }
        }
        notes.splice(i, 1);
        continue;
      }

      // Spawn & position visible notes (scrolling UP like classic FNF!)
      if (dt <= scrollWindow) {
        if (!n.el) spawnNoteEl(n);
        if (n.el) {
          const progress = 1 - dt / scrollWindow;
          const yPx = Math.round((1 - progress) * travelPx);
          n.el.style.transform = `translate3d(0, ${yPx}px, 0)`;
        }
        if (n.tailEl && (n.duration || 0) > 0) {
          const tailH = Math.max(0, Math.round((n.duration / scrollWindow) * travelPx));
          n.tailEl.style.height = `${tailH}px`;
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  return {
    start() {
      this.stop();
      clearNoteElements();
      notes = buildWarmupChart().map(n => ({
        ...n,
        duration: n.duration || 0,
        hit: false,
        holding: false,
        el: null,
        tailEl: null
      }));
      heldLanes.clear();
      playerLaneBusyUntil = [0, 0, 0, 0];
      health = 50;
      score = 0;
      misses = 0;
      combo = 0;
      phase = 1;
      nextBeatStep = -1;
      nextSpamTime = PHASE2_START_TIME + 0.45;
      startPerf = performance.now();
      songTime = 0;
      lastTickTime = 0;
      paused = false;
      running = true;
      emitStats();
      rafId = requestAnimationFrame(tick);
    },

    pause() {
      if (!running || paused) return;
      paused = true;
      pauseStartedAt = performance.now();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },

    resume() {
      if (!running || !paused) return;
      startPerf += performance.now() - pauseStartedAt;
      paused = false;
      rafId = requestAnimationFrame(tick);
    },

    stop({ shatter = false } = {}) {
      running = false;
      paused = false;
      heldLanes.clear();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (shatter) {
        notes.forEach(n => {
          if (n.el) {
            n.el.classList.add('is-shatter');
            const el = n.el;
            setTimeout(() => el.remove(), 550);
          }
        });
        notes = [];
      } else {
        clearNoteElements();
      }
    },

    handleKeyDown(e) {
      if (!running || paused || e.repeat) return false;
      const lane = KEY_TO_LANE[e.code];
      if (lane === undefined) return false;
      e.preventDefault();
      handlePlayerInput(lane);
      return true;
    },

    handleKeyUp(e) {
      const lane = KEY_TO_LANE[e.code];
      if (lane === undefined) return false;
      heldLanes.delete(lane);
      return true;
    },

    pressLane(lane) {
      handlePlayerInput(lane);
    },

    releaseLane(lane) {
      heldLanes.delete(lane);
    },

    getState: () => ({ running, phase, health, score, misses, combo })
  };
}
