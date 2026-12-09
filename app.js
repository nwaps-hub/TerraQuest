/* Lógica Principal v8: Persistencia protegida, Catálogo infantil real, Duelos deterministas, Supervivencia diferenciada, Borrado de perfiles y Postal bilingüe */
const Storage = {
  KEY: "terraquest_v8_state",
  warnedQuota: false,
  normalizeProfile(p, idx) {
    return {
      id: p && p.id ? String(p.id) : `p_${idx}_${Date.now()}`,
      name: p && p.name ? String(p.name) : `Explorador ${idx + 1}`,
      avatar: p && p.avatar ? String(p.avatar) : "GEOBIT",
      isKid: Boolean(p && p.isKid),
      xp: Number.isFinite(Number(p && p.xp)) ? Number(p.xp) : 0,
      streak: Number.isFinite(Number(p && p.streak)) ? Number(p.streak) : 0,
      visited: Array.isArray(p && p.visited) ? p.visited.filter(x => typeof x === "string") : [],
      wish: Array.isArray(p && p.wish) ? p.wish.filter(x => typeof x === "string") : [],
      cities: p && typeof p.cities === "object" && p.cities !== null && !Array.isArray(p.cities) ? p.cities : {},
      mistakes: Array.isArray(p && p.mistakes) ? p.mistakes.filter(x => typeof x === "string") : []
    };
  },
  normalizeState(raw) {
    const profiles = (raw && Array.isArray(raw.profiles) && raw.profiles.length)
      ? raw.profiles.map((p, idx) => this.normalizeProfile(p, idx))
      : [this.normalizeProfile({ id: "p1", name: "Explorador", avatar: "GEOBIT", visited: ["ESP"], wish: ["JPN"], cities: { ESP: [{ name: "Madrid", lat: 40.4168, lon: -3.7038 }] } }, 0)];
    const activeId = profiles.some(p => p.id === (raw && raw.activeId)) ? raw.activeId : profiles[0].id;
    return {
      lang: raw && raw.lang === "en" ? "en" : "es",
      catalogAll: Boolean(raw && raw.catalogAll),
      tutorialSeen: Boolean(raw && raw.tutorialSeen),
      activeId,
      profiles
    };
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY) || localStorage.getItem("terraquest_v7_state") || localStorage.getItem("terraquest_v5_state");
      if (raw) return this.normalizeState(JSON.parse(raw));
    } catch (e) {}
    return this.normalizeState(null);
  },
  save(state) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(state));
    } catch (e) {
      if (!this.warnedQuota) {
        this.warnedQuota = true;
        alert(state.lang === "en"
          ? "Warning: Browser storage is full or restricted. Your progress might not persist after closing."
          : "Aviso: El almacenamiento del navegador está lleno o restringido. Es posible que el progreso no se guarde al cerrar.");
      }
    }
  }
};

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

const I18N = {
  es: {
    play: "Jugar",
    explore: "Explorar",
    family: "Familia",
    startBtn: "🚀 ¡JUGAR AHORA!",
    globeHint: "👆 Arrastra para girar · Toca un país",
    countriesWord: "países",
    passportTitle: "🛂 Pasaporte & Atlas Mundial",
    passportSub: "Haz zoom en cualquier país para ver y marcar tus ciudades visitadas.",
    searchPh: "🔍 Buscar país o ciudad...",
    fltAll: "Todos",
    fltVisited: "✈️ Visitados",
    fltWish: "⭐ Deseados",
    postcard: "🖼️ Postal PNG",
    worldView: "🌍 Vista Mundial",
    addCityQuick: "+ 📍 Ciudad",
    leagueTitle: "🏆 Liga Familiar TerraQuest",
    leagueSub: "Compite por descubrir países, coleccionar ciudades y ganar XP.",
    addProfile: "+ Añadir Perfil Familiar",
    duelTitle: "⚔️ Reto Rápido / Duelo",
    duelDesc: "Crea un reto de 5 países y compártelo por WhatsApp para competir con la misma partida.",
    shareDuel: "📤 Copiar enlace de duelo",
    backupTitle: "⚙️ Copia de Seguridad y Ajustes",
    exportJson: "💾 Exportar progreso (JSON)",
    importJson: "📥 Importar progreso",
    quitQuiz: "✕ Salir",
    scopeEss: "📚 Catálogo: Esenciales",
    scopeAll: "📚 Catálogo: Completo",
    scopeKidLocked: "👶 Modo Infantil (Esenciales)",
    practice: "🎯 Practicar",
    visited: "✈️ Visitado",
    wish: "⭐ Desear",
    cities: "📍 Ciudades",
    zoom: "🗺️ Zoom",
    profModalTitle: "👤 Perfiles de Explorador",
    newProfHeading: "Nuevo perfil (1 toque)",
    newProfNamePh: "Nombre (ej. Marco, Jaime...)",
    newProfKid: "Modo infantil (<12 años, preguntas adaptadas)",
    close: "Cerrar",
    saveProf: "Guardar perfil",
    choose: "Elegir",
    deleteConfirm: "¿Eliminar este perfil familiar?",
    customCityPh: "Añadir otra ciudad...",
    addBtn: "Añadir",
    doneBtn: "Listo",
    duelResTitle: "⚔️ Resultado del Duelo",
    duelShareRes: "📤 Compartir resultado",
    duelRematch: "🔄 Revancha",
    duelHome: "🏠 Inicio",
    gameOver: "💔 ¡Sin vidas! Inténtalo de nuevo",
    roundComplete: "🎉 ¡Ronda completada!",
    postcardTitle: "🌍 Pasaporte TerraQuest",
    postcardEmpty: "Aún no has marcado países visitados. ¡Explora el mapa y marca tu primer destino!",
    reopenTour: "🧭 Ver guía",
    tutSkip: "Saltar ✕",
    tutPrev: "← Anterior",
    tutNext: "Siguiente →",
    tutFinish: "¡Empezar a explorar! 🚀",
    tutStepOf: "Paso {cur} de {tot}"
  },
  en: {
    play: "Play",
    explore: "Explore",
    family: "Family",
    startBtn: "🚀 PLAY NOW!",
    globeHint: "👆 Drag to spin · Tap a country",
    countriesWord: "countries",
    passportTitle: "🛂 Passport & World Atlas",
    passportSub: "Zoom into any country to view and pin your visited cities.",
    searchPh: "🔍 Search country or city...",
    fltAll: "All",
    fltVisited: "✈️ Visited",
    fltWish: "⭐ Wishlist",
    postcard: "🖼️ PNG Postcard",
    worldView: "🌍 World View",
    addCityQuick: "+ 📍 City",
    leagueTitle: "🏆 TerraQuest Family League",
    leagueSub: "Compete to discover countries, collect cities, and earn XP.",
    addProfile: "+ Add Family Profile",
    duelTitle: "⚔️ Quick Challenge / Duel",
    duelDesc: "Create a 5-country challenge and share the link to play the exact same match.",
    shareDuel: "📤 Copy duel link",
    backupTitle: "⚙️ Backup & Settings",
    exportJson: "💾 Export progress (JSON)",
    importJson: "📥 Import progress",
    quitQuiz: "✕ Quit",
    scopeEss: "📚 Catalog: Essentials",
    scopeAll: "📚 Catalog: Full",
    scopeKidLocked: "👶 Kids Mode (Essentials)",
    practice: "🎯 Practice",
    visited: "✈️ Visited",
    wish: "⭐ Wishlist",
    cities: "📍 Cities",
    zoom: "🗺️ Zoom",
    profModalTitle: "👤 Explorer Profiles",
    newProfHeading: "New profile (1 tap)",
    newProfNamePh: "Name (e.g. Marco, Jaime...)",
    newProfKid: "Kids mode (<12 years, adapted questions)",
    close: "Close",
    saveProf: "Save profile",
    choose: "Select",
    deleteConfirm: "Delete this family profile?",
    customCityPh: "Add another city...",
    addBtn: "Add",
    doneBtn: "Done",
    duelResTitle: "⚔️ Duel Result",
    duelShareRes: "📤 Share result",
    duelRematch: "🔄 Rematch",
    duelHome: "🏠 Home",
    gameOver: "💔 Out of lives! Try again",
    roundComplete: "🎉 Round complete!",
    postcardTitle: "🌍 TerraQuest Passport",
    postcardEmpty: "No visited countries marked yet. Explore the map and pin your first trip!",
    reopenTour: "🧭 View guide",
    tutSkip: "Skip ✕",
    tutPrev: "← Previous",
    tutNext: "Next →",
    tutFinish: "Start exploring! 🚀",
    tutStepOf: "Step {cur} of {tot}"
  }
};

const App = {
  state: Storage.load(),
  worldGeo: null,
  worldFeatures: [],
  bannerImg: null,

  t(key) {
    return (I18N[this.state.lang] || I18N.es)[key] || key;
  },

  getActive() {
    return this.state.profiles.find(p => p.id === this.state.activeId) || this.state.profiles[0];
  },

  getCatalog() {
    const p = this.getActive();
    // Si el perfil es infantil (<12 años), siempre mantiene el catálogo esencial adaptado
    if (p.isKid) return COUNTRIES.filter(c => c.tier === 1);
    return this.state.catalogAll ? COUNTRIES : COUNTRIES.filter(c => c.tier === 1);
  },

  async init() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    this.applyStaticTranslations();
    this.syncHeader();
    this.renderModeStrip();
    this.updateStatsDrawer();
    this.renderLeaderboard();

    const img = new Image();
    img.src = "assets/banner.jpg";
    img.onload = () => { this.bannerImg = img; };

    try {
      const res = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
      const topo = await res.json();
      if (window.topojson) {
        this.worldGeo = topojson.feature(topo, topo.objects.countries);
        this.worldFeatures = this.worldGeo.features || [];
      }
    } catch (e) {
      console.warn("Modo offline: usando respaldo visual.");
    }

    Globe3D.init();
    Explore.init();
    const isDuelStart = this.checkDuelParam();
    if (!isDuelStart && !this.state.tutorialSeen) {
      setTimeout(() => UI.openTutorial(false), 380);
    }
  },

  checkDuelParam() {
    try {
      const params = new URLSearchParams(window.location.search);
      const duel = params.get("duel");
      if (!duel) return;
      const isos = duel.split(",").map(s => s.trim().toUpperCase()).filter(Boolean);
      const duelCountries = isos.map(iso => COUNTRIES.find(c => c.iso === iso)).filter(Boolean);
      if (duelCountries.length) {
        Game.startCustomQueue(duelCountries, true);
        return true;
      }
    } catch (e) {}
    return false;
  },

  updateScopeButton() {
    const p = this.getActive();
    const btn = document.getElementById("scopeBtn");
    if (!btn) return;
    if (p.isKid) {
      btn.textContent = this.t("scopeKidLocked");
      btn.disabled = true;
      btn.style.opacity = "0.75";
    } else {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.textContent = this.state.catalogAll ? this.t("scopeAll") : this.t("scopeEss");
    }
  },

  applyStaticTranslations() {
    document.getElementById("lbl-play").textContent = this.t("play");
    document.getElementById("lbl-explore").textContent = this.t("explore");
    document.getElementById("lbl-family").textContent = this.t("family");
    document.getElementById("startPlayBtn").textContent = this.t("startBtn");
    document.getElementById("globeHint").textContent = this.t("globeHint");
    document.getElementById("passportBannerTitle").textContent = this.t("passportTitle");
    document.getElementById("passportBannerSub").textContent = this.t("passportSub");
    document.getElementById("searchInput").placeholder = this.t("searchPh");
    document.getElementById("flt-all").textContent = this.t("fltAll");
    document.getElementById("flt-visited").textContent = this.t("fltVisited");
    document.getElementById("flt-wish").textContent = this.t("fltWish");
    document.getElementById("postcardBtn").textContent = this.t("postcard");
    if (!Explore.focusedIso) {
      document.getElementById("mapFocusLabel").textContent = this.t("worldView");
    }
    document.getElementById("quickAddCityBtn").textContent = this.t("addCityQuick");
    document.getElementById("familyLeagueTitle").textContent = this.t("leagueTitle");
    document.getElementById("familyLeagueSub").textContent = this.t("leagueSub");
    document.getElementById("addProfileOpenBtn").textContent = this.t("addProfile");
    document.getElementById("duelSummaryTitle").textContent = this.t("duelTitle");
    document.getElementById("duelDesc").textContent = this.t("duelDesc");
    document.getElementById("shareDuelBtn").textContent = this.t("shareDuel");
    document.getElementById("backupSummaryTitle").textContent = this.t("backupTitle");
    document.getElementById("exportJsonBtn").textContent = this.t("exportJson");
    document.getElementById("importJsonBtn").textContent = this.t("importJson");
    document.getElementById("quizQuitBtn").textContent = this.t("quitQuiz");
    const tourBtn = document.getElementById("reopenTourBtn");
    if (tourBtn) tourBtn.textContent = this.t("reopenTour");
    this.updateScopeButton();

    document.getElementById("profileModalTitle").textContent = this.t("profModalTitle");
    document.getElementById("newProfileHeading").textContent = this.t("newProfHeading");
    document.getElementById("newProfileName").placeholder = this.t("newProfNamePh");
    document.getElementById("newProfileKidLabel").textContent = this.t("newProfKid");
    document.getElementById("profileCloseBtn").textContent = this.t("close");
    document.getElementById("profileSaveBtn").textContent = this.t("saveProf");
    document.getElementById("customCityInput").placeholder = this.t("customCityPh");
    document.getElementById("cityAddBtn").textContent = this.t("addBtn");
    document.getElementById("cityDoneBtn").textContent = this.t("doneBtn");
    document.getElementById("duelResultTitle").textContent = this.t("duelResTitle");
    document.getElementById("duelShareScoreBtn").textContent = this.t("duelShareRes");
    document.getElementById("duelRematchBtn").textContent = this.t("duelRematch");
    document.getElementById("duelHomeBtn").textContent = this.t("duelHome");
    UI.refreshGeoBitTip();
  },

  renderAvatarHtml(av) {
    if (av === "GEOBIT") {
      return `<img src="assets/geobit.jpg" alt="Geo-Bit" class="hdr-avatar-img" onerror="this.outerHTML='🤖'" />`;
    }
    return escapeHtml(av || "🧭");
  },

  syncHeader() {
    const p = this.getActive();
    document.getElementById("hdrAvatar").innerHTML = this.renderAvatarHtml(p.avatar);
    document.getElementById("hdrName").textContent = p.name;
    document.getElementById("langLabel").textContent = this.state.lang.toUpperCase();
    document.getElementById("globeVisitedCount").textContent =
      `✈️ ${p.visited.length} ${this.t("countriesWord")}`;
    this.updateScopeButton();
  },

  toggleLang() {
    this.state.lang = this.state.lang === "es" ? "en" : "es";
    Storage.save(this.state);
    this.applyStaticTranslations();
    this.syncHeader();
    this.renderModeStrip();
    this.updateStatsDrawer();
    Explore.renderList();
  },

  toggleCatalogScope() {
    if (this.getActive().isKid) return;
    this.state.catalogAll = !this.state.catalogAll;
    Storage.save(this.state);
    this.updateScopeButton();
    Explore.renderList();
  },

  renderModeStrip() {
    const modes = [
      { id: "classic", es: "🌍 Clásico", en: "🌍 Classic" },
      { id: "flags", es: "🚩 Banderas", en: "🚩 Flags" },
      { id: "capitals", es: "🏛️ Capitales", en: "🏛️ Capitals" },
      { id: "silhouette", es: "🗺️ Siluetas", en: "🗺️ Silhouettes" },
      { id: "survival", es: "❤️ 3 Vidas", en: "❤️ Survival" }
    ];
    const strip = document.getElementById("modeStrip");
    strip.innerHTML = modes.map(m => `
      <button class="mode-chip ${Game.selectedMode === m.id ? "selected" : ""}"
        onclick="Game.selectMode('${m.id}')">${m[this.state.lang]}</button>
    `).join("");
  },

  updateStatsDrawer() {
    const p = this.getActive();
    const lvl = Math.floor(p.xp / 100) + 1;
    const isEs = this.state.lang === "es";
    document.getElementById("statsSummaryText").textContent =
      isEs ? `⭐ Nivel ${lvl} · ${p.xp} XP · 🔥 Racha ${p.streak}` : `⭐ Level ${lvl} · ${p.xp} XP · 🔥 Streak ${p.streak}`;
    const totalVisited = new Set(this.state.profiles.flatMap(pr => pr.visited)).size;
    document.getElementById("familyGoalText").textContent =
      isEs ? `🎯 Meta familiar: ${totalVisited} / ${COUNTRIES.length} países descubiertos` : `🎯 Family goal: ${totalVisited} / ${COUNTRIES.length} countries discovered`;
    document.getElementById("reviewMistakesBtn").textContent =
      isEs ? `🧠 Repasar fallos (${(p.mistakes || []).length})` : `🧠 Review mistakes (${(p.mistakes || []).length})`;
  },

  createProfile() {
    const name = document.getElementById("newProfileName").value.trim();
    if (!name) return;
    const isKid = document.getElementById("newProfileKid").checked;
    const id = "p_" + Date.now();
    this.state.profiles.push(Storage.normalizeProfile({
      id, name, avatar: UI.chosenAvatar, isKid
    }, this.state.profiles.length));
    this.state.activeId = id;
    Storage.save(this.state);
    setTimeout(() => UI.openTutorial(true), 250);
    document.getElementById("newProfileName").value = "";
    document.getElementById("newProfileKid").checked = false;
    UI.closeModal("profileModal");
    if (Game.inProgress) Game.quit();
    this.syncHeader();
    this.updateStatsDrawer();
    this.renderLeaderboard();
    Explore.redraw();
    Explore.renderList();
  },

  deleteProfile(id) {
    if (this.state.profiles.length <= 1) return;
    if (!confirm(this.t("deleteConfirm"))) return;
    this.state.profiles = this.state.profiles.filter(p => p.id !== id);
    if (this.state.activeId === id) {
      this.state.activeId = this.state.profiles[0].id;
    }
    Storage.save(this.state);
    UI.openProfileModal();
    this.syncHeader();
    this.updateStatsDrawer();
    this.renderLeaderboard();
    Explore.redraw();
    Explore.renderList();
  },

  switchProfile(id) {
    this.state.activeId = id;
    Storage.save(this.state);
    setTimeout(() => UI.openTutorial(true), 250);
    UI.closeModal("profileModal");
    if (Game.inProgress) Game.quit();
    this.syncHeader();
    this.updateStatsDrawer();
    this.renderLeaderboard();
    Explore.redraw();
    Explore.renderList();
  },

  renderLeaderboard() {
    const sorted = [...this.state.profiles].sort((a, b) => b.xp - a.xp);
    document.getElementById("leaderboardList").innerHTML = sorted.map((p, idx) => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid var(--border);">
        <span style="display:inline-flex; align-items:center; gap:6px;">
          <strong>#${idx + 1}</strong> ${this.renderAvatarHtml(p.avatar)} ${escapeHtml(p.name)}
        </span>
        <span>✈️ ${p.visited.length} · ⭐ ${p.xp} XP</span>
      </div>
    `).join("");
  },

  shareDuel() {
    const shuffled = [...this.getCatalog()].sort(() => Math.random() - 0.5).slice(0, 5);
    const pool = shuffled.map(c => c.iso).join(",");
    const url = `${location.origin}${location.pathname}?duel=${encodeURIComponent(pool)}`;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    alert((this.state.lang === "es" ? "¡Enlace de duelo copiado! Compártelo con tu familia:\n" : "Duel link copied! Share it with your family:\n") + url);
  },

  exportBackup() {
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "terraquest-familia.json";
    a.click();
  },

  importBackup() {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = ".json";
    inp.onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length) {
            this.state = Storage.normalizeState(parsed);
            Storage.save(this.state);
            location.reload();
          } else {
            alert("El JSON no contiene perfiles válidos.");
          }
        } catch (err) { alert("Archivo no válido."); }
      };
      reader.readAsText(file);
    };
    inp.click();
  }
};

const Globe3D = {
  canvas: null,
  ctx: null,
  rot: [10, -22, 0],
  vel: [0.22, 0],
  dragging: false,
  movedDist: 0,
  lastPos: null,
  clayImg: null,
  currentProj: null,
  ripples: [],

  init() {
    this.canvas = document.getElementById("globeCanvas");
    this.ctx = this.canvas.getContext("2d");

    const img = new Image();
    img.src = "assets/globe.jpg";
    img.onload = () => { this.clayImg = img; };

    this.resize();
    window.addEventListener("resize", () => this.resize());

    this.canvas.addEventListener("pointerdown", e => {
      this.dragging = true;
      this.movedDist = 0;
      this.lastPos = [e.clientX, e.clientY];
      this.canvas.setPointerCapture(e.pointerId);
    });
    this.canvas.addEventListener("pointermove", e => {
      if (!this.dragging || !this.lastPos) return;
      const dx = e.clientX - this.lastPos[0];
      const dy = e.clientY - this.lastPos[1];
      this.movedDist += Math.hypot(dx, dy);
      this.rot[0] += dx * 0.45;
      this.rot[1] = Math.max(-75, Math.min(75, this.rot[1] - dy * 0.45));
      this.vel = [dx * 0.12, -dy * 0.06];
      GeoBit.lean(dx);
      this.lastPos = [e.clientX, e.clientY];
    });
    this.canvas.addEventListener("pointerup", e => {
      const wasTap = this.dragging && this.movedDist < 12;
      this.dragging = false;
      GeoBit.clearLean();
      if (wasTap) this.handleTap(e);
    });

    const loop = () => {
      if (!this.dragging) {
        this.rot[0] += this.vel[0];
        this.vel[0] = this.vel[0] * 0.96 + 0.16 * 0.04;
      }
      this.draw();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },

  handleTap(e) {
    if (!this.currentProj || !App.worldFeatures.length || !window.d3) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    this.ripples.push({ x, y, r: 4, alpha: 0.95 });
    const coords = this.currentProj.invert([x, y]);
    if (!coords || isNaN(coords[0])) return;

    const hitFeature = App.worldFeatures.find(f => d3.geoContains(f, coords));
    if (hitFeature) {
      const meta = COUNTRIES.find(c => c.num === String(hitFeature.id).padStart(3, "0"));
      if (meta) {
        AudioEngine.playTone(true);
        UI.showTab("explore");
        Explore.focusCountry(meta.iso);
      }
    }
  },

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.max(260, rect.width);
    const h = Math.max(260, rect.height);
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.w = w;
    this.h = h;
  },

  draw() {
    const { ctx, w, h } = this;
    if (!ctx || !w || !window.d3) return;
    ctx.clearRect(0, 0, w, h);

    const r = Math.min(w, h) * 0.40;
    const cx = w / 2 + 24;
    const cy = h / 2 + 6;
    const proj = d3.geoOrthographic().scale(r).translate([cx, cy]).rotate(this.rot).clipAngle(90);
    this.currentProj = proj;
    const path = d3.geoPath(proj, ctx);

    if (!App.worldFeatures.length && this.clayImg) {
      const size = r * 2.3;
      ctx.drawImage(this.clayImg, cx - size / 2, cy - size / 2, size, size);
      return;
    }

    const oceanGrad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    oceanGrad.addColorStop(0, "#60a5fa");
    oceanGrad.addColorStop(0.65, "#2563eb");
    oceanGrad.addColorStop(1, "#1e3a8a");
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = oceanGrad;
    ctx.fill();

    ctx.beginPath();
    path(d3.geoGraticule10());
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 0.7;
    ctx.stroke();

    const active = App.getActive();
    if (App.worldFeatures.length) {
      App.worldFeatures.forEach(f => {
        const meta = COUNTRIES.find(c => c.num === String(f.id).padStart(3, "0"));
        const isVisited = meta && active.visited.includes(meta.iso);
        ctx.beginPath();
        path(f);
        ctx.fillStyle = isVisited ? "#facc15" : "#4ade80";
        ctx.fill();
        ctx.strokeStyle = "#14532d";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      });
    }

    active.visited.forEach(iso => {
      const c = COUNTRIES.find(item => item.iso === iso);
      if (!c) return;
      const dist = d3.geoDistance([c.lon, c.lat], [-this.rot[0], -this.rot[1]]);
      if (dist < Math.PI / 2) {
        const pt = proj([c.lon, c.lat]);
        if (pt) {
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 4.8, 0, Math.PI * 2);
          ctx.fillStyle = "#dc2626";
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = "#fff";
          ctx.stroke();
        }
      }
    });

    // Ondas táctiles al pulsar sobre el globo
    if (this.ripples.length) {
      this.ripples.forEach(rp => {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(250, 204, 21, ${rp.alpha})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        rp.r += 1.6;
        rp.alpha -= 0.04;
      });
      this.ripples = this.ripples.filter(rp => rp.alpha > 0);
    }
  }
};

const Explore = {
  svg: null,
  g: null,
  projection: null,
  path: null,
  zoomBehavior: null,
  currentTransform: null,
  filter: "all",
  focusedIso: null,
  editingCityIso: null,

  init() {
    this.renderList();
    if (!window.d3) return;
    this.currentTransform = d3.zoomIdentity;
    this.svg = d3.select("#exploreSvg");
    this.g = this.svg.append("g");
    this.projection = d3.geoNaturalEarth1().scale(148).translate([400, 215]);
    this.path = d3.geoPath().projection(this.projection);

    this.zoomBehavior = d3.zoom()
      .scaleExtent([1, 18])
      .on("zoom", event => {
        this.currentTransform = event.transform;
        this.g.attr("transform", event.transform);
        this.updatePinsScale();
      });

    this.svg.call(this.zoomBehavior);
    this.redraw();
  },

  redraw() {
    if (!this.g) return;
    this.g.selectAll("*").remove();
    const active = App.getActive();

    if (App.worldFeatures.length) {
      this.g.selectAll("path.country")
        .data(App.worldFeatures)
        .enter()
        .append("path")
        .attr("class", "country")
        .attr("d", this.path)
        .attr("fill", f => {
          const meta = COUNTRIES.find(c => c.num === String(f.id).padStart(3, "0"));
          if (!meta) return "#cbd5e1";
          if (active.visited.includes(meta.iso)) return "#facc15";
          if (active.wish.includes(meta.iso)) return "#93c5fd";
          return "#86efac";
        })
        .attr("stroke", "#334155")
        .attr("stroke-width", 0.5)
        .style("cursor", "pointer")
        .on("click", (event, f) => {
          const meta = COUNTRIES.find(c => c.num === String(f.id).padStart(3, "0"));
          if (meta) this.focusCountry(meta.iso);
        });
    }

    const citiesMap = active.cities || {};
    Object.entries(citiesMap).forEach(([iso, list]) => {
      (list || []).forEach(city => {
        const pt = this.projection([city.lon, city.lat]);
        if (!pt) return;
        const pin = this.g.append("g")
          .attr("class", "city-pin")
          .attr("transform", `translate(${pt[0]}, ${pt[1]})`);

        pin.append("circle")
          .attr("r", 4)
          .attr("fill", "#dc2626")
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 1.2);

        pin.append("text")
          .attr("class", "city-label")
          .attr("x", 5)
          .attr("y", 3)
          .attr("font-size", "9px")
          .attr("font-weight", "800")
          .attr("fill", "#1e293b")
          .attr("paint-order", "stroke")
          .attr("stroke", "#ffffff")
          .attr("stroke-width", "2.5px")
          .text(city.name);
      });
    });

    this.updatePinsScale();
  },

  updatePinsScale() {
    const k = (this.currentTransform && this.currentTransform.k) || 1;
    this.g.selectAll(".city-pin circle").attr("r", Math.max(1.2, 4.2 / Math.sqrt(k))).attr("stroke-width", 1.2 / Math.sqrt(k));
    this.g.selectAll(".city-label")
      .attr("font-size", `${Math.max(1.8, 10 / Math.pow(k, 0.85))}px`)
      .attr("stroke-width", `${1.6 / Math.pow(k, 0.85)}px`)
      .style("display", k >= 2.2 ? "block" : "none");
  },

  getPrimaryPolygonFeature(feat, meta) {
    if (!feat || !feat.geometry || feat.geometry.type !== "MultiPolygon") return feat;
    let bestPoly = feat.geometry.coordinates[0];
    let bestDist = Infinity;
    feat.geometry.coordinates.forEach(poly => {
      const sub = { type: "Feature", geometry: { type: "Polygon", coordinates: poly } };
      const c = d3.geoCentroid(sub);
      const dist = d3.geoDistance(c, [meta.lon, meta.lat]);
      if (dist < bestDist) {
        bestDist = dist;
        bestPoly = poly;
      }
    });
    return { type: "Feature", geometry: { type: "Polygon", coordinates: bestPoly } };
  },

  focusCountry(iso, scrollTop = false) {
    const meta = COUNTRIES.find(c => c.iso === iso);
    if (!meta) return;
    this.focusedIso = iso;
    const lang = App.state.lang;
    document.getElementById("mapFocusLabel").textContent = `${meta.flag} ${meta[lang]}`;
    const btn = document.getElementById("quickAddCityBtn");
    btn.style.display = "inline-flex";

    const p = App.getActive();
    const qInput = document.getElementById("searchInput");
    if (qInput && qInput.value.trim()) qInput.value = "";
    if ((this.filter === "visited" && !p.visited.includes(iso)) ||
        (this.filter === "wish" && !p.wish.includes(iso))) {
      this.filter = "all";
      ["all", "visited", "wish"].forEach(id => {
        document.getElementById(`flt-${id}`).classList.toggle("visited-on", id === "all");
      });
    }

    this.renderList();

    const listEl = document.getElementById("countryList");
    if (scrollTop) {
      const mapEl = document.querySelector(".explore-map-box");
      if (mapEl) mapEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (listEl && listEl.firstElementChild) {
      listEl.firstElementChild.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    if (!this.svg) return;
    const rawFeat = App.worldFeatures.find(f => String(f.id).padStart(3, "0") === meta.num);
    const feat = this.getPrimaryPolygonFeature(rawFeat, meta);
    if (feat) {
      const bounds = this.path.bounds(feat);
      const dx = bounds[1][0] - bounds[0][0];
      const dy = bounds[1][1] - bounds[0][1];
      const x = (bounds[0][0] + bounds[1][0]) / 2;
      const y = (bounds[0][1] + bounds[1][1]) / 2;
      const scale = Math.max(3.2, Math.min(13, 0.72 / Math.max(dx / 800, dy / 420)));
      const translate = [400 - scale * x, 210 - scale * y];
      this.svg.transition().duration(550).call(
        this.zoomBehavior.transform,
        d3.zoomIdentity.translate(translate[0], translate[1]).scale(scale)
      );
    } else {
      const pt = this.projection([meta.lon, meta.lat]);
      if (pt) {
        this.svg.transition().duration(550).call(
          this.zoomBehavior.transform,
          d3.zoomIdentity.translate(400 - 5 * pt[0], 210 - 5 * pt[1]).scale(5)
        );
      }
    }
  },

  zoomBy(factor) {
    if (this.svg) this.svg.transition().duration(250).call(this.zoomBehavior.scaleBy, factor);
  },

  resetZoom() {
    this.focusedIso = null;
    document.getElementById("mapFocusLabel").textContent = App.t("worldView");
    document.getElementById("quickAddCityBtn").style.display = "none";
    this.renderList();
    if (this.svg) this.svg.transition().duration(450).call(this.zoomBehavior.transform, d3.zoomIdentity);
  },

  setFilter(f) {
    this.filter = f;
    ["all", "visited", "wish"].forEach(id => {
      document.getElementById(`flt-${id}`).classList.toggle("visited-on", id === f);
    });
    this.renderList();
  },

  toggleStatus(iso, type) {
    const p = App.getActive();
    p.visited = p.visited || [];
    p.wish = p.wish || [];
    if (type === "visited") {
      const i = p.visited.indexOf(iso);
      if (i >= 0) p.visited.splice(i, 1);
      else {
        p.visited.push(iso);
        p.wish = p.wish.filter(x => x !== iso);
      }
    } else {
      const i = p.wish.indexOf(iso);
      if (i >= 0) p.wish.splice(i, 1);
      else {
        p.wish.push(iso);
        p.visited = p.visited.filter(x => x !== iso);
      }
    }
    Storage.save(App.state);
    App.syncHeader();
    App.updateStatsDrawer();
    App.renderLeaderboard();
    this.redraw();
    this.renderList();
  },

  openCityModal(iso) {
    if (!iso) return;
    this.editingCityIso = iso;
    const meta = COUNTRIES.find(c => c.iso === iso);
    const p = App.getActive();
    p.cities = p.cities || {};
    p.cities[iso] = p.cities[iso] || [];

    document.getElementById("cityModalTitle").textContent = `${meta.flag} ${App.state.lang === "es" ? "Ciudades en" : "Cities in"} ${meta[App.state.lang]}`;
    const existingNames = new Set(p.cities[iso].map(c => c.name.toLowerCase()));

    document.getElementById("cityModalSuggested").innerHTML = (meta.cities || []).length
      ? `<div style="font-size:0.8rem; color:var(--muted); margin-bottom:5px;">${App.state.lang === "es" ? "Toca para añadir en 1 clic:" : "Tap to add in 1 click:"}</div>` +
        meta.cities.map(c => `
          <button class="mini-btn ${existingNames.has(c.name.toLowerCase()) ? "visited-on" : ""}" style="margin:2px;"
            onclick="Explore.togglePresetCity('${iso}', '${escapeHtml(c.name)}', ${c.lat}, ${c.lon})">
            📍 ${escapeHtml(c.name)}
          </button>
        `).join("")
      : "";

    this.renderCurrentCityChips();
    document.getElementById("cityModal").classList.add("open");
  },

  togglePresetCity(iso, name, lat, lon) {
    const p = App.getActive();
    p.cities = p.cities || {};
    p.cities[iso] = p.cities[iso] || [];
    const idx = p.cities[iso].findIndex(c => c.name.toLowerCase() === name.toLowerCase());
    if (idx >= 0) p.cities[iso].splice(idx, 1);
    else {
      p.cities[iso].push({ name, lat, lon });
      if (!p.visited.includes(iso)) p.visited.push(iso);
    }
    Storage.save(App.state);
    App.syncHeader();
    this.redraw();
    this.renderList();
    this.openCityModal(iso);
  },

  findLandPointNear(meta, existingCities) {
    const baseLon = meta.lon;
    const baseLat = meta.lat;
    const rawFeat = window.d3 && App.worldFeatures.find(f => String(f.id).padStart(3, "0") === meta.num);
    const feat = this.getPrimaryPolygonFeature(rawFeat, meta);
    const isTooClose = (lat, lon) =>
      existingCities.some(c => Math.hypot(c.lat - lat, c.lon - lon) < 0.22);

    if (!feat || !window.d3) {
      const seed = existingCities.length + 1;
      return { lat: baseLat + Math.sin(seed) * 0.25, lon: baseLon + Math.cos(seed) * 0.25 };
    }

    for (let step = 0; step < 36; step++) {
      const angle = step * 1.375; // Ángulo áureo para dispersión sin colisiones tras borrados
      const radius = 0.2 + step * 0.09;
      const cand = [baseLon + Math.cos(angle) * radius, baseLat + Math.sin(angle) * radius];
      if (d3.geoContains(feat, cand) && !isTooClose(cand[1], cand[0])) {
        return { lat: cand[1], lon: cand[0] };
      }
    }
    const c = d3.geoCentroid(feat);
    return { lat: c[1], lon: c[0] };
  },

  addCustomCity() {
    const inp = document.getElementById("customCityInput");
    const name = inp.value.trim();
    const iso = this.editingCityIso;
    if (!name || !iso) return;
    const meta = COUNTRIES.find(c => c.iso === iso);
    const p = App.getActive();
    p.cities[iso] = p.cities[iso] || [];
    if (p.cities[iso].some(c => c.name.toLowerCase() === name.toLowerCase())) {
      inp.value = "";
      return;
    }
    const pt = this.findLandPointNear(meta, p.cities[iso]);
    p.cities[iso].push({ name, lat: pt.lat, lon: pt.lon });
    if (!p.visited.includes(iso)) p.visited.push(iso);
    inp.value = "";
    Storage.save(App.state);
    App.syncHeader();
    this.redraw();
    this.renderList();
    this.openCityModal(iso);
  },

  renderCurrentCityChips() {
    const iso = this.editingCityIso;
    const list = (App.getActive().cities || {})[iso] || [];
    document.getElementById("cityModalCurrent").innerHTML = list.map((c, idx) => `
      <span class="city-tag">📍 ${escapeHtml(c.name)}
        <strong style="cursor:pointer;" onclick="Explore.removeCity('${iso}', ${idx})">×</strong>
      </span>
    `).join("");
  },

  removeCity(iso, idx) {
    const p = App.getActive();
    if (p.cities && p.cities[iso]) {
      p.cities[iso].splice(idx, 1);
      Storage.save(App.state);
      this.redraw();
      this.renderList();
      this.openCityModal(iso);
    }
  },

  renderList() {
    const q = (document.getElementById("searchInput").value || "").toLowerCase().trim();
    const p = App.getActive();
    const lang = App.state.lang;
    let list = App.getCatalog().filter(c => {
      const isVis = p.visited.includes(c.iso);
      const isWish = p.wish.includes(c.iso);
      if (this.filter === "visited" && !isVis) return false;
      if (this.filter === "wish" && !isWish) return false;
      if (!q) return true;
      const cityMatch = ((p.cities || {})[c.iso] || []).some(ct => ct.name.toLowerCase().includes(q));
      return c[lang].toLowerCase().includes(q) || c[lang === "es" ? "capEs" : "capEn"].toLowerCase().includes(q) || cityMatch;
    });

    if (this.focusedIso) {
      if (!list.some(c => c.iso === this.focusedIso)) {
        const focusedMeta = COUNTRIES.find(c => c.iso === this.focusedIso);
        if (focusedMeta) list.unshift(focusedMeta);
      }
      list = [...list].sort((a, b) => (a.iso === this.focusedIso ? -1 : b.iso === this.focusedIso ? 1 : 0));
    }

    document.getElementById("countryList").innerHTML = list.map(c => {
      const isVis = p.visited.includes(c.iso);
      const isWish = p.wish.includes(c.iso);
      const isFocused = c.iso === this.focusedIso;
      const cities = ((p.cities || {})[c.iso] || []);
      return `
        <div class="country-item ${isFocused ? "focused-card" : ""}">
          <div class="country-head">
            <div>
              <strong style="font-size:1rem;">${c.flag} ${c[lang]}</strong>
              <div style="font-size:0.8rem; color:var(--muted);">🏛️ ${lang === "es" ? c.capEs : c.capEn}</div>
            </div>
            <button class="mini-btn" onclick="Explore.focusCountry('${c.iso}', true)">${App.t("zoom")}</button>
          </div>
          ${cities.length ? `<div class="city-chips">${cities.map(ct => `<span class="city-tag">📍 ${escapeHtml(ct.name)}</span>`).join("")}</div>` : ""}
          <div class="country-actions">
            <button class="mini-btn" onclick="Game.practiceCountry('${c.iso}')">${App.t("practice")}</button>
            <button class="mini-btn ${isVis ? "visited-on" : ""}" onclick="Explore.toggleStatus('${c.iso}', 'visited')">${App.t("visited")}</button>
            <button class="mini-btn ${isWish ? "wish-on" : ""}" onclick="Explore.toggleStatus('${c.iso}', 'wish')">${App.t("wish")}</button>
            <button class="mini-btn" onclick="Explore.openCityModal('${c.iso}')">${App.t("cities")} (${cities.length})</button>
          </div>
        </div>
      `;
    }).join("");
  },

  exportPostcard() {
    const p = App.getActive();
    const lang = App.state.lang;
    const isEs = lang === "es";
    const entries = p.visited.map(iso => {
      const c = COUNTRIES.find(item => item.iso === iso);
      const cityList = ((p.cities || {})[iso] || []).map(x => x.name).join(", ");
      return c ? `${c.flag} ${c[lang]}${cityList ? ` (${cityList})` : ""}` : iso;
    });
    const fullText = entries.length ? entries.join("   ·   ") : App.t("postcardEmpty");

    const measureCanvas = document.createElement("canvas");
    const mCtx = measureCanvas.getContext("2d");
    mCtx.font = "19px system-ui";
    const words = fullText.split(" ");
    let line = "", lines = [];
    words.forEach(w => {
      const test = line + w + " ";
      if (mCtx.measureText(test).width > 800 && line) {
        lines.push(line.trim());
        line = w + " ";
      } else line = test;
    });
    if (line.trim()) lines.push(line.trim());

    const dynamicHeight = Math.max(540, 235 + lines.length * 32 + 40);
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = dynamicHeight;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#fffdf9";
    ctx.fillRect(0, 0, 900, dynamicHeight);

    if (App.bannerImg) {
      ctx.drawImage(App.bannerImg, 18, 18, 864, 150);
      ctx.fillStyle = "rgba(24, 18, 12, 0.58)";
      ctx.fillRect(18, 18, 864, 150);
    } else {
      ctx.fillStyle = "#241e18";
      ctx.fillRect(18, 18, 864, 150);
    }

    ctx.strokeStyle = "#e06d3b";
    ctx.lineWidth = 12;
    ctx.strokeRect(18, 18, 864, dynamicHeight - 36);

    ctx.fillStyle = "#fffdf9";
    ctx.font = "bold 32px system-ui";
    ctx.fillText(`${App.t("postcardTitle")} — ${p.name}`, 44, 82);

    ctx.font = "20px system-ui";
    ctx.fillStyle = "#fef3c7";
    const totalCities = Object.values(p.cities || {}).reduce((acc, arr) => acc + arr.length, 0);
    const subStats = isEs
      ? `✈️ ${p.visited.length} países visitados · 📍 ${totalCities} ciudades registradas · ⭐ ${p.xp} XP`
      : `✈️ ${p.visited.length} countries visited · 📍 ${totalCities} cities pinned · ⭐ ${p.xp} XP`;
    ctx.fillText(subStats, 44, 122);

    ctx.fillStyle = "#241e18";
    ctx.font = "19px system-ui";
    lines.forEach((ln, i) => ctx.fillText(ln, 44, 215 + i * 32));

    const a = document.createElement("a");
    a.download = `postal-terraquest-${p.name.toLowerCase()}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }
};

const Game = {
  selectedMode: "classic",
  queue: [],
  lastDuelQueue: [],
  idx: 0,
  lives: 3,
  scoreCount: 0,
  locked: false,
  inProgress: false,
  isDuel: false,

  selectMode(m) {
    this.selectedMode = m;
    App.renderModeStrip();
  },

  practiceCountry(iso) {
    const target = COUNTRIES.find(c => c.iso === iso);
    if (!target) return;
    this.startCustomQueue([target], false);
  },

  startCustomQueue(customList, isDuel = false) {
    UI.showTab("play");
    if (isDuel) {
      this.selectedMode = "classic";
      App.renderModeStrip();
    }
    this.queue = [...customList];
    this.lastDuelQueue = [...customList];
    this.idx = 0;
    this.lives = 3;
    this.scoreCount = 0;
    this.inProgress = true;
    this.isDuel = isDuel;
    this.showQuizUI();
  },

  start(overrideMode) {
    const mode = overrideMode || this.selectedMode;
    this.selectedMode = mode;
    const p = App.getActive();
    let pool = App.getCatalog();
    if (mode === "review" && (p.mistakes || []).length) {
      pool = COUNTRIES.filter(c => p.mistakes.includes(c.iso));
    }
    this.queue = [...pool].sort(() => Math.random() - 0.5).slice(0, 8);
    this.idx = 0;
    this.lives = 3;
    this.scoreCount = 0;
    this.inProgress = true;
    this.isDuel = false;
    this.showQuizUI();
  },

  showQuizUI() {
    document.getElementById("homeView").style.display = "none";
    document.getElementById("duelResultView").style.display = "none";
    document.getElementById("quizView").style.display = "block";
    this.renderQuestion();
  },

  showDuelSummary() {
    this.inProgress = false;
    document.getElementById("quizView").style.display = "none";
    document.getElementById("duelResultView").style.display = "block";
    const p = App.getActive();
    const isEs = App.state.lang === "es";
    document.getElementById("duelResultScore").textContent = `${p.avatar === "GEOBIT" ? "🤖" : p.avatar} ${p.name}: ${this.scoreCount} / ${this.queue.length}`;
    document.getElementById("duelResultDetail").textContent = isEs
      ? `¡Has ganado +${this.scoreCount * 15} XP en este reto! Comparte tu marcador para comparar.`
      : `You earned +${this.scoreCount * 15} XP in this challenge! Share your score to compare.`;
  },

  shareDuelResult() {
    const p = App.getActive();
    const isEs = App.state.lang === "es";
    const isos = this.lastDuelQueue.map(c => c.iso).join(",");
    const url = `${location.origin}${location.pathname}?duel=${encodeURIComponent(isos)}`;
    const msg = isEs
      ? `⚔️ Reto TerraQuest: ${p.name} ha conseguido ${this.scoreCount}/${this.lastDuelQueue.length} aciertos. ¿Puedes superarme? ${url}`
      : `⚔️ TerraQuest Duel: ${p.name} scored ${this.scoreCount}/${this.lastDuelQueue.length}. Can you beat me? ${url}`;
    if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(() => {});
    alert(msg);
  },

  rematchDuel() {
    if (this.lastDuelQueue.length) {
      this.startCustomQueue(this.lastDuelQueue, true);
    } else {
      this.quit();
    }
  },

  quit() {
    this.inProgress = false;
    this.isDuel = false;
    document.getElementById("quizView").style.display = "none";
    document.getElementById("duelResultView").style.display = "none";
    document.getElementById("homeView").style.display = "block";
    App.updateStatsDrawer();
  },

  renderSilhouetteSvg(country) {
    const rawFeat = App.worldFeatures.find(f => String(f.id).padStart(3, "0") === country.num);
    const feat = Explore.getPrimaryPolygonFeature(rawFeat, country);
    if (!feat || !window.d3) {
      return `<div style="color:#facc15; font-weight:900;">${country.lat.toFixed(1)}°, ${country.lon.toFixed(1)}°</div>`;
    }
    const proj = d3.geoMercator().fitExtent([[14, 14], [182, 154]], feat);
    const d = d3.geoPath().projection(proj)(feat);
    return `<svg viewBox="0 0 196 168" width="180" height="152">
      <path d="${d}" fill="#facc15" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round" />
    </svg>`;
  },

  renderQuestion() {
    const outOfLives = this.selectedMode === "survival" && this.lives <= 0;
    if (outOfLives) {
      AudioEngine.playTone(false);
      document.getElementById("quizFeedback").textContent = App.t("gameOver");
      setTimeout(() => this.quit(), 1400);
      return;
    }

    if (this.idx >= this.queue.length) {
      AudioEngine.playTone(true);
      const fill = document.getElementById("quizProgressFill");
      if (fill) fill.style.width = "100%";
      if (this.scoreCount > 0) FX.burstConfetti();
      if (this.isDuel) {
        this.showDuelSummary();
      } else {
        document.getElementById("quizFeedback").textContent = App.t("roundComplete");
        setTimeout(() => this.quit(), 1200);
      }
      return;
    }

    this.locked = false;
    const current = this.queue[this.idx];
    const lang = App.state.lang;
    const mode = (this.isDuel || this.selectedMode === "classic")
      ? ["flags", "capitals", "silhouette"][this.idx % 3]
      : this.selectedMode;

    document.getElementById("quizProgress").textContent = `${this.idx + 1} / ${this.queue.length}`;
    const fill = document.getElementById("quizProgressFill");
    if (fill) fill.style.width = `${Math.round((this.idx / Math.max(1, this.queue.length)) * 100)}%`;
    document.getElementById("quizLives").textContent = this.selectedMode === "survival" ? "❤️".repeat(Math.max(0, this.lives)) : "⭐";
    document.getElementById("quizFeedback").textContent = "";

    const media = document.getElementById("quizMedia");
    media.classList.remove("quiz-media-enter");
    void media.offsetWidth;
    media.classList.add("quiz-media-enter");
    const prompt = document.getElementById("quizPrompt");
    let askCapitals = false;

    if (mode === "flags") {
      media.innerHTML = `<div class="flag-display">${current.flag}</div>`;
      prompt.textContent = lang === "es" ? "¿A qué país pertenece esta bandera?" : "Which country has this flag?";
    } else if (mode === "silhouette") {
      media.innerHTML = `<div class="silhouette-box">${this.renderSilhouetteSvg(current)}</div>`;
      prompt.textContent = lang === "es" ? "¿Qué país tiene esta silueta?" : "Which country matches this silhouette?";
    } else {
      media.innerHTML = `<div class="flag-display">${current.flag}</div>`;
      prompt.textContent = lang === "es" ? `¿Cuál es la capital de ${current.es}?` : `What is the capital of ${current.en}?`;
      askCapitals = true;
    }

    const distractors = App.getCatalog()
      .filter(c => c.iso !== current.iso)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [current, ...distractors].sort(() => Math.random() - 0.5);

    document.getElementById("quizOptions").innerHTML = options.map(opt => {
      const label = askCapitals ? (lang === "es" ? opt.capEs : opt.capEn) : opt[lang];
      return `<button class="opt-btn" onclick="Game.answer('${opt.iso}', this)">${label}</button>`;
    }).join("");
  },

  answer(chosenIso, btn) {
    if (this.locked) return;
    this.locked = true;
    const current = this.queue[this.idx];
    const p = App.getActive();
    const ok = chosenIso === current.iso;

    if (ok) {
      btn.classList.add("correct");
      AudioEngine.playTone(true);
      this.scoreCount += 1;
      p.xp += 15;
      p.streak += 1;
      p.mistakes = (p.mistakes || []).filter(x => x !== current.iso);
      document.getElementById("quizFeedback").textContent = App.state.lang === "es" ? "✅ ¡Correcto! +15 XP" : "✅ Correct! +15 XP";
      FX.spawnXpFloat("+15 XP");
      GeoBit.setEmotion("happy", 850);
    } else {
      btn.classList.add("wrong");
      AudioEngine.playTone(false);
      p.streak = 0;
      if (this.selectedMode === "survival") this.lives--;
      p.mistakes = Array.from(new Set([...(p.mistakes || []), current.iso]));
      document.getElementById("quizFeedback").textContent = `${App.state.lang === "es" ? "❌ Era" : "❌ It was"} ${current[App.state.lang]}`;
      GeoBit.setEmotion("sad", 850);
    }

    Storage.save(App.state);
    App.renderLeaderboard();
    setTimeout(() => {
      this.idx++;
      this.renderQuestion();
    }, 950);
  }
};



const GeoBit = {
  stateTimer: null,

  setEmotion(emotion, duration = 850) {
    const rigs = [
      document.getElementById("geobitHomeRig"),
      document.getElementById("geobitQuizRig")
    ].filter(Boolean);

    clearTimeout(this.stateTimer);
    rigs.forEach(rig => {
      rig.classList.remove("state-poke", "state-happy", "state-sad");
      void rig.offsetWidth;
      rig.classList.add(`state-${emotion}`);
    });

    this.stateTimer = setTimeout(() => {
      rigs.forEach(rig => rig.classList.remove("state-poke", "state-happy", "state-sad"));
    }, duration);
  },

  setMusicMode(isOn) {
    const homeRig = document.getElementById("geobitHomeRig");
    if (homeRig) homeRig.classList.toggle("state-music", Boolean(isOn));
  },

  lean(dx) {
    const homeRig = document.getElementById("geobitHomeRig");
    if (!homeRig) return;
    homeRig.classList.remove("lean-left", "lean-right");
    if (dx < -2) homeRig.classList.add("lean-left");
    else if (dx > 2) homeRig.classList.add("lean-right");
  },

  clearLean() {
    const homeRig = document.getElementById("geobitHomeRig");
    if (homeRig) homeRig.classList.remove("lean-left", "lean-right");
  },

  poke() {
    this.setEmotion("poke", 600);
    AudioEngine.playTone(true);
    UI.cycleGeoBitTip();
  }
};

const FX = {
  spawnXpFloat(text) {
    const layer = document.getElementById("xpFloatLayer");
    if (!layer) return;
    const tag = document.createElement("div");
    tag.className = "xp-float-tag";
    tag.textContent = text;
    layer.appendChild(tag);
    setTimeout(() => tag.remove(), 950);
  },

  burstConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#e06d3b", "#eab308", "#2a7f62", "#2563eb", "#ec4899"];
    const pieces = Array.from({ length: 55 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * 140,
      y: h * 0.38,
      vx: (Math.random() - 0.5) * 9,
      vy: -4 - Math.random() * 7,
      size: 6 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25
    }));

    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      frame++;
      if (frame < 75) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, w, h);
    };
    requestAnimationFrame(tick);
  }
};

const UI = {
  chosenAvatar: "GEOBIT",
  tipIdx: 0,
  tips: {
    es: [
      "¡Hola! Soy Geo-Bit. Toca un país o pulsa Jugar para explorar el mundo.",
      "💡 Consejo: En Explorar puedes hacer zoom con los dedos y marcar ciudades visitadas.",
      "🎵 Activa Flow Music arriba para estudiar geografía con música Lo-Fi relajante.",
      "🖼️ Exporta tu Postal PNG en Explorar para guardar el recuerdo de vuestros viajes."
    ],
    en: [
      "Hi! I'm Geo-Bit. Tap any country or press Play to explore the world.",
      "💡 Tip: In Explore you can pinch to zoom and pin your visited cities.",
      "🎵 Turn on Flow Music at the top for relaxing Lo-Fi study beats.",
      "🖼️ Export your PNG Postcard in Explore to save your family travel memories."
    ]
  },

  refreshGeoBitTip() {
    const list = this.tips[App.state.lang] || this.tips.es;
    document.getElementById("geobitTip").textContent = list[this.tipIdx % list.length];
  },

  cycleGeoBitTip() {
    const list = this.tips[App.state.lang] || this.tips.es;
    this.tipIdx = (this.tipIdx + 1) % list.length;
    document.getElementById("geobitTip").textContent = list[this.tipIdx];
  },

  showTab(tab) {
    document.querySelectorAll(".tab-panel").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(el => el.classList.remove("active"));
    document.getElementById(`tab-${tab}`).classList.add("active");
    document.getElementById(`nav-${tab}`).classList.add("active");
    if (tab === "play") Globe3D.resize();
    if (tab === "explore") Explore.redraw();
  },

  openProfileModal() {
    const active = App.getActive();
    const canDelete = App.state.profiles.length > 1;
    document.getElementById("profileList").innerHTML = App.state.profiles.map(p => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:8px; border-radius:12px; background:${p.id === active.id ? "#fef3c7" : "var(--bg)"}; margin-bottom:6px; gap:6px;">
        <span style="display:inline-flex; align-items:center; gap:6px;">
          ${App.renderAvatarHtml(p.avatar)} <strong>${escapeHtml(p.name)}</strong> ${p.isKid ? "(👶 <12)" : ""}
        </span>
        <div style="display:flex; gap:5px;">
          <button class="mini-btn" onclick="App.switchProfile('${p.id}')">${App.t("choose")}</button>
          ${canDelete ? `<button class="mini-btn" style="color:#dc2626;" onclick="App.deleteProfile('${p.id}')">🗑️</button>` : ""}
        </div>
      </div>
    `).join("");
    document.getElementById("profileModal").classList.add("open");
  },

  pickAvatar(btn, av) {
    this.chosenAvatar = av;
    document.querySelectorAll("#avatarPicker .mini-btn").forEach(b => b.classList.remove("visited-on"));
    btn.classList.add("visited-on");
  },

  closeModal(id) {
    document.getElementById(id).classList.remove("open");
  },

  tutStep: 0,
  tutSteps: {
    es: [
      {
        icon: "🌍",
        title: "¡Bienvenido a TerraQuest!",
        body: "Soy Geo-Bit, tu guía de expedición. Gira el globo 3D con el dedo o toca cualquier país para descubrirlo al instante."
      },
      {
        icon: "🎮",
        title: "5 Modos de Juego y Duelos",
        body: "Elige entre Clásico, Banderas, Capitales, Siluetas o 3 Vidas. Gana +15 XP por cada acierto o reta a tu familia con un enlace de duelo."
      },
      {
        icon: "🛂",
        title: "Pasaporte y Ciudades Visitadas",
        body: "En la pestaña Explorar haz zoom sobre cualquier país, marca tus destinos visitados o deseados y añade cada ciudad donde hayas estado."
      },
      {
        icon: "🏆",
        title: "Perfiles Familiares y Postal PNG",
        body: "Crea un perfil para cada miembro de la familia (con modo adaptado <12 años) y exporta una Postal PNG con todos vuestros viajes."
      }
    ],
    en: [
      {
        icon: "🌍",
        title: "Welcome to TerraQuest!",
        body: "I'm Geo-Bit, your expedition guide. Spin the 3D globe with your finger or tap any country to inspect it right away."
      },
      {
        icon: "🎮",
        title: "5 Game Modes & Family Duels",
        body: "Choose Classic, Flags, Capitals, Silhouettes, or 3 Lives. Earn +15 XP per correct answer or challenge your family with a duel link."
      },
      {
        icon: "🛂",
        title: "Passport & Visited Cities",
        body: "In the Explore tab, zoom into any country, mark visited or wishlist destinations, and pin every city you've explored."
      },
      {
        icon: "🏆",
        title: "Family Profiles & PNG Postcard",
        body: "Create a profile for each family member (including an adapted <12 kids mode) and export a PNG Postcard of your travels."
      }
    ]
  },

  openTutorial(manual = false) {
    this.tutStep = 0;
    this.renderTutorialStep();
    document.getElementById("tutorialModal").classList.add("open");
  },

  renderTutorialStep() {
    const lang = App.state.lang;
    const steps = this.tutSteps[lang] || this.tutSteps.es;
    const cur = steps[this.tutStep];
    document.getElementById("tutStepBadge").textContent = App.t("tutStepOf")
      .replace("{cur}", this.tutStep + 1)
      .replace("{tot}", steps.length);
    document.getElementById("tutVisualIcon").textContent = cur.icon;
    document.getElementById("tutTitle").textContent = cur.title;
    document.getElementById("tutBody").textContent = cur.body;
    document.getElementById("tutSkipBtn").textContent = App.t("tutSkip");
    document.getElementById("tutPrevBtn").textContent = App.t("tutPrev");
    document.getElementById("tutPrevBtn").style.visibility = this.tutStep === 0 ? "hidden" : "visible";
    document.getElementById("tutNextBtn").textContent =
      this.tutStep === steps.length - 1 ? App.t("tutFinish") : App.t("tutNext");

    document.getElementById("tutDots").innerHTML = steps.map((_, idx) =>
      `<span class="tut-dot ${idx === this.tutStep ? "active" : ""}"></span>`
    ).join("");
  },

  nextTutorialStep() {
    const steps = this.tutSteps[App.state.lang] || this.tutSteps.es;
    if (this.tutStep < steps.length - 1) {
      this.tutStep++;
      this.renderTutorialStep();
    } else {
      this.closeTutorial();
    }
  },

  prevTutorialStep() {
    if (this.tutStep > 0) {
      this.tutStep--;
      this.renderTutorialStep();
    }
  },

  closeTutorial() {
    App.state.tutorialSeen = true;
    Storage.save(App.state);
    this.closeModal("tutorialModal");
  }
};

window.addEventListener("DOMContentLoaded", () => App.init());
