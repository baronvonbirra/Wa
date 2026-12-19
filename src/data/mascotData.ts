export interface MascotCharacter {
  id: 'koji' | 'tama' | 'panko';
  name: string;
  fullName: string;
  role: string;
  avatar: string;
  emoji: string;
  bg: string;
  border: string;
  badgeBg: string;
  personality: string;
}

export interface MascotMessage {
  koji: string;
  tama: string;
  panko: string;
}

export const MASCOT_CHARACTERS: MascotCharacter[] = [
  {
    id: 'koji',
    name: 'Koji',
    fullName: 'Koji el Shiba 🐕',
    role: 'Guía Explorador',
    avatar: '🐕🎒',
    emoji: '🐕',
    bg: 'bg-amber-50 dark:bg-amber-950/40',
    border: 'border-amber-300 dark:border-amber-800',
    badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
    personality: 'Energético, valiente y experto en rutas de aventura.'
  },
  {
    id: 'tama',
    name: 'Tama',
    fullName: 'Tama el Neko 🐱',
    role: 'Buena Suerte & Cultura',
    avatar: '🐱🐾',
    emoji: '🐱',
    bg: 'bg-rose-50 dark:bg-rose-950/40',
    border: 'border-rose-300 dark:border-rose-800',
    badgeBg: 'bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200',
    personality: 'Tranquilo, observador y sabio guardián de las tradiciones.'
  },
  {
    id: 'panko',
    name: 'Panko',
    fullName: 'Panko el Onigiri 🍙',
    role: 'Experto Gastronómico',
    avatar: '🍙✨',
    emoji: '🍙',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40',
    border: 'border-emerald-300 dark:border-emerald-800',
    badgeBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    personality: 'Gourmet, divertido y enamorado de la comida japonesa.'
  }
];

export const PRE_TRAVEL_MASCOT_MESSAGES: MascotMessage = {
  koji: '¡Falta muy poco para la gran aventura! Revisad que las mochilas y las consolas estén a punto.',
  tama: "El viaje a Japón está a la vuelta de la esquina. ¡Practicad vuestros 'Arigatō'!",
  panko: '¡Yo ya estoy contando los días para probar los primeros takoyakis calientitos!'
};

export const DAILY_MASCOT_MESSAGES: Record<string, MascotMessage> = {
  '2026-12-20': {
    koji: '¡Hoy despegamos! Tened a mano los pasaportes, la Suica digital y los cargadores en el equipaje de mano.',
    tama: 'En los vuelos largos es importante descansar bien y mantenerse hidratados. ¡Buen viaje hacia Tokio!',
    panko: '¡Atentos al menú del avión! Pero guardad espacio para las delicias que nos esperan al aterrizar en HND.'
  },
  '2026-12-21': {
    koji: "¡Primeras horas en el metro de Tokio! Para no despistaros en las grandes estaciones como Ikebukuro o Shinjuku, buscad siempre las cartelas con el número y color de la línea.",
    tama: "Observad la calma y el respeto en el vagón: los japoneses no hablan por teléfono ni usan altavoces. Es el momento perfecto para descansar la mente.",
    panko: "¡Misión de bienvenida al Konbini! En 7-Eleven o Lawson probad los onigiri de salmón (Sake) o atún con mayonesa (Tuna Mayo) nada más llegar."
  },
  '2026-12-22': {
    koji: "¡Sois de los primeros! Con el Happy Entry del hotel entráis hacia las 8:45. Id al oeste: Jungle Cruise, Big Thunder y Splash. En Splash, ¡poncho puesto!",
    tama: "Rinde culto al civismo japonés en los desfiles: todos los espectadores se sientan pacíficamente en el suelo para no tapar la vista a los de atrás.",
    panko: "¡Misión palomitas! Buscad los carritos con sabores locos: las de mantequilla con salsa de soja y las de miel son auténticos manjares."
  },
  '2026-12-23': {
    koji: "Hoy no hay entrada anticipada: llegad a las 8:15 y corred a Toy Story Mania al abrir. Luego seguid el parque en un solo sentido, sin dar vueltas atrás.",
    tama: "Admirad el diseño del parque: es el único Disney del mundo ambientado en leyendas náuticas, Julio Verne y el misterio del océano.",
    panko: "Para cenar al llegar al hotel de Asakusabashi, un bol de arroz caliente con cerdo empanado (Katsudon) nos devolverá toda la energía."
  },
  '2026-12-24': {
    koji: "¡A cruzar el paso de peatones de Shibuya corriendo de lado a lado! La foto desde la azotea de Shibuya SKY es sencillamente impresionante.",
    tama: "¡Meri Kurisumasu! En Japón la Nochebuena se celebra paseando bajo las luces de la ciudad. ¡Las iluminaciones de Roppongi Hills son mágicas!",
    panko: "La tradición navideña japonesa es cenar pollo frito y tarta de nata con fresas (Shortcake). ¡Hoy hay que cumplir la tradición!"
  },
  '2026-12-25': {
    koji: "¡Feliz Navidad! Hoy salís pronto hacia Tsukuba en el Tsukuba Express. El Space Dome abre a las 10:00 y no necesita reserva. Por la tarde, tomad un taxi desde Otakanomori hasta el casco antiguo de Nagareyama: anochece a las 16:30, ¡id a tiro hecho!",
    tama: "En el Space Dome, buscad el cohete H-II de unos 50 metros y el modelo del módulo Kibo, el laboratorio japonés de la Estación Espacial Internacional. Y en Nagareyama, el mirin ya se hacía hace más de 200 años.",
    panko: "Para comer en Tsukuba, soba calentito junto a la estación. En Nagareyama, el helado de mirin del museo; al volver, luces de Navidad junto a la estación de Otakanomori y pescado fresco para cenar en Kita-Senju."
  },
  '2026-12-26': {
    koji: "¡Hoy toca ruta larga pero ordenada! Palacio, Jimbocho, Yotsuya y Shinjuku. Si os pesa el día, Yasukuni o Yotsuya se pueden dejar. Y los jardines del Palacio solo abren sábado y domingo en esta semana.",
    tama: "En el barrio de Yotsuya, subid las escaleras del santuario Suga para recrear la escena final de la película de anime Your Name, con la luz de última hora.",
    panko: "Para comer en Jimbocho, el curry de Curry Bondy con patata cocida es insuperable. Y de noche, cena temprana en Omoide Yokochō."
  },
  '2026-12-27': {
    koji: "¡Día friki! Empezad por Asakusa temprano y acabad en Akihabara con calma. Muchas tiendas de cómics y videojuegos están en los pisos 3 y 4 de los edificios. Y no os alarguéis: mañana el tren sale a las 8:30.",
    tama: "En el templo Sensō-ji, atraed el humo del gran quemador de incienso hacia vosotros con las manos para atraer la salud y la buena suerte. Y pasad por Kanda Myojin, el santuario de la tecnología.",
    panko: "En la calle Nakamise, probad los Ningyo-yaki: unos bizcochitos calientes rellenos de crema con formas de figuritas tradicionales. Y en Akihabara, ¡no os dejéis las monedas para los gachapon!"
  },
  '2026-12-28': {
    koji: "¡Abrochaos bien los abrigos! La brisa junto al lago Kawaguchiko es fresquita pero contemplar el volcán tan cerca merece la pena.",
    tama: "La puerta Torii del Cielo encuadra el Monte Fuji de forma sagrada. Si conseguís una foto sin nubes, guardadla como amuleto de viaje.",
    panko: "Para comer, un reconfortante bol de Houtou Udon: fideos anchos de montaña cocinados en caldo espeso con calabaza local."
  },
  '2026-12-29': {
    koji: "¡Comienza el cierre de Fin de Año! Los bancos cierran hasta el 3 de enero. Si necesitáis efectivo, los cajeros de los 7-Eleven son nuestro salvavidas 24/7. Hoy: Chureito, Fujiyoshida, Oshino y vuelta a Kawaguchiko.",
    tama: "El agua cristalina de los estanques de Oshino Hakkai proviene de la nieve del Fuji. En Chureito, la pagoda con el monte detrás es la postal clásica de Japón.",
    panko: "En Oshino probad el soba local y los dulces de castaña. Y haced acopio de snacks en el konbini, porque muchas tiendecitas de pueblo cierran pronto estos días."
  },
  '2026-12-30': {
    koji: "Llegáis a Takayama al caer la tarde: un paseo ligero por Nakabashi y Sanmachi Suji iluminadas. Muchas tiendas ya habrán cerrado, pero las calles de madera son lo bonito.",
    tama: "Las grandes bolas de cedro (Sugidama) anuncian el sake de la nueva temporada. Es tiempo de purificación en los hogares japoneses antes de Nochevieja.",
    panko: "¡Cena de lujo con carne de Hida! Reservad con antelación, que esta semana muchos locales cierran o limitan las plazas."
  },
  '2026-12-31': {
    koji: "¡Nochevieja en Japón! Ojo: muchos restaurantes no abren por la noche y la Takayama Jinya está cerrada. ¡Asegurad la cena con antelación o tened plan B en el konbini!",
    tama: "¡Akemashite Omedetō! Esta noche los templos tocarán 108 campanadas (Joya no Kane) para purificar los deseos mundanos antes de recibir el 2027.",
    panko: "¡Tradición obligatoria de Nochevieja! Hay que cenar Toshikoshi Soba (fideos largos de trigo sarraceno) para desear una vida larga y próspera a toda la familia."
  },
  '2027-01-01': {
    koji: "¡Feliz Año Nuevo 2027 (Gantan)! Hoy casi todos los centros comerciales y tiendas están cerrados. Si hay nieve fuerte, Shirakawa-go se descarta: el tren a Hida-Furukawa es la alternativa.",
    tama: "¡Día de Hatsumode! La primera visita del año al santuario congrega a millones de fieles. Comprad un amuleto Omamori y una flecha Hamaya para proteger el hogar.",
    panko: "Para desayunar o comer hoy, probad el Ozōni: la sopa festiva de Año Nuevo con mochi caliente y elástico que trae longevidad y fuerza."
  },
  '2027-01-02': {
    koji: "¡Reapertura comercial! Hoy reabren los grandes almacenes (Depāto), como el Daimaru donde está Nintendo KYOTO. Si queréis bolsas sorpresa Fukubukuro, id con paciencia por las colas.",
    tama: "En Sanjūsangen-dō os esperan 1.001 estatuas de Kannon de mil manos: buscad entre ellas la que se parezca a alguien que conozcáis. Y desde Toji, al lado del hotel, ved la pagoda más alta de Japón.",
    panko: "¡La feria de Año Nuevo en Kioto está llena de puestos callejeros (Yatai)! No os perdáis los dango recién hechos y el amazake dulce sin alcohol."
  },
  '2027-01-03': {
    koji: "Último día del periodo sagrado de Shōgatsu. Bosque de bambú a primera hora, que está vacío, y el parque de los monos para los niños. El transporte de vuelta de vacaciones puede estar concurrido.",
    tama: "En el Pabellón Dorado Kinkaku-ji, contemplad el reflejo dorado en el estanque sagrado pidiendo paz y armonía para el resto del viaje. Antes, el jardín zen de Ryōan-ji: ¿se ven las quince piedras a la vez?",
    panko: "En Arashiyama probad el tofu hervido (yudofu) o un parfait de matcha con castañas confitadas para merendar tras las caminatas."
  },
  '2027-01-04': {
    koji: "Hoy toca Nijō a primera hora y Higashiyama de sur a norte, sin prisas. Entrad en Ginkaku-ji antes de las 16:00 para no ir con agobios.",
    tama: "En el Castillo Nijō, pisad con ganas el 'Suelo de Ruiseñor'. Las maderas crujen emitiendo el canto de un pájaro para alertar de intrusos. En Nanzen-ji os espera un acueducto de ladrillo rojo al estilo romano.",
    panko: "Tenéis que probar el helado cremoso de té verde matcha con brocheta de dango en las teterías a lo largo del Paseo del Filósofo."
  },
  '2027-01-05': {
    koji: "¡Hoy madrugamos! Fushimi Inari a las 7:00 casi sin gente, subiendo hasta el mirador Yotsutsuji. Después, tren a Nara.",
    tama: "¡Modales con los ciervos de Nara! Hacedles una inclinación de cabeza y veréis cómo os devuelven la reverencia educadamente.",
    panko: "Comprad un paquete de galletas Shika-senbei para alimentar a los ciervos en la entrada del gran templo Tōdai-ji."
  },
  '2027-01-06': {
    koji: "A subir las empedradas cuestas de Sannenzaka y Ninenzaka explorando sus tiendas de artesanía y cerámica tradicional.",
    tama: "En Kiyomizu-dera, bebed de uno de los tres chorros de la cascada Otowa usando los cazos de mango largo: salud, éxito o amor.",
    panko: "Para cenar por el callejón Pontocho, buscad una taberna acogedora donde pedir brochetas Yakitori o un okonomiyaki bien sabroso."
  },
  '2027-01-07': {
    koji: "¡Llegamos a la ciudad más alegre de Japón! Hoy, castillo y luego acuario Kaiyukan o templo Shitennō-ji, lo decidimos sobre la marcha. Y al anochecer, la foto obligatoria del corredor de Glico.",
    tama: "En el templo Hozen-ji, verted un cazo de agua sobre la estatua de Buda cubierta de musgo verde para pedir prosperidad familiar.",
    panko: "¡Misión gastronómica! Comer Takoyaki recién hechos en los puestos callejeros de Dōtonbori. ¡Soplad bien antes de morder!"
  },
  '2027-01-08': {
    koji: "Hoy mandan las horas del Express Pass: 10:50 Mario Kart, 11:20 Yoshi, 16:00 Villain-Con y 18:30 Hippogriff. ¡Mirad el reloj!",
    tama: "Sincronizad la pulsera Power-Up Band con la aplicación para ir registrando cada bloque '?' que golpeéis durante el día.",
    panko: "En la zona de Harry Potter, la Butterbeer (cerveza de mantequilla sin alcohol) espumosa servida helada está riquísima."
  },
  '2027-01-09': {
    koji: "¡Hoy es el día del Pokémon Café! Reserva a las 16:10, llegad a las 16:00. Antes, tiendas retro en Ota Road, en Nipponbashi.",
    tama: "En el barrio retro de Shinsekai, buscad la estatua dorada de Billiken y rascadle las plantas de los pies para tener buena suerte.",
    panko: "Después del café, kushikatsu en Shinsekai: brochetas rebozadas, y recordad la regla de oro: ¡no mojéis dos veces en la salsa!"
  },
  '2027-01-10': {
    koji: "Paseo por la elegancia de Ginza y caminata cruzando los puentes sobre el río Sumida hacia la isla de Tsukishima al atardecer.",
    tama: "La torre del reloj de Seiko en la esquina de Ginza lleva marcando las horas de la capital desde hace casi un siglo.",
    panko: "¡Cena interactiva cocinando Monjayaki en la plancha de la mesa! Usad las pequeñas palitas metálicas para ir rascando la masa tostada."
  },
  '2027-01-11': {
    koji: "Hoy es festivo en Japón (Seijin no Hi): Nakano Broadway y Shimokitazawa abren, pero habrá más gente. ¡Cacería de tesoros retro entre juguetes vintage!",
    tama: "En Shimokitazawa se respira la atmósfera más bohemia de Tokio. Un lugar perfecto para pasear entre tiendas de ropa de segunda mano.",
    panko: "¡Parada dulce en Shiro-Hige! Los profiteroles de crema horneados con la forma exacta del personaje Totoro son adorables."
  },
  '2027-01-12': {
    koji: "¡Madrugamos! Desayuno en el mercado de Tsukiji, justo al lado del hotel, y luego tren a Kamakura: Hase-dera, Gran Buda y el cruce de Slam Dunk con el mar de fondo.",
    tama: "El Gran Buda de Kamakura lleva desde el siglo XIII sentado al aire libre: su templo se perdió por un tsunami hace más de cinco siglos y nunca se reconstruyó.",
    panko: "En Tsukiji probad tamagoyaki, la tortilla dulce enrollada, y un bol de marisco fresco. Por una pequeña entrada de 50 yenes se puede entrar dentro del Buda de bronce."
  },
  '2027-01-13': {
    koji: "¡Último día! Tsukiji cierra los miércoles, así que hoy: Tokyo Station, tiendas de personajes y regalos de despedida. Y quizá teamLab, si tenéis entrada.",
    tama: "Agradecemos al País del Sol Naciente su hospitalidad y seguridad. Volvemos a casa con recuerdos inolvidables en el corazón.",
    panko: "Despedida con ramen en Tokyo Ramen Street, bajo la estación. ¡Hasta la próxima, Japón! Y no olvidéis salir hacia Haneda a las 19:45."
  }
};

export const DAILY_MASCOT_TIPS: Record<string, MascotMessage> = DAILY_MASCOT_MESSAGES;

/**
 * Calculates the current real-world mascot calendar date according to the trip schedule:
 * - Before Dec 20, 2026: Spanish time (Europe/Madrid).
 * - December 20, 2026: Updates at 00:00 Spanish time (Europe/Madrid).
 * - From December 21, 2026 onwards: Updates daily at 00:00 Japanese time (Asia/Tokyo).
 */
export function getCurrentMascotDate(now: Date = new Date()): string {
  const esFormatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const esDate = esFormatter.format(now);

  // Before Dec 20, 2026 in Spain: pre-travel date
  if (esDate < '2026-12-20') {
    return esDate;
  }

  // From Dec 20 00:00 onwards: check Japanese time
  const jpFormatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const jpDate = jpFormatter.format(now);

  // If in Japan it has reached Dec 21 or later, use Japan's date
  if (jpDate >= '2026-12-21') {
    return jpDate;
  }

  // On Dec 20 between 00:00 CET and 16:00 CET (which is 08:00 JST to 24:00 JST), return 2026-12-20
  return '2026-12-20';
}

export function getMascotMessages(dateInput?: Date | string): MascotMessage {
  let dateStr: string;

  if (typeof dateInput === 'string' && dateInput.trim().length > 0) {
    dateStr = dateInput.trim();
  } else if (dateInput instanceof Date) {
    dateStr = getCurrentMascotDate(dateInput);
  } else {
    dateStr = getCurrentMascotDate();
  }

  if (dateStr < '2026-12-20') {
    return PRE_TRAVEL_MASCOT_MESSAGES;
  }

  if (DAILY_MASCOT_MESSAGES[dateStr]) {
    return DAILY_MASCOT_MESSAGES[dateStr];
  }

  // Default fallback for dates after trip end
  return {
    koji: '¡Menudo viaje inolvidable hemos vivido! Es hora de revisar las fotos y recordar cada hito.',
    tama: 'La hospitalidad y belleza de Japón siempre nos acompañarán. ¡Hasta la próxima aventura!',
    panko: '¡Yo ya estoy echando de menos los ramen, takoyakis y melonpan calientitos!'
  };
}
