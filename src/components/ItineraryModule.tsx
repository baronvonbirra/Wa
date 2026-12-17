import React, { useState, useMemo } from 'react';
import { TRIP_DATA, ACCOMMODATIONS_MAP } from '../data/tripData';
import { TransportCard } from './TransportCard';
import { useTripState } from '../hooks/useTripState';
import { useGoshuinPassport } from '../hooks/useGoshuinPassport';
import { JapaneseAddressModal } from './JapaneseAddressModal';
import { CountdownWidget } from './CountdownWidget';
import { WeatherWidget } from './WeatherWidget';
import { AprenderModal } from './AprenderModal';
import { MascotsWidget } from './MascotsWidget';
import { SakuraConfetti } from './SakuraConfetti';
import { GoshuinPassportModal, FEATURED_BADGES } from './GoshuinPassportModal';
import { JapanScheduleRadarWidget } from './JapanScheduleRadarWidget';
import { isNewYearSpecialPeriod } from '../data/holidayData';
import { Accommodation, DayItinerary, Activity, LearnInfo, ActivityPractical } from '../types/itinerary';
import {
  CheckCircle2,
  Circle,
  MapPin,
  Building,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ExternalLink,
  ShoppingBag,
  UtensilsCrossed,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Award,
  Database,
  HardDrive,
  AlertTriangle,
  X,
  Clock
} from 'lucide-react';

function getActivityLearnInfo(act: Activity, dayTitle: string): LearnInfo {
  if (act.learnInfo) return act.learnInfo;

  const typeLabels: Record<string, string> = {
    transit: 'Transporte y Traslado',
    sights: 'Hito Turístico y Cultural',
    shopping: 'Zona Comercial y Compras',
    food: 'Gastronomía Local',
    theme_park: 'Parque Temático',
    culture: 'Patrimonio e Historia',
    hotel: 'Check-in & Alojamiento'
  };

  const catName = typeLabels[act.type || 'sights'] || 'Actividad Destacada';

  const pr = act.practical;
  const pills: LearnInfo['pills'] = [];
  if (pr?.hours || pr?.closed) {
    pills.push({
      label: 'Horario y cierres',
      text: [pr.hours, pr.closed].filter(Boolean).join('. ') + '.',
      type: 'general'
    });
  }
  if (pr?.note) {
    pills.push({ label: 'Dato práctico', text: pr.note, type: 'general' });
  }
  if (act.suggestedTime) {
    pills.push({
      label: 'Hora sugerida',
      text: `Está pensado para llegar hacia las ${act.suggestedTime}, dentro del orden de ${dayTitle}.`,
      type: 'general'
    });
  }
  if (pills.length === 0) {
    pills.push({
      label: 'Dato práctico',
      text: 'Pulsad el botón de mapa junto a esta tarjeta para ver cómo llegar desde donde estéis.',
      type: 'general'
    });
  }

  return {
    title: act.title,
    subtitle: `${catName} • ${dayTitle}`,
    summary: pr?.note || `Parada del día: ${act.title}.`,
    pills
  };
}

function toLocalISODate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Durante el viaje abre en el dia de hoy. Antes (o despues) del viaje se queda en la
// primera pantalla: Etapa 0 / primer dia.
function getInitialPosition(): { stageId: number; date: string } {
  const today = toLocalISODate();
  for (const stage of TRIP_DATA.stages) {
    const day = stage.days.find((d) => d.date === today);
    if (day) return { stageId: stage.stage_id, date: day.date };
  }
  const first = TRIP_DATA.stages[0];
  return { stageId: first.stage_id, date: first.days[0].date };
}

// Las URLs de Google Maps admiten origen + destino + 9 paradas intermedias como maximo,
// asi que los dias con muchas paradas se dividen en tramos que enlazan entre si.
const MAX_ROUTE_POINTS = 11;

interface RouteLeg {
  url: string;
  from: number;
  to: number;
}

function buildRouteLegs(activities: Activity[]): RouteLeg[] {
  const stops = activities.filter((a) => a.locationQuery && a.locationQuery.trim().length > 0);
  if (stops.length < 2) return [];

  const legs: RouteLeg[] = [];
  for (let start = 0; start < stops.length - 1; start += MAX_ROUTE_POINTS - 1) {
    const slice = stops.slice(start, start + MAX_ROUTE_POINTS);
    if (slice.length < 2) break;
    const params = new URLSearchParams({
      api: '1',
      origin: slice[0].locationQuery,
      destination: slice[slice.length - 1].locationQuery
    });
    const waypoints = slice.slice(1, -1).map((s) => s.locationQuery);
    if (waypoints.length > 0) params.set('waypoints', waypoints.join('|'));
    legs.push({
      url: `https://www.google.com/maps/dir/?${params.toString()}`,
      from: start + 1,
      to: start + slice.length
    });
  }
  return legs;
}

const RESERVATION_LABELS: Record<string, string> = {
  required: 'Reserva obligatoria',
  recommended: 'Reserva recomendada'
};

const PracticalInfo: React.FC<{ practical?: ActivityPractical }> = ({ practical }) => {
  if (!practical) return null;
  const { hours, closed, reservation, note, bookingUrl, warning } = practical;
  const reservationLabel = reservation ? RESERVATION_LABELS[reservation] : undefined;

  return (
    <div className="mt-1.5 space-y-1.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {hours && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            🕒 {hours}
          </span>
        )}
        {closed && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            🚫 {closed}
          </span>
        )}
        {reservationLabel && (
          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900">
            🎟️ {reservationLabel}
          </span>
        )}
        {bookingUrl && (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-black px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-900 hover:bg-rose-100"
          >
            Reservar ↗
          </a>
        )}
      </div>
      {note && <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 leading-snug">{note}</p>}
      {warning && (
        <p className="text-[11px] font-bold leading-snug px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800">
          ⚠️ {warning}
        </p>
      )}
    </div>
  );
};

export const ItineraryModule: React.FC = () => {
  const [initialPosition] = useState(getInitialPosition);
  const [activeStageId, setActiveStageId] = useState<number>(initialPosition.stageId);
  const [activeDayDate, setActiveDayDate] = useState<string>(initialPosition.date);
  const todayISO = toLocalISODate();
  const [selectedAccommodation, setSelectedAccommodation] = useState<Accommodation | null>(null);

  // Modal Learn state
  const [selectedLearnInfo, setSelectedLearnInfo] = useState<LearnInfo | null>(null);

  // Goshuin Passport hook & modal state
  const { stamps, addStamp } = useGoshuinPassport();
  const [isGoshuinModalOpen, setIsGoshuinModalOpen] = useState<boolean>(false);
  const [isRadarModalOpen, setIsRadarModalOpen] = useState<boolean>(false);
  const [isAlertBannerDismissed, setIsAlertBannerDismissed] = useState<boolean>(false);

  // Sakura confetti trigger state & mode
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [confettiMode, setConfettiMode] = useState<'normal' | 'dayCleared'>('normal');

  // Expandable cards state for Shops and Restaurants
  const [showShops, setShowShops] = useState<boolean>(true);
  const [showRestaurants, setShowRestaurants] = useState<boolean>(true);

  const { completed, toggleActivity, isActivityCompleted, syncError, isSupabaseConfigured } = useTripState();

  const currentStage = useMemo(() => {
    return TRIP_DATA.stages.find((s) => s.stage_id === activeStageId) || TRIP_DATA.stages[0];
  }, [activeStageId]);

  const currentDay: DayItinerary = useMemo(() => {
    const foundInStage = currentStage.days.find((d) => d.date === activeDayDate);
    if (foundInStage) return foundInStage;
    return currentStage.days[0];
  }, [currentStage, activeDayDate]);

  const isCurrentDayCleared = useMemo(() => {
    if (!currentDay || currentDay.activities.length === 0) return false;
    return currentDay.activities.every((act) => completed.includes(act.id));
  }, [currentDay, completed]);

  const handleToggleActivity = (actId: string) => {
    const wasCompleted = isActivityCompleted(actId);
    toggleActivity(actId);
    if (!wasCompleted) {
      const willCompleteDay = currentDay.activities.length > 0 &&
        currentDay.activities.every((act) => act.id === actId || completed.includes(act.id));

      if (willCompleteDay) {
        setConfettiMode('dayCleared');
      } else {
        setConfettiMode('normal');
      }
      setShowConfetti(true);
    }
  };

  const handleOpenLearnModal = (info: LearnInfo, stageName?: string) => {
    setSelectedLearnInfo(info);
    // Stamp Goshuin seal automatically!
    addStamp(info.title, info.subtitle, '💮', stageName || 'Japón 2026-2027');
  };

  const allDays = useMemo(() => {
    return TRIP_DATA.stages.flatMap((s) => s.days);
  }, []);

  const currentDayGlobalIndex = useMemo(() => {
    return allDays.findIndex((d) => d.date === currentDay.date);
  }, [allDays, currentDay]);

  const totalTripActivities = useMemo(() => {
    return allDays.reduce((acc, day) => acc + day.activities.length, 0);
  }, [allDays]);

  const completedTripActivities = useMemo(() => {
    return allDays.reduce((acc, day) => {
      const doneInDay = day.activities.filter((act) => completed.includes(act.id)).length;
      return acc + doneInDay;
    }, 0);
  }, [allDays, completed]);

  const totalStageActivities = useMemo(() => {
    return currentStage.days.reduce((acc, day) => acc + day.activities.length, 0);
  }, [currentStage]);

  const completedStageActivities = useMemo(() => {
    return currentStage.days.reduce((acc, day) => {
      const doneInDay = day.activities.filter((act) => completed.includes(act.id)).length;
      return acc + doneInDay;
    }, 0);
  }, [currentStage, completed]);

  const globalPercentage = Math.round((completedTripActivities / (totalTripActivities || 1)) * 100);
  const stagePercentage = Math.round((completedStageActivities / (totalStageActivities || 1)) * 100);

  const handleSelectStage = (stageId: number) => {
    setActiveStageId(stageId);
    const stageObj = TRIP_DATA.stages.find((s) => s.stage_id === stageId);
    if (stageObj && stageObj.days.length > 0) {
      setActiveDayDate(stageObj.days[0].date);
    }
  };

  const handlePrevDay = () => {
    if (currentDayGlobalIndex > 0) {
      const prevDayObj = allDays[currentDayGlobalIndex - 1];
      const parentStage = TRIP_DATA.stages.find((s) => s.days.some((d) => d.date === prevDayObj.date));
      if (parentStage) {
        setActiveStageId(parentStage.stage_id);
      }
      setActiveDayDate(prevDayObj.date);
    }
  };

  const handleNextDay = () => {
    if (currentDayGlobalIndex < allDays.length - 1) {
      const nextDayObj = allDays[currentDayGlobalIndex + 1];
      const parentStage = TRIP_DATA.stages.find((s) => s.days.some((d) => d.date === nextDayObj.date));
      if (parentStage) {
        setActiveStageId(parentStage.stage_id);
      }
      setActiveDayDate(nextDayObj.date);
    }
  };

  const currentAccommodation = ACCOMMODATIONS_MAP[currentDay.accommodationId];

  const routeLegs = useMemo(() => buildRouteLegs(currentDay.activities), [currentDay]);


  return (
    <div className="max-w-3xl mx-auto px-4 pt-4 pb-28 font-sans text-slate-800 dark:text-slate-100">
      {/* Sakura Petals & Candy Confetti Effect */}
      <SakuraConfetti trigger={showConfetti} mode={confettiMode} onComplete={() => setShowConfetti(false)} />

      {/* Dynamic Countdown / Active Trip Banner Widget */}
      <CountdownWidget />

      {/* Dynamic Contextual Alert Banner for New Year / Shogatsu (PRD Section 4) */}
      {!isAlertBannerDismissed && (isNewYearSpecialPeriod() || isNewYearSpecialPeriod(currentDay.date)) && (
        <aside
          aria-label="Aviso de Año Nuevo"
          className="bg-gradient-to-r from-amber-500 via-rose-500 to-rose-600 text-white p-4 rounded-3xl shadow-lg border border-amber-300/40 relative overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300 mb-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="p-2 rounded-2xl bg-white/20 shrink-0 text-xl backdrop-blur-xs">
                ⚠️
              </span>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-black/25 px-2 py-0.5 rounded-full">
                    Aviso Especial Shōgatsu
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-black leading-snug text-white">
                  ⚠️ Alerta de Año Nuevo: Comercios con horarios especiales. Verificad aperturas antes de desplazaros.
                </p>
                <p className="text-[11px] text-amber-100 font-medium">
                  Grandes almacenes cerrados el 1 de Enero y bancos sin servicio hasta el 3 de Enero. ¡Cajeros en Konbinis 24/7!
                </p>
                <div className="pt-1 flex items-center gap-2">
                  <button
                    onClick={() => setIsRadarModalOpen(true)}
                    className="px-3 py-1.5 rounded-xl bg-white text-rose-700 text-xs font-black hover:bg-rose-50 transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Ver Radar de Horarios</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsAlertBannerDismissed(true)}
              className="p-1 rounded-xl bg-white/20 hover:bg-white/30 text-white shrink-0 transition-colors"
              title="Cerrar aviso"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}

      {/* Travel Mascot Guides Widget */}
      <MascotsWidget />

      {/* Top Trip Summary & Progress Header */}
      <section className="bg-slate-900 text-white p-5 rounded-3xl mb-6 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇯🇵</span>
              <h1 className="text-xl font-black text-rose-400 tracking-tight">{TRIP_DATA.title}</h1>
            </div>
            <p className="text-xs font-bold text-slate-400 mt-1">
              20 Diciembre 2026 — 13 Enero 2027 • 25 Días de Aventura
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsGoshuinModalOpen(true)}
              className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black transition-all active:scale-95"
              title="Abrir Pasaporte Kawaii de Sellos Goshuin"
            >
              <Award className="w-4 h-4 text-rose-400" />
              <span>
                Goshuin (
                {
                  FEATURED_BADGES.filter((b) => b.isUnlocked(completed)).length +
                    stamps.filter(
                      (s) => !FEATURED_BADGES.some((b) => b.name.toLowerCase() === s.title.toLowerCase())
                    ).length
                }
                ) 💮
              </span>
            </button>

            <div className="bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-2xl flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-black text-amber-300">{globalPercentage}% Completado</span>
            </div>

            {isSupabaseConfigured ? (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-db-modal'))}
                className="bg-emerald-950/80 border border-emerald-500/40 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black text-emerald-300 hover:bg-emerald-900/80 transition-colors cursor-pointer"
                title="Sincronizado con Supabase BD. Haz clic para configurar."
              >
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span>BD Sincronizada</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-db-modal'))}
                className="bg-amber-950/80 border border-amber-500/40 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 text-xs font-black text-amber-300 hover:bg-amber-900/80 transition-colors cursor-pointer"
                title="Almacenamiento en LocalStorage (Sin BD configurada). Haz clic para configurar."
              >
                <HardDrive className="w-3.5 h-3.5 text-amber-400" />
                <span>Modo Local</span>
              </button>
            )}
          </div>
        </div>

        {/* Dual Progress Bars */}
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[11px] font-bold text-slate-300 mb-1">
              <span>Progreso Global del Viaje</span>
              <span>{completedTripActivities} / {totalTripActivities} actividades</span>
            </div>
            <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 h-full transition-all duration-300 rounded-full"
                style={{ width: `${globalPercentage}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[10px] font-semibold text-slate-400 mb-1">
              <span>Etapa Activa: {currentStage.name}</span>
              <span>{completedStageActivities} / {totalStageActivities} ({stagePercentage}%)</span>
            </div>
            <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-400 h-full transition-all duration-300 rounded-full"
                style={{ width: `${stagePercentage}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contextual Weather Widget */}
      {currentDay.location && currentDay.location !== 'Málaga / Vuelo' && (
        <WeatherWidget day={currentDay} accommodation={currentAccommodation} />
      )}

      {/* Main Content Area */}
        <main className="space-y-5">
          {/* Stage Selector Horizontal Scrollable Bar */}
          <nav className="flex space-x-2 overflow-x-auto pb-2 scrollbar-thin">
            {TRIP_DATA.stages.map((stage) => {
              const isSelected = stage.stage_id === activeStageId;
              return (
                <button
                  key={stage.stage_id}
                  onClick={() => handleSelectStage(stage.stage_id)}
                  className={`px-4 py-2.5 rounded-2xl whitespace-nowrap text-xs font-black transition-all flex flex-col items-start min-h-[48px] justify-center ${
                    isSelected
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-900/20'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span>{stage.subtitle}: {stage.name}</span>
                  <span className={`text-[10px] font-bold ${isSelected ? 'text-rose-200' : 'text-slate-400'}`}>
                    {stage.dateRange}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Sub-bar Horizontal Day Selector */}
          <div className="bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl flex items-center gap-1.5 overflow-x-auto scrollbar-thin border border-slate-200 dark:border-slate-700">
            {currentStage.days.map((day) => {
              const isSelectedDay = day.date === currentDay.date;
              const isShogatsuDate = isNewYearSpecialPeriod(day.date);
              const isSeijinDate = day.date === '2027-01-11';
              return (
                <button
                  key={day.date}
                  onClick={() => setActiveDayDate(day.date)}
                  className={`px-3 py-2 rounded-xl text-xs font-black whitespace-nowrap shrink-0 min-h-[44px] transition-all flex items-center gap-1.5 ${
                    isSelectedDay
                      ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs border border-slate-200 dark:border-slate-700'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span className="text-[10px] opacity-70">
                    {day.dayIndex === 0 ? 'Día 0' : `Día ${day.dayIndex}`}
                  </span>
                  <span>{day.shortDate}</span>
                  {day.date === todayISO && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-black border border-emerald-200 dark:border-emerald-800">
                      HOY
                    </span>
                  )}
                  {isShogatsuDate && (
                    <span
                      title="Período de Año Nuevo (Shōgatsu) con horarios especiales"
                      className="text-[9px] px-1 py-0.2 rounded-md bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 font-bold border border-rose-200 dark:border-rose-800"
                    >
                      🎌 Shōgatsu
                    </span>
                  )}
                  {isSeijinDate && (
                    <span
                      title="Festivo Nacional: Seijin no Hi (Mayoría de Edad)"
                      className="text-[9px] px-1 py-0.2 rounded-md bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 font-bold border border-purple-200 dark:border-purple-800"
                    >
                      🎌 Festivo
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Day Card Header & Accommodation */}
          <article className={`bg-white dark:bg-slate-800 border-2 ${isCurrentDayCleared ? 'border-pink-400 shadow-md shadow-pink-200/50 dark:shadow-none' : 'border-slate-200 dark:border-slate-700'} rounded-3xl p-5 shadow-xs space-y-4 transition-all`}>
            {/* 2.3.B Day Cleared Floating Banner */}
            {isCurrentDayCleared && (
              <div className="bg-gradient-to-r from-pink-300 via-purple-300 via-yellow-200 via-emerald-200 to-sky-300 text-slate-900 font-black text-xs px-4 py-2.5 rounded-2xl flex items-center justify-center gap-2 shadow-sm animate-bounce border-2 border-pink-400/60 text-center">
                <span>✨ ¡DÍA COMPLETADO! SUGOI! 🌟</span>
              </div>
            )}

            {/* Cabecera del Día */}
            <div className={`border-b border-slate-100 dark:border-slate-700 pb-4 ${isCurrentDayCleared ? 'bg-gradient-to-r from-pink-50/80 via-purple-50/80 to-sky-50/80 dark:from-pink-950/30 dark:to-purple-950/30 p-3 rounded-2xl border-2 border-pink-300/50' : ''}`}>
              <div className="flex items-center justify-between mb-1">
                <span className="bg-rose-100 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 font-extrabold text-[10px] uppercase px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                  {currentDay.dayIndex === 0 ? 'Etapa 0 • Día Especial' : `Día ${currentDay.dayIndex} de ${TRIP_DATA.totalDays - 1}`}
                </span>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  {currentDay.formattedDate}
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
                {currentDay.title}
              </h2>
            </div>

            {/* Transport Card (days that change city) */}
            {currentDay.transport && <TransportCard transport={currentDay.transport} />}

            {/* Day plan: how the day is organised + fallback */}
            {(currentDay.planNote || currentDay.planB) && (
              <div className="bg-sky-50/80 dark:bg-slate-850 border-2 border-sky-200/80 dark:border-sky-800/40 rounded-2xl p-4 space-y-2">
                {currentDay.planNote && (
                  <div>
                    <span className="text-[10px] font-black uppercase text-sky-800 dark:text-sky-300">Plan del día</span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-0.5">
                      {currentDay.planNote}
                    </p>
                  </div>
                )}
                {currentDay.planB && (
                  <div>
                    <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300">Plan B</span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-0.5">
                      {currentDay.planB}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Accommodation Card */}
            {currentAccommodation && (
              <div className="bg-amber-50/80 dark:bg-slate-850 border-2 border-amber-200/80 dark:border-amber-800/40 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-amber-800 dark:text-amber-300 flex items-center gap-1">
                    <Building className="w-3.5 h-3.5" />
                    Alojamiento de esta noche
                  </span>
                  <h3 className="text-sm font-black text-slate-900 dark:text-amber-100">
                    {currentAccommodation.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    {currentAccommodation.nearestStation}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedAccommodation(currentAccommodation)}
                  className="min-h-[48px] px-4 py-2 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all shrink-0"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Ver dirección en japonés</span>
                </button>
              </div>
            )}

            {/* Listado de Actividades / Puntos de Interés */}
            <div>
              <h3 className="text-xs uppercase font-black tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                <span>Ruta y Paradas ({currentDay.activities.length})</span>
                <span className="text-[10px] font-normal lowercase">Toque para marcar o aprender</span>
              </h3>

              {routeLegs.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                  {routeLegs.map((leg, idx) => (
                    <a
                      key={leg.url}
                      href={leg.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 text-sky-800 dark:text-sky-200 border border-sky-200 dark:border-sky-900 font-black text-xs flex items-center gap-1.5 active:scale-95 transition-all"
                      title="Abre la ruta en Google Maps; allí puedes cambiar el modo de transporte"
                    >
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>
                        {routeLegs.length === 1
                          ? `Ruta del día en Google Maps (${leg.to} paradas)`
                          : `Ruta Tramo ${idx + 1}: paradas ${leg.from}–${leg.to}`}
                      </span>
                    </a>
                  ))}
                </div>
              )}

                <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
                  {currentDay.activities.map((act) => {
                    const isDone = isActivityCompleted(act.id);
                    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      act.locationQuery
                    )}`;

                    return (
                      <div
                        key={act.id}
                        className="py-3 flex items-center justify-between gap-2 group hover:bg-slate-50/80 dark:hover:bg-slate-700/30 px-2 rounded-xl transition-all"
                      >
                        {/* Interactive Activity Row: Checkbox + Title */}
                        <div className="flex items-center gap-3 flex-grow min-h-[48px]">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleActivity(act.id);
                            }}
                            className="p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 active:scale-90"
                            aria-label={`Marcar ${act.title} como ${isDone ? 'pendiente' : 'completada'}`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                            ) : (
                              <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 group-hover:text-rose-500 transition-colors" />
                            )}
                          </button>

                          <div className="flex-grow min-w-0">
                          {act.suggestedTime && (
                            <span className="inline-block mb-0.5 text-[10px] font-black text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-900 rounded-md px-1.5 py-0.5">
                              ~{act.suggestedTime}
                            </span>
                          )}
                          <button
                            onClick={() => handleOpenLearnModal(getActivityLearnInfo(act, currentDay.title), currentStage.name)}
                            className="text-left w-full active:scale-98 transition-all"
                          >
                            <span
                              className={`text-sm font-black leading-snug cursor-pointer ${
                                isDone
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-800 dark:text-slate-100 hover:text-rose-600 dark:hover:text-rose-400'
                              }`}
                            >
                              {act.title}
                            </span>
                          </button>
                          <PracticalInfo practical={act.practical} />
                          </div>
                        </div>

                        {/* Actions: Learn Modal + Google Maps */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => handleOpenLearnModal(getActivityLearnInfo(act, currentDay.title), currentStage.name)}
                            className="min-h-[44px] px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/80 hover:bg-amber-100 text-amber-800 dark:text-amber-300 font-black text-xs flex items-center gap-1 border border-amber-200 dark:border-amber-900 active:scale-95 transition-all"
                            title={`Aprender sobre ${act.title}`}
                          >
                            <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span className="hidden sm:inline">¡Aprender!</span>
                          </button>

                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-950/80 text-rose-600 dark:text-rose-300 hover:bg-rose-600 hover:text-white transition-all shrink-0 border border-rose-200/60 dark:border-rose-900 active:scale-95"
                            title="Abrir mapa en Google Maps"
                            aria-label={`Abrir mapa de ${act.title}`}
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
            </div>
          </article>

          {/* Integrated Daily Block: Shops & Recommended Commercial Places */}
          {currentDay.shops && currentDay.shops.length > 0 && (
            <section className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 shadow-xs space-y-3">
              <button
                onClick={() => setShowShops((prev) => !prev)}
                className="w-full flex items-center justify-between text-left min-h-[44px]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0 border border-purple-200 dark:border-purple-900">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      Tiendas Recomendadas del Día ({currentDay.shops.length})
                    </h3>
                    <p className="text-[11px] font-bold text-slate-400">
                      Comercios y tiendas clave de la zona visitada hoy
                    </p>
                  </div>
                </div>

                {showShops ? (
                  <ChevronUp className="w-5 h-5 text-slate-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>

              {showShops && (
                <div className="divide-y divide-slate-100 dark:divide-slate-700/60 pt-2 space-y-2">
                  {currentDay.shops.map((shop) => {
                    const shopMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      shop.locationQuery
                    )}`;

                    return (
                      <div
                        key={shop.id}
                        className="pt-2 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-900 dark:text-white">
                              {shop.name}
                            </span>
                            <span className="text-[10px] font-black uppercase bg-purple-50 dark:bg-purple-950 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-900">
                              {shop.category}
                            </span>
                          </div>
                          {shop.note && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                              {shop.note}
                            </p>
                          )}
                        </div>

                        <a
                          href={shopMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-300 hover:bg-purple-600 hover:text-white transition-all shrink-0 border border-purple-200/60 dark:border-purple-900 active:scale-95"
                          title="Abrir tienda en Google Maps"
                          aria-label={`Abrir mapa de ${shop.name}`}
                        >
                          <MapPin className="w-4 h-4" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Integrated Daily Block: Restaurants & Gastronomy Points */}
          {currentDay.restaurants && currentDay.restaurants.length > 0 && (
            <section className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 shadow-xs space-y-3">
              <button
                onClick={() => setShowRestaurants((prev) => !prev)}
                className="w-full flex items-center justify-between text-left min-h-[44px]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0 border border-amber-200 dark:border-amber-900">
                    <UtensilsCrossed className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      Restaurantes & Gastronomía del Día ({currentDay.restaurants.length})
                    </h3>
                    <p className="text-[11px] font-bold text-slate-400">
                      Especialidades gastronómicas y locales recomendados de la fecha
                    </p>
                  </div>
                </div>

                {showRestaurants ? (
                  <ChevronUp className="w-5 h-5 text-slate-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>

              {showRestaurants && (
                <div className="divide-y divide-slate-100 dark:divide-slate-700/60 pt-2 space-y-2">
                  {currentDay.restaurants.map((rest) => {
                    const restMapsUrl = rest.url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      rest.locationQuery
                    )}`;

                    return (
                      <div
                        key={rest.id}
                        className="pt-2 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {rest.meal && (
                              <span className="text-[10px] font-black uppercase bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-2 py-0.5 rounded-full">
                                {rest.meal}{rest.suggestedTime ? ` ~${rest.suggestedTime}` : ''}
                              </span>
                            )}
                            <span className="text-xs font-black text-slate-900 dark:text-white">
                              {rest.top ? '⭐ ' : ''}{rest.name}
                            </span>
                            <span className="text-[10px] font-black uppercase bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-900">
                              {rest.specialty}
                            </span>
                          </div>
                          {(rest.booked || rest.reservation === 'required' || rest.reservation === 'recommended' || rest.price || rest.kidFriendly === false || rest.verify) && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              {rest.booked && (
                                <span className="text-[10px] font-black bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900">
                                  ✅ Reservado
                                </span>
                              )}
                              {!rest.booked && rest.reservation === 'required' && (
                                <span className="text-[10px] font-black bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
                                  Reserva obligatoria
                                </span>
                              )}
                              {!rest.booked && rest.reservation === 'recommended' && (
                                <span className="text-[10px] font-black bg-orange-50 dark:bg-orange-950 text-orange-700 dark:text-orange-300 px-2 py-0.5 rounded-full border border-orange-200 dark:border-orange-900">
                                  Reserva recomendada
                                </span>
                              )}
                              {rest.price && (
                                <span className="text-[10px] font-black bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                                  {rest.price} p.p.
                                </span>
                              )}
                              {rest.kidFriendly === false && (
                                <span className="text-[10px] font-black bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                                  Mejor sin niños
                                </span>
                              )}
                              {rest.verify && (
                                <span className="text-[10px] font-black bg-yellow-50 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300 px-2 py-0.5 rounded-full border border-yellow-200 dark:border-yellow-900">
                                  Confirmar horario
                                </span>
                              )}
                            </div>
                          )}
                          {rest.recommendation && (
                            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                              💡 {rest.recommendation}
                            </p>
                          )}
                          {rest.reserveHow && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold leading-relaxed">
                              🗓️ {rest.reserveHow}
                            </p>
                          )}
                        </div>

                        <a
                          href={restMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-10 h-10 flex items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300 hover:bg-amber-600 hover:text-white transition-all shrink-0 border border-amber-200/60 dark:border-amber-900 active:scale-95"
                          title="Abrir restaurante en Google Maps"
                          aria-label={`Abrir mapa de ${rest.name}`}
                        >
                          <MapPin className="w-4 h-4" />
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </main>

      {/* Sticky Bottom Day Paginator Bar */}
      <nav className="fixed bottom-16 left-0 right-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 shadow-lg">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
          <button
            onClick={handlePrevDay}
            disabled={currentDayGlobalIndex === 0}
            className="min-h-[48px] px-4 py-2 rounded-2xl font-black text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 transition-all active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Día Anterior</span>
          </button>

          <div className="text-center">
            <span className="text-[10px] font-black uppercase text-slate-400 block">
              Navegación
            </span>
            <span className="text-xs font-black text-rose-600 dark:text-rose-400">
              {currentDay.dayIndex === 0 ? 'Etapa 0' : `Día ${currentDay.dayIndex} / ${TRIP_DATA.totalDays - 1}`} ({currentDay.shortDate})
            </span>
          </div>

          <button
            onClick={handleNextDay}
            disabled={currentDayGlobalIndex === allDays.length - 1}
            className="min-h-[48px] px-4 py-2 rounded-2xl font-black text-xs bg-rose-600 text-white hover:bg-rose-700 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 transition-all active:scale-95 shadow-md shadow-rose-900/20"
          >
            <span>Día Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      {/* Interactive Aprender Modal */}
      <AprenderModal
        isOpen={Boolean(selectedLearnInfo)}
        onClose={() => setSelectedLearnInfo(null)}
        learnInfo={selectedLearnInfo}
      />

      {/* Goshuin Passport Digital Seal Booklet Modal */}
      <GoshuinPassportModal
        isOpen={isGoshuinModalOpen}
        onClose={() => setIsGoshuinModalOpen(false)}
        stamps={stamps}
        completedActivityIds={completed}
      />

      {/* Japan Schedule Radar Modal Dialog */}
      {isRadarModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-rose-500" />
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Radar Temporal de Japón: Horarios & Festivos
                </h3>
              </div>
              <button
                onClick={() => setIsRadarModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <JapanScheduleRadarWidget />
          </div>
        </div>
      )}

      {/* Japanese Address Modal */}
      <JapaneseAddressModal
        accommodation={selectedAccommodation}
        onClose={() => setSelectedAccommodation(null)}
      />

      {/* Sync Error Toast Notification */}
      {syncError && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 text-rose-300 border border-rose-500/50 px-4 py-2.5 rounded-2xl text-xs font-black shadow-2xl animate-in fade-in duration-200">
          ⚠️ {syncError}
        </div>
      )}
    </div>
  );
};
