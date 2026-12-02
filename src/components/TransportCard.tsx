import React from 'react';
import { Train, Bus, Navigation, MapPin, CheckCircle2, AlertTriangle, ArrowRight, Clock } from 'lucide-react';
import { TransportInfo, TransportSegment } from '../types/itinerary';

interface TransportCardProps {
  transport: TransportInfo;
}

const MODE_LABELS: Record<TransportSegment['mode'], string> = {
  train: 'Tren',
  'limited-express': 'Expreso limitado',
  shinkansen: 'Shinkansen',
  bus: 'Autobús',
  metro: 'Metro'
};

export const mapsPlaceUrl = (query: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

// Transit directions between two places; Google Maps lets the user change the mode afterwards.
export const mapsRouteUrl = (fromQuery: string, toQuery: string): string =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(fromQuery)}&destination=${encodeURIComponent(
    toQuery
  )}&travelmode=transit`;

const SegmentIcon: React.FC<{ mode: TransportSegment['mode'] }> = ({ mode }) =>
  mode === 'bus' ? <Bus className="w-4 h-4" /> : <Train className="w-4 h-4" />;

export const TransportCard: React.FC<TransportCardProps> = ({ transport }) => {
  const isConfirmed = transport.status === 'confirmed';

  return (
    <div className="bg-indigo-50/80 dark:bg-slate-900/60 border-2 border-indigo-200/80 dark:border-indigo-800/40 rounded-2xl p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1 min-w-0">
          <span className="text-[10px] font-black uppercase text-indigo-800 dark:text-indigo-300 flex items-center gap-1">
            <Train className="w-3.5 h-3.5" />
            Trayecto de hoy
          </span>
          <h3 className="text-sm font-black text-slate-900 dark:text-indigo-100">{transport.title}</h3>
          {transport.passengers && (
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">{transport.passengers}</p>
          )}
        </div>
        <span
          className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-1 rounded-full border ${
            isConfirmed
              ? 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800'
              : 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800'
          }`}
        >
          {isConfirmed ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
          {isConfirmed ? 'Reserva confirmada' : 'Pendiente de reservar'}
        </span>
      </div>

      <ol className="space-y-3">
        {transport.segments.map((s) => (
          <li
            key={s.id}
            className="bg-white dark:bg-slate-800 border border-indigo-100 dark:border-slate-700 rounded-xl p-3 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5 min-w-0">
                <span className="text-indigo-600 dark:text-indigo-300 shrink-0">
                  <SegmentIcon mode={s.mode} />
                </span>
                <span className="truncate">{s.label}</span>
              </span>
              <span className="text-[10px] font-bold uppercase text-slate-400 shrink-0">{MODE_LABELS[s.mode]}</span>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <div className="min-w-0">
                {s.depart && (
                  <span className="font-mono font-black text-slate-900 dark:text-white flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {s.depart}
                  </span>
                )}
                <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">{s.from}</span>
                {s.fromKanji && <span className="block text-[11px] text-slate-400">{s.fromKanji}</span>}
              </div>
              <ArrowRight className="w-4 h-4 text-indigo-400 shrink-0" />
              <div className="min-w-0">
                {s.arrive && (
                  <span className="font-mono font-black text-slate-900 dark:text-white flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {s.arrive}
                  </span>
                )}
                <span className="block text-xs font-bold text-slate-700 dark:text-slate-200">{s.to}</span>
                {s.toKanji && <span className="block text-[11px] text-slate-400">{s.toKanji}</span>}
              </div>
            </div>

            {!s.depart && !s.arrive && (
              <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300">Horario por confirmar</p>
            )}
            {s.detail && <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">{s.detail}</p>}
            {s.note && <p className="text-xs text-slate-500 dark:text-slate-400">{s.note}</p>}

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={mapsPlaceUrl(s.fromQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-900 font-black text-xs flex items-center gap-1.5 active:scale-95 transition-all"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Estación de salida</span>
              </a>
              <a
                href={mapsRouteUrl(s.fromQuery, s.toQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 text-sky-800 dark:text-sky-200 border border-sky-200 dark:border-sky-900 font-black text-xs flex items-center gap-1.5 active:scale-95 transition-all"
              >
                <Navigation className="w-4 h-4 shrink-0" />
                <span>Ruta en Google Maps</span>
              </a>
            </div>
          </li>
        ))}
      </ol>

      {transport.note && (
        <p className="text-xs text-slate-600 dark:text-slate-300 font-medium bg-white/70 dark:bg-slate-800/60 border border-indigo-100 dark:border-slate-700 rounded-xl px-3 py-2">
          {transport.note}
        </p>
      )}
    </div>
  );
};
