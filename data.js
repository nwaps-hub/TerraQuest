/* Catálogo de países, capitales, banderas y ciudades con coordenadas reales */
const COUNTRIES = [
  { iso: "ESP", num: "724", es: "España", en: "Spain", capEs: "Madrid", capEn: "Madrid", flag: "🇪🇸", cont: "Europe", lat: 40.4, lon: -3.7, tier: 1,
    cities: [
      { name: "Madrid", lat: 40.4168, lon: -3.7038 },
      { name: "Sevilla", lat: 37.3891, lon: -5.9845 },
      { name: "Barcelona", lat: 41.3874, lon: 2.1686 },
      { name: "Valencia", lat: 39.4699, lon: -0.3763 },
      { name: "Cádiz", lat: 36.5271, lon: -6.2886 },
      { name: "León", lat: 42.5987, lon: -5.5671 }
    ]
  },
  { iso: "ITA", num: "380", es: "Italia", en: "Italy", capEs: "Roma", capEn: "Rome", flag: "🇮🇹", cont: "Europe", lat: 41.9, lon: 12.5, tier: 1,
    cities: [
      { name: "Roma", lat: 41.9028, lon: 12.4964 },
      { name: "Venecia", lat: 45.4408, lon: 12.3155 },
      { name: "Verona", lat: 45.4384, lon: 10.9916 },
      { name: "Padua", lat: 45.4064, lon: 11.8768 },
      { name: "Florencia", lat: 43.7696, lon: 11.2558 },
      { name: "Milán", lat: 45.4642, lon: 9.1900 }
    ]
  },
  { iso: "FRA", num: "250", es: "Francia", en: "France", capEs: "París", capEn: "Paris", flag: "🇫🇷", cont: "Europe", lat: 46.6, lon: 2.2, tier: 1,
    cities: [
      { name: "París", lat: 48.8566, lon: 2.3522 },
      { name: "Lyon", lat: 45.7640, lon: 4.8357 },
      { name: "Marsella", lat: 43.2965, lon: 5.3698 },
      { name: "Burdeos", lat: 44.8378, lon: -0.5792 }
    ]
  },
  { iso: "GBR", num: "826", es: "Reino Unido", en: "United Kingdom", capEs: "Londres", capEn: "London", flag: "🇬🇧", cont: "Europe", lat: 54.0, lon: -2.0, tier: 1,
    cities: [
      { name: "Londres", lat: 51.5072, lon: -0.1276 },
      { name: "Edimburgo", lat: 55.9533, lon: -3.1883 },
      { name: "Manchester", lat: 53.4808, lon: -2.2426 }
    ]
  },
  { iso: "DEU", num: "276", es: "Alemania", en: "Germany", capEs: "Berlín", capEn: "Berlin", flag: "🇩🇪", cont: "Europe", lat: 51.1, lon: 10.4, tier: 1,
    cities: [
      { name: "Berlín", lat: 52.5200, lon: 13.4050 },
      { name: "Múnich", lat: 48.1351, lon: 11.5820 },
      { name: "Kiel", lat: 54.3233, lon: 10.1228 },
      { name: "Lübeck", lat: 53.8655, lon: 10.6866 }
    ]
  },
  { iso: "PRT", num: "620", es: "Portugal", en: "Portugal", capEs: "Lisboa", capEn: "Lisbon", flag: "🇵🇹", cont: "Europe", lat: 39.5, lon: -8.0, tier: 1,
    cities: [
      { name: "Lisboa", lat: 38.7223, lon: -9.1393 },
      { name: "Oporto", lat: 41.1579, lon: -8.6291 },
      { name: "Faro", lat: 37.0194, lon: -7.9322 }
    ]
  },
  { iso: "NOR", num: "578", es: "Noruega", en: "Norway", capEs: "Oslo", capEn: "Oslo", flag: "🇳🇴", cont: "Europe", lat: 61.5, lon: 8.5, tier: 1,
    cities: [
      { name: "Oslo", lat: 59.9139, lon: 10.7522 },
      { name: "Geiranger", lat: 62.1008, lon: 7.2059 },
      { name: "Ålesund", lat: 62.4722, lon: 6.1495 },
      { name: "Flåm", lat: 60.8608, lon: 7.1118 }
    ]
  },
  { iso: "DNK", num: "208", es: "Dinamarca", en: "Denmark", capEs: "Copenhague", capEn: "Copenhagen", flag: "🇩🇰", cont: "Europe", lat: 56.0, lon: 10.0, tier: 1,
    cities: [{ name: "Copenhague", lat: 55.6761, lon: 12.5683 }]
  },
  { iso: "TUR", num: "792", es: "Turquía", en: "Turkey", capEs: "Ankara", capEn: "Ankara", flag: "🇹🇷", cont: "Asia", lat: 39.0, lon: 35.0, tier: 1,
    cities: [
      { name: "Estambul", lat: 41.0082, lon: 28.9784 },
      { name: "Ankara", lat: 39.9334, lon: 32.8597 },
      { name: "Capadocia", lat: 38.6431, lon: 34.8289 }
    ]
  },
  { iso: "USA", num: "840", es: "Estados Unidos", en: "United States", capEs: "Washington D. C.", capEn: "Washington, D.C.", flag: "🇺🇸", cont: "Americas", lat: 39.5, lon: -98.3, tier: 1,
    cities: [
      { name: "Nueva York", lat: 40.7128, lon: -74.0060 },
      { name: "Orlando", lat: 28.5383, lon: -81.3792 },
      { name: "Nashville", lat: 36.1627, lon: -86.7816 },
      { name: "Memphis", lat: 35.1495, lon: -90.0490 },
      { name: "Nueva Orleans", lat: 29.9511, lon: -90.0715 },
      { name: "Natchez", lat: 31.5604, lon: -91.4032 }
    ]
  },
  { iso: "CRI", num: "188", es: "Costa Rica", en: "Costa Rica", capEs: "San José", capEn: "San José", flag: "🇨🇷", cont: "Americas", lat: 9.9, lon: -84.1, tier: 1,
    cities: [
      { name: "San José", lat: 9.9281, lon: -84.0907 },
      { name: "Manuel Antonio", lat: 9.3923, lon: -84.1369 }
    ]
  },
  { iso: "MEX", num: "484", es: "México", en: "Mexico", capEs: "Ciudad de México", capEn: "Mexico City", flag: "🇲🇽", cont: "Americas", lat: 23.6, lon: -102.5, tier: 1,
    cities: [
      { name: "Ciudad de México", lat: 19.4326, lon: -99.1332 },
      { name: "Cancún", lat: 21.1619, lon: -86.8515 }
    ]
  },
  { iso: "ARG", num: "032", es: "Argentina", en: "Argentina", capEs: "Buenos Aires", capEn: "Buenos Aires", flag: "🇦🇷", cont: "Americas", lat: -34.6, lon: -64.0, tier: 1,
    cities: [{ name: "Buenos Aires", lat: -34.6037, lon: -58.3816 }]
  },
  { iso: "BRA", num: "076", es: "Brasil", en: "Brazil", capEs: "Brasilia", capEn: "Brasília", flag: "🇧🇷", cont: "Americas", lat: -14.2, lon: -51.9, tier: 1,
    cities: [{ name: "Río de Janeiro", lat: -22.9068, lon: -43.1729 }]
  },
  { iso: "JPN", num: "392", es: "Japón", en: "Japan", capEs: "Tokio", capEn: "Tokyo", flag: "🇯🇵", cont: "Asia", lat: 36.2, lon: 138.2, tier: 1,
    cities: [
      { name: "Tokio", lat: 35.6762, lon: 139.6503 },
      { name: "Kioto", lat: 35.0116, lon: 135.7681 },
      { name: "Osaka", lat: 34.6937, lon: 135.5023 }
    ]
  },
  { iso: "MAR", num: "504", es: "Marruecos", en: "Morocco", capEs: "Rabat", capEn: "Rabat", flag: "🇲🇦", cont: "Africa", lat: 31.8, lon: -7.1, tier: 1,
    cities: [
      { name: "Marrakech", lat: 31.6295, lon: -7.9811 },
      { name: "Tánger", lat: 35.7595, lon: -5.8340 }
    ]
  },
  { iso: "EGY", num: "818", es: "Egipto", en: "Egypt", capEs: "El Cairo", capEn: "Cairo", flag: "🇪🇬", cont: "Africa", lat: 26.8, lon: 30.8, tier: 1,
    cities: [{ name: "El Cairo", lat: 30.0444, lon: 31.2357 }]
  },
  { iso: "AUS", num: "036", es: "Australia", en: "Australia", capEs: "Canberra", capEn: "Canberra", flag: "🇦🇺", cont: "Oceania", lat: -25.3, lon: 133.8, tier: 1,
    cities: [{ name: "Sídney", lat: -33.8688, lon: 151.2093 }]
  },
  { iso: "CAN", num: "124", es: "Canadá", en: "Canada", capEs: "Ottawa", capEn: "Ottawa", flag: "🇨🇦", cont: "Americas", lat: 56.1, lon: -106.3, tier: 2, cities: [] },
  { iso: "GRC", num: "300", es: "Grecia", en: "Greece", capEs: "Atenas", capEn: "Athens", flag: "🇬🇷", cont: "Europe", lat: 39.1, lon: 21.8, tier: 2, cities: [] },
  { iso: "ISL", num: "352", es: "Islandia", en: "Iceland", capEs: "Reikiavik", capEn: "Reykjavík", flag: "🇮🇸", cont: "Europe", lat: 64.9, lon: -19.0, tier: 2, cities: [] },
  { iso: "CHE", num: "756", es: "Suiza", en: "Switzerland", capEs: "Berna", capEn: "Bern", flag: "🇨🇭", cont: "Europe", lat: 46.8, lon: 8.2, tier: 2, cities: [] },
  { iso: "NLD", num: "528", es: "Países Bajos", en: "Netherlands", capEs: "Ámsterdam", capEn: "Amsterdam", flag: "🇳🇱", cont: "Europe", lat: 52.1, lon: 5.3, tier: 2, cities: [] },
  { iso: "IND", num: "356", es: "India", en: "India", capEs: "Nueva Delhi", capEn: "New Delhi", flag: "🇮🇳", cont: "Asia", lat: 20.6, lon: 78.9, tier: 2, cities: [] },
  { iso: "CHN", num: "156", es: "China", en: "China", capEs: "Pekín", capEn: "Beijing", flag: "🇨🇳", cont: "Asia", lat: 35.8, lon: 104.2, tier: 2, cities: [] },
  { iso: "ZAF", num: "710", es: "Sudáfrica", en: "South Africa", capEs: "Pretoria", capEn: "Pretoria", flag: "🇿🇦", cont: "Africa", lat: -30.5, lon: 22.9, tier: 2, cities: [] },
  { iso: "NZL", num: "554", es: "Nueva Zelanda", en: "New Zealand", capEs: "Wellington", capEn: "Wellington", flag: "🇳🇿", cont: "Oceania", lat: -40.9, lon: 174.9, tier: 2, cities: [] }
];
