// Royalty-free synthesized Web Audio sound engine for the luxury invitation experience.
// Respects browser autoplay restrictions by only initializing/playing after user gesture.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.isMuted = false;
    this.isPlaying = false;
    this.ambientTimer = null;
    this.chordIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.65;
      this.masterGain.connect(this.ctx.destination);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.0;
      this.ambientGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Soft romantic harp + warm pad progression (D major royal feel)
  startAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
    this.ambientGain.gain.linearRampToValueAtTime(0.32, now + 2.2);

    const chords = [
      [293.66, 369.99, 440.0, 587.33], // Dmaj
      [246.94, 293.66, 369.99, 493.88], // Bm
      [196.0, 246.94, 293.66, 392.0], // Gmaj
      [220.0, 277.18, 329.63, 440.0], // Amaj
    ];

    const playChord = () => {
      if (!this.isPlaying || !this.ctx) return;
      const t = this.ctx.currentTime;
      const chord = chords[this.chordIndex % chords.length];
      this.chordIndex += 1;

      chord.forEach((freq, idx) => {
        // Warm soft harp pluck
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, t + idx * 0.28);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, t + idx * 0.28);
        filter.frequency.exponentialRampToValueAtTime(480, t + idx * 0.28 + 3.2);

        gain.gain.setValueAtTime(0.0001, t + idx * 0.28);
        gain.gain.linearRampToValueAtTime(0.085, t + idx * 0.28 + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.28 + 3.6);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ambientGain);

        osc.start(t + idx * 0.28);
        osc.stop(t + idx * 0.28 + 3.8);
      });

      // Soft warm cello/pad undertone
      const pad = this.ctx.createOscillator();
      const padGain = this.ctx.createGain();
      const padFilter = this.ctx.createBiquadFilter();

      pad.type = 'sine';
      pad.frequency.setValueAtTime(chord[0] / 2, t);
      padFilter.type = 'lowpass';
      padFilter.frequency.setValueAtTime(420, t);

      padGain.gain.setValueAtTime(0.0001, t);
      padGain.gain.linearRampToValueAtTime(0.1, t + 1.1);
      padGain.gain.exponentialRampToValueAtTime(0.0001, t + 4.3);

      pad.connect(padFilter);
      padFilter.connect(padGain);
      padGain.connect(this.ambientGain);

      pad.start(t);
      pad.stop(t + 4.5);
    };

    playChord();
    this.ambientTimer = window.setInterval(playChord, 4200);
  }

  stopAmbient() {
    this.isPlaying = false;
    if (this.ambientTimer) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    if (this.ctx && this.ambientGain) {
      const now = this.ctx.currentTime;
      this.ambientGain.gain.cancelScheduledValues(now);
      this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, now);
      this.ambientGain.gain.linearRampToValueAtTime(0.0, now + 0.8);
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(muted ? 0 : 0.65, now + 0.25);
    }
    if (!muted && !this.isPlaying) {
      this.startAmbient();
    }
  }

  toggleMute() {
    const next = !this.isMuted;
    if (!next) {
      this.ensureContext();
    }
    this.setMuted(next);
    return next;
  }

  // Soft wax seal break + golden shimmer when opening the invitation box
  playOpenBox() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;

    const now = ctx.currentTime;

    // 1. Subtle silk ribbon rustle (filtered noise)
    const bufferSize = Math.floor(ctx.sampleRate * 0.55);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(1100, now);
    band.frequency.exponentialRampToValueAtTime(2400, now + 0.45);
    band.Q.value = 1.6;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.08, now + 0.08);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

    noise.connect(band);
    band.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(now);

    // 2. Delicate wax seal snap
    const snap = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snap.type = 'triangle';
    snap.frequency.setValueAtTime(520, now + 0.72);
    snap.frequency.exponentialRampToValueAtTime(110, now + 0.82);
    snapGain.gain.setValueAtTime(0.0001, now + 0.72);
    snapGain.gain.linearRampToValueAtTime(0.14, now + 0.73);
    snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.88);
    snap.connect(snapGain);
    snapGain.connect(this.masterGain);
    snap.start(now + 0.72);
    snap.stop(now + 0.9);

    // 3. Ascending royal golden harp arpeggio as the card rises
    const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98, 1760.0];
    notes.forEach((freq, i) => {
      const start = now + 1.35 + i * 0.14;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.11, start + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 2.4);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 2.5);
    });
  }

  playSoftChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1046.5, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.9);
  }
}

export const soundEngine = new SoundEngine();
