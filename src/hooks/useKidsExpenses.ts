import { useState, useCallback, useEffect } from 'react';

export type KidId = 'lily' | 'james';

export interface KidExpense {
  id: string;
  concept: string;
  amount: number; // yen
  createdAt: string; // ISO date
}

export interface KidBudget {
  limit: number; // yen
  expenses: KidExpense[];
}

export type KidsBudgets = Record<KidId, KidBudget>;

export const KIDS_STORAGE_KEY = 'wa_kids_expenses_v1';
export const DEFAULT_LIMITS: Record<KidId, number> = { lily: 23000, james: 7000 };
export const MAX_YEN = 10_000_000;

export const defaultBudgets = (): KidsBudgets => ({
  lily: { limit: DEFAULT_LIMITS.lily, expenses: [] },
  james: { limit: DEFAULT_LIMITS.james, expenses: [] }
});

const isValidAmount = (n: unknown): n is number =>
  typeof n === 'number' && Number.isFinite(n) && n > 0 && n <= MAX_YEN;

// Reads whatever is stored and keeps only well-formed data
export function sanitizeBudgets(raw: unknown): KidsBudgets {
  const result = defaultBudgets();
  if (!raw || typeof raw !== 'object') return result;
  (['lily', 'james'] as KidId[]).forEach((kid) => {
    const entry = (raw as Record<string, unknown>)[kid] as Partial<KidBudget> | undefined;
    if (!entry || typeof entry !== 'object') return;
    if (isValidAmount(entry.limit)) result[kid].limit = Math.round(entry.limit);
    if (Array.isArray(entry.expenses)) {
      result[kid].expenses = entry.expenses
        .filter(
          (e): e is KidExpense =>
            !!e && typeof e.id === 'string' && typeof e.concept === 'string' && isValidAmount(e.amount)
        )
        .map((e) => ({
          id: e.id,
          concept: e.concept.slice(0, 60),
          amount: Math.round(e.amount),
          createdAt: typeof e.createdAt === 'string' ? e.createdAt : new Date().toISOString()
        }));
    }
  });
  return result;
}

export const totalSpent = (budget: KidBudget): number =>
  budget.expenses.reduce((sum, e) => sum + e.amount, 0);

// Parses a yen amount typed by the user; returns null if it is not a positive whole number
export function parseYen(value: string): number | null {
  const cleaned = value.replace(/[.\s¥]/g, '').replace(',', '.');
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return null;
  const rounded = Math.round(n);
  return isValidAmount(rounded) ? rounded : null;
}

const newId = (): string => `exp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export function useKidsExpenses() {
  const [budgets, setBudgets] = useState<KidsBudgets>(() => {
    try {
      const saved = localStorage.getItem(KIDS_STORAGE_KEY);
      return saved ? sanitizeBudgets(JSON.parse(saved)) : defaultBudgets();
    } catch {
      return defaultBudgets();
    }
  });

  const persist = (next: KidsBudgets) => {
    try {
      localStorage.setItem(KIDS_STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error('Error saving kids expenses to localStorage:', e);
    }
  };

  // Keep several open tabs in sync
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== KIDS_STORAGE_KEY) return;
      try {
        setBudgets(event.newValue ? sanitizeBudgets(JSON.parse(event.newValue)) : defaultBudgets());
      } catch {
        // ignore malformed data
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const update = useCallback((fn: (prev: KidsBudgets) => KidsBudgets) => {
    setBudgets((prev) => {
      const next = fn(prev);
      persist(next);
      return next;
    });
  }, []);

  const addExpense = useCallback(
    (kid: KidId, concept: string, amount: number) => {
      if (!isValidAmount(amount)) return false;
      update((prev) => ({
        ...prev,
        [kid]: {
          ...prev[kid],
          expenses: [
            { id: newId(), concept: concept.trim().slice(0, 60) || 'Gasto', amount: Math.round(amount), createdAt: new Date().toISOString() },
            ...prev[kid].expenses
          ]
        }
      }));
      return true;
    },
    [update]
  );

  const removeExpense = useCallback(
    (kid: KidId, expenseId: string) => {
      update((prev) => ({
        ...prev,
        [kid]: { ...prev[kid], expenses: prev[kid].expenses.filter((e) => e.id !== expenseId) }
      }));
    },
    [update]
  );

  const setLimit = useCallback(
    (kid: KidId, limit: number) => {
      if (!isValidAmount(limit)) return false;
      update((prev) => ({ ...prev, [kid]: { ...prev[kid], limit: Math.round(limit) } }));
      return true;
    },
    [update]
  );

  return { budgets, addExpense, removeExpense, setLimit };
}
