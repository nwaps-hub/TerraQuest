/* Capítulo Especial: Geografía de España (Comunidades, Provincias, Relieve, Ríos y Costas con coordenadas) */
const SPAIN_DATA = {
  "communities": [
    {
      "id": "AND",
      "es": "Andalucía",
      "en": "Andalusia",
      "capEs": "Sevilla",
      "capEn": "Seville",
      "provinces": [
        "Almería",
        "Cádiz",
        "Córdoba",
        "Granada",
        "Huelva",
        "Jaén",
        "Málaga",
        "Sevilla"
      ],
      "factEs": "Es la comunidad más poblada de España y la única con costas tanto en el océano Atlántico como en el mar Mediterráneo.",
      "factEn": "Spain's most populous region and the only one with coastlines on both the Atlantic Ocean and the Mediterranean Sea.",
      "lat": 37.39,
      "lon": -5.98
    },
    {
      "id": "ARA",
      "es": "Aragón",
      "en": "Aragon",
      "capEs": "Zaragoza",
      "capEn": "Zaragoza",
      "provinces": [
        "Huesca",
        "Teruel",
        "Zaragoza"
      ],
      "factEs": "Alberga el pico más alto de los Pirineos (el Aneto, 3.404 m) y está atravesada de oeste a este por el río Ebro.",
      "factEn": "Home to the highest peak in the Pyrenees (Aneto, 3,404 m) and crossed from west to east by the Ebro River.",
      "lat": 41.65,
      "lon": -0.89
    },
    {
      "id": "AST",
      "es": "Principado de Asturias",
      "en": "Principality of Asturias",
      "capEs": "Oviedo",
      "capEn": "Oviedo",
      "provinces": [
        "Asturias"
      ],
      "factEs": "Comunidad uniprovincial donde se declaró el primer Parque Nacional de España (Montaña de Covadonga / Picos de Europa, 1918).",
      "factEn": "Single-province region where Spain's very first National Park (Covadonga / Picos de Europa) was established in 1918.",
      "lat": 43.36,
      "lon": -5.85
    },
    {
      "id": "BAL",
      "es": "Illes Balears",
      "en": "Balearic Islands",
      "capEs": "Palma",
      "capEn": "Palma",
      "provinces": [
        "Illes Balears"
      ],
      "factEs": "Archipiélago mediterráneo formado por Mallorca, Menorca, Ibiza, Formentera y Cabrera.",
      "factEn": "Mediterranean archipelago made up of Mallorca, Menorca, Ibiza, Formentera, and Cabrera.",
      "lat": 39.57,
      "lon": 2.65
    },
    {
      "id": "CAN",
      "es": "Canarias",
      "en": "Canary Islands",
      "capEs": "Las Palmas de Gran Canaria y Santa Cruz de Tenerife",
      "capEn": "Las Palmas de Gran Canaria & Santa Cruz de Tenerife",
      "provinces": [
        "Las Palmas",
        "Santa Cruz de Tenerife"
      ],
      "factEs": "Es la única comunidad española con capitalidad compartida entre dos ciudades y alberga el Teide (3.715 m), techo de España.",
      "factEn": "Spain's only region with dual shared capitals, and home to Mount Teide (3,715 m), the highest peak in Spain.",
      "lat": 28.12,
      "lon": -15.43
    },
    {
      "id": "CTB",
      "es": "Cantabria",
      "en": "Cantabria",
      "capEs": "Santander",
      "capEn": "Santander",
      "provinces": [
        "Cantabria"
      ],
      "factEs": "En Fontibre (Cantabria) nace el río Ebro, el más caudaloso de España, aunque desemboca en el Mediterráneo.",
      "factEn": "Fontibre in Cantabria is the source of the Ebro River, Spain's most voluminous river, which flows to the Mediterranean.",
      "lat": 43.46,
      "lon": -3.81
    },
    {
      "id": "CLM",
      "es": "Castilla-La Mancha",
      "en": "Castilla-La Mancha",
      "capEs": "Toledo",
      "capEn": "Toledo",
      "provinces": [
        "Albacete",
        "Ciudad Real",
        "Cuenca",
        "Guadalajara",
        "Toledo"
      ],
      "factEs": "Su capital es Toledo, conocida como la 'Ciudad de las Tres Culturas', rodeada por un pronunciado meandro del río Tajo.",
      "factEn": "Its capital Toledo, known as the 'City of Three Cultures', is embraced by a dramatic bend of the Tagus River.",
      "lat": 39.86,
      "lon": -4.02
    },
    {
      "id": "CYL",
      "es": "Castilla y León",
      "en": "Castile and León",
      "capEs": "Valladolid",
      "capEn": "Valladolid",
      "provinces": [
        "Ávila",
        "Burgos",
        "León",
        "Palencia",
        "Salamanca",
        "Segovia",
        "Soria",
        "Valladolid",
        "Zamora"
      ],
      "factEs": "Con 9 provincias y más de 94.000 km², es la comunidad autónoma más extensa de España y una de las mayores regiones de la UE.",
      "factEn": "With 9 provinces and over 94,000 km², it is Spain's largest autonomous community and one of the largest regions in the EU.",
      "lat": 41.65,
      "lon": -4.73
    },
    {
      "id": "CAT",
      "es": "Cataluña",
      "en": "Catalonia",
      "capEs": "Barcelona",
      "capEn": "Barcelona",
      "provinces": [
        "Barcelona",
        "Girona",
        "Lleida",
        "Tarragona"
      ],
      "provinces_en": [
        "Barcelona",
        "Girona",
        "Lleida",
        "Tarragona"
      ],
      "factEs": "En Tarragona se forma el Delta del Ebro, el mayor humedal de Cataluña y uno de los hábitats acuáticos más importantes del Mediterráneo.",
      "factEn": "Tarragona hosts the Ebro Delta, Catalonia's largest wetland and a key Mediterranean bird sanctuary.",
      "lat": 41.39,
      "lon": 2.17
    },
    {
      "id": "VAL",
      "es": "Comunitat Valenciana",
      "en": "Valencian Community",
      "capEs": "Valencia",
      "capEn": "Valencia",
      "provinces": [
        "Alicante",
        "Castellón",
        "Valencia"
      ],
      "factEs": "Sus tres provincias costeras (Castellón, Valencia y Alicante) se extienden a lo largo del golfo de Valencia y la Costa Blanca.",
      "factEn": "Its three coastal provinces (Castellón, Valencia, and Alicante) stretch along the Gulf of Valencia and Costa Blanca.",
      "lat": 39.47,
      "lon": -0.38
    },
    {
      "id": "EXT",
      "es": "Extremadura",
      "en": "Extremadura",
      "capEs": "Mérida",
      "capEn": "Mérida",
      "provinces": [
        "Badajoz",
        "Cáceres"
      ],
      "factEs": "Su capital es Mérida (la antigua Emerita Augusta romana), una de las capitales autonómicas que no da nombre a ninguna provincia.",
      "factEn": "Its capital is Mérida (ancient Roman Emerita Augusta), one of the regional capitals that does not share its name with a province.",
      "lat": 38.92,
      "lon": -6.34
    },
    {
      "id": "GAL",
      "es": "Galicia",
      "en": "Galicia",
      "capEs": "Santiago de Compostela",
      "capEn": "Santiago de Compostela",
      "provinces": [
        "A Coruña",
        "Lugo",
        "Ourense",
        "Pontevedra"
      ],
      "factEs": "Su costa recortada forma las Rías Altas y Rías Baixas, y su capital es Santiago de Compostela (provincia de A Coruña).",
      "factEn": "Its indented coastline forms the Rías Altas and Rías Baixas, and its capital is Santiago de Compostela.",
      "lat": 42.88,
      "lon": -8.54
    },
    {
      "id": "MAD",
      "es": "Comunidad de Madrid",
      "en": "Community of Madrid",
      "capEs": "Madrid",
      "capEn": "Madrid",
      "provinces": [
        "Madrid"
      ],
      "factEs": "Madrid es la capital de Estado situada a mayor altitud de toda la Unión Europea (~657 m sobre el nivel del mar).",
      "factEn": "Madrid is the highest-elevation national capital in the European Union (~657 m above sea level).",
      "lat": 40.42,
      "lon": -3.7
    },
    {
      "id": "MUR",
      "es": "Región de Murcia",
      "en": "Region of Murcia",
      "capEs": "Murcia",
      "capEn": "Murcia",
      "provinces": [
        "Murcia"
      ],
      "factEs": "Alberga el Mar Menor, la albufera o laguna salada litoral más grande de España.",
      "factEn": "Home to the Mar Menor, the largest coastal saltwater lagoon in Spain.",
      "lat": 37.99,
      "lon": -1.13
    },
    {
      "id": "NAV",
      "es": "Comunidad Foral de Navarra",
      "en": "Chartered Community of Navarre",
      "capEs": "Pamplona",
      "capEn": "Pamplona",
      "provinces": [
        "Navarra"
      ],
      "factEs": "Se extiende desde los Pirineos occidentales (Selva de Irati) hasta la ribera del Ebro (Bardenas Reales).",
      "factEn": "Stretches from the western Pyrenees (Irati Forest) down to the semi-desert Bardenas Reales by the Ebro.",
      "lat": 42.81,
      "lon": -1.64
    },
    {
      "id": "PVA",
      "es": "País Vasco",
      "en": "Basque Country",
      "capEs": "Vitoria-Gasteiz",
      "capEn": "Vitoria-Gasteiz",
      "provinces": [
        "Álava",
        "Gipuzkoa",
        "Bizkaia"
      ],
      "factEs": "Sus instituciones comunes tienen sede en Vitoria-Gasteiz (Álava), mientras que Bilbao es su ciudad más poblada.",
      "factEn": "Its common government institutions sit in Vitoria-Gasteiz (Álava), while Bilbao is its largest city.",
      "lat": 42.85,
      "lon": -2.67
    },
    {
      "id": "RIO",
      "es": "La Rioja",
      "en": "La Rioja",
      "capEs": "Logroño",
      "capEn": "Logroño",
      "provinces": [
        "La Rioja"
      ],
      "factEs": "Es la comunidad autónoma peninsular más pequeña en superficie y debe su nombre al río Oja, afluente del Tirón.",
      "factEn": "The smallest mainland autonomous community by area, named after the Oja River.",
      "lat": 42.47,
      "lon": -2.44
    },
    {
      "id": "CEU",
      "es": "Ceuta",
      "en": "Ceuta",
      "capEs": "Ceuta",
      "capEn": "Ceuta",
      "provinces": [],
      "factEs": "Ciudad Autónoma situada en la orilla africana del estrecho de Gibraltar, junto al monte Hacho.",
      "factEn": "Autonomous City on the African side of the Strait of Gibraltar, beside Mount Hacho.",
      "lat": 35.89,
      "lon": -5.32
    },
    {
      "id": "MEL",
      "es": "Melilla",
      "en": "Melilla",
      "capEs": "Melilla",
      "capEn": "Melilla",
      "provinces": [],
      "factEs": "Ciudad Autónoma española en el norte de África, situada en la península del cabo de Tres Forcas.",
      "factEn": "Spanish Autonomous City in North Africa, located on the Cape Three Forks peninsula.",
      "lat": 35.29,
      "lon": -2.94
    }
  ],
  "mountains": [
    {
      "nameEs": "Teide",
      "nameEn": "Mount Teide",
      "systemEs": "Relieve Volcánico Insular (Tenerife)",
      "systemEn": "Canary Volcanic Relief (Tenerife)",
      "height": 3715,
      "factEs": "Con 3.715 m es el pico más alto de España y el tercer mayor volcán del mundo desde su base en el lecho oceánico.",
      "factEn": "At 3,715 m it is Spain's highest peak and the world's third-tallest volcano measured from its ocean floor base.",
      "lat": 28.27,
      "lon": -16.64
    },
    {
      "nameEs": "Mulhacén",
      "nameEn": "Mulhacén",
      "systemEs": "Sistemas Béticos (Sierra Nevada)",
      "systemEn": "Baetic System (Sierra Nevada)",
      "height": 3479,
      "factEs": "Situado en Granada, es el pico más alto de la Península Ibérica (3.479 m).",
      "factEn": "Located in Granada, it is the highest peak on the Iberian Peninsula (3,479 m).",
      "lat": 37.05,
      "lon": -3.31
    },
    {
      "nameEs": "Aneto",
      "nameEn": "Aneto",
      "systemEs": "Pirineos (Macizo de la Maladeta)",
      "systemEn": "Pyrenees (Maladeta Massif)",
      "height": 3404,
      "factEs": "Techo de los Pirineos (3.404 m) en Huesca; conserva el glaciar más extenso de la cordillera.",
      "factEn": "Highest peak in the Pyrenees (3,404 m) in Huesca, preserving the range's largest glacier.",
      "lat": 42.63,
      "lon": 0.66
    },
    {
      "nameEs": "Torre de Cerredo",
      "nameEn": "Torre de Cerredo",
      "systemEs": "Cordillera Cantábrica (Picos de Europa)",
      "systemEn": "Cantabrian Mountains (Picos de Europa)",
      "height": 2650,
      "factEs": "Cumbre máxima de los Picos de Europa y de toda la Cordillera Cantábrica (2.650 m), entre Asturias y León.",
      "factEn": "Highest summit of Picos de Europa and the Cantabrian Range (2,650 m), straddling Asturias and León.",
      "lat": 43.2,
      "lon": -4.85
    },
    {
      "nameEs": "Pico Almanzor",
      "nameEn": "Pico Almanzor",
      "systemEs": "Sistema Central (Sierra de Gredos)",
      "systemEn": "Central System (Sierra de Gredos)",
      "height": 2592,
      "factEs": "Techo del Sistema Central en Ávila (2.592 m); divide las submesetas Norte y Sur.",
      "factEn": "Highest peak of the Central System in Ávila (2,592 m), dividing the Northern and Southern Mesetas.",
      "lat": 40.25,
      "lon": -5.3
    },
    {
      "nameEs": "Peñalara",
      "nameEn": "Peñalara",
      "systemEs": "Sistema Central (Sierra de Guadarrama)",
      "systemEn": "Central System (Sierra de Guadarrama)",
      "height": 2428,
      "factEs": "Cumbre más alta de la Sierra de Guadarrama (2.428 m), entre Madrid y Segovia.",
      "factEn": "Highest peak of the Sierra de Guadarrama (2,428 m), between Madrid and Segovia.",
      "lat": 40.85,
      "lon": -3.95
    },
    {
      "nameEs": "Moncayo",
      "nameEn": "Moncayo",
      "systemEs": "Sistema Ibérico",
      "systemEn": "Iberian System",
      "height": 2314,
      "factEs": "Con 2.314 m es la máxima altitud del Sistema Ibérico, entre Zaragoza y Soria.",
      "factEn": "At 2,314 m it is the highest summit of the Iberian System, between Zaragoza and Soria.",
      "lat": 41.79,
      "lon": -1.84
    },
    {
      "nameEs": "Pico Teleno",
      "nameEn": "Mount Teleno",
      "systemEs": "Montes de León",
      "systemEn": "Montes de León",
      "height": 2188,
      "factEs": "Principal cima de los Montes de León (2.188 m), en el reborde noroccidental de la Meseta.",
      "factEn": "Main summit of the Montes de León (2,188 m) on the northwestern rim of the Meseta.",
      "lat": 42.34,
      "lon": -6.39
    },
    {
      "nameEs": "Pico Rocigalgo",
      "nameEn": "Pico Rocigalgo",
      "systemEs": "Montes de Toledo",
      "systemEn": "Montes de Toledo",
      "height": 1448,
      "factEs": "Techo de los Montes de Toledo (1.448 m), cordillera que separa las cuencas del Tajo y del Guadiana.",
      "factEn": "Highest point of the Montes de Toledo (1,448 m), separating the Tagus and Guadiana basins.",
      "lat": 39.48,
      "lon": -4.71
    },
    {
      "nameEs": "Puig Major",
      "nameEn": "Puig Major",
      "systemEs": "Serra de Tramuntana (Mallorca)",
      "systemEn": "Serra de Tramuntana (Mallorca)",
      "height": 1445,
      "factEs": "Pico más alto de las Illes Balears (1.445 m), en la Serra de Tramuntana mallorquina.",
      "factEn": "Highest peak in the Balearic Islands (1,445 m), in Mallorca's Serra de Tramuntana.",
      "lat": 39.81,
      "lon": 2.79
    },
    {
      "nameEs": "Bañuela",
      "nameEn": "Bañuela",
      "systemEs": "Sierra Morena (Sierra Madrona)",
      "systemEn": "Sierra Morena (Sierra Madrona)",
      "height": 1332,
      "factEs": "Cima máxima de Sierra Morena (1.332 m), el escalón meridional de la Meseta hacia el valle del Guadalquivir.",
      "factEn": "Highest peak of Sierra Morena (1,332 m), marking the southern edge of the Meseta.",
      "lat": 38.41,
      "lon": -4.24
    }
  ],
  "rivers": [
    {
      "nameEs": "Tajo",
      "nameEn": "Tagus",
      "watershedEs": "Vertiente Atlántica",
      "watershedEn": "Atlantic Watershed",
      "length": 1007,
      "sourceEs": "Montes Universales (Teruel)",
      "mouthEs": "Lisboa (Océano Atlántico)",
      "factEs": "Es el río más largo de toda la Península Ibérica (1.007 km) y rodea la ciudad histórica de Toledo.",
      "factEn": "The longest river on the Iberian Peninsula (1,007 km), famously looping around historic Toledo.",
      "path": [
        [
          40.32,
          -1.7
        ],
        [
          40.15,
          -2.8
        ],
        [
          39.86,
          -4.02
        ],
        [
          39.96,
          -4.83
        ],
        [
          39.73,
          -6.8
        ],
        [
          38.72,
          -9.14
        ]
      ],
      "lat": 39.96,
      "lon": -4.83
    },
    {
      "nameEs": "Ebro",
      "nameEn": "Ebro",
      "watershedEs": "Vertiente Mediterránea",
      "watershedEn": "Mediterranean Watershed",
      "length": 930,
      "sourceEs": "Fontibre (Cantabria)",
      "mouthEs": "Delta del Ebro (Tarragona)",
      "factEs": "Es el río más caudaloso de España y el más largo que nace y desemboca íntegramente en territorio español (930 km).",
      "factEn": "Spain's most voluminous river and the longest flowing entirely within Spain (930 km).",
      "path": [
        [
          43.03,
          -4.18
        ],
        [
          42.68,
          -2.95
        ],
        [
          42.47,
          -2.44
        ],
        [
          41.65,
          -0.89
        ],
        [
          41.23,
          0.12
        ],
        [
          40.72,
          0.86
        ]
      ],
      "lat": 41.65,
      "lon": -0.89
    },
    {
      "nameEs": "Duero",
      "nameEn": "Douro",
      "watershedEs": "Vertiente Atlántica",
      "watershedEn": "Atlantic Watershed",
      "length": 897,
      "sourceEs": "Picos de Urbión (Soria)",
      "mouthEs": "Oporto (Océano Atlántico)",
      "factEs": "Posee la cuenca hidrográfica más extensa de toda la Península Ibérica y atraviesa Castilla y León antes de entrar en Portugal.",
      "factEn": "Has the largest drainage basin on the Iberian Peninsula, crossing Castile and León before entering Portugal.",
      "path": [
        [
          41.98,
          -2.88
        ],
        [
          41.76,
          -2.47
        ],
        [
          41.65,
          -4.73
        ],
        [
          41.5,
          -5.74
        ],
        [
          41.15,
          -8.61
        ]
      ],
      "lat": 41.65,
      "lon": -4.73
    },
    {
      "nameEs": "Guadiana",
      "nameEn": "Guadiana",
      "watershedEs": "Vertiente Atlántica",
      "watershedEn": "Atlantic Watershed",
      "length": 744,
      "sourceEs": "Lagunas de Ruidera / Ojos del Guadiana",
      "mouthEs": "Ayamonte (Huelva)",
      "factEs": "Famoso por sus tramos subterráneos en La Mancha y por formar frontera natural entre España y Portugal en su tramo final.",
      "factEn": "Famous for its underground stretches in La Mancha and for forming the border with Portugal near its mouth.",
      "path": [
        [
          38.94,
          -2.86
        ],
        [
          39.0,
          -3.93
        ],
        [
          38.92,
          -6.34
        ],
        [
          38.88,
          -6.97
        ],
        [
          37.21,
          -7.4
        ]
      ],
      "lat": 38.92,
      "lon": -6.34
    },
    {
      "nameEs": "Guadalquivir",
      "nameEn": "Guadalquivir",
      "watershedEs": "Vertiente Atlántica",
      "watershedEn": "Atlantic Watershed",
      "length": 657,
      "sourceEs": "Sierra de Cazorla (Jaén)",
      "mouthEs": "Sanlúcar de Barrameda (Cádiz)",
      "factEs": "Es el único gran río navegable de España (hasta el puerto de Sevilla) y forma en su desembocadura las marismas de Doñana.",
      "factEn": "Spain's only major navigable river (up to Seville), forming the Doñana wetlands at its mouth.",
      "path": [
        [
          37.85,
          -2.95
        ],
        [
          37.88,
          -4.78
        ],
        [
          37.39,
          -5.98
        ],
        [
          36.79,
          -6.35
        ]
      ],
      "lat": 37.39,
      "lon": -5.98
    },
    {
      "nameEs": "Júcar",
      "nameEn": "Júcar",
      "watershedEs": "Vertiente Mediterránea",
      "watershedEn": "Mediterranean Watershed",
      "length": 498,
      "sourceEs": "Montes Universales (Cuenca)",
      "mouthEs": "Cullera (Valencia)",
      "factEs": "Nace muy cerca del Tajo en el Sistema Ibérico, pero vierte sus aguas hacia el mar Mediterráneo.",
      "factEn": "Rises near the Tagus in the Iberian System, yet flows east into the Mediterranean Sea.",
      "path": [
        [
          40.38,
          -1.86
        ],
        [
          39.65,
          -2.14
        ],
        [
          39.15,
          -1.68
        ],
        [
          39.17,
          -0.25
        ]
      ],
      "lat": 39.15,
      "lon": -1.68
    },
    {
      "nameEs": "Segura",
      "nameEn": "Segura",
      "watershedEs": "Vertiente Mediterránea",
      "watershedEn": "Mediterranean Watershed",
      "length": 325,
      "sourceEs": "Santiago-Pontones (Jaén)",
      "mouthEs": "Guardamar del Segura (Alicante)",
      "factEs": "Riega las fértiles huertas de Murcia y la Vega Baja del Segura en Alicante.",
      "factEn": "Irrigates the fertile agricultural orchards of Murcia and southern Alicante.",
      "path": [
        [
          38.1,
          -2.63
        ],
        [
          38.28,
          -1.96
        ],
        [
          37.99,
          -1.13
        ],
        [
          38.1,
          -0.65
        ]
      ],
      "lat": 37.99,
      "lon": -1.13
    },
    {
      "nameEs": "Miño",
      "nameEn": "Minho",
      "watershedEs": "Vertiente Atlántica",
      "watershedEn": "Atlantic Watershed",
      "length": 315,
      "sourceEs": "Pedregal de Irimia (Lugo)",
      "mouthEs": "A Guarda / Caminha (Atlántico)",
      "factEs": "Principal río de Galicia; su afluente el río Sil lleva más agua en su confluencia ('el Sil lleva el agua y el Miño la fama').",
      "factEn": "Galicia's main river; its tributary the Sil actually carries more water where they meet.",
      "path": [
        [
          43.2,
          -7.29
        ],
        [
          43.01,
          -7.56
        ],
        [
          42.34,
          -7.86
        ],
        [
          41.88,
          -8.87
        ]
      ],
      "lat": 42.34,
      "lon": -7.86
    },
    {
      "nameEs": "Nalón",
      "nameEn": "Nalón",
      "watershedEs": "Vertiente Cantábrica",
      "watershedEn": "Cantabrian Watershed",
      "length": 145,
      "sourceEs": "Puerto de Tarna (Asturias)",
      "mouthEs": "San Esteban de Pravia (Mar Cantábrico)",
      "factEs": "Es el río más largo y caudaloso de la vertiente cantábrica española.",
      "factEn": "The longest and most voluminous river of Spain's Cantabrian watershed.",
      "path": [
        [
          43.09,
          -5.22
        ],
        [
          43.28,
          -5.68
        ],
        [
          43.55,
          -6.08
        ]
      ],
      "lat": 43.28,
      "lon": -5.68
    }
  ],
  "landmarks": [
    {
      "nameEs": "Punta de Tarifa",
      "nameEn": "Punta de Tarifa",
      "typeEs": "Cabo / Punto extremo",
      "typeEn": "Cape / Extreme point",
      "regionEs": "Cádiz (Andalucía)",
      "factEs": "Es el punto más meridional de toda la Europa continental (36°00'N) y separa el Atlántico del Mediterráneo.",
      "factEn": "The southernmost point of mainland Europe (36°00'N), dividing the Atlantic and the Mediterranean.",
      "lat": 36.0,
      "lon": -5.61
    },
    {
      "nameEs": "Estaca de Bares",
      "nameEn": "Estaca de Bares",
      "typeEs": "Cabo / Punto extremo",
      "typeEn": "Cape / Extreme point",
      "regionEs": "A Coruña (Galicia)",
      "factEs": "Marca el punto más septentrional (más al norte) de la Península Ibérica.",
      "factEn": "Marks the northernmost point of the Iberian Peninsula.",
      "lat": 43.79,
      "lon": -7.69
    },
    {
      "nameEs": "Cabo de Creus",
      "nameEn": "Cap de Creus",
      "typeEs": "Cabo / Punto extremo",
      "typeEn": "Cape / Extreme point",
      "regionEs": "Girona (Cataluña)",
      "factEs": "Es el punto más oriental de la Península Ibérica, donde los Pirineos se hunden en el mar Mediterráneo.",
      "factEn": "The easternmost point of the Iberian Peninsula, where the Pyrenees meet the Mediterranean.",
      "lat": 42.32,
      "lon": 3.32
    },
    {
      "nameEs": "Cabo Finisterre",
      "nameEn": "Cape Finisterre",
      "typeEs": "Cabo",
      "typeEn": "Cape",
      "regionEs": "A Coruña (Galicia)",
      "factEs": "Los romanos lo llamaron Finis Terrae ('el fin de la tierra') en plena Costa da Morte gallega.",
      "factEn": "Named Finis Terrae ('end of the earth') by the Romans on Galicia's Costa da Morte.",
      "lat": 42.88,
      "lon": -9.27
    },
    {
      "nameEs": "Cabo de Gata",
      "nameEn": "Cabo de Gata",
      "typeEs": "Cabo volcánico",
      "typeEn": "Volcanic cape",
      "regionEs": "Almería (Andalucía)",
      "factEs": "Origen volcánico y el enclave más árido de la Europa continental.",
      "factEn": "Of volcanic origin and the driest coastal enclave in mainland Europe.",
      "lat": 36.72,
      "lon": -2.19
    },
    {
      "nameEs": "Condado de Treviño",
      "nameEn": "Enclave of Treviño",
      "typeEs": "Enclave territorial",
      "typeEn": "Territorial enclave",
      "regionEs": "Burgos (dentro de Álava)",
      "factEs": "Está rodeado completamente por la provincia de Álava (País Vasco), pero pertenece a Burgos (Castilla y León).",
      "factEn": "Completely surrounded by Álava (Basque Country), yet administratively part of Burgos (Castile and León).",
      "lat": 42.73,
      "lon": -2.75
    }
  ]
};
