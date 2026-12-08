/* Lógica Principal: Estado, Globo 3D, Mapa con Zoom/Ciudades, Juego y UI */
const Storage = {
  KEY: "terraquest_v5_state",
  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      lang: "es",
      catalogAll: false,
      activeId: "p1",
      profiles: [
        { id: "p1", name: "Explorador", avatar: "GEOBIT", isKid: false, xp: 0, streak: 0, visited: ["ESP"], wish: ["JPN"], cities: { ESP: [{ name: "Madrid", lat: 40.4168, lon: -3.7038 }] }, mistakes: [] }
      ]
    };
  },
  save(state) {
    try { localStorage.setItem(this.KEY, JSON.stringify(state)); } catch (e) {}
  }
};

const App = {
  state: Storage.load(),
  worldGeo: null,
  worldFeatures: [],
  bannerImg: null,

  getActive() {
    return this.state.profiles.find(p => p.id === this.state.activeId) || this.state.profiles[0];
  },

  getCatalog() {
    const p = this.getActive();
    return COUNTRIES.filter(c => this.state.catalogAll ? true : (c.tier === 1 || !p.isKid));
  },

  async init() {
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
      this.worldGeo = topojson.feature(topo, topo.objects.countries);
      this.worldFeatures = this.worldGeo.features || [];
    } catch (e) {
      console.warn("Modo offline: usando geometría interna de respaldo.");
    }

    Globe3D.init();
    Explore.init();
  },

  renderAvatarHtml(av) {
    if (av === "GEOBIT") {
      return `<img src="assets/geobit.jpg" alt="Geo-Bit" class="hdr-avatar-img" onerror="this.outerHTML='🤖'" />`;
    }
    return av || "🧭";
  },

  syncHeader() {
    const p = this.getActive();
    document.getElementById("hdrAvatar").innerHTML = this.renderAvatarHtml(p.avatar);
    document.getElementById("hdrName").textContent = p.name;
    document.getElementById("langLabel").textContent = this.state.lang.toUpperCase();
    document.getElementById("globeVisitedCount").textContent =
      `✈️ ${p.visited.length} ${this.state.lang === "es" ? "países" : "countries"}`;
  },

  toggleLang() {
    this.state.lang = this.state.lang === "es" ? "en" : "es";
    Storage.save(this.state);
    this.syncHeader();
    this.renderModeStrip();
    Explore.renderList();
  },

  toggleCatalogScope() {
    this.state.catalogAll = !this.state.catalogAll;
    Storage.save(this.state);
    document.getElementById("scopeBtn").textContent =
      this.state.catalogAll ? "📚 Catálogo: Completo" : "📚 Catálogo: Esenciales";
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
    document.getElementById("statsSummaryText").textContent =
      `⭐ Nivel ${lvl} · ${p.xp} XP · 🔥 Racha ${p.streak}`;
    const totalVisited = new Set(this.state.profiles.flatMap(pr => pr.visited)).size;
    document.getElementById("familyGoalText").textContent =
      `🎯 Meta familiar: ${totalVisited} / 25 países descubiertos`;
    document.getElementById("reviewMistakesBtn").textContent =
      `🧠 Repasar fallos (${(p.mistakes || []).length})`;
  },

  createProfile() {
    const name = document.getElementById("newProfileName").value.trim();
    if (!name) return;
    const isKid = document.getElementById("newProfileKid").checked;
    const id = "p_" + Date.now();
    this.state.profiles.push({
      id, name, avatar: UI.chosenAvatar, isKid, xp: 0, streak: 0,
      visited: [], wish: [], cities: {}, mistakes: []
    });
    this.state.activeId = id;
    Storage.save(this.state);
    document.getElementById("newProfileName").value = "";
    UI.closeModal("profileModal");
    this.syncHeader();
    this.updateStatsDrawer();
    this.renderLeaderboard();
    Explore.redraw();
    Explore.renderList();
  },

  switchProfile(id) {
    this.state.activeId = id;
    Storage.save(this.state);
    UI.closeModal("profileModal");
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
          <strong>#${idx + 1}</strong> ${this.renderAvatarHtml(p.avatar)} ${p.name}
        </span>
        <span>✈️ ${p.visited.length} · ⭐ ${p.xp} XP</span>
      </div>
    `).join("");
  },

  shareDuel() {
    const pool = this.getCatalog().slice(0, 5).map(c => c.iso).join(",");
    const url = `${location.origin}${location.pathname}?duel=${encodeURIComponent(pool)}`;
    if (navigator.clipboard) navigator.clipboard.writeText(url);
    alert("¡Enlace de duelo copiado! Compártelo con tu familia:\n" + url);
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
          if (parsed && parsed.profiles) {
            this.state = parsed;
            Storage.save(this.state);
            location.reload();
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
  lastPos: null,
  clayImg: null,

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
      this.lastPos = [e.clientX, e.clientY];
      this.canvas.setPointerCapture(e.pointerId);
    });
    this.canvas.addEventListener("pointermove", e => {
      if (!this.dragging || !this.lastPos) return;
      const dx = e.clientX - this.lastPos[0];
      const dy = e.clientY - this.lastPos[1];
      this.rot[0] += dx * 0.45;
      this.rot[1] = Math.max(-75, Math.min(75, this.rot[1] - dy * 0.45));
      this.vel = [dx * 0.12, -dy * 0.06];
      this.lastPos = [e.clientX, e.clientY];
    });
    this.canvas.addEventListener("pointerup", () => { this.dragging = false; });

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
    if (!ctx || !w) return;
    ctx.clearRect(0, 0, w, h);

    const r = Math.min(w, h) * 0.40;
    const cx = w / 2 + 24;
    const cy = h / 2 + 6;
    const proj = d3.geoOrthographic().scale(r).translate([cx, cy]).rotate(this.rot).clipAngle(90);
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
  }
};

const Explore = {
  svg: null,
  g: null,
  projection: null,
  path: null,
  zoomBehavior: null,
  currentTransform: d3.zoomIdentity,
  filter: "all",
  focusedIso: null,
  editingCityIso: null,

  init() {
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
    this.renderList();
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
    const k = this.currentTransform.k || 1;
    this.g.selectAll(".city-pin circle").attr("r", Math.max(1.4, 4.2 / Math.sqrt(k))).attr("stroke-width", 1.2 / Math.sqrt(k));
    this.g.selectAll(".city-label")
      .attr("font-size", `${Math.max(3.2, 10 / Math.pow(k, 0.72))}px`)
      .attr("stroke-width", `${2.4 / Math.pow(k, 0.72)}px`)
      .style("display", k >= 2.2 ? "block" : "none");
  },

  focusCountry(iso) {
    const meta = COUNTRIES.find(c => c.iso === iso);
    if (!meta) return;
    this.focusedIso = iso;
    const lang = App.state.lang;
    document.getElementById("mapFocusLabel").textContent = `${meta.flag} ${meta[lang]}`;
    const btn = document.getElementById("quickAddCityBtn");
    btn.style.display = "inline-flex";

    const feat = App.worldFeatures.find(f => String(f.id).padStart(3, "0") === meta.num);
    if (feat) {
      const bounds = this.path.bounds(feat);
      const dx = bounds[1][0] - bounds[0][0];
      const dy = bounds[1][1] - bounds[0][1];
      const x = (bounds[0][0] + bounds[1][0]) / 2;
      const y = (bounds[0][1] + bounds[1][1]) / 2;
      const scale = Math.max(2.8, Math.min(12, 0.75 / Math.max(dx / 800, dy / 420)));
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
    this.svg.transition().duration(250).call(this.zoomBehavior.scaleBy, factor);
  },

  resetZoom() {
    this.focusedIso = null;
    document.getElementById("mapFocusLabel").textContent = "🌍 Vista Mundial";
    document.getElementById("quickAddCityBtn").style.display = "none";
    this.svg.transition().duration(450).call(this.zoomBehavior.transform, d3.zoomIdentity);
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

    document.getElementById("cityModalTitle").textContent = `${meta.flag} Ciudades en ${meta[App.state.lang]}`;
    const existingNames = new Set(p.cities[iso].map(c => c.name.toLowerCase()));

    document.getElementById("cityModalSuggested").innerHTML = (meta.cities || []).length
      ? `<div style="font-size:0.8rem; color:var(--muted); margin-bottom:5px;">Toca para añadir en 1 clic:</div>` +
        meta.cities.map(c => `
          <button class="mini-btn ${existingNames.has(c.name.toLowerCase()) ? "visited-on" : ""}" style="margin:2px;"
            onclick="Explore.togglePresetCity('${iso}', '${c.name}', ${c.lat}, ${c.lon})">
            📍 ${c.name}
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

  addCustomCity() {
    const inp = document.getElementById("customCityInput");
    const name = inp.value.trim();
    const iso = this.editingCityIso;
    if (!name || !iso) return;
    const meta = COUNTRIES.find(c => c.iso === iso);
    const p = App.getActive();
    p.cities[iso] = p.cities[iso] || [];
    const offset = (p.cities[iso].length + 1) * 0.35;
    p.cities[iso].push({ name, lat: meta.lat + offset * 0.4, lon: meta.lon + offset * 0.4 });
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
      <span class="city-tag">📍 ${c.name}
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
    const list = App.getCatalog().filter(c => {
      const isVis = p.visited.includes(c.iso);
      const isWish = p.wish.includes(c.iso);
      if (this.filter === "visited" && !isVis) return false;
      if (this.filter === "wish" && !isWish) return false;
      if (!q) return true;
      const cityMatch = ((p.cities || {})[c.iso] || []).some(ct => ct.name.toLowerCase().includes(q));
      return c[lang].toLowerCase().includes(q) || c[lang === "es" ? "capEs" : "capEn"].toLowerCase().includes(q) || cityMatch;
    });

    document.getElementById("countryList").innerHTML = list.map(c => {
      const isVis = p.visited.includes(c.iso);
      const isWish = p.wish.includes(c.iso);
      const cities = ((p.cities || {})[c.iso] || []);
      return `
        <div class="country-item">
          <div class="country-head">
            <div>
              <strong style="font-size:1rem;">${c.flag} ${c[lang]}</strong>
              <div style="font-size:0.8rem; color:var(--muted);">🏛️ ${lang === "es" ? c.capEs : c.capEn}</div>
            </div>
            <button class="mini-btn" onclick="Explore.focusCountry('${c.iso}'); window.scrollTo({top:0, behavior:'smooth'});">🗺️ Zoom</button>
          </div>
          ${cities.length ? `<div class="city-chips">${cities.map(ct => `<span class="city-tag">📍 ${ct.name}</span>`).join("")}</div>` : ""}
          <div class="country-actions">
            <button class="mini-btn" onclick="Game.practiceCountry('${c.iso}')">🎯 Practicar</button>
            <button class="mini-btn ${isVis ? "visited-on" : ""}" onclick="Explore.toggleStatus('${c.iso}', 'visited')">✈️ Visitado</button>
            <button class="mini-btn ${isWish ? "wish-on" : ""}" onclick="Explore.toggleStatus('${c.iso}', 'wish')">⭐ Desear</button>
            <button class="mini-btn" onclick="Explore.openCityModal('${c.iso}')">📍 Ciudades (${cities.length})</button>
          </div>
        </div>
      `;
    }).join("");
  },

  exportPostcard() {
    const p = App.getActive();
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 540;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#fffdf9";
    ctx.fillRect(0, 0, 900, 540);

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
    ctx.strokeRect(18, 18, 864, 504);

    ctx.fillStyle = "#fffdf9";
    ctx.font = "bold 32px system-ui";
    ctx.fillText(`🌍 Pasaporte TerraQuest — ${p.name}`, 44, 82);

    ctx.font = "20px system-ui";
    ctx.fillStyle = "#fef3c7";
    const totalCities = Object.values(p.cities || {}).reduce((acc, arr) => acc + arr.length, 0);
    ctx.fillText(`✈️ ${p.visited.length} países visitados · 📍 ${totalCities} ciudades registradas · ⭐ ${p.xp} XP`, 44, 122);

    const flags = p.visited.map(iso => {
      const c = COUNTRIES.find(item => item.iso === iso);
      const cityList = ((p.cities || {})[iso] || []).map(x => x.name).join(", ");
      return c ? `${c.flag} ${c.es}${cityList ? ` (${cityList})` : ""}` : iso;
    }).join("   ·   ");

    ctx.fillStyle = "#241e18";
    ctx.font = "19px system-ui";
    const words = flags.split(" ");
    let line = "", y = 215;
    words.forEach(w => {
      const test = line + w + " ";
      if (ctx.measureText(test).width > 800) {
        ctx.fillText(line, 44, y);
        line = w + " ";
        y += 32;
      } else line = test;
    });
    ctx.fillText(line, 44, y);

    const a = document.createElement("a");
    a.download = `postal-terraquest-${p.name.toLowerCase()}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }
};

const Game = {
  selectedMode: "classic",
  queue: [],
  idx: 0,
  lives: 3,
  locked: false,

  selectMode(m) {
    this.selectedMode = m;
    App.renderModeStrip();
  },

  practiceCountry(iso) {
    const target = COUNTRIES.find(c => c.iso === iso);
    if (!target) return;
    UI.showTab("play");
    this.queue = [target];
    this.idx = 0;
    this.lives = 3;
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
    this.showQuizUI();
  },

  showQuizUI() {
    document.getElementById("homeView").style.display = "none";
    document.getElementById("quizView").style.display = "block";
    this.renderQuestion();
  },

  quit() {
    document.getElementById("quizView").style.display = "none";
    document.getElementById("homeView").style.display = "block";
    App.updateStatsDrawer();
  },

  renderSilhouetteSvg(country) {
    const feat = App.worldFeatures.find(f => String(f.id).padStart(3, "0") === country.num);
    if (!feat) {
      return `<div style="color:#facc15; font-weight:900;">${country.lat.toFixed(1)}°, ${country.lon.toFixed(1)}°</div>`;
    }
    const proj = d3.geoMercator().fitExtent([[14, 14], [182, 154]], feat);
    const d = d3.geoPath().projection(proj)(feat);
    return `<svg viewBox="0 0 196 168" width="180" height="152">
      <path d="${d}" fill="#facc15" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round" />
    </svg>`;
  },

  renderQuestion() {
    if (this.idx >= this.queue.length || (this.selectedMode === "survival" && this.lives <= 0)) {
      AudioEngine.playTone(true);
      document.getElementById("quizFeedback").textContent = "🎉 ¡Ronda completada!";
      setTimeout(() => this.quit(), 1200);
      return;
    }

    this.locked = false;
    const current = this.queue[this.idx];
    const lang = App.state.lang;
    const mode = this.selectedMode === "classic"
      ? ["flags", "capitals", "silhouette"][this.idx % 3]
      : this.selectedMode;

    document.getElementById("quizProgress").textContent = `${this.idx + 1} / ${this.queue.length}`;
    document.getElementById("quizLives").textContent = this.selectedMode === "survival" ? "❤️".repeat(this.lives) : "⭐";
    document.getElementById("quizFeedback").textContent = "";

    const media = document.getElementById("quizMedia");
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
      p.xp += 15;
      p.streak += 1;
      p.mistakes = (p.mistakes || []).filter(x => x !== current.iso);
      document.getElementById("quizFeedback").textContent = "✅ ¡Correcto! +15 XP";
    } else {
      btn.classList.add("wrong");
      AudioEngine.playTone(false);
      p.streak = 0;
      if (this.selectedMode === "survival") this.lives--;
      p.mistakes = Array.from(new Set([...(p.mistakes || []), current.iso]));
      document.getElementById("quizFeedback").textContent = `❌ Era ${current[App.state.lang]}`;
    }

    Storage.save(App.state);
    App.renderLeaderboard();
    setTimeout(() => {
      this.idx++;
      this.renderQuestion();
    }, 950);
  }
};

const UI = {
  chosenAvatar: "GEOBIT",
  tipIdx: 0,
  tipsEs: [
    "¡Hola! Soy Geo-Bit. Toca un país o pulsa Jugar para explorar el mundo.",
    "💡 Consejo: En Explorar puedes hacer zoom con los dedos y marcar ciudades visitadas.",
    "🎵 Activa Flow Music arriba para estudiar geografía con música Lo-Fi relajante.",
    "🖼️ Exporta tu Postal PNG en Explorar para guardar el recuerdo de vuestros viajes."
  ],

  cycleGeoBitTip() {
    this.tipIdx = (this.tipIdx + 1) % this.tipsEs.length;
    document.getElementById("geobitTip").textContent = this.tipsEs[this.tipIdx];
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
    document.getElementById("profileList").innerHTML = App.state.profiles.map(p => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:8px; border-radius:12px; background:${p.id === active.id ? "#fef3c7" : "var(--bg)"}; margin-bottom:6px;">
        <span style="display:inline-flex; align-items:center; gap:6px;">
          ${App.renderAvatarHtml(p.avatar)} <strong>${p.name}</strong> ${p.isKid ? "(👶 <12)" : ""}
        </span>
        <button class="mini-btn" onclick="App.switchProfile('${p.id}')">Elegir</button>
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
  }
};

window.addEventListener("DOMContentLoaded", () => App.init());
