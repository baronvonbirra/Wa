export interface Accommodation {
  id: string;
  name: string;
  kanjiName: string;
  japaneseAddress: string;
  englishAddress: string;
  check_in: string;
  check_out: string;
  nearestStation: string;
  notes?: string;
}

export interface LearnPill {
  label: string;
  text: string;
  icon?: string;
  type?: 'historical' | 'cultural' | 'funFact' | 'geography' | 'etiquette' | 'general';
}

export interface LearnInfo {
  title: string;
  subtitle?: string;
  categoryIcon?: string;
  summary: string;
  pills: LearnPill[];
}

export interface ActivityPractical {
  hours?: string; // e.g., "10:00–22:30 (última entrada 21:20)"
  closed?: string; // e.g., "Cierra el 1 de enero"
  reservation?: 'required' | 'recommended' | 'none';
  note?: string;
  bookingUrl?: string;
  warning?: string; // conflict between the planned date and the place's schedule
}

export interface TransportSegment {
  id: string;
  mode: 'train' | 'limited-express' | 'shinkansen' | 'bus' | 'metro';
  label: string; // e.g., "Shinkansen Kodama 823"
  from: string;
  fromKanji?: string;
  fromQuery: string; // Google Maps query for the departure point
  to: string;
  toKanji?: string;
  toQuery: string; // Google Maps query for the arrival point
  depart?: string; // "08:30"
  arrive?: string; // "09:35"
  detail?: string; // car, seats, bus number...
  note?: string;
}

export interface TransportInfo {
  id: string;
  title: string; // e.g., "Takayama → Kioto"
  status: 'confirmed' | 'pending';
  passengers?: string;
  segments: TransportSegment[];
  note?: string;
}

export interface Activity {
  id: string;
  title: string;
  locationQuery: string;
  type?: 'transit' | 'hotel' | 'sights' | 'shopping' | 'food' | 'theme_park' | 'culture' | 'checkin' | 'tech_hub';
  coordinates?: [number, number];
  learnInfo?: LearnInfo;
  practical?: ActivityPractical;
  suggestedTime?: string; // suggested arrival time, e.g. "09:30"
}

export interface ShopItem {
  id: string;
  name: string;
  category: string;
  note?: string;
  locationQuery: string;
}

export interface RestaurantItem {
  id: string;
  name: string;
  specialty: string;
  recommendation?: string;
  locationQuery: string;
  url?: string;
  meal?: 'desayuno' | 'comida' | 'merienda' | 'cena';
  top?: boolean; // primera opción recomendada de esa comida
  reservation?: 'required' | 'recommended' | 'none';
  reserveHow?: string; // cómo reservar o cuánta cola esperar
  price?: string; // precio aproximado por persona, p.ej. "¥1.000-1.500"
  kidFriendly?: boolean;
  suggestedTime?: string; // hora orientativa, p.ej. "12:45"
  booked?: boolean; // reserva ya hecha
  verify?: boolean; // datos por confirmar (horario, cierre) antes de ir
}

export interface DayItinerary {
  dayIndex: number; // 1 to 24
  date: string; // YYYY-MM-DD
  formattedDate: string; // e.g., "Lunes, 21 de Diciembre de 2026"
  shortDate: string; // e.g., "21 Dic"
  title: string;
  location: string;
  accommodationId: string;
  weatherLocation?: string; // key of LOCATION_COORDINATES when the day is spent away from the hotel city (e.g., day trips)
  transport?: TransportInfo; // inter-city journey shown as a card at the top of the day
  planNote?: string; // how the day is organised (order, what can be cut)
  planB?: string; // fallback if weather or closures break the plan
  activities: Activity[];
  shops?: ShopItem[];
  restaurants?: RestaurantItem[];
}

export interface WeatherLocationInfo {
  location: string;
  temp: string;
  condition: string;
  clothingRecommendation: string;
  iconName: string;
}

export interface Stage {
  stage_id: number;
  name: string;
  subtitle: string;
  dateRange: string;
  start_date: string;
  end_date: string;
  accommodations: Accommodation[];
  days: DayItinerary[];
}

export interface TripItinerary {
  id: string;
  title: string;
  start_date: string;
  end_date: string;
  totalDays: number;
  stages: Stage[];
}
