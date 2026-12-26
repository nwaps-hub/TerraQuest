/* Capítulo Especial: Canadá (10 provincias, 3 territorios, capitales, maravillas y ríos) */
const CANADA_DATA = {
  "provinces": [
    {
      "code": "ON",
      "es": "Ontario",
      "en": "Ontario",
      "capEs": "Toronto",
      "regionEs": "Centro",
      "lat": 51.25,
      "lon": -85.32,
      "factEs": "Es la provincia más poblada de Canadá; alberga Toronto y Ottawa, la capital federal del país.",
      "factEn": "Canada's most populous province, home to Toronto and Ottawa, the nation's federal capital."
    },
    {
      "code": "QC",
      "es": "Quebec",
      "en": "Quebec",
      "capEs": "Ciudad de Quebec",
      "regionEs": "Este",
      "lat": 52.94,
      "lon": -73.55,
      "factEs": "Es la provincia más extensa de Canadá y la única de mayoría francófona. Su ciudad más grande es Montreal, pero su capital es la Ciudad de Quebec.",
      "factEn": "Canada's largest province and the only predominantly French-speaking one. Montreal is its largest city, while Quebec City is its capital."
    },
    {
      "code": "BC",
      "es": "Columbia Británica",
      "en": "British Columbia",
      "capEs": "Victoria",
      "regionEs": "Oeste / Pacífico",
      "lat": 53.73,
      "lon": -127.65,
      "factEs": "Su ciudad más conocida es Vancouver, pero su capital provincial es Victoria, situada en la isla de Vancouver.",
      "factEn": "Vancouver is its largest city, while its provincial capital is Victoria, located on Vancouver Island."
    },
    {
      "code": "AB",
      "es": "Alberta",
      "en": "Alberta",
      "capEs": "Edmonton",
      "regionEs": "Praderas / Rocosas",
      "lat": 53.93,
      "lon": -116.58,
      "factEs": "Alberga los parques nacionales de Banff y Jasper en las Montañas Rocosas canadienses; su capital es Edmonton (no Calgary).",
      "factEn": "Home to Banff and Jasper National Parks in the Canadian Rockies; its capital is Edmonton (not Calgary)."
    },
    {
      "code": "MB",
      "es": "Manitoba",
      "en": "Manitoba",
      "capEs": "Winnipeg",
      "regionEs": "Praderas",
      "lat": 53.76,
      "lon": -98.81,
      "factEs": "Conocida por Churchill, en la bahía de Hudson, considerada la 'capital mundial del oso polar'.",
      "factEn": "Known for Churchill on Hudson Bay, dubbed the 'Polar Bear Capital of the World'."
    },
    {
      "code": "SK",
      "es": "Saskatchewan",
      "en": "Saskatchewan",
      "capEs": "Regina",
      "regionEs": "Praderas",
      "lat": 52.94,
      "lon": -106.45,
      "factEs": "Famosa por sus extensas llanuras de trigo y por tener más de 100.000 lagos.",
      "factEn": "Famous for its vast wheat prairies and more than 100,000 lakes."
    },
    {
      "code": "NS",
      "es": "Nueva Escocia",
      "en": "Nova Scotia",
      "capEs": "Halifax",
      "regionEs": "Atlántico",
      "lat": 44.68,
      "lon": -63.74,
      "factEs": "Provincia atlántica famosa por el faro de Peggy's Cove y las mareas más altas del mundo en la bahía de Fundy.",
      "factEn": "Atlantic province famous for Peggy's Cove lighthouse and the world's highest tides in the Bay of Fundy."
    },
    {
      "code": "NB",
      "es": "Nuevo Brunswick",
      "en": "New Brunswick",
      "capEs": "Fredericton",
      "regionEs": "Atlántico",
      "lat": 46.57,
      "lon": -66.46,
      "factEs": "Es la única provincia oficialmente bilingüe (inglés y francés) de todo Canadá.",
      "factEn": "Canada's only officially bilingual province (English and French)."
    },
    {
      "code": "NL",
      "es": "Terranova y Labrador",
      "en": "Newfoundland and Labrador",
      "capEs": "San Juan de Terranova",
      "regionEs": "Atlántico",
      "lat": 53.14,
      "lon": -57.66,
      "factEs": "Es la provincia más oriental de Canadá y alberga el yacimiento vikingo de L'Anse aux Meadows.",
      "factEn": "Canada's easternmost province and home to the Viking archaeological site of L'Anse aux Meadows."
    },
    {
      "code": "PE",
      "es": "Isla del Príncipe Eduardo",
      "en": "Prince Edward Island",
      "capEs": "Charlottetown",
      "regionEs": "Atlántico",
      "lat": 46.51,
      "lon": -63.42,
      "factEs": "La provincia más pequeña de Canadá, famosa por sus acantilados de arenisca roja y la novela 'Ana la de Tejas Verdes'.",
      "factEn": "Canada's smallest province, famous for its red sandstone cliffs and 'Anne of Green Gables'."
    },
    {
      "code": "YT",
      "es": "Yukón",
      "en": "Yukon",
      "capEs": "Whitehorse",
      "regionEs": "Territorios del Norte",
      "lat": 64.28,
      "lon": -135.0,
      "factEs": "Alberga el Monte Logan (5.959 m), el pico más alto de Canadá, y fue escenario de la Fiebre del Oro de Klondike.",
      "factEn": "Home to Mount Logan (5,959 m), Canada's highest peak, and site of the Klondike Gold Rush."
    },
    {
      "code": "NT",
      "es": "Territorios del Noroeste",
      "en": "Northwest Territories",
      "capEs": "Yellowknife",
      "regionEs": "Territorios del Norte",
      "lat": 64.83,
      "lon": -124.85,
      "factEs": "Yellowknife es uno de los mejores lugares del planeta para observar auroras boreales.",
      "factEn": "Yellowknife is one of the best places on Earth to witness the Northern Lights."
    },
    {
      "code": "NU",
      "es": "Nunavut",
      "en": "Nunavut",
      "capEs": "Iqaluit",
      "regionEs": "Ártico",
      "lat": 70.3,
      "lon": -83.11,
      "factEs": "Es el territorio más extenso y reciente de Canadá (creado en 1999) y hogar mayoritario del pueblo inuit.",
      "factEn": "Canada's largest and newest territory (created in 1999), home to a majority Inuit population."
    }
  ],
  "landmarks": [
    {
      "nameEs": "Cataratas del Niágara",
      "nameEn": "Niagara Falls",
      "provEs": "Ontario",
      "typeEs": "Cataratas",
      "lat": 43.09,
      "lon": -79.08,
      "factEs": "Situadas en la frontera entre Ontario (Canadá) y Nueva York (EE. UU.), son unas de las más caudalosas de América del Norte.",
      "factEn": "Located on the border between Ontario (Canada) and New York (USA), among the most voluminous falls in North America."
    },
    {
      "nameEs": "Parque Nacional Banff",
      "nameEn": "Banff National Park",
      "provEs": "Alberta",
      "typeEs": "Parque Nacional",
      "lat": 51.5,
      "lon": -115.93,
      "factEs": "Creado en 1885, fue el primer parque nacional de Canadá, famoso por el lago Louise y las Montañas Rocosas.",
      "factEn": "Established in 1885 as Canada's first national park, famous for Lake Louise and the Rockies."
    },
    {
      "nameEs": "Torre CN",
      "nameEn": "CN Tower",
      "provEs": "Ontario",
      "typeEs": "Monumento",
      "lat": 43.64,
      "lon": -79.39,
      "factEs": "Con 553 m en Toronto, fue la estructura autoportante más alta del mundo durante más de 30 años.",
      "factEn": "Standing 553 m tall in Toronto, it was the world's tallest free-standing structure for over 30 years."
    },
    {
      "nameEs": "Monte Logan (5.959 m)",
      "nameEn": "Mount Logan (5,959 m)",
      "provEs": "Yukón",
      "typeEs": "Cumbre",
      "lat": 60.57,
      "lon": -140.41,
      "factEs": "Es la montaña más alta de Canadá y la segunda más alta de América del Norte, después del Denali.",
      "factEn": "Canada's tallest mountain and the second-highest peak in North America, after Denali."
    },
    {
      "nameEs": "Bahía de Fundy",
      "nameEn": "Bay of Fundy",
      "provEs": "Nueva Escocia / Nuevo Brunswick",
      "typeEs": "Bahía",
      "lat": 45.0,
      "lon": -65.8,
      "factEs": "Registra las mareas más altas del mundo, con diferencias de nivel de hasta 16 metros.",
      "factEn": "Experiences the highest tides in the world, with a range of up to 16 meters."
    }
  ],
  "rivers": [
    {
      "nameEs": "Mackenzie",
      "nameEn": "Mackenzie River",
      "mouthEs": "Océano Ártico (Mar de Beaufort)",
      "length": 1738,
      "path": [
        [
          61.18,
          -116.82
        ],
        [
          61.86,
          -121.35
        ],
        [
          64.9,
          -125.57
        ],
        [
          66.25,
          -128.63
        ],
        [
          68.9,
          -135.5
        ]
      ],
      "lat": 64.9,
      "lon": -125.57,
      "factEs": "Es el río más largo de Canadá (1.738 km, más de 4.200 km si se cuenta el sistema con el Peace y el Finlay).",
      "factEn": "Canada's longest river (1,738 km, or over 4,200 km counting the Peace-Finlay headwaters)."
    },
    {
      "nameEs": "San Lorenzo",
      "nameEn": "Saint Lawrence River",
      "mouthEs": "Golfo de San Lorenzo (Atlántico)",
      "length": 1197,
      "path": [
        [
          44.23,
          -76.48
        ],
        [
          45.5,
          -73.57
        ],
        [
          46.81,
          -71.21
        ],
        [
          48.1,
          -69.5
        ],
        [
          49.2,
          -67.0
        ]
      ],
      "lat": 46.81,
      "lon": -71.21,
      "factEs": "Conecta los Grandes Lagos con el océano Atlántico y atraviesa Montreal y la Ciudad de Quebec.",
      "factEn": "Connects the Great Lakes to the Atlantic Ocean, flowing past Montreal and Quebec City."
    },
    {
      "nameEs": "Yukón",
      "nameEn": "Yukon River",
      "mouthEs": "Mar de Bering (Alaska)",
      "length": 3190,
      "path": [
        [
          60.72,
          -135.05
        ],
        [
          62.08,
          -136.3
        ],
        [
          64.06,
          -139.43
        ],
        [
          66.56,
          -145.27
        ],
        [
          64.73,
          -156.92
        ],
        [
          62.58,
          -164.8
        ]
      ],
      "lat": 64.06,
      "lon": -139.43,
      "factEs": "Nace en Canadá y cruza Alaska hasta el mar de Bering; fue la gran ruta de los buscadores de oro.",
      "factEn": "Starts in Canada and flows through Alaska to the Bering Sea; a historic route during the Gold Rush."
    }
  ]
};
