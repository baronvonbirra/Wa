import { useCallback, useEffect, useRef, useState } from 'react';
import { checkIsSupabaseConfigured, fetchWishlistRows, upsertWishlistRows } from '../lib/supabase';
import {
  WishItem,
  cleanName,
  defaultItems,
  fromRow,
  mergeRemote,
  newItemId,
  nextSortOrder,
  sanitizeItems,
  sortItems,
  toRow,
  MAX_ITEMS
} from '../lib/wishlistSync';
import { DEFAULT_WISHLIST } from '../data/wishlistData';

const STORAGE_KEY = 'wa_wishlist_v1';

function loadLocal(): WishItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return sortItems(sanitizeItems(JSON.parse(raw)));
  } catch {
    /* ignorar */
  }
  return defaultItems();
}

export function useWishlist() {
  const [items, setItems] = useState<WishItem[]>(loadLocal);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [isConfigured, setIsConfigured] = useState<boolean>(checkIsSupabaseConfigured());
  const itemsRef = useRef<WishItem[]>(items);
  const busy = useRef(false);

  const commit = useCallback((next: WishItem[]) => {
    itemsRef.current = next;
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignorar */
    }
  }, []);

  const sync = useCallback(async () => {
    const configured = checkIsSupabaseConfigured();
    setIsConfigured(configured);
    if (!configured || busy.current) return;
    busy.current = true;
    setSyncing(true);
    try {
      // 1) subir cambios locales pendientes
      const pushed = itemsRef.current.filter((i) => i.dirty);
      if (pushed.length > 0) {
        const ok = await upsertWishlistRows(pushed.map(toRow));
        if (!ok) {
          setSyncError('No se pudo guardar la wishlist en la BD. Los cambios quedan en este dispositivo.');
          return;
        }
        // limpiar dirty solo si no se ha vuelto a tocar mientras tanto
        const sentAt = new Map(pushed.map((p) => [p.id, p.updatedAt]));
        commit(
          itemsRef.current.map((i) =>
            i.dirty && sentAt.get(i.id) === i.updatedAt ? { ...i, dirty: undefined } : i
          )
        );
      }
      // 2) leer remoto
      const rows = await fetchWishlistRows();
      if (rows === null) {
        setSyncError('No se pudo leer la wishlist de la BD (¿has creado la tabla wishlist_items?).');
        return;
      }
      // 3) sembrar los elementos por defecto que falten (sin pisar nada existente)
      const remoteIds = new Set(rows.map((r) => r.id));
      const missing = itemsRef.current.filter(
        (i) => !remoteIds.has(i.id) && DEFAULT_WISHLIST.some((d) => d.id === i.id) && !i.dirty
      );
      if (missing.length > 0) {
        await upsertWishlistRows(missing.map(toRow), true);
      }
      // 4) combinar
      const merged = mergeRemote(itemsRef.current, rows.map(fromRow));
      // los locales que no existen en remoto (añadidos sin conexión) se suben
      const localOnly = merged.filter((m) => !remoteIds.has(m.id) && !DEFAULT_WISHLIST.some((d) => d.id === m.id));
      if (localOnly.length > 0) {
        const ok = await upsertWishlistRows(localOnly.map(toRow), true);
        if (!ok) {
          commit(merged.map((m) => (localOnly.some((l) => l.id === m.id) ? { ...m, dirty: true } : m)));
          setSyncError('No se pudo guardar la wishlist en la BD. Los cambios quedan en este dispositivo.');
          return;
        }
      }
      commit(merged);
      setSyncError(null);
    } finally {
      busy.current = false;
      setSyncing(false);
    }
  }, [commit]);

  useEffect(() => {
    sync();
    const onChange = () => sync();
    const onVisible = () => {
      if (document.visibilityState === 'visible') sync();
    };
    window.addEventListener('supabase-config-changed', onChange);
    window.addEventListener('online', onChange);
    window.addEventListener('focus', onChange);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('supabase-config-changed', onChange);
      window.removeEventListener('online', onChange);
      window.removeEventListener('focus', onChange);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [sync]);

  const mutate = useCallback(
    (fn: (list: WishItem[]) => WishItem[]) => {
      commit(sortItems(fn(itemsRef.current)));
      sync();
    },
    [commit, sync]
  );

  const toggleBought = useCallback(
    (id: string) =>
      mutate((list) =>
        list.map((i) =>
          i.id === id ? { ...i, bought: !i.bought, updatedAt: new Date().toISOString(), dirty: true } : i
        )
      ),
    [mutate]
  );

  const addItem = useCallback(
    (name: string): boolean => {
      const clean = cleanName(name);
      if (!clean) return false;
      if (itemsRef.current.filter((i) => !i.deleted).length >= MAX_ITEMS) return false;
      mutate((list) => [
        ...list,
        {
          id: newItemId(),
          name: clean,
          bought: false,
          deleted: false,
          sortOrder: nextSortOrder(list),
          updatedAt: new Date().toISOString(),
          dirty: true
        }
      ]);
      return true;
    },
    [mutate]
  );

  const removeItem = useCallback(
    (id: string) =>
      mutate((list) =>
        list.map((i) => (i.id === id ? { ...i, deleted: true, updatedAt: new Date().toISOString(), dirty: true } : i))
      ),
    [mutate]
  );

  return {
    items: items.filter((i) => !i.deleted),
    toggleBought,
    addItem,
    removeItem,
    syncError,
    syncing,
    isConfigured,
    refresh: sync
  };
}
