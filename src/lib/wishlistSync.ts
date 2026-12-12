import { DEFAULT_WISHLIST } from '../data/wishlistData';

export interface WishItem {
  id: string;
  name: string;
  bought: boolean;
  deleted: boolean;
  sortOrder: number;
  updatedAt: string; // ISO
  dirty?: boolean; // cambio local pendiente de subir a Supabase
}

// Forma de la fila en la tabla wishlist_items
export interface WishRow {
  id: string;
  name: string;
  bought: boolean;
  deleted: boolean;
  sort_order: number;
  updated_at: string;
}

export const MAX_NAME = 60;
export const MAX_ITEMS = 300;

export const toRow = (i: WishItem): WishRow => ({
  id: i.id,
  name: i.name,
  bought: i.bought,
  deleted: i.deleted,
  sort_order: i.sortOrder,
  updated_at: i.updatedAt
});

export const fromRow = (r: WishRow): WishItem => ({
  id: String(r.id),
  name: String(r.name ?? '').slice(0, MAX_NAME),
  bought: Boolean(r.bought),
  deleted: Boolean(r.deleted),
  sortOrder: Number.isFinite(Number(r.sort_order)) ? Number(r.sort_order) : 0,
  updatedAt: typeof r.updated_at === 'string' ? r.updated_at : new Date(0).toISOString()
});

export const defaultItems = (): WishItem[] =>
  DEFAULT_WISHLIST.map((d, idx) => ({
    id: d.id,
    name: d.name,
    bought: false,
    deleted: false,
    sortOrder: (idx + 1) * 10,
    updatedAt: new Date(0).toISOString()
  }));

// Lee lo guardado y se queda solo con datos bien formados
export function sanitizeItems(raw: unknown): WishItem[] {
  if (!Array.isArray(raw)) return defaultItems();
  const seen = new Set<string>();
  const out: WishItem[] = [];
  for (const e of raw as Partial<WishItem>[]) {
    if (!e || typeof e.id !== 'string' || typeof e.name !== 'string' || seen.has(e.id)) continue;
    seen.add(e.id);
    out.push({
      id: e.id,
      name: e.name.slice(0, MAX_NAME),
      bought: Boolean(e.bought),
      deleted: Boolean(e.deleted),
      sortOrder: Number.isFinite(e.sortOrder) ? Number(e.sortOrder) : 0,
      updatedAt: typeof e.updatedAt === 'string' ? e.updatedAt : new Date(0).toISOString(),
      dirty: e.dirty ? true : undefined
    });
  }
  return out.slice(0, MAX_ITEMS);
}

export const sortItems = (items: WishItem[]): WishItem[] =>
  [...items].sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, 'es'));

// Combina lo que hay en Supabase con lo local.
// - Si el elemento local tiene cambios pendientes (dirty), gana lo local.
// - Si no, gana Supabase.
// - Lo que solo existe en local se conserva (se subirá después).
export function mergeRemote(local: WishItem[], remote: WishItem[]): WishItem[] {
  const byId = new Map<string, WishItem>();
  remote.forEach((r) => byId.set(r.id, { ...r, dirty: undefined }));
  local.forEach((l) => {
    const r = byId.get(l.id);
    if (!r) {
      byId.set(l.id, l);
    } else if (l.dirty) {
      byId.set(l.id, l);
    }
  });
  return sortItems(Array.from(byId.values()));
}

export const nextSortOrder = (items: WishItem[]): number =>
  items.reduce((max, i) => Math.max(max, i.sortOrder), 0) + 10;

export const newItemId = (): string =>
  `wish-u-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const cleanName = (value: string): string => value.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
