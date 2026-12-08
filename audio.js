/* Motor de Audio Polifónico (Flow Music Lo-Fi 85 BPM + Ducking + Limpieza + Pausa en segundo plano) */
const AudioEngine = {
  ctx: null,
  flowOn: false,
  loopTimer: null,
  masterGain: null,
  step: 0,
  listenerBound: false,

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.ratio.value = 4;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.34;
      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);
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
          this.loopTimer = setInterval(() => this.scheduleBar(), 2820);
        }
      });
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  },

  toggleFlow() {
    this.init();
    this.flowOn = !this.flowOn;
    const lbl = document.getElementById("musicLabel");
    const btn = document.getElementById("musicBtn");
    if (lbl) lbl.textContent = this.flowOn ? "Flow: ON" : "Flow: OFF";
    if (btn) btn.classList.toggle("active", this.flowOn);
    clearInterval(this.loopTimer);
    this.loopTimer = null;
    if (this.flowOn && !document.hidden) {
      this.step = 0;
      this.scheduleBar();
      this.loopTimer = setInterval(() => this.scheduleBar(), 2820);
    }
  },

  scheduleBar() {
    if (!this.flowOn || !this.ctx || document.hidden) return;
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    const now = this.ctx.currentTime;
    const chords = [
      [174.61, 220.00, 261.63, 329.63],
      [164.81, 196.00, 246.94, 293.66],
      [146.83, 174.61, 220.00, 261.63],
      [130.81, 164.81, 196.00, 246.94]
    ];
    const chord = chords[this.step % chords.length];
    this.step++;

    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.03);
      filter.type = "lowpass";
      filter.frequency.value = 820;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 2.65);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.onended = () => {
        try { osc.disconnect(); filter.disconnect(); gain.disconnect(); } catch (e) {}
      };
      osc.start(now);
      osc.stop(now + 2.75);
    });

    const bass = this.ctx.createOscillator();
    const bGain = this.ctx.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(chord[0] / 2, now);
    bGain.gain.setValueAtTime(0.001, now);
    bGain.gain.linearRampToValueAtTime(0.11, now + 0.06);
    bGain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
    bass.connect(bGain);
    bGain.connect(this.masterGain);
    bass.onended = () => {
      try { bass.disconnect(); bGain.disconnect(); } catch (e) {}
    };
    bass.start(now);
    bass.stop(now + 1.9);

    [0, 1.41].forEach(offset => {
      const k = this.ctx.createOscillator();
      const kg = this.ctx.createGain();
      k.frequency.setValueAtTime(115, now + offset);
      k.frequency.exponentialRampToValueAtTime(42, now + offset + 0.14);
      kg.gain.setValueAtTime(0.13, now + offset);
      kg.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.18);
      k.connect(kg);
      kg.connect(this.masterGain);
      k.onended = () => {
        try { k.disconnect(); kg.disconnect(); } catch (e) {}
      };
      k.start(now + offset);
      k.stop(now + offset + 0.2);
    });
  },

  playTone(ok) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(0.12, now, 0.04);
      this.masterGain.gain.setTargetAtTime(0.34, now + 0.45, 0.12);
    }
    const freqs = ok ? [523.25, 659.25, 783.99] : [220, 185];
    freqs.forEach((f, i) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now + i * 0.08);
      g.gain.setValueAtTime(0.12, now + i * 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.24);
      o.connect(g);
      g.connect(this.ctx.destination);
      o.onended = () => {
        try { o.disconnect(); g.disconnect(); } catch (e) {}
      };
      o.start(now + i * 0.08);
      o.stop(now + i * 0.08 + 0.26);
    });
  }
};
