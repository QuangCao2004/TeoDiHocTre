/**
 * Zero-file Web Audio FNF Beat & Vocal Synthesizer for Level 77.
 * Reuses TrollKit's SoundSynth AudioContext and respects sfx.muted / sfx.volume.
 */

const TEO_NOTES = [523.25, 587.33, 659.25, 783.99]; // C5, D5, E5, G5 (bright "Beep Boop Bap")
const PRINCIPAL_NOTES = [164.81, 185.0, 196.0, 220.0]; // E3, F#3, G3, A3 (stern low voice)
const BASS_PATTERN = [110.0, 110.0, 130.81, 146.83, 110.0, 110.0, 164.81, 146.83];

export function createFnfAudio(sfx) {
  let noiseBuffer = null;

  function getCtx() {
    if (!sfx || sfx.muted) return null;
    return sfx._ensureContext?.() || null;
  }

  function getVol(base) {
    const master = typeof sfx?.volume === 'number' ? sfx.volume : 1;
    return Math.max(0.001, base * master);
  }

  function ensureNoiseBuffer(audioCtx) {
    if (noiseBuffer && noiseBuffer.sampleRate === audioCtx.sampleRate) {
      return noiseBuffer;
    }
    const len = Math.floor(audioCtx.sampleRate * 0.12);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buf;
    return buf;
  }

  function playKick(audioCtx, time) {
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.11);
    amp.gain.setValueAtTime(getVol(0.24), time);
    amp.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
    osc.connect(amp);
    amp.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + 0.14);
  }

  function playSnare(audioCtx, time) {
    const src = audioCtx.createBufferSource();
    src.buffer = ensureNoiseBuffer(audioCtx);
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1500, time);
    const amp = audioCtx.createGain();
    amp.gain.setValueAtTime(getVol(0.14), time);
    amp.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
    src.connect(filter);
    filter.connect(amp);
    amp.connect(audioCtx.destination);
    src.start(time);
    src.stop(time + 0.11);
  }

  function playHat(audioCtx, time) {
    const src = audioCtx.createBufferSource();
    src.buffer = ensureNoiseBuffer(audioCtx);
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6500, time);
    const amp = audioCtx.createGain();
    amp.gain.setValueAtTime(getVol(0.06), time);
    amp.gain.exponentialRampToValueAtTime(0.001, time + 0.035);
    src.connect(filter);
    filter.connect(amp);
    amp.connect(audioCtx.destination);
    src.start(time);
    src.stop(time + 0.04);
  }

  function playBass(audioCtx, time, freq, dur = 0.16) {
    const osc = audioCtx.createOscillator();
    const amp = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    amp.gain.setValueAtTime(0.001, time);
    amp.gain.linearRampToValueAtTime(getVol(0.14), time + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.001, time + dur);
    osc.connect(amp);
    amp.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  return {
    now() {
      const audioCtx = getCtx();
      return audioCtx ? audioCtx.currentTime : performance.now() / 1000;
    },

    playCountdown(step) {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const freqs = { 3: 392, 2: 440, 1: 494, 0: 659.25 };
      const freq = freqs[step] ?? 523;
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      osc.type = step === 0 ? 'square' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      if (step === 0) {
        osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.22);
      }
      amp.gain.setValueAtTime(0.001, now);
      amp.gain.linearRampToValueAtTime(getVol(0.16), now + 0.015);
      amp.gain.exponentialRampToValueAtTime(0.001, now + (step === 0 ? 0.26 : 0.14));
      osc.connect(amp);
      amp.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    },

    playBeatStep(stepIdx, isSpam = false) {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const sub = stepIdx % 4;
      if (sub === 0 || (isSpam && sub === 2)) {
        playKick(audioCtx, now);
      }
      if (sub === 2 || (isSpam && sub === 3)) {
        playSnare(audioCtx, now);
      }
      playHat(audioCtx, now);
      const bassFreq = BASS_PATTERN[stepIdx % BASS_PATTERN.length] * (isSpam ? 1.12 : 1);
      playBass(audioCtx, now, bassFreq, isSpam ? 0.1 : 0.16);
    },

    playVocal(who, laneIdx, { duration = 0.12 } = {}) {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const idx = Math.max(0, Math.min(3, laneIdx));
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const amp = audioCtx.createGain();

      if (who === 'teo') {
        const base = TEO_NOTES[idx];
        osc.type = 'square';
        osc.frequency.setValueAtTime(base * 0.94, now);
        osc.frequency.exponentialRampToValueAtTime(base * 1.03, now + 0.035);
        osc.frequency.setValueAtTime(base, now + 0.04);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, now);
        amp.gain.setValueAtTime(0.001, now);
        amp.gain.linearRampToValueAtTime(getVol(0.11), now + 0.01);
        amp.gain.exponentialRampToValueAtTime(0.001, now + duration);
      } else {
        const base = PRINCIPAL_NOTES[idx];
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(base * 1.04, now);
        osc.frequency.exponentialRampToValueAtTime(base, now + 0.05);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(950, now);
        amp.gain.setValueAtTime(0.001, now);
        amp.gain.linearRampToValueAtTime(getVol(0.12), now + 0.01);
        amp.gain.exponentialRampToValueAtTime(0.001, now + duration);
      }

      osc.connect(filter);
      filter.connect(amp);
      amp.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },

    playMiss() {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.linearRampToValueAtTime(95, now + 0.14);
      amp.gain.setValueAtTime(getVol(0.11), now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(amp);
      amp.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    },

    playBonk() {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(90, now + 0.12);
      amp.gain.setValueAtTime(getVol(0.24), now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(amp);
      amp.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    },

    playScratch() {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.24);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.36);
      amp.gain.setValueAtTime(getVol(0.14), now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(amp);
      amp.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    },

    playUnplugPowerDown() {
      const audioCtx = getCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      // Electric spark + pitch-drop tape stop
      const osc = audioCtx.createOscillator();
      const amp = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.55);
      amp.gain.setValueAtTime(getVol(0.18), now);
      amp.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      osc.connect(amp);
      amp.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.6);

      // Brief static pop
      const src = audioCtx.createBufferSource();
      src.buffer = ensureNoiseBuffer(audioCtx);
      const nAmp = audioCtx.createGain();
      nAmp.gain.setValueAtTime(getVol(0.22), now);
      nAmp.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      src.connect(nAmp);
      nAmp.connect(audioCtx.destination);
      src.start(now);
      src.stop(now + 0.1);
    }
  };
}
