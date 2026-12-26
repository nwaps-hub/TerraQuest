/* Datos básicos y mini-guías completas de viaje para Destinos Especiales */
const COUNTRY_GUIDES = {
  "ESP": {
    "pop": "48,6 M",
    "langEs": "Español (y cooficiales)",
    "langEn": "Spanish (and co-official)",
    "currEs": "Euro (€)",
    "currEn": "Euro (€)",
    "area": "505.990 km²",
    "guide": {
      "summaryEs": "País mediterráneo y atlántico con 17 comunidades autónomas, 2 ciudades autónomas, un patrimonio histórico inmenso y una gastronomía de referencia mundial.",
      "summaryEn": "A Mediterranean and Atlantic country with 17 autonomous communities, 2 autonomous cities, rich heritage, and world-renowned cuisine.",
      "mustSeeEs": [
        "La Alhambra y el Albaicín (Granada)",
        "Sagrada Familia y Park Güell (Barcelona)",
        "Real Alcázar, Giralda y Plaza de España (Sevilla)",
        "Museo del Prado y Palacio Real (Madrid)",
        "Mezquita-Catedral (Córdoba) y Teide (Tenerife)"
      ],
      "mustSeeEn": [
        "The Alhambra & Albaicín (Granada)",
        "Sagrada Familia & Park Güell (Barcelona)",
        "Royal Alcázar, Giralda & Plaza de España (Seville)",
        "Prado Museum & Royal Palace (Madrid)",
        "Mosque-Cathedral (Córdoba) & Mount Teide (Tenerife)"
      ],
      "tipEs": "Ideal explorar por regiones: Andalucía, costa mediterránea, el norte verde (Asturias, Galicia, Cantabria) y los archipiélagos.",
      "tipEn": "Best explored by region: Andalusia, the Mediterranean coast, Green Spain in the north, and the islands.",
      "bestTimeEs": "Primavera (abril–junio) y otoño (septiembre–octubre), clima ideal en casi todo el país.",
      "foodEs": "Tortilla de patatas, paella valenciana, jamón ibérico, gazpacho andaluz y pulpo a la gallega.",
      "itineraryEs": "Día 1–2: Madrid (Prado, Retiro, Palacio Real) · Día 3–4: Sevilla y Córdoba · Día 5: Granada (Alhambra) · Día 6–7: Barcelona o costa mediterránea."
    }
  },
  "PRT": {
    "pop": "10,6 M",
    "langEs": "Portugués",
    "langEn": "Portuguese",
    "currEs": "Euro (€)",
    "currEn": "Euro (€)",
    "area": "92.212 km²",
    "guide": {
      "summaryEs": "El vecino atlántico de España combina ciudades históricas de azulejos y fado con el espectáculo volcánico del archipiélago de las Azores y Madeira.",
      "summaryEn": "Spain's Atlantic neighbor blends tiled historic cities and fado music with the volcanic wonders of the Azores and Madeira.",
      "mustSeeEs": [
        "Lagoa das Sete Cidades y Valle de Furnas (São Miguel, Azores)",
        "Poço da Ribeira do Ferreiro (Flores, Azores)",
        "Monte Pico (2.351 m, techo de Portugal)",
        "Torre de Belém, Alfama y Sintra (Lisboa)",
        "Ribeira y Puente Don Luis I (Oporto)"
      ],
      "mustSeeEn": [
        "Sete Cidades Lagoon & Furnas Valley (São Miguel, Azores)",
        "Poço da Ribeira do Ferreiro waterfalls (Flores, Azores)",
        "Mount Pico (2,351 m, highest peak in Portugal)",
        "Belém Tower, Alfama & Sintra (Lisbon)",
        "Ribeira & Dom Luís I Bridge (Porto)"
      ],
      "tipEs": "Las Azores están compuestas por 9 islas en tres grupos; Flores y Corvo ya descansan sobre la placa norteamericana.",
      "tipEn": "The Azores comprise 9 islands in three groups; Flores and Corvo already sit on the North American tectonic plate.",
      "bestTimeEs": "Mayo a septiembre (en Azores, junio–septiembre para menor lluvia y máxima floración de hortensias).",
      "foodEs": "Bacalhau à Brás, pastéis de nata, francesinha (Oporto) y Cozido das Furnas (Azores).",
      "itineraryEs": "Día 1–3: Lisboa y Sintra · Día 4–5: Oporto y Valle del Duero · Escapada Azores: 4 días en São Miguel (Sete Cidades, Furnas) + 2–3 días en Flores."
    }
  },
  "USA": {
    "pop": "335 M",
    "langEs": "Inglés (gran presencia del español)",
    "langEn": "English (widely spoken Spanish)",
    "currEs": "Dólar estadounidense ($)",
    "currEn": "US Dollar ($)",
    "area": "9.833.517 km²",
    "guide": {
      "summaryEs": "Gigante continental de 50 estados que va desde metrópolis icónicas y la ruta musical del sur hasta parques nacionales únicos.",
      "summaryEn": "A continental giant of 50 states spanning iconic metropolises, southern music highways, and extraordinary national parks.",
      "mustSeeEs": [
        "Gran Cañón del Colorado (Arizona)",
        "Parque Nacional de Yellowstone (Wyoming)",
        "Estatua de la Libertad y Central Park (Nueva York)",
        "Ruta musical: Nashville, Memphis y Nueva Orleans",
        "Everglades y Costa Espacial (Florida)"
      ],
      "mustSeeEn": [
        "Grand Canyon (Arizona)",
        "Yellowstone National Park (Wyoming)",
        "Statue of Liberty & Central Park (New York)",
        "Southern Music Trail: Nashville, Memphis & New Orleans",
        "Everglades & Space Coast (Florida)"
      ],
      "tipEs": "Ojo con las capitales estatales: muchas veces no son la ciudad más famosa (Albany en NY, Tallahassee en FL, Sacramento en CA).",
      "tipEn": "Watch out for state capitals: they are often not the largest city (Albany in NY, Tallahassee in FL, Sacramento in CA).",
      "bestTimeEs": "Primavera y otoño en ciudades y sur; verano para los grandes parques del norte como Yellowstone.",
      "foodEs": "Barbecue sureño, clam chowder (Nueva Inglaterra), beignets y gumbo (Nueva Orleans), tacos californianos.",
      "itineraryEs": "Ruta clásica Costa Este: Nueva York y Washington D. C. · Ruta del Sur: Nashville, Memphis y Nueva Orleans · Ruta Oeste: San Francisco, Gran Cañón y Las Vegas."
    }
  },
  "CAN": {
    "pop": "41 M",
    "langEs": "Inglés y Francés",
    "langEn": "English and French",
    "currEs": "Dólar canadiense (CAD $)",
    "currEn": "Canadian Dollar (CAD $)",
    "area": "9.984.670 km²",
    "guide": {
      "summaryEs": "El segundo país más extenso del planeta, formado por 10 provincias y 3 territorios, famoso por sus lagos turquesa, bosques y auroras boreales.",
      "summaryEn": "The world's second-largest country, made up of 10 provinces and 3 territories, known for turquoise lakes, vast forests, and northern lights.",
      "mustSeeEs": [
        "Parque Nacional Banff y Lago Louise (Alberta)",
        "Cataratas del Niágara y Torre CN (Ontario)",
        "Ciudad de Quebec y Viejo Montreal (Quebec)",
        "Bahía de Fundy (mareas más altas del mundo)",
        "Yellowknife para ver auroras boreales"
      ],
      "mustSeeEn": [
        "Banff National Park & Lake Louise (Alberta)",
        "Niagara Falls & CN Tower (Ontario)",
        "Quebec City & Old Montreal (Quebec)",
        "Bay of Fundy (world's highest tides)",
        "Yellowknife for the Northern Lights"
      ],
      "tipEs": "Canadá tiene más lagos que el resto de los países del mundo juntos y su costa es la más larga del planeta.",
      "tipEn": "Canada has more lakes than the rest of the world combined and boasts the longest coastline on Earth.",
      "bestTimeEs": "Junio a septiembre para parques y lagos turquesa; invierno para esquí y auroras boreales en Yellowknife.",
      "foodEs": "Poutine (patatas con queso fresco y salsa gravy), jarabe de arce puro y salmón ahumado del Pacífico.",
      "itineraryEs": "Este: Toronto, Cataratas del Niágara, Ottawa, Montreal y Quebec · Oeste: Calgary, Parque Nacional Banff, Lago Louise y Vancouver."
    }
  },
  "ITA": {
    "pop": "58,9 M",
    "langEs": "Italiano",
    "langEn": "Italian",
    "currEs": "Euro (€)",
    "currEn": "Euro (€)",
    "area": "301.340 km²",
    "guide": {
      "summaryEs": "Una península con forma de bota en el corazón del Mediterráneo: la mayor concentración de arte, historia clásica y gastronomía icónica del mundo.",
      "summaryEn": "A boot-shaped peninsula at the heart of the Mediterranean, packed with classical history, Renaissance art, and iconic cuisine.",
      "mustSeeEs": [
        "Coliseo, Foro Romano y Palatino (Roma)",
        "Basílica de San Marcos y Gran Canal (Venecia)",
        "Duomo de Florencia y Torre Inclinada (Toscana)",
        "Verona, ciudad de Romeo y Julieta (Véneto)",
        "Volcán Etna (Sicilia) y ruinas de Pompeya (Campania)"
      ],
      "mustSeeEn": [
        "Colosseum, Roman Forum & Palatine Hill (Rome)",
        "St. Mark's Basilica & Grand Canal (Venice)",
        "Florence Duomo & Leaning Tower of Pisa (Tuscany)",
        "Verona, city of Romeo and Juliet (Veneto)",
        "Mount Etna (Sicily) & Pompeii ruins (Campania)"
      ],
      "tipEs": "Italia alberga dos estados independientes en su interior: Ciudad del Vaticano (en Roma) y San Marino.",
      "tipEn": "Italy completely encloses two independent microstates: Vatican City (in Rome) and San Marino.",
      "bestTimeEs": "Abril–junio y septiembre–octubre para evitar aglomeraciones y calor intenso en verano.",
      "foodEs": "Carbonara romana auténtica, pizza napolitana, risotto alla milanese, pasta fresca y gelato artesanal.",
      "itineraryEs": "Día 1–3: Roma y Vaticano · Día 4–5: Florencia y Pisa (Toscana) · Día 6–7: Venecia y Verona."
    }
  },
  "JPN": {
    "pop": "123,7 M",
    "langEs": "Japonés",
    "langEn": "Japanese",
    "currEs": "Yen japonés (¥)",
    "currEn": "Japanese Yen (¥)",
    "area": "377.975 km²",
    "guide": {
      "summaryEs": "El 'País del Sol Naciente' es un archipiélago de más de 14.000 islas donde conviven templos milenarios, volcanes nevados y la tecnología más avanzada.",
      "summaryEn": "The 'Land of the Rising Sun' is an archipelago of over 14,000 islands where ancient temples, snowy volcanoes, and cutting-edge tech coexist.",
      "mustSeeEs": [
        "Monte Fuji (3.776 m, cumbre nacional)",
        "Cruce de Shibuya y santuario Meiji (Tokio)",
        "Santuario Fushimi Inari y bosque de bambú (Kioto)",
        "Castillo de Osaka y barrio de Dōtonbori",
        "Torii flotante de Miyajima (Hiroshima)"
      ],
      "mustSeeEn": [
        "Mount Fuji (3,776 m, Japan's highest peak)",
        "Shibuya Crossing & Meiji Shrine (Tokyo)",
        "Fushimi Inari Shrine & bamboo grove (Kyoto)",
        "Osaka Castle & Dōtonbori district",
        "Miyajima Floating Torii Gate (Hiroshima)"
      ],
      "tipEs": "Sus trenes bala Shinkansen conectan casi todo el país a más de 300 km/h con una puntualidad legendaria.",
      "tipEn": "Japan's Shinkansen bullet trains link most of the country at over 300 km/h with legendary punctuality.",
      "bestTimeEs": "Primavera (marzo–abril, cerezos en flor sakura) y otoño (octubre–noviembre, hojas rojas momiji).",
      "foodEs": "Ramen, sushi, okonomiyaki, takoyaki (Osaka) y dulces de té matcha en Kioto.",
      "itineraryEs": "Día 1–4: Tokio (Shibuya, Asakusa, Meiji) · Día 5: Monte Fuji / Hakone · Día 6–8: Kioto (Fushimi Inari, Arashiyama) · Día 9–10: Osaka y Hiroshima/Miyajima."
    }
  },
  "EGY": {
    "pop": "114,5 M",
    "langEs": "Árabe egipcio",
    "langEn": "Egyptian Arabic",
    "currEs": "Libra egipcia (EGP)",
    "currEn": "Egyptian Pound (EGP)",
    "area": "1.002.450 km²",
    "guide": {
      "summaryEs": "Cuna de una de las civilizaciones más antiguas y fascinantes de la humanidad, articulada en torno al río Nilo, el desierto del Sáhara y el mar Rojo.",
      "summaryEn": "Cradle of one of humanity's oldest civilizations, shaped by the Nile River, the Sahara Desert, and the Red Sea.",
      "mustSeeEs": [
        "Pirámides y Gran Esfinge de Guiza (El Cairo)",
        "Gran Museo Egipcio (GEM) y bazar de Khan el-Khalili",
        "Templo de Karnak, Luxor y Valle de los Reyes",
        "Templos colosales de Abu Simbel (Asuán)",
        "Crucero tradicional en faluca o motonave por el Nilo"
      ],
      "mustSeeEn": [
        "Pyramids & Great Sphinx of Giza (Cairo)",
        "Grand Egyptian Museum (GEM) & Khan el-Khalili bazaar",
        "Karnak Temple, Luxor & Valley of the Kings",
        "Colossal Temples of Abu Simbel (Aswan)",
        "Traditional Nile river cruise"
      ],
      "tipEs": "Madruga para visitar Guiza y los templos del sur: evitarás el calor intenso y disfrutarás de la mejor luz para fotos.",
      "tipEn": "Start early when visiting Giza and southern temples to avoid peak heat and catch the best light.",
      "bestTimeEs": "Octubre a abril (temperaturas suaves para visitar templos y el desierto).",
      "foodEs": "Koshari (plato nacional con arroz, lentejas y pasta), falafel egipcio (ta'ameya) y té con menta.",
      "itineraryEs": "Día 1–3: El Cairo, Guiza y Museo Egipcio · Día 4–6: Crucero por el Nilo (Luxor–Edfu–Kom Ombo–Asuán) · Día 7: Abu Simbel · Opcional: Mar Rojo o Alejandría."
    }
  }
};
