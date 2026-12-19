import { TripItinerary, Accommodation, WeatherLocationInfo } from '../types/itinerary';

export const WEATHER_DATA: Record<string, WeatherLocationInfo> = {
  Tokyo: {
    location: 'Tokio',
    temp: '6°C / 11°C',
    condition: 'Soleado / Frío moderado',
    clothingRecommendation: 'Frío moderado: abrigo cálido, bufanda y capas térmicas ligeras.',
    iconName: 'Sun'
  },
  Fujikawaguchiko: {
    location: 'Kawaguchiko / Monte Fuji',
    temp: '-2°C / 5°C',
    condition: 'Helado / Posibilidad de nieve',
    clothingRecommendation: 'Nieve y frío helado: abrigo térmico pesado, gorro, guantes y mallas térmicas.',
    iconName: 'Snowflake'
  },
  Takayama: {
    location: 'Takayama / Alpes Japoneses',
    temp: '-4°C / 3°C',
    condition: 'Nieve / Frío extremo',
    clothingRecommendation: 'Nieve intensa / Abrigo térmico de montaña, botas antideslizantes y capas Heattech.',
    iconName: 'Snowflake'
  },
  Kyoto: {
    location: 'Kioto',
    temp: '2°C / 9°C',
    condition: 'Despejado / Frío seco',
    clothingRecommendation: 'Frío seco: abrigo, bufanda, guantes y calzado cómodo para caminar.',
    iconName: 'Wind'
  },
  Osaka: {
    location: 'Osaka',
    temp: '3°C / 10°C',
    condition: 'Soleado / Frío templado',
    clothingRecommendation: 'Frío moderado: chaqueta resistente, bufanda y ropa cómoda de invierno.',
    iconName: 'Sun'
  },
  Kamakura: {
    location: 'Kamakura',
    temp: '5°C / 11°C',
    condition: 'Brisa marina / Frío suave',
    clothingRecommendation: 'Brisa costera: cortavientos cálido, abrigo y calzado ligero.',
    iconName: 'CloudSun'
  }
};

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: 'hotel-1',
    name: 'Tokyo Disney Resort Toy Story Hotel',
    kanjiName: '東京ディズニーリゾート・トイ・ストーリーホテル',
    japaneseAddress: '〒279-8511 千葉県浦安市舞浜1-47',
    englishAddress: '1-47 Maihama, Urayasu, Chiba 279-8511',
    check_in: '2026-12-21',
    check_out: '2026-12-23',
    nearestStation: 'Estación Bayside (Disney Resort Line) / Estación Maihama (JR Keiyo Line)'
  },
  {
    id: 'hotel-2',
    name: 'Toyoko Inn Tokyo Akiba Asakusabashi-eki Higashi-guchi',
    kanjiName: '東横INN東京秋葉浅草橋駅東口',
    japaneseAddress: '〒111-0052 東京都台東区柳橋2-14-4',
    englishAddress: '2-14-4 Yanagibashi, Taito-ku, Tokyo 111-0052, Japan',
    check_in: '2026-12-23',
    check_out: '2026-12-28',
    nearestStation: 'Estación JR / Toei Asakusabashi (Salida Higashi-guchi / Este)'
  },
  {
    id: 'hotel-3',
    name: 'Kawaguchiko Country Cottage Ban',
    kanjiName: '河口湖カントリーコテージBan',
    japaneseAddress: '〒401-0304 山梨県南都留郡富士河口湖町河口2092',
    englishAddress: '2092 Kawaguchi, Fujikawaguchiko, Minamitsuru District, Yamanashi 401-0304',
    check_in: '2026-12-28',
    check_out: '2026-12-30',
    nearestStation: 'Estación Kawaguchiko (Fujikyu Railway)'
  },
  {
    id: 'hotel-4',
    name: 'Kouya (Takayama)',
    kanjiName: '旅荘 耕や (高山)',
    japaneseAddress: '〒506-0000 岐阜県高山市本町',
    englishAddress: 'Honmachi, Takayama, Gifu 506-0000',
    check_in: '2026-12-30',
    check_out: '2027-01-02',
    nearestStation: 'Estación JR Takayama (Línea Principal Takayama)'
  },
  {
    id: 'hotel-5',
    name: 'Kamon Inn Toji Higashi',
    kanjiName: 'カモンイン 東寺東 (京都)',
    japaneseAddress: '〒601-8428 京都府京都市南区東寺東門前町41',
    englishAddress: '41 Tojihigashimonzencho, Minami Ward, Kyoto 601-8428',
    check_in: '2027-01-02',
    check_out: '2027-01-07',
    nearestStation: 'Estación Kintetsu Toji / Estación JR Kyoto'
  },
  {
    id: 'hotel-6',
    name: 'Henn na Hotel Osaka Shinsaibashi',
    kanjiName: '変なホテル大阪 心斎橋',
    japaneseAddress: '〒542-0081 大阪府大阪市中央区南船場3-5-2',
    englishAddress: '3-5-2 Minamisenba, Chuo Ward, Osaka 542-0081',
    check_in: '2027-01-07',
    check_out: '2027-01-10',
    nearestStation: 'Estación Shinsaibashi (Osaka Metro Midosuji Line)'
  },
  {
    id: 'hotel-7',
    name: 'Hotel Vista Tokyo Tsukiji',
    kanjiName: 'ホテルビスタ東京築地',
    japaneseAddress: '〒104-0045 東京都中央区築地4-15-1',
    englishAddress: '4-15-1 Tsukiji, Chuo Ward, Tokyo 104-0045',
    check_in: '2027-01-10',
    check_out: '2027-01-13',
    nearestStation: 'Estación Tsukijishijo (Línea Toei Oedo) / Estación Tsukiji (Línea Hibiya)'
  }
];

export const ACCOMMODATIONS_MAP: Record<string, Accommodation> = ACCOMMODATIONS.reduce((acc, current) => {
  acc[current.id] = current;
  return acc;
}, {} as Record<string, Accommodation>);

export const TRIP_DATA: TripItinerary = {
  "id": "japan-2026-2027",
  "title": "Itinerario Completo de Viaje a Japón 2026-2027",
  "start_date": "2026-12-20",
  "end_date": "2027-01-13",
  "totalDays": 25,
  "stages": [
    {
      "stage_id": 0,
      "name": "¡Comienza la Aventura! Rumbo a Japón",
      "subtitle": "Etapa 0",
      "dateRange": "20 Dic",
      "start_date": "2026-12-20",
      "end_date": "2026-12-20",
      "accommodations": [],
      "days": [
        {
          "dayIndex": 0,
          "date": "2026-12-20",
          "formattedDate": "Domingo, 20 de Diciembre de 2026",
          "shortDate": "20 Dic",
          "title": "Despegue desde Málaga (AGP) ✈️ Tokio (HND)",
          "location": "Málaga / Vuelo",
          "accommodationId": "",
          "activities": [
            {
              "id": "act-0-1",
              "title": "Despegue desde Málaga (AGP) ✈️ Tokio (HND)",
              "locationQuery": "Aeropuerto de Málaga AGP",
              "type": "transit",
              "learnInfo": {
                "title": "¡Aprender: Bienvenida e Inmersión Cultural!",
                "subtitle": "Etapa 0 • Málaga (AGP) ✈️ Tokio (HND)",
                "summary": "¡Llegó el gran día! Dejamos Málaga y cruzamos medio planeta hacia la tierra de los samuráis, el anime y los templos milenarios.",
                "pills": [
                  {
                    "label": "Datos Geográficos Sorprendentes",
                    "text": "Japón es un archipiélago con más de 14.000 islas, aunque casi toda la población vive en las 4 más grandes.",
                    "type": "geography"
                  },
                  {
                    "label": "Cultura del Silencio y el Respeto",
                    "text": "En los medios de transporte públicos no se habla por teléfono ni se escucha música sin auriculares. El silencio es un regalo de respeto hacia los demás.",
                    "type": "etiquette"
                  },
                  {
                    "label": "El Misterio de las Papeleras Ausentes",
                    "text": "No hay papeleras en la calle por motivos de seguridad desde 1995. Cada persona lleva una bolsa pequeña en su mochila para guardar su basura hasta regresar al hotel o usar los cubos junto a los Konbini (tiendas 24 horas).",
                    "type": "cultural"
                  },
                  {
                    "label": "Dato Divertido / Kawaii",
                    "text": "¿Sabías que en Japón hay más de 4 millones de máquinas expendedoras? ¡Puedes comprar café hirviendo o sopa caliente en lata directamente de la máquina en la calle durante el invierno!",
                    "type": "funFact"
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      "stage_id": 1,
      "name": "Tokio (Primera Parte), Disney y Tsukuba",
      "subtitle": "Etapa 1",
      "dateRange": "21 – 27 Dic",
      "start_date": "2026-12-21",
      "end_date": "2026-12-27",
      "accommodations": [
        {
          "id": "hotel-1",
          "name": "Tokyo Disney Resort Toy Story Hotel",
          "kanjiName": "東京ディズニーリゾート・トイ・ストーリーホテル",
          "japaneseAddress": "〒279-8511 千葉県浦安市舞浜1-47",
          "englishAddress": "1-47 Maihama, Urayasu, Chiba 279-8511",
          "check_in": "2026-12-21",
          "check_out": "2026-12-23",
          "nearestStation": "Estación Bayside (Disney Resort Line) / Estación Maihama (JR Keiyo Line)"
        },
        {
          "id": "hotel-2",
          "name": "Toyoko Inn Tokyo Akiba Asakusabashi-eki Higashi-guchi",
          "kanjiName": "東横INN東京秋葉浅草橋駅東口",
          "japaneseAddress": "〒111-0052 東京都台東区柳橋2-14-4",
          "englishAddress": "2-14-4 Yanagibashi, Taito-ku, Tokyo 111-0052, Japan",
          "check_in": "2026-12-23",
          "check_out": "2026-12-28",
          "nearestStation": "Estación JR / Toei Asakusabashi (Salida Higashi-guchi / Este)"
        }
      ],
      "days": [
        {
          "dayIndex": 1,
          "date": "2026-12-21",
          "formattedDate": "Lunes, 21 de Diciembre de 2026",
          "shortDate": "21 Dic",
          "title": "Llegada y Disney Resort",
          "location": "Tokyo",
          "accommodationId": "hotel-1",
          "transport": {
            "id": "transport-1",
            "title": "Haneda → Tokyo Disney Resort",
            "status": "pending",
            "passengers": "2 adultos y 2 niños",
            "note": "Limousine Bus directo al hotel. Falta la hora de llegada del vuelo para fijar el horario. Las tarjetas Suica Child se tramitan en Haneda (ver Pre-Viaje).",
            "segments": [
              {
                "id": "transport-1-1",
                "mode": "bus",
                "label": "Limousine Bus a Tokyo Disney Resort",
                "from": "Aeropuerto de Haneda (HND)",
                "fromKanji": "羽田空港",
                "fromQuery": "Haneda Airport Terminal 3",
                "to": "Toy Story Hotel (Tokyo Disney Resort)",
                "toKanji": "トイ・ストーリーホテル",
                "toQuery": "Tokyo Disney Resort Toy Story Hotel"
              }
            ]
          },
          "activities": [
            {
              "id": "act-1-1",
              "title": "Llegada al Aeropuerto de Haneda",
              "locationQuery": "Haneda Airport Tokyo",
              "type": "transit",
              "learnInfo": {
                "title": "Llegada al Aeropuerto de Haneda",
                "subtitle": "21 de Diciembre • Tokio",
                "summary": "Uno de los aeropuertos más modernos y eficientes del mundo, construido en gran parte sobre terrenos ganados al mar en la Bahía de Tokio.",
                "pills": [
                  {
                    "label": "Dato curioso",
                    "text": "¡Tiene una zona comercial dentro llamada Edokōji que recrea una calle tradicional de la época de los samuráis!",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-1-2",
              "title": "Traslado y Check-in en Hotel Tokyo Disney Resort",
              "locationQuery": "Tokyo Disney Resort Toy Story Hotel",
              "type": "hotel",
              "learnInfo": {
                "title": "Tokyo Disney Resort Toy Story Hotel",
                "subtitle": "21 de Diciembre • Disney Resort",
                "summary": "Un hotel temático donde te sientes del tamaño de un juguete.",
                "pills": [
                  {
                    "label": "Dato Kawaii",
                    "text": "El patio del hotel cuenta con figuras gigantes de Woody, Buzz Lightyear y los marcianitos de tres ojos. ¡Parece un escenario de película real!",
                    "type": "funFact"
                  }
                ]
              }
            }
          ],
          "shops": [
            {
              "id": "shop-1-1",
              "name": "Bon Voyage Disney Store",
              "category": "Tienda Oficial Disney",
              "note": "Tienda gigante fuera del parque para comprar orejitas y merchandising previo.",
              "locationQuery": "Bon Voyage Maihama"
            }
          ],
          "restaurants": [
            {
              "id": "rest-1221-r1",
              "name": "Tonkatsu Wako (Ikspiari)",
              "specialty": "Tonkatsu clásico en cadena seria",
              "recommendation": "Opción sencilla y segura para la noche de llegada (lunes): lomo o filete empanado con arroz, col y miso a voluntad. A los niños les encaja. No es una joya gastronómica, pero es comida honesta a 5 min del hotel. Precio orientativo ¥1.500-2.200.",
              "locationQuery": "Tonkatsu Wako Ikspiari Maihama",
              "meal": "cena",
              "top": true,
              "price": "¥1.500-2.200",
              "suggestedTime": "19:00",
              "verify": true
            }
          ]
        },
        {
          "dayIndex": 2,
          "date": "2026-12-22",
          "formattedDate": "Martes, 22 de Diciembre de 2026",
          "shortDate": "22 Dic",
          "title": "Tokyo Disneyland",
          "location": "Tokyo",
          "accommodationId": "hotel-1",
          "activities": [
            {
              "id": "act-2-1",
              "title": "Tokyo Disneyland: entrada anticipada (Happy Entry) y apertura",
              "locationQuery": "Tokyo Disneyland",
              "type": "theme_park",
              "practical": {
                "reservation": "required",
                "hours": "Parque 9:00–21:00 (22 dic)",
                "note": "Entrada con fecha obligatoria. Con el Toy Story Hotel tenéis Happy Entry: entrada especial hacia las 8:45, unos 15 minutos antes que el resto (no está garantizado). Recoged antes en recepción el Special Entrance Pass de cada persona de 4 años o más: solo vale el día impreso. Dejad instalada la app Tokyo Disney Resort con una tarjeta guardada (algunas necesitan 3D Secure) para comprar Premier Access al entrar."
              },
              "learnInfo": {
                "title": "Tokyo Disneyland",
                "subtitle": "22 de Diciembre • Parque Temático",
                "summary": "Inaugurado en 1983, fue el primer parque Disney construido fuera de Estados Unidos.",
                "pills": [
                  {
                    "label": "Dato de Etiqueta",
                    "text": "A diferencia de otros parques del mundo, en Japón los visitantes extienden mantas de picnic en el suelo horas antes del desfile y se sientan en completo orden para no tapar la vista a los de atrás.",
                    "type": "etiquette"
                  },
                  {
                    "label": "Comida imperdible",
                    "text": "Las palomitas de sabores estrambóticos. Encontraréis carritos con sabor a curry, té matcha, miel, caramelo salado y salsa de soja con mantequilla.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "08:45"
            },
            {
              "id": "act-2-2",
              "title": "Jungle Cruise (Adventureland)",
              "locationQuery": "Jungle Cruise Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "09:00",
              "practical": {
                "note": "Primera parada, nada más entrar. Sin altura mínima."
              }
            },
            {
              "id": "act-2-3",
              "title": "Big Thunder Mountain (Westernland)",
              "locationQuery": "Big Thunder Mountain Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "09:35",
              "practical": {
                "note": "Altura mínima: unos 102 cm. Medid a James antes de ir. Premier Access: ¥1.500 por persona."
              }
            },
            {
              "id": "act-2-4",
              "title": "Splash Mountain (Critter Country)",
              "locationQuery": "Splash Mountain Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "10:20",
              "practical": {
                "note": "Altura mínima: unos 89 cm. Moja un poco y a esta hora hace más frío: llevad poncho y ropa seca. Si no os apetece mojaros, dejadla para después de comer. Premier Access: ¥1.500 por persona."
              }
            },
            {
              "id": "act-2-5",
              "title": "Beaver Brothers Explorer Canoes (Critter Country)",
              "locationQuery": "Beaver Brothers Explorer Canoes Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "10:55",
              "practical": {
                "note": "Se rema entre todos. Sin altura mínima. Comprobad en la app que está operando: puede cerrar por viento o frío."
              }
            },
            {
              "id": "act-2-6",
              "title": "Comida temprana",
              "locationQuery": "Tokyo Disneyland restaurants",
              "type": "food",
              "suggestedTime": "11:35",
              "practical": {
                "note": "Comed antes de las 12:00 para evitar la hora punta. Mirad el restaurante recomendado en la ficha del día."
              }
            },
            {
              "id": "act-2-7",
              "title": "Pooh's Hunny Hunt (Fantasyland)",
              "locationQuery": "Pooh's Hunny Hunt Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "12:30",
              "practical": {
                "note": "Sin altura mínima. A estas horas suele tener cola: si pasa de 60 minutos, Premier Access ¥1.500 por persona."
              }
            },
            {
              "id": "act-2-8",
              "title": "Enchanted Tale of Beauty and the Beast (Fantasyland)",
              "locationQuery": "Enchanted Tale of Beauty and the Beast Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "13:20",
              "practical": {
                "note": "Opcional. A esta hora la cola suele ser larga: si pasa de 60 minutos, saltadla. Sin altura mínima. Premier Access: ¥2.500 por persona."
              }
            },
            {
              "id": "act-2-9",
              "title": "it's a small world (Fantasyland)",
              "locationQuery": "it's a small world Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "14:10",
              "practical": {
                "note": "Cola corta casi todo el día. Sin altura mínima."
              }
            },
            {
              "id": "act-2-10",
              "title": "Haunted Mansion Holiday Nightmare (Fantasyland)",
              "locationQuery": "Haunted Mansion Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "14:40",
              "practical": {
                "note": "Versión navideña, solo hasta el 7 de enero de 2027. Sin altura mínima. Premier Access: ¥1.000 por persona."
              }
            },
            {
              "id": "act-2-11",
              "title": "Roger Rabbit's Car Toon Spin (Toontown)",
              "locationQuery": "Roger Rabbit's Car Toon Spin Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "15:30",
              "practical": {
                "note": "Sin altura mínima. A las 15:30 pasa el desfile Harmony in Color: no lo he incluido para ganar tiempo."
              }
            },
            {
              "id": "act-2-12",
              "title": "Gadget's Go Coaster (Toontown)",
              "locationQuery": "Gadget's Go Coaster Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "16:00",
              "practical": {
                "note": "Altura mínima: unos 89 cm."
              }
            },
            {
              "id": "act-2-13",
              "title": "Goofy's Paint 'n' Play House (Toontown)",
              "locationQuery": "Goofy's Paint n Play House Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "16:30",
              "practical": {
                "note": "Sin altura mínima. Se puede recortar si vais justos de tiempo."
              }
            },
            {
              "id": "act-2-14",
              "title": "Monsters, Inc. Ride & Go Seek! (Tomorrowland)",
              "locationQuery": "Monsters Inc Ride and Go Seek Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "17:00",
              "practical": {
                "note": "Sin altura mínima. Premier Access: ¥1.000 por persona."
              }
            },
            {
              "id": "act-2-15",
              "title": "The Happy Ride with Baymax (Tomorrowland)",
              "locationQuery": "The Happy Ride with Baymax Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "17:30",
              "practical": {
                "note": "Sin altura mínima. Suele tener cola: Premier Access ¥1.500 por persona."
              }
            },
            {
              "id": "act-2-16",
              "title": "Cena y sitio para el desfile",
              "locationQuery": "Tokyo Disneyland restaurants",
              "type": "food",
              "suggestedTime": "17:55",
              "practical": {
                "note": "Cenad pronto. Sentaos en la ruta hacia las 18:30: en Japón se espera sentado en el suelo."
              }
            },
            {
              "id": "act-2-17",
              "title": "Tokyo Disneyland Electrical Parade Dreamlights",
              "locationQuery": "Tokyo Disneyland Electrical Parade Dreamlights",
              "type": "theme_park",
              "suggestedTime": "19:00",
              "practical": {
                "hours": "19:00 (unos 45 min)",
                "note": "Versión especial de Navidad, una vez al día. Premier Access (zona reservada): ¥2.500 por persona."
              }
            },
            {
              "id": "act-2-18",
              "title": "Fuegos «Starbright Christmas» y cierre del parque",
              "locationQuery": "Tokyo Disneyland",
              "type": "theme_park",
              "suggestedTime": "20:30",
              "practical": {
                "hours": "20:30 (unos 5 min). Cierre 21:00",
                "note": "Se cancela si hay viento. Ese día no hay otros fuegos artificiales. Marchad en cuanto acaben para evitar la aglomeración de salida."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-2-1",
              "name": "World Bazaar Shops",
              "category": "Merchandising Disney",
              "note": "Recuerdos exclusivos de San Valentín / Navidad de Tokyo Disney Resort.",
              "locationQuery": "World Bazaar Tokyo Disneyland"
            }
          ],
          "restaurants": [
            {
              "id": "rest-2-1",
              "name": "Queen of Hearts Banquet Hall",
              "specialty": "Comida Temática Alicia en el País de las Maravillas",
              "recommendation": "Probar la tarta de queso de la Reina de Corazones y el bistec.",
              "locationQuery": "Queen of Hearts Banquet Hall Tokyo Disneyland",
              "meal": "comida"
            },
            {
              "id": "rest-1222-r2",
              "name": "Jolly Food Plaza (Shepherd's Pie y Chunk Cookie navideños)",
              "specialty": "Snacks navideños del parque",
              "recommendation": "Puesto en la explanada del castillo con productos solo de Navidad: shepherd's pie (¥900), galleta tipo stollen (¥700) y donuts. Churros de chocolate (¥600) y Hot Yuzu Matcha (¥750) se venden en varios puntos. Bueno para el hueco de media tarde entre Toontown y Tomorrowland.",
              "locationQuery": "Jolly Food Plaza Tokyo Disneyland",
              "meal": "merienda",
              "top": true,
              "price": "¥600-900",
              "suggestedTime": "15:00"
            },
            {
              "id": "rest-1222-r3",
              "name": "Ice Cream Cones (Special Sundae navideño)",
              "specialty": "Helado con churros de chocolate",
              "recommendation": "Sundae especial de Navidad (soft de chocolate con churros, ¥900). Alternativa dulce para los niños.",
              "locationQuery": "Ice Cream Cones Tokyo Disneyland",
              "meal": "merienda",
              "price": "¥900"
            },
            {
              "id": "rest-1222-r1",
              "name": "Camp Woodchuck Kitchen (Holiday Party Bucket)",
              "specialty": "Cubo de pollo y acompañamientos",
              "recommendation": "Cena rápida dentro del parque antes del desfile: el Holiday Party Bucket navideño cuesta ¥2.800 y se comparte entre los cuatro (verificado en guía de menús navideños 2026). Fácil para niños, se come de pie o en mesas exteriores. Disponible durante el evento (hasta el 25 dic).",
              "locationQuery": "Camp Woodchuck Kitchen Tokyo Disneyland",
              "meal": "cena",
              "top": true,
              "price": "¥700-1.000 (cubo ¥2.800 para compartir)",
              "suggestedTime": "17:55"
            }
          ],
          "planNote": "Parque 9:00–21:00 con Happy Entry por el Toy Story Hotel. Recorrido en un solo sentido, sin retroceder: Adventureland (Jungle Cruise), Westernland (Big Thunder), Critter Country (Splash y canoas), Fantasyland (Pooh, Bella y la Bestia, Small World, Haunted Mansion), Toontown y Tomorrowland. Las horas son estimaciones, no colas oficiales: ajustad con la app. Bella y la Bestia queda como opcional dentro de Fantasyland. He dejado fuera los desfiles de las 12:45 (Toys Wondrous Christmas!) y las 15:30 (Harmony in Color); Dreamlights y los fuegos sí están. Premier Access (de pago, por persona, un pase cada 60 minutos): no compréis ninguno de entrada. El que más compensa es el de Pooh si a mediodía la cola pasa de 60 minutos. Cerradas temporalmente: Swiss Family Treehouse y Cinderella's Fairy Tale Hall.",
          "planB": "Si vais justos de tiempo, recortad por este orden: Goofy's Paint 'n' Play House, Bella y la Bestia, Beaver Brothers Canoes y Small World. Si llueve: Jungle Cruise, Big Thunder, Splash y las canoas quedan al aire libre; dejad Haunted Mansion, Monsters, Inc., Baymax y Roger Rabbit para esas horas."
        },
        {
          "dayIndex": 3,
          "date": "2026-12-23",
          "formattedDate": "Miércoles, 23 de Diciembre de 2026",
          "shortDate": "23 Dic",
          "title": "Tokyo DisneySea y Traslado a Tokio Centro",
          "location": "Tokyo",
          "accommodationId": "hotel-2",
          "activities": [
            {
              "id": "act-3-1",
              "title": "Tokyo DisneySea: llegada a la puerta (sin entrada anticipada)",
              "locationQuery": "Tokyo DisneySea",
              "type": "theme_park",
              "practical": {
                "reservation": "required",
                "hours": "Parque 9:00–21:00 (23 dic)",
                "note": "Entrada con fecha obligatoria. El Happy Entry del Toy Story Hotel vale solo para Disneyland: en DisneySea no tenéis acceso temprano. Llegad hacia las 8:15 a la cola de seguridad (el parque puede admitir antes de la apertura sin aviso). Es día de check-out: dejad las maletas en la consigna del hotel o enviadlas, y comprobadlo antes con el hotel."
              },
              "learnInfo": {
                "title": "Tokyo DisneySea",
                "subtitle": "23 de Diciembre • Parque Temático",
                "summary": "El único parque Disney del planeta ambientado exclusivamente en mitos y leyendas del océano. Es considerado por los expertos como el parque temático con mejor diseño del mundo.",
                "pills": [
                  {
                    "label": "Dato curioso",
                    "text": "El volcán del centro (Mount Prometheus) erupciona con fuego real y un estruendo gigante a lo largo del día.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "08:15"
            },
            {
              "id": "act-3-3",
              "title": "Toy Story Mania! (American Waterfront)",
              "locationQuery": "Toy Story Mania Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "09:15",
              "practical": {
                "note": "Id directos al abrir: es la que más cola acumula con el día. Sin altura mínima. Si ya hay más de 60 minutos, Premier Access: ¥2.000 por persona."
              }
            },
            {
              "id": "act-3-4",
              "title": "Journey to the Center of the Earth (Mysterious Island)",
              "locationQuery": "Journey to the Center of the Earth Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "10:45",
              "practical": {
                "note": "Altura mínima: unos 117 cm. Lily sube seguro; si James no llega, un adulto se queda con él y vais por turnos (contad el doble de tiempo). Premier Access: ¥2.000 por persona."
              }
            },
            {
              "id": "act-3-5",
              "title": "Comida",
              "locationQuery": "Vulcania Restaurant Tokyo DisneySea",
              "type": "food",
              "suggestedTime": "12:00",
              "practical": {
                "note": "Vulcania Restaurant está en Mysterious Island, justo en la ruta. Mirad el restaurante recomendado en la ficha del día."
              }
            },
            {
              "id": "act-3-6",
              "title": "Indiana Jones Adventure (Lost River Delta)",
              "locationQuery": "Indiana Jones Adventure Temple of the Crystal Skull Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "13:00",
              "practical": {
                "note": "Reabrió el 30 de noviembre de 2026 tras unos 15 meses cerrada, así que esperad colas largas. Altura mínima: unos 117 cm, como Journey: si James no llega, id por turnos. Premier Access: ¥1.500 por persona."
              }
            },
            {
              "id": "act-3-7",
              "title": "Rapunzel's Lantern Festival (Fantasy Springs)",
              "locationQuery": "Rapunzel's Lantern Festival Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "14:30",
              "practical": {
                "note": "Se entra a Fantasy Springs por el camino entre Lost River Delta y Arabian Coast. Sin altura mínima. Premier Access: ¥2.000 por persona."
              }
            },
            {
              "id": "act-3-8",
              "title": "Peter Pan's Never Land Adventure (Fantasy Springs)",
              "locationQuery": "Peter Pan's Never Land Adventure Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "15:15",
              "practical": {
                "note": "Sin altura mínima. Premier Access: ¥2.000 por persona."
              }
            },
            {
              "id": "act-3-9",
              "title": "Fairy Tinker Bell's Busy Buggies (Fantasy Springs)",
              "locationQuery": "Fairy Tinker Bell's Busy Buggies Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "16:00",
              "practical": {
                "note": "Sin altura mínima. La web de Fantasy Springs dice que solo se entra con un Standby Pass gratuito, aunque la página actual de Standby Pass no lo menciona: abrid la app por la mañana y, si lo pide, cogedlo."
              }
            },
            {
              "id": "act-3-10",
              "title": "Jumpin' Jellyfish (Mermaid Lagoon)",
              "locationQuery": "Jumpin' Jellyfish Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "16:40",
              "practical": {
                "note": "Se llega pasando por Arabian Coast. Sin altura mínima. Mermaid Lagoon es casi todo interior."
              }
            },
            {
              "id": "act-3-11",
              "title": "Flounder's Flying Fish Coaster (Mermaid Lagoon)",
              "locationQuery": "Flounder's Flying Fish Coaster Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "17:10",
              "practical": {
                "note": "Altura mínima: unos 89 cm."
              }
            },
            {
              "id": "act-3-12",
              "title": "Blowfish Balloon Race (Mermaid Lagoon)",
              "locationQuery": "Blowfish Balloon Race Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "17:40",
              "practical": {
                "note": "Sin altura mínima. Se puede recortar si vais justos de tiempo."
              }
            },
            {
              "id": "act-3-13",
              "title": "Cena temprana en Mediterranean Harbor",
              "locationQuery": "Mediterranean Harbor Tokyo DisneySea",
              "type": "food",
              "suggestedTime": "18:05",
              "practical": {
                "note": "Cenad pronto y buscad sitio para Believe! hacia las 18:50."
              }
            },
            {
              "id": "act-3-14",
              "title": "Believe! Sea of Dreams",
              "locationQuery": "Believe Sea of Dreams Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "19:30",
              "practical": {
                "hours": "19:30",
                "note": "Colocaos en Mediterranean Harbor o en el puente a Mysterious Island. Hay Premier Access (¥2.500), pero las guías no recomiendan pagarlo."
              }
            },
            {
              "id": "act-3-15",
              "title": "Starbright Christmas y Sparkling Jubilee Night",
              "locationQuery": "Tokyo DisneySea",
              "type": "theme_park",
              "suggestedTime": "20:15",
              "practical": {
                "hours": "Sparkling Jubilee Night: 20:15 y 20:55. Starbright Christmas: 20:30 (unos 5 min). Cierre 21:00",
                "note": "Starbright se cancela si hay viento. Podéis salir tras los fuegos para evitar la aglomeración: os esperan unos 60 minutos hasta el hotel."
              }
            },
            {
              "id": "act-3-2",
              "title": "Traslado y Check-in en Toyoko Inn Tokyo Akiba Asakusabashi-eki Higashi-guchi",
              "locationQuery": "Toyoko Inn Tokyo Akiba Asakusabashi-eki Higashi-guchi",
              "type": "hotel",
              "learnInfo": {
                "title": "Hotel Toyoko Inn Akiba Asakusabashi Station East Exit",
                "subtitle": "23 de Diciembre • Tokio Centro",
                "summary": "Vuestro cuartel general en Tokio para la primera semana.",
                "pills": [
                  {
                    "label": "Dato Cultural",
                    "text": "Los hoteles Toyoko Inn son famosos por ofrecer un desayuno tradicional japonés gratuito por las mañanas, incluyendo boles de arroz, sopa de miso y encurtidos.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "21:15",
              "practical": {
                "note": "Desde Maihama hay aproximadamente 1 hora hasta Asakusabashi: comprobad la ruta en el móvil."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-3-1",
              "name": "Emporio (DisneySea)",
              "category": "Duffy & Friends Merch",
              "note": "Productos exclusivos de Duffy, ShellieMay y Gelatoni.",
              "locationQuery": "Emporio Tokyo DisneySea"
            }
          ],
          "restaurants": [
            {
              "id": "rest-3-1",
              "name": "Vulcania Restaurant",
              "specialty": "Comida China Temática Mysterious Island",
              "recommendation": "Menú en la cueva volcánica del Capitán Nemo.",
              "locationQuery": "Vulcania Restaurant Tokyo DisneySea",
              "meal": "comida"
            },
            {
              "id": "rest-1223-r3",
              "name": "Chocolate Churros y Hot Yuzu Matcha (puestos del parque)",
              "specialty": "Churros navideños y bebida caliente",
              "recommendation": "Churros de chocolate ¥600 en varios puntos de DisneySea; Hot Yuzu Matcha ¥750 en Hudson River Harvest, Bayside Takeout y Yucatan Base Camp Grill. Buen snack para el frío entre Fantasy Springs y Mermaid Lagoon.",
              "locationQuery": "Hudson River Harvest Tokyo DisneySea",
              "meal": "merienda",
              "top": true,
              "price": "¥600-750",
              "suggestedTime": "16:30"
            },
            {
              "id": "rest-1223-r1",
              "name": "Lookout Cookout (Holiday Party Bucket)",
              "specialty": "Cubo de pollo estilo BBQ",
              "recommendation": "Cubo navideño ¥2.800 (salsa BBQ y guarniciones distintas al de Disneyland). Rápido, apto para niños, ideal si queréis cenar sin perder atracciones. Sitio en Mermaid Lagoon/Mysterious Island zona (confirmar en app).",
              "locationQuery": "Lookout Cookout Tokyo DisneySea",
              "meal": "cena",
              "top": true,
              "price": "¥700-1.000 (cubo ¥2.800 para compartir)",
              "suggestedTime": "18:05"
            },
            {
              "id": "rest-1223-r2",
              "name": "Ristorante di Canaletto",
              "specialty": "Italiano en Mediterranean Harbor",
              "recommendation": "Opción sentada y con más calidad: Special Pasta Set navideño ¥4.200 (set ¥6.200). Requiere reserva por prioridad en la app/web de Disney. Solo si queréis cena más pausada.",
              "locationQuery": "Ristorante di Canaletto Tokyo DisneySea",
              "meal": "cena",
              "reservation": "required",
              "reserveHow": "Reserva de restaurante en la web/app oficial de Tokyo Disney Resort (se abre 60 días antes).",
              "price": "¥4.200-6.200",
              "suggestedTime": "18:05"
            }
          ],
          "planNote": "Parque 9:00–21:00 sin entrada anticipada (vuestro Toy Story Hotel no la da en DisneySea). Recorrido en un solo sentido, siguiendo los puertos del parque: American Waterfront (Toy Story Mania), Mysterious Island (Journey), Lost River Delta (Indiana Jones), Fantasy Springs (Rapunzel, Peter Pan, Tinker Bell, a la que se entra entre Lost River Delta y Arabian Coast) y Mermaid Lagoon. Termináis cerca de Mediterranean Harbor para Believe!. Las horas son estimaciones, no colas oficiales: ajustad con la app. Premier Access (de pago, por persona, un pase cada 60 minutos): el que más compensa es Toy Story Mania si hay cola larga al abrir; Indiana Jones también si tiene mucha cola. Atracciones del parque que no están en vuestra lista: Frozen Journey, Soaring, Tower of Terror y Raging Spirits. Cerradas temporalmente: Big City Vehicles y Mermaid Lagoon Theater.",
          "planB": "Si Fantasy Springs tiene mucha cola por la tarde, comprad Premier Access solo para Rapunzel o Peter Pan. Si recortáis, quitad Blowfish Balloon Race y Tinker Bell. Con viento se cancelan los fuegos de Starbright."
        },
        {
          "dayIndex": 4,
          "date": "2026-12-24",
          "formattedDate": "Jueves, 24 de Diciembre de 2026",
          "shortDate": "24 Dic",
          "title": "Nochebuena: Shibuya → Harajuku → Roppongi",
          "location": "Tokyo",
          "accommodationId": "hotel-2",
          "activities": [
            {
              "id": "act-4-7",
              "title": "Estatua de Hachiko",
              "locationQuery": "Hachiko Statue Shibuya Station",
              "type": "sights",
              "learnInfo": {
                "title": "Estatua de Hachiko",
                "subtitle": "24 de Diciembre • Shibuya",
                "summary": "La estatua del perro Akita más fiel de la historia, frente a la estación de Shibuya.",
                "pills": [
                  {
                    "label": "Dato Emotivo",
                    "text": "Hachiko esperaba cada tarde en esta estación a su dueño, el profesor Hidesaburō Ueno. Aunque el profesor falleció en 1925, Hachiko siguió acudiendo durante casi diez años.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Cultural",
                    "text": "La estatua actual es de 1948: la original de 1934 se fundió durante la guerra. Hoy es el punto de quedada más famoso de Tokio, junto a la salida Hachikō de la estación JR.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "09:15"
            },
            {
              "id": "act-4-4",
              "title": "Cruce de Shibuya (Shibuya Scramble)",
              "locationQuery": "Shibuya Crossing Tokyo",
              "type": "sights",
              "learnInfo": {
                "title": "Cruce de Shibuya (Shibuya Scramble)",
                "subtitle": "24 de Diciembre • Shibuya",
                "summary": "El cruce peatonal más concurrido del planeta: con cada semáforo en verde pueden cruzar hasta 3.000 personas desde todas las direcciones a la vez.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Todos los semáforos para vehículos se ponen en rojo a la vez y la gente cruza incluso en diagonal. Pese al caos aparente, todo fluye con una coordinación sorprendente.",
                    "type": "funFact"
                  },
                  {
                    "label": "Consejo para Fotos",
                    "text": "Para verlo desde arriba, además de Shibuya SKY, las ventanas y pasarelas de los edificios frente al cruce ofrecen buenas vistas.",
                    "type": "general"
                  }
                ]
              },
              "suggestedTime": "09:30"
            },
            {
              "id": "act-4-5",
              "title": "Mirador Shibuya SKY",
              "locationQuery": "Shibuya Sky Tokyo",
              "type": "sights",
              "practical": {
                "hours": "10:00–22:30 (última entrada 21:20)",
                "closed": "Cierra el 1 de enero",
                "reservation": "recommended",
                "note": "Entrada con hora fija. Online, adultos: 2.700 ¥ antes de las 15:00 y 3.400 ¥ desde las 15:00. Las entradas infantiles solo se venden en taquilla el mismo día; menores de 5 años gratis. El tramo del atardecer (sobre las 16:30 en diciembre) se agota primero.",
                "bookingUrl": "https://www.shibuya-scramble-square.com/sky/en/"
              },
              "learnInfo": {
                "title": "Shibuya SKY",
                "subtitle": "24 de Diciembre • Shibuya",
                "summary": "El mirador al aire libre de la azotea de Shibuya Scramble Square, a 229 metros de altura, con vistas de 360° sobre el cruce, Harajuku y toda la ciudad.",
                "pills": [
                  {
                    "label": "Consejo Práctico",
                    "text": "Las entradas son con hora fija y las franjas del atardecer se agotan rápido: reservadlas online con antelación. Arriba hace viento y frío, así que id bien abrigados.",
                    "type": "general"
                  },
                  {
                    "label": "Dato Curioso",
                    "text": "Con el cielo despejado se puede ver el Monte Fuji en el horizonte; en invierno el aire es más limpio y hay más probabilidades de lograrlo.",
                    "type": "geography"
                  }
                ]
              },
              "suggestedTime": "10:00"
            },
            {
              "id": "act-4-8",
              "title": "Nintendo TOKYO (Shibuya PARCO)",
              "locationQuery": "Nintendo TOKYO Shibuya PARCO",
              "type": "shopping",
              "learnInfo": {
                "title": "Nintendo TOKYO",
                "subtitle": "24 de Diciembre • Shibuya PARCO (6F)",
                "summary": "La primera tienda oficial de Nintendo en Japón, abierta en 2019 en la planta 6 de Shibuya PARCO, con juegos, consolas y merchandising exclusivo de Japón.",
                "pills": [
                  {
                    "label": "Cultura Pop",
                    "text": "Por la tienda veréis figuras a gran tamaño de Mario, Link y la chica Inkling de Splatoon: ideales para la foto familiar.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Peluches, chapas y llaveros son lo más vendido, y hay artículos que solo se encuentran en Japón. En esa misma planta está el Pokémon Center.",
                    "type": "general"
                  }
                ]
              },
              "suggestedTime": "11:15"
            },
            {
              "id": "act-4-9",
              "title": "Pokémon Center Shibuya (Shibuya PARCO)",
              "locationQuery": "Pokemon Center Shibuya",
              "type": "shopping",
              "learnInfo": {
                "title": "Pokémon Center Shibuya",
                "subtitle": "24 de Diciembre • Shibuya PARCO (6F)",
                "summary": "La tienda oficial de Pokémon de Shibuya, en la misma planta que Nintendo TOKYO, con peluches, cartas y artículos propios de esta tienda.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Un Mewtwo gigante da la bienvenida en la entrada de la tienda: parada obligatoria para la foto.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Está a pocos pasos de Nintendo TOKYO, así que se pueden visitar seguidas. En fechas señaladas puede haber cola para entrar.",
                    "type": "general"
                  }
                ]
              },
              "suggestedTime": "11:45"
            },
            {
              "id": "act-4-16",
              "title": "Jump Shop (Shibuya PARCO)",
              "locationQuery": "JUMP SHOP Shibuya PARCO",
              "type": "shopping",
              "practical": {
                "hours": "10:00–21:00"
              },
              "learnInfo": {
                "title": "Jump Shop Shibuya PARCO",
                "subtitle": "24 de Diciembre • Shibuya PARCO (6F)",
                "summary": "La tienda oficial de Weekly Shōnen Jump (editorial Shueisha), con merchandising de ONE PIECE, My Hero Academia y otras series, en la planta 6 de Shibuya PARCO.",
                "pills": [
                  {
                    "label": "Dato Cultural",
                    "text": "Weekly Shōnen Jump es la revista semanal donde nacieron series como Dragon Ball, Naruto y One Piece.",
                    "type": "cultural"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "La tienda abre de 10:00 a 21:00. Si la dejáis para el final del día, llegad con margen antes del cierre.",
                    "type": "general"
                  }
                ]
              },
              "suggestedTime": "12:15"
            },
            {
              "id": "act-4-15",
              "title": "ONE PIECE Mugiwara Store (Shibuya)",
              "locationQuery": "ONE PIECE Mugiwara Store Shibuya",
              "type": "shopping",
              "learnInfo": {
                "title": "ONE PIECE Mugiwara Store (Shibuya)",
                "subtitle": "24 de Diciembre • Shibuya • MAGNET by SHIBUYA109",
                "summary": "La tienda oficial de ONE PIECE de Shibuya, a un paso del cruce, con merchandising del manga y anime, máquinas gachapon y figuras a tamaño real.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Hay figuras a tamaño real de personajes como Chopper y Zoro para haceros fotos con la tripulación.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Cultural",
                    "text": "'Mugiwara' significa 'sombrero de paja': es el nombre con el que se conoce a la tripulación de Luffy. Confirmad horario y planta en la web oficial antes de ir.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "12:45"
            },
            {
              "id": "act-4-1",
              "title": "Santuario Meiji Jingu",
              "locationQuery": "Meiji Jingu Shrine Tokyo",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Meiji Jingu",
                "subtitle": "24 de Diciembre • Harajuku",
                "summary": "Un frondoso bosque sagrado de más de 100.000 árboles en mitad de la megalópolis, dedicado a los espíritus del Emperador Meiji y la Emperatriz Shōken.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Al entrar veréis un muro enorme con barriles de sake decorados (Kazaridaru), donados anualmente a los dioses del santuario.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "14:15"
            },
            {
              "id": "act-4-2",
              "title": "Calle Takeshita (Harajuku)",
              "locationQuery": "Takeshita Street Harajuku",
              "type": "sights",
              "learnInfo": {
                "title": "Calle Takeshita (Harajuku)",
                "subtitle": "24 de Diciembre • Harajuku",
                "summary": "La cuna mundial de la moda Kawaii, subculturas juveniles y estética alternativa.",
                "pills": [
                  {
                    "label": "Dato Divertido",
                    "text": "Aquí es obligatorio probar las crepes japonesas enrolladas en forma de cono de Marion Crêpes, rellenas de tarta de queso entera, nata y fruta.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "15:15"
            },
            {
              "id": "act-4-10",
              "title": "Harry Potter Shop Harajuku",
              "locationQuery": "Harry Potter Shop Harajuku",
              "type": "shopping",
              "practical": {
                "hours": "11:00–21:00"
              },
              "learnInfo": {
                "title": "Harry Potter Shop Harajuku",
                "subtitle": "24 de Diciembre • Harajuku",
                "summary": "La primera tienda insignia de Harry Potter en Japón, inaugurada en agosto de 2025 en Harajuku y ambientada en el Bosque Prohibido.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Dentro hay árboles altos, búhos de aspecto muy real y criaturas mágicas, con Buckbeak el hipogrifo como estrella de la exposición.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Tiene un bar de Butterbeer para hacer una pausa y un bollo exclusivo de Harajuku con forma de Buckbeak, sabor pizza. Abre de 11:00 a 21:00.",
                    "type": "general"
                  }
                ]
              },
              "suggestedTime": "15:45"
            },
            {
              "id": "act-4-11",
              "title": "Kiddy Land Harajuku",
              "locationQuery": "Kiddy Land Harajuku",
              "type": "shopping",
              "learnInfo": {
                "title": "Kiddy Land Harajuku",
                "subtitle": "24 de Diciembre • Omotesando",
                "summary": "Una de las jugueterías más famosas de Tokio, en plena avenida Omotesando, con varias plantas llenas de personajes: Sanrio (Hello Kitty), Studio Ghibli, Snoopy, Rilakkuma y más.",
                "pills": [
                  {
                    "label": "Dato Divertido",
                    "text": "Es parada obligada para los peques: buscad los rincones dedicados a Hello Kitty y a Totoro y sus amigos de Studio Ghibli.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Está en la propia avenida, así que encaja a la perfección en el paseo de Omotesando antes de coger el metro.",
                    "type": "general"
                  }
                ]
              },
              "suggestedTime": "16:15"
            },
            {
              "id": "act-4-3",
              "title": "Avenida Omotesando",
              "locationQuery": "Omotesando Avenue Tokyo",
              "type": "sights",
              "learnInfo": {
                "title": "Avenida Omotesando",
                "subtitle": "24 de Diciembre • Omotesando",
                "summary": "Un elegante bulevar bordeado de zelkovas (keyaki), a menudo comparado con los Campos Elíseos de París.",
                "pills": [
                  {
                    "label": "Dato Cultural",
                    "text": "Su nombre significa 'camino de aproximación frontal': nació como el acceso principal al santuario Meiji, que acabáis de visitar.",
                    "type": "cultural"
                  },
                  {
                    "label": "Dato Arquitectónico",
                    "text": "Es un escaparate de arquitectura de autor: fijaos en Omotesando Hills (Tadao Ando) y en el edificio de Tod's (Toyo Ito).",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "16:30"
            },
            {
              "id": "act-4-6",
              "title": "Roppongi Hills e Iluminaciones Navideñas",
              "locationQuery": "Roppongi Hills Mori Tower",
              "type": "sights",
              "learnInfo": {
                "title": "Roppongi Hills",
                "subtitle": "24 de Diciembre • Roppongi",
                "summary": "El complejo urbano vanguardista de la Mori Tower, con tiendas, jardines y, en Navidad, iluminaciones y ambiente festivo.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Junto a la Mori Tower os espera Maman, la gigantesca araña de bronce de Louise Bourgeois, de unos 10 metros de altura.",
                    "type": "funFact"
                  },
                  {
                    "label": "Navidad",
                    "text": "Cada Navidad se organiza una iluminación en la calle Keyakizaka y un mercadillo navideño. Confirmad fechas y horarios en la web oficial del complejo.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "20:00"
            },
            {
              "id": "act-4-14",
              "title": "Torre de Tokio",
              "locationQuery": "Tokyo Tower",
              "type": "sights",
              "practical": {
                "hours": "9:00–23:00 (última entrada 30 min antes)",
                "note": "Abre todos los días. Main Deck (150 m) desde 1.500 ¥ adultos. Entradas online en en.tokyotower.co.jp/fee/"
              },
              "learnInfo": {
                "title": "Torre de Tokio",
                "subtitle": "24 de Diciembre • Shiba / Roppongi",
                "summary": "El símbolo de la ciudad desde 1958, de 333 metros y pintada de rojo anaranjado y blanco, visible desde Roppongi Hills.",
                "pills": [
                  {
                    "label": "Dato Arquitectónico",
                    "text": "Se inspiró en la Torre Eiffel de París, pero es unos 3 metros más alta. Se construyó en 1958 como torre de antenas de televisión.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Tiene dos miradores (Main Deck a 150 m y Top Deck a 250 m). Su iluminación nocturna cambia según la época del año y en Navidad suele lucir versiones especiales.",
                    "type": "general"
                  }
                ]
              },
              "suggestedTime": "21:00"
            }
          ],
          "shops": [
            {
              "id": "shop-4-2",
              "name": "Nintendo TOKYO (Shibuya PARCO)",
              "category": "Gaming & Pop Culture",
              "note": "Planta 6 de Shibuya PARCO. Figuras de Mario, Link y Splatoon y merchandising exclusivo de Japón.",
              "locationQuery": "Nintendo TOKYO Shibuya PARCO"
            },
            {
              "id": "shop-4-4",
              "name": "Pokémon Center Shibuya",
              "category": "Pokémon",
              "note": "Planta 6 de Shibuya PARCO, con un Mewtwo gigante en la entrada.",
              "locationQuery": "Pokemon Center Shibuya"
            },
            {
              "id": "shop-4-5",
              "name": "Harry Potter Shop Harajuku",
              "category": "Harry Potter",
              "note": "Tienda insignia ambientada en el Bosque Prohibido, con bar de Butterbeer. Abre de 11:00 a 21:00.",
              "locationQuery": "Harry Potter Shop Harajuku"
            },
            {
              "id": "shop-4-3",
              "name": "Kiddy Land Harajuku",
              "category": "Juguetes y Personajes",
              "note": "4 plantas de Sanrio, Studio Ghibli, Snoopy y Rilakkuma.",
              "locationQuery": "Kiddy Land Harajuku"
            },
            {
              "id": "shop-4-6",
              "name": "ONE PIECE Mugiwara Store Shibuya",
              "category": "Anime & Manga",
              "note": "Merchandising oficial de ONE PIECE, gachapon y figuras a tamaño real, junto al cruce de Shibuya.",
              "locationQuery": "ONE PIECE Mugiwara Store Shibuya"
            },
            {
              "id": "shop-4-7",
              "name": "Jump Shop (Shibuya PARCO)",
              "category": "Anime & Manga",
              "note": "Planta 6 de Shibuya PARCO. Merchandising de Weekly Shōnen Jump; abre de 10:00 a 21:00.",
              "locationQuery": "JUMP SHOP Shibuya PARCO"
            },
            {
              "id": "shop-4-1",
              "name": "MEGA Don Quijote Shibuya",
              "category": "Compras Generales / Tax Free",
              "note": "Tienda gigante de 8 plantas con cosmética, dulces y merchandising.",
              "locationQuery": "MEGA Don Quijote Shibuya"
            }
          ],
          "restaurants": [
            {
              "id": "rest-4-v2-2",
              "name": "Maisen Aoyama Honten",
              "specialty": "Tonkatsu en un antiguo baño público",
              "recommendation": "Cerca de Omotesando, buena parada de merienda o cena temprana. Comprobar horario.",
              "locationQuery": "Maisen Aoyama Honten Tonkatsu",
              "meal": "comida",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Puede haber cola al mediodía; probar llegar antes de las 12:00 o por la tarde.",
              "price": "¥2.000-3.000",
              "suggestedTime": "13:30",
              "verify": true
            },
            {
              "id": "rest-1224-r1",
              "name": "AFURI Harajuku",
              "specialty": "Ramen ligero de yuzu",
              "recommendation": "Ramen suave de caldo claro con yuzu, abierto todos los días, incluso festivos, 10:00-23:00. Sin reserva y no fumadores. Valoración moderada (Tabelog 3.24), pero rápido y cerca del santuario Meiji.",
              "locationQuery": "AFURI Harajuku",
              "meal": "comida",
              "price": "¥1.000-1.999",
              "suggestedTime": "13:30"
            },
            {
              "id": "rest-1224-r4",
              "name": "Mizuho (Harajuku)",
              "specialty": "Daifuku tradicional",
              "recommendation": "Tienda de dulces japoneses de Harajuku con 3.79 en Tabelog, especialidad daifuku. Para llevar y comer en la calle. Alternativa menos tópica que los crepes de Takeshita.",
              "locationQuery": "Mizuho daifuku Harajuku",
              "meal": "merienda",
              "top": true,
              "price": "¥300-1.000",
              "suggestedTime": "15:00",
              "verify": true
            },
            {
              "id": "rest-1224-r5",
              "name": "HIGASHIYA man",
              "specialty": "Bollos al vapor y dulces",
              "recommendation": "Dulce tradicional moderno en Omotesando (Tabelog 3.70); cierra los martes, así que abre el 24. Va bien al pasear por Omotesando a las 16:45.",
              "locationQuery": "HIGASHIYA man Omotesando",
              "meal": "merienda",
              "price": "¥500-1.000",
              "suggestedTime": "16:45",
              "verify": true
            },
            {
              "id": "rest-1224-booked",
              "name": "Maruyama (てしごと料理 まる山)",
              "specialty": "Cocina japonesa casera, pescado y tofu",
              "recommendation": "CENA DE NOCHEBUENA YA RESERVADA para 4, jueves 24 dic a las 18:00. Cocina japonesa casera con foco en el pescado, y platos de tofu y verduras. Minami-Aoyama 2-14-15 (edificio Igarashi, planta baja), a 2 min de la estación de Gaienmae (línea Ginza, salida 4A). Cena de 17:30 a 22:00 (último pedido 21:00) de lunes a viernes; cierra sábados, domingos y festivos. Precio de unos ¥8.000–15.000 por persona más 10% de cargo de mesa. Con niños os dan una sala privada: es tranquilo, pero piden no hacer ruido. Reserva por teléfono (050-5596-2273). Para tu mujer vegetariana no hay información publicada: avisad por teléfono (sin carne ni pescado, el dashi no importa).",
              "locationQuery": "Teshigoto Ryori Maruyama Minamiaoyama 2-14-15 Minato City Tokyo",
              "meal": "cena",
              "top": true,
              "booked": true,
              "reservation": "required",
              "reserveHow": "Reservado para 4 a las 18:00. Teléfono: 050-5596-2273.",
              "price": "¥8.000-15.000",
              "suggestedTime": "18:00",
              "verify": true
            }
          ],
          "planNote": "Ruta en una sola dirección, sin volver atrás: Shibuya por la mañana, Harajuku por la tarde y Roppongi al anochecer. Cena de Nochebuena ya reservada a las 18:00 en Maruyama (Aoyama, cerca de Gaienmae), así que cerráis Omotesandō hacia las 16:30 y cenáis antes de ver las luces de Roppongi Hills (hacia las 20:00, con la iluminación hasta el 25 dic). La Torre de Tokio a las 21:00 es opcional si los niños aguantan: comprobad su horario ese día y volved al hotel de Asakusabashi en metro. Reservad también las entradas de Shibuya Sky. Si el día pesa, lo recortable es Harry Potter Shop y Kiddy Land.",
          "planB": "Si llueve: más tiempo dentro de Shibuya PARCO y Shibuya Sky (reservada), y en Roppongi Hills las galerías cubiertas."
        },
        {
          "dayIndex": 5,
          "date": "2026-12-25",
          "formattedDate": "Viernes, 25 de Diciembre de 2026",
          "shortDate": "25 Dic",
          "title": "Tsukuba Space Center, Nagareyama y Kita-Senju",
          "location": "Tokyo",
          "accommodationId": "hotel-2",
          "weatherLocation": "Tsukuba",
          "activities": [
            {
              "id": "act-5-1",
              "title": "JAXA Tsukuba Space Center: Space Dome y cohete H-II",
              "locationQuery": "JAXA Tsukuba Space Center Space Dome",
              "type": "culture",
              "suggestedTime": "10:00",
              "practical": {
                "hours": "10:00–17:00",
                "reservation": "none",
                "note": "Entrada gratuita y sin reserva para el Space Dome, la tienda Planet Cube y el cohete H-II de Rocket Plaza (sin visita guiada). Calcular unas 1 h 45 min. Cierra días sueltos y del 29 dic al 3 ene: comprobar el calendario oficial o llamar al 029-868-2023. Audioguía en inglés en el móvil. La tienda cierra a las 16:30."
              },
              "learnInfo": {
                "title": "JAXA Tsukuba Space Center",
                "subtitle": "25 de Diciembre • Tsukuba",
                "summary": "El mayor centro de investigación espacial de Japón. En el Space Dome hay réplicas de satélites y motores de cohete, y en el exterior un cohete H-II de unos 50 m.",
                "pills": [
                  {
                    "label": "Dato Espacial",
                    "text": "El cohete H-II de la entrada mide unos 50 metros y pesa 260 toneladas. Se construyó para pruebas en tierra.",
                    "type": "funFact"
                  },
                  {
                    "label": "Misión de los peques",
                    "text": "Buscad el modelo a escala real del módulo Kibo, el laboratorio japonés de la Estación Espacial Internacional, y la comida de astronautas de la tienda Planet Cube.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-5-2",
              "title": "Tsukuba Expo Center (museo de ciencia y planetario)",
              "locationQuery": "Tsukuba Expo Center",
              "type": "culture",
              "suggestedTime": "12:15",
              "practical": {
                "hours": "9:50–17:00 (última entrada 30 min antes)",
                "reservation": "none",
                "note": "A 5 min a pie de la estación de Tsukuba y de Tsukuba Center, en llano. Entrada de unos ¥600 adultos y ¥300 desde los 4 años (los menores de 4 gratis); el planetario se paga aparte por programa con la misma tarifa. Cierra los lunes y en fin de año: el viernes 25 debería estar abierto, confirmarlo. Si no os convence, alternativa gratuita: Geological Museum de AIST (9:30–16:30, necesita bus)."
              },
              "learnInfo": {
                "title": "Tsukuba Expo Center",
                "subtitle": "25 de Diciembre • Tsukuba",
                "summary": "Museo de ciencia heredero de la Expo de 1985, con exposiciones interactivas y un planetario. Es corto, llano y perfecto para niños de 5 y 9 años.",
                "pills": [
                  {
                    "label": "Ciudad científica",
                    "text": "Tsukuba se construyó en los años 60 para reunir institutos de investigación. En 1985 acogió la Expo Internacional de la Ciencia y la Tecnología.",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-5-3",
              "title": "Comida en Tsukuba Center",
              "locationQuery": "Tsukuba Station Q't",
              "type": "food",
              "suggestedTime": "13:15",
              "learnInfo": {
                "title": "Comida en Tsukuba",
                "subtitle": "25 de Diciembre • Tsukuba",
                "summary": "Tsukuba es una ciudad planificada y muy llana, con restaurantes junto a la estación. Comed con calma antes de volver.",
                "pills": [
                  {
                    "label": "Ciudad Científica",
                    "text": "Tsukuba se construyó en los años 60 para reunir institutos de investigación y universidades.",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-5-4",
              "title": "Nagareyama: Museo del Shiro-mirin y helado de mirin",
              "locationQuery": "Shiro Mirin Museum Nagareyama",
              "type": "food",
              "suggestedTime": "15:30",
              "practical": {
                "hours": "9:00–17:00",
                "note": "Museo gratuito en su tienda; la sala de pago (¥300 adultos, ¥150 primaria, preescolares gratis) puede requerir reserva: saltarla. En la tienda se vende helado soft de mirin (¥480). Cierra los lunes y en fin de año (fechas sin confirmar). Anochece hacia las 16:30."
              },
              "learnInfo": {
                "title": "Museo del Shiro-mirin",
                "subtitle": "Nagareyama",
                "summary": "Museo dedicado al mirin blanco, el licor de arroz dulce que dio fama a Nagareyama. En su tienda venden helado de mirin.",
                "pills": [
                  {
                    "label": "Sabor local",
                    "text": "El mirin de Nagareyama se elabora desde hace más de 200 años. Aquí se usa incluso para helado y dulces.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-5-6",
              "title": "Nagareyama: paneles de Kikkoman y calles de Honcho",
              "locationQuery": "Nagareyama Honcho Machinaka Museum",
              "type": "sights",
              "suggestedTime": "15:50",
              "practical": {
                "note": "Exposición al aire libre y gratuita sobre la historia del mirin y la salsa de soja, junto a la antigua fábrica de Kikkoman. Se pasea por calles llanas de casas antiguas."
              },
              "learnInfo": {
                "title": "Honcho, el casco antiguo",
                "subtitle": "Nagareyama",
                "summary": "Calles de la época Edo con casas de comerciantes, tiendas centenarias y paneles que cuentan la historia del mirin.",
                "pills": [
                  {
                    "label": "Historia",
                    "text": "Nagareyama fue un puerto fluvial sobre el río Edo y un centro de mirin y salsa de soja que abastecía a la ciudad de Edo.",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-5-7",
              "title": "Nagareyama: tienda Akimoto (mirin y recuerdos)",
              "locationQuery": "Akimoto Sake Shop Nagareyama",
              "type": "shopping",
              "suggestedTime": "16:05",
              "practical": {
                "hours": "8:30–17:30 (cerrado domingos y festivos)",
                "note": "Tienda de mirin en el solar de la antigua casa Nagaokaya, último cuartel de Kondo Isami. Un mirin de 720 ml ronda los ¥1.100. Dato de un artículo sin fecha, confirmar."
              },
              "learnInfo": {
                "title": "Akimoto",
                "subtitle": "Nagareyama",
                "summary": "Tienda de licores que vende mirin tradicional de Nagareyama, situada donde estuvo la residencia donde Kondo Isami, jefe del Shinsengumi, tuvo su último cuartel.",
                "pills": [
                  {
                    "label": "Shinsengumi",
                    "text": "Kondo Isami fue el líder del Shinsengumi, la guardia del shogun, y su último cuartel estuvo en Nagareyama.",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-5-8",
              "title": "Nagareyama: galería de caleidoscopios",
              "locationQuery": "Nagareyama Kaleidoscope Gallery Museum",
              "type": "culture",
              "suggestedTime": "16:20",
              "practical": {
                "hours": "10:00–17:00",
                "note": "Entrada gratuita, cierra los lunes y en fin de año (confirmar). Un artículo antiguo indica que \"Misegura\" cierra lunes y martes: si el viernes está cerrada, pasad solo por Asama o los faroles."
              },
              "learnInfo": {
                "title": "Galería de caleidoscopios",
                "subtitle": "Nagareyama",
                "summary": "Pequeña galería de caleidoscopios en una casa tradicional de comerciantes. Entrada gratis y fácil de ver con niños.",
                "pills": [
                  {
                    "label": "Para peques",
                    "text": "Mirad cada caleidoscopio y elegid el que más os guste: todos crean dibujos distintos.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-5-9",
              "title": "Opción · Santuario Asama y farolillos al atardecer",
              "locationQuery": "Asama Shrine Nagareyama",
              "type": "sights",
              "suggestedTime": "16:35",
              "practical": {
                "note": "Solo si el pie de Lily va bien: el fujizuka (réplica del monte Fuji) implica subir. A última hora se encienden unos 100 farolillos de papel en el barrio (fechas sin confirmar)."
              },
              "learnInfo": {
                "title": "Santuario Asama",
                "subtitle": "Nagareyama",
                "summary": "Santuario de 1644 con un fujizuka, una pequeña réplica del monte Fuji que se puede subir.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "Los fujizuka eran montañas artificiales a las que iban en peregrinación quienes no podían subir al verdadero Fuji.",
                    "type": "cultural"
                  }
                ]
              }
            },
            {
              "id": "act-5-10",
              "title": "Iluminación de Nagareyama-Otakanomori (junto a la estación)",
              "locationQuery": "Otakanomori Shopping Center Nagareyama",
              "type": "sights",
              "suggestedTime": "17:15",
              "practical": {
                "hours": "16:00–22:00 (3 nov 2026 – 14 feb 2027)",
                "note": "Unas 200.000 luces en el centro comercial Otakanomori S.C., pegado a la estación TX, con mercado navideño. Parada corta antes de tomar el TX a Kita-Senju. Confirmar en otakanomori-sc.com o 04-7152-3333."
              },
              "learnInfo": {
                "title": "Iluminación de Otakanomori",
                "subtitle": "Nagareyama",
                "summary": "Iluminación navideña de 200.000 luces junto a la estación Nagareyama-Otakanomori, con mercadillo de Navidad.",
                "pills": [
                  {
                    "label": "Navidad japonesa",
                    "text": "En Japón la Navidad se vive como una noche de luces en pareja o en familia, más que como una fiesta religiosa.",
                    "type": "cultural"
                  }
                ]
              }
            },
            {
              "id": "act-5-5",
              "title": "Cena de Navidad en Kita-Senju",
              "locationQuery": "Kita-Senju Station West Exit",
              "type": "food",
              "suggestedTime": "18:30",
              "learnInfo": {
                "title": "Kita-Senju",
                "subtitle": "25 de Diciembre • Tokio",
                "summary": "Antigua ciudad-posta del camino de Nikko y Mito, con calles tradicionales de comercio y muchos izakayas y sitios de barrio.",
                "pills": [
                  {
                    "label": "Historia",
                    "text": "Kita-Senju fue la primera posta del camino Nikko Kaido en la época Edo, la misma ruta que iba hacia Nikko.",
                    "type": "historical"
                  }
                ]
              }
            }
          ],
          "shops": [],
          "restaurants": [
            {
              "id": "rest-1225-s1",
              "name": "Sakanasama Kita-Senju Honten",
              "specialty": "Pescado fresco, shabu-shabu de pargo y kamameshi",
              "recommendation": "Izakaya de pescado con vajilla infantil, sala sin humo y una sala privada para 10. Tabelog 3.43. Shabu-shabu de pargo o buri ¥2.750 por persona, kamameshi de dorada ¥1.518. Abre a las 17:00 (el 25 cae viernes). Está en un 2º piso y no consta ascensor (preguntar por el pie de Lily).",
              "locationQuery": "Sakanasama Kita-Senju Honten",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Online en Gurunavi (r.gnavi.co.jp/p735401) o teléfono 050-5486-5030. Preguntar por opción vegetariana (dashi ok); cancelar el día antes cuesta el 30%.",
              "price": "¥3.800 p.p.",
              "kidFriendly": true,
              "suggestedTime": "18:30",
              "verify": true
            },
            {
              "id": "rest-1225-s2",
              "name": "Kashiwaya (きそば柏屋)",
              "specialty": "Soba de barrio desde 1904",
              "recommendation": "Plan B sencillo y muy bueno para Merche: soba y udon de verduras con caldo de dashi. Tabelog 3.48. Platos de ¥1.000-1.600. Solo efectivo. Horario 11:00-20:00 (un listado indica cierre los miércoles, el viernes debería abrir).",
              "locationQuery": "Kashiwaya Soba Kita-Senju",
              "meal": "cena",
              "reservation": "none",
              "price": "¥1.000-1.600",
              "suggestedTime": "18:15",
              "verify": true
            },
            {
              "id": "rest-1225-s3",
              "name": "Kaiten Sushi Misaki (edificio de la estación)",
              "specialty": "Sushi rotatorio",
              "recommendation": "Plan C si el pie duele o vais cansados: está en el edificio de la propia estación, sin caminar. Sin humo, abierto 7:00-23:00 sin día de cierre. Platos desde ¥119. Pocas opciones vegetarianas.",
              "locationQuery": "Kaiten Sushi Misaki Kita-Senju",
              "meal": "cena",
              "reservation": "none",
              "price": "¥1.000-3.000 p.p.",
              "kidFriendly": true,
              "suggestedTime": "18:30",
              "verify": true
            },
            {
              "id": "rest-1225-s4",
              "name": "Tempura Tsunahachi (Marui, 9º piso)",
              "specialty": "Tempura",
              "recommendation": "Cadena de tempura a un minuto de la salida oeste, sin humo, en un edificio con ascensores. Tempura de verduras posible para Merche (el tentsuyu lleva dashi). Unos ¥5.000 p.p. Sin reserva online confirmada.",
              "locationQuery": "Tempura Tsunahachi Kita-Senju Marui",
              "meal": "cena",
              "reservation": "recommended",
              "reserveHow": "Teléfono 050-5385-7577.",
              "price": "¥5.000 p.p.",
              "suggestedTime": "18:30",
              "verify": true
            },
            {
              "id": "rest-1225-t1",
              "name": "Tsukuba Soba Monogatari (BiVi, 2º piso)",
              "specialty": "Soba",
              "recommendation": "Soba junto a la estación de Tsukuba, abierto todo el día. Para Merche, soba o udon con dashi. Horario del 25 sin confirmar.",
              "locationQuery": "Tsukuba Soba Monogatari BiVi Tsukuba",
              "meal": "comida",
              "reservation": "none",
              "price": "¥1.000-1.500",
              "suggestedTime": "13:15",
              "verify": true
            },
            {
              "id": "rest-1225-t2",
              "name": "Berry Berry Cafe (Q't, planta 1)",
              "specialty": "Cafetería en la zona de restauración",
              "recommendation": "La opción más fácil con niños y poca caminata, en la zona de restauración de Q't. Menos de ¥1.000 p.p.",
              "locationQuery": "Berry Berry Cafe Q't Tsukuba",
              "meal": "comida",
              "reservation": "none",
              "price": "< ¥1.000",
              "kidFriendly": true,
              "suggestedTime": "13:15",
              "verify": true
            },
            {
              "id": "rest-1225-t3",
              "name": "Saino (Q't, planta 3)",
              "specialty": "Cocina india",
              "recommendation": "Plan B para Merche si el soba no convence: la cocina india suele tener platos vegetarianos. Admite reserva online. Hay que comprobar la carta.",
              "locationQuery": "Saino Q't Tsukuba",
              "meal": "comida",
              "reservation": "none",
              "price": "¥1.000-1.999",
              "suggestedTime": "13:15",
              "verify": true
            },
            {
              "id": "rest-1225-n1",
              "name": "Museo del Shiro-mirin y helado de mirin (Nagareyama)",
              "specialty": "Helado soft de mirin (¥480)",
              "recommendation": "Merienda en Honcho si hacéis la parada en Nagareyama. Museo 9:00-17:00 (cierra los lunes), sala de pago ¥300 adultos y ¥150 primaria; los preescolares entran gratis. Confirmar el horario del 25.",
              "locationQuery": "Shiro Mirin Museum Nagareyama",
              "meal": "merienda",
              "reservation": "none",
              "price": "¥480",
              "suggestedTime": "15:30",
              "verify": true
            }
          ],
          "planNote": "Esquema del día: TX de Akihabara a Tsukuba (45 min) hacia las 08:30 y bus Kantetsu 21A hasta la parada 物質・材料研究機構 (a 1 minuto del JAXA). Space Dome de 10:00 a ~11:45 (sin visita guiada). Bus de vuelta a Tsukuba Center, Tsukuba Expo Center de 12:15 a 13:10 y comida hacia las 13:15. TX de vuelta hacia las 14:30 y bajáis en Nagareyama-Otakanomori (~15:00). Taxi o bus hasta Honcho (unos 15-20 min, sin verificar) y ruta a pie: museo del Shiro-mirin, paneles de Kikkoman, tienda Akimoto y galería de caleidoscopios hasta ~16:45, cuando anochece. Vuelta a Otakanomori para ver la iluminación junto a la estación y TX a Kita-Senju (15 min) para cenar a las 18:30.",
          "planB": "Si Lily se cansa o se retrasa el día: saltad el Expo Center y la parte de Honcho que no sea el museo del Shiro-mirin, y bajad directos a Kita-Senju. Cena sin caminar en el sushi kaiten de la estación o en el soba Kashiwaya. Si el 25 no abre el Expo Center, comed con calma y visitad el Geological Museum (gratis, 9:30-16:30) o id antes a Nagareyama.",
          "transport": {
            "id": "transport-5",
            "title": "Tokio → Tsukuba → Nagareyama → Kita-Senju → Tokio",
            "status": "pending",
            "passengers": "2 adultos y 2 niños",
            "note": "Horarios orientativos sin verificar: comprobad el TX exacto y el bus en Google Maps la víspera. Los menores de 12 años pagan media tarifa. Tarifas no verificadas; Akihabara–Asakusa en TX cuesta ¥230 adulto y ¥120 niño.",
            "segments": [
              {
                "id": "transport-5-1",
                "mode": "train",
                "label": "JR Sobu (Asakusabashi → Akihabara)",
                "from": "Asakusabashi",
                "fromKanji": "浅草橋駅",
                "fromQuery": "Asakusabashi Station",
                "to": "Akihabara",
                "toKanji": "秋葉原駅",
                "toQuery": "Akihabara Station",
                "depart": "08:10",
                "arrive": "08:13",
                "note": "Una parada. Caminad hasta la estación TX de Akihabara."
              },
              {
                "id": "transport-5-2",
                "mode": "train",
                "label": "Tsukuba Express Rápido (Akihabara → Tsukuba)",
                "from": "Akihabara",
                "fromKanji": "秋葉原駅",
                "fromQuery": "Akihabara Station Tsukuba Express",
                "to": "Tsukuba",
                "toKanji": "つくば駅",
                "toQuery": "Tsukuba Station",
                "depart": "08:30",
                "arrive": "09:15",
                "note": "Unos 45 min en rápido. Elegid uno de los trenes que salen cada pocos minutos."
              },
              {
                "id": "transport-5-3",
                "mode": "bus",
                "label": "Bus Kantetsu 21A (Tsukuba Center → JAXA)",
                "from": "Tsukuba Center (parada 4)",
                "fromKanji": "つくばセンター",
                "fromQuery": "Tsukuba Center Bus Terminal",
                "to": "物質・材料研究機構 (JAXA)",
                "toKanji": "物質・材料研究機構",
                "toQuery": "JAXA Tsukuba Space Center",
                "depart": "09:35",
                "arrive": "09:45",
                "detail": "Línea 21A, destino 荒川沖駅",
                "note": "De 6 a 10 min. Taxi unos 10 min. Frecuencia y horario del viernes sin confirmar."
              },
              {
                "id": "transport-5-4",
                "mode": "bus",
                "label": "Bus de vuelta (JAXA → Tsukuba Center)",
                "from": "物質・材料研究機構 (JAXA)",
                "fromKanji": "物質・材料研究機構",
                "fromQuery": "JAXA Tsukuba Space Center",
                "to": "Tsukuba Center",
                "toKanji": "つくばセンター",
                "toQuery": "Tsukuba Center Bus Terminal",
                "depart": "11:50",
                "arrive": "12:10",
                "note": "Parada de enfrente de la de ida. Horarios sin confirmar: comprobad el siguiente bus al llegar. Taxi como alternativa."
              },
              {
                "id": "transport-5-5",
                "mode": "train",
                "label": "Tsukuba Express (Tsukuba → Nagareyama-Otakanomori)",
                "from": "Tsukuba",
                "fromKanji": "つくば駅",
                "fromQuery": "Tsukuba Station",
                "to": "Nagareyama-Otakanomori",
                "toKanji": "流山おおたかの森駅",
                "toQuery": "Nagareyama-Otakanomori Station",
                "depart": "14:30",
                "arrive": "15:00",
                "note": "Unos 30 min en rápido, sin verificar. Bajad en Otakanomori."
              },
              {
                "id": "transport-5-6",
                "mode": "bus",
                "label": "Taxi o bus a Honcho (Otakanomori → casco antiguo)",
                "from": "Nagareyama-Otakanomori",
                "fromKanji": "流山おおたかの森駅",
                "fromQuery": "Nagareyama-Otakanomori Station",
                "to": "Nagareyama Honcho",
                "toKanji": "流山本町",
                "toQuery": "Shiro Mirin Museum Nagareyama",
                "depart": "15:05",
                "arrive": "15:25",
                "note": "No he podido verificar ninguna línea de bus directa con horario. Lo más fiable con el pie de Lily es un taxi desde la parada de la salida oeste, unos 15-20 min (precio sin verificar). Si queréis bus, mirad Google Maps o Navitime en destino."
              },
              {
                "id": "transport-5-7",
                "mode": "bus",
                "label": "Taxi o bus de vuelta (Honcho → Otakanomori)",
                "from": "Nagareyama Honcho",
                "fromKanji": "流山本町",
                "fromQuery": "Shiro Mirin Museum Nagareyama",
                "to": "Nagareyama-Otakanomori",
                "toKanji": "流山おおたかの森駅",
                "toQuery": "Nagareyama-Otakanomori Station",
                "depart": "16:55",
                "arrive": "17:15",
                "note": "Pedid el taxi o consultad el bus cuando salgáis. Un taxi desde el centro también se puede reservar por teléfono."
              },
              {
                "id": "transport-5-8",
                "mode": "train",
                "label": "Tsukuba Express (Nagareyama-Otakanomori → Kita-Senju)",
                "from": "Nagareyama-Otakanomori",
                "fromKanji": "流山おおたかの森駅",
                "fromQuery": "Nagareyama-Otakanomori Station",
                "to": "Kita-Senju",
                "toKanji": "北千住駅",
                "toQuery": "Kita-Senju Station",
                "depart": "17:50",
                "arrive": "18:05",
                "note": "15 min y ¥580 adulto en TX rápido, tras ver la iluminación junto a la estación."
              },
              {
                "id": "transport-5-9",
                "mode": "metro",
                "label": "Vuelta al hotel (Kita-Senju → Asakusabashi)",
                "from": "Kita-Senju",
                "fromKanji": "北千住駅",
                "fromQuery": "Kita-Senju Station",
                "to": "Asakusabashi",
                "toKanji": "浅草橋駅",
                "toQuery": "Asakusabashi Station",
                "depart": "20:15",
                "arrive": "20:45",
                "note": "Con TX hasta Asakusa (6 min) y andando, o JR hasta Akihabara y Sobu. Comprobad la mejor opción en Google Maps."
              }
            ]
          }
        },
        {
          "dayIndex": 6,
          "date": "2026-12-26",
          "formattedDate": "Sábado, 26 de Diciembre de 2026",
          "shortDate": "26 Dic",
          "title": "Palacio Imperial, Jimbocho, Yotsuya y Shinjuku",
          "location": "Tokyo",
          "accommodationId": "hotel-2",
          "activities": [
            {
              "id": "act-7-2",
              "title": "Puerta Ōte-mon (Jardines Orientales del Palacio Imperial)",
              "locationQuery": "Otemon Gate Tokyo Imperial Palace",
              "type": "sights",
              "suggestedTime": "09:00",
              "learnInfo": {
                "title": "Jardines Este del Palacio Imperial",
                "subtitle": "Tokio",
                "summary": "Lo que queda de Edo, el castillo más grande del mundo en su época. Entrada gratis.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Aquí vivían los shogunes Tokugawa. La torre principal ardió en 1657 y nunca se reconstruyó: solo queda su base de piedra.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Cierran lunes y viernes. Las puertas Ōte-mon y Hirakawa son las entradas más cómodas.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-7-3",
              "title": "Santuario Yasukuni",
              "locationQuery": "Yasukuni Shrine Tokyo",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Yasukuni",
                "subtitle": "26 de Diciembre • Kudanshita",
                "summary": "Histórico santuario Shinto rodeado de cientos de árboles de cerezo.",
                "pills": [
                  {
                    "label": "Patrimonio",
                    "text": "El árbol de cerezo de referencia para declarar el inicio oficial de la floración en Tokio se encuentra dentro de este santuario.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "11:45"
            },
            {
              "id": "act-7-4",
              "title": "Kanda Jinbocho (Librerías antiguas, cómics y vinilos)",
              "locationQuery": "Kanda Jimbocho Tokyo",
              "type": "shopping",
              "learnInfo": {
                "title": "Barrio de Kanda Jinbocho (Curry Bondy & Udon Maruka)",
                "subtitle": "26 de Diciembre • Jinbocho",
                "summary": "El famoso barrio de las librerías antiguas, tiendas de discos vintage y restaurantes míticos de curry al estilo japonés.",
                "pills": [
                  {
                    "label": "Paraíso del Libro y Curry",
                    "text": "Jinbocho alberga más de 160 librerías de segunda mano y es conocida como la meca del curry en Tokio.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "12:30"
            },
            {
              "id": "act-7-11",
              "title": "Santuario Suga (Yotsuya)",
              "locationQuery": "Suga Shrine Yotsuya Tokyo",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Suga y Escaleras de 'Your Name' (Your Name Stairs)",
                "subtitle": "26 de Diciembre • Yotsuya",
                "summary": "Las famosas escaleras rojas del tranquilo barrio de Yotsuya donde los protagonistas de la película de anime Your Name (Kimi no Na wa) se reencuentran en la escena final.",
                "pills": [
                  {
                    "label": "Escenario Anime",
                    "text": "Es uno de los puntos de peregrinación de anime más icónicos del mundo. Los fans recrean la mirada entre Taki y Mitsuha en los escalones superiores.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "15:15"
            },
            {
              "id": "act-7-12",
              "title": "Escaleras de \"Your Name\" (Your Name Stairs / Kimi no Na wa)",
              "locationQuery": "Your Name Stairs Suga Shrine Yotsuya",
              "type": "sights",
              "suggestedTime": "15:40",
              "learnInfo": {
                "title": "Escaleras de «Your Name»",
                "subtitle": "Yotsuya",
                "summary": "Las escaleras del santuario Suga, donde termina la película de anime «Kimi no Na wa» (2016).",
                "pills": [
                  {
                    "label": "Cultura Pop",
                    "text": "En la escena final, los protagonistas se cruzan en estas escaleras. Es una de las localizaciones de anime más visitadas de Tokio.",
                    "type": "cultural"
                  },
                  {
                    "label": "Consejo",
                    "text": "Id con luz de última hora para la foto, y respetad a los vecinos: es una zona residencial y silenciosa.",
                    "type": "etiquette"
                  }
                ]
              }
            },
            {
              "id": "act-7-6",
              "title": "Ayuntamiento de Tokio (Tokyo Metropolitan Government Building)",
              "locationQuery": "Tokyo Metropolitan Government Building Observation Deck",
              "type": "sights",
              "suggestedTime": "17:15",
              "learnInfo": {
                "title": "Ayuntamiento Metropolitano de Tokio",
                "subtitle": "Shinjuku",
                "summary": "Dos torres de Kenzō Tange con miradores gratuitos a unos 200 metros de altura.",
                "pills": [
                  {
                    "label": "Dato Práctico",
                    "text": "Se sube en ascensor a la planta 45 sin pagar. Con cielo despejado se ve el monte Fuji.",
                    "type": "general"
                  },
                  {
                    "label": "Curiosidad",
                    "text": "El edificio recuerda a una catedral gótica y a un microchip a la vez.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-7-8",
              "title": "Godzilla Head (Hotel Gracery Shinjuku)",
              "locationQuery": "Godzilla Head Shinjuku Hotel Gracery",
              "type": "sights",
              "suggestedTime": "18:00",
              "learnInfo": {
                "title": "Cabeza de Godzilla",
                "subtitle": "Shinjuku Kabukichō",
                "summary": "Una cabeza de Godzilla de 12 metros sobre la terraza del hotel Gracery.",
                "pills": [
                  {
                    "label": "Curiosidad Divertida",
                    "text": "A ciertas horas ruge y echa humo y luz desde los ojos. Mirad hacia arriba desde la calle.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Histórico",
                    "text": "Godzilla nació en 1954 y desde 2015 es «residente especial» de Shinjuku.",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-7-7",
              "title": "YUNIKA VISION (Pantallas LED gigantes)",
              "locationQuery": "YUNIKA VISION Shinjuku",
              "type": "sights",
              "suggestedTime": "18:30"
            },
            {
              "id": "act-7-9",
              "title": "Callejón Omoide Yokochō",
              "locationQuery": "Omoide Yokocho Shinjuku",
              "type": "sights",
              "learnInfo": {
                "title": "Omoide Yokochō y Shinjuku Golden-Gai",
                "subtitle": "26 de Diciembre • Shinjuku",
                "summary": "Travesías de callejones diminutos llenos de farolillos de papel, humo de brochetas Yakitori y tabernas tradicionales.",
                "pills": [
                  {
                    "label": "Ambiente Nocturno",
                    "text": "Omoide Yokocho ('Callejón de los Recuerdos') conserva el ambiente popular de la época Showa de postguerra.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "20:15"
            },
            {
              "id": "act-7-10",
              "title": "Shinjuku Golden-Gai (solo paseo, hay bares para adultos)",
              "locationQuery": "Shinjuku Golden Gai",
              "type": "sights",
              "suggestedTime": "20:45",
              "learnInfo": {
                "title": "Golden Gai",
                "subtitle": "Shinjuku",
                "summary": "Seis callejones con unos 200 bares diminutos. Para pasear, no para entrar con niños.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Nació tras la posguerra como un mercado informal que acabó convirtiéndose en barrio de bares.",
                    "type": "historical"
                  },
                  {
                    "label": "Consejo",
                    "text": "Muchos bares admiten pocas personas y no aceptan a menores. Hacedlo como paseo corto de noche.",
                    "type": "etiquette"
                  }
                ]
              }
            }
          ],
          "shops": [
            {
              "id": "shop-7-1",
              "name": "Disk Union Jinbocho CD Record shop",
              "category": "Música & Vinilos Vintage",
              "note": "Paraíso para los amantes de la música, vinilos raros y CDs coleccionables.",
              "locationQuery": "Disk Union Jinbocho CD Record shop"
            }
          ],
          "restaurants": [
            {
              "id": "rest-7-1",
              "name": "Curry Bondy Jinbocho",
              "specialty": "Curry Japonés Tradicional",
              "recommendation": "Famosísimo curry al estilo japonés servido con patatas cocidas con mantequilla.",
              "locationQuery": "Curry Bondy Jinbocho",
              "meal": "comida",
              "top": true,
              "price": "¥1.700-2.200",
              "suggestedTime": "12:45"
            },
            {
              "id": "rest-7-2",
              "name": "Udon Maruka",
              "specialty": "Sanuki Udon",
              "recommendation": "Considerado uno de los mejores restaurantes de udon artesanal de todo Tokio.",
              "locationQuery": "Udon Maruka Jinbocho",
              "meal": "comida",
              "suggestedTime": "12:45"
            },
            {
              "id": "rest-1226-r1",
              "name": "Kanda Matsuya",
              "specialty": "Soba clásico de Kanda",
              "recommendation": "Soba artesana de casa antigua. Sábado cierra a las 19:30 (último pedido 19:00) y los domingos cierra, así que va el 26 y no el 27. A unos 15 min a pie o un par de paradas de metro.",
              "locationQuery": "Kanda Matsuya Kanda Sudacho",
              "meal": "comida",
              "price": "¥1.000-2.000",
              "suggestedTime": "12:45"
            },
            {
              "id": "rest-1226-r2",
              "name": "Taiyaki Wakaba",
              "specialty": "Taiyaki tradicional",
              "recommendation": "Taiyaki clásico de Yotsuya (Tabelog 3.79), a unos 4 min a pie de la estación. Se agota; ir pronto por la tarde. Suele haber cola.",
              "locationQuery": "Taiyaki Wakaba Yotsuya",
              "meal": "merienda",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Tabelog indica teléfono 03-3351-4396; si no, cola.",
              "price": "¥200-500",
              "suggestedTime": "16:20",
              "verify": true
            },
            {
              "id": "rest-1226-r3",
              "name": "Saboru (Jimbocho)",
              "specialty": "Kissaten clásico",
              "recommendation": "Kissaten histórico de Jimbocho: 11:00-19:30, cierra domingos. Ojo: en kissaten antiguos puede haber humo; comprobar al entrar. Mejor para adultos.",
              "locationQuery": "Saboru Jimbocho",
              "meal": "merienda",
              "price": "¥800-1.500",
              "kidFriendly": false,
              "suggestedTime": "16:20"
            },
            {
              "id": "rest-7-3",
              "name": "Tempura Shinjuku Tsunahachi Souhonten",
              "specialty": "Tempura Tradicional",
              "recommendation": "Famoso restaurante de tempura crujiente artesanal desde 1924.",
              "locationQuery": "Tempura Tsunahachi Shinjuku",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reservar por teléfono para ~19:00.",
              "price": "¥2.500-4.000",
              "suggestedTime": "19:00",
              "verify": true
            },
            {
              "id": "rest-1226-r4",
              "name": "Sangokuichi Nishiguchi",
              "specialty": "Udon casero",
              "recommendation": "Udon casero en Shinjuku oeste, Lun-Sáb 11:00-22:00 (último pedido 21:30); cierra domingos y festivos, así que abre el sábado 26. Niños bienvenidos, mesas muy juntas. Plan B sencillo y barato.",
              "locationQuery": "Sangokuichi Nishiguchi Shinjuku",
              "meal": "cena",
              "price": "¥1.000-1.500",
              "suggestedTime": "19:00"
            }
          ],
          "planNote": "Intercambiado con el 27: Jimbocho cierra muchas librerías los domingos, y los Jardines Este del Palacio abren sábado y domingo (cierran lunes y viernes). Recortable si el día pesa: Yasukuni o Yotsuya. Entra directo en metro a Otemachi, sin pasar por Tokyo Station (la veréis el 13). Horario orientativo: Palacio 9:00, Yasukuni 11:45, comida en Jimbocho hacia las 12:45, Yotsuya a las 15:15, merienda hacia las 16:20, mirador del Ayuntamiento 17:15, Godzilla a las 18:00 (ruge cada hora), cena en Shinjuku hacia las 19:00 y paseo por Omoide Yokochō y Golden-Gai después de las 20:15.",
          "planB": "Con lluvia: más tiempo en las librerías de Jimbocho (cubiertas) y en Shinjuku; Yotsuya se deja para otro momento."
        },
        {
          "dayIndex": 7,
          "date": "2026-12-27",
          "formattedDate": "Domingo, 27 de Diciembre de 2026",
          "shortDate": "27 Dic",
          "title": "Asakusa, Ueno y Akihabara friki",
          "location": "Tokyo",
          "accommodationId": "hotel-2",
          "activities": [
            {
              "id": "act-6-1",
              "title": "Templo Sensō-ji",
              "locationQuery": "Senso-ji Temple Asakusa",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Sensō-ji y Kaminarimon Gate (Asakusa)",
                "subtitle": "27 de Diciembre • Asakusa",
                "summary": "El templo budista más antiguo de Tokio (fundado en el año 645) custodiado por el gran farolillo rojo de la 'Puerta del Trueno' (Kaminarimon).",
                "pills": [
                  {
                    "label": "Dato Tradicional",
                    "text": "Podréis comprar un Omikuji (papel con la fortuna). Si os sale 'Mala suerte', se ata en unas varillas de metal del templo para que el viento se la lleve.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "08:30"
            },
            {
              "id": "act-6-2",
              "title": "Calle comercial Nakamise-dori",
              "locationQuery": "Nakamise Shopping Street Asakusa",
              "type": "shopping",
              "learnInfo": {
                "title": "Calle Comercial Nakamise",
                "subtitle": "27 de Diciembre • Asakusa",
                "summary": "Una calle peatonal llena de puestos de artesanía, abanicos y dulces tradicionales como Sembei (galletas de arroz) y Ningyo-yaki (bizcochitos rellenos de judía dulce).",
                "pills": [
                  {
                    "label": "Tradición Comercial",
                    "text": "Ha funcionado como mercado tradicional para peregrinos desde hace más de 300 años durante el período Edo.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "09:30"
            },
            {
              "id": "act-6-14",
              "title": "Opción · Museo Nacional de Ciencias Naturales (Ueno)",
              "locationQuery": "National Museum of Nature and Science Ueno",
              "type": "culture",
              "suggestedTime": "11:00",
              "practical": {
                "note": "Opción para niños con mal tiempo; comprobar horario y cierre semanal."
              }
            },
            {
              "id": "act-6-3",
              "title": "Parque Ueno",
              "locationQuery": "Ueno Park Tokyo",
              "type": "sights",
              "learnInfo": {
                "title": "Asahi Group Super Dry Hall & Tokyo Skytree",
                "subtitle": "27 de Diciembre • Sumida",
                "summary": "La famosa torre Skytree (634 metros) y el edificio de Asahi con la emblemática escultura dorada en forma de llama en su azotea.",
                "pills": [
                  {
                    "label": "Dato Arquitectónico",
                    "text": "La altura de 634 metros de Skytree se eligió porque los números 6 (Mu), 3 (Sa), 4 (Shi) se leen 'Musashi', el antiguo nombre de la región.",
                    "type": "geography"
                  }
                ]
              },
              "suggestedTime": "12:30"
            },
            {
              "id": "act-6-4",
              "title": "Calle comercial Ameyoko",
              "locationQuery": "Ameyoko Shopping Street Ueno",
              "type": "shopping",
              "learnInfo": {
                "title": "Calle Ameyoko (Ueno)",
                "subtitle": "27 de Diciembre • Ueno",
                "summary": "Un animado mercado al aire libre bajo las vías del tren, nacido como estraperlo tras la Segunda Guerra Mundial.",
                "pills": [
                  {
                    "label": "Historia del Mercado",
                    "text": "Ameyoko significa 'calle de caramelos' y 'calle americana', en honor al comercio popular tras la guerra.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "13:30"
            },
            {
              "id": "act-6-10",
              "title": "Santuario Kanda Myojin (amuleto digital)",
              "locationQuery": "Kanda Myojin Shrine Tokyo",
              "type": "culture",
              "suggestedTime": "15:00",
              "practical": {
                "note": "Santuario a 10 min de Akihabara, famoso por sus amuletos para dispositivos y tecnología."
              },
              "learnInfo": {
                "title": "Santuario Kanda Myojin",
                "subtitle": "Akihabara",
                "summary": "Un santuario de 1.300 años a diez minutos de Akihabara, famoso por proteger a quienes trabajan con tecnología.",
                "pills": [
                  {
                    "label": "Curiosidad Divertida",
                    "text": "Vende amuletos para móviles, ordenadores y mascotas digitales. El barrio friki tiene su propio santuario.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Histórico",
                    "text": "Fue el santuario protector de Edo. Sigue celebrando una de las grandes fiestas de Tokio.",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-6-5",
              "title": "Akihabara Electric Town",
              "locationQuery": "Akihabara Electric Town",
              "type": "shopping",
              "learnInfo": {
                "title": "Akihabara Electric Town (Super Potato, Radio Kaikan, Maid Cafes)",
                "subtitle": "27 de Diciembre • Akihabara",
                "summary": "El meca mundial de la cultura Otaku, los videojuegos retro (Super Potato), las figuras de colección (Radio Kaikan) y las cafeterías temáticas (Maidreamin).",
                "pills": [
                  {
                    "label": "Dato Divertido",
                    "text": "En Akihabara Gachapon Hall hay cientos de máquinas expendedoras de cápsulas con juguetes de lo más extravagantes (¡desde miniconstrucciones hasta gorros para gatos!).",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "16:00"
            },
            {
              "id": "act-6-11",
              "title": "Akihabara Gachapon Kaikan",
              "locationQuery": "Akihabara Gachapon Kaikan",
              "type": "shopping",
              "suggestedTime": "16:30",
              "practical": {
                "note": "Cientos de máquinas gachapon juntas. Llevad monedas de 100 y 500 ¥. Comprobar horario."
              },
              "learnInfo": {
                "title": "Gachapon Kaikan",
                "subtitle": "Akihabara",
                "summary": "Un local con cientos de máquinas de cápsulas con figuritas y objetos de coleccionista.",
                "pills": [
                  {
                    "label": "Dato Práctico",
                    "text": "Llevad monedas de 100 y 500 yenes. Algunas máquinas piden cinco o diez monedas.",
                    "type": "general"
                  },
                  {
                    "label": "Curiosidad",
                    "text": "Gachapon viene del sonido de la manivela (gacha) y de la cápsula al caer (pon).",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-6-6",
              "title": "Akihabara Radio Kaikan",
              "locationQuery": "Akihabara Radio Kaikan",
              "type": "shopping",
              "suggestedTime": "17:15",
              "learnInfo": {
                "title": "Radio Kaikan",
                "subtitle": "Akihabara",
                "summary": "Un edificio con varias plantas dedicadas a figuras, manga y coleccionismo.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "Antes vendía piezas de radio; hoy es uno de los templos de la cultura otaku.",
                    "type": "historical"
                  },
                  {
                    "label": "Consejo",
                    "text": "Mirad los precios antes de entrar a las salas de figuras: algunas piezas son carísimas.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-6-7",
              "title": "Super Potato Akihabara",
              "locationQuery": "Super Potato Akihabara",
              "type": "shopping",
              "suggestedTime": "17:45",
              "learnInfo": {
                "title": "Super Potato",
                "subtitle": "Akihabara",
                "summary": "La tienda de videojuegos retro más famosa de Tokio: consolas y cartuchos de varias décadas.",
                "pills": [
                  {
                    "label": "Curiosidad Divertida",
                    "text": "En una de las plantas altas hay una zona de recreativas retro donde se juega por pocas monedas.",
                    "type": "funFact"
                  },
                  {
                    "label": "Consejo",
                    "text": "Es un buen sitio para buscar cartuchos de Game Boy y Super Nintendo para los niños.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-6-8",
              "title": "Animate Akihabara",
              "locationQuery": "Animate Akihabara",
              "type": "shopping",
              "suggestedTime": "18:30"
            },
            {
              "id": "act-6-12",
              "title": "Mandarake Complex (Akihabara)",
              "locationQuery": "Mandarake Complex Akihabara",
              "type": "shopping",
              "suggestedTime": "19:00",
              "practical": {
                "note": "Manga, figuras y coleccionismo de segunda mano en varias plantas. Comprobar horario."
              }
            },
            {
              "id": "act-6-9",
              "title": "Yodobashi Camera Multimedia Akiba",
              "locationQuery": "Yodobashi Camera Multimedia Akiba",
              "type": "shopping",
              "suggestedTime": "19:45"
            },
            {
              "id": "act-6-13",
              "title": "Recreativas GiGO / Sega (Akihabara)",
              "locationQuery": "GiGO Akihabara arcade",
              "type": "tech_hub",
              "suggestedTime": "20:15",
              "practical": {
                "note": "Salones de recreativas para cerrar el día; los niños tienen sitio de sobra para jugar."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-6-1",
              "name": "Super Potato Akihabara",
              "category": "Videojuegos Retro",
              "note": "El templo de los videojuegos retro: Famicom, Game Boy y consolas raras.",
              "locationQuery": "Super Potato Akihabara"
            },
            {
              "id": "shop-6-2",
              "name": "Yodobashi Camera Akiba",
              "category": "Tecnología & Merch",
              "note": "9 plantas de electrónica, maquetas, gashapones y merchandising.",
              "locationQuery": "Yodobashi Camera Multimedia Akiba"
            },
            {
              "id": "shop-6-3",
              "name": "Nakamise-dori Shops",
              "category": "Souvenirs Tradicionales",
              "note": "Abanicos, yukatas, amuletos Omamori y dulces Senbei.",
              "locationQuery": "Nakamise Shopping Street Asakusa"
            },
            {
              "id": "shop-7-v2-5",
              "name": "Akihabara Gachapon Kaikan",
              "category": "Gachapon",
              "note": "Cientos de máquinas en un solo local.",
              "locationQuery": "Akihabara Gachapon Kaikan"
            },
            {
              "id": "shop-7-v2-6",
              "name": "Mandarake Complex Akihabara",
              "category": "Manga, figuras y coleccionismo",
              "note": "Varias plantas de segunda mano y piezas raras.",
              "locationQuery": "Mandarake Complex Akihabara"
            }
          ],
          "restaurants": [
            {
              "id": "rest-1227-r1",
              "name": "Asakusa Kagetsudo Honten",
              "specialty": "Melon pan jumbo",
              "recommendation": "Melon pan jumbo (~¥300), recién hecho; solo efectivo. Abre 9:00 según una fuente de usuarios. Ideal para desayunar tras Sensō-ji.",
              "locationQuery": "Asakusa Kagetsudo Honten",
              "meal": "desayuno",
              "top": true,
              "price": "¥300-600",
              "suggestedTime": "09:30",
              "verify": true
            },
            {
              "id": "rest-1227-r2",
              "name": "Ponta Honke",
              "specialty": "Tonkatsu clásico (1905)",
              "recommendation": "Tonkatsu clásico de 1905. Comida 11:00-14:00 los domingos; cierra los lunes. Los niños comen tonkatsu sin problema.",
              "locationQuery": "Ponta Honke Ueno",
              "meal": "comida",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Puede haber cola; llegar antes de las 12:00.",
              "price": "¥2.500-4.000",
              "suggestedTime": "12:30"
            },
            {
              "id": "rest-1227-r3",
              "name": "Unagi Kappo Izuei (Ueno Park)",
              "specialty": "Anguila a la parrilla",
              "recommendation": "Casa de anguila de unos 300 años. El domingo abre 11:00-20:00; cierra lunes. Unaju para adultos, arroz y otros platos para niños.",
              "locationQuery": "Izuei Ueno Park unagi",
              "meal": "comida",
              "reservation": "recommended",
              "reserveHow": "Reservar para evitar espera.",
              "price": "¥3.000-5.000",
              "suggestedTime": "12:30"
            },
            {
              "id": "rest-1227-r4",
              "name": "Anmitsu Mihashi (Ueno Main Store)",
              "specialty": "Anmitsu y oshiruko",
              "recommendation": "Anmitsu y oshiruko; abierto 10:30-21:00 (último pedido 20:30), sin cierre fijo. Unos ¥1.000.",
              "locationQuery": "Anmitsu Mihashi Ueno Main Store",
              "meal": "merienda",
              "top": true,
              "price": "¥1.000",
              "suggestedTime": "14:30"
            },
            {
              "id": "rest-7-v2-8",
              "name": "Ameyoko (comida callejera)",
              "specialty": "Brochetas, frutas y mariscos",
              "recommendation": "Para picar mientras recorréis la calle. Comprobar qué puestos abren.",
              "locationQuery": "Ameyoko Ueno street food",
              "meal": "merienda"
            },
            {
              "id": "rest-1227-r5",
              "name": "Usagiya",
              "specialty": "Dorayaki",
              "recommendation": "Dorayaki clásico; 9:00-18:00, cierra los miércoles (el 27 es domingo, abre). Sin sitio para sentarse y solo efectivo.",
              "locationQuery": "Usagiya Ueno dorayaki",
              "meal": "merienda",
              "price": "¥300-1.000",
              "suggestedTime": "16:00"
            },
            {
              "id": "rest-6-3",
              "name": "Maidreamin Akihabara",
              "specialty": "Maid Cafe Experiencia Temática",
              "recommendation": "Vivencia icónica de la cultura otaku con tortillas dibujadas. Lo habéis elegido vosotros: id sin prisa y reservad o llegad pronto, porque en fin de semana suele haber espera.",
              "locationQuery": "Maidreamin Akihabara",
              "meal": "merienda"
            },
            {
              "id": "rest-1227-r6",
              "name": "Sekai no Yamachan Akihabara Showa-dori",
              "specialty": "Alitas de pollo estilo Nagoya",
              "recommendation": "Izakaya casual de alitas (tebasaki) de Nagoya, en el sótano. Domingo 17:00-23:00. Es un izakaya con alcohol; comprobar con los niños.",
              "locationQuery": "Sekai no Yamachan Akihabara Showadori",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reserva por byFood o teléfono.",
              "price": "¥2.000-3.500",
              "kidFriendly": false,
              "suggestedTime": "19:00"
            },
            {
              "id": "rest-1227-uogashi",
              "name": "Sushi Uogashi Nihon-ichi Asakusabashi (寿司 魚がし日本一 浅草橋店)",
              "specialty": "Sushi informal de cadena",
              "recommendation": "Vuestro sushi de siempre, a pocos pasos del hotel (Yanagibashi 1-13-3), ideal para una cena cómoda al volver. Es una sucursal de cadena, con barra y mesas: cena de unos ¥3.000–3.500 por persona más ¥440 de cargo de mesa. Las críticas son mixtas (Retty 71% positivas, TripAdvisor 3,8): en febrero de 2026 alguien tardó 20 minutos en recibir la comida por poco personal. Abre todos los días, entre semana hasta las 22:00 y fines de semana hasta las 21:30 (el 27 es domingo, así que llegad antes de las 21:00 para el último pedido).",
              "locationQuery": "Sushi Uogashi Nihonichi Asakusabashi",
              "meal": "cena",
              "reservation": "recommended",
              "reserveHow": "Reserva gratis en Gurunavi o por teléfono: 03-5820-5655.",
              "price": "¥3.000-3.500",
              "suggestedTime": "19:00",
              "verify": true
            }
          ],
          "planNote": "Cerráis el día en Akihabara, a unos 10 min andando del hotel. El lunes el tren sale a las 8:30 de Shinjuku: no os alarguéis demasiado. Los domingos suelen cortar al tráfico la avenida Chuo-dori por la tarde (comprobar). Kappabashi cierra casi todo en domingo, por eso no está en el plan.",
          "planB": "Con lluvia: Museo Nacional de Ciencias Naturales de Ueno (muy bueno con niños) y más tiempo en las tiendas de Akihabara."
        }
      ]
    },
    {
      "stage_id": 2,
      "name": "Monte Fuji y Alpes Japoneses",
      "subtitle": "Etapa 2",
      "dateRange": "28 Dic – 1 Ene",
      "start_date": "2026-12-28",
      "end_date": "2027-01-01",
      "accommodations": [
        {
          "id": "hotel-3",
          "name": "Kawaguchiko Country Cottage Ban",
          "kanjiName": "河口湖カントリーコテージBan",
          "japaneseAddress": "〒401-0304 山梨県南都留郡富士河口湖町河口2092",
          "englishAddress": "2092 Kawaguchi, Fujikawaguchiko, Minamitsuru District, Yamanashi 401-0304",
          "check_in": "2026-12-28",
          "check_out": "2026-12-30",
          "nearestStation": "Estación Kawaguchiko (Fujikyu Railway)"
        },
        {
          "id": "hotel-4",
          "name": "Kouya (Takayama)",
          "kanjiName": "旅荘 耕や (高山)",
          "japaneseAddress": "〒506-0000 岐阜県高山市本町",
          "englishAddress": "Honmachi, Takayama, Gifu 506-0000",
          "check_in": "2026-12-30",
          "check_out": "2027-01-02",
          "nearestStation": "Estación JR Takayama (Línea Principal Takayama)"
        }
      ],
      "days": [
        {
          "dayIndex": 8,
          "date": "2026-12-28",
          "formattedDate": "Lunes, 28 de Diciembre de 2026",
          "shortDate": "28 Dic",
          "title": "Kawaguchiko",
          "location": "Fujikawaguchiko",
          "accommodationId": "hotel-3",
          "transport": {
            "id": "transport-8",
            "title": "Tokio → Kawaguchiko",
            "status": "confirmed",
            "passengers": "2 adultos y 1 niño (según la reserva)",
            "segments": [
              {
                "id": "transport-8-1",
                "mode": "train",
                "label": "Tren Shinjuku → Ōtsuki",
                "from": "Shinjuku",
                "fromKanji": "新宿駅",
                "fromQuery": "Shinjuku Station",
                "to": "Ōtsuki",
                "toKanji": "大月駅",
                "toQuery": "Otsuki Station Yamanashi",
                "depart": "08:30",
                "arrive": "09:35",
                "detail": "Reserva confirmada."
              },
              {
                "id": "transport-8-2",
                "mode": "train",
                "label": "Tren Fujikyuko hasta la terminal de Kawaguchiko",
                "from": "Ōtsuki",
                "fromKanji": "大月駅",
                "fromQuery": "Otsuki Station Yamanashi",
                "to": "Kawaguchiko",
                "toKanji": "河口湖駅",
                "toQuery": "Kawaguchiko Station",
                "note": "Sin hora reservada: se coge el siguiente tren al llegar a Ōtsuki (unos 50 min)."
              }
            ]
          },
          "activities": [
            {
              "id": "act-8-1",
              "title": "Santuario Kawaguchi Asama",
              "locationQuery": "Kawaguchi Asama Shrine",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Kawaguchi Asama y Mirador Tenku no Torii",
                "subtitle": "28 de Diciembre • Kawaguchiko ⛩️",
                "summary": "Un santuario milenario fundado en el año 865 para calmar las erupciones del Monte Fuji. Arriba en la colina se encuentra el 'Torii del Cielo', un marco rojo sagrado que encuadra el volcán.",
                "pills": [
                  {
                    "label": "Dato Curioso / Histórico",
                    "text": "Las puertas Torii marcan la frontera entre el mundo profano y el espacio sagrado de los kami (espíritus Shinto).",
                    "type": "historical"
                  },
                  {
                    "label": "Píldora Kawaii para Lily y James",
                    "text": "¡Es uno de los miradores más fotogénicos del mundo! Si miráis con atención, el marco rojo hace que el volcán parezca una pintura gigante hecha por la naturaleza.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "12:45"
            },
            {
              "id": "act-8-2",
              "title": "Santuario Yama",
              "locationQuery": "Yama Shrine Kawaguchiko",
              "type": "sights",
              "suggestedTime": "13:05"
            },
            {
              "id": "act-8-3",
              "title": "Santuario Homi",
              "locationQuery": "Homi Shrine Kawaguchiko",
              "type": "sights",
              "suggestedTime": "13:20"
            },
            {
              "id": "act-8-4",
              "title": "Mirador Tenku no Torii",
              "locationQuery": "Tenku no Torii Kawaguchiko",
              "type": "sights",
              "learnInfo": {
                "title": "Mirador Tenku no Torii",
                "subtitle": "28 de Diciembre • Kawaguchiko ⛩️",
                "summary": "El 'Torii del Cielo', un majestuoso marco rojo sagrado situado en la colina de Kawaguchi Asama que enmarca de forma inolvidable la silueta del Monte Fuji sobre el lago.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Fue colocado en lo alto del monte para adorar reverentemente al sagrado Monte Fuji desde la lejanía.",
                    "type": "historical"
                  },
                  {
                    "label": "Píldora Kawaii",
                    "text": "¡Parece un marco de fotos gigante donde el paisaje cambia de color según la hora del día!",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "13:50"
            },
            {
              "id": "act-8-5",
              "title": "Cascada Haha-no-Shirataki",
              "locationQuery": "Haha-no-Shirataki Waterfall",
              "type": "sights",
              "learnInfo": {
                "title": "Cascada Haha-no-Shirataki (Cascada de la Leche Materna)",
                "subtitle": "28 de Diciembre • Kawaguchiko",
                "summary": "Una hermosa cascada escondida en el bosque que históricamente usaban los peregrinos para purificarse con agua helada antes de subir al Fuji.",
                "pills": [
                  {
                    "label": "Dato Curioso / Histórico",
                    "text": "Los antiguos peregrinos realizaban el ritual Misogi bajo sus heladas aguas para limpiar su mente y espíritu antes de iniciar la ascensión al sagrado volcán.",
                    "type": "cultural"
                  },
                  {
                    "label": "Píldora Kawaii / Misión",
                    "text": "Escuchad el murmullo del agua y buscad los pequeños carámbanos de hielo que se forman en las rocas en invierno como cristales Mágicos.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "14:45"
            },
            {
              "id": "act-8-6",
              "title": "Parque Nagasaki",
              "locationQuery": "Nagasaki Park Kawaguchiko",
              "type": "sights",
              "learnInfo": {
                "title": "Parque Nagasaki",
                "subtitle": "28 de Diciembre • Kawaguchiko",
                "summary": "Parque a la orilla del lago Kawaguchiko con paseos llenos de vistas frontales y despejadas del volcán Fuji.",
                "pills": [
                  {
                    "label": "Naturaleza e Historia",
                    "text": "Uno de los salientes más tranquilos del lago Kawaguchiko para admirar la inmensidad del volcán en invierno.",
                    "type": "geography"
                  },
                  {
                    "label": "Píldora Kawaii",
                    "text": "¡Buscad la forma perfecta del cono de nieve del Fuji reflejándose en el agua como un espejo!",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "15:45"
            },
            {
              "id": "act-8-7",
              "title": "Parque Oishi",
              "locationQuery": "Oishi Park Kawaguchiko",
              "type": "sights",
              "learnInfo": {
                "title": "Parque Oishi",
                "subtitle": "28 de Diciembre • Kawaguchiko",
                "summary": "Parques a la orilla del lago Kawaguchiko con paseos llenos de flores y vistas frontales del volcán.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Famoso por su sendero panorámico de flores a lo largo de 350 metros bordeando las aguas cristalinas del lago.",
                    "type": "geography"
                  },
                  {
                    "label": "Píldora Kawaii",
                    "text": "¡En el centro del parque podéis probar helados artesanales sabor lavanda y arándanos con vistas directas al Fuji!",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "16:30"
            }
          ],
          "shops": [
            {
              "id": "shop-8-1",
              "name": "Oishi Park Living Center",
              "category": "Productos de Lavanda y Fuji",
              "note": "Souvenirs artesanales y galletas con forma del Fuji.",
              "locationQuery": "Oishi Park Kawaguchiko"
            }
          ],
          "restaurants": [
            {
              "id": "rest-1228-r1",
              "name": "Koshu Houtou Kosaku Kawaguchiko",
              "specialty": "Hōtō (calabaza y jabalí)",
              "recommendation": "Mejor valorada de las hōtō de la zona en Tabelog. Abre todos los días 11:00-20:00 (último pedido 19:30), no admite reserva, todo no fumador y con niños bienvenidos. Si ya has comido hōtō, pide mejor otra cosa que el hōtō de calabaza: hay platos de arroz y tempura.",
              "locationQuery": "Koshu Houtou Kosaku Kawaguchiko, Funatsu, Fujikawaguchiko",
              "meal": "comida",
              "price": "¥1.500-2.200"
            },
            {
              "id": "rest-1228-r3",
              "name": "Lake Bake",
              "specialty": "Panadería-cafetería",
              "recommendation": "Panadería-cafetería junto al Parque Oishi, con muy buena nota en Tabelog. Abre 10:00-17:00 (último pedido 15:30); cierra miércoles y el 2º/4º jueves, por lo que el lunes 28 abre. Compra pan o bollería para llevar si llegas justo.",
              "locationQuery": "Lake Bake, Oishi, Fujikawaguchiko",
              "meal": "merienda",
              "top": true,
              "price": "¥500-1.000",
              "suggestedTime": "15:30"
            },
            {
              "id": "rest-8-1",
              "name": "Houtou Fudou Kawaguchiko",
              "specialty": "Houtou Udon (Fideos anchos en sopa de miso)",
              "recommendation": "Plato térmico tradicional imprescindible para combatir el frío invernal.",
              "locationQuery": "Houtou Fudou Kawaguchiko",
              "meal": "cena",
              "top": true,
              "price": "¥1.400-2.000",
              "suggestedTime": "10:30"
            },
            {
              "id": "rest-1228-r2",
              "name": "Sanrokuen",
              "specialty": "Robatayaki en casa con fogón",
              "recommendation": "Parrilla de carbón en fogón central (irori), brochetas de carne, verduras y pescado, con ambiente de casa antigua. Cierra los jueves, así que el lunes 28 y martes 29 abre. Ojo: el local es algo ahumado; se paga ~¥4.000-5.000 por persona y es conocido entre turistas, pero con sabor auténtico. Acepta niños y es no fumador según Tabelog.",
              "locationQuery": "Sanrokuen, Funatsu, Fujikawaguchiko",
              "meal": "cena",
              "top": true,
              "price": "¥4.000-5.000",
              "suggestedTime": "18:00"
            },
            {
              "id": "rest-8-2",
              "name": "Oishi Park Cafe",
              "specialty": "Helado de Lavanda y Vistas al Fuji",
              "recommendation": "Probar el helado artesanal contemplando el volcán.",
              "locationQuery": "Oishi Park Cafe Kawaguchiko"
            }
          ],
          "planNote": "Día tranquilo de llegada: Shinjuku 8:30 → Otsuki 9:35 → Fujikyu hasta Kawaguchiko. Dejad las maletas en el hotel si aún no se puede entrar y comed houtou antes de pasear por el lago. Horario orientativo: llegada a Kawaguchiko hacia las 11:00, comida de houtou hacia las 11:30, santuarios y Torii del Cielo desde las 12:45, cascada Haha-no-Shirataki a las 14:45, parque Nagasaki a las 15:45 y parque Oishi al atardecer (hacia las 16:30), con el Fuji de frente."
        },
        {
          "dayIndex": 9,
          "date": "2026-12-29",
          "formattedDate": "Martes, 29 de Diciembre de 2026",
          "shortDate": "29 Dic",
          "title": "Chureito, Fujiyoshida, Oshino y Kawaguchiko",
          "location": "Fujikawaguchiko",
          "accommodationId": "hotel-3",
          "activities": [
            {
              "id": "act-9-5",
              "title": "Parque Arakurayama Sengen",
              "locationQuery": "Chureito Pagoda Arakurayama Sengen Park",
              "type": "sights",
              "learnInfo": {
                "title": "Parque Arakurayama Sengen (Pagoda Chureito)",
                "subtitle": "29 de Diciembre • Fujiyoshida ⛩️",
                "summary": "La postal más famosa de todo Japón: una pagoda roja de cinco pisos con el Monte Fuji de fondo.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Para llegar arriba hay que subir 398 escalones (llamados la escalera Sakuya).",
                    "type": "historical"
                  },
                  {
                    "label": "Misión Kawaii para James",
                    "text": "¡Contar los cinco tejados de la pagoda! Cada piso representa uno de los cinco elementos de la filosofía budista: Tierra, Agua, Fuego, Viento y Vacío.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "08:30"
            },
            {
              "id": "act-9-6",
              "title": "Santuario Kitaguchi Hongu Fuji Sengen",
              "locationQuery": "Kitaguchi Hongu Fuji Sengen Shrine",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Kitaguchi Hongu Fuji Sengen",
                "subtitle": "29 de Diciembre • Fujiyoshida",
                "summary": "El punto de partida histórico donde los antiguos peregrinos iniciaban el ascenso a pie al monte sagrado.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "El bosque de entrada cuenta con cedros milenarios gigantes (Sugi) de más de 1.000 años de antigüedad que han visto pasar a generaciones de montañeros.",
                    "type": "historical"
                  },
                  {
                    "label": "Respeto y Etiqueta",
                    "text": "Haced una reverencia respetuosa al cruzar el enorme Torii de madera roja que marca el inicio del camino sagrado.",
                    "type": "etiquette"
                  }
                ]
              },
              "suggestedTime": "10:45"
            },
            {
              "id": "act-9-8",
              "title": "Zona comercial Honcho 2-chome",
              "locationQuery": "Honcho 2-chome Fujiyoshida",
              "type": "shopping",
              "suggestedTime": "11:30"
            },
            {
              "id": "act-9-9",
              "title": "Manantiales de Oshino Hakkai",
              "locationQuery": "Oshino Hakkai Yamanashi",
              "type": "sights",
              "learnInfo": {
                "title": "Manantiales de Oshino Hakkai",
                "subtitle": "29 de Diciembre • Oshino",
                "summary": "Ocho estanques cristalinos alimentados por la nieve derretida del Monte Fuji, que se filtra a través de capas de lava durante más de 80 años.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "El agua es tan purísima y transparente que se pueden ver peces enormes nadando a varios metros de profundidad como si flotaran en el aire.",
                    "type": "geography"
                  },
                  {
                    "label": "Píldora Kawaii / Misión",
                    "text": "¡Acercaos al estanque central Waku-ike para tocar el agua helada de la nieve derretida del Fuji!",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "12:30"
            },
            {
              "id": "act-9-3",
              "title": "Teleférico Panorámico del Monte Fuji",
              "locationQuery": "Mt. Fuji Panoramic Ropeway",
              "type": "sights",
              "suggestedTime": "15:00"
            },
            {
              "id": "act-9-1",
              "title": "Mirador Ubuyagasaki",
              "locationQuery": "Ubuyagasaki Kawaguchiko",
              "type": "sights",
              "suggestedTime": "16:00"
            }
          ],
          "shops": [
            {
              "id": "shop-9-1",
              "name": "Fujisan Shokupan Bakery",
              "category": "Panadería Temática",
              "note": "Pan de molde con el dibujo del Monte Fuji al cortar la rebanada.",
              "locationQuery": "Fujisan Shokupan Kawaguchiko"
            },
            {
              "id": "shop-9-2",
              "name": "Ide Sake Brewery",
              "category": "Destilería de Sake local",
              "note": "Sake elaborado con agua pura del deshielo del Monte Fuji.",
              "locationQuery": "Ide Sake Brewery Kawaguchiko"
            }
          ],
          "restaurants": [
            {
              "id": "rest-1229-r1",
              "name": "Miura Udon",
              "specialty": "Yoshida udon (fideos duros)",
              "recommendation": "Yoshida udon de verdad, firmes y con repollo en caldo de miso y soja, en Shimoyoshida. Su nota alta viene de un listado de Tabelog de 2020 que lo da cerrado los miércoles, por lo que el martes 29 debería abrir. Hay tatami y niños admitidos. Es un local muy buscado: puede haber cola.",
              "locationQuery": "Miura Udon, Shimoyoshida, Fujiyoshida",
              "meal": "comida",
              "top": true,
              "price": "¥600-1.000",
              "suggestedTime": "11:30",
              "verify": true
            },
            {
              "id": "rest-1229-r2",
              "name": "Tensho-an (Oshino)",
              "specialty": "Soba hecho a mano (bukkake)",
              "recommendation": "Soba artesanal en casa antigua con techo de paja, con agua de manantial de Oshino y condimentos de su huerta. Pide el bukkake soba (~¥1.375). Abre desde las 11:00 hasta agotar, cierra los miércoles (el 29 es martes). Ojo: la ficha de Tabelog da nota 3.49 y es un clásico, no una trampa.",
              "locationQuery": "Tensho-an soba, Oshino, Yamanashi",
              "meal": "comida",
              "price": "¥1.400-1.700",
              "suggestedTime": "13:00"
            },
            {
              "id": "rest-1229-r3",
              "name": "Shinsuido",
              "specialty": "Kakigori y zenzai",
              "recommendation": "Tienda de hielo raspado y dulces japoneses con nota alta (3.55). En invierno tiene zenzai (sopa de judías dulces, ¥800). Ficha: 11:00-16:30, cierra los lunes (la ficha es incoherente), solo efectivo, 20 plazas. Reserva por Instagram. Ojo: tras Ubuyagasaki a las 16:00 hay muy poco margen, solo si adelantas la ruta.",
              "locationQuery": "Shinsuido kakigori, Funatsu, Fujikawaguchiko",
              "meal": "merienda",
              "top": true,
              "price": "¥750-900",
              "suggestedTime": "15:30"
            },
            {
              "id": "rest-9-1",
              "name": "Kosaku Kawaguchiko",
              "specialty": "Houtou Udon con Calabaza y Jabalí",
              "recommendation": "Restaurante en casa tradicional de madera con suelo de tatami.",
              "locationQuery": "Kosaku Kawaguchiko",
              "meal": "cena",
              "top": true,
              "price": "¥1.500-2.200",
              "suggestedTime": "18:00"
            },
            {
              "id": "rest-9-2",
              "name": "Sanrokuen",
              "specialty": "BBQ Robatayaki Tradicional",
              "recommendation": "Pescado de río y brochetas asadas en el fogón Irori central.",
              "locationQuery": "Sanrokuen Kawaguchiko",
              "meal": "cena",
              "price": "¥4.000-5.000"
            }
          ],
          "planNote": "Ruta de este a oeste, sin volver sobre lo andado: Chureito por la mañana (el Fuji suele estar más claro), Fujiyoshida, Oshino a mediodía y vuelta a Kawaguchiko para el teleférico o Ubuyagasaki al atardecer. Quitados: Shinobi no Sato, Komagari Plaza, Arayayama y el barco.",
          "planB": "Con nubes bajas, el Fuji no se ve: dejad el teleférico para la tarde si despeja, o cambiadlo por Oishi Park."
        },
        {
          "dayIndex": 10,
          "date": "2026-12-30",
          "formattedDate": "Miércoles, 30 de Diciembre de 2026",
          "shortDate": "30 Dic",
          "title": "Llegada a Takayama (paseo nocturno)",
          "location": "Takayama",
          "accommodationId": "hotel-4",
          "transport": {
            "id": "transport-10",
            "title": "Kawaguchiko → Takayama",
            "status": "confirmed",
            "passengers": "2 adultos y 2 niños",
            "note": "Esperas: 1 h 30 min en Mishima y solo 11 min de transbordo en Nagoya. En Nagoya id directos al andén del Hida.",
            "segments": [
              {
                "id": "transport-10-1",
                "mode": "bus",
                "label": "Autobús Kawaguchiko → Mishima (Fuji Kyuko)",
                "from": "Estación de Kawaguchiko",
                "fromKanji": "河口湖駅",
                "fromQuery": "Kawaguchiko Station",
                "to": "Estación de Mishima (salida norte)",
                "toKanji": "三島駅北口",
                "toQuery": "Mishima Station North Exit",
                "depart": "09:55",
                "arrive": "11:25",
                "detail": "Bus 0172, coche 1, asientos 9A, 9B, 10A y 10B."
              },
              {
                "id": "transport-10-2",
                "mode": "shinkansen",
                "label": "Shinkansen Kodama 823",
                "from": "Mishima",
                "fromKanji": "三島駅",
                "fromQuery": "Mishima Station",
                "to": "Nagoya",
                "toKanji": "名古屋駅",
                "toQuery": "Nagoya Station",
                "depart": "12:55",
                "arrive": "14:37",
                "detail": "Coche 12, asientos 4A, 4B, 4C y 4D (reservados, vagón no fumadores)."
              },
              {
                "id": "transport-10-3",
                "mode": "limited-express",
                "label": "Limited Express Hida 13",
                "from": "Nagoya",
                "fromKanji": "名古屋駅",
                "fromQuery": "Nagoya Station",
                "to": "Takayama",
                "toKanji": "高山駅",
                "toQuery": "Takayama Station Gifu",
                "depart": "14:48",
                "arrive": "17:13",
                "detail": "Coche 2, asientos 3C, 3D, 4C y 4D (reservados, vagón no fumadores)."
              }
            ]
          },
          "activities": [
            {
              "id": "act-10-13",
              "title": "Puente Nakahashi",
              "locationQuery": "Nakahashi Bridge Takayama",
              "type": "sights",
              "learnInfo": {
                "title": "Puente Nakahashi",
                "subtitle": "30 de Diciembre • Takayama",
                "summary": "El icónico puente de madera lacada en rojo bermellón que cruza el río Miyagawa.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "El puente rojo de Nakahashi es el símbolo emblemático que conecta el centro antiguo de Takayama con las colinas de los templos.",
                    "type": "cultural"
                  },
                  {
                    "label": "Píldora Kawaii",
                    "text": "¡Mirad hacia abajo al río helado para saludar a los patos e patitos que nadan alegremente entre la nieve!",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "17:45"
            },
            {
              "id": "act-10-10",
              "title": "Distrito histórico Sanmachi Suji",
              "locationQuery": "Sanmachi Suji Takayama",
              "type": "sights",
              "learnInfo": {
                "title": "Distrito Histórico Sanmachi Suji",
                "subtitle": "30 de Diciembre • Takayama",
                "summary": "Un conjunto de tres calles perfectamente conservadas de la época de Edo (siglos XVII-XIX) con casas de madera oscura, tiendas tradicionales y canales de agua limpia.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Las grandes bolas de ramas de cedro (Sugidama) colgadas en las entradas indican que allí se elabora sake tradicional.",
                    "type": "historical"
                  },
                  {
                    "label": "Píldora Gastronómica",
                    "text": "Aquí se prueba el famoso sushi de ternera de Hida servido sobre una galleta crujiente de arroz.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "18:15"
            }
          ],
          "shops": [
            {
              "id": "shop-10-1",
              "name": "Tiendas de artesanía en Sanmachi Suji",
              "category": "Muñecos Sarubobo",
              "note": "Comprar el amuleto tradicional rojo Sarubobo de la región de Hida.",
              "locationQuery": "Sanmachi Suji Takayama"
            }
          ],
          "restaurants": [
            {
              "id": "rest-1230-r3",
              "name": "Fujimiya Kajibashi",
              "specialty": "Dango y gohei mochi",
              "recommendation": "Parada clásica para mitarashi dango y gohei mochi (arroz a la brasa con miso-nuez, especialidad de Hida) junto al puente Kajibashi. Abre 8:00-18:00, cierra los jueves, así que el 30 abre pero hasta las 18:00. Muy ajustado tras Nakahashi a las 17:45: solo si llegas al Hida antes de lo previsto.",
              "locationQuery": "Fujimiya Kajibashi, Honmachi, Takayama",
              "meal": "merienda",
              "price": "¥200-500",
              "suggestedTime": "18:00"
            },
            {
              "id": "rest-1230-r1",
              "name": "Ajihei",
              "specialty": "Izakaya local de Hida",
              "recommendation": "Izakaya sencillo con platos de Hida: tsukemono steak (verdura encurtida a la plancha), hoba miso y marisco de Hokuriku. Abre 17:00-0:00 todos los días, pero CIERRA el 31 dic y el 1 ene, así que el 30 es su última noche. Niños bienvenidos; 6 min andando de la estación; reserva online disponible.",
              "locationQuery": "Ajihei izakaya, Hatsuda-cho, Takayama",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reserva online en Hotpepper (hasta 3 días antes) o por teléfono",
              "price": "¥2.000-3.000",
              "suggestedTime": "18:45"
            },
            {
              "id": "rest-1230-r2",
              "name": "Ajikura Tengoku",
              "specialty": "Yakiniku de carne de Hida",
              "recommendation": "Es la rest-12-1 actual y está a 2 min de la estación. Yakiniku y sukiyaki con carne de Hida; cierra los martes, abre el 30. Sirve 17:00-22:00. Recomienda reservar con anticipación por teléfono (0577-37-1129). Fin de año no verificado.",
              "locationQuery": "Ajikura Tengoku, Hanasato-cho, Takayama",
              "meal": "cena",
              "reservation": "recommended",
              "reserveHow": "Llamar al 0577-37-1129 (en japonés) o pedir al hotel que lo haga",
              "price": "¥4.000-6.000"
            },
            {
              "id": "rest-10-2",
              "name": "Hidagyu Maruaki",
              "specialty": "Yakiniku de Carne de Hida",
              "recommendation": "Carne marmoleada A5 a la parrilla de altísima calidad.",
              "locationQuery": "Maruaki Takayama"
            }
          ],
          "planNote": "Llegáis a las 17:13: solo un paseo ligero cerca del hotel y cena. Muchas tiendas de Sanmachi Suji cierran sobre las 17:00, pero las calles iluminadas valen la pena. El resto de Takayama queda para el 31 y el 1."
        },
        {
          "dayIndex": 11,
          "date": "2026-12-31",
          "formattedDate": "Jueves, 31 de Diciembre de 2026",
          "shortDate": "31 Dic",
          "title": "Takayama completo (Nochevieja)",
          "location": "Takayama",
          "accommodationId": "hotel-4",
          "activities": [
            {
              "id": "act-11-13",
              "title": "Mercado matinal de Miyagawa (Takayama)",
              "locationQuery": "Miyagawa Morning Market Takayama",
              "type": "shopping",
              "suggestedTime": "08:00",
              "practical": {
                "note": "Mercado junto al río, desde primera hora. Comprobar si abre el 31 de diciembre."
              },
              "learnInfo": {
                "title": "Mercado de Miyagawa",
                "subtitle": "Takayama",
                "summary": "Un mercadillo junto al río con verduras, encurtidos y artesanía de la región, desde primera hora.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Existe desde la época Edo y sigue siendo el mercado matinal más conocido de Takayama.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Se llega temprano, antes de las 9:00, y se compra en efectivo. Comprobad si abre el 31 de diciembre.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-11-1",
              "title": "Nakabashi Park (Takayama)",
              "locationQuery": "Nakabashi Park Takayama",
              "type": "sights",
              "suggestedTime": "09:15"
            },
            {
              "id": "act-11-2",
              "title": "Takayama Jinya (cerrada el 31: solo por fuera)",
              "locationQuery": "Takayama Jinya",
              "type": "sights",
              "practical": {
                "hours": "8:45–16:30 (taquilla hasta 16:00)",
                "closed": "Cerrado del 29 dic al 3 ene",
                "note": "Gratis hasta 18 años; adultos 500 ¥.",
                "warning": "Está en la ruta del 31 de diciembre, pero ese día cierra (cierre de fin de año, del 29 dic al 3 ene). Conviene sustituirlo por otra parada o verlo solo por fuera."
              },
              "suggestedTime": "10:00"
            },
            {
              "id": "act-10-6",
              "title": "Residencia Yoshijima",
              "locationQuery": "Yoshijima Heritage House Takayama",
              "type": "sights",
              "suggestedTime": "11:00"
            },
            {
              "id": "act-10-7",
              "title": "Residencia Kusakabe",
              "locationQuery": "Kusakabe Heritage House Takayama",
              "type": "sights",
              "suggestedTime": "11:45"
            },
            {
              "id": "act-10-9",
              "title": "Museo de la Ciudad de Takayama",
              "locationQuery": "Takayama Museum of History and Art",
              "type": "culture",
              "suggestedTime": "14:00"
            },
            {
              "id": "act-10-12",
              "title": "Destilería Funasaka",
              "locationQuery": "Funasaka Sake Brewery Takayama",
              "type": "food",
              "suggestedTime": "15:00"
            },
            {
              "id": "act-10-11",
              "title": "Destilería Kawashiri",
              "locationQuery": "Kawashiri Sake Brewery Takayama",
              "type": "food",
              "suggestedTime": "15:45"
            }
          ],
          "shops": [
            {
              "id": "shop-10-2",
              "name": "Funasaka Sake Brewery",
              "category": "Cata & Venta de Sake",
              "note": "Dispensador automático de monedas para probar varios tipos de sake.",
              "locationQuery": "Funasaka Sake Brewery Takayama"
            },
            {
              "id": "shop-10-1-d11",
              "name": "Tiendas de artesanía en Sanmachi Suji",
              "category": "Muñecos Sarubobo",
              "note": "Comprar el amuleto tradicional rojo Sarubobo de la región de Hida.",
              "locationQuery": "Sanmachi Suji Takayama"
            }
          ],
          "restaurants": [
            {
              "id": "rest-1231-r1",
              "name": "Tsuzumi Soba",
              "specialty": "Ramen de Takayama (chuka soba)",
              "recommendation": "Ramen de Takayama clásico: caldo de soja ligero y un toque dulce, con wantan-men como especialidad. Según una guía abre 11:30-14:00 y 17:00-21:00, cierra martes y el 1 de enero, por lo que el 31 abriría; es dato de guía sin fecha, confirma. Niños comen ramen sin problema.",
              "locationQuery": "Tsuzumi Soba, Asahi-cho, Takayama",
              "meal": "comida",
              "top": true,
              "price": "¥900-1.200",
              "suggestedTime": "12:15"
            },
            {
              "id": "rest-10-3",
              "name": "Menya Shirakawa",
              "specialty": "Takayama Ramen",
              "recommendation": "Fideos finos rizados en caldo claro de pollo y salsa de soja frita.",
              "locationQuery": "Menya Shirakawa Takayama",
              "meal": "comida",
              "price": "¥900-1.100"
            },
            {
              "id": "rest-1231-r2",
              "name": "Hida Takayama Meat",
              "specialty": "Carne de Hida, hamburguesa",
              "recommendation": "Plan B seguro: la web oficial dice 'abierto todos los días del año' (restaurante 2º piso 11:00-17:00, tienda 8:30-18:00). Hamburguesa de ¥2.180 y steak de Hida desde ¥4.180. Es un sitio turístico en la calle Sanmachi, no es joya, pero abre en fin de año. Aviso: la web no confirma 31/1; llamar al 0577-57-7155.",
              "locationQuery": "Hida Takayama Meat, Kamisannomachi, Takayama",
              "meal": "comida",
              "reservation": "recommended",
              "reserveHow": "Teléfono 0577-57-7155",
              "price": "¥2.200-4.200"
            },
            {
              "id": "rest-1231-r5",
              "name": "Hida Kotte-ushi",
              "specialty": "Nigiri de carne de Hida",
              "recommendation": "Nigiri de carne de Hida de comer en la calle (3 piezas, ~¥700-1.000), se suelen servir flameados; confirma en el puesto que no sea crudo para los niños. Abre 10:00-17:00, 'abierto todo el año'. Es la rest-10-1 actual, pero tiene sentido el 31, no la tarde del 30.",
              "locationQuery": "Hida Kotte Ushi, Kamisannomachi, Takayama",
              "meal": "merienda",
              "top": true,
              "price": "¥700-1.000",
              "suggestedTime": "14:00"
            },
            {
              "id": "rest-1231-r6",
              "name": "Mizuma",
              "specialty": "Mitarashi dango y gohei mochi",
              "recommendation": "Tienda de dulces japoneses con mitarashi dango a ~¥80 el palo, gohei mochi y dagashi. Horario según ficha: 9:30-17:00 lunes, martes, jueves y viernes; cierra los miércoles. El 31 (jueves) abriría. Fin de año no consta.",
              "locationQuery": "Mizuma wagashi, Kamiichinomachi, Takayama",
              "meal": "merienda",
              "price": "¥100-400"
            },
            {
              "id": "rest-1231-r3",
              "name": "Maruaki Hida Takayama",
              "specialty": "Yakiniku de carne de Hida",
              "recommendation": "Es la rest-10-2 actual. Hotpepper dice abierto todos los días del año salvo el 1 de enero: 17:00-21:00 (último pedido 20:30), así que el 31 abre pero conviene ir pronto. Familias bienvenidas con mesa horigotatsu y sala privada para 4. Sin reserva online: hay lista en el local.",
              "locationQuery": "Maruaki Hida Takayama, Tenma-cho, Takayama",
              "meal": "cena",
              "top": true,
              "price": "¥3.500-5.000",
              "suggestedTime": "17:30"
            },
            {
              "id": "rest-1231-r4",
              "name": "Nihonkai Shoya Takayama Ekimae",
              "specialty": "Izakaya de cadena (plan B)",
              "recommendation": "Es una cadena, no una joya, pero verificado: el 31 dic 2026 abre 16:00-21:00 (horario reducido) y se reserva online. A 2 min de la estación. Úsala solo como plan B de Nochevieja. El 1 ene aparece como 'llamar'.",
              "locationQuery": "Nihonkai Shoya Takayama Ekimae",
              "meal": "cena",
              "reservation": "recommended",
              "reserveHow": "Reserva online en Hotpepper (cierra a las 21:00 del mismo día)",
              "price": "¥2.500-3.500"
            },
            {
              "id": "rest-11-2",
              "name": "Kyōya Takayama",
              "specialty": "Cena de Nochevieja Tradicional",
              "recommendation": "Restaurante histórico de Takayama para probar fideos Toshikoshi Soba de fin de año.",
              "locationQuery": "Kyoya Takayama",
              "meal": "cena",
              "reservation": "required",
              "reserveHow": "Llamad o escribid al local ya: las dos fuentes que encontré se contradicen en el horario de Nochevieja y no he podido confirmar que abra.",
              "verify": true
            }
          ],
          "planNote": "Mañana en el mercado de Miyagawa y las casas históricas; tarde en las destilerías de sake. Varias entradas cierran del 29 dic al 3 ene (por ejemplo la Takayama Jinya): comprobad cada una antes de ir. Reservad la cena de Nochevieja, muchos restaurantes cierran.",
          "planB": "Con nieve fuerte, quedaos dentro del casco histórico y dejad el Higashiyama para el 1."
        },
        {
          "dayIndex": 12,
          "date": "2027-01-01",
          "formattedDate": "Viernes, 1 de Enero de 2027",
          "shortDate": "1 Ene",
          "title": "Año Nuevo en Takayama (opciones según nieve)",
          "location": "Takayama",
          "accommodationId": "hotel-4",
          "activities": [
            {
              "id": "act-10-1",
              "title": "Santuario Sakurayama Hachiman",
              "locationQuery": "Sakurayama Hachimangu Takayama",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Sakurayama Hachiman y Ruta Higashiyama",
                "subtitle": "01 de Enero • Takayama",
                "summary": "El santuario protector del norte de la ciudad y el tranquilo camino de templos de madera entre cedros gigantes.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Custodia las majestuosas carrozas Yatai de más de 300 años utilizadas en el célebre Festival de Takayama.",
                    "type": "historical"
                  },
                  {
                    "label": "Píldora Kawaii / Misión",
                    "text": "Pasear en silencio por la ruta Higashiyama escuchando el crujido de las botas en la nieve bajo los arboles centenarios.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "09:00"
            },
            {
              "id": "act-12-7",
              "title": "Santuario Hie",
              "locationQuery": "Hie Shrine Takayama",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Hie y Templo Hida Kokubunji",
                "subtitle": "01 de Enero • Takayama (Hatsumode)",
                "summary": "Los lugares donde los habitantes de Takayama acuden el 1 de enero para hacer el Hatsumode (la primera visita del año al santuario para pedir buena suerte).",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "En Hida Kokubunji hay un árbol Ginkgo gigante de más de 1.200 años. La leyenda dice que cuando caen todas sus hojas doradas, llega la gran nevada del invierno.",
                    "type": "historical"
                  },
                  {
                    "label": "Tradición de Año Nuevo",
                    "text": "Hatsumode es la tradición japonesa de hacer la primera oración del año en el santuario para desear salud y prosperidad familiar.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "10:00"
            },
            {
              "id": "act-11-4",
              "title": "Opción A · Aldea Gassho de Shirakawa-go (solo sin nieve fuerte)",
              "locationQuery": "Shirakawago Gassho Village",
              "type": "sights",
              "learnInfo": {
                "title": "Aldea Histórica de Shirakawa-go (Ogimachi)",
                "subtitle": "01 de Enero • Shirakawa-go ❄️",
                "summary": "Una aldea de montaña declarada Patrimonio de la Humanidad, famosa por sus casas con tejados de paja empinados (Gassho-zukuri).",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Gassho-zukuri significa 'construido como manos en oración'. Los tejados tienen una inclinación de 60 grados para que las toneladas de nieve invernal resbalen y no colapsen las estructuras.",
                    "type": "historical"
                  },
                  {
                    "label": "Detalle de Ingeniería",
                    "text": "¡Las casas se construyeron sin usar un solo clavo de metal! Toda la estructura de madera se amarra con cuerdas de paja de arroz.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "11:00"
            },
            {
              "id": "act-12-10",
              "title": "Opción B · Hida-Furukawa en tren (canal Setogawa)",
              "locationQuery": "Setogawa Canal Hida Furukawa",
              "type": "sights",
              "suggestedTime": "11:00",
              "practical": {
                "note": "Trayecto corto en tren JR desde Takayama (unos 16 min); comprobad el horario festivo."
              },
              "learnInfo": {
                "title": "Hida-Furukawa",
                "subtitle": "Gifu",
                "summary": "Un pueblo tranquilo a unos 16 minutos en tren de Takayama, con canales y casas de almacenes blancos.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "En el canal Setogawa viven cientos de carpas koi. Es un paseo corto y bonito.",
                    "type": "funFact"
                  },
                  {
                    "label": "Cultura Pop",
                    "text": "La estación de Hida-Furukawa aparece en la película «Your Name».",
                    "type": "cultural"
                  }
                ]
              }
            },
            {
              "id": "act-10-3",
              "title": "Opción C · Templos de Higashiyama (paseo local)",
              "locationQuery": "Higashiyama Walking Course Takayama",
              "type": "sights",
              "suggestedTime": "14:00"
            },
            {
              "id": "act-12-1",
              "title": "Parque Shiroyama",
              "locationQuery": "Shiroyama Park Takayama",
              "type": "sights",
              "suggestedTime": "15:30"
            },
            {
              "id": "act-12-3",
              "title": "Ruinas del castillo de Takayama",
              "locationQuery": "Takayama Castle Ruins",
              "type": "sights",
              "suggestedTime": "16:00"
            }
          ],
          "shops": [
            {
              "id": "shop-12-1",
              "name": "Miyagawa Morning Market (Especial Año Nuevo)",
              "category": "Mercado local",
              "note": "Puestos de encurtidos locales, verduras de invierno y artesanía de madera.",
              "locationQuery": "Miyagawa Morning Market Takayama"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0101-r1",
              "name": "Hida Takayama Meat",
              "specialty": "Carne de Hida, hamburguesa",
              "recommendation": "La web oficial dice abierto todos los días del año: restaurante 2º piso 11:00-17:00. Hamburguesa ¥2.180. El 1 ene casi todo lo demás cierra, por eso es la opción más fiable. Es turístico en la calle Sanmachi; llama antes (0577-57-7155).",
              "locationQuery": "Hida Takayama Meat, Kamisannomachi, Takayama",
              "meal": "comida",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Teléfono 0577-57-7155",
              "price": "¥2.200-4.200"
            },
            {
              "id": "rest-0101-r2",
              "name": "Hida Soba Hida (Hida-san Soba)",
              "specialty": "Soba de Hida",
              "recommendation": "Soba de trigo sarraceno de Hida a 1 min de la estación, con tatami y niños bienvenidos. Cierra los jueves. Hotpepper marca el 1-3 ene como 'solicitud de reserva', es decir, puede aceptar clientes. 11:00-15:00, hasta agotar. Llama antes.",
              "locationQuery": "Hida soba Hida, Hanasato-cho, Takayama",
              "meal": "comida",
              "reservation": "recommended",
              "reserveHow": "Hotpepper (solicitud) o teléfono",
              "price": "¥1.200-1.800",
              "verify": true
            },
            {
              "id": "rest-0101-r5",
              "name": "Hida Kotte-ushi",
              "specialty": "Nigiri de carne de Hida",
              "recommendation": "Según GLT abre sin día de cierre, 10:00-17:00. No hay aviso de Año Nuevo. Nigiri de carne para comer caminando.",
              "locationQuery": "Hida Kotte Ushi, Kamisannomachi, Takayama",
              "meal": "merienda",
              "top": true,
              "price": "¥700-1.000",
              "verify": true
            },
            {
              "id": "rest-0101-r3",
              "name": "Izakaya Maruichi",
              "specialty": "Izakaya",
              "recommendation": "Izakaya a 1 min de la estación. La ficha da 17:00-22:00 todos los días y festivos, sin aviso de Año Nuevo. Reservas online no activas: llamar. Opción plausible, no verificada.",
              "locationQuery": "Izakaya Maruichi, Hanasato-cho, Takayama",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Llamar",
              "price": "¥2.500-3.500",
              "verify": true
            },
            {
              "id": "rest-0101-r4",
              "name": "Nihonkai Shoya Takayama Ekimae",
              "specialty": "Izakaya de cadena (plan B)",
              "recommendation": "Cadena, pero abre 16:00-23:00 en días normales; el 1 de enero aparece como 'llamar' en Hotpepper. Opción de último recurso. Plan B real: konbini y comida pedida en el hotel.",
              "locationQuery": "Nihonkai Shoya Takayama Ekimae",
              "meal": "cena",
              "reservation": "recommended",
              "reserveHow": "Llamar para confirmar",
              "price": "¥2.500-3.500",
              "verify": true
            }
          ],
          "planNote": "Hatsumode por la mañana y luego una de las opciones según la nieve. Shirakawa-go: solo si no hay nieve fuerte ni avisos de carretera; el autobús requiere reserva. Si hay dudas, tren a Hida-Furukawa. Con el cansancio de Nochevieja, el plan local es perfectamente válido.",
          "planB": "Con alerta de nevadas, descartad Shirakawa-go y quedaos con Hida-Furukawa o con el plan local."
        }
      ]
    },
    {
      "stage_id": 3,
      "name": "Kioto y Excursión a Nara",
      "subtitle": "Etapa 3",
      "dateRange": "2 – 6 Ene",
      "start_date": "2027-01-02",
      "end_date": "2027-01-06",
      "accommodations": [
        {
          "id": "hotel-5",
          "name": "Kamon Inn Toji Higashi",
          "kanjiName": "カモンイン 東寺東 (京都)",
          "japaneseAddress": "〒601-8428 京都府京都市南区東寺東門前町41",
          "englishAddress": "41 Tojihigashimonzencho, Minami Ward, Kyoto 601-8428",
          "check_in": "2027-01-02",
          "check_out": "2027-01-07",
          "nearestStation": "Estación Kintetsu Toji / Estación JR Kyoto"
        }
      ],
      "days": [
        {
          "dayIndex": 13,
          "date": "2027-01-02",
          "formattedDate": "Sábado, 2 de Enero de 2027",
          "shortDate": "2 Ene",
          "title": "Llegada a Kioto: Toji, Sanjūsangen-dō, Honganji y Nintendo",
          "location": "Kyoto",
          "accommodationId": "hotel-5",
          "transport": {
            "id": "transport-13",
            "title": "Takayama → Kioto",
            "status": "confirmed",
            "passengers": "2 adultos y 2 niños",
            "note": "Billete comprado: Limited Express Takayama → Kioto con tarifa básica (zona ciudad de Kioto, válido del 2 al 4 de enero), 2 adultos y 2 niños. Llegada a Kioto a las 11:15. Por seguridad, los números de reserva no se guardan en la app.",
            "segments": [
              {
                "id": "transport-13-1",
                "mode": "limited-express",
                "label": "Limited Express Hida",
                "from": "Takayama",
                "fromKanji": "高山駅",
                "fromQuery": "Takayama Station Gifu",
                "to": "Nagoya",
                "toKanji": "名古屋駅",
                "toQuery": "Nagoya Station",
                "note": "Tren Hida (Takayama → Nagoya) y transbordo al Shinkansen. Mirad el andén y el vagón en el billete."
              },
              {
                "id": "transport-13-2",
                "mode": "shinkansen",
                "label": "Shinkansen Nagoya → Kioto",
                "from": "Nagoya",
                "fromKanji": "名古屋駅",
                "fromQuery": "Nagoya Station",
                "to": "Kioto",
                "toKanji": "京都駅",
                "toQuery": "Kyoto Station",
                "note": "Unos 35-40 min. Se reserva junto con el Hida para tener el transbordo asegurado.",
                "arrive": "11:15"
              }
            ]
          },
          "activities": [
            {
              "id": "act-13-1",
              "title": "Templo Tō-ji",
              "locationQuery": "Toji Temple Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Tō-ji y Torre de Kioto",
                "subtitle": "02 de Enero • Kioto Sur",
                "summary": "La pagoda de madera más alta de Japón (55 metros), construida en el siglo IX.",
                "pills": [
                  {
                    "label": "Patrimonio de la Humanidad",
                    "text": "Fundado en el año 796 al comienzo del período Heian, era la puerta de bienvenida este a la antigua capital imperial de Kioto.",
                    "type": "historical"
                  },
                  {
                    "label": "Contraste Único",
                    "text": "Desde sus jardines podéis ver el contraste entre la pagoda clásica del siglo IX y la moderna Torre de Kioto recortada en el cielo.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "12:00",
              "practical": {
                "note": "Está pegado al hotel (puerta este). Pagoda de cinco pisos, la más alta de Japón; el recinto exterior se ve gratis. Comprobar horario de las salas interiores el 2 de enero."
              }
            },
            {
              "id": "act-13-4",
              "title": "Sanjūsangen-dō (1001 estatuas)",
              "locationQuery": "Sanjusangendo Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Sanjūsangen-dō",
                "subtitle": "02 de Enero • Kioto Sur",
                "summary": "El edificio de madera más largo de Japón, que alberga en su interior 1.001 estatuas de tamaño real de Kannon (la diosa de la misericordia), talladas a mano en madera y cubiertas de pan de oro.",
                "pills": [
                  {
                    "label": "Dato Sorprendente",
                    "text": "¡No hay dos caras iguales! Se dice que si miras con atención, encontrarás una estatua que se parece a ti o a alguien que conoces.",
                    "type": "historical"
                  },
                  {
                    "label": "Arquitectura Mítica",
                    "text": "Mide 120 metros de longitud y cuenta con 33 espacios entre columnas (Sanjūsangen) que representan las 33 manifestaciones de la diosa.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "13:45",
              "practical": {
                "hours": "9:00–16:00 (última entrada 15:30)",
                "closed": "Abre todos los días",
                "note": "600 ¥. Desde Kyoto Station, bus 206 o 208 (unos 10 min). 1.001 estatuas de Kannon: unos 45 min."
              }
            },
            {
              "id": "act-13-3",
              "title": "Opción · Templo Tōfuku-ji (Puerta Kusaka)",
              "locationQuery": "Tofukuji Temple Kyoto",
              "type": "sights",
              "suggestedTime": "14:45",
              "practical": {
                "note": "Una parada en Keihan desde Shichijo. Cierra hacia las 16:00: comprobar. Si lo hacéis, saltad Higashi Honganji."
              },
              "learnInfo": {
                "title": "Tōfuku-ji",
                "subtitle": "Kioto",
                "summary": "Gran templo zen conocido por sus arces y por el puente cubierto Tsūten-kyō.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Fue fundado en 1236 y es uno de los cinco grandes templos zen de Kioto.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Cierra pronto en invierno: comprobad la hora antes de ir.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-13-5",
              "title": "Templo Higashi Honganji",
              "locationQuery": "Higashi Honganji Kyoto",
              "type": "sights",
              "suggestedTime": "15:45",
              "practical": {
                "hours": "6:20–16:30 (nov–feb)",
                "closed": "Abre todos los días",
                "note": "Gratis. Goei-dō, el edificio de madera más grande de Kioto. Cierra a las 16:30: llegad antes de las 16:00."
              },
              "learnInfo": {
                "title": "Higashi Honganji",
                "subtitle": "Kioto",
                "summary": "Uno de los edificios de madera más grandes de Japón. Entrada gratuita.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Se fundó en 1602 por orden del shogun Tokugawa Ieyasu.",
                    "type": "historical"
                  },
                  {
                    "label": "Curiosidad Divertida",
                    "text": "En su reconstrucción se usaron cuerdas hechas con el pelo de mujeres devotas para levantar las vigas.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-13-6",
              "title": "Templo Nishi-Honganji",
              "locationQuery": "Nishi Honganji Kyoto",
              "type": "sights",
              "suggestedTime": "16:30",
              "practical": {
                "hours": "5:30–17:00",
                "closed": "Abre todos los días",
                "note": "Gratis. Patrimonio de la Humanidad; a esta hora hay poca gente y luz de atardecer."
              },
              "learnInfo": {
                "title": "Nishi Honganji",
                "subtitle": "Kioto",
                "summary": "Templo budista Patrimonio de la Humanidad, de entrada gratuita y poco concurrido.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Es la sede principal de la escuela Jōdo Shinshū. Sus edificios proceden del periodo Momoyama.",
                    "type": "historical"
                  },
                  {
                    "label": "Consejo",
                    "text": "Se visita por fuera en pocos minutos. Llegad antes de las 17:00.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-13-9",
              "title": "Nintendo KYOTO y Pokémon Center KYOTO (Daimaru Kioto)",
              "locationQuery": "Nintendo Kyoto Daimaru Kyoto",
              "type": "shopping",
              "suggestedTime": "17:45",
              "practical": {
                "note": "Dentro del almacén Daimaru, en Shijo-Karasuma. Comprobar horario del 2 de enero (rebajas de Año Nuevo)."
              },
              "learnInfo": {
                "title": "Nintendo KYOTO",
                "subtitle": "Kioto",
                "summary": "La tienda oficial de Nintendo en la ciudad donde nació la compañía.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Nintendo se fundó en Kioto en 1889 para fabricar cartas hanafuda.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Está dentro del almacén Daimaru, junto al Pokémon Center Kyoto.",
                    "type": "general"
                  }
                ]
              }
            }
          ],
          "shops": [
            {
              "id": "shop-13-v2-10",
              "name": "Nintendo KYOTO (Daimaru Kioto)",
              "category": "Gaming y cultura pop",
              "note": "Antes en el plan del día 6; ahora aquí.",
              "locationQuery": "Nintendo Kyoto Daimaru Kyoto"
            },
            {
              "id": "shop-13-1",
              "name": "Kyoto Station Porta Underground Mall",
              "category": "Moda & Recuerdos de Kioto",
              "note": "Centro comercial subterráneo repleto de dulces Yatsuhashi y artesanía.",
              "locationQuery": "Kyoto Station Porta"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0102-r1",
              "name": "Warajiya",
              "specialty": "Anguila a la parrilla (unagi), clásico",
              "recommendation": "Casa clásica de anguila junto a Sanjūsangen-dō, de las mejor valoradas de la zona. Pide unaju/unadon o el set de hitsumabushi; los niños suelen comer bien el unadon. Cierra los martes. Precio alto (≈¥4.000-8.000 según la ficha); no he podido confirmar que abra el 2 de enero.",
              "locationQuery": "Warajiya Shichijo Higashiyama Kyoto",
              "meal": "comida",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Teléfono o Tabelog; llamar antes para confirmar apertura el 2 ene",
              "price": "¥4.000-8.000",
              "suggestedTime": "13:00",
              "verify": true
            },
            {
              "id": "rest-0102-r2",
              "name": "Honke Daiichi-Asahi Honten",
              "specialty": "Ramen kyoto de toda la vida",
              "recommendation": "Ramen de caldo claro de cerdo y fideos finos, sitio de barrio desde hace décadas, enorme puntuación. Pide el ramen normal o el de char siu; lo comen bien los niños. Cierra los jueves; abre desde la mañana hasta la madrugada, útil si otros locales están cerrados por Año Nuevo.",
              "locationQuery": "Honke Daiichi-Asahi Honten Kyoto Station",
              "meal": "comida",
              "price": "¥1.000-1.500"
            },
            {
              "id": "rest-0102-r4",
              "name": "Maeda Coffee Muromachi Honten",
              "specialty": "Kissaten clásico en antigua tienda de kimonos",
              "recommendation": "Kissaten amplio en un edificio de antigua tienda de kimonos; café Ryunosuke y bocadillos. Abre de 7:00 a 18:00 sin día de cierre semanal. Pide café y un dulce. Sirve para media tarde antes de Nintendo.",
              "locationQuery": "Maeda Coffee Muromachi Honten Kyoto",
              "meal": "merienda",
              "top": true,
              "price": "¥700-1.500",
              "suggestedTime": "16:45"
            },
            {
              "id": "rest-0102-r5",
              "name": "Ogawa Coffee Sakaimachi Nishiki",
              "specialty": "Kissaten en machiya centenaria",
              "recommendation": "Café en una machiya de más de 100 años con vigas de madera, abre 7:00-20:00 sin cierre semanal. Tostada a la brasa y café. Está junto a Nishiki sin ser parte de la calle turística.",
              "locationQuery": "Ogawa Coffee Sakaimachi Nishiki Kyoto",
              "meal": "merienda",
              "price": "¥800-1.500",
              "suggestedTime": "17:00"
            },
            {
              "id": "rest-0102-r3",
              "name": "Tsukeyasai ISOISM",
              "specialty": "Verduras kioto encurtidas, obanzai moderno",
              "recommendation": "Obanzai creativo con verduras de Kioto en miso, aceite o sakekasu, muy bien puntuado y a 5 min de la estación. Pide el plato de 12 verduras encurtidas con arroz. Cena de 17:00 a 22:00 (LO). Cierre irregular: confirmar el 2 de enero.",
              "locationQuery": "Tsukeyasai Isoism Shichijo Karasuma Kyoto",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Web de reservas del local o teléfono 075-353-5016",
              "price": "¥2.000-3.500",
              "suggestedTime": "19:00",
              "verify": true
            },
            {
              "id": "rest-13-2",
              "name": "Sushi no Musashi (Estación de Kioto)",
              "specialty": "Kaitenzushi (Sushi en cinta transportadora)",
              "recommendation": "Sushi fresco, rápido y sabroso dentro del pasillo de la estación.",
              "locationQuery": "Sushi no Musashi Kyoto Station"
            }
          ],
          "planNote": "Llegáis a las 11:15. Dejad las maletas en el hotel (Toji queda pegado a su puerta este) y empezad por Toji. Luego Sanjūsangen-dō (abre todos los días, 9:00–16:00, 600 ¥), los dos Honganji (gratis; Higashi cierra a las 16:30 y Nishi a las 17:00) y de noche Nintendo KYOTO en Daimaru. Tofuku-ji es opcional: cierra pronto (comprobar) y obliga a recortar Higashi Honganji. Fushimi Inari NO este día: hatsumode con multitudes del 1 al 3.",
          "planB": "Si estáis cansados del viaje: Toji, Sanjūsangen-dō y los Honganji (en ese orden) y cenar pronto; Nintendo se puede dejar para otro atardecer cerca de Shijo. Con lluvia, Daimaru y la estación de Kioto son cubiertos."
        },
        {
          "dayIndex": 14,
          "date": "2027-01-03",
          "formattedDate": "Domingo, 3 de Enero de 2027",
          "shortDate": "3 Ene",
          "title": "Arashiyama completo y el noroeste: Ninna-ji, Ryōan-ji y Kinkaku-ji",
          "location": "Kyoto",
          "accommodationId": "hotel-5",
          "activities": [
            {
              "id": "act-14-6",
              "title": "Santuario Nonomiya",
              "locationQuery": "Nonomiya Shrine Arashiyama",
              "type": "sights",
              "suggestedTime": "08:10",
              "practical": {
                "note": "Santuario junto al sendero del bosque; parada de 10 minutos."
              },
              "learnInfo": {
                "title": "Santuario Nonomiya",
                "subtitle": "Arashiyama",
                "summary": "Un pequeño santuario con torii de madera sin corteza, junto al bosque de bambú.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Aquí se purificaban las princesas imperiales antes de viajar al santuario de Ise.",
                    "type": "historical"
                  },
                  {
                    "label": "Cultura",
                    "text": "Aparece en «Genji Monogatari», la novela más antigua de Japón.",
                    "type": "cultural"
                  }
                ]
              }
            },
            {
              "id": "act-14-14",
              "title": "Bosque de bambú de Arashiyama (Sagano)",
              "locationQuery": "Arashiyama Bamboo Grove",
              "type": "sights",
              "suggestedTime": "08:20",
              "practical": {
                "note": "Gratis y siempre abierto. A primera hora está casi vacío."
              },
              "learnInfo": {
                "title": "Bosque de bambú de Arashiyama",
                "subtitle": "Sagano",
                "summary": "Un sendero entre cañas de bambú de decenas de metros. Gratuito y siempre abierto.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "El sonido del viento entre el bambú está en la lista de los «100 paisajes sonoros de Japón».",
                    "type": "funFact"
                  },
                  {
                    "label": "Consejo",
                    "text": "Id antes de las 8:30 para evitar multitudes y sacar fotos sin gente.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-14-4",
              "title": "Templo Tenryū-ji",
              "locationQuery": "Tenryu-ji Temple Arashiyama",
              "type": "sights",
              "learnInfo": {
                "title": "Bosque de Bambú de Arashiyama y Templo Tenryū-ji",
                "subtitle": "03 de Enero • Arashiyama",
                "summary": "Un sendero mágico flanqueado por miles de tallos gigantes de bambú verde que se mecen con el viento.",
                "pills": [
                  {
                    "label": "Sonido Protegido",
                    "text": "El susurro de los tallos de bambú al chocar suavemente con la brisa está catalogado entre los '100 sonidos a preservar en Japón'.",
                    "type": "cultural"
                  },
                  {
                    "label": "Misión Verde",
                    "text": "Caminar despacio alzando la mirada hacia el dosel verde de bambú que filtra la luz del sol.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "08:45",
              "practical": {
                "hours": "8:30–17:00 (última entrada 16:50)",
                "note": "500 ¥ jardín + 300 ¥ edificios. Salida norte directa al bosque de bambú."
              }
            },
            {
              "id": "act-14-17",
              "title": "Villa Ōkōchi Sansō (jardín y matcha)",
              "locationQuery": "Okochi Sanso Villa Arashiyama",
              "type": "sights",
              "suggestedTime": "09:45",
              "practical": {
                "hours": "9:00–17:00",
                "note": "1.000 ¥ incluye matcha y dulce. Jardín con vistas, poco concurrido: joya escondida de Arashiyama."
              },
              "learnInfo": {
                "title": "Villa Ōkōchi Sansō",
                "subtitle": "Arashiyama",
                "summary": "La antigua villa de un actor de cine, con jardines en la ladera y vistas de Kioto.",
                "pills": [
                  {
                    "label": "Dato Práctico",
                    "text": "La entrada incluye un té matcha con un dulce. Se recorre en unos 40 minutos.",
                    "type": "general"
                  },
                  {
                    "label": "Curiosidad",
                    "text": "Okōchi Denjirō dedicó treinta años a construir los jardines con sus ganancias.",
                    "type": "historical"
                  }
                ]
              }
            },
            {
              "id": "act-14-11",
              "title": "Opcional · Templo Otagi Nenbutsu-ji (1.200 rakanes)",
              "locationQuery": "Otagi Nenbutsu-ji Temple",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Otagi Nenbutsu-ji",
                "subtitle": "03 de Enero • Arashiyama",
                "summary": "Un templo escondido en la montaña con 1.200 estatuas de piedra de discípulos de Buda (Rakan).",
                "pills": [
                  {
                    "label": "Dato Kawaii/Divertido",
                    "text": "Las estatuas fueron esculpidas por ciudadanos normales en los años 80 y cada una tiene una expresión cómica o entrañable: una está bebiendo sake, otra sostiene una cámara de fotos y otra sonríe con un gato en brazos.",
                    "type": "funFact"
                  },
                  {
                    "label": "Misión para Lily y James",
                    "text": "¡Buscad entre los musgos la figura esculpida del discípulo que sostiene felizmente a un gatito en brazos!",
                    "type": "funFact"
                  }
                ]
              },
              "practical": {
                "note": "Opcional, en el extremo norte de Arashiyama. Cierra miércoles y sábado; el domingo 3 está abierto. Se combina con Adashino Nenbutsu-ji si cambiáis el orden."
              }
            },
            {
              "id": "act-14-5",
              "title": "Parque Kameyama",
              "locationQuery": "Kameyama Park Arashiyama",
              "type": "sights",
              "suggestedTime": "10:25"
            },
            {
              "id": "act-14-15",
              "title": "Puente Togetsukyo (Arashiyama)",
              "locationQuery": "Togetsukyo Bridge Arashiyama",
              "type": "sights",
              "suggestedTime": "10:45",
              "practical": {
                "note": "Puente emblemático sobre el río Katsura. Parque a orillas del río."
              },
              "learnInfo": {
                "title": "Puente Togetsukyo",
                "subtitle": "Arashiyama",
                "summary": "El puente «de cruce de la luna» sobre el río Katsura, símbolo de Arashiyama.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Su nombre se atribuye a un emperador que vio la luna parecer cruzarlo.",
                    "type": "historical"
                  },
                  {
                    "label": "Consejo",
                    "text": "A mediodía suele haber mucha gente; mejor pasar temprano o al atardecer.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-14-18",
              "title": "Parque de los Monos de Iwatayama (Arashiyama)",
              "locationQuery": "Iwatayama Monkey Park Arashiyama",
              "type": "sights",
              "suggestedTime": "11:15",
              "practical": {
                "hours": "9:00–16:30 (última entrada 16:00)",
                "note": "800 ¥. Subida a pie de unos 10 min; a los niños les encanta. Cierra con lluvia fuerte o nieve."
              },
              "learnInfo": {
                "title": "Parque de los Monos de Iwatayama",
                "subtitle": "Arashiyama",
                "summary": "Una subida de diez minutos para convivir con macacos japoneses y ver Kioto desde arriba.",
                "pills": [
                  {
                    "label": "Curiosidad Divertida",
                    "text": "Podéis dar de comer a los monos desde una caseta con rejillas; ellos están fuera y vosotros dentro.",
                    "type": "funFact"
                  },
                  {
                    "label": "Consejo",
                    "text": "No miréis a los monos a los ojos y no enseñéis comida fuera de la caseta.",
                    "type": "etiquette"
                  }
                ]
              }
            },
            {
              "id": "act-14-3",
              "title": "Templo Ninna-ji",
              "locationQuery": "Ninna-ji Temple Kyoto",
              "type": "sights",
              "suggestedTime": "14:30",
              "practical": {
                "hours": "9:00–16:30 (última entrada 16:00)",
                "closed": "Abre todos los días",
                "note": "Recinto gratis; palacio Goten 800 ¥. Tren Randen/Keifuku: Arashiyama → Katabiranotsuji (trasbordo) → Omuro-Ninnaji, a pocos pasos."
              },
              "learnInfo": {
                "title": "Ninna-ji",
                "subtitle": "Kioto",
                "summary": "Un templo imperial fundado en el año 888, con pagoda de cinco pisos y palacio Goten.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Durante siglos lo dirigieron miembros de la familia imperial.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "El recinto exterior es gratuito; el palacio Goten cuesta 800 yenes.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-14-2",
              "title": "Jardín zen de Ryōan-ji",
              "locationQuery": "Ryoan-ji Temple Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Jardín Zen de Ryōan-ji",
                "subtitle": "03 de Enero • Arashiyama / Norte",
                "summary": "El jardín seco (Karesansui) más famoso del mundo, compuesto únicamente por grava blanca rastrillada y 15 piedras rodeadas de musgo.",
                "pills": [
                  {
                    "label": "El Enigma de las Piedras",
                    "text": "Desde cualquier punto del porche donde te sientes, solo podrás ver 14 piedras a la vez. Una piedra siempre queda oculta, simbolizando que la perfección humana es inalcanzable.",
                    "type": "cultural"
                  },
                  {
                    "label": "Misión de Meditación",
                    "text": "Sentaos en el porche de madera en completo orden e intentad descubrir desde qué ángulo podéis adivinar dónde está oculta la piedra número 15.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "15:30",
              "practical": {
                "hours": "8:30–16:30",
                "closed": "Abre todos los días",
                "note": "600 ¥. Jardín zen de piedras. Se llega en un tramo de Randen o a pie (unos 10 min desde Ninna-ji)."
              }
            },
            {
              "id": "act-14-1",
              "title": "Pabellón Dorado (Kinkaku-ji)",
              "locationQuery": "Kinkaku-ji Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Pabellón Dorado (Kinkaku-ji)",
                "subtitle": "03 de Enero • Arashiyama / Norte 🌟",
                "summary": "Un templo zen cuyas dos plantas superiores están totalmente cubiertas con hojas de oro puro, reflejándose sobre el estanque Espejo.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Construido originalmente a finales del siglo XIV como villa de descanso del shōgun Ashikaga Yoshimitsu.",
                    "type": "historical"
                  },
                  {
                    "label": "Píldora Kawaii / Misión",
                    "text": "¡Buscad la estatua del ave Fénix dorada de bronce colocada en lo alto del tejado superior que brilla con el sol!",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "16:15",
              "practical": {
                "hours": "9:00–17:00",
                "closed": "Abre todos los días",
                "note": "500 ¥. Entre Ryōan-ji y Kinkaku-ji, 20 min a pie o 5 min en bus. Vuelta: bus 205 (unos 40 min) a Kyoto Station."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-14-1",
              "name": "Tiendas de artesanía en Arashiyama",
              "category": "Artesanía de Bambú",
              "note": "Abanicos, palillos y artículos hechos con bambú de Arashiyama.",
              "locationQuery": "Arashiyama Shopping Street"
            }
          ],
          "restaurants": [
            {
              "id": "rest-14-3",
              "name": "Arashiyama Yoshimura",
              "specialty": "Soba Artesanal con Vistas al Río",
              "recommendation": "Degustar soba fresco artesanal junto al río Oi y vistas al puente Togetsukyo, perfecto para descansar y comer tras pasear por el bosque de bambú.",
              "locationQuery": "Arashiyama Yoshimura Kyoto",
              "url": "https://maps.app.goo.gl/s4aEEwu7NM9Ez8NX9",
              "meal": "comida",
              "top": true,
              "price": "¥1.200-2.000",
              "suggestedTime": "11:15",
              "verify": true
            },
            {
              "id": "rest-0103-r1",
              "name": "Tenryuji Shigetsu",
              "specialty": "Shojin ryori en templo zen",
              "recommendation": "Comida vegetariana del templo Tenryū-ji, servida de 11:00 a 14:00 (LO), cierra los jueves. Se reserva el día antes para los menús de 2 personas; precio desde ¥3.300 más entrada al jardín (adulto ¥500, niño ¥300). Para los niños es un menú de adultos; mejor si comen de todo.",
              "locationQuery": "Tenryuji Shigetsu Arashiyama Kyoto",
              "meal": "comida",
              "reservation": "recommended",
              "reserveHow": "Teléfono o reserva previa (día anterior)",
              "price": "¥3.300-5.000",
              "suggestedTime": "08:45"
            },
            {
              "id": "rest-0103-r3",
              "name": "Kamishichiken Futaba",
              "specialty": "Udon barato de barrio",
              "recommendation": "Udon de barrio en Kamishichiken: kitsune ankake (tanuki) y curry nanban a precio muy bajo (~¥650). Abre 11:00-18:30 y cierra los miércoles. Ideal como snack o comida ligera antes de la cena. Datos de 2017.",
              "locationQuery": "Kamishichiken Futaba udon Kyoto",
              "meal": "merienda",
              "top": true,
              "price": "¥650-1.000",
              "suggestedTime": "16:45"
            },
            {
              "id": "rest-0103-r2",
              "name": "Gontaro Kinkakuji",
              "specialty": "Udon y soba kioto, udon-suki",
              "recommendation": "Udon y soba con dashi de la casa, udon-suki (olla de udon), yuba ankake y zenzai caliente; ambiente tranquilo y apto para niños. Cierra los miércoles; domingos abre de 11:00 a 21:30. Presupuesto cercano a ¥2.000.",
              "locationQuery": "Gontaro Kinkakuji Kyoto",
              "meal": "cena",
              "top": true,
              "price": "¥1.500-2.500",
              "suggestedTime": "16:15"
            },
            {
              "id": "rest-14-v3-2",
              "name": "Yudofu Sagano (Arashiyama)",
              "specialty": "Tofu hervido tradicional (yudofu)",
              "recommendation": "Opción suave para comer cerca de Tenryū-ji. Comprobar horario.",
              "locationQuery": "Yudofu Sagano Arashiyama"
            }
          ],
          "planNote": "Domingo largo pero lógico: Arashiyama por la mañana (bosque casi vacío a primera hora) y, en la tarde, Randen hacia Ninna-ji, Ryōan-ji y Kinkaku-ji, que cierra a las 17:00 y brilla con la luz de las 16:15. Kinkaku-ji, Ryōan-ji y Ninna-ji abren todos los días. Si hace falta recortar: Okōchi Sansō o Ninna-ji. Si sobran fuerzas o preferís cambiarlos: Gio-ji y Jōjakkō-ji (más tranquilos, en el monte) y Adashino Nenbutsu-ji (miles de estatuas de piedra).",
          "planB": "Con lluvia o nieve: Tenryū-ji, Okōchi Sansō (con matcha, cubierto) y el noroeste con paraguas; el Parque de los Monos cierra con lluvia fuerte o nieve."
        },
        {
          "dayIndex": 15,
          "date": "2027-01-04",
          "formattedDate": "Lunes, 4 de Enero de 2027",
          "shortDate": "4 Ene",
          "title": "Nijō primero y Higashiyama norte: Nanzen-ji → Paseo del Filósofo → Ginkaku-ji",
          "location": "Kyoto",
          "accommodationId": "hotel-5",
          "activities": [
            {
              "id": "act-16-14",
              "title": "Castillo Nijō (palacio Ninomaru)",
              "locationQuery": "Nijo Castle Kyoto",
              "type": "sights",
              "practical": {
                "hours": "Recepción del palacio Ninomaru 8:45–16:10",
                "closed": "El palacio cierra los martes de diciembre y enero, y del 1 al 3 de enero",
                "note": "Lunes 4 de enero: abierto. Id a primera hora, cuando hay menos gente."
              },
              "learnInfo": {
                "title": "Castillo Nijō (Kioto - Visita de Tarde)",
                "subtitle": "04 de Enero • Kioto 🗡️",
                "summary": "El palacio residencia de los shōgunes Tokugawa en Kioto.",
                "pills": [
                  {
                    "label": "Dato de Seguridad Ninja",
                    "text": "Los pasillos del palacio tienen 'Suelos de Ruiseñor' (Uguisubari). Las maderas están diseñadas con clavos metálicos especiales que gimen imitando el canto de un pájaro cuando alguien camina sobre ellas, alertando a los guardias ante la presencia de asesinos ninja.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión Escucha Ninja",
                    "text": "Caminar despacio sobre el suelo de madera de los pasillos del Palacio Ninomaru para escuchar los 'trinos' del ruiseñor.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "08:45"
            },
            {
              "id": "act-15-9",
              "title": "Opción · Santuario Heian Jingū",
              "locationQuery": "Heian Shrine Kyoto",
              "type": "sights",
              "suggestedTime": "10:55",
              "practical": {
                "note": "Solo si salís pronto de Nijō; a 10-15 min de Nanzen-ji. Comprobar horario."
              },
              "learnInfo": {
                "title": "Santuario Heian Jingū",
                "subtitle": "Kioto",
                "summary": "Un santuario de 1895 con una gran puerta torii bermellón de 24 metros.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Se construyó para el 1.100 aniversario de Kioto como capital.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Es opcional si salís pronto de Nijō.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-15-8",
              "title": "Complejo Nanzen-ji",
              "locationQuery": "Nanzen-ji Temple Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Complejo Nanzen-ji y el Acueducto de Ladrillo",
                "subtitle": "04 de Enero • Higashiyama Norte",
                "summary": "Un imponente templo zen que esconde en su jardín posterior un auténtico acueducto de ladrillo rojo de estilo romano (Suirokaku) construido en 1890.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Fue construido en el período Meiji para canalizar agua potable desde el Lago Biwa hasta Kioto integrándose con la arquitectura del templo.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión Fotográfica",
                    "text": "Explorar los grandes arcos de ladrillo rojo y ver correr el agua clara por el canal superior.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "11:20",
              "practical": {
                "note": "Sanmon, acueducto Suirokaku y salas Hōjō (comprobar horario de enero)."
              }
            },
            {
              "id": "act-15-7",
              "title": "Templo Eikan-dō (Zenrin-ji)",
              "locationQuery": "Eikan-do Zenrin-ji Kyoto",
              "type": "sights",
              "suggestedTime": "13:20",
              "practical": {
                "note": "Famoso por el Mikaeri Amida. Comprobar horario y última entrada."
              },
              "learnInfo": {
                "title": "Eikan-dō",
                "subtitle": "Kioto",
                "summary": "Un templo famoso por su estatua del Buda que mira hacia atrás.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "La figura Mikaeri Amida gira la cabeza hacia quien le sigue, un gesto poco común.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Comprobad el horario de enero y la última entrada.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-15-6",
              "title": "Santuario Kumanonyakuōji",
              "locationQuery": "Kumano Nyakuoji Shrine Kyoto",
              "type": "sights",
              "suggestedTime": "14:15",
              "practical": {
                "note": "Santuario al inicio sur del Paseo del Filósofo."
              }
            },
            {
              "id": "act-15-2",
              "title": "Paseo del Filósofo",
              "locationQuery": "Philosopher's Path Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Paseo del Filósofo y Templo Eikan-dō",
                "subtitle": "04 de Enero • Higashiyama Norte",
                "summary": "Un tranquilo camino junto a un canal empedrado arbolado que usaba el filósofo Nishida Kitaro para meditar.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Discurre a lo largo de 2 kilómetros al pie de las colinas de Higashiyama, conectando pintorescos templos bajo los árboles.",
                    "type": "historical"
                  },
                  {
                    "label": "Píldora Kawaii",
                    "text": "A lo largo del canal podréis cruzar pequeños puentes de piedra y saludar a los simpáticos patos del canal.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "14:25"
            },
            {
              "id": "act-15-3",
              "title": "Templo Hōnen-in",
              "locationQuery": "Honen-in Temple Kyoto",
              "type": "sights",
              "suggestedTime": "15:00",
              "practical": {
                "note": "Cierra hacia las 16:00 (comprobar): es la parada que se puede saltar si vais justos."
              },
              "learnInfo": {
                "title": "Hōnen-in",
                "subtitle": "Kioto",
                "summary": "Un templo escondido junto al Paseo del Filósofo, con una puerta de paja y jardín de musgo.",
                "pills": [
                  {
                    "label": "Cultura",
                    "text": "Dos montículos de arena a la entrada simbolizan el agua que purifica el cuerpo y el alma.",
                    "type": "cultural"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Cierra hacia las 16:00: es la parada que se puede saltar si vais justos.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-15-5",
              "title": "Templo Kōun-ji",
              "locationQuery": "Koun-ji Temple Kyoto",
              "type": "sights",
              "practical": {
                "note": "Parada breve, no imprescindible."
              }
            },
            {
              "id": "act-15-4",
              "title": "Mausoleo del Emperador Reizei",
              "locationQuery": "Emperor Reizei Tomb Kyoto",
              "type": "sights",
              "practical": {
                "note": "Parada breve, no imprescindible."
              }
            },
            {
              "id": "act-15-1",
              "title": "Pabellón de Plata (Ginkaku-ji)",
              "locationQuery": "Ginkaku-ji Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Pabellón de Plata (Ginkaku-ji)",
                "subtitle": "04 de Enero • Higashiyama Norte",
                "summary": "El templo hermano del Pabellón Dorado. Aunque se proyectó para cubrirse de plata, nunca se llegó a recubrir, creando la estética japonesa del Wabi-sabi (encontrar la belleza en la simplicidad e imperfección).",
                "pills": [
                  {
                    "label": "Filosofía Wabi-sabi",
                    "text": "Representa la belleza de la sobriedad, la elegancia natural y el paso del tiempo expresados en sus jardines de arena y musgo.",
                    "type": "cultural"
                  },
                  {
                    "label": "Dato Asombroso",
                    "text": "El cono de arena blanca rastrillada (Kōgetsudai) en el jardín está diseñado para reflejar la luz dorada de la luna llena.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "15:40",
              "practical": {
                "hours": "9:00–16:30",
                "closed": "Abre todos los días",
                "note": "1.000 ¥. Entrad antes de las 16:00 para no ir con prisas."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-15-1",
              "name": "Tiendas del Paseo del Filósofo",
              "category": "Cerámica y Té Verde",
              "note": "Pequeñas galerías artesanales de cerámica Kiyomizu-yaki.",
              "locationQuery": "Philosopher's Path Kyoto"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0104-r1",
              "name": "Yamamoto Menzo",
              "specialty": "Udon artesano, Bib Gourmand",
              "recommendation": "Udon de autor en Okazaki, con puntuación muy alta (Tabelog ~4.0) y Bib Gourmand. Reserva por la web; si no, hay local de bento de udon a 3 puertas. Abre 10:00-16:00 (domingo hasta 17:00), cierra los jueves y cierres irregulares. Lunes 4 de enero: confirmar.",
              "locationQuery": "Yamamoto Menzo Okazaki Kyoto",
              "meal": "comida",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reserva web (TableCheck) o teléfono el mismo día desde las 9:00",
              "price": "¥1.500-2.500",
              "suggestedTime": "10:55"
            },
            {
              "id": "rest-15-2",
              "name": "Kyoudon Kisoba Okakita",
              "specialty": "Udon & Soba",
              "recommendation": "Excelente restaurante de fideos caseros junto al canal.",
              "locationQuery": "Okakita Kyoto",
              "meal": "comida",
              "price": "¥1.000-2.000"
            },
            {
              "id": "rest-0104-r4",
              "name": "Demachi Futaba",
              "specialty": "Mame mochi (mochi con judía)",
              "recommendation": "Wagashi de culto: mame mochi (¥220 la pieza) y dulces de temporada. Abre 8:30-17:30, cierra martes y 4º miércoles, por lo que el lunes debería abrir. Sin sitio para sentarse; cola frecuente.",
              "locationQuery": "Demachi Futaba Kyoto",
              "meal": "merienda",
              "top": true,
              "price": "¥300-700",
              "suggestedTime": "16:30"
            },
            {
              "id": "rest-0104-r2",
              "name": "Tenkaippin Sohonten",
              "specialty": "Ramen espeso (kotteri) original",
              "recommendation": "Casa matriz de Tenkaippin en Ichijoji, ramen de caldo muy espeso; los niños pueden pedir una versión más suave o gyoza. Abre 11:00-1:00 sin cierre semanal. A diez minutos de Ginkaku-ji.",
              "locationQuery": "Tenkaippin Sohonten Ichijoji Kyoto",
              "meal": "cena",
              "top": true,
              "price": "¥1.000-1.500",
              "suggestedTime": "15:40"
            },
            {
              "id": "rest-0104-r3",
              "name": "Sarasa Nishijin",
              "specialty": "Café en antigua sentō",
              "recommendation": "Cafe-restaurante en una antigua casa de baños con azulejos retro; curry, platos y postres. Cierra los miércoles (según la ficha). Está en Kuramaguchi, así que implica desvío de 15-20 min en metro Karasuma.",
              "locationQuery": "Sarasa Nishijin Kyoto",
              "meal": "cena",
              "price": "¥1.500-2.500",
              "suggestedTime": "17:30"
            }
          ],
          "planNote": "Nijō a primera hora (lunes 4: palacio Ninomaru abierto; el 1–3 solo recinto). Luego en metro Tozai hasta Keage y ruta de sur a norte para llegar a Ginkaku-ji hacia las 15:30 (cierra a las 16:30; abre todos los días, 1.000 ¥): Nanzen-ji, Eikan-dō, Kumano Nyakuoji, Paseo del Filósofo, Hōnen-in y Ginkaku-ji. Koun-ji y la tumba del emperador Reizei son paradas breves de camino. Heian Jingū es opcional si salís pronto de Nijō. Si vais justos de tiempo, saltad Hōnen-in o Eikan-dō.",
          "planB": "Con lluvia: Nijō, Nanzen-ji (galerías cubiertas) y Eikan-dō (interior) y dejad el paseo largo para otro momento."
        },
        {
          "dayIndex": 16,
          "date": "2027-01-05",
          "formattedDate": "Martes, 5 de Enero de 2027",
          "shortDate": "5 Ene",
          "title": "Fushimi Inari al amanecer y Nara",
          "location": "Kyoto",
          "accommodationId": "hotel-5",
          "weatherLocation": "Nara",
          "activities": [
            {
              "id": "act-13-2",
              "title": "Santuario Fushimi Inari-taisha (amanecer)",
              "locationQuery": "Fushimi Inari Taisha Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Fushimi Inari-taisha",
                "subtitle": "05 de Enero • Kioto Sur 🦊",
                "summary": "El santuario dedicado a Inari, la deidad del arroz, la agricultura y los negocios, famoso por sus túneles de más de 10.000 puertas Torii rojas (Senbon Torii).",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Veréis cientos de estatuas de zorros (Kitsune), los mensajeros sagrados de Inari. Muchos llevan llaves o pergaminos en la boca.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión Kawaii",
                    "text": "Buscar las estatuas de zorritos que llevan baberos rojos tradicionales atados al cuello.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "07:00",
              "practical": {
                "note": "Santuario abierto las 24 h. Hatsumode del 1 al 3 de enero: el 5 ya hay mucha menos gente. Id a las 7:00."
              }
            },
            {
              "id": "act-16-2",
              "title": "Templo Kōfuku-ji (Nara)",
              "locationQuery": "Kofuku-ji Temple Nara",
              "type": "sights",
              "suggestedTime": "10:15",
              "learnInfo": {
                "title": "Kōfuku-ji",
                "subtitle": "Nara",
                "summary": "Un templo con una pagoda de cinco pisos, la segunda más alta de Japón.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "La pagoda actual se reconstruyó en 1426; mide unos 50 metros.",
                    "type": "historical"
                  },
                  {
                    "label": "Curiosidad",
                    "text": "Allí se conserva la famosa estatua de Ashura, un guardián de tres caras.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-16-7",
              "title": "Parque de Nara",
              "locationQuery": "Nara Park",
              "type": "sights",
              "learnInfo": {
                "title": "Parque de Nara y sus Ciervos Sagrados (Sika)",
                "subtitle": "05 de Enero • Nara 🦌",
                "summary": "Un enorme parque donde conviven en libertad más de 1.200 ciervos sika.",
                "pills": [
                  {
                    "label": "Dato de Etiqueta/Kawaii",
                    "text": "Los ciervos son considerados mensajeros de los dioses shintoístas. ¡Han aprendido a inclinarse (hacer una reverencia) cuando les enseñas una galleta especial (Shika-senbei)!",
                    "type": "etiquette"
                  },
                  {
                    "label": "Misión Ciervo de Nara",
                    "text": "Haced una leve inclinación con la cabeza ante un ciervo tranquilo para ver cómo responde con una reverencia educada.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "11:00"
            },
            {
              "id": "act-16-5",
              "title": "Gran puerta Nandaimon (Nara)",
              "locationQuery": "Nandaimon Gate Todaiji Nara",
              "type": "sights",
              "suggestedTime": "11:45",
              "learnInfo": {
                "title": "Nandaimon",
                "subtitle": "Nara",
                "summary": "La gran puerta sur del Tōdai-ji, custodiada por dos guardianes de madera.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Los guardianes Niō miden más de ocho metros y se esculpieron en el año 1203.",
                    "type": "historical"
                  },
                  {
                    "label": "Curiosidad Divertida",
                    "text": "Los hicieron con trozos de madera ensamblados en solo 69 días.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-16-6",
              "title": "Templo Tōdai-ji - Gran Buda (Nara)",
              "locationQuery": "Todai-ji Great Buddha Nara",
              "type": "sights",
              "learnInfo": {
                "title": "Gran Templo Tōdai-ji y el Gran Buda (Daibutsu)",
                "subtitle": "05 de Enero • Nara 🦌",
                "summary": "Una de las estructuras de madera más grandes del mundo, que custodia en su interior una colosal estatua de bronce de Buda de 15 metros de altura y 500 toneladas.",
                "pills": [
                  {
                    "label": "Misión para Lily y James",
                    "text": "En la parte trasera hay una columna de madera con un agujero en la base. Dice la leyenda que quien logre atravesar el agujero (que tiene el mismo tamaño que un orificio de la nariz del Gran Buda) obtendrá la iluminación y buena suerte eterna.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Histórico",
                    "text": "El edificio principal (Daibutsuden) se construyó originalmente en el año 752 y ha sido reconstruido tras superar terremotos e incendios.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "12:00"
            },
            {
              "id": "act-16-8",
              "title": "Santuario Kasuga-taisha (Nara)",
              "locationQuery": "Kasuga Taisha Nara",
              "type": "sights",
              "learnInfo": {
                "title": "Santuario Kasuga-taisha y Naramachi",
                "subtitle": "05 de Enero • Nara 🦌",
                "summary": "El santuario del bosque famoso por sus más de 3.000 linternas de piedra y bronce, seguido del histórico barrio de casas de comerciantes Naramachi.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Caminitos de musgo serpentean entre miles de linternas de piedra cubiertas de musgo donadas por devotos durante siglos.",
                    "type": "cultural"
                  },
                  {
                    "label": "Barrio Tradicional",
                    "text": "En las calles de Naramachi podéis ver colgados de los tejados los amuletos rojos Migawari-zaru con forma de monitos.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "14:00"
            },
            {
              "id": "act-16-13",
              "title": "Naramachi: templo Gangō-ji (opcional)",
              "locationQuery": "Gango-ji Temple Nara",
              "type": "sights",
              "suggestedTime": "15:15",
              "practical": {
                "note": "Barrio antiguo de casas de comerciantes; paseo tranquilo hasta la estación."
              }
            },
            {
              "id": "act-16-12",
              "title": "Naramachi: casa machiya Koshino Ie (opcional)",
              "locationQuery": "Naramachi Koshi-no-Ie",
              "type": "culture",
              "suggestedTime": "15:45",
              "practical": {
                "note": "Casa tradicional abierta a visitas; comprobar horario."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-16-1",
              "name": "Calle Comercial Higashimuki (Nara)",
              "category": "Souvenirs de Nara",
              "note": "Galletones Shika-senbei para los ciervos y recuerdos de madera.",
              "locationQuery": "Higashimuki Shopping Street Nara"
            },
            {
              "id": "shop-16-2",
              "name": "Harushika Sake Brewery (Nara)",
              "category": "Cata de Sake",
              "note": "Cata de 5 tipos de sake de Nara por solo 500 yenes.",
              "locationQuery": "Harushika Sake Brewery Nara"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0105-r1",
              "name": "Kakinoha-zushi Hompo Tanaka Nara Honten",
              "specialty": "Kakinoha-zushi, sushi en hoja de caqui",
              "recommendation": "Especialidad nara: sushi de caballa y salmón envuelto en hoja de caqui. Abre 9:30-19:00 todos los días, con salón Kakinoha Chaya de 11:00 a 16:00. Conviene comprar cajas para llevar. Algunos sets limitados no se sirven en Año Nuevo; por eso mejor llamar.",
              "locationQuery": "Kakinoha Sushi Honpo Tanaka Nara Honten",
              "meal": "comida",
              "top": true,
              "price": "¥1.000-2.000",
              "suggestedTime": "12:30"
            },
            {
              "id": "rest-0105-r2",
              "name": "Chabo Dannan (Nara Orient-kan)",
              "specialty": "Chagayu (gachas con té) de Nara",
              "recommendation": "Gachas de arroz cocidas con té servidas en set con encurtidos de Nara; para ir a las 11:30, de lunes a viernes sirve 11:30-14:00. Cierra los lunes, abre martes. No acepta tarjeta ni takeout.",
              "locationQuery": "Sabo Dannan Nara Orientkan Naramachi",
              "meal": "comida",
              "price": "¥1.500-2.000",
              "suggestedTime": "11:30"
            },
            {
              "id": "rest-0105-r4",
              "name": "Kashiya (Yorozu Onkashi Atsurai-dokoro)",
              "specialty": "Wagashi artesano y matcha",
              "recommendation": "Wagashi hechos a la vista, con nerikiri de temporada y matcha; Tabelog 3.83. Tienda 9:00-18:00 y salón 11:00-16:30. El curso de wagashi (¥3.300) requiere reserva. Para los niños, compra dulces o kinton para llevar.",
              "locationQuery": "Kashiya Naramachi Nara wagashi",
              "meal": "merienda",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reserva del curso por teléfono 0742-22-8899",
              "price": "¥1.500-3.300",
              "suggestedTime": "15:15",
              "verify": true
            },
            {
              "id": "rest-0105-r3",
              "name": "Honke Daiichi-Asahi Honten",
              "specialty": "Ramen kyoto de toda la vida",
              "recommendation": "Para la vuelta de Nara: ramen clásico a 5 min de la estación de Kioto, abre hasta muy tarde. Cierra los jueves, así que el martes abre.",
              "locationQuery": "Honke Daiichi-Asahi Honten Kyoto Station",
              "meal": "cena",
              "top": true,
              "price": "¥1.000-1.500",
              "suggestedTime": "18:30"
            },
            {
              "id": "rest-16-1",
              "name": "Nakatanidou (Nara)",
              "specialty": "Mochi Tradicional Machacado en Directo",
              "recommendation": "Ver el espectáculo del machacado de mochi super rápido y comerlo caliente.",
              "locationQuery": "Nakatanidou Nara"
            }
          ],
          "planNote": "Fushimi a las 7:00, con muy poca gente, subiendo hasta el mirador de Yotsutsuji (1 h aprox. con niños). Luego la misma línea JR a Nara (unos 45 min). En Nara, orden geográfico: Kofuku-ji, parque, Todai-ji, Kasuga Taisha. Nijo ya no está en este día (el martes está cerrado). Si queda energía, Naramachi (el barrio antiguo) es el paseo tranquilo de vuelta a la estación.",
          "planB": "Con lluvia, Fushimi se puede subir menos y Nara se concentra en Todai-ji y el parque."
        },
        {
          "dayIndex": 17,
          "date": "2027-01-06",
          "formattedDate": "Miércoles, 6 de Enero de 2027",
          "shortDate": "6 Ene",
          "title": "Higashiyama sur, Gion y Pontocho",
          "location": "Kyoto",
          "accommodationId": "hotel-5",
          "activities": [
            {
              "id": "act-17-1",
              "title": "Templo Kiyomizu-dera",
              "locationQuery": "Kiyomizu-dera Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Kiyomizu-dera",
                "subtitle": "06 de Enero • Higashiyama Sur",
                "summary": "Templo construido en el año 778 sobre un acantilado, famoso por su gran terraza sostenida por 139 columnas de madera ensambladas sin un solo clavo.",
                "pills": [
                  {
                    "label": "Las Tres Caídas de Otowa",
                    "text": "En la base del templo brotan tres chorros de agua sagrada. Beber de uno da salud, del otro éxito en los estudios y del tercero amor. ¡Pero solo puedes beber de uno! Si bebes de los tres, los dioses te castigarán por codicioso.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión de Sabiduría",
                    "text": "Elegid cuál de los tres chorros queréis probar usando los cazos de largo mango metálico desinfectados con UV.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "08:00"
            },
            {
              "id": "act-17-3",
              "title": "Cuesta histórica Sannenzaka",
              "locationQuery": "Sannenzaka Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Cuestas Históricas Sannenzaka y Ninenzaka",
                "subtitle": "06 de Enero • Higashiyama Sur",
                "summary": "Preciosas calles peatonales empedradas con casas tradicionales de madera, tiendas de té y artesanía.",
                "pills": [
                  {
                    "label": "Superstición Divertida",
                    "text": "La leyenda dice que si tropiezas en la cuesta Ninenzaka, tendrás dos años de mala suerte... ¡a menos que compres una calabaza de madera en las tiendas de la calle para anular el hechizo!",
                    "type": "funFact"
                  },
                  {
                    "label": "Tradición e Historias",
                    "text": "Paseo flanqueado por casas Machiya tradicionales conservadas desde el período Edo.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "09:30"
            },
            {
              "id": "act-17-4",
              "title": "Cuesta histórica Ninenzaka",
              "locationQuery": "Ninenzaka Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Cuesta histórica Ninenzaka",
                "subtitle": "06 de Enero • Higashiyama Sur",
                "summary": "Calle empedrada histórica con tiendas de artesanía, té tradicional y casas de madera centenarias.",
                "pills": [
                  {
                    "label": "Leyenda de la Calabaza",
                    "text": "Si tropiezas en sus escalones, busca rápidamente una calabaza de madera Hyoutan en los escaparates para protegerte de la racha de mala suerte.",
                    "type": "funFact"
                  },
                  {
                    "label": "Pausa Kawaii",
                    "text": "Aquí se encuentra el icónico Starbucks de Ninenzaka donde se toma el café en salones con tatami tradicional.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "10:00"
            },
            {
              "id": "act-17-15",
              "title": "Yasaka-no-To (pagoda de Hokan-ji)",
              "locationQuery": "Yasaka Pagoda Kyoto",
              "type": "sights",
              "suggestedTime": "10:30",
              "practical": {
                "note": "Foto clásica de Kioto desde la calle; el interior solo abre en fechas concretas."
              },
              "learnInfo": {
                "title": "Yasaka-no-Tō",
                "subtitle": "Kioto",
                "summary": "La pagoda de cinco pisos del templo Hōkan-ji, símbolo de la Kioto antigua.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "Es una de las fotos más clásicas de Kioto, sobre todo al atardecer.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Se ve bien desde la calle; el interior solo abre en fechas concretas.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-17-6",
              "title": "Templo Kōdai-ji",
              "locationQuery": "Kodai-ji Temple Kyoto",
              "type": "sights",
              "suggestedTime": "11:15",
              "learnInfo": {
                "title": "Kōdai-ji",
                "subtitle": "Kioto",
                "summary": "Un templo zen con jardines de arces y un bosque de bambú, fundado por la viuda de Hideyoshi.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Lo levantó Nene en 1606 en memoria de su marido, uno de los grandes unificadores de Japón.",
                    "type": "historical"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Por la noche, en algunas temporadas, el jardín se ilumina.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-17-8",
              "title": "Santuario Yasaka",
              "locationQuery": "Yasaka Shrine Kyoto",
              "type": "sights",
              "suggestedTime": "13:30",
              "learnInfo": {
                "title": "Santuario Yasaka",
                "subtitle": "Kioto",
                "summary": "El santuario de Gion, origen del Gion Matsuri, el festival más famoso de Kioto.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Se fundó hace más de 1.300 años; el festival nació para protegerse de las epidemias.",
                    "type": "historical"
                  },
                  {
                    "label": "Curiosidad",
                    "text": "Cientos de farolillos iluminan el santuario por la noche.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-17-9",
              "title": "Templo Chion-in",
              "locationQuery": "Chion-in Temple Kyoto",
              "type": "sights",
              "suggestedTime": "14:30",
              "learnInfo": {
                "title": "Chion-in",
                "subtitle": "Kioto",
                "summary": "La sede de la escuela budista Jōdo, con una de las puertas de madera más grandes de Japón.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "La puerta Sanmon mide unos 24 metros de altura.",
                    "type": "funFact"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "La campana del templo suena 108 veces en Nochevieja.",
                    "type": "cultural"
                  }
                ]
              }
            },
            {
              "id": "act-17-16",
              "title": "Puente Tatsumi y Gion Shirakawa",
              "locationQuery": "Tatsumi Bridge Gion Shirakawa Kyoto",
              "type": "sights",
              "suggestedTime": "16:00",
              "practical": {
                "note": "Canal con casas de madera, muy bonito al atardecer."
              }
            },
            {
              "id": "act-17-12",
              "title": "Calle Hanamikoji",
              "locationQuery": "Hanamikoji Street Gion Kyoto",
              "type": "sights",
              "learnInfo": {
                "title": "Barrio de Gion (Hanamikoji) y Callejón Pontocho",
                "subtitle": "06 de Enero • Gion",
                "summary": "El legendario barrio de las Geishas (Geiko) y aprendices (Maiko).",
                "pills": [
                  {
                    "label": "Dato de Respeto",
                    "text": "Las Geishas no son artistas de disfraz, sino maestras de las artes tradicionales japonesas. No se las debe tocar ni perseguir para fotos.",
                    "type": "etiquette"
                  },
                  {
                    "label": "Atmósfera Nocturna",
                    "text": "En el callejón Pontocho podéis ver los farolillos de papel rojo encendidos reflejándose sobre los suelos de piedra junto al río Kamogawa.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "16:30"
            },
            {
              "id": "act-17-14",
              "title": "Callejón Pontocho",
              "locationQuery": "Pontocho Alley Kyoto",
              "type": "sights",
              "suggestedTime": "18:00",
              "learnInfo": {
                "title": "Pontochō",
                "subtitle": "Kioto",
                "summary": "Un callejón estrecho de unos 500 metros, lleno de restaurantes de madera junto al río Kamo.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Es uno de los barrios de geishas de Kioto desde hace siglos.",
                    "type": "historical"
                  },
                  {
                    "label": "Consejo",
                    "text": "Muchos restaurantes tienen mesas de espera: mirad la carta en la puerta antes de elegir.",
                    "type": "general"
                  }
                ]
              }
            }
          ],
          "shops": [
            {
              "id": "shop-17-1",
              "name": "Donguri Kyowakoku (Ghibli Shop Ninenzaka)",
              "category": "Tienda Oficial Studio Ghibli",
              "note": "Ubicada en una casa machiya histórica con Totoro en la puerta.",
              "locationQuery": "Donguri Kyowakoku Ninenzaka"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0106-r1",
              "name": "Wabiya Korekido Gion Hanamikoji",
              "specialty": "Oyakodon a la piedra, yakitori",
              "recommendation": "Oyakodon en piedra caliente con barra a la vista, en Hanamikoji, muy bien puntuado y a precio razonable (~¥1.650). Turnos 11:30, 12:20, 13:10 y 14:00; cierra los domingos. Reserva web para el turno de ~12:20.",
              "locationQuery": "Wabiya Korekido Gion Hanamikoji Kyoto",
              "meal": "comida",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reserva web; llamar al 075-532-3355",
              "price": "¥1.650-2.500",
              "suggestedTime": "11:15"
            },
            {
              "id": "rest-0106-r3",
              "name": "Kagizen Yoshifusa Shijo Honten",
              "specialty": "Kuzukiri y wagashi clásico",
              "recommendation": "Casa de wagashi de Gion: kuzukiri (fideos de kuzu) con sirope negro, clásico real. Abre de 10:00 a 18:00 (LO 17:30), cierra lunes, sin reserva. Cola frecuente.",
              "locationQuery": "Kagizen Yoshifusa Shijo Honten Kyoto",
              "meal": "merienda",
              "top": true,
              "price": "¥1.200-1.800",
              "suggestedTime": "14:30"
            },
            {
              "id": "rest-0106-r4",
              "name": "Yamamoto Kissa",
              "specialty": "Kissaten retro, soda de crema",
              "recommendation": "Kissaten junto a Shirakawa, abre 7:00-17:00 y cierra martes. Cream soda y sándwich de huevo.",
              "locationQuery": "Yamamoto Kissa Shirakawa Gion Kyoto",
              "meal": "merienda",
              "price": "¥900-1.500",
              "suggestedTime": "16:00"
            },
            {
              "id": "rest-0106-yamachan",
              "name": "Sekai no Yamachan Sanjo Kiyamachi (世界の山ちゃん 三条木屋町店)",
              "specialty": "Alitas de pollo estilo Nagoya",
              "recommendation": "Vuestro Yamachan de Kioto, junto a Pontochō y a 3 min de la estación de Sanjō (Keihan): alitas picantes (tebasaki) para picar a media tarde. Abre sin día de cierre, aunque la ficha que he visto es de 2019 y da dos horarios distintos (16:00–20:00 o hasta las 21:00). Admite niños (los platos se pueden pedir sin picante) y tiene zona de fumadores separada.",
              "locationQuery": "Sekai no Yamachan Sanjo Kiyamachi Kyoto",
              "meal": "merienda",
              "price": "¥1.500-2.500",
              "kidFriendly": true,
              "suggestedTime": "16:30",
              "verify": true
            },
            {
              "id": "rest-0106-r2",
              "name": "Soba Rojina",
              "specialty": "Soba kioto, Bib Gourmand",
              "recommendation": "Soba de autor con sake y platos pequeños; cena con reserva (sin reserva en el almuerzo). Prohíbe fumar en las mesas. A 10 min a pie del ayuntamiento de Kioto, no en Pontocho.",
              "locationQuery": "Soba Rojina Kyoto",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reserva solo para la cena; ver ficha Tabelog",
              "price": "¥2.000-3.500",
              "suggestedTime": "18:00",
              "verify": true
            },
            {
              "id": "rest-17-3",
              "name": "Gyoza Hohei",
              "specialty": "Gyozas de Gion",
              "recommendation": "Gyozas crujientes recomendadas por la guía Michelin en pleno Gion.",
              "locationQuery": "Gyoza Hohei Gion",
              "meal": "cena",
              "price": "¥1.200-2.000",
              "suggestedTime": "18:00"
            },
            {
              "id": "rest-17-2",
              "name": "Gion Tanto",
              "specialty": "Okonomiyaki & Monjayaki",
              "recommendation": "Restaurante con vistas al canal de Shirakawa en Gion.",
              "locationQuery": "Gion Tanto Kyoto"
            }
          ],
          "planNote": "Empezad pronto en Kiyomizu-dera y bajad por Sannenzaka y Ninenzaka (la tienda Ghibli Donguri abre hacia las 10:00). Terminad en Gion al atardecer, con Hanamikoji, y cenad en Pontocho. Nintendo ya está resuelto el día 2.",
          "planB": "Con lluvia, alquilar kimono para los niños en Higashiyama es un plan alternativo (reservar)."
        }
      ]
    },
    {
      "stage_id": 4,
      "name": "Osaka",
      "subtitle": "Etapa 4",
      "dateRange": "7 – 9 Ene",
      "start_date": "2027-01-07",
      "end_date": "2027-01-09",
      "accommodations": [
        {
          "id": "hotel-6",
          "name": "Henn na Hotel Osaka Shinsaibashi",
          "kanjiName": "変なホテル大阪 心斎橋",
          "japaneseAddress": "〒542-0081 大阪府大阪市中央区南船場3-5-2",
          "englishAddress": "3-5-2 Minamisenba, Chuo Ward, Osaka 542-0081",
          "check_in": "2027-01-07",
          "check_out": "2027-01-10",
          "nearestStation": "Estación Shinsaibashi (Osaka Metro Midosuji Line)"
        }
      ],
      "days": [
        {
          "dayIndex": 18,
          "date": "2027-01-07",
          "formattedDate": "Jueves, 7 de Enero de 2027",
          "shortDate": "7 Ene",
          "title": "Osaka (Castillo, Templos y Dōtonbori)",
          "location": "Osaka",
          "accommodationId": "hotel-6",
          "transport": {
            "id": "transport-18",
            "title": "Kioto → Osaka",
            "status": "pending",
            "passengers": "2 adultos y 2 niños",
            "note": "Sin reserva: JR Special Rapid de Kioto a Osaka en unos 30 min, ¥580 por adulto (Lily paga la mitad y James, con 5 años, viaja gratis). Salid de Kyoto Station hacia las 9:15–9:30 para evitar la hora punta de las 7:30 a las 9:00 con maletas y niños. El Shinkansen ahorra solo unos 15 min y cuesta más del doble: no compensa, así que no hace falta reservar en smartEX.",
            "segments": [
              {
                "id": "transport-18-1",
                "mode": "train",
                "label": "JR Special Rapid",
                "from": "Kioto",
                "fromKanji": "京都駅",
                "fromQuery": "Kyoto Station",
                "to": "Osaka",
                "toKanji": "大阪駅",
                "toQuery": "Osaka Station"
              },
              {
                "id": "transport-18-2",
                "mode": "metro",
                "label": "Metro línea Midōsuji hasta Shinsaibashi",
                "from": "Umeda (Osaka)",
                "fromKanji": "梅田駅",
                "fromQuery": "Umeda Station Osaka Metro Midosuji Line",
                "to": "Shinsaibashi",
                "toKanji": "心斎橋駅",
                "toQuery": "Shinsaibashi Station",
                "note": "El hotel Henn na queda a un paso de la estación."
              }
            ]
          },
          "activities": [
            {
              "id": "act-18-12",
              "title": "Dejar las maletas en el hotel Henn na",
              "locationQuery": "Henn na Hotel Osaka Shinsaibashi",
              "type": "hotel",
              "suggestedTime": "10:15",
              "practical": {
                "note": "Llegaréis hacia las 10:00 a Osaka Station y unos 10 min en metro Midōsuji hasta Shinsaibashi. Preguntad en la reserva si guardan el equipaje antes del check-in: no he podido confirmarlo para este hotel. Si no, usad consigna en la estación."
              }
            },
            {
              "id": "act-18-1",
              "title": "Castillo Osaka",
              "locationQuery": "Osaka Castle",
              "type": "sights",
              "learnInfo": {
                "title": "Castillo de Osaka (Osaka-jō)",
                "subtitle": "07 de Enero • Osaka 🏯",
                "summary": "Una imponente fortaleza construida en 1583 por Toyotomi Hideyoshi, rodeada de fosos gigantes de agua y muros de piedra colosales.",
                "pills": [
                  {
                    "label": "Dato Curioso / Histórico",
                    "text": "Las piedras de las murallas son tan gigantescas que la más grande (llamada Tako-ishi o 'Piedra Pulpo') pesa casi 130 toneladas y fue llevada desde islas lejanas en barco.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión Kawaii",
                    "text": "Buscar el adorno de oro en forma de pez con cabeza de tigre (Shachihoko) en los tejados del castillo, encargado de proteger el edificio contra los incendios.",
                    "type": "funFact"
                  },
                  {
                    "label": "Patrimonio de Osaka",
                    "text": "El gran torreón central de 8 pisos alberga un museo sobre la historia de los samuráis y ofrece vistas panorámicas de toda la ciudad.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "11:15"
            },
            {
              "id": "act-18-13",
              "title": "Comida tranquila cerca del castillo",
              "locationQuery": "Osaka Castle Park restaurants",
              "type": "food",
              "suggestedTime": "13:15",
              "practical": {
                "note": "Comed antes de ir a la opción de la tarde: Kaiyukan queda a unos 25 min en metro."
              }
            },
            {
              "id": "act-18-11",
              "title": "Opción A · Acuario Kaiyukan (Osaka)",
              "locationQuery": "Osaka Aquarium Kaiyukan",
              "type": "culture",
              "suggestedTime": "14:30",
              "practical": {
                "hours": "10:00–20:00 (última entrada una hora antes)",
                "closed": "Enero tiene 2 días de cierre irregulares: comprobar el calendario oficial",
                "reservation": "recommended",
                "note": "Niños: unos 1.400 ¥. Con 5 y 9 años merece la pena: tiburón ballena y tanque gigante, unas 2 h 30. Se llega desde el castillo en metro Chuo hasta Osakako (unos 25 min).",
                "bookingUrl": "https://www.kaiyukan.com/language/eng/"
              },
              "learnInfo": {
                "title": "Acuario Kaiyukan",
                "subtitle": "Osaka",
                "summary": "Uno de los acuarios más grandes del mundo, con un tanque central de nueve metros de profundidad.",
                "pills": [
                  {
                    "label": "Curiosidad Divertida",
                    "text": "Allí viven tiburones ballena, rayas manta y nutrias. El recorrido baja en espiral.",
                    "type": "funFact"
                  },
                  {
                    "label": "Consejo",
                    "text": "Es un buen plan para días de lluvia o frío. Dejad un par de horas.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-18-2",
              "title": "Opción B · Templo Shitennō-ji (Osaka)",
              "locationQuery": "Shitennoji Temple Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Shitennō-ji",
                "subtitle": "07 de Enero • Osaka ⛩️",
                "summary": "El primer templo budista financiado por el estado en Japón, fundado en el año 593 por el venerado Príncipe Shōtoku.",
                "pills": [
                  {
                    "label": "Historia Milenaria",
                    "text": "Fundado a finales del siglo VI, mantiene el trazado simétrico Asuka-style con su pagoda rectilínea de cinco pisos.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión / Dato Curioso",
                    "text": "En el estanque Kame-ike habitan decenas de tortugas tomando el sol, consideradas en Japón símbolo de longevidad y buena fortuna.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "14:30",
              "practical": {
                "note": "Comprobad el horario de invierno del templo antes de ir: suele cerrar antes que en verano."
              }
            },
            {
              "id": "act-18-6",
              "title": "Dōtonbori",
              "locationQuery": "Dotonbori Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Dōtonbori y la Magia Nocturna de Osaka",
                "subtitle": "07 de Enero • Osaka 🌃",
                "summary": "El canal más efervescente de Osaka, famoso por sus neones gigantes, esculturas animadas en fachadas y ambiente festivo.",
                "pills": [
                  {
                    "label": "Píldora Gastronómica",
                    "text": "Osaka es la capital del Takoyaki (bolitas de masa rellenas de pulpo preparadas en planchas con huecos semicirculares) y del Okonomiyaki (la deliciosa tortilla japonesa).",
                    "type": "cultural"
                  },
                  {
                    "label": "Espíritu Kuidaore",
                    "text": "Kuidaore es el famoso dicho de Osaka que significa 'comer hasta reventar o arruinarse disfrutando de la buena comida'.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "17:15"
            },
            {
              "id": "act-18-5",
              "title": "Ebisu Bridge",
              "locationQuery": "Ebisubashi Bridge Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Puente Ebisu y Cartel de Glico Man",
                "subtitle": "07 de Enero • Osaka 🏃‍♂️",
                "summary": "El icónico puente peatonal sobre el canal Dōtonbori, famoso por ofrecer la mejor vista del histórico cartel del corredor de Glico.",
                "pills": [
                  {
                    "label": "Misión Fotográfica",
                    "text": "¡Imprescindible hacerse la foto clásica en el Puente Ebisu imitando la pose de brazos en alto de Glico Man!",
                    "type": "funFact"
                  },
                  {
                    "label": "Píldora Gastronómica",
                    "text": "Desde aquí se accede directamente a los mejores puestos de Takoyaki y Okonomiyaki de la ciudad.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "17:45"
            },
            {
              "id": "act-18-4",
              "title": "Daikoku Bridge",
              "locationQuery": "Daikoku Bridge Osaka",
              "type": "sights",
              "suggestedTime": "18:00"
            },
            {
              "id": "act-18-3",
              "title": "Ukiniwa Bridge",
              "locationQuery": "Ukiniwa Bridge Osaka",
              "type": "sights",
              "suggestedTime": "18:15"
            },
            {
              "id": "act-18-7",
              "title": "Kani Doraku Dotombori",
              "locationQuery": "Kani Doraku Dotombori",
              "type": "sights",
              "suggestedTime": "18:45"
            },
            {
              "id": "act-18-8",
              "title": "Ukiyo Koji",
              "locationQuery": "Ukiyo Koji Dotonbori",
              "type": "sights",
              "suggestedTime": "19:30"
            },
            {
              "id": "act-18-9",
              "title": "Hozen-ji",
              "locationQuery": "Hozenji Temple Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Hozen-ji y Buda Mizukake Fudo",
                "subtitle": "07 de Enero • Osaka 🍃",
                "summary": "Un santuario recogido en mitad del bullicioso centro que oculta la estatua del Buda Mizukake Fudo completamente cubierta de musgo verde.",
                "pills": [
                  {
                    "label": "Dato Tradicional",
                    "text": "Para pedir un deseo o buena suerte para la familia, no se echan monedas: ¡se le echa agua por encima a la estatua con un cazo de madera!",
                    "type": "cultural"
                  },
                  {
                    "label": "Píldora Kawaii",
                    "text": "El vertido constante de agua por parte de los devotos durante décadas ha hecho que el Buda parezca un mullido muñeco de terciopelo verde.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "20:00"
            },
            {
              "id": "act-18-10",
              "title": "Hozenji Yokocho",
              "locationQuery": "Hozenji Yokocho Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Callejón Histórico Hozenji Yokocho",
                "subtitle": "07 de Enero • Osaka 🏮",
                "summary": "Un pintoresco callejón empedrado flanqueado por farolillos de papel y tabernas tradicionales que conserva la atmósfera clásica del Japón antiguo.",
                "pills": [
                  {
                    "label": "Patrimonio Urbano",
                    "text": "Un remanso de paz con suelo de piedra de ochenta metros de largo que contrasta con los neones del canal Dōtonbori.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "20:15"
            }
          ],
          "shops": [
            {
              "id": "shop-18-1",
              "name": "Don Quijote Dotonbori (con Noria Ferris Wheel)",
              "category": "Tax Free & Compras",
              "note": "Tienda megagigante junto al canal con la noria Ebisu Tower.",
              "locationQuery": "Don Quijote Dotonbori"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0107-r1",
              "name": "Trattoria & Pizzeria BEATO",
              "specialty": "Pizza y pasta italiana local",
              "recommendation": "Trattoria de barrio en Yariyamachi (Tanimachi 4-chome), a pocos minutos del castillo en metro. Menú de comida alrededor de ¥1.000 según la fuente, cómodo para niños (pizza, pasta) y con opciones sin carne ni pescado (pizza margarita, pasta de verduras: inferido). Abre comida L-V y sábado 11:30-14:00; cierra domingos, el jueves 7 ene abre. Vegetariano: Sí (pizza margarita/verduras, inferido).",
              "locationQuery": "Trattoria & Pizzeria BEATO Yariyamachi Chuo Ward Osaka",
              "meal": "comida",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reservar por teléfono o llegar a las 11:30-12:00; a las 13:15 puede estar al final del servicio (cocina hasta ~14:00).",
              "price": "¥1.000-1.500 (comida)",
              "suggestedTime": "13:15"
            },
            {
              "id": "rest-0107-r2",
              "name": "Unagidokoro Umami",
              "specialty": "Anguila a la parrilla (unagi)",
              "recommendation": "Unagi junto al Parque del Castillo (Morinomiya), abierto desde 2023. Comida ~¥3.000; L-V 11:00-14:30 y S-D 11:00-20:30. Opción adulta/cuando haya ganas de algo especial; los niños suelen comer arroz con anguila. No apta para vegetariana (pescado); solo para el resto. Vegetariano: No.",
              "locationQuery": "Unagidokoro Umami Morinomiya Osaka",
              "meal": "comida",
              "reservation": "recommended",
              "reserveHow": "Sin dato; probar teléfono o llegar a la apertura.",
              "price": "¥3.000",
              "suggestedTime": "13:15"
            },
            {
              "id": "rest-0107-r3",
              "name": "Arabiya Coffee",
              "specialty": "Kissaten clásico, café y sándwich",
              "recommendation": "Kissaten histórico a 2 min de Namba (salida 14 del Midosuji), Tabelog 100 Kissaten en 2021, 2022 y 2026. Café, sándwiches y tarta; no fuma. L-V 12:00-18:00 (jueves 7 ene OK). Aprox. ¥1.000-2.000. Ideal antes de Dotonbori. Vegetariano: Sí (café, tarta, sándwich de huevo/verduras según carta).",
              "locationQuery": "Arabiya Coffee Namba Osaka",
              "meal": "merienda",
              "top": true,
              "price": "¥1.000-1.500",
              "suggestedTime": "16:30"
            },
            {
              "id": "rest-0107-r4",
              "name": "Rikuro Ojisan no Mise Namba Honten",
              "specialty": "Cheesecake japonés recién horneado",
              "recommendation": "Clásico de Osaka: cheesecake esponjoso recién salido del horno, a pocos pasos del eje Namba. Tabelog 3.52. Para llevar, apto para todos. Sin horarios verificados; suele haber cola corta tras cada hornada. Vegetariano: Sí.",
              "locationQuery": "Rikuro Ojisan no Mise Namba Main Store Osaka",
              "meal": "merienda",
              "price": "¥800-1.000",
              "suggestedTime": "17:00",
              "verify": true
            },
            {
              "id": "rest-0107-r5",
              "name": "Dotonbori Imai Honten",
              "specialty": "Udon de Osaka, kitsune udon",
              "recommendation": "Udon clásico de Dotonbori, Tabelog 3.58 (n=2.442): pide el kitsune udon (tofu frito dulce), muy apto para niños y para vegetariana (el dashi no importa). Ambiente tranquilo, no es trampa de turistas pese a la zona. L-M y J-D 11:30-21:30 (última comida 20:45); cierra miércoles; jueves 7 ene abre. Aprox. ¥1.500-2.500. Vegetariano: Sí (kitsune udon, udon simple).",
              "locationQuery": "Dotonbori Imai Honten Osaka",
              "meal": "cena",
              "top": true,
              "reservation": "recommended",
              "reserveHow": "Reserva disponible (Tabelog/teléfono); sin reserva espera 15-30 min en cena.",
              "price": "¥1.500-2.500",
              "suggestedTime": "19:00"
            },
            {
              "id": "rest-0107-r6",
              "name": "Hozenji Sanpei",
              "specialty": "Okonomiyaki clásico de Osaka",
              "recommendation": "Okonomiyaki en la calle de Hozenji (Tabelog 3.48, n=341). Hay cola habitual en cena. Pide el mixto o de verduras/queso; para vegetariana pedir sin carne ni marisco (inferido, preguntar). Fuentes discrepan en el cierre: martes; el jueves 7 ene debería abrir (L-V desde 17:00). Vegetariano: Posible (okonomiyaki sin carne; confirmar).",
              "locationQuery": "Hozenji Sanpei Dotonbori Osaka",
              "meal": "cena",
              "price": "¥1.500-3.000",
              "suggestedTime": "20:00"
            },
            {
              "id": "rest-18-3",
              "name": "Okonomiyaki Houzenji Sanpei",
              "specialty": "Okonomiyaki estilo Osaka",
              "recommendation": "Tortilla japonesa en plancha de hierro en el callejón Hozenji.",
              "locationQuery": "Okonomiyaki Houzenji Sanpei"
            }
          ],
          "planNote": "Salid de Kioto hacia las 9:15–9:30 en JR Special Rapid, sin reservar. Dejad las maletas en el hotel de Shinsaibashi y subid al castillo hacia las 11:15. Después comida y, a elegir sobre la marcha, la Opción A (Kaiyukan) o la Opción B (Shitennoji). El acuario no está frente al templo: está en la bahía, a unos 35 min de Tennoji. Cerrad en Dotonbori al anochecer.",
          "planB": "Con lluvia, el acuario es la mejor opción; con buen tiempo, Shitennoji y paseo por Tennoji."
        },
        {
          "dayIndex": 19,
          "date": "2027-01-08",
          "formattedDate": "Viernes, 8 de Enero de 2027",
          "shortDate": "8 Ene",
          "title": "Universal Studios Japan",
          "location": "Osaka",
          "accommodationId": "hotel-6",
          "activities": [
            {
              "id": "act-19-1",
              "title": "Universal Studios Japan: llegada antes de la apertura",
              "locationQuery": "Universal Studios Japan",
              "type": "theme_park",
              "practical": {
                "reservation": "required",
                "note": "Entrada con fecha y Express Pass 5 (ver Reservas en Pre-Viaje). La apertura suele estar entre las 8:30 y las 9:30: confirmadla en el calendario oficial. En enero hay pocos desfiles y espectáculos.",
                "bookingUrl": "https://www.usj.co.jp/web/en/us",
                "hours": "Horario del 8 ene: pendiente en el calendario oficial"
              },
              "learnInfo": {
                "title": "Universal Studios Japan: Super Nintendo World & Harry Potter",
                "subtitle": "08 de Enero • Osaka 🍄",
                "summary": "Día completo de diversión en USJ explorando Super Nintendo World y The Wizarding World of Harry Potter.",
                "pills": [
                  {
                    "label": "Misión Super Nintendo World",
                    "text": "Con las pulseras Power-Up Band, Lily y James podrán golpear bloques '?', conseguir monedas sonoras reales y enfrentarse a Bowser Jr. en atracciones interactiva de realidad aumentada.",
                    "type": "funFact"
                  },
                  {
                    "label": "The Wizarding World of Harry Potter",
                    "text": "El castillo de Hogwarts a tamaño real, el pueblo de Hogsmeade y las tiendas de varitas Ollivanders. ¡Obligatorio probar la Butterbeer (cerveza de mantequilla sin alcohol)!",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "08:45"
            },
            {
              "id": "act-19-2",
              "title": "Express Pass: Mario Kart: Koopa's Challenge",
              "locationQuery": "Mario Kart Koopa's Challenge Universal Studios Japan",
              "type": "theme_park",
              "suggestedTime": "10:50",
              "practical": {
                "hours": "10:50–11:20",
                "note": "Franja de entrada a Super Nintendo World: 10:50–11:50. Comprobad el requisito de altura de James (5 años) en la web de USJ."
              }
            },
            {
              "id": "act-19-3",
              "title": "Express Pass: Yoshi's Adventure",
              "locationQuery": "Yoshi's Adventure Universal Studios Japan",
              "type": "theme_park",
              "suggestedTime": "11:20",
              "practical": {
                "hours": "11:20–11:50",
                "note": "Segunda atracción de la franja de Super Nintendo World (10:50–11:50)."
              }
            },
            {
              "id": "act-19-4",
              "title": "Express Pass: Despicable Me: Minion Mayhem",
              "locationQuery": "Minion Mayhem Universal Studios Japan",
              "type": "theme_park",
              "suggestedTime": "12:30",
              "practical": {
                "hours": "Sin hora asignada",
                "note": "Esta atracción no tiene franja asignada en vuestra lista: confirmad en el pase si se puede usar a cualquier hora y entrad por la fila Express."
              }
            },
            {
              "id": "act-19-5",
              "title": "Express Pass: Illumination's Villain-Con Minion Blast",
              "locationQuery": "Villain-Con Minion Blast Universal Studios Japan",
              "type": "theme_park",
              "suggestedTime": "16:00",
              "practical": {
                "hours": "16:00–16:30",
                "note": "Franja fija del Express Pass 5."
              }
            },
            {
              "id": "act-19-6",
              "title": "Express Pass: Flight of the Hippogriff",
              "locationQuery": "Flight of the Hippogriff Universal Studios Japan",
              "type": "theme_park",
              "suggestedTime": "18:30",
              "practical": {
                "hours": "18:30–19:00",
                "note": "Franja fija del Express Pass 5, en el Wizarding World of Harry Potter."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-19-1",
              "name": "1-UP Factory (Super Nintendo World)",
              "category": "Merchandising Mario & Luigi",
              "note": "Gorros de Mario, objetos interactivos y peluches.",
              "locationQuery": "Super Nintendo World USJ"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0108-r1",
              "name": "Lost World Restaurant",
              "specialty": "Carne y platos internacionales (USJ)",
              "recommendation": "Menos saturado que Discovery. Con ventanas a la atracción de Jurassic Park; ideal para comer ~13:30-14:00 tras Minion Mayhem (12:30). Ejemplo: bocadillo de cerdo ~¥1.600. Pide por app Universal para saltar parte de la espera. Para vegetariana: opciones limitadas, revisar menú (inferido). Vegetariano: Limitado (confirmar menú en app).",
              "locationQuery": "Lost World Restaurant Universal Studios Japan",
              "meal": "comida",
              "top": true,
              "price": "¥1.600-2.200",
              "suggestedTime": "13:30"
            },
            {
              "id": "rest-0108-r2",
              "name": "Amity Landing Restaurant",
              "specialty": "Fast food en Amity Village (USJ)",
              "recommendation": "Comida rápida con muchos asientos y terraza, rápida de servir. Buena para niños pequeños. Para vegetariana: ensaladas/papas; opciones limitadas. En enero hace frío: preferir interior. Vegetariano: Limitado.",
              "locationQuery": "Amity Landing Restaurant Universal Studios Japan",
              "meal": "comida",
              "price": "¥1.500-2.200",
              "suggestedTime": "13:30"
            },
            {
              "id": "rest-0108-r3",
              "name": "Snoopy's Backlot Cafe",
              "specialty": "Tartas y dulces de Snoopy",
              "recommendation": "Se vacía hacia las 13:30; tartas y bebidas temáticas de Snoopy de temporada. Buena parada tras la comida para los niños. Alternativa: Beverly Hills Boulangerie (tartas grandes). Vegetariano: Sí (dulces).",
              "locationQuery": "Snoopy's Backlot Cafe Universal Studios Japan",
              "meal": "merienda",
              "top": true,
              "price": "¥800-1.500",
              "suggestedTime": "14:30"
            },
            {
              "id": "rest-0108-r4",
              "name": "Fukutarou Honten",
              "specialty": "Okonomiyaki de Osaka, teppan",
              "recommendation": "Okonomiyaki de verdad de Sennichimae: Tabelog 3.70 (n=2.867). Ideal para la cena tras USJ: abre viernes desde 17:00 hasta 23:30 (última comida 22:45); no reserva, cola probable pero rápida a las 21:00. Acepta tarjeta y no fuma. Okonomiyaki de verduras o de queso para vegetariana (inferido). ~¥2.000-3.500. Vegetariano: Posible (de verduras/queso; confirmar).",
              "locationQuery": "Fukutarou Honten Sennichimae Namba Osaka",
              "meal": "cena",
              "top": true,
              "price": "¥2.000-3.500",
              "suggestedTime": "21:00"
            },
            {
              "id": "rest-0108-yama-kitte",
              "name": "Yama KITTE Osaka (山ちゃん, versión más cuidada)",
              "specialty": "Alitas estilo Nagoya y izakaya",
              "recommendation": "La versión más elaborada de Yamachan, en la planta 5 del KITTE Osaka, a 200 m de la estación de Osaka, de camino de vuelta de Universal. Alitas, tempura de mentaiko, ensalada y filete de wagyu. Abre todos los días de 11:00 a 23:00 (último pedido 22:30) y no se fuma. De unos ¥2.500 a ¥7.000 por persona. No pude comprobar nada sobre niños.",
              "locationQuery": "Yama KITTE Osaka 5F Umeda",
              "meal": "cena",
              "reservation": "recommended",
              "reserveHow": "Reserva en AutoReserve o por teléfono: 06-6476-8688.",
              "price": "¥2.500-7.000",
              "verify": true
            },
            {
              "id": "rest-19-1",
              "name": "Kinopio's Cafe (Toadstool Cafe)",
              "specialty": "Comida Temática Super Mario",
              "recommendation": "Hamburguesa de champiñón y tarta de la Princesa Peach.",
              "locationQuery": "Kinopio's Cafe USJ"
            }
          ],
          "planNote": "Día completo en USJ con Express Pass 5 y franjas fijas: 10:50 Mario Kart y 11:20 Yoshi (franja de Super Nintendo World 10:50–11:50), 16:00 Villain-Con Minion Blast y 18:30 Flight of the Hippogriff. Minion Mayhem no tiene hora asignada. Antes de las 10:50 hay casi dos horas libres: Wizarding World o Minion Park. Entre las 11:50 y las 16:00 queda margen para comer y atracciones sin cola larga. Tren: Namba → Nishikujo → JR Yumesaki Line hasta Universal City. El Pokémon Café del día 9 está en el Daimaru de Shinsaibashi, junto al hotel."
        },
        {
          "dayIndex": 20,
          "date": "2027-01-09",
          "formattedDate": "Sábado, 9 de Enero de 2027",
          "shortDate": "9 Ene",
          "title": "Osaka friki, Pokémon Café y Shinsekai",
          "location": "Osaka",
          "accommodationId": "hotel-6",
          "activities": [
            {
              "id": "act-20-1",
              "title": "Kuromon Market",
              "locationQuery": "Kuromon Market Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Mercado Kuromon (La Cocina de Osaka)",
                "subtitle": "09 de Enero • Osaka 🦀",
                "summary": "Un mercado cubierto con más de 600 metros de puestos de brochetas de marisco, fruta fresca gigante y brochetas de carne Wagyu.",
                "pills": [
                  {
                    "label": "Historia Gastronómica",
                    "text": "Conocido históricamente como 'Kuromon Ichiba' (Mercado de la Puerta Negra) por la antigua puerta del cercano templo Enmyoji.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión Kawaii",
                    "text": "Probar las brochetas de fruta fresca gigante con las famosas fresas blancas y rojas de prefecturas japonesas.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "09:30"
            },
            {
              "id": "act-20-2",
              "title": "Ota Road",
              "locationQuery": "Nipponbashi Ota Road Osaka",
              "type": "shopping",
              "learnInfo": {
                "title": "Ota Road (Nipponbashi)",
                "subtitle": "09 de Enero • Osaka 🎮",
                "summary": "El equivalente a Akihabara en el oeste de Japón: calles llenas de tiendas de anime, videojuegos retro, maquetas y mangas de colección.",
                "pills": [
                  {
                    "label": "Cultura Pop & Gaming",
                    "text": "El epicentro otaku de Kansai con tiendas de varias plantas repletas de gashapones, cartas Pokémon y figuras de colección.",
                    "type": "funFact"
                  },
                  {
                    "label": "Nostalgia Gamer",
                    "text": "Encontraréis consolas Famicom, Game Boy y juegos vintage en estado impecable.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "11:15"
            },
            {
              "id": "act-20-3",
              "title": "Nipponbashi Denden Town",
              "locationQuery": "Denden Town Nipponbashi Osaka",
              "type": "shopping",
              "learnInfo": {
                "title": "Nipponbashi Denden Town",
                "subtitle": "09 de Enero • Osaka 🔌",
                "summary": "El histórico distrito tecnológico y electrónico de Osaka especializado en componentes, herramientas de modelismo y tecnología.",
                "pills": [
                  {
                    "label": "Meca Tecnológica",
                    "text": "Nació como mercado de radio tras la Segunda Guerra Mundial y evolucionó hacia el centro otaku y tecnológico de Kansai.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "11:45"
            },
            {
              "id": "act-20-5",
              "title": "America-mura",
              "locationQuery": "Amerikamura Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "America-mura (Amemura)",
                "subtitle": "09 de Enero • Osaka 🗽",
                "summary": "El barrio de la cultura juvenil, moda urbana y tiendas vintage de Osaka.",
                "pills": [
                  {
                    "label": "Dato Divertido",
                    "text": "En lo alto de un edificio comercial de la plaza central veréis una réplica a pequeña escala de la Estatua de la Libertad.",
                    "type": "funFact"
                  },
                  {
                    "label": "Moda e Ilustración",
                    "text": "Nació en los años 70 como centro de moda importada de EE.UU. y hoy es la cuna del arte urbano y tiendas vintage de Osaka.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "14:00"
            },
            {
              "id": "act-20-8",
              "title": "Mitsugu (Mitsuhachimangu)",
              "locationQuery": "Mitsuhachimangu Shrine Osaka",
              "type": "sights",
              "suggestedTime": "14:45"
            },
            {
              "id": "act-20-7",
              "title": "Shinsaibashisuji",
              "locationQuery": "Shinsaibashisuji Shopping Street",
              "type": "shopping",
              "suggestedTime": "15:00"
            },
            {
              "id": "act-20-12",
              "title": "Pokémon Center Osaka DX (Daimaru Shinsaibashi, 9ª planta)",
              "locationQuery": "Pokemon Center Osaka DX Daimaru Shinsaibashi",
              "type": "shopping",
              "suggestedTime": "15:30",
              "practical": {
                "note": "Está en la 9ª planta del Daimaru Shinsaibashi, junto al hotel. Comprad antes o después del café."
              },
              "learnInfo": {
                "title": "Pokémon Center Osaka DX",
                "subtitle": "Osaka",
                "summary": "La tienda oficial más grande de Pokémon en la zona de Kansai, en el Daimaru de Shinsaibashi.",
                "pills": [
                  {
                    "label": "Dato Práctico",
                    "text": "Está en la planta 9 del Daimaru. Comprad antes o después de la reserva del café.",
                    "type": "general"
                  },
                  {
                    "label": "Curiosidad",
                    "text": "Suele haber artículos que solo se venden en la tienda de Osaka.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-20-13",
              "title": "Pokémon Café — reserva 16:10 (90 min, llegar 10 min antes)",
              "locationQuery": "Pokemon Cafe Osaka Daimaru Shinsaibashi",
              "type": "food",
              "suggestedTime": "16:00",
              "practical": {
                "hours": "Reserva: sábado 9 de enero de 2027, 16:10 (90 min)",
                "reservation": "required",
                "note": "Llegar a las 16:00. Es reserva con tiempo límite: terminad antes de las 17:40."
              },
              "learnInfo": {
                "title": "Pokémon Café",
                "subtitle": "Osaka",
                "summary": "Una cafetería temática con platos y bebidas con forma de Pokémon.",
                "pills": [
                  {
                    "label": "Reserva",
                    "text": "Sábado 9 de enero, 16:10, 90 minutos. Llegad 10 minutos antes.",
                    "type": "general"
                  },
                  {
                    "label": "Consejo",
                    "text": "Es reserva con tiempo límite: terminad a tiempo para dejar la mesa.",
                    "type": "etiquette"
                  }
                ]
              }
            },
            {
              "id": "act-20-9",
              "title": "Calle comercial Shinsekai Hondori",
              "locationQuery": "Shinsekai Hondori Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Barrio Retro de Shinsekai",
                "subtitle": "09 de Enero • Osaka 🍢",
                "summary": "Un barrio nostálgico con estética retro de la Era Showa (años 50 y 60) dominado por la torre Tsūtenkaku.",
                "pills": [
                  {
                    "label": "Dato Gastronómico",
                    "text": "Cuna del Kushikatsu (brochetas empanadas fritas). Recordad la regla de oro: ¡Prohibido mojar la brocheta dos veces en la salsa común!",
                    "type": "funFact"
                  },
                  {
                    "label": "Atmósfera Nostálgica",
                    "text": "Diseñado en 1912 inspirándose mitad en París y mitad en Coney Island de Nueva York.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "18:15"
            },
            {
              "id": "act-20-10",
              "title": "Tsūtenkaku",
              "locationQuery": "Tsutenkaku Tower Osaka",
              "type": "sights",
              "learnInfo": {
                "title": "Torre Tsūtenkaku y Estatua de Billiken",
                "subtitle": "09 de Enero • Osaka 🌟",
                "summary": "La icónica torre de 103 metros símbolo de Osaka que alberga en su mirador la estatua dorada de Billiken.",
                "pills": [
                  {
                    "label": "El Dios de la Suerte",
                    "text": "Dentro de la torre vive la estatua de Billiken. La tradición dice que si le rascas la planta de los pies mientras pides un deseo, se cumplirá.",
                    "type": "cultural"
                  },
                  {
                    "label": "Dato Curioso",
                    "text": "Tsūtenkaku significa 'Torre que conduce al cielo'. Las luces de su cima pronostican el tiempo de mañana.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "18:30"
            }
          ],
          "shops": [
            {
              "id": "shop-20-1",
              "name": "Gee Store / Gamers Nanba",
              "category": "Manga, Anime & Merch",
              "note": "El corazón otaku de Osaka en Nipponbashi Denden Town.",
              "locationQuery": "Gee Store Osaka"
            },
            {
              "id": "shop-20-2",
              "name": "Yellow Submarine Nanba",
              "category": "TCG & Juegos de Mesa",
              "note": "Cartas Pokémon, Yu-Gi-Oh! y juegos de mesa en Ota Road.",
              "locationQuery": "Yellow Submarine Nanba"
            },
            {
              "id": "shop-20-3",
              "name": "Pokémon Center Osaka DX & Pokémon Cafe",
              "category": "Tienda Oficial & Cafetería",
              "note": "En la planta 9 de Daimaru Shinsaibashi.",
              "locationQuery": "Pokémon Center Osaka DX"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0109-r1",
              "name": "Usami Tei Matsubaya",
              "specialty": "Udon de Osaka, kitsune udon",
              "recommendation": "Cuna del kitsune udon, en Minami-Senba, a unos pasos del hotel. Tabelog 3.66 (n=926). Abre L-S 11:00-18:00, cierra domingos y festivos (sábado 9 ene OK). Solo efectivo, sin reserva, no fuma. Ideal para niños y vegetariana (el dashi no importa). ~¥1.000-1.500. Vegetariano: Sí (kitsune udon).",
              "locationQuery": "Usami Tei Matsubaya Minamisenba Osaka",
              "meal": "comida",
              "top": true,
              "price": "¥1.000-1.500",
              "suggestedTime": "12:30"
            },
            {
              "id": "rest-0109-r2",
              "name": "Chitose Honten",
              "specialty": "Udon y niku-sui de Namba",
              "recommendation": "Udon/soba clásico en Sennichimae, Tabelog 3.72 (n=2.345), 100 Udon WEST 2022 y 2024. Abre 10:30-14:30; cierra martes y viernes (sábado OK). Solo efectivo, sin reserva. Sabor a base de caldo y carne (niku-sui); para vegetariana pedir kitsune/udon simple. Vegetariano: Posible (udon sin carne).",
              "locationQuery": "Chitose Honten Sennichimae Namba Osaka",
              "meal": "comida",
              "price": "¥1.000-1.500",
              "suggestedTime": "12:00"
            },
            {
              "id": "rest-0109-r3",
              "name": "Arabiya Coffee",
              "specialty": "Kissaten clásico de Namba",
              "recommendation": "Café, tarta y sándwich; Tabelog 3.67 (n=1.129). Sábado 10:00-19:00, no fuma. ~¥1.000-1.500. Parada tranquila tras Nipponbashi o antes de America-mura. Vegetariano: Sí.",
              "locationQuery": "Arabiya Coffee Namba Osaka",
              "meal": "merienda",
              "top": true,
              "price": "¥1.000-1.500",
              "suggestedTime": "13:30"
            },
            {
              "id": "rest-0109-r4",
              "name": "Sekai no Yamachan Sennichimae",
              "specialty": "Alitas de pollo picantes estilo Nagoya",
              "recommendation": "Alitas estilo Nagoya, 3 min de Namba. Sábado abre 12:00-24:00. Ambiente izakaya, quizás con zona de fumadores (información antigua): pedir mesa en no fumadores. Para niños pedir sin picante; vegetariana: pocas opciones. ~¥2.000-3.000. Vegetariano: Poco (ensaladas, patatas).",
              "locationQuery": "Sekai no Yamachan Sennichimae Namba Osaka",
              "meal": "merienda",
              "price": "¥2.000-3.000",
              "kidFriendly": false
            },
            {
              "id": "rest-20-1",
              "name": "Kushikatsu Daruma Shinsekai",
              "specialty": "Kushikatsu (Brochetas empanadas fritas)",
              "recommendation": "Icono de Shinsekai. Recordar la regla de oro: ¡No mochar la salsa dos veces! Vegetariano: Sí (verduras, queso).",
              "locationQuery": "Kushikatsu Daruma Shinsekai",
              "meal": "cena",
              "top": true,
              "price": "¥1.500-3.000",
              "suggestedTime": "18:30",
              "verify": true
            },
            {
              "id": "rest-20-2",
              "name": "Hokkyokusei Shinsaibashi Main Shop",
              "specialty": "Omurice (Arroz envuelto en tortilla suave)",
              "recommendation": "El restaurante donde se inventó el Omurice en Japón.",
              "locationQuery": "Hokkyokusei Shinsaibashi"
            }
          ],
          "planNote": "Reserva en el Pokémon Café a las 16:10 (llegar a las 16:00). Mañana de Kuromon y Nipponbashi, tarde en Amerikamura y Shinsaibashi, café, y noche en Shinsekai con kushikatsu. Quitados Namba Walk y el mercado de America-mura.",
          "planB": "Con lluvia, quedaos en los pasajes cubiertos (Shinsaibashi-suji, Nipponbashi) y dejad Shinsekai si hace mucho frío."
        }
      ]
    },
    {
      "stage_id": 5,
      "name": "Tokio (Segunda Parte) y Kamakura",
      "subtitle": "Etapa 5",
      "dateRange": "10 – 13 Ene",
      "start_date": "2027-01-10",
      "end_date": "2027-01-13",
      "accommodations": [
        {
          "id": "hotel-7",
          "name": "Hotel Vista Tokyo Tsukiji",
          "kanjiName": "ホテルビスタ東京築地",
          "japaneseAddress": "〒104-0045 東京都中央区築地4-15-1",
          "englishAddress": "4-15-1 Tsukiji, Chuo Ward, Tokyo 104-0045",
          "check_in": "2027-01-10",
          "check_out": "2027-01-13",
          "nearestStation": "Estación Tsukijishijo (Línea Toei Oedo) / Estación Tsukiji (Línea Hibiya)"
        }
      ],
      "days": [
        {
          "dayIndex": 21,
          "date": "2027-01-10",
          "formattedDate": "Domingo, 10 de Enero de 2027",
          "shortDate": "10 Ene",
          "title": "Llegada a Tokio: Ginza y Tsukishima",
          "location": "Tokyo",
          "accommodationId": "hotel-7",
          "transport": {
            "id": "transport-21",
            "title": "Osaka → Tokio",
            "status": "confirmed",
            "passengers": "2 adultos y 2 niños",
            "note": "Billete comprado: Nozomi 82 con asientos reservados en coche ordinario (no fumadores) y tarifa básica de la zona de Osaka a la de Tokio, válida del 10 al 13 de enero. Salida de Osaka a las 8:40, con 13 min de margen en Shin-Osaka. Llegada a Tokio a las 11:24: dejad las maletas en el hotel de Tsukiji antes de empezar el día. Por seguridad, los números de reserva no se guardan en la app.",
            "segments": [
              {
                "id": "transport-21-1",
                "mode": "train",
                "label": "JR línea Tōkaidō–San'yō: Osaka → Shin-Osaka",
                "from": "Osaka",
                "fromKanji": "大阪駅",
                "fromQuery": "Osaka Station",
                "to": "Shin-Osaka",
                "toKanji": "新大阪駅",
                "toQuery": "Shin-Osaka Station",
                "depart": "08:40",
                "arrive": "08:44",
                "note": "Tren de 4 minutos. Con las maletas, salid del hotel con tiempo para estar en la estación de Osaka antes de las 8:30."
              },
              {
                "id": "transport-21-2",
                "mode": "shinkansen",
                "label": "Shinkansen Nozomi 82: Shin-Osaka → Tokio",
                "from": "Shin-Osaka",
                "fromKanji": "新大阪駅",
                "fromQuery": "Shin-Osaka Station",
                "to": "Tokio",
                "toKanji": "東京駅",
                "toQuery": "Tokyo Station",
                "depart": "08:57",
                "arrive": "11:24",
                "detail": "Coche 5, asientos 4-D, 4-E, 5-D y 5-E",
                "note": "Los asientos E son los del lado del Monte Fuji (a la derecha según la marcha) y se ve mejor poco después de Shizuoka. Con 13 min de transbordo, id directos al andén de Shin-Osaka."
              },
              {
                "id": "transport-21-3",
                "mode": "metro",
                "label": "Estación de Tokio → Hotel Vista Tokyo Tsukiji",
                "from": "Estación de Tokio",
                "fromKanji": "東京駅",
                "fromQuery": "Tokyo Station",
                "to": "Tsukiji",
                "toKanji": "築地",
                "toQuery": "Hotel Vista Tokyo Tsukiji",
                "note": "Metro o taxi; abrid la ruta en Google Maps para ver las opciones del momento."
              }
            ]
          },
          "activities": [
            {
              "id": "act-21-1",
              "title": "Kabuki-za",
              "locationQuery": "Kabukiza Theatre Ginza",
              "type": "culture",
              "suggestedTime": "13:15",
              "learnInfo": {
                "title": "Kabuki-za",
                "subtitle": "Ginza",
                "summary": "El gran teatro del kabuki en Tokio, con una fachada espectacular.",
                "pills": [
                  {
                    "label": "Cultura",
                    "text": "El kabuki es Patrimonio Inmaterial de la UNESCO. Todos los papeles los interpretan hombres.",
                    "type": "cultural"
                  },
                  {
                    "label": "Dato Práctico",
                    "text": "Suelen vender entradas de un solo acto el mismo día a precio reducido.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-21-3",
              "title": "Seiko House Ginza Clock Tower",
              "locationQuery": "Seiko House Ginza Clock Tower",
              "type": "sights",
              "learnInfo": {
                "title": "Distrito de Ginza y Torre del Reloj Seiko House",
                "subtitle": "10 de Enero • Ginza 🕰️",
                "summary": "La zona comercial más elegante de Tokio, presidida por la icónica torre con reloj de estilo occidental construida en 1932.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "Ginza fue uno de los primeros barrios de Tokio en modernizarse tras la Restauración Meiji, caracterizándose por sus edificios de ladrillo de estilo occidental.",
                    "type": "historical"
                  },
                  {
                    "label": "Paseo Peatonal",
                    "text": "Los fines de semana la gran avenida principal de Chuo-dori se transforma en un 'Paraíso Peatonal' sin coches.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "14:00"
            },
            {
              "id": "act-21-2",
              "title": "Asahi Inari Shrine",
              "locationQuery": "Asahi Inari Shrine Ginza",
              "type": "sights",
              "suggestedTime": "14:20"
            },
            {
              "id": "act-21-4",
              "title": "Kakugo Inari Shrine",
              "locationQuery": "Kakugo Inari Shrine Ginza",
              "type": "sights",
              "suggestedTime": "14:35"
            },
            {
              "id": "act-21-6",
              "title": "Toyoiwa Inari Shrine",
              "locationQuery": "Toyoiwa Inari Shrine Ginza",
              "type": "sights",
              "suggestedTime": "14:50"
            },
            {
              "id": "act-21-17",
              "title": "Hakuhinkan Toy Park e Itoya (Ginza)",
              "locationQuery": "Hakuhinkan Toy Park Ginza",
              "type": "shopping",
              "suggestedTime": "15:00",
              "practical": {
                "note": "Juguetes y papelería, buena parada con niños. Comprobar horario."
              },
              "learnInfo": {
                "title": "Hakuhinkan Toy Park",
                "subtitle": "Ginza",
                "summary": "Una de las jugueterías más famosas de Japón, con varias plantas.",
                "pills": [
                  {
                    "label": "Dato Práctico",
                    "text": "Es un buen sitio para regalos de los niños sin salir de Ginza.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-21-7",
              "title": "Jardines de Hamarikyu",
              "locationQuery": "Hamarikyu Gardens Tokyo",
              "type": "sights",
              "learnInfo": {
                "title": "Jardines de Hamarikyu",
                "subtitle": "10 de Enero • Tokio 🍵",
                "summary": "Antiguo parque señorial y terreno de caza de patos de los shōgunes, cuyos estanques cambian de nivel con las mareas del océano.",
                "pills": [
                  {
                    "label": "Dato Curioso",
                    "text": "Cuenta con una preciosa casa de té tradicional construida en madera sobre el agua (Nakajima no Ochaya).",
                    "type": "cultural"
                  },
                  {
                    "label": "Ingeniería Hidráulica",
                    "text": "El estanque de agua salada Shioiri-no-ike está regulado por compuertas que se abren con la subida y bajada de la marea de la Bahía de Tokio.",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "16:00"
            },
            {
              "id": "act-21-8",
              "title": "隅田川テラス（月島）",
              "locationQuery": "Sumida River Terrace Tsukishima",
              "type": "sights",
              "suggestedTime": "17:00"
            },
            {
              "id": "act-21-9",
              "title": "Nishinaka dori Street",
              "locationQuery": "Nishinaka dori Street Tsukishima",
              "type": "sights",
              "learnInfo": {
                "title": "Isla de Tsukishima y la Calle del Monjayaki",
                "subtitle": "10 de Enero • Tsukishima 🍳",
                "summary": "Una isla artificial en la Bahía de Tokio famosa por la calle Nishinaka-dori, que alberga más de 70 restaurantes de Monjayaki.",
                "pills": [
                  {
                    "label": "Dato Gastronómico",
                    "text": "El Monjayaki es una especialidad parecida al okonomiyaki pero mucho más fluida. Se cocina directamente sobre la plancha de la mesa y se come rascando pequeñas porciones tostadas con espátulas diminutas llamadas Hagashi.",
                    "type": "cultural"
                  },
                  {
                    "label": "Origen Histórico",
                    "text": "Nació a finales del siglo XIX como tentempié barato para niños preparado en los comercios de golosinas (Dagashiya).",
                    "type": "historical"
                  }
                ]
              },
              "suggestedTime": "17:30"
            },
            {
              "id": "act-21-16",
              "title": "Tsukishima Monja Okoge Main Store",
              "locationQuery": "Tsukishima Monja Okoge Main Store",
              "type": "food",
              "learnInfo": {
                "title": "Gastronomía Interactiva: Monjayaki de Tsukishima",
                "subtitle": "10 de Enero • Tsukishima 🥢",
                "summary": "Restaurante emblemático para disfrutar de la experiencia de cocinar Monjayaki sobre la plancha de hierro de la propia mesa.",
                "pills": [
                  {
                    "label": "Misión Culinaria",
                    "text": "Formar un 'dique' circular con la verdura en la plancha antes de verter el caldo crujiente en el centro.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "18:00"
            },
            {
              "id": "act-21-11",
              "title": "Tsukuda Namiyoke Inari Daimyōjin & Osaki Inari Jinja",
              "locationQuery": "Tsukuda Namiyoke Inari Shrine",
              "type": "sights",
              "suggestedTime": "19:15"
            },
            {
              "id": "act-21-14",
              "title": "Sumiyoshi Jinja",
              "locationQuery": "Sumiyoshi Jinja Tsukuda Tokyo",
              "type": "sights",
              "suggestedTime": "19:30"
            },
            {
              "id": "act-21-15",
              "title": "Ishikawa Island Lighthouse",
              "locationQuery": "Ishikawajima Lighthouse Tokyo",
              "type": "sights",
              "suggestedTime": "19:45"
            },
            {
              "id": "act-21-12",
              "title": "Puente Aioi",
              "locationQuery": "Aioi Bridge Tokyo",
              "type": "sights",
              "suggestedTime": "20:00"
            },
            {
              "id": "act-21-13",
              "title": "Tsukudako Bridge",
              "locationQuery": "Tsukudako Bridge Tokyo",
              "type": "sights",
              "suggestedTime": "20:15"
            }
          ],
          "shops": [
            {
              "id": "shop-21-1",
              "name": "Uniqlo Ginza (12 plantas)",
              "category": "Ropa & Moda",
              "note": "La tienda Uniqlo más grande del mundo con cafetería y personalización UT.",
              "locationQuery": "Uniqlo Ginza Flagship Store"
            },
            {
              "id": "shop-21-2",
              "name": "Ginza Six",
              "category": "Centro Comercial de Lujo",
              "note": "Arquitectura moderna y jardín en la azotea con vistas espectaculares.",
              "locationQuery": "Ginza Six Tokyo"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0110-r1",
              "name": "Nair's Restaurant",
              "specialty": "Curry indio de Kerala (clásico 1949)",
              "recommendation": "Clásico de Ginza pegado al Kabuki-za (Higashi-Ginza, salida A2). El curry 'Murugi' lleva pollo, así que la persona vegetariana debe pedir un curry de verduras/dal (preguntar, no está confirmado en la fuente). Abre el domingo, pero cierra los martes y el domingo cierra a las 20:30. Unos ¥1.500-2.800 por persona. Vegetariano: Posible: curry indio, preguntar por verduras/dal sin carne.",
              "locationQuery": "Nair's Restaurant Ginza Tokyo",
              "meal": "comida",
              "top": true,
              "price": "¥1.500-2.800",
              "suggestedTime": "12:00"
            },
            {
              "id": "rest-0110-r3",
              "name": "Nakajima no Ochaya (Hamarikyu Gardens)",
              "specialty": "Matcha y wagashi en casa de té",
              "recommendation": "Casa de té sobre el estanque del jardín Hamarikyu: matcha espumoso con dulce japonés (~¥1.000). Abre 9:00-16:45, último pedido 16:30, así que hay que entrar antes de las 16:30. Entrada al jardín ¥300 adultos, niños de primaria gratis. Vegetariano: Sí: matcha y wagashi de anko, sin carne ni pescado.",
              "locationQuery": "Nakajima no Ochaya Hamarikyu Gardens Tokyo",
              "meal": "merienda",
              "top": true,
              "price": "¥1.000",
              "suggestedTime": "16:00"
            },
            {
              "id": "rest-0110-r2",
              "name": "Ginza Bairin Honten",
              "specialty": "Tonkatsu clásico de Ginza",
              "recommendation": "Tonkatsu histórico, abre todos los días 11:30-20:45, también domingo. Pedir el hirekatsu o el katsudon especial; los niños se lo comen sin problema. Está a ~10 min a pie del Kabuki-za, algo más lejos que Nair's. Vegetariano: Posible: poco. Fritos de verdura o set de verduras sin carne no confirmados; preguntar.",
              "locationQuery": "Ginza Bairin Honten Ginza Tokyo",
              "meal": "merienda",
              "price": "¥300-900",
              "suggestedTime": "15:00"
            },
            {
              "id": "rest-21-1",
              "name": "Tsukishima Monja Moheji Honten",
              "specialty": "Monjayaki de Tsukishima",
              "recommendation": "Plato típico crujiente a la plancha de la bahía de Tokio. Vegetariano: Posible: monja de verduras/queso/maíz; la masa lleva dashi, no importa. Evitar mentaiko y panceta.",
              "locationQuery": "Tsukishima Monja Moheji Honten",
              "meal": "cena",
              "top": true,
              "price": "¥2.500-3.500",
              "suggestedTime": "18:00"
            },
            {
              "id": "rest-21-2",
              "name": "Kyuei Melon Pan Tsukishima",
              "specialty": "Melonpan Recién Horneado",
              "recommendation": "Pan dulce caliente con corteza crujiente irresistible.",
              "locationQuery": "Kyuei Melon Pan Tsukishima"
            }
          ],
          "planNote": "Shinkansen desde Osaka y maletas en el hotel de Tsukiji. Ginza de domingo (suele ser peatonal por la tarde), Hamarikyu hasta las 17:00 y cena de monja en Tsukishima. Quitados Ginza Lion y el puente Triton, que se alejan de la ruta.",
          "planB": "Con lluvia, Ginza Six, Uniqlo e Itoya son interiores; Hamarikyu se deja para otro momento."
        },
        {
          "dayIndex": 22,
          "date": "2027-01-11",
          "formattedDate": "Lunes, 11 de Enero de 2027",
          "shortDate": "11 Ene",
          "title": "Tokio (Nakano y Shimokitazawa)",
          "location": "Tokyo",
          "accommodationId": "hotel-7",
          "activities": [
            {
              "id": "act-22-1",
              "title": "Nakano Station",
              "locationQuery": "Nakano Station Tokyo",
              "type": "transit",
              "suggestedTime": "12:00"
            },
            {
              "id": "act-22-5",
              "title": "Nakano Broadway",
              "locationQuery": "Nakano Broadway Tokyo",
              "type": "shopping",
              "learnInfo": {
                "title": "Nakano Broadway",
                "subtitle": "11 de Enero • Nakano 🤖",
                "summary": "Un centro comercial de estética retro que es la cuna del coleccionismo vintage: juguetes de los años 70, juguetes de hojalata, células de animación original de anime y vinilos.",
                "pills": [
                  {
                    "label": "Laberinto Vintage",
                    "text": "Alberga más de 25 tiendas temáticas Mandarake especializadas en celuloide de animación, mangas descatalogados y figuras raras.",
                    "type": "cultural"
                  },
                  {
                    "label": "Píldora Dulce",
                    "text": "En la planta sótano podéis probar en Daily Chico un helado suave gigante de 8 pisos con 8 sabores distintos colocados uno sobre otro.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "12:30"
            },
            {
              "id": "act-22-2",
              "title": "Renga Zaka",
              "locationQuery": "Renga Zaka Nakano Tokyo",
              "type": "sights",
              "suggestedTime": "15:30"
            },
            {
              "id": "act-22-3",
              "title": "Fureai Road",
              "locationQuery": "Fureai Road Nakano Tokyo",
              "type": "sights",
              "suggestedTime": "16:00"
            },
            {
              "id": "act-22-4",
              "title": "Hakusen Street",
              "locationQuery": "Hakusen Street Nakano Tokyo",
              "type": "sights",
              "suggestedTime": "16:30"
            },
            {
              "id": "act-22-6",
              "title": "Shimo-Kitazawa Station",
              "locationQuery": "Shimokitazawa Station Tokyo",
              "type": "transit",
              "suggestedTime": "17:30"
            },
            {
              "id": "act-22-7",
              "title": "Marché Shimokitazawa",
              "locationQuery": "Marche Shimokitazawa",
              "type": "shopping",
              "learnInfo": {
                "title": "Barrio Indie de Shimokitazawa & Totoro Cream Puffs",
                "subtitle": "11 de Enero • Shimokitazawa 🎸",
                "summary": "El barrio más bohemio e hípster de Tokio, famoso por sus callejones peatonales repletos de tiendas de ropa vintage de segunda mano, cafeterías de especialidad y tiendas de música.",
                "pills": [
                  {
                    "label": "Ambiente Bohemio",
                    "text": "Calles peatonales rodeadas de teatros independientes, librerías pequeñas y boutiques vintage únicas.",
                    "type": "cultural"
                  },
                  {
                    "label": "Profiteroles de Totoro",
                    "text": "En las inmediaciones se encuentra Shiro-Hige's Cream Puff Factory, la única pastelería autorizada por Studio Ghibli para cocinar profiteroles con la forma exacta de Totoro.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "18:00"
            },
            {
              "id": "act-22-8",
              "title": "Mail Post",
              "locationQuery": "Mail Post Shimokitazawa",
              "type": "sights",
              "suggestedTime": "19:00"
            }
          ],
          "shops": [
            {
              "id": "shop-22-1",
              "name": "Mandarake Nakano Broadway",
              "category": "Manga, Figuras & Relojes Retro",
              "note": "Complejo de más de 25 tiendas temáticas en Nakano Broadway.",
              "locationQuery": "Mandarake Nakano Broadway"
            },
            {
              "id": "shop-22-2",
              "name": "Harajuku Chicago Shimokitazawa",
              "category": "Ropa Vintage & Kimonos Retro",
              "note": "Tienda vintage con selección excelente de kimonos antiguos asequibles.",
              "locationQuery": "Harajuku Chicago Shimokitazawa"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0111-r1",
              "name": "Sarashina Sohonten Kitaguchi",
              "specialty": "Soba artesano de barrio",
              "recommendation": "Soba tradicional a 4 min a pie de la salida norte de Nakano, abre 10:45-20:30 y no se fuma. Pedir zaru soba y tempura de verduras; los niños comen soba y tenpura sin problema. Cierra algunos días sin avisar, comprobar el festivo. Vegetariano: Posible: zaru soba, tempura de verduras (el caldo lleva dashi, no importa).",
              "locationQuery": "Sarashina Sohonten Nakano Kitaguchi Tokyo",
              "meal": "comida",
              "top": true,
              "price": "¥1.000-2.000",
              "suggestedTime": "12:00",
              "verify": true
            },
            {
              "id": "rest-0111-r2",
              "name": "Chuka Soba Aoba Nakano Honten",
              "specialty": "Ramen chuka soba y tsukemen",
              "recommendation": "Cuna del tsukemen de caldo doble pescado y cerdo, junto a Nakano Broadway (5-58-1 Nakano). Abre 10:30-21:00. Chuka soba básico ¥830. Muy local y barato, pero poco apto para vegetariana. Vegetariano: No: caldo de cerdo y pescado.",
              "locationQuery": "Chuka Soba Aoba Nakano Honten Tokyo",
              "meal": "comida",
              "price": "¥900-1.300",
              "suggestedTime": "12:00",
              "verify": true
            },
            {
              "id": "rest-0111-r3",
              "name": "Daily Chico",
              "specialty": "Torres de helado en Nakano Broadway",
              "recommendation": "Clásico de Nakano Broadway, sótano (B1F): helado soft en torre de hasta 8 sabores. Abre 10:00-19:30 (vie-dom hasta 20:00). Plan ideal con niños. Vegetariano: Sí: helado.",
              "locationQuery": "Daily Chico Nakano Broadway B1F",
              "meal": "merienda",
              "top": true,
              "price": "¥300-800",
              "suggestedTime": "15:00",
              "verify": true
            },
            {
              "id": "rest-0111-r4",
              "name": "Oyakidokoro Refutei",
              "specialty": "Imagawayaki (pastelitos rellenos)",
              "recommendation": "Puesto frente a la salida norte de Nakano, abre 11:00-20:00 a diario. Imagawayaki de anko, anko con mochi, crema y boniato, ninguno pasa de ¥200. Barato y rápido. Vegetariano: Sí: anko, crema, queso o boniato (evitar salchicha con mayonesa).",
              "locationQuery": "Oyakidokoro Refutei Nakano Tokyo",
              "meal": "merienda",
              "price": "¥200-600"
            },
            {
              "id": "rest-0111-r5",
              "name": "Coffee Zingaro",
              "specialty": "Kissaten retro en Nakano Broadway",
              "recommendation": "Café de estilo showa de Murakami en la planta 2 de Nakano Broadway: melon float, pudin y pancakes; abre 12:00-19:00 pero cierra martes y miércoles (el lunes festivo abre salvo cierres irregulares). Mejor mirar su Instagram. Vegetariano: Sí: café, melon float, pudin, pancakes.",
              "locationQuery": "Coffee Zingaro Nakano Broadway 2F",
              "meal": "merienda",
              "price": "¥800-1.500",
              "suggestedTime": "14:30"
            },
            {
              "id": "rest-0111-r6",
              "name": "Namban Tei Shimokitazawa",
              "specialty": "Okonomiyaki cuadrado de barrio",
              "recommendation": "Okonomiyaki en plancha 2 min al suroeste de la estación, 2ª planta, no se fuma y reciben niños y cochecitos. Su okonomiyaki cuadrado va por ¥550-1.200. Tabelog 3.59, la mejor de la zona para la familia. Vegetariano: Sí: okonomiyaki de verduras, queso y aguacate (lleva katsuobushi/dashi, no importa).",
              "locationQuery": "Namban Tei Shimokitazawa Kitazawa 2-12-3",
              "meal": "cena",
              "top": true,
              "price": "¥2.000-3.500",
              "suggestedTime": "18:30"
            },
            {
              "id": "rest-22-1",
              "name": "Rojiura Curry SAMURAI. Shimokitazawa",
              "specialty": "Soup Curry estilo Hokkaido",
              "recommendation": "Curry en sopa repleto de verduras frescas crujientes. Vegetariano: Posible: pedir el curry de verduras, preguntar si el caldo lleva pollo.",
              "locationQuery": "Rojiura Curry SAMURAI Shimokitazawa",
              "meal": "cena",
              "price": "¥1.500-2.200",
              "suggestedTime": "18:00"
            }
          ],
          "planNote": "Lunes 11 de enero es festivo (Seijin no Hi): Nakano y Shimokitazawa abren, pero habrá más gente. Mandarake de Nakano Broadway abre sobre el mediodía; Shimokitazawa al final de la tarde."
        },
        {
          "dayIndex": 23,
          "date": "2027-01-12",
          "formattedDate": "Martes, 12 de Enero de 2027",
          "shortDate": "12 Ene",
          "title": "Desayuno en Tsukiji y Kamakura (Hase y Tsurugaoka)",
          "location": "Kamakura",
          "accommodationId": "hotel-7",
          "weatherLocation": "Kamakura",
          "activities": [
            {
              "id": "act-24-1",
              "title": "Desayuno en Tsukiji Outer Market (a pie del hotel)",
              "locationQuery": "Tsukiji Outer Market Tokyo",
              "type": "food",
              "practical": {
                "hours": "Mejor 9:00–13:00; muchos puestos de desayuno abren desde las 7:00",
                "closed": "Miércoles, domingos y festivos (verificado en gotokyo.org)",
                "note": "Martes 12: abierto. Efectivo en yenes y comer en el sitio, no andando. El 13 (miércoles) cierra."
              },
              "learnInfo": {
                "title": "Mercado Exterior de Tsukiji (Tsukiji Outer Market)",
                "subtitle": "12 de Enero • Tsukiji 🐟",
                "summary": "El histórico mercado callejero repleto de puestos donde desayunar brochetas de tortilla dulce japonesa recién hecha (Tamagoyaki), brochetas de atún marinado y frutas de temporada antes de tomar el transporte hacia el aeropuerto.",
                "pills": [
                  {
                    "label": "Tradición Culinaria",
                    "text": "A pesar del traslado del mercado mayorista a Toyosu, Tsukiji conserva la mejor atmósfera de puestos de comida marina fresca y tamagoyaki caliente.",
                    "type": "cultural"
                  },
                  {
                    "label": "Despedida del Viaje",
                    "text": "Un rincón ideal para tomar un desayuno marinero tradicional y comprar recuerdos gastronómicos en nuestro último día en Japón.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "07:30"
            },
            {
              "id": "act-23-1",
              "title": "Estación de Kamakura (Enoden a Hase)",
              "locationQuery": "Kamakura Station",
              "type": "transit",
              "suggestedTime": "10:35"
            },
            {
              "id": "act-23-15",
              "title": "Hase-dera",
              "locationQuery": "Hase-dera Temple Kamakura",
              "type": "sights",
              "learnInfo": {
                "title": "Templo Hase-dera",
                "subtitle": "12 de Enero • Kamakura 🌸",
                "summary": "Templo construido en la ladera de la montaña con vistas a la costa, famoso por albergar miles de pequeñas estatuas de piedra de Jizō Bosatsu (el protector Shinto/Budista de los niños y viajeros).",
                "pills": [
                  {
                    "label": "Protector de los Niños",
                    "text": "Miles de estatuas de Jizō lucen gorritos y baberos rojos hechos a mano para proteger los espíritus de los niños y guiar a los viajeros.",
                    "type": "cultural"
                  },
                  {
                    "label": "Vistas al Pacífico",
                    "text": "Desde su terraza ajardinada se contempla una panorámica espléndida de la Bahía de Sagami y la playa de Yuigahama.",
                    "type": "geography"
                  }
                ]
              },
              "suggestedTime": "11:10"
            },
            {
              "id": "act-23-12",
              "title": "Templo Kotoku-in (Gran Buda)",
              "locationQuery": "Kotoku-in Great Buddha Kamakura",
              "type": "sights",
              "learnInfo": {
                "title": "Gran Buda de Kamakura (Templo Kotoku-in)",
                "subtitle": "12 de Enero • Kamakura 🧘‍♂️",
                "summary": "Una monumental estatua de bronce de Buda sentado de 13 metros de altura y 121 toneladas, fundida en el año 1252.",
                "pills": [
                  {
                    "label": "Dato Sorprendente",
                    "text": "Originalmente estaba dentro de un gran hall de madera, pero un tsunami gigante destruyó el edificio en 1498. Desde entonces, el Buda permanece sentado al aire libre desafiando al tiempo.",
                    "type": "historical"
                  },
                  {
                    "label": "Misión para los Niños",
                    "text": "¡Se puede entrar literalmente dentro del vientre del Buda por una pequeña puerta lateral por solo 50 yenes!",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "12:30"
            },
            {
              "id": "act-23-16",
              "title": "Cruce de Slam Dunk (Kamakurakōkō-mae)",
              "locationQuery": "Kamakurakokomae Station Slam Dunk crossing",
              "type": "sights",
              "suggestedTime": "14:20",
              "practical": {
                "note": "Paso a nivel del Enoden con vistas al mar, muy conocido por el anime Slam Dunk."
              },
              "learnInfo": {
                "title": "Cruce de Slam Dunk",
                "subtitle": "Kamakura",
                "summary": "Un paso a nivel del tren Enoden con el mar de fondo, famoso por el anime «Slam Dunk».",
                "pills": [
                  {
                    "label": "Cultura Pop",
                    "text": "Aparece en los créditos de la serie, y es una de las fotos más buscadas de la costa.",
                    "type": "cultural"
                  },
                  {
                    "label": "Seguridad",
                    "text": "Haced la foto desde la acera y no bajéis a la calzada ni a las vías.",
                    "type": "etiquette"
                  }
                ]
              }
            },
            {
              "id": "act-23-13",
              "title": "Playa de Yuigahama (opcional)",
              "locationQuery": "Yuigahama Beach Kamakura",
              "type": "sights",
              "suggestedTime": "14:45"
            },
            {
              "id": "act-23-5",
              "title": "Komachi Street",
              "locationQuery": "Komachi Street Kamakura",
              "type": "shopping",
              "learnInfo": {
                "title": "Calle Komachi-dori (Kamakura)",
                "subtitle": "12 de Enero • Kamakura 🕊️",
                "summary": "Concurrida calle peatonal llena de puestos de artesanía local, cerámica, aperitivos y dulces tradicionales.",
                "pills": [
                  {
                    "label": "Píldora Gastronómica",
                    "text": "En la calle Komachi-dori podéis probar las galletas Hato Sabure con forma de paloma y helados suaves de boniato púrpura.",
                    "type": "funFact"
                  }
                ]
              },
              "suggestedTime": "15:15"
            },
            {
              "id": "act-23-7",
              "title": "Tsurugaoka Hachiman-gū",
              "locationQuery": "Tsurugaoka Hachimangu Kamakura",
              "type": "sights",
              "learnInfo": {
                "title": "Gran Santuario Tsurugaoka Hachiman-gū",
                "subtitle": "12 de Enero • Kamakura 🗡️",
                "summary": "El corazón espiritual de los antiguos samuráis de Kamakura, fundado en 1063 por el clan Minamoto.",
                "pills": [
                  {
                    "label": "Historia Samurái",
                    "text": "Era el centro religioso y político de los guerreros samuráis durante el primer shogunato de Kamakura.",
                    "type": "historical"
                  },
                  {
                    "label": "Avenida Sagrada",
                    "text": "El camino de acceso Dankazu está flanqueado por cientos de cerezos y faroles que conectan con la costa.",
                    "type": "cultural"
                  }
                ]
              },
              "suggestedTime": "15:40"
            }
          ],
          "shops": [
            {
              "id": "shop-23-1",
              "name": "Komachi-dori Shopping Street",
              "category": "Artesanía & Dulces de Kamakura",
              "note": "Galletas Hato Sabure con forma de paloma y helados de boniato purpura.",
              "locationQuery": "Komachi Street Kamakura"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0112-r1",
              "name": "Tsukiji Yamacho",
              "specialty": "Tamagoyaki a la brocheta",
              "recommendation": "Tortilla dulce japonesa recién hecha desde 1949, en la calle Namiyoke. Abre ~6:50-15:30 sin cierre semanal conocido, pero sólo efectivo o PayPay. Martes abierto. Comer en la calle, sin sentarse. Vegetariano: Sí: tortilla de huevo (dashi, no importa).",
              "locationQuery": "Tsukiji Yamacho Tamagoyaki Tsukiji Outer Market",
              "meal": "desayuno",
              "top": true,
              "price": "¥200-600",
              "suggestedTime": "07:30"
            },
            {
              "id": "rest-0112-r2",
              "name": "Choseian",
              "specialty": "Soba con tempura",
              "recommendation": "Soba tradicional en 4-14-1 Tsukiji: abre lun-vie 7:00-20:00, sábado hasta 15:30, domingo cerrado. Ebiten soba ¥1.950 (tempura de gamba y verduras). Buen desayuno contundente o cena de martes. Vegetariano: Posible: zaru soba y tempura de verduras (la gamba no).",
              "locationQuery": "Choseian Tsukiji Tokyo soba",
              "meal": "desayuno",
              "price": "¥1.500-2.200",
              "suggestedTime": "07:30"
            },
            {
              "id": "rest-0112-r4",
              "name": "Shirasuya Umibata Kamakura Hase",
              "specialty": "Shirasu don y donburis",
              "recommendation": "A 1 min de la zona de Hase (1-16-24 Hase), 10:00-17:00 (último pedido 16:30), abre todos los días. Shirasu don y otros donburi; ¥1.500 aprox. Es la opción rápida de pescado de Kamakura. Vegetariano: Posible: poco (tendon, oyakodon); preguntar por plato de verdura.",
              "locationQuery": "Shirasuya Umibata Kamakura Hase",
              "meal": "comida",
              "price": "¥1.200-1.800",
              "suggestedTime": "12:00"
            },
            {
              "id": "rest-0112-r3",
              "name": "Kamakura Matsubara-an",
              "specialty": "Soba artesano en casa antigua",
              "recommendation": "Soba en Yuigahama, entre el Gran Buda y la playa. Abre 11:00-21:30 todos los días, no se fuma, aceptan niños y cochecitos. Pedir soba frío con tempura de verduras y dashimaki. Unos ¥2.500-4.000. Vegetariano: Posible: soba frío, tempura de verduras (preguntar menú vegetariano).",
              "locationQuery": "Kamakura Matsubara An Yuigahama Kamakura",
              "meal": "merienda",
              "top": true,
              "price": "¥200-700",
              "suggestedTime": "15:15"
            },
            {
              "id": "rest-0112-r5",
              "name": "Chikara Mochi-ya",
              "specialty": "Mochi tradicionales (Tabelog 100)",
              "recommendation": "Tienda de dulces tradicional en Sakanoshita, en la lista Tabelog 100 de dulces. Gongoro chikara-mochi con anko y daifuku. Abierto 9:00-18:00, cierra los miércoles y el 3er martes (12 ene es 2º martes, abre). Vegetariano: Sí: mochi y anko.",
              "locationQuery": "Chikara Mochi-ya Sakanoshita Kamakura",
              "meal": "merienda",
              "top": true,
              "price": "¥400-900",
              "suggestedTime": "14:00"
            },
            {
              "id": "rest-0112-r6",
              "name": "Rengatei",
              "specialty": "Yoshoku: omurice (desde 1895)",
              "recommendation": "Cuna del omurice y del tonkatsu en Ginza (3-5-16 Ginza). Martes abierto 17:30-21:00 (último pedido 20:00). Pedir omurice y hayashi rice; los niños lo adoran. Cierra los domingos. Ginza a 2 paradas de Tsukiji; mejor llegar a las 17:30 si vuelven pronto, si no justo. Vegetariano: Posible: omurice mezclado con huevo; el arroz puede llevar jamón, preguntar. Hay ensalada y fritos de verdura.",
              "locationQuery": "Rengatei Ginza Tokyo",
              "meal": "cena",
              "top": true,
              "price": "¥2.500-4.000",
              "suggestedTime": "19:00"
            },
            {
              "id": "rest-24-2",
              "name": "Tamagoyaki Yamachō",
              "specialty": "Tamagoyaki (Tortilla dulce japonesa ensartada)",
              "recommendation": "Brocheta de tortilla caliente por solo 150 yenes recién hecha.",
              "locationQuery": "Yamacho Tsukiji"
            }
          ],
          "planNote": "Tsukiji se pasa a este martes porque el miércoles 13 el mercado cierra (miércoles, domingos y festivos). Desayuno a las 7:30, salida a pie a Shimbashi hacia las 9:45 y JR Yokosuka directo a Kamakura (unos 50 min). Ruta sin ir y venir: Hase-dera, Gran Buda, cruce de Slam Dunk, Komachi y Tsurugaoka, para terminar con el atardecer a las 16:50. Si apretáis, se pierde la playa de Yuigahama.",
          "planB": "Con lluvia: Tsukiji (cubierto en parte), Hase-dera y Kotoku-in; Slam Dunk y playa se omiten."
        },
        {
          "dayIndex": 24,
          "date": "2027-01-13",
          "formattedDate": "Miércoles, 13 de Enero de 2027",
          "shortDate": "13 Ene",
          "title": "Último día: teamLab Planets, Tokyo Station y compras (vuelo 23:30)",
          "location": "Tokyo",
          "accommodationId": "hotel-7",
          "activities": [
            {
              "id": "act-24-7",
              "title": "Templo Tsukiji Hongan-ji (junto al hotel)",
              "locationQuery": "Tsukiji Hongwanji Temple Tokyo",
              "type": "culture",
              "suggestedTime": "08:30",
              "practical": {
                "note": "Templo de estilo indio a 5 min del hotel. Comprobar horario."
              },
              "learnInfo": {
                "title": "Tsukiji Hongan-ji",
                "subtitle": "Tokio",
                "summary": "Un templo budista de estilo indio, a cinco minutos del hotel.",
                "pills": [
                  {
                    "label": "Dato Histórico",
                    "text": "El edificio actual se terminó en 1934 y lo diseñó el arquitecto Itō Chūta.",
                    "type": "historical"
                  },
                  {
                    "label": "Curiosidad",
                    "text": "Parece un templo de la India y no uno japonés.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-24-8",
              "title": "Opción · teamLab Planets (Toyosu)",
              "locationQuery": "teamLab Planets TOKYO Toyosu",
              "type": "culture",
              "suggestedTime": "09:30",
              "practical": {
                "hours": "8:00–22:00 (última entrada una hora antes)",
                "closed": "Abre el miércoles 13; cierra el jueves 14 de enero",
                "reservation": "required",
                "note": "Niños de 4 a 12 años: 1.500 ¥. Entrada con hora comprada online, sin reembolso. Se recorre descalzo con agua hasta la rodilla: llevad ropa de recambio. Metro Oedo + Yurikamome, unos 25 min.",
                "bookingUrl": "https://teamlabplanets.dmm.com/en/ticket"
              },
              "learnInfo": {
                "title": "teamLab Planets",
                "subtitle": "Toyosu",
                "summary": "Un museo inmersivo donde se camina descalzo entre agua, espejos y luz.",
                "pills": [
                  {
                    "label": "Consejo",
                    "text": "Llevad ropa de recambio: el agua llega a la rodilla en algunas salas.",
                    "type": "general"
                  },
                  {
                    "label": "Reserva",
                    "text": "La entrada se compra con hora y no se reembolsa.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-24-2",
              "title": "Tokyo Station: Character Street y Ramen Street",
              "locationQuery": "Tokyo Station Character Street",
              "type": "shopping",
              "suggestedTime": "13:30",
              "practical": {
                "note": "Tiendas de Pokémon, Ghibli, Jump, Sanrio y más bajo las vías. Ramen Street para comer."
              },
              "learnInfo": {
                "title": "Tokyo Character Street",
                "subtitle": "Tokyo Station",
                "summary": "Un pasillo de tiendas oficiales de personajes bajo las vías de Tokyo Station.",
                "pills": [
                  {
                    "label": "Dato Práctico",
                    "text": "Hay tiendas de Pokémon, Ghibli, Jump y Sanrio, entre otras.",
                    "type": "general"
                  }
                ]
              }
            },
            {
              "id": "act-24-3",
              "title": "KITTE Marunouchi (azotea con vistas a Tokyo Station)",
              "locationQuery": "KITTE Marunouchi rooftop garden",
              "type": "sights",
              "suggestedTime": "15:15",
              "practical": {
                "note": "Jardín en la azotea con vistas de los trenes y la fachada de ladrillo. Comprobar horario."
              },
              "learnInfo": {
                "title": "KITTE Marunouchi",
                "subtitle": "Tokio",
                "summary": "Un centro comercial en la antigua oficina central de correos, con jardín en la azotea.",
                "pills": [
                  {
                    "label": "Curiosidad",
                    "text": "Desde la terraza se ven los trenes entrando y saliendo de Tokyo Station.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-24-4",
              "title": "Nihonbashi (Takashimaya y Mitsukoshi)",
              "locationQuery": "Nihonbashi Mitsukoshi Takashimaya",
              "type": "shopping",
              "suggestedTime": "16:00",
              "practical": {
                "note": "Grandes almacenes y la plaza con el león. Para souvenirs de despedida."
              },
              "learnInfo": {
                "title": "Nihonbashi",
                "subtitle": "Tokio",
                "summary": "El puente desde el que se miden todas las carreteras de Japón.",
                "pills": [
                  {
                    "label": "Curiosidad Divertida",
                    "text": "En el centro del puente hay una placa con el «kilómetro cero» del país.",
                    "type": "funFact"
                  }
                ]
              }
            },
            {
              "id": "act-24-5",
              "title": "Ginza: Muji, Itoya y últimos regalos",
              "locationQuery": "Muji Ginza flagship",
              "type": "shopping",
              "suggestedTime": "17:00",
              "practical": {
                "note": "Muji de seis plantas, papelería Itoya y Uniqlo."
              }
            },
            {
              "id": "act-24-6",
              "title": "Recoger maletas y salir hacia Haneda",
              "locationQuery": "Hotel Vista Tokyo Tsukiji",
              "type": "transit",
              "suggestedTime": "18:30",
              "practical": {
                "note": "Salida del hotel hacia las 19:45 para llegar a Haneda sobre las 20:30."
              }
            }
          ],
          "shops": [
            {
              "id": "shop-24-2",
              "name": "Tokyo Station Character Street",
              "category": "Tiendas de Souvenirs & Anime",
              "note": "Últimas compras de souvenirs y dulces de despedida en Tokyo Station.",
              "locationQuery": "Tokyo Station Character Street"
            }
          ],
          "restaurants": [
            {
              "id": "rest-0113-r1",
              "name": "Tsukiji Hongwanji Cafe Tsumugi",
              "specialty": "Desayuno japonés en el templo",
              "recommendation": "Café del templo Tsukiji Hongwanji (3-15-1 Tsukiji), abierto 8:00-17:00; el desayuno termina hacia las 10:30-11:00. Hay un set japonés tradicional ¥750, el desayuno de 18 platillos ¥1.800 (sólo 30 raciones entre semana) y granola japonesa ¥850. Vegetariano: Posible: granola o set sin pescado (el set lleva pescado a la plancha, preguntar).",
              "locationQuery": "Tsukiji Hongwanji Cafe Tsumugi Tokyo",
              "meal": "desayuno",
              "top": true,
              "price": "¥750-1.800",
              "suggestedTime": "08:00"
            },
            {
              "id": "rest-0113-r2",
              "name": "Erick South Yaesu",
              "specialty": "Curry del sur de la India",
              "recommendation": "Tabelog 3.66 en Yaechika (subterráneo de Yaesu), junto a Tokyo Station. Curry y thali del sur, ~¥1.000-2.000 por persona. Buena opción para la persona vegetariana (pedir menú vegetariano), los niños pueden comer arroz con curry suave. Vegetariano: Sí: opciones vegetarianas (preguntar por thali vegetariano).",
              "locationQuery": "Erick South Yaesu Tokyo Station",
              "meal": "comida",
              "top": true,
              "price": "¥1.000-2.000",
              "suggestedTime": "13:30",
              "verify": true
            },
            {
              "id": "rest-0113-r3",
              "name": "Katsu Kichi Shin-Marunouchi",
              "specialty": "Tonkatsu y kushiage",
              "recommendation": "Tabelog 3.57 en la 5ª planta del Shin-Marunouchi Building. Tonkatsu, kushiage o curry, ~¥1.000-3.000. Cerca de KITTE (15:15). Los niños comen tonkatsu sin problemas. Vegetariano: No: tonkatsu y kushiage de carne; kushiage de verdura (no verificado).",
              "locationQuery": "Katsu Kichi Shin Marunouchi Building 5F",
              "meal": "comida",
              "price": "¥1.500-3.000",
              "suggestedTime": "13:30",
              "verify": true
            },
            {
              "id": "rest-0113-r4",
              "name": "Ginza Kimuraya Sohonten Cafe",
              "specialty": "Anpan y café en Ginza",
              "recommendation": "En la ruta de Ginza (17:00): anpan de levadura de sake y café en la 2ª planta; abre 10:00-20:00. Ideal para los últimos regalos dulces. Vegetariano: Sí: anpan, panes dulces.",
              "locationQuery": "Ginza Kimuraya Sohonten Ginza 4-chome",
              "meal": "cena",
              "top": true,
              "price": "¥1.800-3.000",
              "suggestedTime": "17:30"
            },
            {
              "id": "rest-24-v2-11",
              "name": "Tokyo Ramen Street",
              "specialty": "Ramen de ocho locales bajo la estación",
              "recommendation": "Varios estilos de ramen en un mismo pasillo. Comprobar colas.",
              "locationQuery": "Tokyo Ramen Street Tokyo Station"
            }
          ],
          "planNote": "Tsukiji no funciona hoy: cierra los miércoles, así que el desayuno pasó al 12. Con tiempo de sobra: Tsukiji Hongan-ji a pie del hotel, teamLab Planets en Toyosu (opcional, entrada con hora comprada de antemano), Tokyo Station con Character Street y Ramen Street, KITTE, Nihonbashi y Ginza para los últimos regalos. Salida hacia Haneda hacia las 19:45 (vuelo a las 23:30).",
          "planB": "Sin teamLab: más tiempo en Tokyo Station y en Ginza (Muji, Itoya, Uniqlo) y comida tranquila antes de recoger maletas.",
          "transport": {
            "id": "transport-24",
            "title": "Tsukiji → Aeropuerto de Haneda",
            "status": "pending",
            "passengers": "2 adultos y 2 niños",
            "note": "Vuelo a las 23:30 desde Haneda. Salid del hotel o de la consigna hacia las 19:30–20:00 para estar en la terminal sobre las 20:30.",
            "segments": [
              {
                "id": "transport-24-1",
                "mode": "metro",
                "label": "Metro Oedo → Toei Asakusa (directo a Haneda)",
                "from": "Tsukijishijo",
                "fromKanji": "築地市場駅",
                "fromQuery": "Tsukijishijo Station",
                "to": "Haneda Airport",
                "toKanji": "羽田空港",
                "toQuery": "Haneda Airport Terminal 3",
                "depart": "19:45",
                "arrive": "20:30",
                "note": "Transbordo en Daimon a la línea Asakusa, que sigue hasta Haneda. Mirad la terminal internacional correcta."
              }
            ]
          }
        }
      ]
    }
  ]
};
