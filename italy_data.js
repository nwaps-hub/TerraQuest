/* Capítulo Especial: Italia (Regiones, Capitales, Monumentos, Volcanes y Ríos) */
const ITALY_DATA = {
  "regions": [
    {
      "id": "LAZ",
      "es": "Lacio",
      "en": "Lazio",
      "capEs": "Roma",
      "lat": 41.9,
      "lon": 12.5,
      "factEs": "Alberga Roma, la 'Ciudad Eterna', y encierra dentro de ella el Estado independiente de la Ciudad del Vaticano.",
      "factEn": "Home to Rome, the 'Eternal City', and enclosing the independent state of Vatican City."
    },
    {
      "id": "VEN",
      "es": "Véneto",
      "en": "Veneto",
      "capEs": "Venecia",
      "lat": 45.44,
      "lon": 12.32,
      "factEs": "Su capital es Venecia, construida sobre más de 100 islas unidas por canales y puentes. También destacan Verona y Padua.",
      "factEn": "Its capital is Venice, built on over 100 islands connected by canals and bridges. Verona and Padua are also highlights."
    },
    {
      "id": "TOS",
      "es": "Toscana",
      "en": "Tuscany",
      "capEs": "Florencia",
      "lat": 43.77,
      "lon": 11.26,
      "factEs": "Cuna del Renacimiento en Florencia y hogar de la célebre Torre Inclinada de Pisa y las colinas del Chianti.",
      "factEn": "Cradle of the Renaissance in Florence, and home to the Leaning Tower of Pisa and rolling Chianti hills."
    },
    {
      "id": "LOM",
      "es": "Lombardía",
      "en": "Lombardy",
      "capEs": "Milán",
      "lat": 45.46,
      "lon": 9.19,
      "factEs": "Motor económico de Italia con Milán, capital de la moda, y grandes lagos alpinos como el lago de Como.",
      "factEn": "Italy's economic powerhouse with Milan, a global fashion capital, and alpine lakes such as Lake Como."
    },
    {
      "id": "CAM",
      "es": "Campania",
      "en": "Campania",
      "capEs": "Nápoles",
      "lat": 40.85,
      "lon": 14.27,
      "factEs": "Cuna de la pizza napolitana, frente al volcán Vesubio y cerca de las ruinas romanas de Pompeya y la Costa Amalfitana.",
      "factEn": "Birthplace of Neapolitan pizza, sitting beneath Mount Vesuvius and near Pompeii and the Amalfi Coast."
    },
    {
      "id": "SIC",
      "es": "Sicilia",
      "en": "Sicily",
      "capEs": "Palermo",
      "lat": 37.6,
      "lon": 14.01,
      "factEs": "La isla más grande del mar Mediterráneo, coronada por el volcán activo Monte Etna (más de 3.300 m).",
      "factEn": "The largest island in the Mediterranean Sea, crowned by the active Mount Etna volcano (over 3,300 m)."
    },
    {
      "id": "SAR",
      "es": "Cerdeña",
      "en": "Sardinia",
      "capEs": "Cagliari",
      "lat": 40.12,
      "lon": 9.01,
      "factEs": "Segunda mayor isla del Mediterráneo, famosa por sus playas de aguas turquesa y sus torres prehistóricas (nuragas).",
      "factEn": "The second-largest Mediterranean island, famous for turquoise beaches and prehistoric stone nuraghi towers."
    },
    {
      "id": "PIE",
      "es": "Piamonte",
      "en": "Piedmont",
      "capEs": "Turín",
      "lat": 45.07,
      "lon": 7.69,
      "factEs": "Rodeada por los Alpes occidentales; su capital es Turín, primera capital de la Italia unificada.",
      "factEn": "Surrounded by the western Alps; its capital Turin was the first capital of unified Italy."
    },
    {
      "id": "EMR",
      "es": "Emilia-Romaña",
      "en": "Emilia-Romagna",
      "capEs": "Bolonia",
      "lat": 44.49,
      "lon": 11.34,
      "factEs": "Famosa por su gastronomía (parmesano, vinagre balsámico, lasaña) y por albergar la universidad más antigua de Europa en Bolonia.",
      "factEn": "Celebrated for its cuisine and home to Europe's oldest university in Bologna."
    }
  ],
  "landmarks": [
    {
      "nameEs": "Coliseo y Foro Romano",
      "nameEn": "Colosseum & Roman Forum",
      "regionEs": "Lacio",
      "typeEs": "Monumento",
      "lat": 41.89,
      "lon": 12.49,
      "factEs": "El mayor anfiteatro construido en el Imperio romano, con capacidad para más de 50.000 espectadores.",
      "factEn": "The largest amphitheater ever built in the Roman Empire, holding over 50,000 spectators."
    },
    {
      "nameEs": "Basílica de San Marcos",
      "nameEn": "St. Mark's Basilica",
      "regionEs": "Véneto",
      "typeEs": "Monumento",
      "lat": 45.43,
      "lon": 12.34,
      "factEs": "Joya de la arquitectura bizantina en el corazón de la Plaza de San Marcos de Venecia.",
      "factEn": "A masterpiece of Byzantine architecture in the heart of Venice's St. Mark's Square."
    },
    {
      "nameEs": "Monte Etna",
      "nameEn": "Mount Etna",
      "regionEs": "Sicilia",
      "typeEs": "Volcán activo",
      "lat": 37.75,
      "lon": 15.0,
      "factEs": "Es el volcán activo más alto de Europa y uno de los más activos del planeta.",
      "factEn": "Europe's tallest active volcano and one of the most active volcanoes on Earth."
    },
    {
      "nameEs": "Torre de Pisa",
      "nameEn": "Leaning Tower of Pisa",
      "regionEs": "Toscana",
      "typeEs": "Monumento",
      "lat": 43.72,
      "lon": 10.4,
      "factEs": "Famosa por su inclinación accidental de unos 4 grados, causada por el terreno blando donde se construyó en 1173.",
      "factEn": "Famous for its unintended 4-degree tilt caused by soft ground during its construction starting in 1173."
    },
    {
      "nameEs": "Pompeya y Vesubio",
      "nameEn": "Pompeii & Mount Vesuvius",
      "regionEs": "Campania",
      "typeEs": "Yacimiento / Volcán",
      "lat": 40.75,
      "lon": 14.49,
      "factEs": "Ciudad romana sepultada y preservada bajo ceniza volcánica tras la erupción del Vesubio en el año 79 d. C.",
      "factEn": "Roman city buried and preserved under volcanic ash after the eruption of Mount Vesuvius in 79 AD."
    }
  ],
  "rivers": [
    {
      "nameEs": "Po",
      "nameEn": "Po River",
      "mouthEs": "Mar Adriático",
      "length": 652,
      "path": [
        [
          44.7,
          7.09
        ],
        [
          45.07,
          7.69
        ],
        [
          45.14,
          10.02
        ],
        [
          44.83,
          11.62
        ],
        [
          44.95,
          12.42
        ]
      ],
      "lat": 45.14,
      "lon": 10.02,
      "factEs": "El río más largo de Italia (652 km); recorre la fértil llanura padana en el norte antes de desembocar en el Adriático.",
      "factEn": "Italy's longest river (652 km), flowing across the fertile northern Po Valley into the Adriatic Sea."
    },
    {
      "nameEs": "Tíber",
      "nameEn": "Tiber River",
      "mouthEs": "Mar Tirreno (Ostia)",
      "length": 405,
      "path": [
        [
          43.78,
          12.08
        ],
        [
          43.11,
          12.39
        ],
        [
          42.56,
          12.64
        ],
        [
          41.9,
          12.49
        ],
        [
          41.73,
          12.23
        ]
      ],
      "lat": 41.9,
      "lon": 12.49,
      "factEs": "El río histórico sobre cuyas colinas nació la antigua Roma hace más de 2.700 años.",
      "factEn": "The historic river along whose hills ancient Rome was founded over 2,700 years ago."
    }
  ]
};
