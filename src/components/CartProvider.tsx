'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from '@/types';

export interface CartLine {
  id: string;
  slug: string;
  title: string;
  sku: string;
  price: number;
  currency: string;
  image?: string;
  color: string;
  option: string;
  colors: string[];
  options: string[];
  optionsLabel: string;
  qty: number;
}

interface Ctx {
  lines: CartLine[];
  count: number;
  total: number;
  currency: string;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (p: Product, o?: { color?: string; option?: string; qty?: number }) => void;
  update: (id: string, patch: Partial<Pick<CartLine, 'color' | 'option' | 'qty'>>) => void;
  remove: (id: string) => void;
  clear: () => void;
  notify: (msg: string) => void;
}

const noop = () => {};
const CartContext = createContext<Ctx>({
  lines: [], count: 0, total: 0, currency: 'ETB', isOpen: false,
  open: noop, close: noop, add: noop, update: noop, remove: noop, clear: noop, notify: noop,
});
export const useCart = () => useContext(CartContext);

const KEY = 'cart:v1';

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (Array.isArray(raw)) setLines(raw.filter((l) => l && l.id && l.slug && l.qty > 0));
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, loaded]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback<Ctx['add']>((p, o = {}) => {
    const colors = p.colors.filter((c) => c.inStock).map((c) => c.name);
    const color = o.color ?? colors[0] ?? '';
    const option = o.option ?? p.options[0] ?? '';
    const qty = o.qty ?? 1;
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === p.slug && l.color === color && l.option === option);
      if (i >= 0) return prev.map((l, idx) => (idx === i ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      return [
        ...prev,
        {
          id: `${p.slug}|${Date.now()}|${Math.random().toString(36).slice(2, 6)}`,
          slug: p.slug, title: p.title, sku: p.sku, price: p.price, currency: p.currency,
          image: p.images[0]?.url, color, option, colors, options: p.options, optionsLabel: p.optionsLabel, qty,
        },
      ];
    });
    setToast(`Added to cart: ${p.title}`);
  }, []);

  const update = useCallback<Ctx['update']>((id, patch) => {
    setLines((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...patch, qty: Math.max(1, Math.min(99, patch.qty ?? l.qty)) } : l)),
    );
  }, []);
  const remove = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clear = useCallback(() => setLines([]), []);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
      currency: lines[0]?.currency ?? 'ETB',
      isOpen, open, close, add, update, remove, clear, notify: setToast,
    }),
    [lines, isOpen, open, close, add, update, remove, clear],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
        {toast ? (
          <div className="pointer-events-auto flex max-w-sm items-center gap-3 rounded-lg bg-espresso px-4 py-3 font-sans text-sm text-ivory shadow-lg">
            <span>{toast}</span>
            {toast.startsWith('Added') ? (
              <button type="button" onClick={() => { setToast(null); setOpen(true); }} className="shrink-0 font-semibold text-sunny underline">View cart</button>
            ) : null}
          </div>
        ) : null}
      </div>
    </CartContext.Provider>
  );
}
