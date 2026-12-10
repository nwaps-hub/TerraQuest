/* ==========================================================================
   MOTOR MUSICAL Y EFECTOS RPG DE TERRAQUEST v14 (PISTAS REALES EN BUCLE)
   - Tema Principal (Menú): assets/bgm_main.mp3 ("Atlas de Juguete") en bucle
   - Clásico: assets/bgm_classic.mp3 en bucle
   - Banderas: assets/bgm_flags.mp3 en bucle
   - Capitales: assets/bgm_capitals.mp3 en bucle
   - Siluetas: assets/bgm_silhouette.mp3 en bucle
   - 3 Vidas (Supervivencia): assets/bgm_survival.mp3 en bucle
   - Duelo: assets/bgm_duel.mp3 en bucle
   ========================================================================== */
const AudioEngine = {
  ctx: null,
  musicOn: false,
  currentMode: "main",
  tracks: {},
  activeAudio: null,
  masterGain: null,
  listenerBound: false,

  TRACK_FILES: {
    main: "assets/bgm_main.mp3",
    classic: "assets/bgm_classic.mp3",
    flags: "assets/bgm_flags.mp3",
    capitals: "assets/bgm_capitals.mp3",
    silhouette: "assets/bgm_silhouette.mp3",
    survival: "assets/bgm_survival.mp3",
    duel: "assets/bgm_duel.mp3"
  },

  ensureTracks() {
    Object.entries(this.TRACK_FILES).forEach(([key, src]) => {
      if (!this.tracks[key]) {
        const el = new Audio(src);
        el.loop = true;
        el.preload = "auto";
        el.volume = 0.75;
        this.tracks[key] = el;
      }
    });
  },

  async init() {
    try {
      this.ensureTracks();
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          this.ctx = new AC();
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.value = 0.24;
          this.masterGain.connect(this.ctx.destination);
        }
      }
      if (!this.listenerBound) {
        this.listenerBound = true;
        document.addEventListener("visibilitychange", () => {
          if (!this.musicOn) return;
          if (document.hidden) {
            this.pauseCurrentTrack();
          } else {
            this.playTrackForMode(this.currentMode);
          }
        });
      }
      if (this.ctx && this.ctx.state === "suspended") {
        await this.ctx.resume().catch(() => {});
      }
      return true;
    } catch (e) {
      return false;
    }
  },

  pauseCurrentTrack() {
    Object.values(this.tracks).forEach(el => {
      try {
        if (!el.paused) el.pause();
      } catch (e) {}
    });
    this.activeAudio = null;
  },

  async toggleMusic() {
    const lbl = document.getElementById("musicLabel");
    const btn = document.getElementById("musicBtn");

    if (this.musicOn) {
      this.musicOn = false;
      this.pauseCurrentTrack();
      if (lbl) lbl.textContent = "OFF";
      if (btn) btn.classList.remove("active");
      if (window.GeoBit) GeoBit.setDancing(false);
      return;
    }

    await this.init();
    this.musicOn = true;
    if (lbl) lbl.textContent = "ON";
    if (btn) btn.classList.add("active");
    if (window.GeoBit) GeoBit.setDancing(true);
    this.playTrackForMode(this.currentMode);
  },

  setModeTrack(mode) {
    this.currentMode = mode || "main";
    if (this.musicOn) {
      this.playTrackForMode(this.currentMode);
    }
  },

  playTrackForMode(mode) {
    this.pauseCurrentTrack();
    if (!this.musicOn || document.hidden) return;
    this.ensureTracks();
    const key = this.TRACK_FILES[mode] ? mode : "main";
    const target = this.tracks[key] || this.tracks.main;
    if (!target) return;
    this.activeAudio = target;
    target.currentTime = 0;
    target.play().catch(() => {});
  },

  async playScoreSound(streak = 1) {
    try {
      await this.init();
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const pitchBoost = Math.pow(1.06, Math.min(streak - 1, 8));
      const notes = [523.25, 659.25, 783.99, 1046.50].map(f => f * pitchBoost);
      notes.forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = i === 3 ? "triangle" : "sine";
        o.frequency.setValueAtTime(f, now + i * 0.055);
        g.gain.setValueAtTime(0.0001, now + i * 0.055);
        g.gain.linearRampToValueAtTime(0.11, now + i * 0.055 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.055 + 0.24);
        o.connect(g);
        g.connect(this.masterGain);
        o.onended = () => { try { o.disconnect(); g.disconnect(); } catch (e) {} };
        o.start(now + i * 0.055);
        o.stop(now + i * 0.055 + 0.26);
      });
    } catch (e) {}
  },

  async playFanfare() {
    try {
      await this.init();
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const seq = [
        [523.25, 0.00, 0.11],
        [659.25, 0.10, 0.11],
        [783.99, 0.20, 0.11],
        [1046.50, 0.31, 0.35]
      ];
      seq.forEach(([f, offset, dur]) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, now + offset);
        g.gain.setValueAtTime(0.13, now + offset);
        g.gain.exponentialRampToValueAtTime(0.0008, now + offset + dur);
        o.connect(g);
        g.connect(this.masterGain);
        o.onended = () => { try { o.disconnect(); g.disconnect(); } catch (e) {} };
        o.start(now + offset);
        o.stop(now + offset + dur + 0.03);
      });
    } catch (e) {}
  },

  async playTone(ok) {
    if (ok) return this.playScoreSound(1);
    try {
      await this.init();
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      [233.08, 196.00].forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(f, now + i * 0.11);
        g.gain.setValueAtTime(0.07, now + i * 0.11);
        g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.11 + 0.22);
        o.connect(g);
        g.connect(this.masterGain);
        o.onended = () => { try { o.disconnect(); g.disconnect(); } catch (e) {} };
        o.start(now + i * 0.11);
        o.stop(now + i * 0.11 + 0.24);
      });
    } catch (e) {}
  }
};
