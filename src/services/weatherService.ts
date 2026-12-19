// Weather service providing real live weather and date-specific estimation
// using the Open-Meteo API (free, open, no API key required)

export interface WeatherCoordinates {
  latitude: number;
  longitude: number;
  locationName: string;
  areaDescription: string;
}

export interface CurrentWeatherInfo {
  temperature: number; // in °C
  apparentTemperature?: number;
  weatherCode: number;
  condition: string;
  iconName: 'Sun' | 'Cloud' | 'CloudSun' | 'CloudRain' | 'Snowflake' | 'Wind';
  humidity?: number;
  windSpeed?: number; // km/h
  updatedAt: string;
}

export interface EstimatedWeatherInfo {
  date: string; // YYYY-MM-DD
  tempMin: number;
  tempMax: number;
  weatherCode: number;
  condition: string;
  iconName: 'Sun' | 'Cloud' | 'CloudSun' | 'CloudRain' | 'Snowflake' | 'Wind';
  precipitationProbability?: number; // %
  apparentTempMin?: number; // felt temperature, °C
  apparentTempMax?: number;
  snowfallCm?: number; // expected snowfall for the day
  precipitationMm?: number;
  windMaxKmh?: number;
  sunrise?: string; // "06:48" (Japan time)
  sunset?: string; // "16:41" (Japan time)
  forecastAvailableFrom?: string; // YYYY-MM-DD: first day the real forecast covers this date
  source: 'forecast' | 'historical_climate' | 'fallback';
  clothingRecommendation: string;
}

export interface DayWeatherReport {
  locationName: string;
  areaDescription: string;
  isHotelLocation: boolean;
  hotelName?: string;
  current: CurrentWeatherInfo | null;
  estimation: EstimatedWeatherInfo;
  loading: boolean;
  error?: string | null;
}

// Precise coordinates for all accommodations in tripData
export const HOTEL_COORDINATES: Record<string, WeatherCoordinates> = {
  // Tokyo Disney Resort Toy Story Hotel (Maihama, Urayasu, Chiba)
  'hotel-1': {
    latitude: 35.6288,
    longitude: 139.8782,
    locationName: 'Tokyo Disney Resort (Maihama)',
    areaDescription: 'Bahía de Tokio / Disney Resort'
  },
  // Toyoko Inn Tokyo Akiba Asakusabashi-eki Higashi-guchi
  'hotel-2': {
    latitude: 35.6974,
    longitude: 139.7877,
    locationName: 'Asakusabashi / Akihabara (Tokio)',
    areaDescription: 'Tokio Centro (Taito)'
  },
  // Kawaguchiko Country Cottage Ban
  'hotel-3': {
    latitude: 35.5348,
    longitude: 138.7612,
    locationName: 'Kawaguchiko (Monte Fuji)',
    areaDescription: 'Lago Kawaguchi / Prefectura de Yamanashi'
  },
  // Kouya (Takayama)
  'hotel-4': {
    latitude: 36.1437,
    longitude: 137.2562,
    locationName: 'Takayama (Alpes Japoneses)',
    areaDescription: 'Hida-Takayama / Prefectura de Gifu'
  },
  // Kamon Inn Toji Higashi (Kyoto)
  'hotel-5': {
    latitude: 34.9815,
    longitude: 135.7482,
    locationName: 'Kioto (Zona Toji / Sur)',
    areaDescription: 'Kioto Centro-Sur'
  },
  // Henn na Hotel Osaka Shinsaibashi
  'hotel-6': {
    latitude: 34.6751,
    longitude: 135.5015,
    locationName: 'Osaka (Shinsaibashi)',
    areaDescription: 'Distrito Minami / Dōtonbori'
  },
  // Hotel Vista Tokyo Tsukiji
  'hotel-7': {
    latitude: 35.6644,
    longitude: 139.7698,
    locationName: 'Tsukiji / Ginza (Tokio)',
    areaDescription: 'Tokio Bahía (Chuo)'
  }
};

// General itinerary locations fallback
export const LOCATION_COORDINATES: Record<string, WeatherCoordinates> = {
  Tokyo: {
    latitude: 35.6762,
    longitude: 139.6503,
    locationName: 'Tokio Centro',
    areaDescription: 'Área Metropolitana de Tokio'
  },
  Fujikawaguchiko: {
    latitude: 35.5036,
    longitude: 138.7615,
    locationName: 'Fujikawaguchiko',
    areaDescription: 'Región de los Cinco Lagos del Fuji'
  },
  Takayama: {
    latitude: 36.1408,
    longitude: 137.2522,
    locationName: 'Takayama',
    areaDescription: 'Región montañosa de Hida'
  },
  Kyoto: {
    latitude: 35.0116,
    longitude: 135.7681,
    locationName: 'Kioto',
    areaDescription: 'Antigua Capital Imperial'
  },
  Osaka: {
    latitude: 34.6937,
    longitude: 135.5023,
    locationName: 'Osaka',
    areaDescription: 'Región de Kansai'
  },
  Kamakura: {
    latitude: 35.3192,
    longitude: 139.5467,
    locationName: 'Kamakura',
    areaDescription: 'Costa de Shonan / Prefectura de Kanagawa'
  },
  // Day-trip destinations (used through DayItinerary.weatherLocation)
  Nikko: {
    latitude: 36.758,
    longitude: 139.5989,
    locationName: 'Nikko',
    areaDescription: 'Santuarios de Nikko / Prefectura de Tochigi (el lago Chuzenji está más alto y más frío)'
  },
  Tsukuba: {
    latitude: 36.0835,
    longitude: 140.1112,
    locationName: 'Tsukuba',
    areaDescription: 'Ciudad de la ciencia / Prefectura de Ibaraki (JAXA, a unos 50 km al noreste de Tokio)'
  },
  Nara: {
    latitude: 34.6851,
    longitude: 135.8048,
    locationName: 'Nara',
    areaDescription: 'Parque de Nara / Prefectura de Nara'
  }
};

// Map WMO Weather Interpretation Codes to descriptions and icons
export function interpretWeatherCode(code: number): {
  condition: string;
  iconName: 'Sun' | 'Cloud' | 'CloudSun' | 'CloudRain' | 'Snowflake' | 'Wind';
} {
  switch (code) {
    case 0:
      return { condition: 'Cielo despejado / Soleado', iconName: 'Sun' };
    case 1:
      return { condition: 'Principalmente despejado', iconName: 'CloudSun' };
    case 2:
      return { condition: 'Parcialmente nublado', iconName: 'CloudSun' };
    case 3:
      return { condition: 'Nublado', iconName: 'Cloud' };
    case 45:
    case 48:
      return { condition: 'Niebla / Neblina', iconName: 'Cloud' };
    case 51:
    case 53:
    case 55:
      return { condition: 'Llovizna ligera', iconName: 'CloudRain' };
    case 56:
    case 57:
      return { condition: 'Llovizna helada', iconName: 'CloudRain' };
    case 61:
      return { condition: 'Lluvia débil', iconName: 'CloudRain' };
    case 63:
      return { condition: 'Lluvia moderada', iconName: 'CloudRain' };
    case 65:
      return { condition: 'Lluvia fuerte', iconName: 'CloudRain' };
    case 66:
    case 67:
      return { condition: 'Lluvia gélida', iconName: 'Snowflake' };
    case 71:
      return { condition: 'Nevada ligera', iconName: 'Snowflake' };
    case 73:
      return { condition: 'Nevada moderada', iconName: 'Snowflake' };
    case 75:
      return { condition: 'Nevada intensa', iconName: 'Snowflake' };
    case 77:
      return { condition: 'Granizo menudo / Nieve granular', iconName: 'Snowflake' };
    case 80:
    case 81:
    case 82:
      return { condition: 'Chubascos de lluvia', iconName: 'CloudRain' };
    case 85:
    case 86:
      return { condition: 'Chubascos de nieve', iconName: 'Snowflake' };
    case 95:
    case 96:
    case 99:
      return { condition: 'Tormenta eléctrica', iconName: 'Wind' };
    default:
      return { condition: 'Nuboso / Variable', iconName: 'CloudSun' };
  }
}

// Generate practical clothing recommendations based on temperature and condition
export interface ClothingExtras {
  snowfallCm?: number;
  precipitationProbability?: number;
  windMaxKmh?: number;
}

export function generateClothingRecommendation(
  tempMin: number,
  tempMax: number,
  conditionText: string,
  isSnowOrRain: boolean,
  extras: ClothingExtras = {}
): string {
  let base: string;
  if (tempMin < -2 || conditionText.toLowerCase().includes('nieve') || (isSnowOrRain && tempMax < 5)) {
    base =
      'Frío invernal riguroso / nieve: Chaquetón térmico impermeable, capas interiores Heattech, gorro de lana, guantes térmicos y calzado antideslizante con suela de agarre.';
  } else if (tempMax <= 8) {
    base =
      'Frío notable de invierno: Abrigo grueso acolchado o plumífero, bufanda, camiseta térmica interior y calzado cálido y cómodo.';
  } else if (tempMax <= 13) {
    base =
      'Frío moderado: Chaqueta o abrigo de invierno, capas intermedias (polar o jersey) y bufanda ligera si refresca al anochecer.';
  } else if (tempMax <= 18) {
    base = 'Fresco y templado: Chaqueta ligera o cortavientos sobre jersey fino, ideal para caminar al aire libre.';
  } else {
    base = 'Agradable: Ropa de entretiempo en capas, fácil de quitar al entrar a tiendas o trenes climatizados.';
  }

  const extra: string[] = [];
  if (extras.snowfallCm != null && extras.snowfallCm >= 1) {
    extra.push(`Se esperan unos ${extras.snowfallCm} cm de nieve: botas impermeables con suela antideslizante.`);
  } else if (extras.precipitationProbability != null && extras.precipitationProbability >= 50) {
    extra.push(`Probabilidad de lluvia o nieve del ${extras.precipitationProbability} %: llevad paraguas o chubasquero.`);
  }
  if (extras.windMaxKmh != null && extras.windMaxKmh >= 35) {
    extra.push(`Viento fuerte (hasta ${extras.windMaxKmh} km/h): una capa cortavientos exterior.`);
  }
  return extra.length > 0 ? `${base} ${extra.join(' ')}` : base;
}

// LocalStorage cache (v2: includes snow, wind and sun times)
export const CACHE_PREFIX = 'wa_weather_cache_v2_';
const CACHE_TTL_CURRENT_MS = 30 * 60 * 1000; // 30 minutes for live current weather
const CACHE_TTL_FORECAST_MS = 3 * 60 * 60 * 1000; // 3 hours: forecasts get updated
const CACHE_TTL_HISTORICAL_MS = 24 * 60 * 60 * 1000; // 24 hours: past observations do not change

function getCacheItem<T>(key: string, ttl: number | ((data: T) => number)): T | null {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const maxAge = typeof ttl === 'function' ? ttl(parsed.data as T) : ttl;
    if (Date.now() - parsed.timestamp > maxAge) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return parsed.data as T;
  } catch {
    return null;
  }
}

function setCacheItem<T>(key: string, data: T): void {
  try {
    localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({
        data,
        timestamp: Date.now()
      })
    );
  } catch {
    // Silently ignore quota exceeded
  }
}

// Determine best coordinates for day + hotel
export function resolveCoordinates(
  locationKey: string,
  accommodationId?: string
): WeatherCoordinates {
  if (accommodationId && HOTEL_COORDINATES[accommodationId]) {
    return HOTEL_COORDINATES[accommodationId];
  }
  if (LOCATION_COORDINATES[locationKey]) {
    return LOCATION_COORDINATES[locationKey];
  }
  return LOCATION_COORDINATES['Tokyo'];
}

// Fetch real live current weather from Open-Meteo
export async function fetchCurrentWeather(coords: WeatherCoordinates): Promise<CurrentWeatherInfo> {
  const cacheKey = `curr_${coords.latitude.toFixed(3)}_${coords.longitude.toFixed(3)}`;
  const cached = getCacheItem<CurrentWeatherInfo>(cacheKey, CACHE_TTL_CURRENT_MS);
  if (cached) {
    return cached;
  }

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FTokyo`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error en API meteorológica (${response.status})`);
  }

  const json = await response.json();
  const current = json.current;
  const { condition, iconName } = interpretWeatherCode(current.weather_code);

  const result: CurrentWeatherInfo = {
    temperature: Math.round(current.temperature_2m),
    apparentTemperature: current.apparent_temperature ? Math.round(current.apparent_temperature) : undefined,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m ? Math.round(current.wind_speed_10m) : undefined,
    weatherCode: current.weather_code,
    condition,
    iconName,
    updatedAt: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
  };

  setCacheItem(cacheKey, result);
  return result;
}

// ---------------------------------------------------------------------------
// Date-specific weather
//
// Open-Meteo serves a real forecast for today + the next 15 days (forecast_days=16).
// One request per place returns the whole range, so it is cached once per coordinate
// and every day of the trip reads from it. Dates beyond that window use the real
// observations of the same calendar day in previous years, and say when the real
// forecast will become available.
// ---------------------------------------------------------------------------

export const FORECAST_WINDOW_DAYS = 16;

const DAY_MS = 24 * 60 * 60 * 1000;

// "YYYY-MM-DD" + n days (UTC arithmetic, no DST issues)
export function addDaysToDate(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  return new Date(d.getTime() + days * DAY_MS).toISOString().slice(0, 10);
}

// Today's date in Japan as "YYYY-MM-DD"
export function todayInJapan(now: Date = new Date()): string {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function daysFromToday(targetDate: string, now: Date = new Date()): number {
  return Math.round((Date.parse(`${targetDate}T12:00:00Z`) - Date.parse(`${todayInJapan(now)}T12:00:00Z`)) / DAY_MS);
}

function hhmm(iso?: string | null): string | undefined {
  // Open-Meteo returns "2026-12-25T16:32" when a timezone is requested
  return iso && iso.length >= 16 ? iso.slice(11, 16) : undefined;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

interface DailyForecast {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  apparent_temperature_max?: number[];
  apparent_temperature_min?: number[];
  precipitation_probability_max?: (number | null)[];
  precipitation_sum?: (number | null)[];
  snowfall_sum?: (number | null)[];
  wind_speed_10m_max?: (number | null)[];
  sunrise?: string[];
  sunset?: string[];
}

const FORECAST_DAILY_VARS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'apparent_temperature_max',
  'apparent_temperature_min',
  'precipitation_probability_max',
  'precipitation_sum',
  'snowfall_sum',
  'wind_speed_10m_max',
  'sunrise',
  'sunset'
].join(',');

async function fetchForecastRange(coords: WeatherCoordinates): Promise<DailyForecast | null> {
  const cacheKey = `fc_${coords.latitude.toFixed(3)}_${coords.longitude.toFixed(3)}`;
  const cached = getCacheItem<DailyForecast>(cacheKey, CACHE_TTL_FORECAST_MS);
  if (cached) return cached;

  const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&daily=${FORECAST_DAILY_VARS}&forecast_days=${FORECAST_WINDOW_DAYS}&timezone=Asia%2FTokyo`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const json = await res.json();
  if (!json?.daily?.time) return null;
  setCacheItem(cacheKey, json.daily as DailyForecast);
  return json.daily as DailyForecast;
}

export function buildEstimateFromForecast(daily: DailyForecast, targetDate: string): EstimatedWeatherInfo | null {
  const i = daily.time.indexOf(targetDate);
  if (i < 0) return null;

  const wCode = daily.weather_code[i];
  const min = Math.round(daily.temperature_2m_min[i]);
  const max = Math.round(daily.temperature_2m_max[i]);
  const precipProb = daily.precipitation_probability_max?.[i] ?? undefined;
  const snow = daily.snowfall_sum?.[i];
  const precip = daily.precipitation_sum?.[i];
  const wind = daily.wind_speed_10m_max?.[i];
  const appMin = daily.apparent_temperature_min?.[i];
  const appMax = daily.apparent_temperature_max?.[i];
  const { condition, iconName } = interpretWeatherCode(wCode);

  const snowfallCm = snow != null ? round1(snow) : undefined;
  const windMaxKmh = wind != null ? Math.round(wind) : undefined;

  return {
    date: targetDate,
    tempMin: min,
    tempMax: max,
    weatherCode: wCode,
    condition,
    iconName,
    precipitationProbability: precipProb != null ? Math.round(precipProb) : undefined,
    apparentTempMin: appMin != null ? Math.round(appMin) : undefined,
    apparentTempMax: appMax != null ? Math.round(appMax) : undefined,
    snowfallCm,
    precipitationMm: precip != null ? round1(precip) : undefined,
    windMaxKmh,
    sunrise: hhmm(daily.sunrise?.[i]),
    sunset: hhmm(daily.sunset?.[i]),
    source: 'forecast',
    clothingRecommendation: generateClothingRecommendation(
      appMin != null ? Math.min(min, Math.round(appMin)) : min,
      max,
      condition,
      iconName === 'CloudRain' || iconName === 'Snowflake' || (snowfallCm ?? 0) > 0,
      { snowfallCm, precipitationProbability: precipProb != null ? Math.round(precipProb) : undefined, windMaxKmh }
    )
  };
}

interface HistoricalRecord {
  max: number;
  min: number;
  wCode: number;
  precip: number;
  snow: number;
  sunset?: string;
  sunrise?: string;
}

export function buildEstimateFromHistory(
  records: HistoricalRecord[],
  targetDate: string
): EstimatedWeatherInfo {
  const avgMax = Math.round(records.reduce((acc, r) => acc + r.max, 0) / records.length);
  const avgMin = Math.round(records.reduce((acc, r) => acc + r.min, 0) / records.length);
  // Representative weather code: the most recent record (records are ordered newest first)
  const representativeCode = records[0].wCode;
  const hadRainOrSnow = records.some((r) => r.precip > 0.5);
  const precipProbability = Math.round((records.filter((r) => r.precip > 0.2).length / records.length) * 100);
  const avgSnow = round1(records.reduce((acc, r) => acc + r.snow, 0) / records.length);
  const { condition, iconName } = interpretWeatherCode(representativeCode);

  return {
    date: targetDate,
    tempMin: avgMin,
    tempMax: avgMax,
    weatherCode: representativeCode,
    condition: `${condition} (Media climática real)`,
    iconName,
    precipitationProbability: precipProbability,
    snowfallCm: avgSnow > 0 ? avgSnow : undefined,
    sunrise: records.find((r) => r.sunrise)?.sunrise,
    sunset: records.find((r) => r.sunset)?.sunset,
    forecastAvailableFrom: addDaysToDate(targetDate, -(FORECAST_WINDOW_DAYS - 1)),
    source: 'historical_climate',
    clothingRecommendation: generateClothingRecommendation(avgMin, avgMax, condition, hadRainOrSnow, {
      snowfallCm: avgSnow,
      precipitationProbability: precipProbability
    })
  };
}

export async function fetchEstimatedWeather(
  coords: WeatherCoordinates,
  targetDate: string // YYYY-MM-DD
): Promise<EstimatedWeatherInfo> {
  const cacheKey = `est_${targetDate}_${coords.latitude.toFixed(3)}_${coords.longitude.toFixed(3)}`;
  const cached = getCacheItem<EstimatedWeatherInfo>(cacheKey, (d) =>
    d.source === 'forecast' ? CACHE_TTL_FORECAST_MS : d.source === 'historical_climate' ? CACHE_TTL_HISTORICAL_MS : 0
  );
  if (cached) {
    return cached;
  }

  // 1) Real forecast when the date is inside the 16-day window
  const diffDays = daysFromToday(targetDate);
  if (diffDays >= 0 && diffDays < FORECAST_WINDOW_DAYS) {
    try {
      const daily = await fetchForecastRange(coords);
      const result = daily ? buildEstimateFromForecast(daily, targetDate) : null;
      if (result) {
        setCacheItem(cacheKey, result);
        return result;
      }
    } catch {
      // Fall through to historical climate
    }
  }

  // 2) Real observations of the same calendar day in recent years (2024, 2023, 2022)
  const [, targetMonth, targetDay] = targetDate.split('-');
  const recentYears = [2024, 2023, 2022];

  try {
    const historicalPromises = recentYears.map(async (year) => {
      const hDate = `${year}-${targetMonth}-${targetDay}`;
      const hUrl = `https://archive-api.open-meteo.com/v1/archive?latitude=${coords.latitude}&longitude=${coords.longitude}&start_date=${hDate}&end_date=${hDate}&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum,sunrise,sunset&timezone=Asia%2FTokyo`;
      const hRes = await fetch(hUrl);
      if (!hRes.ok) return null;
      const hJson = await hRes.json();
      if (hJson.daily?.temperature_2m_max?.[0] != null) {
        return {
          max: hJson.daily.temperature_2m_max[0] as number,
          min: hJson.daily.temperature_2m_min[0] as number,
          wCode: hJson.daily.weather_code[0] as number,
          precip: (hJson.daily.precipitation_sum?.[0] as number) || 0,
          snow: (hJson.daily.snowfall_sum?.[0] as number) || 0,
          sunrise: hhmm(hJson.daily.sunrise?.[0]),
          sunset: hhmm(hJson.daily.sunset?.[0])
        } as HistoricalRecord;
      }
      return null;
    });

    const records = (await Promise.all(historicalPromises)).filter((r): r is HistoricalRecord => r !== null);

    if (records.length > 0) {
      const result = buildEstimateFromHistory(records, targetDate);
      setCacheItem(cacheKey, result);
      return result;
    }
  } catch {
    // Use realistic seasonal fallback
  }

  // 3) Seasonal fallback when offline (not cached, so the next visit tries again)
  const isHighCold = coords.locationName.includes('Takayama') || coords.locationName.includes('Kawaguchiko');
  const tempMin = isHighCold ? -3 : 2;
  const tempMax = isHighCold ? 4 : 11;
  const condition = isHighCold ? 'Frío invernal con posibles nevadas' : 'Soleado / Frío moderado de invierno';
  const iconName = isHighCold ? 'Snowflake' : 'Sun';

  return {
    date: targetDate,
    tempMin,
    tempMax,
    weatherCode: isHighCold ? 71 : 0,
    condition,
    iconName,
    precipitationProbability: isHighCold ? 35 : 15,
    source: 'fallback',
    clothingRecommendation: generateClothingRecommendation(tempMin, tempMax, condition, isHighCold)
  };
}

// Used by the "Actualizar" button
export function clearWeatherCache(coords: WeatherCoordinates, targetDate: string): void {
  const c = `${coords.latitude.toFixed(3)}_${coords.longitude.toFixed(3)}`;
  try {
    localStorage.removeItem(`${CACHE_PREFIX}curr_${c}`);
    localStorage.removeItem(`${CACHE_PREFIX}fc_${c}`);
    localStorage.removeItem(`${CACHE_PREFIX}est_${targetDate}_${c}`);
  } catch {
    // ignore
  }
}
