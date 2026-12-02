import React, { useState } from 'react';
import { PiggyBank, Pencil, Trash2, Plus, Check, X } from 'lucide-react';
import { useKidsExpenses, KidId, KidBudget, parseYen, totalSpent } from '../hooks/useKidsExpenses';

const KIDS: { id: KidId; name: string; emoji: string; accent: string; bar: string }[] = [
  { id: 'lily', name: 'Lily', emoji: '🌸', accent: 'text-rose-600 dark:text-rose-300', bar: 'bg-rose-500' },
  { id: 'james', name: 'James', emoji: '⭐', accent: 'text-sky-600 dark:text-sky-300', bar: 'bg-sky-500' }
];

const QUICK_AMOUNTS = [100, 300, 500, 1000];

export const formatYen = (n: number): string => `¥${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

const formatWhen = (iso: string): string => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
};

interface KidCardProps {
  kid: (typeof KIDS)[number];
  budget: KidBudget;
  exchangeRate: number;
  onAdd: (concept: string, amount: number) => boolean;
  onRemove: (expenseId: string) => void;
  onSetLimit: (limit: number) => boolean;
}

const KidCard: React.FC<KidCardProps> = ({ kid, budget, exchangeRate, onAdd, onRemove, onSetLimit }) => {
  const [concept, setConcept] = useState('');
  const [amountText, setAmountText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [editingLimit, setEditingLimit] = useState(false);
  const [limitText, setLimitText] = useState('');
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  const spent = totalSpent(budget);
  const remaining = budget.limit - spent;
  const pct = Math.min(100, Math.round((spent / budget.limit) * 100));
  const over = remaining < 0;
  const reached = remaining === 0;
  const almost = !over && !reached && pct >= 80;

  const barColor = over || reached ? 'bg-rose-500' : almost ? 'bg-amber-500' : kid.bar;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseYen(amountText);
    if (amount == null) {
      setError('Escribe un importe en yenes mayor que 0.');
      return;
    }
    onAdd(concept, amount);
    setConcept('');
    setAmountText('');
    setError(null);
  };

  const saveLimit = () => {
    const value = parseYen(limitText);
    if (value == null) {
      setError('El tope debe ser un importe en yenes mayor que 0.');
      return;
    }
    onSetLimit(value);
    setEditingLimit(false);
    setError(null);
  };

  return (
    <article className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 shadow-sm space-y-4">
      <div className="flex items-start justify-between gap-2">
        <h2 className={`text-lg font-black flex items-center gap-2 ${kid.accent}`}>
          <span>{kid.emoji}</span>
          {kid.name}
        </h2>
        {!editingLimit ? (
          <button
            type="button"
            onClick={() => {
              setLimitText(String(budget.limit));
              setEditingLimit(true);
              setError(null);
            }}
            className="min-h-[44px] px-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-black text-slate-600 dark:text-slate-300 flex items-center gap-1.5 active:scale-95"
            aria-label={`Cambiar el tope de ${kid.name}`}
          >
            <Pencil className="w-3.5 h-3.5" />
            Tope {formatYen(budget.limit)}
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              inputMode="numeric"
              value={limitText}
              onChange={(e) => setLimitText(e.target.value)}
              className="w-24 min-h-[44px] px-2 text-right bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl font-black text-sm"
              aria-label={`Nuevo tope de ${kid.name} en yenes`}
            />
            <button
              type="button"
              onClick={saveLimit}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-emerald-500 text-white flex items-center justify-center active:scale-95"
              aria-label="Guardar tope"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingLimit(false);
                setError(null);
              }}
              className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center active:scale-95"
              aria-label="Cancelar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-end justify-between gap-2">
          <div>
            <span className="text-3xl font-black text-slate-900 dark:text-white">{formatYen(spent)}</span>
            <span className="text-xs font-bold text-slate-400"> de {formatYen(budget.limit)}</span>
          </div>
          <span className="text-[11px] font-bold text-slate-400">≈ €{(spent / exchangeRate).toFixed(2)}</span>
        </div>
        <div
          className="w-full bg-slate-100 dark:bg-slate-900 h-3 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Gastado por ${kid.name}`}
        >
          <div className={`${barColor} h-full rounded-full transition-all duration-300`} style={{ width: `${pct}%` }} />
        </div>
        <p
          className={`text-xs font-black ${
            over || reached
              ? 'text-rose-600 dark:text-rose-400'
              : almost
              ? 'text-amber-600 dark:text-amber-400'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {over
            ? `¡Tope superado! Se ha pasado ${formatYen(-remaining)}.`
            : reached
            ? '¡Tope alcanzado! Ya no queda nada.'
            : almost
            ? `Casi en el tope: quedan ${formatYen(remaining)}.`
            : `Quedan ${formatYen(remaining)} (${100 - pct}%).`}
        </p>
      </div>

      <form onSubmit={submit} className="space-y-2">
        <div className="grid grid-cols-[1fr_7rem] gap-2">
          <input
            type="text"
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            maxLength={60}
            placeholder="¿En qué? (opcional)"
            className="min-h-[48px] px-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold"
            aria-label={`En qué ha gastado ${kid.name}`}
          />
          <input
            type="text"
            inputMode="numeric"
            value={amountText}
            onChange={(e) => setAmountText(e.target.value)}
            placeholder="¥"
            className="min-h-[48px] px-3 text-right bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-black"
            aria-label={`Importe en yenes de ${kid.name}`}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {QUICK_AMOUNTS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setAmountText(String(q))}
              className="min-h-[44px] px-3 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-black text-slate-700 dark:text-slate-200 active:scale-95"
            >
              {formatYen(q)}
            </button>
          ))}
          <button
            type="submit"
            className="min-h-[44px] flex-1 min-w-[8rem] px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs flex items-center justify-center gap-1.5 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Añadir gasto
          </button>
        </div>
        {error && <p className="text-xs font-black text-rose-600 dark:text-rose-400">{error}</p>}
      </form>

      <div>
        <span className="text-[11px] font-black uppercase text-slate-400 block mb-1">
          Gastos ({budget.expenses.length})
        </span>
        {budget.expenses.length === 0 ? (
          <p className="text-xs text-slate-400 font-medium py-2">Todavía no hay gastos apuntados.</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-700/60">
            {budget.expenses.map((e) => (
              <li key={e.id} className="py-2.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100 block truncate">{e.concept}</span>
                  <span className="text-[11px] text-slate-400 font-medium">{formatWhen(e.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm font-black text-slate-900 dark:text-white">{formatYen(e.amount)}</span>
                  {confirmingId === e.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          onRemove(e.id);
                          setConfirmingId(null);
                        }}
                        className="min-h-[44px] px-3 rounded-xl bg-rose-600 text-white text-xs font-black active:scale-95"
                      >
                        ¿Borrar?
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingId(null)}
                        className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center active:scale-95"
                        aria-label="Cancelar"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmingId(e.id)}
                      className="min-h-[44px] min-w-[44px] rounded-xl text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center active:scale-95"
                      aria-label={`Borrar el gasto ${e.concept}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

interface KidsExpensesModuleProps {
  exchangeRate?: number;
}

export const KidsExpensesModule: React.FC<KidsExpensesModuleProps> = ({ exchangeRate = 160 }) => {
  const { budgets, addExpense, removeExpense, setLimit } = useKidsExpenses();
  const rate = exchangeRate > 0 ? exchangeRate : 160;
  const grandTotal = totalSpent(budgets.lily) + totalSpent(budgets.james);

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-black uppercase text-slate-400 tracking-wider flex items-center gap-2">
            <PiggyBank className="w-4 h-4 text-rose-500" />
            Gastos de los niños
          </h2>
          <span className="text-xs font-black text-slate-700 dark:text-slate-200">
            Total {formatYen(grandTotal)} <span className="text-slate-400 font-bold">≈ €{(grandTotal / rate).toFixed(2)}</span>
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          Apunta cada compra de Lily y James. La barra se pone roja al llegar al tope, que puedes cambiar con el lápiz.
          Los datos se guardan en este móvil; cada dispositivo lleva su propia cuenta.
        </p>
      </section>

      {KIDS.map((kid) => (
        <KidCard
          key={kid.id}
          kid={kid}
          budget={budgets[kid.id]}
          exchangeRate={rate}
          onAdd={(concept, amount) => addExpense(kid.id, concept, amount)}
          onRemove={(id) => removeExpense(kid.id, id)}
          onSetLimit={(limit) => setLimit(kid.id, limit)}
        />
      ))}
    </div>
  );
};
