import { storage } from './Storage.js';

/**
 * Procedural retro SFX synthesizer built on Web Audio API.
 * Zero external audio files required.
 */
export class SoundSynth {
  constructor() {
    this._ctx = null;
    this.muted = false;
    this.volume = 1;
    try {
      const savedMuted = storage.getItem('trollkit_sfx_muted');
      const savedVol = storage.getItem('trollkit_sfx_volume');
      if (savedMuted === 'true') this.muted = true;
      if (savedVol !== null) {
        const v = Number(savedVol);
        if (!Number.isNaN(v)) this.volume = Math.max(0, Math.min(1, v));
      }
    } catch {}
  }

  _ensureContext() {
    if (this.muted) return null;
    if (!this._ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this._ctx = new AudioCtx();
    }
    if (this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    return this._ctx;
  }

  _tone({ type = 'sine', freq = 440, endFreq = null, duration = 0.12, gain = 0.12, delay = 0 }) {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    const scaledGain = Math.max(0.001, gain * this.volume);
    amp.gain.setValueAtTime(0.001, now);
    amp.gain.linearRampToValueAtTime(scaledGain, now + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    try {
      storage.setItem('trollkit_sfx_muted', String(this.muted));
    } catch {}
    return this.muted;
  }

  setVolume(vol) {
    const v = Math.max(0, Math.min(1, Number(vol)));
    if (!Number.isNaN(v)) {
      this.volume = v;
      try {
        storage.setItem('trollkit_sfx_volume', String(this.volume));
      } catch {}
    }
    return this.volume;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  click() {
    this._tone({ type: 'triangle', freq: 520, endFreq: 320, duration: 0.06, gain: 0.09 });
  }

  blip() {
    this._tone({ type: 'sine', freq: 620, endFreq: 740, duration: 0.05, gain: 0.05 });
  }

  pickup() {
    this._tone({ type: 'triangle', freq: 523, duration: 0.08, gain: 0.12, delay: 0 });
    this._tone({ type: 'triangle', freq: 784, duration: 0.12, gain: 0.12, delay: 0.07 });
  }

  combine() {
    this._tone({ type: 'triangle', freq: 440, duration: 0.08, gain: 0.12, delay: 0 });
    this._tone({ type: 'triangle', freq: 587, duration: 0.08, gain: 0.12, delay: 0.07 });
    this._tone({ type: 'triangle', freq: 880, duration: 0.16, gain: 0.14, delay: 0.14 });
  }

  clock() {
    this._tone({ type: 'square', freq: 880, endFreq: 440, duration: 0.12, gain: 0.08, delay: 0 });
    this._tone({ type: 'square', freq: 660, endFreq: 330, duration: 0.16, gain: 0.08, delay: 0.1 });
  }

  zap() {
    this._tone({ type: 'sawtooth', freq: 180, endFreq: 55, duration: 0.25, gain: 0.14, delay: 0 });
    this._tone({ type: 'square', freq: 920, endFreq: 120, duration: 0.18, gain: 0.09, delay: 0.05 });
  }

  lose() {
    this._tone({ type: 'sawtooth', freq: 330, endFreq: 260, duration: 0.16, gain: 0.1, delay: 0 });
    this._tone({ type: 'sawtooth', freq: 240, endFreq: 130, duration: 0.28, gain: 0.1, delay: 0.16 });
  }

  win() {
    const notes = [523, 659, 784, 1046];
    notes.forEach((freq, i) => {
      this._tone({
        type: 'triangle',
        freq,
        duration: i === notes.length - 1 ? 0.28 : 0.11,
        gain: 0.13,
        delay: i * 0.09
      });
    });
  }
}
