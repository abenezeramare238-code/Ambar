'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useId, useMemo, useRef, useState } from 'react';
import { Icon } from './icons';

export interface SearchItem { title: string; slug: string; sku: string }

export default function SearchBox({ items, className = '', autoFocus = false }: { items: SearchItem[]; className?: string; autoFocus?: boolean }) {
  const id = useId();
  const router = useRouter();
  const wrap = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return items.filter((i) => i.title.toLowerCase().includes(t) || i.sku.toLowerCase().includes(t)).slice(0, 6);
  }, [q, items]);

  const done = () => { setOpen(false); setQ(''); };

  return (
    <div ref={wrap} className={`relative ${className}`} onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <form
        role="search"
        onSubmit={(e) => { e.preventDefault(); if (results[0]) { router.push(`/product/${results[0].slug}/`); done(); } }}
      >
        <label htmlFor={id} className="sr-only">Search products by name or SKU</label>
        <input
          id={id}
          autoFocus={autoFocus}
          type="search"
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search for products..."
          autoComplete="off"
          className="w-full rounded-full bg-natural-light py-2.5 pl-4 pr-11 font-sans text-sm text-espresso outline-none ring-1 ring-natural focus:ring-ruby"
        />
        <button type="submit" aria-label="Search" className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso hover:text-ruby">
          <Icon name="search" className="h-5 w-5" />
        </button>
      </form>
      {open && q.trim() ? (
        <ul className="absolute left-0 right-0 z-50 mt-2 min-w-[16rem] overflow-hidden rounded-md border border-natural bg-ivory font-sans text-sm shadow-lg">
          {results.length === 0 ? (
            <li className="px-4 py-3 text-espresso/70">No matches</li>
          ) : (
            results.map((r) => (
              <li key={r.slug}>
                <Link href={`/product/${r.slug}/`} onClick={done} className="block px-4 py-2.5 hover:bg-sunny-soft">
                  <span className="block">{r.title}</span>
                  <span className="text-xs text-espresso/60">{r.sku}</span>
                </Link>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
