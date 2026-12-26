/* Capítulo Especial: Egipto (Regiones, Pirámides, Templos y el Río Nilo) */
const EGYPT_DATA = {
  "regions": [
    {
      "id": "CAI",
      "es": "El Cairo y Guiza",
      "en": "Cairo & Giza",
      "capEs": "El Cairo",
      "lat": 30.04,
      "lon": 31.24,
      "factEs": "El Cairo es la mayor metrópoli de África y Oriente Medio; junto a ella se alzan las Pirámides y la Gran Esfinge de Guiza.",
      "factEn": "Cairo is the largest metropolis in Africa and the Middle East, right beside the Pyramids and Great Sphinx of Giza."
    },
    {
      "id": "ALX",
      "es": "Alejandría",
      "en": "Alexandria",
      "capEs": "Alejandría",
      "lat": 31.2,
      "lon": 29.92,
      "factEs": "Fundada por Alejandro Magno en la costa mediterránea, fue célebre por su Gran Biblioteca y su Faro, una de las Siete Maravillas.",
      "factEn": "Founded by Alexander the Great on the Mediterranean coast, famous for its Great Library and ancient Lighthouse."
    },
    {
      "id": "LUX",
      "es": "Luxor (Tebas)",
      "en": "Luxor (Thebes)",
      "capEs": "Luxor",
      "lat": 25.69,
      "lon": 32.64,
      "factEs": "Considerado el mayor museo al aire libre del mundo: alberga los templos de Karnak y Luxor y el Valle de los Reyes.",
      "factEn": "Often called the world's greatest open-air museum, home to Karnak, Luxor Temple, and the Valley of the Kings."
    },
    {
      "id": "ASW",
      "es": "Asuán",
      "en": "Aswan",
      "capEs": "Asuán",
      "lat": 24.09,
      "lon": 32.9,
      "factEs": "Puerta del sur de Egipto y de la cultura nubia, famosa por su gran presa y el lago Nasser.",
      "factEn": "Gateway to southern Egypt and Nubian culture, famous for the High Dam and Lake Nasser."
    },
    {
      "id": "SIN",
      "es": "Península del Sinaí",
      "en": "Sinai Peninsula",
      "capEs": "El-Tor / Sharm el-Sheij",
      "lat": 28.54,
      "lon": 33.98,
      "factEs": "Conecta África con Asia; alberga el Monte Sinaí, el monasterio de Santa Catalina y arrecifes de coral en el mar Rojo.",
      "factEn": "Connects Africa and Asia, home to Mount Sinai, St. Catherine's Monastery, and Red Sea coral reefs."
    },
    {
      "id": "RED",
      "es": "Mar Rojo (Hurgada)",
      "en": "Red Sea (Hurghada)",
      "capEs": "Hurgada",
      "lat": 27.26,
      "lon": 33.81,
      "factEs": "Uno de los mejores destinos de buceo y snorkel del mundo por sus aguas cristalinas y arrecifes.",
      "factEn": "One of the world's premier diving and snorkeling destinations, renowned for crystal-clear waters and reefs."
    },
    {
      "id": "SIW",
      "es": "Oasis de Siwa",
      "en": "Siwa Oasis",
      "capEs": "Siwa",
      "lat": 29.2,
      "lon": 25.52,
      "factEs": "Oasis remoto en pleno desierto occidental, rodeado de palmerales, lagos salados y ruinas bereberes.",
      "factEn": "A remote oasis in the Western Desert surrounded by palm groves, salt lakes, and ancient mud-brick ruins."
    }
  ],
  "landmarks": [
    {
      "nameEs": "Pirámides y Esfinge de Guiza",
      "nameEn": "Pyramids & Sphinx of Giza",
      "regionEs": "El Cairo y Guiza",
      "typeEs": "Monumento",
      "lat": 29.98,
      "lon": 31.13,
      "factEs": "La Gran Pirámide de Keops es la única de las Siete Maravillas del Mundo Antiguo que sigue en pie.",
      "factEn": "The Great Pyramid of Khufu is the only surviving Wonder of the Ancient World."
    },
    {
      "nameEs": "Templos de Abu Simbel",
      "nameEn": "Abu Simbel Temples",
      "regionEs": "Asuán",
      "typeEs": "Templo excavado",
      "lat": 22.34,
      "lon": 31.63,
      "factEs": "Dos templos gigantes de Ramsés II trasladados piedra a piedra en los años 60 para salvarlos de las aguas del lago Nasser.",
      "factEn": "Two colossal temples of Ramesses II relocated block by block in the 1960s to save them from Lake Nasser."
    },
    {
      "nameEs": "Valle de los Reyes",
      "nameEn": "Valley of the Kings",
      "regionEs": "Luxor (Tebas)",
      "typeEs": "Necrópolis real",
      "lat": 25.74,
      "lon": 32.6,
      "factEs": "Aquí se excavaron las tumbas de faraones del Imperio Nuevo, incluida la célebre tumba de Tutankamón.",
      "factEn": "Site of royal tombs of New Kingdom pharaohs, including the famous tomb of Tutankhamun."
    },
    {
      "nameEs": "Templo de Karnak",
      "nameEn": "Karnak Temple",
      "regionEs": "Luxor (Tebas)",
      "typeEs": "Complejo religioso",
      "lat": 25.72,
      "lon": 32.66,
      "factEs": "Su Gran Sala Hipóstila reúne 134 columnas monumentales talladas con jeroglíficos.",
      "factEn": "Its Great Hypostyle Hall features 134 monumental carved sandstone columns."
    },
    {
      "nameEs": "Canal de Suez",
      "nameEn": "Suez Canal",
      "regionEs": "Península del Sinaí",
      "typeEs": "Obra de ingeniería",
      "lat": 30.58,
      "lon": 32.33,
      "factEs": "Inaugurado en 1869, une el mar Mediterráneo con el mar Rojo evitando rodear todo el continente africano.",
      "factEn": "Opened in 1869, linking the Mediterranean Sea to the Red Sea without sailing around Africa."
    }
  ],
  "rivers": [
    {
      "nameEs": "Nilo",
      "nameEn": "Nile River",
      "mouthEs": "Mar Mediterráneo (Delta del Nilo)",
      "length": 6650,
      "path": [
        [
          22.0,
          31.3
        ],
        [
          24.09,
          32.9
        ],
        [
          25.69,
          32.64
        ],
        [
          27.18,
          31.18
        ],
        [
          30.04,
          31.24
        ],
        [
          31.42,
          31.82
        ]
      ],
      "lat": 26.8,
      "lon": 31.8,
      "factEs": "El Nilo ha dado vida a Egipto durante milenios: casi toda la población vive en su estrecho valle y su fértil delta.",
      "factEn": "The Nile has sustained Egypt for millennia; nearly the entire population lives along its narrow valley and delta."
    }
  ]
};
