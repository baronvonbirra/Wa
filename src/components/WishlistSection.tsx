import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, RefreshCw } from 'lucide-react';
import { useWishlist } from '../hooks/useWishlist';
import { MAX_NAME } from '../lib/wishlistSync';

type Filter = 'todos' | 'pendientes' | 'comprados';

interface Props {
  onCounts?: (bought: number, total: number) => void;
}

export const WishlistSection: React.FC<Props> = ({ onCounts }) => {
  const { items, toggleBought, addItem, removeItem, syncError, syncing, isConfigured, refresh } = useWishlist();
  const [filter, setFilter] = useState<Filter>('todos');
  const [text, setText] = useState('');
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const bought = items.filter((i) => i.bought).length;
  const total = items.length;

  useEffect(() => {
    onCounts?.(bought, total);
  }, [bought, total, onCounts]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const visible = items.filter((i) =>
    filter === 'todos' ? true : filter === 'pendientes' ? !i.bought : i.bought
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (addItem(text)) setText('');
  };

  const askDelete = (id: string) => {
    if (confirmId === id) {
      removeItem(id);
      setConfirmId(null);
      return;
    }
    setConfirmId(id);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setConfirmId(null), 3000);
  };

  const filters: { id: Filter; label: string }[] = [
    { id: 'todos', label: `Todos (${total})` },
    { id: 'pendientes', label: `Pendientes (${total - bought})` },
    { id: 'comprados', label: `Comprados (${bought})` }
  ];

  return (
    <article className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 shadow-sm space-y-4">
      <div className="border-b border-slate-100 dark:border-slate-700 pb-3 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-black text-slate-900 dark:text-white">Wishlist de compras</h2>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {isConfigured
              ? 'Compartida entre vuestros móviles. Toca para marcar como comprado.'
              : 'Modo local: solo se guarda en este móvil hasta configurar la BD.'}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {isConfigured && (
            <button
              type="button"
              onClick={refresh}
              aria-label="Sincronizar wishlist"
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 border border-slate-200 dark:border-slate-700"
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
            </button>
          )}
          <span className="text-xs font-black bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
            {bought} / {total}
          </span>
        </div>
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <input
          type="text"
          value={text}
          maxLength={MAX_NAME}
          onChange={(e) => setText(e.target.value)}
          placeholder="Añadir algo a la lista…"
          className="flex-1 min-w-0 px-3 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-sm font-bold text-slate-800 dark:text-slate-100 outline-none focus:border-rose-500"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="Añadir"
          className="px-4 rounded-2xl bg-rose-600 text-white disabled:opacity-40 active:scale-95 transition-all"
        >
          <Plus className="w-5 h-5" />
        </button>
      </form>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-black border transition-colors ${
              filter === f.id
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-sm font-bold text-slate-400 text-center py-6">Nada por aquí.</p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-slate-700/60">
          {visible.map((item) => (
            <li key={item.id} className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => toggleBought(item.id)}
                className="flex-1 min-w-0 py-3.5 px-2 flex items-center gap-3 text-left min-h-[48px] rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-all"
              >
                {item.bought ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 shrink-0" />
                )}
                <span
                  className={`text-sm font-bold leading-snug break-words ${
                    item.bought
                      ? 'line-through text-slate-400 dark:text-slate-500'
                      : 'text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {item.name}
                </span>
              </button>
              <button
                type="button"
                onClick={() => askDelete(item.id)}
                aria-label={confirmId === item.id ? 'Confirmar borrado' : 'Borrar'}
                className={`shrink-0 min-h-[40px] px-2.5 rounded-xl text-xs font-black flex items-center gap-1 transition-colors ${
                  confirmId === item.id
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-300 dark:text-slate-600 hover:text-rose-500'
                }`}
              >
                <Trash2 className="w-4 h-4" />
                {confirmId === item.id && <span>¿Seguro?</span>}
              </button>
            </li>
          ))}
        </ul>
      )}

      {syncError && (
        <p className="text-xs font-black text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl px-3 py-2">
          ⚠️ {syncError}
        </p>
      )}
    </article>
  );
};
