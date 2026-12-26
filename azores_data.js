/* Capítulo Especial: Archipiélago de las Azores (9 islas, grupos, volcanes y maravillas) */
const AZORES_DATA = {
  "islands": [
    {
      "id": "SMG",
      "es": "São Miguel",
      "en": "São Miguel",
      "groupEs": "Grupo Oriental",
      "groupEn": "Eastern Group",
      "capEs": "Ponta Delgada",
      "lat": 37.78,
      "lon": -25.49,
      "factEs": "Es la isla más grande y poblada de las Azores, famosa por Sete Cidades, Furnas y sus plantaciones de té en Gorreana.",
      "factEn": "The largest and most populous island in the Azores, famous for Sete Cidades, Furnas, and the Gorreana tea plantations."
    },
    {
      "id": "SMA",
      "es": "Santa Maria",
      "en": "Santa Maria",
      "groupEs": "Grupo Oriental",
      "groupEn": "Eastern Group",
      "capEs": "Vila do Porto",
      "lat": 36.97,
      "lon": -25.1,
      "factEs": "La isla más meridional y soleada del archipiélago, conocida por sus playas de arena clara y el Barreiro da Faneca.",
      "factEn": "The southernmost and sunniest island in the archipelago, known for its light-sand beaches and Barreiro da Faneca."
    },
    {
      "id": "TER",
      "es": "Terceira",
      "en": "Terceira",
      "groupEs": "Grupo Central",
      "groupEn": "Central Group",
      "capEs": "Angra do Heroísmo",
      "lat": 38.72,
      "lon": -27.22,
      "factEs": "Alberga Angra do Heroísmo, ciudad Patrimonio de la Humanidad por la UNESCO, y el tubo volcánico Algar do Carvão.",
      "factEn": "Home to Angra do Heroísmo, a UNESCO World Heritage city, and the Algar do Carvão volcanic chimney."
    },
    {
      "id": "PIX",
      "es": "Pico",
      "en": "Pico",
      "groupEs": "Grupo Central",
      "groupEn": "Central Group",
      "capEs": "Madalena",
      "lat": 38.47,
      "lon": -28.32,
      "factEs": "En ella se alza el Monte Pico (2.351 m), el pico más alto de todo Portugal, y sus viñedos volcánicos Patrimonio UNESCO.",
      "factEn": "Home to Mount Pico (2,351 m), the highest peak in all of Portugal, and UNESCO-listed volcanic vineyards."
    },
    {
      "id": "FAI",
      "es": "Faial",
      "en": "Faial",
      "groupEs": "Grupo Central",
      "groupEn": "Central Group",
      "capEs": "Horta",
      "lat": 38.58,
      "lon": -28.71,
      "factEs": "Conocida como la 'Isla Azul' por sus hortensias y por el puerto de Horta, parada mítica de veleros transatlánticos.",
      "factEn": "Known as the 'Blue Island' for its hydrangeas and Horta harbor, a legendary stop for transatlantic sailors."
    },
    {
      "id": "SJO",
      "es": "São Jorge",
      "en": "São Jorge",
      "groupEs": "Grupo Central",
      "groupEn": "Central Group",
      "capEs": "Velas",
      "lat": 38.64,
      "lon": -28.05,
      "factEs": "Famosa por sus 'fajãs' (llanuras costeras formadas por lava o derrumbes) y su queso curado con Denominación de Origen.",
      "factEn": "Famous for its 'fajãs' (coastal plains formed by lava or landslides) and its renowned cured cheese."
    },
    {
      "id": "GRA",
      "es": "Graciosa",
      "en": "Graciosa",
      "groupEs": "Grupo Central",
      "groupEn": "Central Group",
      "capEs": "Santa Cruz da Graciosa",
      "lat": 39.05,
      "lon": -28.02,
      "factEs": "La más llana del grupo central, llamada la 'Isla Blanca' y declarada Reserva de la Biosfera por la UNESCO.",
      "factEn": "The flattest island in the central group, nicknamed the 'White Island' and a UNESCO Biosphere Reserve."
    },
    {
      "id": "FLO",
      "es": "Flores",
      "en": "Flores",
      "groupEs": "Grupo Occidental",
      "groupEn": "Western Group",
      "capEs": "Santa Cruz das Flores",
      "lat": 39.45,
      "lon": -31.2,
      "factEs": "Llamada la 'Isla Rosa' por sus azaleas y cascadas espectaculares como Poço da Ribeira do Ferreiro.",
      "factEn": "Called the 'Pink Island' for its azaleas and dramatic waterfalls such as Poço da Ribeira do Ferreiro."
    },
    {
      "id": "COR",
      "es": "Corvo",
      "en": "Corvo",
      "groupEs": "Grupo Occidental",
      "groupEn": "Western Group",
      "capEs": "Vila do Corvo",
      "lat": 39.7,
      "lon": -31.11,
      "factEs": "La isla más pequeña y septentrional de las Azores, dominada por el impresionante cráter del Caldeirão.",
      "factEn": "The smallest and northernmost island of the Azores, dominated by the striking Caldeirão crater."
    }
  ],
  "landmarks": [
    {
      "nameEs": "Lagoa das Sete Cidades",
      "nameEn": "Sete Cidades Lagoon",
      "islandEs": "São Miguel",
      "typeEs": "Lago volcánico",
      "typeEn": "Volcanic lagoon",
      "lat": 37.86,
      "lon": -25.79,
      "factEs": "Dos lagunas gemelas (Azul y Verde) situadas en el interior de una caldera volcánica gigantesca en São Miguel.",
      "factEn": "Twin blue and green lagoons sitting inside a massive volcanic caldera on São Miguel."
    },
    {
      "nameEs": "Monte Pico (2.351 m)",
      "nameEn": "Mount Pico (2,351 m)",
      "islandEs": "Pico",
      "typeEs": "Volcán / Cumbre",
      "typeEn": "Volcano / Summit",
      "lat": 38.47,
      "lon": -28.4,
      "factEs": "Es la montaña más alta de Portugal y ofrece vistas de las islas vecinas de Faial y São Jorge.",
      "factEn": "Portugal's tallest mountain, offering sweeping views of neighboring Faial and São Jorge."
    },
    {
      "nameEs": "Algar do Carvão",
      "nameEn": "Algar do Carvão",
      "islandEs": "Terceira",
      "typeEs": "Chimenea volcánica",
      "typeEn": "Volcanic chimney",
      "lat": 38.73,
      "lon": -27.21,
      "factEs": "Una de las pocas chimeneas volcánicas visitables del mundo, con estalactitas de sílice y una laguna subterránea.",
      "factEn": "One of the few visitable volcanic chimneys on Earth, featuring silica stalactites and an underground lake."
    },
    {
      "nameEs": "Volcán de Capelinhos",
      "nameEn": "Capelinhos Volcano",
      "islandEs": "Faial",
      "typeEs": "Paisaje volcánico",
      "typeEn": "Volcanic landscape",
      "lat": 38.6,
      "lon": -28.83,
      "factEs": "Su erupción entre 1957 y 1958 amplió la superficie de Faial en más de 2 km² con ceniza volcánica.",
      "factEn": "Its 1957–1958 eruption expanded Faial's land area by over 2 km² with volcanic ash."
    },
    {
      "nameEs": "Fajã de Santo Cristo",
      "nameEn": "Fajã de Santo Cristo",
      "islandEs": "São Jorge",
      "typeEs": "Llanura costera (Fajã)",
      "typeEn": "Coastal plain (Fajã)",
      "lat": 38.63,
      "lon": -27.93,
      "factEs": "Solo accesible a pie o en moto, famosa por su laguna salada y sus almejas únicas en el archipiélago.",
      "factEn": "Accessible only on foot or trail bike, famous for its saltwater lagoon and unique clams."
    },
    {
      "nameEs": "Valle de Furnas",
      "nameEn": "Furnas Valley",
      "islandEs": "São Miguel",
      "typeEs": "Fumarolas y termas",
      "typeEn": "Hot springs & fumaroles",
      "lat": 37.77,
      "lon": -25.31,
      "factEs": "Aquí se cocina el famoso 'Cozido das Furnas' enterrado durante horas con el calor geotérmico de la tierra.",
      "factEn": "The traditional 'Cozido das Furnas' stew is slow-cooked underground using natural geothermal heat."
    }
  ],
  "trios": [
    {
      "nameEs": "Grupo Oriental",
      "nameEn": "Eastern Group",
      "islandsEs": "São Miguel y Santa Maria",
      "lat": 37.55,
      "lon": -25.35,
      "factEs": "Son las dos islas más cercanas a la península ibérica y las primeras en poblarse en el siglo XV.",
      "factEn": "The two islands closest to mainland Europe and the first settled in the 15th century."
    },
    {
      "nameEs": "Grupo Central",
      "nameEn": "Central Group",
      "islandsEs": "Terceira, Graciosa, São Jorge, Pico y Faial",
      "lat": 38.6,
      "lon": -27.9,
      "factEs": "Reúne 5 de las 9 islas y es conocido por el llamado 'Triángulo' (Faial, Pico y São Jorge).",
      "factEn": "Groups 5 of the 9 islands and features the famous 'Triangle' (Faial, Pico, and São Jorge)."
    },
    {
      "nameEs": "Grupo Occidental",
      "nameEn": "Western Group",
      "islandsEs": "Flores y Corvo",
      "lat": 39.58,
      "lon": -31.15,
      "factEs": "Geológicamente estas dos islas ya se encuentran sobre la placa tectónica norteamericana.",
      "factEn": "Geologically, these two islands already sit on the North American tectonic plate."
    }
  ]
};
