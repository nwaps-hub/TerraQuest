/* Motor de Audio Procedural Generativo (Markov + Escala Lidia/Pentatónica — Seguro para Android PWA) */
const AudioEngine = {
  ctx: null,
  flowOn: false,
  loopTimer: null,
  masterGain: null,
  barCount: 0,
  chordIdx: 0,
  melodyStep: 4,
  listenerBound: false,

  SCALE: [
    174.61, 196.00, 220.00, 246.94, 261.63, 293.66, 329.63,
    349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.00
  ],

  CHORDS: [
    { name: "Fmaj9",  notes: [0, 2, 4, 6, 8], next: [1, 2, 3, 4] },
    { name: "G6/F",   notes: [0, 3, 5, 7, 9], next: [0, 2, 4, 5] },
    { name: "Am7",    notes: [2, 4, 6, 8, 9], next: [0, 3, 4, 5] },
    { name: "Dm9",    notes: [5, 7, 9, 11, 12], next: [1, 2, 4, 0] },
    { name: "Cmaj9",  notes: [4, 6, 8, 10, 12], next: [0, 2, 3, 5] },
    { name: "Em7",    notes: [6, 8, 10, 12, 13], next: [0, 3, 4] }
  ],

  async init() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        this.ctx = new AC();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.28;
        this.masterGain.connect(this.ctx.destination);
      }
      if (!this.listenerBound) {
        this.listenerBound = true;
        document.addEventListener("visibilitychange", () => {
          if (!this.flowOn) return;
          if (document.hidden) {
            clearInterval(this.loopTimer);
            this.loopTimer = null;
          } else if (!this.loopTimer) {
            this.scheduleBar();
            this.loopTimer = setInterval(() => this.scheduleBar(), 2800);
          }
        });
      }
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
      return this.ctx.state === "running";
    } catch (e) {
      return false;
    }
  },

  async toggleFlow() {
    const lbl = document.getElementById("musicLabel");
    const btn = document.getElementById("musicBtn");

    if (this.flowOn) {
      this.flowOn = false;
      clearInterval(this.loopTimer);
      this.loopTimer = null;
      if (lbl) lbl.textContent = "Flow: OFF";
      if (btn) btn.classList.remove("active");
      if (window.GeoBit) GeoBit.setMusicMode(false);
      return;
    }

    const ready = await this.init();
    if (!ready) {
      if (lbl) lbl.textContent = "Flow: N/A";
      return;
    }

    this.flowOn = true;
    this.barCount = 0;
    this.chordIdx = 0;
    if (lbl) lbl.textContent = "Flow: ON";
    if (btn) btn.classList.add("active");
    if (window.GeoBit) GeoBit.setMusicMode(true);
    clearInterval(this.loopTimer);

    setTimeout(() => {
      if (this.flowOn) {
        this.scheduleBar();
        this.loopTimer = setInterval(() => this.scheduleBar(), 2800);
      }
    }, 60);
  },

  playVoice(freq, startTime, duration, peakGain, type = "sine") {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    const attack = Math.min(0.18, duration * 0.25);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      try { osc.disconnect(); gain.disconnect(); } catch (e) {}
    };
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  },

  scheduleBar() {
    if (!this.flowOn || !this.ctx || document.hidden || this.ctx.state !== "running") return;
    try {
      const now = this.ctx.currentTime;
      const barLen = 2.8;
      const chord = this.CHORDS[this.chordIdx];

      const offsetVoicing = this.barCount % 2;
      const voicing = [
        chord.notes[0],
        chord.notes[1 + offsetVoicing],
        chord.notes[3 + (this.barCount % 2)]
      ];
      voicing.forEach((scaleIdx, i) => {
        const freq = this.SCALE[scaleIdx % this.SCALE.length];
        const strum = i * (0.04 + Math.random() * 0.05);
        this.playVoice(freq, now + strum, barLen - 0.15, 0.042, i === 0 ? "triangle" : "sine");
      });

      const rootFreq = this.SCALE[chord.notes[0]] / 2;
      this.playVoice(rootFreq, now, 1.5, 0.095, "sine");
      if (Math.random() > 0.35) {
        const fifthFreq = this.SCALE[(chord.notes[0] + 4) % this.SCALE.length] / 2;
        const syncopation = [1.4, 1.75, 2.1][Math.floor(Math.random() * 3)];
        this.playVoice(fifthFreq, now + syncopation, 0.95, 0.065, "sine");
      }

      const energy = 0.5 + 0.5 * Math.sin(this.barCount * 0.45);
      const slots = [0.2, 0.7, 1.25, 1.8, 2.25];
      slots.forEach(slot => {
        if (Math.random() > 0.48 + energy * 0.25) return;
        const jump = [-2, -1, 1, 2][Math.floor(Math.random() * 4)];
        this.melodyStep = Math.max(4, Math.min(this.SCALE.length - 1, this.melodyStep + jump));
        if (Math.random() > 0.55) {
          const targetNote = chord.notes[Math.floor(Math.random() * chord.notes.length)] + 7;
          this.melodyStep = Math.min(this.SCALE.length - 1, targetNote);
        }
        const mFreq = this.SCALE[this.melodyStep];
        const mDur = 0.55 + Math.random() * 0.65;
        this.playVoice(mFreq, now + slot, mDur, 0.036, "sine");
      });

      const candidates = chord.next;
      this.chordIdx = candidates[Math.floor(Math.random() * candidates.length)];
      this.barCount++;
    } catch (e) {
      this.flowOn = false;
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  },

  async playTone(ok) {
    try {
      const ready = await this.init();
      if (!ready || !this.ctx) return;
      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.setTargetAtTime(0.09, now, 0.04);
        this.masterGain.gain.setTargetAtTime(0.28, now + 0.45, 0.12);
      }
      const freqs = ok ? [523.25, 659.25, 783.99] : [220, 185];
      freqs.forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f, now + i * 0.08);
        g.gain.setValueAtTime(0.10, now + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.08 + 0.22);
        o.connect(g);
        g.connect(this.ctx.destination);
        o.onended = () => {
          try { o.disconnect(); g.disconnect(); } catch (e) {}
        };
        o.start(now + i * 0.08);
        o.stop(now + i * 0.08 + 0.25);
      });
    } catch (e) {}
  }
};
