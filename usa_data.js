/* Capítulo Especial: Estados Unidos (Estados, Capitales, Parques Nacionales, Monumentos y Ríos) */
const USA_DATA = {
  "states": [
    {
      "code": "CA",
      "es": "California",
      "en": "California",
      "capEs": "Sacramento",
      "regionEs": "Costa Oeste",
      "lat": 36.78,
      "lon": -119.42,
      "factEs": "Es el estado más poblado de EE. UU. y su capital es Sacramento (no Los Ángeles ni San Francisco).",
      "factEn": "The most populous US state; its capital is Sacramento (not Los Angeles or San Francisco)."
    },
    {
      "code": "TX",
      "es": "Texas",
      "en": "Texas",
      "capEs": "Austin",
      "regionEs": "Sur",
      "lat": 31.97,
      "lon": -99.9,
      "factEs": "El segundo estado más grande de EE. UU. tanto en población como en superficie, después de Alaska.",
      "factEn": "The second-largest US state by both area and population, after Alaska."
    },
    {
      "code": "FL",
      "es": "Florida",
      "en": "Florida",
      "capEs": "Tallahassee",
      "regionEs": "Sureste",
      "lat": 27.66,
      "lon": -81.52,
      "factEs": "Su capital es Tallahassee; alberga los Everglades, la Costa Espacial y algunos de los parques temáticos más visitados del mundo.",
      "factEn": "Its capital is Tallahassee; home to the Everglades, the Space Coast, and major world theme parks."
    },
    {
      "code": "NY",
      "es": "Nueva York",
      "en": "New York",
      "capEs": "Albany",
      "regionEs": "Noreste",
      "lat": 42.65,
      "lon": -73.76,
      "factEs": "La ciudad de Nueva York es la mayor urbe del país, pero la capital del estado es Albany.",
      "factEn": "New York City is the nation's largest metropolis, while the state capital is Albany."
    },
    {
      "code": "TN",
      "es": "Tennessee",
      "en": "Tennessee",
      "capEs": "Nashville",
      "regionEs": "Sur",
      "lat": 36.16,
      "lon": -86.78,
      "factEs": "Cuna de la música country en Nashville y del blues/rock en Memphis (Graceland).",
      "factEn": "Birthplace of country music in Nashville and blues/rock in Memphis (Graceland)."
    },
    {
      "code": "LA",
      "es": "Luisiana",
      "en": "Louisiana",
      "capEs": "Baton Rouge",
      "regionEs": "Sur",
      "lat": 30.98,
      "lon": -91.96,
      "factEs": "Su ciudad más famosa es Nueva Orleans (cuna del jazz), pero su capital estatal es Baton Rouge.",
      "factEn": "Famous for New Orleans (birthplace of jazz), while Baton Rouge serves as its state capital."
    },
    {
      "code": "MS",
      "es": "Misisipi",
      "en": "Mississippi",
      "capEs": "Jackson",
      "regionEs": "Sur",
      "lat": 32.35,
      "lon": -89.4,
      "factEs": "Recibe su nombre del gran río Misisipi; alberga ciudades históricas como Natchez.",
      "factEn": "Named after the mighty Mississippi River; home to historic towns such as Natchez."
    },
    {
      "code": "IL",
      "es": "Illinois",
      "en": "Illinois",
      "capEs": "Springfield",
      "regionEs": "Medio Oeste",
      "lat": 40.63,
      "lon": -89.4,
      "factEs": "Su capital es Springfield, aunque Chicago es la gran metrópoli a orillas del lago Míchigan.",
      "factEn": "Its capital is Springfield, while Chicago is the major metropolis on Lake Michigan."
    },
    {
      "code": "CO",
      "es": "Colorado",
      "en": "Colorado",
      "capEs": "Denver",
      "regionEs": "Montañas Rocosas",
      "lat": 39.55,
      "lon": -105.78,
      "factEs": "Conocido por sus picos de más de 4.000 m en las Montañas Rocosas; Denver se llama la 'Ciudad de una Milla de Altura'.",
      "factEn": "Famous for its Rocky Mountain peaks; Denver is nicknamed the 'Mile High City'."
    },
    {
      "code": "AZ",
      "es": "Arizona",
      "en": "Arizona",
      "capEs": "Phoenix",
      "regionEs": "Suroeste",
      "lat": 34.05,
      "lon": -111.09,
      "factEs": "Hogar del Gran Cañón del Colorado, una de las maravillas geológicas más impresionantes del planeta.",
      "factEn": "Home to the Grand Canyon, carved by the Colorado River."
    },
    {
      "code": "WA",
      "es": "Washington",
      "en": "Washington",
      "capEs": "Olympia",
      "regionEs": "Noroeste del Pacífico",
      "lat": 47.75,
      "lon": -120.74,
      "factEs": "No confundir con Washington D. C.: este estado está en la costa oeste y su capital es Olympia (no Seattle).",
      "factEn": "Not to be confused with Washington, D.C.: this Pacific Northwest state's capital is Olympia."
    },
    {
      "code": "NV",
      "es": "Nevada",
      "en": "Nevada",
      "capEs": "Carson City",
      "regionEs": "Oeste",
      "lat": 38.8,
      "lon": -116.42,
      "factEs": "Aunque Las Vegas es mundialmente famosa, la capital del estado es Carson City.",
      "factEn": "Though Las Vegas is world-famous, the state capital of Nevada is Carson City."
    },
    {
      "code": "AK",
      "es": "Alaska",
      "en": "Alaska",
      "capEs": "Juneau",
      "regionEs": "Noroeste",
      "lat": 64.2,
      "lon": -152.49,
      "factEs": "El estado más extenso de EE. UU. y el hogar del Denali (6.190 m), el pico más alto de América del Norte.",
      "factEn": "The largest US state by area and home to Denali (6,190 m), North America's tallest peak."
    },
    {
      "code": "HI",
      "es": "Hawái",
      "en": "Hawaii",
      "capEs": "Honolulu",
      "regionEs": "Pacífico",
      "lat": 19.9,
      "lon": -155.58,
      "factEs": "El único estado estadounidense formado completamente por islas volcánicas en mitad del océano Pacífico.",
      "factEn": "The only US state composed entirely of volcanic islands in the Pacific Ocean."
    }
  ],
  "landmarks": [
    {
      "nameEs": "Gran Cañón",
      "nameEn": "Grand Canyon",
      "stateEs": "Arizona",
      "typeEs": "Parque Nacional",
      "lat": 36.1,
      "lon": -112.11,
      "factEs": "Excavado durante millones de años por el río Colorado, alcanza más de 1.800 m de profundidad.",
      "factEn": "Carved over millions of years by the Colorado River, reaching depths of over 1,800 m."
    },
    {
      "nameEs": "Parque Nacional de Yellowstone",
      "nameEn": "Yellowstone National Park",
      "stateEs": "Wyoming / Montana / Idaho",
      "typeEs": "Parque Nacional",
      "lat": 44.43,
      "lon": -110.59,
      "factEs": "Creado en 1872, fue el primer parque nacional del mundo y alberga el géiser Old Faithful.",
      "factEn": "Established in 1872 as the world's first national park, famous for Old Faithful geyser."
    },
    {
      "nameEs": "Estatua de la Libertad",
      "nameEn": "Statue of Liberty",
      "stateEs": "Nueva York",
      "typeEs": "Monumento",
      "lat": 40.69,
      "lon": -74.04,
      "factEs": "Regalo de Francia a EE. UU. en 1886, situada en Liberty Island en la bahía de Nueva York.",
      "factEn": "A gift from France in 1886, standing on Liberty Island in New York Harbor."
    },
    {
      "nameEs": "Monte Rushmore",
      "nameEn": "Mount Rushmore",
      "stateEs": "Dakota del Sur",
      "typeEs": "Monumento Nacional",
      "lat": 43.88,
      "lon": -103.46,
      "factEs": "Esculpido en granito con los rostros de Washington, Jefferson, Theodore Roosevelt y Lincoln.",
      "factEn": "Carved into granite featuring Washington, Jefferson, Theodore Roosevelt, and Lincoln."
    },
    {
      "nameEs": "Golden Gate",
      "nameEn": "Golden Gate Bridge",
      "stateEs": "California",
      "typeEs": "Puente icónico",
      "lat": 37.82,
      "lon": -122.48,
      "factEs": "Inaugurado en 1937, conecta San Francisco con el condado de Marin sobre el estrecho del mismo nombre.",
      "factEn": "Opened in 1937, spanning the Golden Gate strait in San Francisco."
    },
    {
      "nameEs": "Parque Nacional de los Everglades",
      "nameEn": "Everglades National Park",
      "stateEs": "Florida",
      "typeEs": "Parque Nacional",
      "lat": 25.29,
      "lon": -80.9,
      "factEs": "El mayor ecosistema subtropical virgen de EE. UU., famoso por sus caimanes y manglares.",
      "factEn": "The largest subtropical wilderness in the US, renowned for its alligators and mangroves."
    }
  ],
  "rivers": [
    {
      "nameEs": "Misisipi",
      "nameEn": "Mississippi",
      "mouthEs": "Golfo de México (Nueva Orleans)",
      "length": 3730,
      "path": [
        [
          47.24,
          -95.21
        ],
        [
          44.98,
          -93.26
        ],
        [
          38.63,
          -90.19
        ],
        [
          35.15,
          -90.05
        ],
        [
          31.56,
          -91.4
        ],
        [
          29.95,
          -90.07
        ],
        [
          29.15,
          -89.25
        ]
      ],
      "lat": 35.15,
      "lon": -90.05,
      "factEs": "Junto con el Misuri forma el sistema fluvial más largo de América del Norte y atraviesa 10 estados.",
      "factEn": "Combined with the Missouri, it forms North America's longest river system across 10 states."
    },
    {
      "nameEs": "Colorado",
      "nameEn": "Colorado",
      "mouthEs": "Golfo de California",
      "length": 2330,
      "path": [
        [
          40.47,
          -105.83
        ],
        [
          39.06,
          -108.55
        ],
        [
          36.1,
          -112.11
        ],
        [
          36.02,
          -114.74
        ],
        [
          32.72,
          -114.62
        ],
        [
          31.85,
          -114.8
        ]
      ],
      "lat": 36.1,
      "lon": -112.11,
      "factEs": "El río que esculpió el Gran Cañón en Arizona y alimenta la presa Hoover.",
      "factEn": "The river that carved Arizona's Grand Canyon and powers the Hoover Dam."
    },
    {
      "nameEs": "Río Grande (Bravo)",
      "nameEn": "Rio Grande",
      "mouthEs": "Golfo de México",
      "length": 3051,
      "path": [
        [
          37.78,
          -107.53
        ],
        [
          35.08,
          -106.65
        ],
        [
          31.76,
          -106.49
        ],
        [
          29.36,
          -100.9
        ],
        [
          25.95,
          -97.15
        ]
      ],
      "lat": 31.76,
      "lon": -106.49,
      "factEs": "Sirve de frontera natural entre el estado de Texas (EE. UU.) y México a lo largo de más de 2.000 km.",
      "factEn": "Serves as the natural border between Texas (USA) and Mexico for over 2,000 km."
    }
  ]
};
