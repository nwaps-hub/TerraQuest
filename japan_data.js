/* Capítulo Especial: Japón (Islas, Regiones, Capitales, Monumentos y Ríos) */
const JAPAN_DATA = {
  "regions": [
    {
      "id": "TOK",
      "es": "Tokio (Kantō)",
      "en": "Tokyo (Kantō)",
      "capEs": "Tokio",
      "lat": 35.68,
      "lon": 139.65,
      "factEs": "El área metropolitana de Tokio es la más poblada del mundo y mezcla santuarios sintoístas con rascacielos futuristas.",
      "factEn": "Greater Tokyo is the world's most populous metropolitan area, blending Shinto shrines with futuristic skyscrapers."
    },
    {
      "id": "KYO",
      "es": "Kioto (Kansai)",
      "en": "Kyoto (Kansai)",
      "capEs": "Kioto",
      "lat": 35.01,
      "lon": 135.77,
      "factEs": "Antigua capital imperial durante más de mil años; conserva miles de templos, jardines zen y el bosque de bambú de Arashiyama.",
      "factEn": "Japan's imperial capital for over a thousand years, preserving thousands of temples, zen gardens, and bamboo groves."
    },
    {
      "id": "OSA",
      "es": "Osaka (Kansai)",
      "en": "Osaka (Kansai)",
      "capEs": "Osaka",
      "lat": 34.69,
      "lon": 135.5,
      "factEs": "Conocida como la 'cocina de Japón' por su comida callejera (takoyaki, okonomiyaki) y por el impresionante Castillo de Osaka.",
      "factEn": "Known as 'Japan's Kitchen' for its street food and home to the grand Osaka Castle."
    },
    {
      "id": "HOK",
      "es": "Hokkaidō",
      "en": "Hokkaidō",
      "capEs": "Sapporo",
      "lat": 43.06,
      "lon": 141.35,
      "factEs": "La gran isla más septentrional de Japón, famosa por sus paisajes nevados, volcanes, termas (onsen) y campos de lavanda.",
      "factEn": "Japan's northernmost main island, famous for snowy landscapes, volcanoes, hot springs, and lavender fields."
    },
    {
      "id": "KYU",
      "es": "Kyūshū (Fukuoka)",
      "en": "Kyūshū (Fukuoka)",
      "capEs": "Fukuoka",
      "lat": 33.59,
      "lon": 130.4,
      "factEs": "La más meridional de las cuatro islas principales, famosa por sus volcanes activos y el ramen estilo Hakata.",
      "factEn": "The southernmost of Japan's four main islands, known for active volcanoes and Hakata ramen."
    },
    {
      "id": "HIR",
      "es": "Hiroshima (Chūgoku)",
      "en": "Hiroshima (Chūgoku)",
      "capEs": "Hiroshima",
      "lat": 34.39,
      "lon": 132.46,
      "factEs": "Ciudad símbolo de la paz mundial, muy cerca de la isla de Miyajima y su icónico torii flotante en el mar.",
      "factEn": "A global symbol of peace, right next to Miyajima Island and its iconic floating torii gate."
    },
    {
      "id": "OKI",
      "es": "Okinawa",
      "en": "Okinawa",
      "capEs": "Naha",
      "lat": 26.21,
      "lon": 127.68,
      "factEs": "Archipiélago subtropical de playas de coral al sur del país, famoso por la longevidad de sus habitantes.",
      "factEn": "A subtropical archipelago of coral beaches far to the south, renowned for its residents' longevity."
    }
  ],
  "landmarks": [
    {
      "nameEs": "Monte Fuji (3.776 m)",
      "nameEn": "Mount Fuji (3,776 m)",
      "regionEs": "Tokio (Kantō)",
      "typeEs": "Volcán / Cumbre",
      "lat": 35.36,
      "lon": 138.73,
      "factEs": "El pico más alto de Japón (3.776 m), un estratovolcán de simetría casi perfecta y símbolo nacional.",
      "factEn": "Japan's tallest peak (3,776 m), a nearly symmetrical stratovolcano and revered national symbol."
    },
    {
      "nameEs": "Santuario Fushimi Inari",
      "nameEn": "Fushimi Inari Shrine",
      "regionEs": "Kioto (Kansai)",
      "typeEs": "Santuario sintoísta",
      "lat": 34.97,
      "lon": 135.77,
      "factEs": "Famoso por sus miles de puertas torii de color bermellón que forman túneles subiendo por la montaña.",
      "factEn": "Famous for its thousands of vermilion torii gates forming tunnels up the mountainside."
    },
    {
      "nameEs": "Torii flotante de Miyajima",
      "nameEn": "Miyajima Floating Torii",
      "regionEs": "Hiroshima (Chūgoku)",
      "typeEs": "Santuario",
      "lat": 34.3,
      "lon": 132.32,
      "factEs": "Cuando sube la marea, este gran portal de madera parece flotar directamente sobre las aguas del mar interior.",
      "factEn": "At high tide, this giant wooden gate appears to float directly on the Inland Sea."
    },
    {
      "nameEs": "Cruce de Shibuya",
      "nameEn": "Shibuya Crossing",
      "regionEs": "Tokio (Kantō)",
      "typeEs": "Plaza urbana",
      "lat": 35.66,
      "lon": 139.7,
      "factEs": "Uno de los pasos de peatones más transitados del mundo: pueden cruzarlo miles de personas en cada cambio de semáforo.",
      "factEn": "One of the busiest pedestrian crossings in the world, crossed by thousands every light cycle."
    }
  ],
  "rivers": [
    {
      "nameEs": "Shinano",
      "nameEn": "Shinano River",
      "mouthEs": "Mar del Japón (Niigata)",
      "length": 367,
      "path": [
        [
          35.95,
          138.68
        ],
        [
          36.65,
          138.2
        ],
        [
          37.45,
          138.85
        ],
        [
          37.92,
          139.04
        ]
      ],
      "lat": 37.05,
      "lon": 138.55,
      "factEs": "El río más largo de Japón (367 km); nace en los Alpes japoneses y desemboca en el mar del Japón.",
      "factEn": "Japan's longest river (367 km), rising in the Japanese Alps and emptying into the Sea of Japan."
    },
    {
      "nameEs": "Tone",
      "nameEn": "Tone River",
      "mouthEs": "Océano Pacífico (Chōshi)",
      "length": 322,
      "path": [
        [
          36.98,
          139.0
        ],
        [
          36.38,
          139.08
        ],
        [
          36.12,
          139.72
        ],
        [
          35.74,
          140.85
        ]
      ],
      "lat": 36.12,
      "lon": 139.72,
      "factEs": "El río de mayor cuenca hidrográfica de Japón; abastece de agua a la región metropolitana de Tokio.",
      "factEn": "Japan's largest drainage basin, supplying water to the Greater Tokyo region."
    }
  ]
};
