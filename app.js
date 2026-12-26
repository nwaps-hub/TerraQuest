/* ==========================================================================
   TERRAQUEST v14 — LÓGICA PRINCIPAL COMPLETA
   - 195 estados + Groenlandia vinculada a Dinamarca (DNK)
   - Geocodificación real de ciudades (Nominatim/OSM) + borrado de ciudades
   - Globo 3D esférico 1:1 sin deformaciones
   - Geo-Bit articulado y conversacional con datos curiosos geográficos
   - Lectura pausada al fallar (4.2s o botón Siguiente)
   - Perfiles con contraseña + cuenta Admin Nwaps (clave qwerty)
   - Trayectoria del jugador, 12 insignias, marcos y 5 temas visuales
   - Ranking familiar con flechas de subida/bajada, duelos por usuario, equipos y torneos
   ========================================================================== */

const THEMES = [
  { id: "clay",    name: "Claymation", short: "Clay",    desc: "Plastilina artesanal con relieves cálidos" },
  { id: "cartoon", name: "Cartoon",    short: "Cartoon", desc: "Animación clásica con curvas expresivas" },
  { id: "neon",    name: "Neón",       short: "Neón",    desc: "Modo oscuro luminoso cyberpunk" },
  { id: "crazy",   name: "Crazy",      short: "Crazy",   desc: "Cómic surrealista y colores pop" },
  { id: "bold",    name: "Bold Lines", short: "Bold",    desc: "Trazos negros gruesos y sombras sólidas" }
];

const AVATAR_OPTIONS = [
  { id: "c0", type: "clay", label: "Geo-Bit" },
  { id: "c1", type: "clay", label: "Explorador" },
  { id: "c2", type: "clay", label: "Zorro" },
  { id: "c3", type: "clay", label: "Dino" },
  { id: "c4", type: "clay", label: "Búho" },
  { id: "c5", type: "clay", label: "Astronauta" },
  { id: "c6", type: "clay", label: "Tortuga" },
  { id: "c7", type: "clay", label: "León" },
  { id: "c8", type: "clay", label: "Koala" },
  { id: "🧭", type: "emoji", label: "Brújula" },
  { id: "🚀", type: "emoji", label: "Cohete" },
  { id: "✈️", type: "emoji", label: "Avión" },
  { id: "🏔️", type: "emoji", label: "Montaña" },
  { id: "🌋", type: "emoji", label: "Volcán" },
  { id: "🐉", type: "emoji", label: "Dragón" },
  { id: "🦄", type: "emoji", label: "Unicornio" },
  { id: "🐙", type: "emoji", label: "Pulpo" },
  { id: "🐧", type: "emoji", label: "Pingüino" },
  { id: "🦈", type: "emoji", label: "Tiburón" },
  { id: "👑", type: "emoji", label: "Corona" },
  { id: "⚡", type: "emoji", label: "Rayo" },
  { id: "🎯", type: "emoji", label: "Diana" },
  { id: "🛸", type: "emoji", label: "OVNI" },
  { id: "🏴‍☠️", type: "emoji", label: "Pirata" }
];

const BADGE_DEFS = [
  {
    id: "first_step", sprite: "bg-0",
    es: "Primer Rumbo", en: "First Bearing",
    reqEs: "Consigue tus primeros 15 XP", reqEn: "Earn your first 15 XP",
    prog: p => ({ cur: Math.min(p.xp, 15), max: 15 }),
    check: p => p.xp >= 15
  },
  {
    id: "traveler_5", sprite: "bg-1",
    es: "5 Países", en: "5 Countries",
    reqEs: "Marca 5 países visitados en Explorar", reqEn: "Mark 5 visited countries in Explore",
    prog: p => ({ cur: Math.min(p.visited.length, 5), max: 5 }),
    check: p => p.visited.length >= 5
  },
  {
    id: "traveler_15", sprite: "bg-2",
    es: "Pasaporte Activo", en: "Active Passport",
    reqEs: "Marca 15 países visitados", reqEn: "Mark 15 visited countries",
    prog: p => ({ cur: Math.min(p.visited.length, 15), max: 15 }),
    check: p => p.visited.length >= 15
  },
  {
    id: "city_pin_5", sprite: "bg-3",
    es: "5 Ciudades", en: "5 Cities Pinned",
    reqEs: "Añade 5 ciudades en el mapa", reqEn: "Pin 5 cities on the map",
    prog: p => ({ cur: Math.min(Object.values(p.cities || {}).reduce((a, b) => a + b.length, 0), 5), max: 5 }),
    check: p => Object.values(p.cities || {}).reduce((a, b) => a + b.length, 0) >= 5
  },
  {
    id: "streak_5", sprite: "bg-6",
    es: "Racha x5", en: "5x Streak",
    reqEs: "Acierta 5 preguntas seguidas", reqEn: "Answer 5 questions in a row",
    prog: p => ({ cur: Math.min(Math.max(p.bestStreak || 0, p.streak || 0), 5), max: 5 }),
    check: p => (p.bestStreak || p.streak) >= 5
  },
  {
    id: "streak_10", sprite: "bg-8",
    es: "Mente Brillante", en: "Brilliant Mind",
    reqEs: "Acierta 10 preguntas seguidas", reqEn: "Answer 10 questions in a row",
    prog: p => ({ cur: Math.min(Math.max(p.bestStreak || 0, p.streak || 0), 10), max: 10 }),
    check: p => (p.bestStreak || p.streak) >= 10
  },
  {
    id: "duelist", sprite: "bg-7",
    es: "Duelista Familiar", en: "Family Duelist",
    reqEs: "Gana 1 duelo contra un familiar", reqEn: "Win 1 duel against a family member",
    prog: p => ({ cur: Math.min(p.duelWins || 0, 1), max: 1 }),
    check: p => (p.duelWins || 0) >= 1
  },
  {
    id: "spain_starter", sprite: "bg-2",
    es: "Ruta Ibérica", en: "Iberian Route",
    reqEs: "Acierta 5 preguntas en Especial España", reqEn: "Score 5 hits in Spain Special",
    prog: p => ({ cur: Math.min(p.spainHits || 0, 5), max: 5 }),
    check: p => (p.spainHits || 0) >= 5
  },
  {
    id: "spain_summit", sprite: "bg-0",
    es: "Cumbres y Ríos", en: "Peaks & Rivers",
    reqEs: "Acierta 15 preguntas en Especial España", reqEn: "Score 15 hits in Spain Special",
    prog: p => ({ cur: Math.min(p.spainHits || 0, 15), max: 15 }),
    check: p => (p.spainHits || 0) >= 15
  },
  {
    id: "spain_master", sprite: "bg-5",
    es: "Maestro de España", en: "Spain Master",
    reqEs: "Acierta 30 preguntas en Especial España", reqEn: "Score 30 hits in Spain Special",
    prog: p => ({ cur: Math.min(p.spainHits || 0, 30), max: 30 }),
    check: p => (p.spainHits || 0) >= 30
  },
  {
    id: "xp_300", sprite: "bg-4",
    es: "Explorador Experto", en: "Expert Explorer",
    reqEs: "Alcanza 300 XP acumulados", reqEn: "Reach 300 total XP",
    prog: p => ({ cur: Math.min(p.xp, 300), max: 300 }),
    check: p => p.xp >= 300
  },
  {
    id: "xp_1000", sprite: "bg-5",
    es: "Leyenda del Atlas", en: "Atlas Legend",
    reqEs: "Alcanza 1.000 XP acumulados", reqEn: "Reach 1,000 total XP",
    prog: p => ({ cur: Math.min(p.xp, 1000), max: 1000 }),
    check: p => p.xp >= 1000
  }
];

const FRAME_DEFS = [
  { id: "default", es: "Terracota",  en: "Terracotta", minXp: 0 },
  { id: "emerald", es: "Esmeralda",  en: "Emerald",    minXp: 100 },
  { id: "neon",    es: "Ciber-Neón", en: "Cyber-Neon", minXp: 250 },
  { id: "gold",    es: "Oro Real",   en: "Royal Gold", minXp: 500 }
];

// Curiosidades geográficas verificadas para países destacados y respaldo dinámico para los 195
const FUN_FACTS = {
  ESP: { es: "España cuenta con más de 49 sitios Patrimonio de la Humanidad y es el mayor productor mundial de aceite de oliva.", en: "Spain has over 49 UNESCO World Heritage sites and is the world's largest producer of olive oil." },
  FRA: { es: "Francia es el país más visitado del mundo y abarca 12 husos horarios distintos gracias a sus territorios de ultramar.", en: "France is the world's most visited country and spans 12 time zones due to its overseas territories." },
  ITA: { es: "Italia alberga dos estados independientes en su interior (Ciudad del Vaticano y San Marino) y tiene más de 1.500 lagos.", en: "Italy encloses two independent microstates (Vatican City and San Marino) and has over 1,500 lakes." },
  DEU: { es: "Alemania tiene más de 20.000 castillos y comparte frontera con nueve países europeos.", en: "Germany has over 20,000 castles and shares borders with nine European neighbors." },
  GBR: { es: "El metro de Londres, inaugurado en 1863, es el sistema ferroviario subterráneo más antiguo del mundo.", en: "The London Underground, opened in 1863, is the oldest subterranean railway network in the world." },
  PRT: { es: "Portugal posee el puente más largo de Europa occidental (Vasco da Gama, 17,2 km) y es el primer productor mundial de corcho.", en: "Portugal is home to the Vasco da Gama Bridge (17.2 km) and produces half of the world's cork." },
  NOR: { es: "La costa de Noruega, contando sus miles de fiordos e islas, supera los 100.000 kilómetros de longitud.", en: "Including its thousands of fjords and islands, Norway's coastline stretches over 100,000 kilometers." },
  DNK: { es: "El Reino de Dinamarca incluye también Groenlandia, la isla más grande del mundo (que no es un continente).", en: "The Kingdom of Denmark also includes Greenland, the world's largest non-continental island." },
  USA: { es: "Estados Unidos tiene 63 parques nacionales protegidos y el sistema fluvial Misisipi-Misuri es el cuarto más largo del planeta.", en: "The United States protects 63 national parks and the Mississippi-Missouri river system is the fourth longest on Earth." },
  JPN: { es: "Japón está formado por más de 14.000 islas y sus trenes bala Shinkansen tienen un retraso medio inferior a un minuto.", en: "Japan consists of over 14,000 islands and its Shinkansen bullet trains average under a minute of delay." },
  BRA: { es: "Brasil alberga alrededor del 60% de la selva amazónica y comparte frontera con casi todos los países de Sudamérica.", en: "Brazil contains roughly 60% of the Amazon rainforest and borders almost every country in South America." },
  EGY: { es: "La Gran Pirámide de Guiza fue la estructura construida por el ser humano más alta del mundo durante más de 3.800 años.", en: "The Great Pyramid of Giza was the tallest human-made structure on Earth for over 3,800 years." },
  AUS: { es: "Australia es el único país que ocupa todo un continente y alberga la Gran Barrera de Coral, visible desde el espacio.", en: "Australia is the only nation governing an entire continent and is home to the Great Barrier Reef." },
  CRI: { es: "Costa Rica concentra cerca del 5% de la biodiversidad mundial en apenas el 0,03% de la superficie terrestre.", en: "Costa Rica holds nearly 5% of Earth's biodiversity despite covering just 0.03% of the planet's land area." },
  TUR: { es: "Estambul, en Turquía, es la única gran metrópoli del mundo situada entre dos continentes: Europa y Asia.", en: "Istanbul in Turkey is the world's only major metropolis straddling two continents: Europe and Asia." }
};

function getCountryFunFact(country, lang) {
  if (FUN_FACTS[country.iso]) return FUN_FACTS[country.iso][lang];
  const cap = lang === "es" ? country.capEs : country.capEn;
  const contMap = {
    Europe: lang === "es" ? "Europa" : "Europe",
    Americas: lang === "es" ? "América" : "the Americas",
    Asia: "Asia",
    Africa: lang === "es" ? "África" : "Africa",
    Oceania: lang === "es" ? "Oceanía" : "Oceania"
  };
  const contName = contMap[country.cont] || country.cont;
  const hemLat = country.lat >= 0 ? (lang === "es" ? "hemisferio norte" : "Northern Hemisphere") : (lang === "es" ? "hemisferio sur" : "Southern Hemisphere");
  return lang === "es"
    ? `${country.es} está situado en ${contName} (${hemLat}), su capital es ${cap} y sus coordenadas centrales son ${country.lat.toFixed(1)}°, ${country.lon.toFixed(1)}°.`
    : `${country.en} is located in ${contName} (${hemLat}), its capital is ${cap}, and its central coordinates are ${country.lat.toFixed(1)}°, ${country.lon.toFixed(1)}°.`;
}

function localizeContinent(cont, isEs) {
  const map = {
    Europe: isEs ? "Europa" : "Europe",
    Americas: isEs ? "América" : "Americas",
    Asia: "Asia",
    Africa: isEs ? "África" : "Africa",
    Oceania: isEs ? "Oceanía" : "Oceania"
  };
  return map[cont] || cont;
}

const ISO2_MAP = {
  AFG:"af",ALB:"al",DZA:"dz",AND:"ad",AGO:"ao",ATG:"ag",ARG:"ar",ARM:"am",AUS:"au",AUT:"at",
  AZE:"az",BHS:"bs",BHR:"bh",BGD:"bd",BRB:"bb",BLR:"by",BEL:"be",BLZ:"bz",BEN:"bj",BTN:"bt",
  BOL:"bo",BIH:"ba",BWA:"bw",BRA:"br",BRN:"bn",BGR:"bg",BFA:"bf",BDI:"bi",CPV:"cv",KHM:"kh",
  CMR:"cm",CAN:"ca",CAF:"cf",TCD:"td",CHL:"cl",CHN:"cn",COL:"co",COM:"km",COG:"cg",COD:"cd",
  CRI:"cr",CIV:"ci",HRV:"hr",CUB:"cu",CYP:"cy",CZE:"cz",DNK:"dk",DJI:"dj",DMA:"dm",DOM:"do",
  ECU:"ec",EGY:"eg",SLV:"sv",GNQ:"gq",ERI:"er",EST:"ee",SWZ:"sz",ETH:"et",FJI:"fj",FIN:"fi",
  FRA:"fr",GAB:"ga",GMB:"gm",GEO:"ge",DEU:"de",GHA:"gh",GRC:"gr",GRD:"gd",GTM:"gt",GIN:"gn",
  GNB:"gw",GUY:"gy",HTI:"ht",HND:"hn",HUN:"hu",ISL:"is",IND:"in",IDN:"id",IRN:"ir",IRQ:"iq",
  IRL:"ie",ISR:"il",ITA:"it",JAM:"jm",JPN:"jp",JOR:"jo",KAZ:"kz",KEN:"ke",KIR:"ki",PRK:"kp",
  KOR:"kr",KWT:"kw",KGZ:"kg",LAO:"la",LVA:"lv",LBN:"lb",LSO:"ls",LBR:"lr",LBY:"ly",LIE:"li",
  LTU:"lt",LUX:"lu",MDG:"mg",MWI:"mw",MYS:"my",MDV:"mv",MLI:"ml",MLT:"mt",MHL:"mh",MRT:"mr",
  MUS:"mu",MEX:"mx",FSM:"fm",MDA:"md",MCO:"mc",MNG:"mn",MNE:"me",MAR:"ma",MOZ:"mz",MMR:"mm",
  NAM:"na",NRU:"nr",NPL:"np",NLD:"nl",NZL:"nz",NIC:"ni",NER:"ne",NGA:"ng",MKD:"mk",NOR:"no",
  OMN:"om",PAK:"pk",PLW:"pw",PAN:"pa",PNG:"pg",PRY:"py",PER:"pe",PHL:"ph",POL:"pl",PRT:"pt",
  QAT:"qa",ROU:"ro",RUS:"rus",RWA:"rw",KNA:"kn",LCA:"lc",VCT:"vc",WSM:"ws",SMR:"sm",STP:"st",
  SAU:"sa",SEN:"sn",SRB:"rs",SYC:"sc",SLE:"sl",SGP:"sg",SVK:"sk",SVN:"si",SLB:"sb",SOM:"so",
  ZAF:"za",SSD:"ss",ESP:"es",LKA:"lk",SDN:"sd",SUR:"sr",SWE:"se",CHE:"ch",SYR:"sy",TJK:"tj",
  TZA:"tz",THA:"th",TLS:"tl",TGO:"tg",TON:"to",TTO:"tt",TUN:"tn",TUR:"tr",TKM:"tm",TUV:"tv",
  UGA:"ug",UKR:"ua",ARE:"ae",GBR:"gb",USA:"us",URY:"uy",UZB:"uz",VUT:"vu",VAT:"va",VEN:"ve",
  VNM:"vn",YEM:"ye",ZMB:"zm",ZWE:"zw"
};

function flagImgHtml(iso, size = "sm", alt = "") {
  const code = ISO2_MAP[String(iso || "").toUpperCase()];
  if (!code) return `<span class="flag-emoji">${escapeHtml(alt || iso || "")}</span>`;
  const cls = size === "lg" ? "flag-img flag-img-lg" : size === "md" ? "flag-img flag-img-md" : "flag-img flag-img-sm";
  const width = size === "lg" ? 160 : 80;
  return `<img class="${cls}" src="https://flagcdn.com/w${width}/${code}.png" alt="${escapeHtml(alt || iso)}" loading="lazy" onerror="this.outerHTML='<span class=\'flag-emoji\'>${escapeHtml(alt || iso)}</span>'" />`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

const Storage = {
  KEY: "terraquest_v14_state",
  normalizeProfile(p, idx) {
    const isNwaps = p && String(p.name).toLowerCase() === "nwaps";
    return {
      id: p && p.id ? String(p.id) : `p_${idx}_${Date.now()}`,
      name: p && p.name ? String(p.name) : `Explorador ${idx + 1}`,
      password: p && typeof p.password === "string" ? p.password : (isNwaps ? "qwerty" : "1234"),
      avatar: p && p.avatar ? String(p.avatar) : (isNwaps ? "c0" : "c1"),
      frame: p && p.frame ? String(p.frame) : "default",
      isKid: Boolean(p && p.isKid),
      xp: Number.isFinite(Number(p && p.xp)) ? Number(p.xp) : 0,
      streak: Number.isFinite(Number(p && p.streak)) ? Number(p.streak) : 0,
      bestStreak: Number.isFinite(Number(p && p.bestStreak)) ? Number(p.bestStreak) : 0,
      duelWins: Number.isFinite(Number(p && p.duelWins)) ? Number(p.duelWins) : 0,
      spainHits: Number.isFinite(Number(p && p.spainHits)) ? Number(p.spainHits) : 0,
      lastRank: Number.isFinite(Number(p && p.lastRank)) ? Number(p.lastRank) : idx + 1,
      visited: Array.isArray(p && p.visited) ? p.visited.filter(x => typeof x === "string") : [],
      wish: Array.isArray(p && p.wish) ? p.wish.filter(x => typeof x === "string") : [],
      cities: p && typeof p.cities === "object" && p.cities !== null && !Array.isArray(p.cities) ? p.cities : {},
      mistakes: Array.isArray(p && p.mistakes) ? p.mistakes.filter(x => typeof x === "string") : [],
      history: Array.isArray(p && p.history) ? p.history : []
    };
  },
  normalizeState(raw) {
    let profiles = (raw && Array.isArray(raw.profiles) && raw.profiles.length)
      ? raw.profiles.map((p, idx) => this.normalizeProfile(p, idx))
      : [
          this.normalizeProfile({
            id: "p_nwaps",
            name: "Nwaps",
            password: "qwerty",
            avatar: "c0",
            visited: ["ESP"],
            wish: ["JPN"],
            cities: { ESP: [{ name: "Madrid", lat: 40.4168, lon: -3.7038 }] },
            history: [{ date: "Inicio", text: "Cuenta Administradora Nwaps iniciada" }]
          }, 0)
        ];

    // Garantizar que Nwaps existe y conserva su clave qwerty por defecto si no tiene otra
    if (!profiles.some(p => p.name.toLowerCase() === "nwaps")) {
      profiles.unshift(this.normalizeProfile({
        id: "p_nwaps",
        name: "Nwaps",
        password: "qwerty",
        avatar: "c0",
        history: [{ date: "Inicio", text: "Cuenta Administradora Nwaps creada" }]
      }, 0));
    }

    const activeId = profiles.some(p => p.id === (raw && raw.activeId)) ? raw.activeId : profiles[0].id;
    return {
      lang: raw && raw.lang === "en" ? "en" : "es",
      theme: raw && THEMES.some(t => t.id === raw.theme) ? raw.theme : "clay",
      catalogAll: Boolean(raw && raw.catalogAll),
      xpPerHit: raw && Number(raw.xpPerHit) >= 5 ? Number(raw.xpPerHit) : 15,
      questionsPerRound: raw && Number(raw.questionsPerRound) >= 3 ? Number(raw.questionsPerRound) : 8,
      activeId,
      profiles,
      teams: Array.isArray(raw && raw.teams) ? raw.teams : [],
      tournaments: Array.isArray(raw && raw.tournaments) ? raw.tournaments : []
    };
  },
  load() {
    try {
      const raw = localStorage.getItem(this.KEY) || localStorage.getItem("terraquest_v8_state");
      if (raw) return this.normalizeState(JSON.parse(raw));
    } catch (e) {}
    return this.normalizeState(null);
  },
  save(state) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(state));
    } catch (e) {}
  }
};

/* ==========================================================================
   GEO-BIT: TUTOR VIVO Y CONVERSACIONAL
   ========================================================================== */

/* ==========================================================================
   CATÁLOGO DE 50 EXPRESIONES Y ANIMACIONES DE CARA PARA GEO-BIT
   - Solo la cara (sin cuerpo) con parpadeo continuo
   - Rotación automática cada 20 segundos
   - Reacciones inmediatas a aciertos (hits) y fallos (misses)
   ========================================================================== */
const GeoBitFaces = {
  index: 0,
  timer: null,
  reactionTimeout: null,

  CATALOG: (() => {
    const base = [
      { id: 1,  name: "Feliz",        mood: "😊 Feliz",        mouth: "smile",   eyes: "round",  brows: "up",      cheeks: true,  motion: "bounce",  tint: "#facc15" },
      { id: 2,  name: "Entusiasta",   mood: "🤩 Entusiasta",   mouth: "open",    eyes: "star",   brows: "up",      cheeks: true,  motion: "zoomIn",  tint: "#fde047" },
      { id: 3,  name: "Guiño",        mood: "😉 Guiño",        mouth: "smirk",   eyes: "winkR",  brows: "arch",    cheeks: true,  motion: "tiltR",   tint: "#fef08a" },
      { id: 4,  name: "Pensativo",    mood: "🤔 Pensando",     mouth: "flat",    eyes: "lookL",  brows: "think",   cheeks: false, motion: "tiltL",   tint: "#38bdf8" },
      { id: 5,  name: "Sorprendido",   mood: "😲 ¡Vaya!",        mouth: "o",       eyes: "wide",   brows: "high",    cheeks: false, motion: "zoomIn",  tint: "#f472b6" },
      { id: 6,  name: "Triste",       mood: "😢 Casi...",      mouth: "frown",   eyes: "sad",    brows: "sad",     cheeks: false, motion: "nod",     tint: "#60a5fa" },
      { id: 7,  name: "Frustrado",    mood: "😤 ¡Uff!",        mouth: "grit",    eyes: "narrow", brows: "angry",   cheeks: false, motion: "shake",   tint: "#f87171" },
      { id: 8,  name: "Orgulloso",    mood: "😎 Orgulloso",    mouth: "smirk",   eyes: "cool",   brows: "flat",    cheeks: false, motion: "bounce",  tint: "#fbbf24" },
      { id: 9,  name: "Curioso",      mood: "🧐 Curioso",      mouth: "o",       eyes: "lookR",  brows: "arch",    cheeks: false, motion: "tiltR",   tint: "#34d399" },
      { id: 10, name: "Dormilón",     mood: "😴 Zzz",          mouth: "flat",    eyes: "sleep",  brows: "flat",    cheeks: false, motion: "float",   tint: "#a78bfa" }
    ];
    const mouths = ["smile", "open", "smirk", "o", "frown", "grit", "wavy", "flat"];
    const eyes   = ["round", "wide", "winkL", "winkR", "lookL", "lookR", "happy", "narrow"];
    const brows  = ["up", "high", "think", "arch", "sad", "angry", "flat"];
    const motions= ["idle", "bounce", "nod", "shake", "tiltL", "tiltR", "wobble", "zoomIn", "float", "spinHop"];
    const tints  = ["#facc15", "#38bdf8", "#fb923c", "#4ade80", "#f472b6", "#c084fc", "#fde047"];

    const list = [...base];
    for (let i = 11; i <= 50; i++) {
      list.push({
        id: i,
        name: `Expresión ${i}`,
        mood: i % 2 === 0 ? "✨ Modo #" + i : "🧭 Geo #" + i,
        mouth: mouths[i % mouths.length],
        eyes: eyes[(i * 3) % eyes.length],
        brows: brows[(i * 5) % brows.length],
        cheeks: i % 3 === 0,
        motion: motions[i % motions.length],
        tint: tints[i % tints.length]
      });
    }
    return list;
  })(),

  renderSvg(expr) {
    const e = expr || this.CATALOG[0];
    const eyeLeft = e.eyes === "winkL"
      ? `<path d="M56 76 Q66 68 76 76" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : e.eyes === "sleep"
      ? `<line x1="56" y1="76" x2="76" y2="76" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>`
      : e.eyes === "happy"
      ? `<path d="M56 78 Q66 65 76 78" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<circle cx="${e.eyes === "lookL" ? 62 : e.eyes === "lookR" ? 70 : 66}" cy="75" r="${e.eyes === "wide" ? 11 : e.eyes === "narrow" ? 6 : 9.5}" fill="#0f172a" stroke="#fff" stroke-width="2.5"/>
         <circle cx="${e.eyes === "lookL" ? 59 : e.eyes === "lookR" ? 67 : 63}" cy="71" r="3.2" fill="#fff"/>`;

    const eyeRight = e.eyes === "winkR"
      ? `<path d="M104 76 Q114 68 124 76" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : e.eyes === "sleep"
      ? `<line x1="104" y1="76" x2="124" y2="76" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>`
      : e.eyes === "happy"
      ? `<path d="M104 78 Q114 65 124 78" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`
      : `<circle cx="${e.eyes === "lookL" ? 110 : e.eyes === "lookR" ? 118 : 114}" cy="75" r="${e.eyes === "wide" ? 11 : e.eyes === "narrow" ? 6 : 9.5}" fill="#0f172a" stroke="#fff" stroke-width="2.5"/>
         <circle cx="${e.eyes === "lookL" ? 107 : e.eyes === "lookR" ? 115 : 111}" cy="71" r="3.2" fill="#fff"/>`;

    const mouthSvg = e.mouth === "open"
      ? `<path d="M68 106 Q90 136 112 106 Z" fill="#ef4444" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`
      : e.mouth === "o"
      ? `<ellipse cx="90" cy="113" rx="9" ry="12" fill="#0f172a" stroke="#fff" stroke-width="3"/>`
      : e.mouth === "frown"
      ? `<path d="M68 120 Q90 102 112 120" stroke="#fff" stroke-width="4.8" fill="none" stroke-linecap="round"/>`
      : e.mouth === "smirk"
      ? `<path d="M70 112 Q92 120 114 104" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
      : e.mouth === "grit"
      ? `<rect x="68" y="106" width="44" height="12" rx="4" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>`
      : e.mouth === "wavy"
      ? `<path d="M66 112 Q78 103 90 112 T114 112" stroke="#fff" stroke-width="4.2" fill="none" stroke-linecap="round"/>`
      : e.mouth === "flat"
      ? `<line x1="70" y1="112" x2="110" y2="112" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`
      : `<path d="M66 107 Q90 128 114 107" stroke="#fff" stroke-width="4.8" fill="none" stroke-linecap="round"/>`;

    const browTiltL = e.brows === "angry" ? 12 : e.brows === "sad" ? -11 : e.brows === "think" ? -6 : 0;
    const browTiltR = e.brows === "angry" ? -12 : e.brows === "sad" ? 11 : e.brows === "arch" ? -8 : 0;
    const browY     = e.brows === "high" ? 48 : 54;

    return `<svg class="geobit-face-svg expr-motion-${e.motion}" viewBox="0 0 180 180" aria-label="Geo-Bit ${e.name}">
      <!-- Antena y bombilla en la frente (solo cara) -->
      <line x1="90" y1="26" x2="90" y2="12" stroke="#e06d3b" stroke-width="5" stroke-linecap="round"/>
      <circle class="geobit-bulb-pulse" cx="90" cy="12" r="9" fill="${e.tint}"/>
      <!-- Contorno de cabeza de arcilla/robot -->
      <rect x="28" y="28" width="124" height="124" rx="52" fill="#e06d3b" stroke="#241e18" stroke-width="5"/>
      <rect x="40" y="42" width="100" height="96" rx="40" fill="#f6e7d3" stroke="#2a7f62" stroke-width="4"/>
      <!-- Orejas laterales -->
      <rect x="16" y="72" width="14" height="36" rx="7" fill="#2a7f62" stroke="#241e18" stroke-width="3.5"/>
      <rect x="150" y="72" width="14" height="36" rx="7" fill="#2a7f62" stroke="#241e18" stroke-width="3.5"/>
      <!-- Cejas -->
      <line x1="54" y1="${browY}" x2="78" y2="${browY + browTiltL * 0.4}" stroke="#241e18" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="102" y1="${browY + browTiltR * 0.4}" x2="126" y2="${browY}" stroke="#241e18" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Ojos -->
      ${eyeLeft}
      ${eyeRight}
      <!-- Párpados parpadeantes -->
      <g class="geobit-blink-lid">
        <rect x="52" y="63" width="28" height="24" rx="10" fill="#f6e7d3"/>
        <rect x="100" y="63" width="28" height="24" rx="10" fill="#f6e7d3"/>
      </g>
      <!-- Mejillas -->
      ${e.cheeks ? `<circle cx="52" cy="96" r="8" fill="#fb7185" opacity="0.48"/><circle cx="128" cy="96" r="8" fill="#fb7185" opacity="0.48"/>` : ""}
      <!-- Boca -->
      ${mouthSvg}
    </svg>`;
  },

  applyExpr(expr) {
    const svgHtml = this.renderSvg(expr);
    ["geobitHomeFace", "geobitQuizFace"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = svgHtml;
    });
    const mood = document.getElementById("geobitMoodLabel");
    if (mood && expr && expr.mood) mood.textContent = expr.mood;
  },

  cycleNext() {
    this.index = (this.index + 1) % this.CATALOG.length;
    this.applyExpr(this.CATALOG[this.index]);
  },

  startAutoCycle() {
    clearInterval(this.timer);
    this.applyExpr(this.CATALOG[this.index]);
    this.timer = setInterval(() => this.cycleNext(), 20000);
  },

  react(isCorrect) {
    clearTimeout(this.reactionTimeout);
    const pool = isCorrect
      ? this.CATALOG.filter(e => [1, 2, 3, 8, 9].includes(e.id) || e.mouth === "open" || e.mouth === "smile")
      : this.CATALOG.filter(e => [5, 6, 7, 10].includes(e.id) || e.mouth === "frown" || e.mouth === "grit");
    const chosen = pool[Math.floor(Math.random() * pool.length)] || this.CATALOG[0];
    this.applyExpr(chosen);
    this.reactionTimeout = setTimeout(() => {
      this.applyExpr(this.CATALOG[this.index]);
    }, 3600);
  }
};

const GeoBit = {
  timer: null,
  tipIndex: 0,

  say(text, moodLabel = "🧭 Explorando", anim = null) {
    const speech = document.getElementById("geobitSpeechText");
    const mood = document.getElementById("geobitMoodLabel");
    if (speech) speech.textContent = text;
    if (mood) mood.textContent = moodLabel;
    if (anim) this.animate(anim);
  },

  quizSay(text, anim = null) {
    const bubble = document.getElementById("quizGeoBitComment");
    if (bubble) bubble.textContent = text;
    if (anim) this.animate(anim);
  },

  animate(type, duration = 850) {
    const chars = [
      document.getElementById("geobitHomeChar"),
      document.getElementById("geobitQuizChar")
    ].filter(Boolean);

    clearTimeout(this.timer);
    chars.forEach(el => {
      el.classList.remove("anim-joy", "anim-sad");
      void el.offsetWidth;
      el.classList.add(`anim-${type}`);
    });
    this.timer = setTimeout(() => {
      chars.forEach(el => el.classList.remove("anim-joy", "anim-sad"));
    }, duration);
  },

  setDancing(on) {
    const home = document.getElementById("geobitHomeChar");
    if (home) home.classList.toggle("anim-dance", Boolean(on));
  },

  interact() {
    AudioEngine.playScoreSound(2);
    const p = App.getActive();
    const isEs = App.state.lang === "es";
    const dynamicLines = isEs ? [
      `¡${p.name}, llevas ${p.visited.length} países en tu pasaporte! ¿A cuál volamos hoy?`,
      "¿Sabías que Groenlandia aparece conectada a Dinamarca en el Atlas? ¡Tócala para comprobarlo!",
      "Si escribes una ciudad como 'Rockledge, FL' en Explorar, la busco en el mapa real y pongo su chincheta.",
      "¡Activa la música arriba! Cada modo de juego tiene su propia melodía de aventura.",
      (p.mistakes || []).length
        ? `Tienes ${p.mistakes.length} país(es) pendientes en 'Repasar fallos'. ¡Vamos a conquistarlos!`
        : "¡Cero fallos pendientes! Estás hecho un auténtico maestro de la geografía."
    ] : [
      `${p.name}, you have ${p.visited.length} countries in your passport! Where are we flying today?`,
      "Did you know Greenland is linked to Denmark in the Atlas? Tap it to see!",
      "Type any real city like 'Rockledge, FL' in Explore and I'll geocode its exact coordinates!",
      "Turn on the music at the top! Every game mode has its own RPG adventure theme.",
      (p.mistakes || []).length
        ? `You have ${p.mistakes.length} country(ies) in 'Review mistakes'. Let's master them!`
        : "Zero mistakes pending! You're a true geography master."
    ];
    this.tipIndex = (this.tipIndex + 1) % dynamicLines.length;
    GeoBitFaces.cycleNext();
    this.say(dynamicLines[this.tipIndex], isEs ? "💡 Dato de Geo-Bit" : "💡 Geo-Bit Tip", "joy");
  }
};

/* ==========================================================================
   APP PRINCIPAL
   ========================================================================== */
const App = {
  state: Storage.load(),
  worldGeo: null,
  worldFeatures: [],
  bannerImg: null,

  goHome() {
    if (window.Game && Game.inProgress) {
      Game.quit();
    }
    UI.showTab("play");
  },

  isAdmin() {
    return this.getActive().name.toLowerCase() === "nwaps";
  },

  getActive() {
    return this.state.profiles.find(p => p.id === this.state.activeId) || this.state.profiles[0];
  },

  getCatalog() {
    const p = this.getActive();
    if (p.isKid) return COUNTRIES.filter(c => c.tier === 1);
    return this.state.catalogAll ? COUNTRIES : COUNTRIES.filter(c => c.tier === 1);
  },

  logHistory(profile, text) {
    profile.history = profile.history || [];
    const now = new Date();
    const stamp = `${now.toLocaleDateString()} ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    profile.history.unshift({ date: stamp, text });
    if (profile.history.length > 40) profile.history.length = 40;
  },

  async init() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    this.setTheme(this.state.theme, false);
    this.syncHeader();
    this.applyLang();
    this.renderModeStrip();
    this.updateStatsDrawer();
    this.renderFamilySection();
    GeoBitFaces.startAutoCycle();
    GeoBit.interact();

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
      console.warn("Modo offline activo.");
    }

    Globe3D.init();
    Explore.init();
    this.checkDuelParam();
  },

  setTheme(themeId, persist = true) {
    if (!THEMES.some(t => t.id === themeId)) themeId = "clay";
    this.state.theme = themeId;
    document.documentElement.setAttribute("data-theme", themeId);
    const meta = THEMES.find(t => t.id === themeId);
    const lbl = document.getElementById("themeShortLabel");
    if (lbl && meta) lbl.textContent = meta.short;
    const admSel = document.getElementById("adminDefaultTheme");
    if (admSel) admSel.value = themeId;
    if (persist) Storage.save(this.state);
    UI.renderThemeGrid();
  },

  renderAvatarNode(av, large = false) {
    if (av && av.startsWith("c")) {
      return `<span class="clay-av ${large ? "clay-av-lg" : ""} av-${escapeHtml(av)}"></span>`;
    }
    return `<span style="font-size:${large ? "1.4rem" : "1.1rem"};">${escapeHtml(av || "🧭")}</span>`;
  },

  syncHeader() {
    const p = this.getActive();
    document.getElementById("hdrAvatar").innerHTML = this.renderAvatarNode(p.avatar, false);
    document.getElementById("hdrName").textContent = p.name;
    document.getElementById("langLabel").textContent = this.state.lang.toUpperCase();
    document.getElementById("globeVisitedCount").textContent = `✈️ ${p.visited.length} / ${COUNTRIES.length}`;

    const adminBadge = document.getElementById("hdrAdminBadge");
    const openAdminBtn = document.getElementById("openAdminBtn");
    const admin = this.isAdmin();
    if (adminBadge) adminBadge.style.display = admin ? "inline-block" : "none";
    if (openAdminBtn) openAdminBtn.style.display = admin ? "inline-flex" : "none";

    const ring = document.getElementById("geobitFrameRing");
    if (ring) {
      ring.className = `geobit-frame-ring frame-${p.frame || "default"}`;
    }
    this.updateScopeButton();
  },

  updateScopeButton() {
    const p = this.getActive();
    const btn = document.getElementById("scopeBtn");
    if (!btn) return;
    const isEs = this.state.lang === "es";
    if (p.isKid) {
      btn.textContent = isEs ? "👶 Modo Infantil (Esenciales)" : "👶 Kids Mode (Essentials)";
      btn.disabled = true;
    } else {
      btn.disabled = false;
      btn.textContent = this.state.catalogAll
        ? (isEs ? "📚 Catálogo: Completo (195)" : "📚 Catalog: Full (195)")
        : (isEs ? "📚 Catálogo: Esenciales (55)" : "📚 Catalog: Essentials (55)");
    }
  },

  applyLang() {
    const isEs = this.state.lang === "es";
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const setPh  = (id, val) => { const el = document.getElementById(id); if (el) el.placeholder = val; };

    setTxt("lbl-play", isEs ? "Jugar" : "Play");
    setTxt("lbl-explore", isEs ? "Explorar" : "Explore");
    setTxt("lbl-family", isEs ? "Familia" : "Family");

    setTxt("globeHint", isEs ? "👆 Arrastra para girar · Toca un país" : "👆 Drag to spin · Tap a country");
    setTxt("startPlayText", isEs ? "¡JUGAR AHORA!" : "PLAY NOW!");
    setTxt("specialsTitle", isEs ? "✨ Especiales Geográficos" : "✨ Geographic Specials");
    setTxt("quizQuitBtn", isEs ? "✕ Salir" : "✕ Exit");

    setTxt("passportBannerTitle", isEs ? "🛂 Pasaporte & Atlas Mundial" : "🛂 Passport & World Atlas");
    setTxt("passportBannerSub", isEs
      ? "Haz zoom en cualquier país (incluida Groenlandia) y añade ciudades reales."
      : "Zoom into any country (including Greenland) and add real cities.");
    setPh("searchInput", isEs ? "🔍 Buscar país, capital o ciudad..." : "🔍 Search country, capital or city...");
    setTxt("flt-all", isEs ? "Todos" : "All");
    setTxt("flt-visited", isEs ? "✈️ Visitados" : "✈️ Visited");
    setTxt("flt-wish", isEs ? "⭐ Deseados" : "⭐ Wishlist");
    setTxt("postcardBtn", isEs ? "🖼️ Postal PNG" : "🖼️ Postcard PNG");

    setTxt("familyLeagueTitle", isEs ? "🏆 Liga Familiar TerraQuest" : "🏆 TerraQuest Family League");
    setTxt("familyLeagueSub", isEs
      ? "Clasificación en vivo, duelos directos, equipos y torneos."
      : "Live standings, direct duels, teams, and tournaments.");
    setTxt("rankingHeading", isEs ? "📊 Clasificación Individual" : "📊 Individual Standings");
    setTxt("addProfileOpenBtn", isEs ? "+ Jugador" : "+ Player");
    setTxt("duelSummaryTitle", isEs ? "⚔️ Duelo Directo por Usuario" : "⚔️ Direct User Duel");
    setTxt("duelDesc", isEs
      ? "Elige un rival de la familia para competir en la misma ronda de 5 países o comparte el enlace."
      : "Pick a family rival to play the same 5-country round or share the link.");
    setTxt("startUserDuelBtn", isEs ? "⚔️ Retar ahora" : "⚔️ Challenge now");
    setTxt("shareDuelBtn", isEs ? "📤 Enlace" : "📤 Link");
    setTxt("teamsHeading", isEs ? "🛡️ Equipos Familiares" : "🛡️ Family Teams");
    setTxt("tournamentsHeading", isEs ? "🏟️ Torneos Familiares" : "🏟️ Family Tournaments");

    // Especiales desplegable
    setTxt("spOptESP", isEs ? "🇪🇸 España — CCAA, ríos y picos" : "🇪🇸 Spain — Regions, rivers & peaks");
    setTxt("spOptPRT", isEs ? "🇵🇹 Azores — 9 islas y volcanes" : "🇵🇹 Azores — 9 islands & volcanoes");
    setTxt("spOptUSA", isEs ? "🇺🇸 EE. UU. — Estados, ríos y parques" : "🇺🇸 USA — States, rivers & parks");
    setTxt("spOptCAN", isEs ? "🇨🇦 Canadá — Provincias, lagos y ríos" : "🇨🇦 Canada — Provinces, lakes & rivers");
    setTxt("spOptITA", isEs ? "🇮🇹 Italia — Regiones, ríos y Etna" : "🇮🇹 Italy — Regions, rivers & Etna");
    setTxt("spOptJPN", isEs ? "🇯🇵 Japón — Islas, Fuji y templos" : "🇯🇵 Japan — Islands, Fuji & temples");
    setTxt("spOptEGY", isEs ? "🇪🇬 Egipto — Nilo, templos y Guiza" : "🇪🇬 Egypt — Nile, temples & Giza");
    setTxt("specialPlayBtn", isEs ? "▶ Jugar" : "▶ Play");

    setTxt("badgesHelpHint", isEs
      ? "Toca cualquier insignia (desbloqueada o pendiente) para ver su requisito y tu progreso actual."
      : "Tap any badge (unlocked or locked) to see its requirement and current progress.");
    setPh("customCityInput", isEs ? "Ej. Rockledge, FL o Sevilla..." : "e.g. Rockledge, FL or Seville...");
    setTxt("cityAddBtn", isEs ? "Añadir" : "Add");
    setTxt("cityDoneBtn", isEs ? "Listo" : "Done");
  },

  toggleLang() {
    this.state.lang = this.state.lang === "es" ? "en" : "es";
    Storage.save(this.state);
    this.syncHeader();
    this.applyLang();
    this.renderModeStrip();
    this.updateStatsDrawer();
    if (Explore.focusedIso) Explore.renderSelectedCard(Explore.focusedIso);
    Explore.renderList();
    this.renderFamilySection();
  },

  toggleCatalogScope() {
    if (this.getActive().isKid) return;
    this.state.catalogAll = !this.state.catalogAll;
    Storage.save(this.state);
    this.updateScopeButton();
    Explore.renderList();
  },

  renderModeStrip() {
    const isEs = this.state.lang === "es";
    const modes = [
      { id: "classic",    sprite: "ti-globe",  label: isEs ? "Clásico" : "Classic" },
      { id: "locate",     sprite: "ti-map",    label: isEs ? "📍 Ubicar" : "📍 Locate" },
      { id: "flags",      sprite: "ti-flag",   label: isEs ? "Banderas" : "Flags" },
      { id: "capitals",   sprite: "ti-temple", label: isEs ? "Capitales" : "Capitals" },
      { id: "silhouette", sprite: "ti-map",    label: isEs ? "Siluetas" : "Silhouettes" },
      { id: "survival",   sprite: "ti-heart",  label: isEs ? "3 Vidas" : "3 Lives" }
    ];
    document.getElementById("modeStrip").innerHTML = modes.map(m => `
      <button class="mode-chip ${Game.selectedMode === m.id ? "selected" : ""}" onclick="Game.selectMode('${m.id}')">
        <span class="t-icon ${m.sprite}"></span>
        <span>${m.label}</span>
      </button>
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
    const unlockedCount = BADGE_DEFS.filter(b => b.check(p)).length;
    const trajBtn = document.getElementById("trajectoryOpenBtn");
    if (trajBtn) {
      trajBtn.textContent = isEs
        ? `🏅 Insignias (${unlockedCount}/${BADGE_DEFS.length}) & Trayectoria`
        : `🏅 Badges (${unlockedCount}/${BADGE_DEFS.length}) & Trajectory`;
    }
  },

  /* ---------------- PERFILES CON CONTRASEÑA ---------------- */
  createProfile() {
    const name = document.getElementById("newProfileName").value.trim();
    const password = document.getElementById("newProfilePass").value.trim();
    if (!name || !password) {
      alert("Introduce un nombre y una contraseña para proteger el perfil.");
      return;
    }
    if (this.state.profiles.some(p => p.name.toLowerCase() === name.toLowerCase())) {
      alert("Ya existe un jugador con ese nombre.");
      return;
    }
    const isKid = document.getElementById("newProfileKid").checked;
    const id = "p_" + Date.now();
    const newProf = Storage.normalizeProfile({
      id, name, password, avatar: UI.chosenAvatar, isKid,
      history: [{ date: new Date().toLocaleDateString(), text: "Se unió a la expedición TerraQuest" }]
    }, this.state.profiles.length);

    this.state.profiles.push(newProf);
    this.state.activeId = id;
    Storage.save(this.state);

    document.getElementById("newProfileName").value = "";
    document.getElementById("newProfilePass").value = "";
    document.getElementById("newProfileKid").checked = false;
    UI.closeModal("profileModal");
    if (Game.inProgress) Game.quit();
    this.syncHeader();
    this.updateStatsDrawer();
    this.renderFamilySection();
    Explore.redraw();
    Explore.renderList();
    GeoBit.say(`¡Bienvenido a bordo, ${name}! Tu perfil ya está protegido con contraseña.`, "🎉 Nuevo Jugador", "joy");
  },

  switchProfile(id) {
    const target = this.state.profiles.find(p => p.id === id);
    if (!target) return;
    if (target.id !== this.state.activeId) {
      const entered = prompt(`Introduce la contraseña de ${target.name}:`);
      if (entered === null) return;
      if (entered !== target.password) {
        alert("❌ Contraseña incorrecta.");
        return;
      }
    }
    this.state.activeId = id;
    Storage.save(this.state);
    UI.closeModal("profileModal");
    if (Game.inProgress) Game.quit();
    this.syncHeader();
    this.updateStatsDrawer();
    this.renderFamilySection();
    Explore.redraw();
    Explore.renderList();
    GeoBit.say(`¡Hola de nuevo, ${target.name}! ¿Listo para seguir explorando?`, "👋 Cambio de Jugador", "joy");
  },

  deleteProfile(id) {
    if (this.state.profiles.length <= 1) return;
    const target = this.state.profiles.find(p => p.id === id);
    if (!target) return;
    if (target.name.toLowerCase() === "nwaps") {
      alert("La cuenta Administradora Nwaps no se puede eliminar.");
      return;
    }
    if (!this.isAdmin()) {
      const entered = prompt(`Introduce la contraseña de ${target.name} (o de Admin) para eliminar este jugador:`);
      if (entered === null) return;
      if (entered !== target.password && entered !== "qwerty") {
        alert("❌ Contraseña incorrecta.");
        return;
      }
    }
    if (!confirm(`¿Seguro que quieres eliminar el perfil de ${target.name}?`)) return;
    this.state.profiles = this.state.profiles.filter(p => p.id !== id);
    if (this.state.activeId === id) {
      this.state.activeId = this.state.profiles[0].id;
    }
    Storage.save(this.state);
    UI.openProfileModal();
    this.syncHeader();
    this.updateStatsDrawer();
    this.renderFamilySection();
  },

  /* ---------------- FAMILIA: RANKING CON FLECHAS, EQUIPOS, TORNEOS Y DUELOS ---------------- */
  renderFamilySection() {
    // 1. Ranking con flechas de subida/bajada
    const sorted = [...this.state.profiles].sort((a, b) => b.xp - a.xp);
    document.getElementById("leaderboardList").innerHTML = sorted.map((p, idx) => {
      const currentRank = idx + 1;
      const prevRank = p.lastRank || currentRank;
      let arrowHtml = `<span class="rank-arrow-same">•</span>`;
      if (currentRank < prevRank) arrowHtml = `<span class="rank-arrow-up">▲ +${prevRank - currentRank}</span>`;
      else if (currentRank > prevRank) arrowHtml = `<span class="rank-arrow-down">▼ -${currentRank - prevRank}</span>`;
      p.lastRank = currentRank;

      return `
        <div class="rank-row">
          <div style="display:flex; align-items:center; gap:7px;">
            <strong>#${currentRank}</strong>
            ${arrowHtml}
            ${this.renderAvatarNode(p.avatar, false)}
            <span><strong>${escapeHtml(p.name)}</strong></span>
          </div>
          <div style="font-size:0.82rem; font-weight:800;">
            ✈️ ${p.visited.length} · ⭐ ${p.xp} XP
          </div>
        </div>
      `;
    }).join("");
    Storage.save(this.state);

    // 2. Selector de oponente para duelo directo por nombre de usuario
    const active = this.getActive();
    const oppSelect = document.getElementById("duelOpponentSelect");
    if (oppSelect) {
      const others = this.state.profiles.filter(p => p.id !== active.id);
      oppSelect.innerHTML = others.length
        ? others.map(o => `<option value="${o.id}">⚔️ ${escapeHtml(active.name)} vs ${escapeHtml(o.name)}</option>`).join("")
        : `<option value="">(Añade otro jugador para duelos locales)</option>`;
    }

    // 3. Equipos familiares
    const teamsEl = document.getElementById("teamsList");
    if (teamsEl) {
      if (!this.state.teams.length) {
        teamsEl.innerHTML = `<div style="font-size:0.82rem; color:var(--muted);">Aún no hay equipos creados.</div>`;
      } else {
        teamsEl.innerHTML = this.state.teams.map(tm => {
          const members = this.state.profiles.filter(p => (tm.memberIds || []).includes(p.id));
          const teamXp = members.reduce((sum, m) => sum + m.xp, 0);
          const teamCountries = new Set(members.flatMap(m => m.visited)).size;
          return `
            <div style="padding:8px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center; gap:6px;">
              <div>
                <strong>🛡️ ${escapeHtml(tm.name)}</strong>
                <div style="font-size:0.76rem; color:var(--muted);">
                  ${members.map(m => escapeHtml(m.name)).join(", ") || "Sin miembros"}
                </div>
              </div>
              <div style="text-align:right; font-size:0.8rem; font-weight:800;">
                <div>⭐ ${teamXp} XP · ✈️ ${teamCountries}</div>
                <button class="mini-btn" style="padding:2px 6px; font-size:0.7rem; margin-top:3px;" onclick="App.deleteTeam('${tm.id}')">🗑️</button>
              </div>
            </div>
          `;
        }).join("");
      }
    }

    // 4. Torneos familiares
    const tourEl = document.getElementById("tournamentsList");
    if (tourEl) {
      if (!this.state.tournaments.length) {
        tourEl.innerHTML = `<div style="font-size:0.82rem; color:var(--muted);">Crea un torneo para competir por rondas con jugadores o equipos.</div>`;
      } else {
        tourEl.innerHTML = this.state.tournaments.map(tr => {
          const standings = Object.entries(tr.scores || {}).sort((a, b) => b[1] - a[1]);
          return `
            <div style="padding:9px; border:1.5px solid var(--border); border-radius:12px; margin-bottom:8px; background:var(--surface-soft);">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <strong>🏟️ ${escapeHtml(tr.name)}</strong>
                <div style="display:flex; gap:4px;">
                  <button class="mini-btn visited-on" onclick="Game.startTournamentMatch('${tr.id}')">▶ Jugar</button>
                  <button class="mini-btn" onclick="UI.openTournamentModal('${tr.id}')">✏️</button>
                  <button class="mini-btn" onclick="App.deleteTournament('${tr.id}')">🗑️</button>
                </div>
              </div>
              <div style="font-size:0.76rem; color:var(--muted); margin:4px 0;">
                Modo: ${escapeHtml(tr.mode)} · ${tr.rounds} preguntas
              </div>
              <div style="font-size:0.78rem; font-weight:700;">
                ${standings.map(([label, pts], i) => `#${i + 1} ${escapeHtml(label)} (${pts} pts)`).join(" · ") || "Sin partidas jugadas aún"}
              </div>
            </div>
          `;
        }).join("");
      }
    }
  },

  createTeam() {
    const name = document.getElementById("newTeamName").value.trim();
    if (!name) return;
    const checked = Array.from(document.querySelectorAll("#teamMembersCheckboxes input:checked")).map(el => el.value);
    if (!checked.length) {
      alert("Selecciona al menos un jugador para el equipo.");
      return;
    }
    this.state.teams.push({ id: "tm_" + Date.now(), name, memberIds: checked });
    Storage.save(this.state);
    document.getElementById("newTeamName").value = "";
    document.getElementById("teamCreateBox").style.display = "none";
    this.renderFamilySection();
  },

  deleteTeam(id) {
    this.state.teams = this.state.teams.filter(t => t.id !== id);
    Storage.save(this.state);
    this.renderFamilySection();
  },

  saveTournament() {
    const editId = document.getElementById("editTourneyId").value;
    const name = document.getElementById("tourneyNameInput").value.trim();
    if (!name) return;
    const mode = document.getElementById("tourneyModeSelect").value;
    const rounds = Number(document.getElementById("tourneyRoundsSelect").value) || 8;
    const selectedLabels = Array.from(document.querySelectorAll("#tourneyParticipantsList input:checked")).map(el => el.value);

    if (editId) {
      const tr = this.state.tournaments.find(t => t.id === editId);
      if (tr) {
        tr.name = name;
        tr.mode = mode;
        tr.rounds = rounds;
        selectedLabels.forEach(lbl => { if (!(lbl in tr.scores)) tr.scores[lbl] = 0; });
      }
    } else {
      const scores = {};
      (selectedLabels.length ? selectedLabels : [this.getActive().name]).forEach(lbl => { scores[lbl] = 0; });
      this.state.tournaments.push({ id: "tr_" + Date.now(), name, mode, rounds, scores });
    }
    Storage.save(this.state);
    UI.closeModal("tournamentModal");
    this.renderFamilySection();
  },

  deleteTournament(id) {
    this.state.tournaments = this.state.tournaments.filter(t => t.id !== id);
    Storage.save(this.state);
    this.renderFamilySection();
  },

  startUserDuel() {
    const oppId = document.getElementById("duelOpponentSelect").value;
    const opp = this.state.profiles.find(p => p.id === oppId);
    if (!opp) {
      alert("Crea primero otro jugador en Familia para jugar un duelo cara a cara.");
      return;
    }
    const pool = [...this.getCatalog()].sort(() => Math.random() - 0.5).slice(0, 5);
    Game.startTurnDuel(pool, this.getActive(), opp);
  },

  shareDuel() {
    const active = this.getActive();
    const shuffled = [...this.getCatalog()].sort(() => Math.random() - 0.5).slice(0, 5);
    const pool = shuffled.map(c => c.iso).join(",");
    const url = `${location.origin}${location.pathname}?duel=${encodeURIComponent(pool)}&challenger=${encodeURIComponent(active.name)}`;
    if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
    alert(`¡Enlace de duelo de ${active.name} copiado!\n${url}`);
  },

  checkDuelParam() {
    try {
      const params = new URLSearchParams(window.location.search);
      const duel = params.get("duel");
      if (!duel) return;
      const challenger = params.get("challenger") || "Rival";
      const isos = duel.split(",").map(s => s.trim().toUpperCase()).filter(Boolean);
      const duelCountries = isos.map(iso => COUNTRIES.find(c => c.iso === iso)).filter(Boolean);
      if (duelCountries.length) {
        Game.startCustomQueue(duelCountries, true, challenger);
      }
    } catch (e) {}
  },

  saveAdminSettings() {
    if (!this.isAdmin()) return;
    this.state.xpPerHit = Math.max(5, Number(document.getElementById("adminXpPerHit").value) || 15);
    this.state.questionsPerRound = Math.max(3, Number(document.getElementById("adminQuestionsPerRound").value) || 8);
    Storage.save(this.state);
    alert("✅ Parámetros de juego actualizados.");
  },

  adminResetRankings() {
    if (!this.isAdmin()) return;
    if (!confirm("¿Reiniciar XP, rachas y posiciones de todos los jugadores?")) return;
    this.state.profiles.forEach((p, idx) => {
      p.xp = 0;
      p.streak = 0;
      p.bestStreak = 0;
      p.lastRank = idx + 1;
    });
    Storage.save(this.state);
    this.updateStatsDrawer();
    this.renderFamilySection();
  },

  exportBackup() {
    const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "terraquest-backup.json";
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
          }
        } catch (err) { alert("Archivo JSON no válido."); }
      };
      reader.readAsText(file);
    };
    inp.click();
  }
};

/* ==========================================================================
   GLOBO 3D ESTRICTAMENTE ESFÉRICO (1:1 SIN DEFORMACIONES)
   ========================================================================== */
const Globe3D = {
  canvas: null,
  ctx: null,
  rot: [10, -22, 0],
  vel: [0.24, 0],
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
      this.rot[0] += dx * 0.48;
      this.rot[1] = Math.max(-75, Math.min(75, this.rot[1] - dy * 0.48));
      this.vel = [dx * 0.12, -dy * 0.06];
      this.lastPos = [e.clientX, e.clientY];
    });
    this.canvas.addEventListener("pointerup", e => {
      const wasTap = this.dragging && this.movedDist < 12;
      this.dragging = false;
      if (wasTap) this.handleTap(e);
    });

    const loop = () => {
      if (!this.dragging) {
        this.rot[0] += this.vel[0];
        this.vel[0] = this.vel[0] * 0.96 + 0.18 * 0.04;
      }
      this.draw();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },

  resolveFeatureCountry(feature) {
    const numId = String(feature.id).padStart(3, "0");
    // Groenlandia (ISO numérico 304) pertenece al Reino de Dinamarca (DNK)
    if (numId === "304") return COUNTRIES.find(c => c.iso === "DNK");
    return COUNTRIES.find(c => c.num === numId);
  },

  handleTap(e) {
    if (!this.currentProj || !App.worldFeatures.length || !window.d3) return;
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.size / rect.width;
    const scaleY = this.size / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    this.ripples.push({ x, y, r: 4, alpha: 0.95 });
    const coords = this.currentProj.invert([x, y]);
    if (!coords || isNaN(coords[0])) return;

    const hitFeature = App.worldFeatures.find(f => d3.geoContains(f, coords));
    if (hitFeature) {
      const meta = this.resolveFeatureCountry(hitFeature);
      if (meta) {
        AudioEngine.playScoreSound(1);
        UI.showTab("explore");
        Explore.focusCountry(meta.iso);
      }
    }
  },

  resize() {
    if (!this.canvas) return;
    const box = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const side = Math.max(240, Math.min(box.width || 270, 320));
    this.canvas.width = side * dpr;
    this.canvas.height = side * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.size = side;
  },

  draw() {
    const { ctx, size } = this;
    if (!ctx || !size || !window.d3) return;
    ctx.clearRect(0, 0, size, size);

    const r = size * 0.45;
    const cx = size / 2;
    const cy = size / 2;
    const proj = d3.geoOrthographic().scale(r).translate([cx, cy]).rotate(this.rot).clipAngle(90);
    this.currentProj = proj;
    const path = d3.geoPath(proj, ctx);

    if (!App.worldFeatures.length && this.clayImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(this.clayImg, cx - r * 1.15, cy - r * 1.15, r * 2.3, r * 2.3);
      ctx.restore();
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
        const meta = this.resolveFeatureCountry(f);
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

/* ==========================================================================
   EXPLORAR: ATLAS (CON GROENLANDIA) Y GEOCODIFICACIÓN REAL DE CIUDADES
   ========================================================================== */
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
          const meta = Globe3D.resolveFeatureCountry(f);
          if (!meta) return "#cbd5e1";
          if (active.visited.includes(meta.iso)) return "#facc15";
          if (active.wish.includes(meta.iso)) return "#93c5fd";
          return "#86efac";
        })
        .attr("stroke", "#334155")
        .attr("stroke-width", 0.5)
        .style("cursor", "pointer")
        .on("click", (event, f) => {
          const meta = Globe3D.resolveFeatureCountry(f);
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
      .style("display", k >= 2.0 ? "block" : "none");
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

  renderSelectedCard(iso) {
    const modal = document.getElementById("countrySpotlightModal");
    const slot = document.getElementById("countryCardSlot");
    if (!modal || !slot) return;
    if (!iso) {
      modal.classList.remove("open");
      slot.innerHTML = "";
      return;
    }
    const meta = COUNTRIES.find(c => c.iso === iso);
    if (!meta) return;
    const p = App.getActive();
    const lang = App.state.lang;
    const isEs = lang === "es";
    const g = (typeof COUNTRY_GUIDES !== "undefined" && COUNTRY_GUIDES[iso]) || null;
    const isVis = p.visited.includes(iso);
    const isWish = p.wish.includes(iso);
    const cities = ((p.cities || {})[iso] || []);
    const contLabel = localizeContinent(meta.cont, isEs);
    const popVal = g ? g.pop : (isEs ? "Consultar atlas" : "See atlas");
    const langVal = g ? (isEs ? g.langEs : g.langEn) : (isEs ? "Según región" : "Regional");
    const currVal = g ? (isEs ? g.currEs : g.currEn) : "—";
    const areaVal = g ? g.area : `${meta.lat.toFixed(1)}°, ${meta.lon.toFixed(1)}°`;
    const guideObj = g && g.guide ? g.guide : null;
    const summaryVal = guideObj ? (isEs ? guideObj.summaryEs : guideObj.summaryEn) : getCountryFunFact(meta, lang);
    const bestTimeVal = guideObj ? (isEs ? (guideObj.bestTimeEs || guideObj.tipEs) : (guideObj.bestTimeEn || guideObj.bestTimeEs || guideObj.tipEn)) : "";
    const foodVal = guideObj ? (isEs ? (guideObj.foodEs || "") : (guideObj.foodEn || guideObj.foodEs || "")) : "";
    const itinVal = guideObj ? (isEs ? (guideObj.itineraryEs || "") : (guideObj.itineraryEn || guideObj.itineraryEs || "")) : "";

    slot.innerHTML = `
      <div class="country-spotlight-card" style="box-shadow:none; border:none; padding:0;">
        <div class="country-head">
          <div style="display:flex; align-items:center; gap:10px;">
            ${flagImgHtml(meta.iso, "md", meta[lang])}
            <div>
              <strong style="font-size:1.15rem;">${meta[lang]}</strong>
              <div style="font-size:0.8rem; color:var(--muted);">🏛️ ${isEs ? meta.capEs : meta.capEn} · ${contLabel}</div>
            </div>
          </div>
          <button class="mini-btn" onclick="Explore.resetZoom()" title="${isEs ? "Cerrar ficha" : "Close card"}">✕</button>
        </div>

        <div class="country-facts-row">
          <div class="fact-pill">👥 <strong>${isEs ? "Población:" : "Pop:"}</strong> ${popVal}</div>
          <div class="fact-pill">🗣️ <strong>${isEs ? "Idioma:" : "Lang:"}</strong> ${langVal}</div>
          <div class="fact-pill">💶 <strong>${isEs ? "Moneda:" : "Currency:"}</strong> ${currVal}</div>
          <div class="fact-pill">📐 <strong>${isEs ? "Superficie:" : "Area:"}</strong> ${areaVal}</div>
          <div class="fact-pill">🧭 <strong>${isEs ? "Coords:" : "Coords:"}</strong> ${meta.lat.toFixed(1)}°, ${meta.lon.toFixed(1)}°</div>
          <div class="fact-pill">🏷️ <strong>${isEs ? "Código:" : "Code:"}</strong> ${meta.iso}</div>
        </div>

        <div class="country-extra-grid">
          <div class="country-extra-box">📝 <strong>${isEs ? "Resumen:" : "Summary:"}</strong> ${summaryVal}</div>
          ${bestTimeVal ? `<div class="country-extra-box">☀️ <strong>${isEs ? "Mejor época:" : "Best time:"}</strong> ${bestTimeVal}</div>` : ""}
          ${foodVal ? `<div class="country-extra-box">🍽️ <strong>${isEs ? "Gastronomía:" : "Cuisine:"}</strong> ${foodVal}</div>` : ""}
          ${itinVal ? `<div class="country-extra-box">🗓️ <strong>${isEs ? "Ruta sugerida:" : "Suggested route:"}</strong> ${itinVal}</div>` : ""}
        </div>

        <div class="country-actions">
          <button class="mini-btn visited-on" onclick="UI.openGuideModal('${meta.iso}')">📖 ${isEs ? "Guía de viaje completa" : "Full travel guide"}</button>
          <button class="mini-btn" onclick="Game.practiceCountry('${meta.iso}')">🎯 ${isEs ? "Practicar" : "Practice"}</button>
          <button class="mini-btn ${isVis ? "visited-on" : ""}" onclick="Explore.toggleStatus('${meta.iso}', 'visited')">✈️ ${isEs ? "Visitado" : "Visited"}</button>
          <button class="mini-btn ${isWish ? "wish-on" : ""}" onclick="Explore.toggleStatus('${meta.iso}', 'wish')">⭐ ${isEs ? "Desear" : "Wishlist"}</button>
          <button class="mini-btn" onclick="Explore.openCityModal('${meta.iso}')">📍 ${isEs ? "Ciudades" : "Cities"} (${cities.length})</button>
        </div>
      </div>
    `;
    modal.classList.add("open");
  },

  focusCountry(iso, scrollTop = false) {
    const meta = COUNTRIES.find(c => c.iso === iso);
    if (!meta) return;
    this.focusedIso = iso;
    const lang = App.state.lang;
    document.getElementById("mapFocusLabel").textContent = `${meta.flag} ${meta[lang]}`;
    document.getElementById("quickAddCityBtn").style.display = "inline-flex";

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

    this.renderSelectedCard(iso);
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
    }
  },

  zoomBy(factor) {
    if (this.svg) this.svg.transition().duration(250).call(this.zoomBehavior.scaleBy, factor);
  },

  resetZoom() {
    this.focusedIso = null;
    document.getElementById("mapFocusLabel").textContent = "🌍 Vista Mundial";
    document.getElementById("quickAddCityBtn").style.display = "none";
    this.renderSelectedCard(null);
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
    const meta = COUNTRIES.find(c => c.iso === iso);
    p.visited = p.visited || [];
    p.wish = p.wish || [];
    if (type === "visited") {
      const i = p.visited.indexOf(iso);
      if (i >= 0) p.visited.splice(i, 1);
      else {
        p.visited.push(iso);
        p.wish = p.wish.filter(x => x !== iso);
        if (meta) App.logHistory(p, `Visitó ${meta.flag} ${meta[App.state.lang]}`);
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
    App.renderFamilySection();
    this.redraw();
    if (this.focusedIso) this.renderSelectedCard(this.focusedIso);
    this.renderList();
  },

  openCityModal(iso) {
    if (!iso) return;
    this.editingCityIso = iso;
    const meta = COUNTRIES.find(c => c.iso === iso);
    const p = App.getActive();
    p.cities = p.cities || {};
    p.cities[iso] = p.cities[iso] || [];

    document.getElementById("cityModalTitle").innerHTML = `${flagImgHtml(iso, "sm", meta[App.state.lang])} ${App.state.lang === "es" ? "Ciudades en" : "Cities in"} ${escapeHtml(meta[App.state.lang])}`;
    document.getElementById("cityGeocodeStatus").textContent = "";
    const existingNames = new Set(p.cities[iso].map(c => c.name.toLowerCase()));

    document.getElementById("cityModalSuggested").innerHTML = (meta.cities || []).length
      ? `<div style="font-size:0.78rem; color:var(--muted); margin-bottom:5px;">Sugeridas (1 clic):</div>` +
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
      App.logHistory(p, `Añadió ciudad 📍 ${name}`);
    }
    Storage.save(App.state);
    App.syncHeader();
    this.redraw();
    this.renderList();
    this.openCityModal(iso);
  },

  async geocodeRealCity(cityQuery, meta) {
    try {
      const q = encodeURIComponent(`${cityQuery}, ${meta.en}`);
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${q}`;
      const res = await fetch(url, { headers: { "Accept-Language": App.state.lang } });
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon), exact: true };
      }
    } catch (e) {}

    const rawFeat = window.d3 && App.worldFeatures.find(f => String(f.id).padStart(3, "0") === meta.num);
    const feat = this.getPrimaryPolygonFeature(rawFeat, meta);
    if (feat && window.d3) {
      for (let step = 0; step < 30; step++) {
        const angle = step * 1.375;
        const radius = 0.25 + step * 0.12;
        const cand = [meta.lon + Math.cos(angle) * radius, meta.lat + Math.sin(angle) * radius];
        if (d3.geoContains(feat, cand)) return { lat: cand[1], lon: cand[0], exact: false };
      }
    }
    return { lat: meta.lat, lon: meta.lon, exact: false };
  },

  async addCustomCity() {
    const inp = document.getElementById("customCityInput");
    const statusEl = document.getElementById("cityGeocodeStatus");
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

    if (statusEl) statusEl.textContent = `🛰️ Buscando coordenadas reales de "${name}"...`;
    const pt = await this.geocodeRealCity(name, meta);
    p.cities[iso].push({ name, lat: pt.lat, lon: pt.lon });
    if (!p.visited.includes(iso)) p.visited.push(iso);
    App.logHistory(p, `Pin en 📍 ${name} (${meta[App.state.lang]})`);

    inp.value = "";
    Storage.save(App.state);
    App.syncHeader();
    this.redraw();
    this.renderList();
    this.openCityModal(iso);
    const newStatus = document.getElementById("cityGeocodeStatus");
    if (newStatus) {
      newStatus.textContent = pt.exact
        ? `✅ Ubicada con precisión GPS (${pt.lat.toFixed(2)}°, ${pt.lon.toFixed(2)}°)`
        : `📍 Añadida en ${meta[App.state.lang]} (modo sin conexión)`;
    }
  },

  renderCurrentCityChips() {
    const iso = this.editingCityIso;
    const list = (App.getActive().cities || {})[iso] || [];
    document.getElementById("cityModalCurrent").innerHTML = list.map((c, idx) => `
      <span class="city-tag">📍 ${escapeHtml(c.name)}
        <strong style="cursor:pointer; padding-left:4px;" title="Eliminar ciudad" onclick="Explore.removeCity('${iso}', ${idx})">×</strong>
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
      if (this.editingCityIso === iso && document.getElementById("cityModal").classList.contains("open")) {
        this.openCityModal(iso);
      }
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
              <strong style="font-size:1rem; display:inline-flex; align-items:center; gap:7px;">${flagImgHtml(c.iso, "sm", c[lang])} ${c[lang]}</strong>
              <div style="font-size:0.78rem; color:var(--muted);">🏛️ ${lang === "es" ? c.capEs : c.capEn}</div>
            </div>
            <button class="mini-btn" onclick="Explore.focusCountry('${c.iso}', true)">🗺️ Zoom</button>
          </div>
          ${cities.length ? `<div class="city-chips">${cities.map((ct, idx) => `
            <span class="city-tag">📍 ${escapeHtml(ct.name)}
              <strong style="cursor:pointer;" onclick="Explore.removeCity('${c.iso}', ${idx})">×</strong>
            </span>`).join("")}</div>` : ""}
          <div class="country-actions">
            <button class="mini-btn" onclick="Game.practiceCountry('${c.iso}')">🎯 ${lang === "es" ? "Practicar" : "Practice"}</button>
            <button class="mini-btn ${isVis ? "visited-on" : ""}" onclick="Explore.toggleStatus('${c.iso}', 'visited')">✈️ ${lang === "es" ? "Visitado" : "Visited"}</button>
            <button class="mini-btn ${isWish ? "wish-on" : ""}" onclick="Explore.toggleStatus('${c.iso}', 'wish')">⭐ ${lang === "es" ? "Desear" : "Wishlist"}</button>
            <button class="mini-btn" onclick="Explore.openCityModal('${c.iso}')">📍 ${lang === "es" ? "Ciudades" : "Cities"} (${cities.length})</button>
          </div>
        </div>
      `;
    }).join("");
  },

  exportPostcard() {
    const p = App.getActive();
    const lang = App.state.lang;
    const entries = p.visited.map(iso => {
      const c = COUNTRIES.find(item => item.iso === iso);
      const cityList = ((p.cities || {})[iso] || []).map(x => x.name).join(", ");
      return c ? `${c.flag} ${c[lang]}${cityList ? ` (${cityList})` : ""}` : iso;
    });
    const fullText = entries.length ? entries.join("   ·   ") : "Aún no hay países visitados marcados.";

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 560;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fffdf9";
    ctx.fillRect(0, 0, 900, 560);
    if (App.bannerImg) {
      ctx.drawImage(App.bannerImg, 18, 18, 864, 150);
      ctx.fillStyle = "rgba(15, 23, 42, 0.62)";
      ctx.fillRect(18, 18, 864, 150);
    }
    ctx.strokeStyle = "#e06d3b";
    ctx.lineWidth = 10;
    ctx.strokeRect(18, 18, 864, 524);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 30px system-ui";
    ctx.fillText(`🌍 Pasaporte TerraQuest — ${p.name}`, 42, 82);
    ctx.font = "19px system-ui";
    ctx.fillStyle = "#fef3c7";
    ctx.fillText(`✈️ ${p.visited.length} países · ⭐ ${p.xp} XP`, 42, 120);

    ctx.fillStyle = "#241e18";
    ctx.font = "18px system-ui";
    const words = fullText.split(" ");
    let line = "", y = 215;
    words.forEach(w => {
      const test = line + w + " ";
      if (ctx.measureText(test).width > 800 && line) {
        ctx.fillText(line.trim(), 42, y);
        line = w + " ";
        y += 30;
      } else line = test;
    });
    if (line.trim()) ctx.fillText(line.trim(), 42, y);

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
  scoreCount: 0,
  locked: false,
  inProgress: false,
  autoNextTimer: null,

  // Contextos especiales (Duelo / Torneo)
  isDuel: false,
  challengerName: "",
  turnDuelData: null,
  activeTournamentId: null,

  selectMode(m) {
    this.selectedMode = m;
    App.renderModeStrip();
    if (this.inProgress) AudioEngine.setModeTrack(m);
  },

  practiceCountry(iso) {
    const target = COUNTRIES.find(c => c.iso === iso);
    if (!target) return;
    this.startCustomQueue([target], false);
  },

  startCustomQueue(customList, isDuel = false, challengerName = "") {
    UI.showTab("play");
    this.queue = [...customList];
    this.idx = 0;
    this.lives = 3;
    this.scoreCount = 0;
    this.inProgress = true;
    this.isDuel = isDuel;
    this.challengerName = challengerName;
    this.turnDuelData = null;
    this.activeTournamentId = null;
    AudioEngine.setModeTrack(isDuel ? "duel" : this.selectedMode);
    this.showQuizUI();
  },

  startTurnDuel(pool, player1, player2) {
    UI.showTab("play");
    this.queue = [...pool];
    this.idx = 0;
    this.lives = 3;
    this.scoreCount = 0;
    this.inProgress = true;
    this.isDuel = true;
    this.activeTournamentId = null;
    this.turnDuelData = { pool, player1, player2, turn: 1, p1Score: 0, p2Score: 0 };
    AudioEngine.setModeTrack("duel");
    this.showQuizUI();
    GeoBit.quizSay(`⚔️ Turno 1: ¡Demuestra lo que sabes, ${player1.name}!`);
  },

  playNextDuelTurn() {
    if (!this.turnDuelData) return;
    const td = this.turnDuelData;
    td.turn = 2;
    this.queue = [...td.pool];
    this.idx = 0;
    this.lives = 3;
    this.scoreCount = 0;
    this.inProgress = true;
    AudioEngine.setModeTrack("duel");
    this.showQuizUI();
    GeoBit.quizSay(`⚔️ Turno 2: ¡Ahora te toca a ti, ${td.player2.name}!`);
  },

  startTournamentMatch(tourneyId) {
    const tr = App.state.tournaments.find(t => t.id === tourneyId);
    if (!tr) return;
    UI.showTab("play");
    this.selectedMode = tr.mode || "classic";
    App.renderModeStrip();
    const pool = [...App.getCatalog()].sort(() => Math.random() - 0.5).slice(0, tr.rounds || 8);
    this.queue = pool;
    this.idx = 0;
    this.lives = 3;
    this.scoreCount = 0;
    this.inProgress = true;
    this.isDuel = false;
    this.turnDuelData = null;
    this.activeTournamentId = tourneyId;
    AudioEngine.setModeTrack(this.selectedMode);
    this.showQuizUI();
    GeoBit.quizSay(`🏟️ Torneo "${tr.name}" en juego para ${App.getActive().name}!`);
  },


  buildSpainQuestions(count) {
    if (typeof SPAIN_DATA === "undefined") return [];
    const lang = App.state.lang;
    const isEs = lang === "es";
    const bank = [];

    // 1. Comunidades Autónomas y sus capitales
    SPAIN_DATA.communities.filter(c => c.provinces.length > 0).forEach(comm => {
      const others = SPAIN_DATA.communities.filter(o => o.id !== comm.id && o.provinces.length > 0)
        .sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpain: true,
        topic: isEs ? "🏛️ Comunidades y Capitales" : "🏛️ Regions & Capitals",
        icon: "🇪🇸",
        prompt: isEs ? `¿Cuál es la capital autonómica de ${comm.es}?` : `What is the regional capital of ${comm.en}?`,
        lat: comm.lat, lon: comm.lon,
        correctLabel: isEs ? comm.capEs : comm.capEn,
        options: [isEs ? comm.capEs : comm.capEn, ...others.map(o => isEs ? o.capEs : o.capEn)].sort(() => Math.random() - 0.5),
        funFact: isEs ? comm.factEs : comm.factEn
      });

      // Provincia -> Comunidad Autónoma
      const prov = comm.provinces[Math.floor(Math.random() * comm.provinces.length)];
      if (prov && prov !== comm.es) {
        bank.push({
          isSpain: true,
          topic: isEs ? "🗺️ Provincias de España" : "🗺️ Provinces of Spain",
          icon: "📍",
          prompt: isEs ? `¿A qué Comunidad Autónoma pertenece la provincia de ${prov}?` : `Which Autonomous Community does the province of ${prov} belong to?`,
          lat: comm.lat, lon: comm.lon,
          correctLabel: isEs ? comm.es : comm.en,
          options: [isEs ? comm.es : comm.en, ...others.map(o => isEs ? o.es : o.en)].sort(() => Math.random() - 0.5),
          funFact: isEs ? comm.factEs : comm.factEn
        });
      }
    });

    // 2. Relieve y Sistemas Montañosos
    SPAIN_DATA.mountains.forEach(mt => {
      const others = SPAIN_DATA.mountains.filter(o => o.nameEs !== mt.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpain: true,
        topic: isEs ? "🏔️ Relieve y Cumbres" : "🏔️ Relief & Peaks",
        icon: "🏔️",
        prompt: isEs
          ? `¿En qué cordillera o sistema montañoso se encuentra el pico ${mt.nameEs} (${mt.height.toLocaleString("es-ES")} m)?`
          : `Which mountain range is ${mt.nameEn} (${mt.height} m) located in?`,
        lat: mt.lat, lon: mt.lon,
        correctLabel: isEs ? mt.systemEs : mt.systemEn,
        options: Array.from(new Set([isEs ? mt.systemEs : mt.systemEn, ...others.map(o => isEs ? o.systemEs : o.systemEn)])).slice(0, 4).sort(() => Math.random() - 0.5),
        funFact: isEs ? mt.factEs : mt.factEn
      });
    });

    // 3. Ríos y Vertientes
    SPAIN_DATA.rivers.forEach(rv => {
      const others = SPAIN_DATA.rivers.filter(o => o.nameEs !== rv.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpain: true,
        topic: isEs ? "🌊 Hidrografía y Ríos" : "🌊 Rivers & Watersheds",
        icon: "🌊",
        prompt: isEs
          ? `¿Dónde desemboca el río ${rv.nameEs} (${rv.length} km)?`
          : `Where does the ${rv.nameEn} River (${rv.length} km) flow into?`,
        lat: rv.lat, lon: rv.lon, riverPath: rv.path,
        correctLabel: rv.mouthEs,
        options: [rv.mouthEs, ...others.map(o => o.mouthEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rv.factEs : rv.factEn
      });
    });

    // 4. Costas, Cabos e Hitos singulares
    SPAIN_DATA.landmarks.forEach(lm => {
      const others = SPAIN_DATA.landmarks.filter(o => o.nameEs !== lm.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpain: true,
        topic: isEs ? "🧭 Costas y Puntos Clave" : "🧭 Coasts & Landmarks",
        icon: "🧭",
        prompt: isEs
          ? `¿Dónde se sitúa "${lm.nameEs}" (${lm.typeEs})?`
          : `Where is "${lm.nameEn}" (${lm.typeEn}) located?`,
        lat: lm.lat, lon: lm.lon,
        correctLabel: lm.regionEs,
        options: [lm.regionEs, ...others.map(o => o.regionEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? lm.factEs : lm.factEn
      });
    });

    return bank.sort(() => Math.random() - 0.5).slice(0, count);
  },


  buildAzoresQuestions(count) {
    if (typeof AZORES_DATA === "undefined") return [];
    const lang = App.state.lang;
    const isEs = lang === "es";
    const bank = [];

    AZORES_DATA.islands.forEach(isl => {
      const others = AZORES_DATA.islands.filter(o => o.id !== isl.id).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "azores",
        topic: isEs ? "🏝️ Azores · 9 Islas" : "🏝️ Azores · 9 Islands",
        icon: "🇵🇹",
        prompt: isEs ? `¿Qué isla de las Azores está señalada en el mapa?` : `Which Azores island is highlighted on the map?`,
        lat: isl.lat, lon: isl.lon,
        correctLabel: isEs ? isl.es : isl.en,
        options: [isEs ? isl.es : isl.en, ...others.map(o => isEs ? o.es : o.en)].sort(() => Math.random() - 0.5),
        funFact: isEs ? isl.factEs : isl.factEn
      });
      bank.push({
        isSpecial: true,
        specialType: "azores",
        topic: isEs ? "🏛️ Azores · Capitales" : "🏛️ Azores · Capitals",
        icon: "📍",
        prompt: isEs ? `¿Cuál es la capital o ciudad principal de la isla de ${isl.es}?` : `What is the main town of ${isl.en} island?`,
        lat: isl.lat, lon: isl.lon,
        correctLabel: isl.capEs,
        options: [isl.capEs, ...others.map(o => o.capEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? isl.factEs : isl.factEn
      });
    });

    AZORES_DATA.landmarks.forEach(lm => {
      const others = AZORES_DATA.islands.filter(o => o.es !== lm.islandEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "azores",
        topic: isEs ? "🌋 Azores · Volcanes y Maravillas" : "🌋 Azores · Volcanoes & Wonders",
        icon: "🌋",
        prompt: isEs ? `¿En qué isla se encuentra "${lm.nameEs}" (${lm.typeEs})?` : `On which island is "${lm.nameEn}" (${lm.typeEn}) located?`,
        lat: lm.lat, lon: lm.lon,
        correctLabel: lm.islandEs,
        options: [lm.islandEs, ...others.map(o => o.es)].sort(() => Math.random() - 0.5),
        funFact: isEs ? lm.factEs : lm.factEn
      });
    });

    return bank.sort(() => Math.random() - 0.5).slice(0, count);
  },

  buildUsaQuestions(count) {
    if (typeof USA_DATA === "undefined") return [];
    const lang = App.state.lang;
    const isEs = lang === "es";
    const bank = [];

    USA_DATA.states.forEach(st => {
      const others = USA_DATA.states.filter(o => o.code !== st.code).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "usa",
        topic: isEs ? "🇺🇸 EE. UU. · Estados" : "🇺🇸 USA · States",
        icon: "🇺🇸",
        prompt: isEs ? `¿Qué estado de EE. UU. está señalado en el mapa?` : `Which US state is highlighted on the map?`,
        lat: st.lat, lon: st.lon,
        correctLabel: isEs ? st.es : st.en,
        options: [isEs ? st.es : st.en, ...others.map(o => isEs ? o.es : o.en)].sort(() => Math.random() - 0.5),
        funFact: isEs ? st.factEs : st.factEn
      });
      bank.push({
        isSpecial: true,
        specialType: "usa",
        topic: isEs ? "🏛️ EE. UU. · Capitales" : "🇺🇸 USA · Capitals",
        icon: "🏛️",
        prompt: isEs ? `¿Cuál es la capital del estado de ${st.es}?` : `What is the capital of ${st.en}?`,
        lat: st.lat, lon: st.lon,
        correctLabel: st.capEs,
        options: [st.capEs, ...others.map(o => o.capEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? st.factEs : st.factEn
      });
    });

    USA_DATA.landmarks.forEach(lm => {
      const others = USA_DATA.landmarks.filter(o => o.nameEs !== lm.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "usa",
        topic: isEs ? "🏞️ EE. UU. · Parques y Monumentos" : "🇺🇸 USA · Parks & Landmarks",
        icon: "🗽",
        prompt: isEs ? `¿En qué estado se encuentra "${lm.nameEs}"?` : `In which state is "${lm.nameEn}" located?`,
        lat: lm.lat, lon: lm.lon,
        correctLabel: lm.stateEs,
        options: Array.from(new Set([lm.stateEs, ...others.map(o => o.stateEs)])).slice(0, 4).sort(() => Math.random() - 0.5),
        funFact: isEs ? lm.factEs : lm.factEn
      });
    });

    USA_DATA.rivers.forEach(rv => {
      const others = USA_DATA.rivers.filter(o => o.nameEs !== rv.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "usa",
        topic: isEs ? "🌊 EE. UU. · Ríos" : "🇺🇸 USA · Rivers",
        icon: "🌊",
        prompt: isEs ? `¿Qué gran río estadounidense se muestra en azul (${rv.length} km)?` : `Which major US river is shown in blue (${rv.length} km)?`,
        lat: rv.lat, lon: rv.lon, riverPath: rv.path,
        correctLabel: isEs ? rv.nameEs : rv.nameEn,
        options: [isEs ? rv.nameEs : rv.nameEn, ...others.map(o => isEs ? o.nameEs : o.nameEn)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rv.factEs : rv.factEn
      });
    });

    return bank.sort(() => Math.random() - 0.5).slice(0, count);
  },


  buildCanadaQuestions(count) {
    if (typeof CANADA_DATA === "undefined") return [];
    const lang = App.state.lang;
    const isEs = lang === "es";
    const bank = [];

    CANADA_DATA.provinces.forEach(pr => {
      const others = CANADA_DATA.provinces.filter(o => o.code !== pr.code).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "canada",
        topic: isEs ? "🇨🇦 Canadá · Provincias y Territorios" : "🇨🇦 Canada · Provinces & Territories",
        icon: "🇨🇦",
        prompt: isEs ? "¿Qué provincia o territorio de Canadá está señalado en el mapa?" : "Which Canadian province or territory is highlighted on the map?",
        lat: pr.lat, lon: pr.lon,
        correctLabel: isEs ? pr.es : pr.en,
        options: [isEs ? pr.es : pr.en, ...others.map(o => isEs ? o.es : o.en)].sort(() => Math.random() - 0.5),
        funFact: isEs ? pr.factEs : pr.factEn
      });
      bank.push({
        isSpecial: true,
        specialType: "canada",
        topic: isEs ? "🏛️ Canadá · Capitales" : "🇨🇦 Canada · Capitals",
        icon: "🏛️",
        prompt: isEs ? `¿Cuál es la capital de ${pr.es}?` : `What is the capital of ${pr.en}?`,
        lat: pr.lat, lon: pr.lon,
        correctLabel: pr.capEs,
        options: [pr.capEs, ...others.map(o => o.capEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? pr.factEs : pr.factEn
      });
    });

    CANADA_DATA.landmarks.forEach(lm => {
      const others = CANADA_DATA.landmarks.filter(o => o.nameEs !== lm.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "canada",
        topic: isEs ? "🏞️ Canadá · Parques y Maravillas" : "🇨🇦 Canada · Parks & Wonders",
        icon: "🍁",
        prompt: isEs ? `¿En qué provincia o territorio se encuentra "${lm.nameEs}"?` : `In which province or territory is "${lm.nameEn}" located?`,
        lat: lm.lat, lon: lm.lon,
        correctLabel: lm.provEs,
        options: Array.from(new Set([lm.provEs, ...others.map(o => o.provEs)])).slice(0, 4).sort(() => Math.random() - 0.5),
        funFact: isEs ? lm.factEs : lm.factEn
      });
    });

    CANADA_DATA.rivers.forEach(rv => {
      const others = CANADA_DATA.rivers.filter(o => o.nameEs !== rv.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "canada",
        topic: isEs ? "🌊 Canadá · Ríos" : "🇨🇦 Canada · Rivers",
        icon: "🌊",
        prompt: isEs ? `¿Qué gran río canadiense se muestra en azul (${rv.length} km)?` : `Which major Canadian river is shown in blue (${rv.length} km)?`,
        lat: rv.lat, lon: rv.lon, riverPath: rv.path,
        correctLabel: isEs ? rv.nameEs : rv.nameEn,
        options: [isEs ? rv.nameEs : rv.nameEn, ...others.map(o => isEs ? o.nameEs : o.nameEn)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rv.factEs : rv.factEn
      });
    });

    return bank.sort(() => Math.random() - 0.5).slice(0, count);
  },


  buildItalyQuestions(count) {
    if (typeof ITALY_DATA === "undefined") return [];
    const lang = App.state.lang;
    const isEs = lang === "es";
    const bank = [];

    ITALY_DATA.regions.forEach(rg => {
      const others = ITALY_DATA.regions.filter(o => o.id !== rg.id).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "italy",
        topic: isEs ? "🇮🇹 Italia · Regiones" : "🇮🇹 Italy · Regions",
        icon: "🇮🇹",
        prompt: isEs ? "¿Qué región de Italia está señalada en el mapa?" : "Which Italian region is highlighted on the map?",
        lat: rg.lat, lon: rg.lon,
        correctLabel: isEs ? rg.es : rg.en,
        options: [isEs ? rg.es : rg.en, ...others.map(o => isEs ? o.es : o.en)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rg.factEs : rg.factEn
      });
      bank.push({
        isSpecial: true,
        specialType: "italy",
        topic: isEs ? "🏛️ Italia · Capitales" : "🇮🇹 Italy · Capitals",
        icon: "🏛️",
        prompt: isEs ? `¿Cuál es la capital de la región de ${rg.es}?` : `What is the capital of ${rg.en}?`,
        lat: rg.lat, lon: rg.lon,
        correctLabel: rg.capEs,
        options: [rg.capEs, ...others.map(o => o.capEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rg.factEs : rg.factEn
      });
    });

    ITALY_DATA.landmarks.forEach(lm => {
      const others = ITALY_DATA.regions.filter(o => o.es !== lm.regionEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "italy",
        topic: isEs ? "🏟️ Italia · Monumentos y Volcanes" : "🇮🇹 Italy · Landmarks & Volcanoes",
        icon: "🏛️",
        prompt: isEs ? `¿En qué región se encuentra "${lm.nameEs}" (${lm.typeEs})?` : `In which region is "${lm.nameEn}" located?`,
        lat: lm.lat, lon: lm.lon,
        correctLabel: lm.regionEs,
        options: [lm.regionEs, ...others.map(o => o.es)].sort(() => Math.random() - 0.5),
        funFact: isEs ? lm.factEs : lm.factEn
      });
    });

    ITALY_DATA.rivers.forEach(rv => {
      const others = ITALY_DATA.rivers.filter(o => o.nameEs !== rv.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "italy",
        topic: isEs ? "🌊 Italia · Ríos" : "🇮🇹 Italy · Rivers",
        icon: "🌊",
        prompt: isEs ? `¿Dónde desemboca el río ${rv.nameEs} (${rv.length} km)?` : `Where does the ${rv.nameEn} (${rv.length} km) flow into?`,
        lat: rv.lat, lon: rv.lon, riverPath: rv.path,
        correctLabel: rv.mouthEs,
        options: [rv.mouthEs, ...others.map(o => o.mouthEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rv.factEs : rv.factEn
      });
    });

    return bank.sort(() => Math.random() - 0.5).slice(0, count);
  },

  buildJapanQuestions(count) {
    if (typeof JAPAN_DATA === "undefined") return [];
    const lang = App.state.lang;
    const isEs = lang === "es";
    const bank = [];

    JAPAN_DATA.regions.forEach(rg => {
      const others = JAPAN_DATA.regions.filter(o => o.id !== rg.id).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "japan",
        topic: isEs ? "🇯🇵 Japón · Regiones e Islas" : "🇯🇵 Japan · Regions & Islands",
        icon: "🇯🇵",
        prompt: isEs ? "¿Qué región o isla de Japón está señalada en el mapa?" : "Which region or island of Japan is highlighted on the map?",
        lat: rg.lat, lon: rg.lon,
        correctLabel: isEs ? rg.es : rg.en,
        options: [isEs ? rg.es : rg.en, ...others.map(o => isEs ? o.es : o.en)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rg.factEs : rg.factEn
      });
      bank.push({
        isSpecial: true,
        specialType: "japan",
        topic: isEs ? "🏛️ Japón · Capitales" : "🇯🇵 Japan · Capitals",
        icon: "⛩️",
        prompt: isEs ? `¿Cuál es la ciudad principal de ${rg.es}?` : `What is the main city of ${rg.en}?`,
        lat: rg.lat, lon: rg.lon,
        correctLabel: rg.capEs,
        options: [rg.capEs, ...others.map(o => o.capEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rg.factEs : rg.factEn
      });
    });

    JAPAN_DATA.landmarks.forEach(lm => {
      const others = JAPAN_DATA.regions.filter(o => o.es !== lm.regionEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "japan",
        topic: isEs ? "🗻 Japón · Maravillas y Monumentos" : "🇯🇵 Japan · Wonders & Landmarks",
        icon: "🗻",
        prompt: isEs ? `¿En qué región se encuentra "${lm.nameEs}" (${lm.typeEs})?` : `In which region is "${lm.nameEn}" located?`,
        lat: lm.lat, lon: lm.lon,
        correctLabel: lm.regionEs,
        options: [lm.regionEs, ...others.map(o => o.es)].sort(() => Math.random() - 0.5),
        funFact: isEs ? lm.factEs : lm.factEn
      });
    });

    JAPAN_DATA.rivers.forEach(rv => {
      const others = JAPAN_DATA.rivers.filter(o => o.nameEs !== rv.nameEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "japan",
        topic: isEs ? "🌊 Japón · Ríos" : "🇯🇵 Japan · Rivers",
        icon: "🌊",
        prompt: isEs ? `¿Dónde desemboca el río ${rv.nameEs} (${rv.length} km)?` : `Where does the ${rv.nameEn} (${rv.length} km) flow into?`,
        lat: rv.lat, lon: rv.lon, riverPath: rv.path,
        correctLabel: rv.mouthEs,
        options: [rv.mouthEs, ...others.map(o => o.mouthEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rv.factEs : rv.factEn
      });
    });

    return bank.sort(() => Math.random() - 0.5).slice(0, count);
  },


  buildEgyptQuestions(count) {
    if (typeof EGYPT_DATA === "undefined") return [];
    const lang = App.state.lang;
    const isEs = lang === "es";
    const bank = [];

    EGYPT_DATA.regions.forEach(rg => {
      const others = EGYPT_DATA.regions.filter(o => o.id !== rg.id).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "egypt",
        topic: isEs ? "🇪🇬 Egipto · Regiones" : "🇪🇬 Egypt · Regions",
        icon: "🇪🇬",
        prompt: isEs ? "¿Qué región o zona de Egipto está señalada en el mapa?" : "Which region of Egypt is highlighted on the map?",
        lat: rg.lat, lon: rg.lon,
        correctLabel: isEs ? rg.es : rg.en,
        options: [isEs ? rg.es : rg.en, ...others.map(o => isEs ? o.es : o.en)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rg.factEs : rg.factEn
      });
      bank.push({
        isSpecial: true,
        specialType: "egypt",
        topic: isEs ? "🏛️ Egipto · Ciudades" : "🇪🇬 Egypt · Cities",
        icon: "🏛️",
        prompt: isEs ? `¿Cuál es la ciudad principal de ${rg.es}?` : `What is the main city of ${rg.en}?`,
        lat: rg.lat, lon: rg.lon,
        correctLabel: rg.capEs,
        options: [rg.capEs, ...others.map(o => o.capEs)].sort(() => Math.random() - 0.5),
        funFact: isEs ? rg.factEs : rg.factEn
      });
    });

    EGYPT_DATA.landmarks.forEach(lm => {
      const others = EGYPT_DATA.regions.filter(o => o.es !== lm.regionEs).sort(() => Math.random() - 0.5).slice(0, 3);
      bank.push({
        isSpecial: true,
        specialType: "egypt",
        topic: isEs ? "🗿 Egipto · Maravillas y Templos" : "🇪🇬 Egypt · Wonders & Temples",
        icon: "🏜️",
        prompt: isEs ? `¿En qué zona se encuentra "${lm.nameEs}" (${lm.typeEs})?` : `In which area is "${lm.nameEn}" located?`,
        lat: lm.lat, lon: lm.lon,
        correctLabel: lm.regionEs,
        options: [lm.regionEs, ...others.map(o => o.es)].sort(() => Math.random() - 0.5),
        funFact: isEs ? lm.factEs : lm.factEn
      });
    });

    EGYPT_DATA.rivers.forEach(rv => {
      const others = ["Mar Rojo", "Océano Índico", "Lago Victoria"];
      bank.push({
        isSpecial: true,
        specialType: "egypt",
        topic: isEs ? "🌊 Egipto · El Río Nilo" : "🇪🇬 Egypt · The Nile",
        icon: "🌊",
        prompt: isEs ? `¿Dónde desemboca el río ${rv.nameEs} (${rv.length} km)?` : `Where does the ${rv.nameEn} flow into?`,
        lat: rv.lat, lon: rv.lon, riverPath: rv.path,
        correctLabel: rv.mouthEs,
        options: [rv.mouthEs, ...others].sort(() => Math.random() - 0.5),
        funFact: isEs ? rv.factEs : rv.factEn
      });
    });

    return bank.sort(() => Math.random() - 0.5).slice(0, count);
  },

  startSpecialSelect() {
    const sel = document.getElementById("specialSelect");
    const mode = sel && sel.value ? sel.value : "spain";
    this.start(mode);
  },

  start(overrideMode) {
    const mode = overrideMode || this.selectedMode;
    this.selectedMode = mode;
    const p = App.getActive();
    let pool = App.getCatalog();
    if (mode === "spain") {
      this.queue = this.buildSpainQuestions(App.state.questionsPerRound || 8);
    } else if (mode === "azores") {
      this.queue = this.buildAzoresQuestions(App.state.questionsPerRound || 8);
    } else if (mode === "usa") {
      this.queue = this.buildUsaQuestions(App.state.questionsPerRound || 8);
    } else if (mode === "canada") {
      this.queue = this.buildCanadaQuestions(App.state.questionsPerRound || 8);
    } else if (mode === "italy") {
      this.queue = this.buildItalyQuestions(App.state.questionsPerRound || 8);
    } else if (mode === "japan") {
      this.queue = this.buildJapanQuestions(App.state.questionsPerRound || 8);
    } else if (mode === "egypt") {
      this.queue = this.buildEgyptQuestions(App.state.questionsPerRound || 8);
    } else {
      if (mode === "review" && (p.mistakes || []).length) {
        pool = COUNTRIES.filter(c => p.mistakes.includes(c.iso));
      }
      this.queue = [...pool].sort(() => Math.random() - 0.5).slice(0, App.state.questionsPerRound || 8);
    }
    this.idx = 0;
    this.lives = 3;
    this.scoreCount = 0;
    this.inProgress = true;
    this.isDuel = false;
    this.turnDuelData = null;
    this.activeTournamentId = null;
    AudioEngine.setModeTrack(mode);
    this.showQuizUI();
  },

  showQuizUI() {
    document.getElementById("homeView").style.display = "none";
    document.getElementById("duelResultView").style.display = "none";
    document.getElementById("quizView").style.display = "block";
    this.renderQuestion();
  },

  quit() {
    clearTimeout(this.autoNextTimer);
    this.inProgress = false;
    this.isDuel = false;
    this.turnDuelData = null;
    this.activeTournamentId = null;
    document.getElementById("quizView").style.display = "none";
    document.getElementById("duelResultView").style.display = "none";
    document.getElementById("homeView").style.display = "block";
    AudioEngine.setModeTrack("main");
    App.updateStatsDrawer();
    App.renderFamilySection();
  },

  renderSpecialMapSvg(item) {
    const w = 340, h = 195;
    if (item.specialType === "azores") {
      // Stylized Atlantic map centered on the 9 Azores islands with pulsing pin
      if (!window.d3) {
        return `<div class="spain-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">🇵🇹 ${item.lat.toFixed(2)}°, ${item.lon.toFixed(2)}°</div>`;
      }
      const proj = d3.geoMercator().center([-28.2, 38.4]).scale(1900).translate([w / 2, h / 2]);
      const islDots = (typeof AZORES_DATA !== "undefined" ? AZORES_DATA.islands : []).map(isl => {
        const pt = proj([isl.lon, isl.lat]);
        if (!pt) return "";
        return `<ellipse cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" rx="${isl.id === "SMG" ? 13 : isl.id === "COR" ? 5 : 8}" ry="${isl.id === "SMG" ? 6 : 5}" fill="#4ade80" stroke="#14532d" stroke-width="1.2" />`;
      }).join("");
      const targetPt = proj([item.lon, item.lat]) || [w / 2, h / 2];
      return `<div class="spain-map-box">
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
          <rect width="${w}" height="${h}" fill="#93c5fd" />
          ${islDots}
          <circle class="locate-pin-pulse" cx="${targetPt[0].toFixed(1)}" cy="${targetPt[1].toFixed(1)}" r="10" fill="#ef4444" />
          <circle cx="${targetPt[0].toFixed(1)}" cy="${targetPt[1].toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6" />
        </svg>
      </div>`;
    }
    if (item.specialType === "canada") {
      if (!App.worldFeatures.length || !window.d3) {
        return `<div class="spain-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">🇨🇦 ${item.lat.toFixed(1)}°, ${item.lon.toFixed(1)}°</div>`;
      }
      const proj = d3.geoMercator().center([-96, 61]).scale(190).translate([w / 2, h / 2]);
      const path = d3.geoPath().projection(proj);
      const landPaths = App.worldFeatures
        .filter(f => ["124", "840", "304"].includes(String(f.id).padStart(3, "0")))
        .map(f => {
          const isCan = String(f.id).padStart(3, "0") === "124";
          return `<path d="${path(f) || ""}" fill="${isCan ? "#fde68a" : "#e2e8f0"}" stroke="${isCan ? "#b45309" : "#94a3b8"}" stroke-width="${isCan ? 1.2 : 0.6}" />`;
        }).join("");
      let overlay = "";
      if (Array.isArray(item.riverPath) && item.riverPath.length >= 2) {
        const pts = item.riverPath.map(([lat, lon]) => proj([lon, lat])).filter(Boolean);
        if (pts.length >= 2) {
          const dStr = "M " + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ");
          overlay += `<path d="${dStr}" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" />`;
          overlay += `<path class="river-glow" d="${dStr}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      }
      const pt = proj([item.lon, item.lat]);
      if (pt) {
        overlay += `<circle class="locate-pin-pulse" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="9" fill="#ef4444" />`;
        overlay += `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6" />`;
      }
      return `<div class="spain-map-box">
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
          <rect width="${w}" height="${h}" fill="#bfdbfe" />
          ${landPaths}
          ${overlay}
        </svg>
      </div>`;
    }
    if (item.specialType === "italy") {
      if (!App.worldFeatures.length || !window.d3) {
        return `<div class="spain-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">🇮🇹 ${item.lat.toFixed(1)}°, ${item.lon.toFixed(1)}°</div>`;
      }
      const proj = d3.geoMercator().center([12.5, 42.2]).scale(1050).translate([w / 2, h / 2]);
      const path = d3.geoPath().projection(proj);
      const landPaths = App.worldFeatures
        .filter(f => ["380", "250", "756", "040", "705", "191"].includes(String(f.id).padStart(3, "0")))
        .map(f => {
          const isIta = String(f.id).padStart(3, "0") === "380";
          return `<path d="${path(f) || ""}" fill="${isIta ? "#fde68a" : "#e2e8f0"}" stroke="${isIta ? "#b45309" : "#94a3b8"}" stroke-width="${isIta ? 1.2 : 0.6}" />`;
        }).join("");
      let overlay = "";
      if (Array.isArray(item.riverPath) && item.riverPath.length >= 2) {
        const pts = item.riverPath.map(([lat, lon]) => proj([lon, lat])).filter(Boolean);
        if (pts.length >= 2) {
          const dStr = "M " + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ");
          overlay += `<path d="${dStr}" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" />`;
          overlay += `<path class="river-glow" d="${dStr}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      }
      const pt = proj([item.lon, item.lat]);
      if (pt) {
        overlay += `<circle class="locate-pin-pulse" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="9" fill="#ef4444" />`;
        overlay += `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6" />`;
      }
      return `<div class="spain-map-box">
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
          <rect width="${w}" height="${h}" fill="#bfdbfe" />
          ${landPaths}
          ${overlay}
        </svg>
      </div>`;
    }
    if (item.specialType === "japan") {
      if (!App.worldFeatures.length || !window.d3) {
        return `<div class="spain-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">🇯🇵 ${item.lat.toFixed(1)}°, ${item.lon.toFixed(1)}°</div>`;
      }
      const proj = d3.geoMercator().center([137.0, 36.2]).scale(620).translate([w / 2, h / 2]);
      const path = d3.geoPath().projection(proj);
      const landPaths = App.worldFeatures
        .filter(f => ["392", "410", "408", "156", "643"].includes(String(f.id).padStart(3, "0")))
        .map(f => {
          const isJpn = String(f.id).padStart(3, "0") === "392";
          return `<path d="${path(f) || ""}" fill="${isJpn ? "#fde68a" : "#e2e8f0"}" stroke="${isJpn ? "#b45309" : "#94a3b8"}" stroke-width="${isJpn ? 1.2 : 0.6}" />`;
        }).join("");
      let overlay = "";
      if (Array.isArray(item.riverPath) && item.riverPath.length >= 2) {
        const pts = item.riverPath.map(([lat, lon]) => proj([lon, lat])).filter(Boolean);
        if (pts.length >= 2) {
          const dStr = "M " + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ");
          overlay += `<path d="${dStr}" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" />`;
          overlay += `<path class="river-glow" d="${dStr}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      }
      const pt = proj([item.lon, item.lat]);
      if (pt) {
        overlay += `<circle class="locate-pin-pulse" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="9" fill="#ef4444" />`;
        overlay += `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6" />`;
      }
      return `<div class="spain-map-box">
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
          <rect width="${w}" height="${h}" fill="#bfdbfe" />
          ${landPaths}
          ${overlay}
        </svg>
      </div>`;
    }
    if (item.specialType === "egypt") {
      if (!App.worldFeatures.length || !window.d3) {
        return `<div class="spain-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">🇪🇬 ${item.lat.toFixed(1)}°, ${item.lon.toFixed(1)}°</div>`;
      }
      const proj = d3.geoMercator().center([30.8, 26.8]).scale(780).translate([w / 2, h / 2]);
      const path = d3.geoPath().projection(proj);
      const landPaths = App.worldFeatures
        .filter(f => ["818", "434", "729", "376", "400", "682", "275"].includes(String(f.id).padStart(3, "0")))
        .map(f => {
          const isEgy = String(f.id).padStart(3, "0") === "818";
          return `<path d="${path(f) || ""}" fill="${isEgy ? "#fde68a" : "#e2e8f0"}" stroke="${isEgy ? "#b45309" : "#94a3b8"}" stroke-width="${isEgy ? 1.2 : 0.6}" />`;
        }).join("");
      let overlay = "";
      if (Array.isArray(item.riverPath) && item.riverPath.length >= 2) {
        const pts = item.riverPath.map(([lat, lon]) => proj([lon, lat])).filter(Boolean);
        if (pts.length >= 2) {
          const dStr = "M " + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ");
          overlay += `<path d="${dStr}" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" />`;
          overlay += `<path class="river-glow" d="${dStr}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      }
      const pt = proj([item.lon, item.lat]);
      if (pt) {
        overlay += `<circle class="locate-pin-pulse" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="9" fill="#ef4444" />`;
        overlay += `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6" />`;
      }
      return `<div class="spain-map-box">
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
          <rect width="${w}" height="${h}" fill="#bfdbfe" />
          ${landPaths}
          ${overlay}
        </svg>
      </div>`;
    }
    if (item.specialType === "usa") {
      if (!App.worldFeatures.length || !window.d3) {
        return `<div class="spain-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">🇺🇸 ${item.lat.toFixed(1)}°, ${item.lon.toFixed(1)}°</div>`;
      }
      const proj = d3.geoMercator().center([-98, 39]).scale(300).translate([w / 2, h / 2]);
      const path = d3.geoPath().projection(proj);
      const landPaths = App.worldFeatures
        .filter(f => ["840", "124", "484"].includes(String(f.id).padStart(3, "0")))
        .map(f => {
          const isUsa = String(f.id).padStart(3, "0") === "840";
          return `<path d="${path(f) || ""}" fill="${isUsa ? "#fde68a" : "#e2e8f0"}" stroke="${isUsa ? "#b45309" : "#94a3b8"}" stroke-width="${isUsa ? 1.2 : 0.6}" />`;
        }).join("");
      let overlay = "";
      if (Array.isArray(item.riverPath) && item.riverPath.length >= 2) {
        const pts = item.riverPath.map(([lat, lon]) => proj([lon, lat])).filter(Boolean);
        if (pts.length >= 2) {
          const dStr = "M " + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ");
          overlay += `<path d="${dStr}" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" />`;
          overlay += `<path class="river-glow" d="${dStr}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
        }
      }
      const pt = proj([item.lon, item.lat]);
      if (pt) {
        overlay += `<circle class="locate-pin-pulse" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="9" fill="#ef4444" />`;
        overlay += `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6" />`;
      }
      return `<div class="spain-map-box">
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
          <rect width="${w}" height="${h}" fill="#bfdbfe" />
          ${landPaths}
          ${overlay}
        </svg>
      </div>`;
    }
    return this.renderSpainMapSvg(item);
  },

  renderSpainMapSvg(item) {
    const w = 340, h = 195;
    if (!App.worldFeatures.length || !window.d3) {
      return `<div class="spain-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">🇪🇸 ${item.icon} ${item.lat ? item.lat.toFixed(1) + "°, " + item.lon.toFixed(1) + "°" : ""}</div>`;
    }
    const isCanary = item.lat && item.lat < 32;
    const proj = isCanary
      ? d3.geoMercator().center([-15.7, 28.3]).scale(1900).translate([w / 2, h / 2])
      : d3.geoMercator().center([-3.5, 40.1]).scale(1120).translate([w / 2, h / 2]);
    const path = d3.geoPath().projection(proj);

    const neighbors = ["724", "620", "250", "504", "012", "020"];
    const landPaths = App.worldFeatures
      .filter(f => neighbors.includes(String(f.id).padStart(3, "0")))
      .map(f => {
        const isEsp = String(f.id).padStart(3, "0") === "724";
        const d = path(f) || "";
        return `<path d="${d}" fill="${isEsp ? "#fde68a" : "#e2e8f0"}" stroke="${isEsp ? "#b45309" : "#94a3b8"}" stroke-width="${isEsp ? 1.2 : 0.6}" />`;
      }).join("");

    let overlayHtml = "";
    if (Array.isArray(item.riverPath) && item.riverPath.length >= 2) {
      const pts = item.riverPath.map(([lat, lon]) => proj([lon, lat])).filter(Boolean);
      if (pts.length >= 2) {
        const dStr = "M " + pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ");
        overlayHtml += `<path d="${dStr}" fill="none" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.35" />`;
        overlayHtml += `<path class="river-glow" d="${dStr}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />`;
      }
    }

    if (typeof item.lat === "number" && typeof item.lon === "number") {
      const pt = proj([item.lon, item.lat]);
      if (pt) {
        overlayHtml += `<circle class="locate-pin-pulse" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="9" fill="#ef4444" />`;
        overlayHtml += `<circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.6" />`;
      }
    }

    return `<div class="spain-map-box">
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
        <rect width="${w}" height="${h}" fill="#bfdbfe" />
        ${landPaths}
        ${overlayHtml}
      </svg>
    </div>`;
  },

  renderLocateMapSvg(country) {
    const rawFeat = App.worldFeatures.find(f => String(f.id).padStart(3, "0") === country.num);
    if (!App.worldFeatures.length || !window.d3) {
      return `<div class="locate-map-box" style="display:flex;align-items:center;justify-content:center;font-weight:900;color:#1e3a8a;">📍 ${country.lat.toFixed(1)}°, ${country.lon.toFixed(1)}°</div>`;
    }
    const w = 360, h = 185;
    const proj = d3.geoNaturalEarth1().scale(72).translate([w / 2, h / 2 + 8]);
    const path = d3.geoPath().projection(proj);
    const pt = proj([country.lon, country.lat]) || [w / 2, h / 2];

    const pathsHtml = App.worldFeatures.map(f => {
      const numId = String(f.id).padStart(3, "0");
      const isTarget = numId === country.num || (country.iso === "DNK" && numId === "304");
      const fill = isTarget ? "#e06d3b" : "#cbd5e1";
      const stroke = isTarget ? "#7c2d12" : "#94a3b8";
      const sw = isTarget ? 1.2 : 0.4;
      const d = path(f) || "";
      return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />`;
    }).join("");

    return `<div class="locate-map-box">
      <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">
        <rect width="${w}" height="${h}" fill="#dbeafe" />
        ${pathsHtml}
        <circle class="locate-pin-pulse" cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="8" fill="#ef4444" />
        <circle cx="${pt[0].toFixed(1)}" cy="${pt[1].toFixed(1)}" r="3.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.3" />
      </svg>
    </div>`;
  },

  renderSilhouetteSvg(country) {
    const rawFeat = App.worldFeatures.find(f => String(f.id).padStart(3, "0") === country.num);
    const feat = Explore.getPrimaryPolygonFeature(rawFeat, country);
    if (!feat || !window.d3) {
      return `<div style="color:#facc15; font-weight:900;">${country.lat.toFixed(1)}°, ${country.lon.toFixed(1)}°</div>`;
    }
    const proj = d3.geoMercator().fitExtent([[14, 14], [176, 146]], feat);
    const d = d3.geoPath().projection(proj)(feat);
    return `<svg viewBox="0 0 190 160" width="176" height="148">
      <path d="${d}" fill="#facc15" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round" />
    </svg>`;
  },

  renderQuestion() {
    clearTimeout(this.autoNextTimer);
    const fbBox = document.getElementById("quizFeedbackBox");
    if (fbBox) fbBox.style.display = "none";

    if (this.selectedMode === "survival" && this.lives <= 0) {
      AudioEngine.playTone(false);
      GeoBit.quizSay("💔 ¡Nos hemos quedado sin corazones! Repasemos y volvamos a intentarlo.", "sad");
      setTimeout(() => this.quit(), 1800);
      return;
    }

    if (this.idx >= this.queue.length) {
      this.finishRound();
      return;
    }

    this.locked = false;
    const current = this.queue[this.idx];
    const lang = App.state.lang;
    const p = App.getActive();

    if (current && (current.isSpain || current.isSpecial)) {
      document.getElementById("quizProgress").textContent = `${this.idx + 1} / ${this.queue.length}`;
      document.getElementById("quizProgressFill").style.width = `${Math.round((this.idx / Math.max(1, this.queue.length)) * 100)}%`;
      document.getElementById("quizLives").textContent = current.specialType === "azores" ? "🇵🇹" : current.specialType === "usa" ? "🇺🇸" : current.specialType === "canada" ? "🇨🇦" : current.specialType === "italy" ? "🇮🇹" : current.specialType === "japan" ? "🇯🇵" : current.specialType === "egypt" ? "🇪🇬" : "🇪🇸";
      const comboEl = document.getElementById("quizComboBadge");
      if (comboEl) {
        comboEl.style.display = p.streak >= 2 ? "inline-block" : "none";
        comboEl.textContent = `🔥 x${p.streak}`;
      }
      const media = document.getElementById("quizMedia");
      media.innerHTML = `<div><span class="spain-topic-pill">${escapeHtml(current.topic)}</span>${this.renderSpecialMapSvg(current)}</div>`;
      document.getElementById("quizPrompt").textContent = current.prompt;
      GeoBit.quizSay(lang === "es" ? "¡Expedición especial! Fíjate bien en el mapa y las pistas." : "Special expedition! Look closely at the map and clues.");
      document.getElementById("quizOptions").innerHTML = current.options.map(optLabel =>
        `<button class="opt-btn" data-label="${escapeHtml(optLabel)}" onclick="Game.answerSpain('${escapeHtml(optLabel).replace(/'/g, "\'")}', this)">${escapeHtml(optLabel)}</button>`
      ).join("");
      return;
    }

    const mode = (this.isDuel || this.selectedMode === "classic")
      ? ["flags", "capitals", "silhouette", "locate"][this.idx % 4]
      : this.selectedMode;

    document.getElementById("quizProgress").textContent = `${this.idx + 1} / ${this.queue.length}`;
    document.getElementById("quizProgressFill").style.width = `${Math.round((this.idx / Math.max(1, this.queue.length)) * 100)}%`;
    document.getElementById("quizLives").textContent = this.selectedMode === "survival" ? "❤️".repeat(Math.max(0, this.lives)) : "⭐";

    const comboEl = document.getElementById("quizComboBadge");
    if (comboEl) {
      comboEl.style.display = p.streak >= 2 ? "inline-block" : "none";
      comboEl.textContent = `🔥 x${p.streak}`;
    }

    const media = document.getElementById("quizMedia");
    const prompt = document.getElementById("quizPrompt");
    let askCapitals = false;

    if (mode === "flags") {
      media.innerHTML = `<div>${flagImgHtml(current.iso, "lg", current[lang])}</div>`;
      prompt.textContent = lang === "es" ? "¿A qué país pertenece esta bandera?" : "Which country has this flag?";
      GeoBit.quizSay(lang === "es" ? "Observa bien los colores y símbolos de esta bandera..." : "Look closely at the colors and symbols on this flag...");
    } else if (mode === "silhouette") {
      media.innerHTML = `<div class="silhouette-box">${this.renderSilhouetteSvg(current)}</div>`;
      prompt.textContent = lang === "es" ? "¿Qué país tiene esta silueta?" : "Which country matches this silhouette?";
      GeoBit.quizSay(lang === "es" ? "¿Reconoces este contorno en el mapa mundial?" : "Do you recognize this outline on the world map?");
    } else if (mode === "locate") {
      media.innerHTML = this.renderLocateMapSvg(current);
      prompt.textContent = lang === "es" ? "¿Qué país está señalado en el mapa?" : "Which country is highlighted on the map?";
      GeoBit.quizSay(lang === "es" ? "Fíjate en el continente y la chincheta roja pulsante." : "Look at the continent and the pulsing red pin.");
    } else {
      media.innerHTML = `<div>${flagImgHtml(current.iso, "lg", current[lang])}</div>`;
      prompt.textContent = lang === "es" ? `¿Cuál es la capital de ${current.es}?` : `What is the capital of ${current.en}?`;
      askCapitals = true;
      GeoBit.quizSay(lang === "es" ? `Piensa en la capital de ${current.es}...` : `Think about the capital of ${current.en}...`);
    }

    const distractors = App.getCatalog()
      .filter(c => c.iso !== current.iso)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [current, ...distractors].sort(() => Math.random() - 0.5);

    document.getElementById("quizOptions").innerHTML = options.map(opt => {
      const label = askCapitals ? (lang === "es" ? opt.capEs : opt.capEn) : opt[lang];
      return `<button class="opt-btn" data-iso="${opt.iso}" onclick="Game.answer('${opt.iso}', this)">${label}</button>`;
    }).join("");
  },


  answerSpain(chosenLabel, btn) {
    if (this.locked) return;
    this.locked = true;
    const current = this.queue[this.idx];
    const p = App.getActive();
    const lang = App.state.lang;
    const ok = chosenLabel === current.correctLabel;

    document.querySelectorAll("#quizOptions .opt-btn").forEach(b => {
      if (b.getAttribute("data-label") === current.correctLabel) b.classList.add("correct");
    });

    const fbBox = document.getElementById("quizFeedbackBox");
    const fbTitle = document.getElementById("quizFeedback");
    const fbFact = document.getElementById("quizFunFact");
    fbBox.style.display = "block";
    fbFact.textContent = `💡 ${current.funFact}`;

    if (ok) {
      const xpGain = App.state.xpPerHit || 15;
      this.scoreCount += 1;
      p.xp += xpGain;
      p.streak += 1;
      p.spainHits = (p.spainHits || 0) + 1;
      p.bestStreak = Math.max(p.bestStreak || 0, p.streak);
      GeoBitFaces.react(true);
      AudioEngine.playScoreSound(p.streak);
      FX.spawnXpFloat(`+${xpGain} XP${p.streak >= 2 ? ` · 🔥x${p.streak}` : ""}`);
      fbTitle.textContent = lang === "es" ? `✅ ¡Correcto! +${xpGain} XP` : `✅ Correct! +${xpGain} XP`;
      GeoBit.quizSay(lang === "es" ? "¡Olé! Mira este dato sobre la geografía de España:" : "Awesome! Check out this Spain geography fact:", "joy");
      this.autoNextTimer = setTimeout(() => this.nextQuestion(), 2200);
    } else {
      btn.classList.add("wrong");
      GeoBitFaces.react(false);
      AudioEngine.playTone(false);
      p.streak = 0;
      fbTitle.textContent = lang === "es"
        ? `❌ La respuesta correcta era: ${current.correctLabel}`
        : `❌ The correct answer was: ${current.correctLabel}`;
      GeoBit.quizSay(lang === "es" ? "Toma nota para la próxima parada de la ruta." : "Take note for the next stop on the route.", "sad");
      this.autoNextTimer = setTimeout(() => this.nextQuestion(), 4500);
    }

    Storage.save(App.state);
    App.renderFamilySection();
  },

  answer(chosenIso, btn) {
    if (this.locked) return;
    this.locked = true;
    const current = this.queue[this.idx];
    const p = App.getActive();
    const lang = App.state.lang;
    const ok = chosenIso === current.iso;
    const funFact = getCountryFunFact(current, lang);

    // Resaltar siempre la opción correcta en verde
    document.querySelectorAll("#quizOptions .opt-btn").forEach(b => {
      if (b.getAttribute("data-iso") === current.iso) b.classList.add("correct");
    });

    const fbBox = document.getElementById("quizFeedbackBox");
    const fbTitle = document.getElementById("quizFeedback");
    const fbFact = document.getElementById("quizFunFact");
    fbBox.style.display = "block";
    fbFact.textContent = `💡 ${funFact}`;

    if (ok) {
      const xpGain = App.state.xpPerHit || 15;
      this.scoreCount += 1;
      p.xp += xpGain;
      p.streak += 1;
      p.bestStreak = Math.max(p.bestStreak || 0, p.streak);
      p.mistakes = (p.mistakes || []).filter(x => x !== current.iso);

      GeoBitFaces.react(true);
      AudioEngine.playScoreSound(p.streak);
      FX.spawnXpFloat(`+${xpGain} XP${p.streak >= 2 ? ` · 🔥x${p.streak}` : ""}`);
      fbTitle.textContent = lang === "es" ? `✅ ¡Correcto! +${xpGain} XP` : `✅ Correct! +${xpGain} XP`;
      GeoBit.quizSay(lang === "es" ? "¡Brillante! Mira este dato curioso sobre el país:" : "Brilliant! Check out this fun fact:", "joy");

      // Si acertó, avanzar automáticamente en 2.1s o al pulsar Siguiente
      this.autoNextTimer = setTimeout(() => this.nextQuestion(), 2100);
    } else {
      btn.classList.add("wrong");
      GeoBitFaces.react(false);
      AudioEngine.playTone(false);
      p.streak = 0;
      if (this.selectedMode === "survival") this.lives--;
      p.mistakes = Array.from(new Set([...(p.mistakes || []), current.iso]));

      const correctAnswerText = `${current[lang]} (${lang === "es" ? current.capEs : current.capEn})`;
      fbTitle.textContent = lang === "es"
        ? `❌ La respuesta correcta era: ${correctAnswerText}`
        : `❌ The correct answer was: ${correctAnswerText}`;
      GeoBit.quizSay(lang === "es" ? "¡Casi! Léelo con calma para recordarlo la próxima vez." : "So close! Take a moment to read it for next time.", "sad");

      // Si falló, dar 4.5 segundos completos para leer bien la respuesta correcta y el dato curioso
      this.autoNextTimer = setTimeout(() => this.nextQuestion(), 4500);
    }

    Storage.save(App.state);
    App.renderFamilySection();
  },

  nextQuestion() {
    clearTimeout(this.autoNextTimer);
    this.idx++;
    this.renderQuestion();
  },

  finishRound() {
    AudioEngine.playFanfare();
    document.getElementById("quizProgressFill").style.width = "100%";
    if (this.scoreCount > 0) FX.burstConfetti();
    const p = App.getActive();

    // Si es un torneo, sumar puntos al jugador o a su equipo
    if (this.activeTournamentId) {
      const tr = App.state.tournaments.find(t => t.id === this.activeTournamentId);
      if (tr) {
        const pts = this.scoreCount * 10;
        if (p.name in tr.scores) tr.scores[p.name] += pts;
        else {
          const myTeam = App.state.teams.find(tm => (tm.memberIds || []).includes(p.id));
          if (myTeam && myTeam.name in tr.scores) tr.scores[myTeam.name] += pts;
          else tr.scores[p.name] = (tr.scores[p.name] || 0) + pts;
        }
        App.logHistory(p, `Sumó ${pts} pts en torneo "${tr.name}"`);
        Storage.save(App.state);
      }
      this.quit();
      return;
    }

    // Duelo local por turnos entre 2 usuarios
    if (this.turnDuelData) {
      const td = this.turnDuelData;
      document.getElementById("quizView").style.display = "none";
      document.getElementById("duelResultView").style.display = "block";
      const turnBtn = document.getElementById("duelTurnBtn");

      if (td.turn === 1) {
        td.p1Score = this.scoreCount;
        document.getElementById("duelResultScore").textContent = `${td.player1.name}: ${td.p1Score} / ${td.pool.length}`;
        document.getElementById("duelResultDetail").textContent = `Pasa el dispositivo a ${td.player2.name} para jugar su turno con los mismos 5 países.`;
        turnBtn.style.display = "inline-flex";
        turnBtn.textContent = `🎮 Jugar turno de ${td.player2.name}`;
      } else {
        td.p2Score = this.scoreCount;
        turnBtn.style.display = "none";
        let winnerText = "🤝 ¡Empate técnico!";
        if (td.p1Score > td.p2Score) {
          winnerText = `🏆 ¡Gana ${td.player1.name}!`;
          td.player1.duelWins = (td.player1.duelWins || 0) + 1;
          App.logHistory(td.player1, `Ganó duelo contra ${td.player2.name} (${td.p1Score}-${td.p2Score})`);
        } else if (td.p2Score > td.p1Score) {
          winnerText = `🏆 ¡Gana ${td.player2.name}!`;
          td.player2.duelWins = (td.player2.duelWins || 0) + 1;
          App.logHistory(td.player2, `Ganó duelo contra ${td.player1.name} (${td.p2Score}-${td.p1Score})`);
        }
        document.getElementById("duelResultScore").textContent = `${td.player1.name} (${td.p1Score}) vs ${td.player2.name} (${td.p2Score})`;
        document.getElementById("duelResultDetail").textContent = winnerText;
        Storage.save(App.state);
      }
      return;
    }

    if (this.isDuel) {
      document.getElementById("quizView").style.display = "none";
      document.getElementById("duelResultView").style.display = "block";
      document.getElementById("duelTurnBtn").style.display = "none";
      document.getElementById("duelResultScore").textContent = `${p.name}: ${this.scoreCount} / ${this.queue.length}`;
      document.getElementById("duelResultDetail").textContent = this.challengerName
        ? `Reto lanzado por ${this.challengerName}. ¡Comparte tu puntuación!`
        : "¡Ronda de duelo completada!";
      return;
    }

    App.logHistory(p, `Completó ronda (${this.scoreCount}/${this.queue.length} aciertos)`);
    Storage.save(App.state);
    this.quit();
  },

  shareDuelResult() {
    const p = App.getActive();
    const msg = `⚔️ Duelo TerraQuest: ${p.name} ha logrado ${this.scoreCount}/${this.queue.length} aciertos.`;
    if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(() => {});
    alert(msg);
  },

  rematchDuel() {
    if (this.turnDuelData) {
      this.startTurnDuel(this.turnDuelData.pool, this.turnDuelData.player1, this.turnDuelData.player2);
    } else if (this.queue.length) {
      this.startCustomQueue(this.queue, true, this.challengerName);
    } else {
      this.quit();
    }
  }
};

/* ==========================================================================
   EFECTOS VISUALES (XP FLOTANTE Y CONFETI)
   ========================================================================== */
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
    const pieces = Array.from({ length: 60 }, () => ({
      x: w * 0.5 + (Math.random() - 0.5) * 140,
      y: h * 0.36,
      vx: (Math.random() - 0.5) * 10,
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

/* ==========================================================================
   INTERFAZ Y MODALES (TEMAS, TRAYECTORIA, PERFILES, TORNEOS, ADMIN, TUTORIAL ?)
   ========================================================================== */
const UI = {
  chosenAvatar: "c1",
  tutStep: 0,

  showTab(tab) {
    document.querySelectorAll(".tab-panel").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(el => el.classList.remove("active"));
    document.getElementById(`tab-${tab}`).classList.add("active");
    document.getElementById(`nav-${tab}`).classList.add("active");
    if (tab === "play") Globe3D.resize();
    if (tab === "explore") Explore.redraw();
    if (tab === "family") App.renderFamilySection();
  },

  closeModal(id) {
    document.getElementById(id).classList.remove("open");
  },

  openThemeModal() {
    this.renderThemeGrid();
    document.getElementById("themeModal").classList.add("open");
  },

  renderThemeGrid() {
    const grid = document.getElementById("themeSelectorGrid");
    if (!grid) return;
    grid.innerHTML = THEMES.map(t => `
      <div class="theme-card-opt ${App.state.theme === t.id ? "active" : ""}" onclick="App.setTheme('${t.id}')">
        <div style="font-size:0.95rem; margin-bottom:3px;">${t.name}</div>
        <div style="font-size:0.72rem; opacity:0.85; font-weight:600;">${t.desc}</div>
      </div>
    `).join("");
  },

  inspectBadge(badgeId) {
    const p = App.getActive();
    const isEs = App.state.lang === "es";
    const b = BADGE_DEFS.find(item => item.id === badgeId);
    if (!b) return;
    const unlocked = b.check(p);
    const pr = b.prog ? b.prog(p) : { cur: unlocked ? 1 : 0, max: 1 };
    const box = document.getElementById("badgeDetailBox");
    if (!box) return;
    box.style.display = "block";
    box.innerHTML = `
      <div class="feedback-title">${unlocked ? "✅" : "🔒"} ${isEs ? b.es : b.en} (${pr.cur} / ${pr.max})</div>
      <div class="fun-fact-text">
        <strong>${isEs ? "Cómo conseguirla:" : "How to unlock:"}</strong> ${isEs ? b.reqEs : b.reqEn}
      </div>
    `;
  },

  openTrajectoryModal() {
    const p = App.getActive();
    const isEs = App.state.lang === "es";
    const unlockedCount = BADGE_DEFS.filter(b => b.check(p)).length;
    document.getElementById("trajModalTitle").textContent = isEs
      ? `🏅 Trayectoria e Insignias de ${p.name}`
      : `🏅 ${p.name}'s Trajectory & Badges`;
    const pill = document.getElementById("badgesCountPill");
    if (pill) pill.textContent = `${unlockedCount} / ${BADGE_DEFS.length}`;
    const detailBox = document.getElementById("badgeDetailBox");
    if (detailBox) detailBox.style.display = "none";

    document.getElementById("badgesGrid").innerHTML = BADGE_DEFS.map(b => {
      const unlocked = b.check(p);
      const pr = b.prog ? b.prog(p) : { cur: unlocked ? 1 : 0, max: 1 };
      const pct = Math.min(100, Math.round((pr.cur / Math.max(1, pr.max)) * 100));
      if (unlocked) {
        return `
          <div class="badge-slot unlocked" onclick="UI.inspectBadge('${b.id}')">
            <div class="clay-badge-img ${b.sprite}"></div>
            <div>${isEs ? b.es : b.en}</div>
            <div class="badge-req-hint" style="color:var(--accent);">✓ Conseguida</div>
          </div>
        `;
      }
      return `
        <div class="badge-slot locked" onclick="UI.inspectBadge('${b.id}')">
          <div class="badge-placeholder-box">
            <div class="clay-badge-img ${b.sprite}"></div>
            <span class="badge-lock-tag">🔒</span>
          </div>
          <div>${isEs ? b.es : b.en}</div>
          <div class="badge-req-hint">${isEs ? b.reqEs : b.reqEn}</div>
          <div class="badge-mini-bar"><div class="badge-mini-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    document.getElementById("framePickerRow").innerHTML = FRAME_DEFS.map(fr => {
      const unlocked = p.xp >= fr.minXp;
      return `
        <button class="mini-btn ${p.frame === fr.id ? "visited-on" : ""}" ${unlocked ? "" : "disabled"}
          onclick="UI.selectFrame('${fr.id}')">
          ${unlocked ? "🖼️" : "🔒"} ${isEs ? fr.es : fr.en} (${fr.minXp} XP)
        </button>
      `;
    }).join("");

    const hist = p.history || [];
    document.getElementById("trajectoryTimeline").innerHTML = hist.length
      ? hist.map(h => `
          <div class="traj-entry">
            <div class="traj-date">${escapeHtml(h.date)}</div>
            <div>${escapeHtml(h.text)}</div>
          </div>
        `).join("")
      : `<div style="font-size:0.8rem; color:var(--muted);">Juega tu primera ronda o visita un país para registrar tu trayectoria.</div>`;

    document.getElementById("trajectoryModal").classList.add("open");
  },

  selectFrame(frameId) {
    const p = App.getActive();
    p.frame = frameId;
    Storage.save(App.state);
    App.syncHeader();
    this.openTrajectoryModal();
  },

  openProfileModal() {
    const active = App.getActive();
    document.getElementById("profileList").innerHTML = App.state.profiles.map(p => {
      const isCurrent = p.id === active.id;
      const isNwaps = p.name.toLowerCase() === "nwaps";
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:8px; border-radius:12px; background:${isCurrent ? "var(--surface-soft)" : "var(--bg)"}; border:1.5px solid var(--border); margin-bottom:6px; gap:6px;">
          <span style="display:inline-flex; align-items:center; gap:7px;">
            ${App.renderAvatarNode(p.avatar, false)}
            <strong>${escapeHtml(p.name)}</strong>
            ${isNwaps ? '<span class="admin-tag">ADMIN</span>' : ""}
            ${p.isKid ? "👶" : ""}
          </span>
          <div style="display:flex; gap:5px;">
            <button class="mini-btn ${isCurrent ? "visited-on" : ""}" onclick="App.switchProfile('${p.id}')">
              ${isCurrent ? "Activo" : "🔒 Entrar"}
            </button>
            ${!isNwaps && App.state.profiles.length > 1 ? `<button class="mini-btn" style="color:#dc2626;" onclick="App.deleteProfile('${p.id}')">🗑️</button>` : ""}
          </div>
        </div>
      `;
    }).join("");

    document.getElementById("avatarPicker").innerHTML = AVATAR_OPTIONS.map(av => `
      <button type="button" class="av-pick-btn ${this.chosenAvatar === av.id ? "selected" : ""}" title="${av.label}"
        onclick="UI.pickAvatar(this, '${av.id}')">
        ${App.renderAvatarNode(av.id, false)}
      </button>
    `).join("");

    document.getElementById("profileModal").classList.add("open");
  },

  pickAvatar(btn, avId) {
    this.chosenAvatar = avId;
    document.querySelectorAll("#avatarPicker .av-pick-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
  },

  toggleTeamForm() {
    const box = document.getElementById("teamCreateBox");
    const open = box.style.display === "none";
    box.style.display = open ? "block" : "none";
    if (open) {
      document.getElementById("teamMembersCheckboxes").innerHTML = App.state.profiles.map(p => `
        <label style="font-size:0.82rem; display:inline-flex; align-items:center; gap:4px; background:var(--surface); padding:4px 8px; border-radius:8px; border:1px solid var(--border);">
          <input type="checkbox" value="${p.id}" /> ${escapeHtml(p.name)}
        </label>
      `).join("");
    }
  },

  openTournamentModal(editId = "") {
    document.getElementById("editTourneyId").value = editId;
    const existing = editId ? App.state.tournaments.find(t => t.id === editId) : null;
    document.getElementById("tourneyNameInput").value = existing ? existing.name : "";
    document.getElementById("tourneyModeSelect").value = existing ? existing.mode : "classic";
    document.getElementById("tourneyRoundsSelect").value = existing ? String(existing.rounds) : "8";

    const options = [
      ...App.state.profiles.map(p => p.name),
      ...App.state.teams.map(t => t.name)
    ];
    document.getElementById("tourneyParticipantsList").innerHTML = options.map(label => {
      const checked = existing ? (label in (existing.scores || {})) : true;
      return `
        <label style="font-size:0.82rem; display:inline-flex; align-items:center; gap:4px; background:var(--surface-soft); padding:4px 8px; border-radius:8px; border:1px solid var(--border);">
          <input type="checkbox" value="${escapeHtml(label)}" ${checked ? "checked" : ""} /> ${escapeHtml(label)}
        </label>
      `;
    }).join("");

    document.getElementById("tournamentModal").classList.add("open");
  },

  openAdminModal() {
    if (!App.isAdmin()) return;
    document.getElementById("adminDefaultTheme").value = App.state.theme;
    document.getElementById("adminXpPerHit").value = App.state.xpPerHit || 15;
    document.getElementById("adminQuestionsPerRound").value = App.state.questionsPerRound || 8;
    document.getElementById("adminModal").classList.add("open");
  },

  tutSteps: [
    { icon: "🌍", title: "1. Globo 3D y Geo-Bit", body: "Gira el globo con el dedo o toca cualquier país para explorarlo. Pulsa sobre Geo-Bit para recibir pistas y curiosidades." },
    { icon: "🎮", title: "2. Modos y Música por Modo", body: "Cada modo (Clásico, Banderas, Capitales, Siluetas, 3 Vidas) tiene su propia melodía de aventura. Al responder verás siempre un dato curioso." },
    { icon: "📍", title: "3. Pasaporte y Ciudades Reales", body: "En Explorar puedes marcar países visitados (incluida Groenlandia) y escribir ciudades reales para colocar su chincheta exacta." },
    { icon: "🏆", title: "4. Familia, Equipos y Torneos", body: "Compite en el ranking con flechas de subida/bajada, crea equipos, organiza torneos y personaliza el estilo visual de toda la app." }
  ],

  openTutorial() {
    this.tutStep = 0;
    this.renderTutorialStep();
    document.getElementById("tutorialModal").classList.add("open");
  },

  renderTutorialStep() {
    const cur = this.tutSteps[this.tutStep];
    document.getElementById("tutStepBadge").textContent = `Paso ${this.tutStep + 1} de ${this.tutSteps.length}`;
    document.getElementById("tutVisualIcon").textContent = cur.icon;
    document.getElementById("tutTitle").textContent = cur.title;
    document.getElementById("tutBody").textContent = cur.body;
    document.getElementById("tutPrevBtn").style.visibility = this.tutStep === 0 ? "hidden" : "visible";
    document.getElementById("tutNextBtn").textContent = this.tutStep === this.tutSteps.length - 1 ? "¡Listo! 🚀" : "Siguiente →";
    document.getElementById("tutDots").innerHTML = this.tutSteps.map((_, i) =>
      `<span class="tut-dot ${i === this.tutStep ? "active" : ""}"></span>`
    ).join("");
  },

  nextTutorialStep() {
    if (this.tutStep < this.tutSteps.length - 1) {
      this.tutStep++;
      this.renderTutorialStep();
    } else {
      this.closeModal("tutorialModal");
    }
  },

  prevTutorialStep() {
    if (this.tutStep > 0) {
      this.tutStep--;
      this.renderTutorialStep();
    }
  }
};

window.addEventListener("DOMContentLoaded", () => App.init());
