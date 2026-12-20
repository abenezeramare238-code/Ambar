'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import type { Category, Product } from '@/types';
import ProductCard from './ProductCard';
import { Icon } from './icons';
import { sized } from '@/lib/format';

const PAGE = 24;

interface Props {
  products: Product[];
  categories: Category[];
  activeSlug?: string;
  /** When given, category pills switch instantly in place (used by the shop page). */
  onSelectCategory?: (slug: string | null) => void;
}

export default function CatalogGrid({ products, categories, activeSlug, onSelectCategory }: Props) {
  const [query, setQuery] = useState('');
  const [color, setColor] = useState<string | null>(null);
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE);

  // a color from the previous category may not exist in the new one
  useEffect(() => setColor(null), [activeSlug]);

  // keep the selected pill in view on narrow screens
  useEffect(() => {
    document.querySelector('[data-pill-active="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [activeSlug]);

  const swatches = useMemo(() => {
    const m = new Map<string, string>();
    products.forEach((p) => p.colors.forEach((c) => { const k = c.hex.toLowerCase(); if (!m.has(k)) m.set(k, c.name); }));
    return Array.from(m, ([hex, name]) => ({ hex, name }));
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lo = min ? Number(min) : null;
    const hi = max ? Number(max) : null;
    return products.filter((p) => {
      if (q && !p.title.toLowerCase().includes(q) && !p.sku.toLowerCase().includes(q)) return false;
      if (color && !p.colors.some((c) => c.hex.toLowerCase() === color)) return false;
      if (lo !== null && p.price < lo) return false;
      if (hi !== null && p.price > hi) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });
  }, [products, query, color, min, max, inStockOnly]);

  useEffect(() => setVisible(PAGE), [query, color, min, max, inStockOnly, activeSlug]);

  const hasFilters = Boolean(query || color || min || max || inStockOnly);
  const reset = () => { setQuery(''); setColor(null); setMin(''); setMax(''); setInStockOnly(false); };

  const pill = (active: boolean) =>
    `inline-flex items-center gap-2 whitespace-nowrap rounded-full border py-1.5 pl-1.5 pr-4 font-sans text-sm transition-colors ${
      active ? 'border-ruby bg-ruby text-ivory' : 'border-natural bg-ivory text-espresso hover:border-sunny'
    }`;

  const allThumb = <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sunny-soft text-ruby"><Icon name="grid" className="h-4 w-4" /></span>;
  const thumb = (c: Category) => (
    <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-sunny-soft">
      {c.imageUrl ? <Image src={sized(c.imageUrl, 80)} alt="" fill unoptimized sizes="28px" className="object-cover" /> : null}
    </span>
  );

  return (
    <div>
      <div className="-mx-4 overflow-x-auto px-4">
        <ul className="flex gap-2 pb-2">
          <li>
            {onSelectCategory ? (
              <button type="button" onClick={() => onSelectCategory(null)} aria-pressed={!activeSlug} data-pill-active={!activeSlug} className={pill(!activeSlug)}>{allThumb}All</button>
            ) : (
              <Link href="/shop" className={pill(!activeSlug)}>{allThumb}All</Link>
            )}
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              {onSelectCategory ? (
                <button type="button" onClick={() => onSelectCategory(c.slug)} aria-pressed={activeSlug === c.slug} data-pill-active={activeSlug === c.slug} className={pill(activeSlug === c.slug)}>{thumb(c)}{c.title}</button>
              ) : (
                <Link href={`/shop?category=${c.slug}`} className={pill(activeSlug === c.slug)}>{thumb(c)}{c.title}</Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex gap-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Search by name or SKU</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or SKU, e.g. HBK-104"
            className="w-full rounded-sm border border-natural bg-ivory px-3 py-2.5 font-sans text-sm outline-none focus:border-ruby"
          />
        </label>
        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          className="rounded-sm border border-natural bg-ivory px-4 font-sans text-sm md:hidden"
        >
          Filters
        </button>
      </div>

      <div className={`${filtersOpen ? 'block' : 'hidden'} mt-3 space-y-4 rounded-sm border border-natural bg-ivory p-4 md:block`}>
        <div className="flex flex-wrap items-end gap-x-8 gap-y-4 font-sans text-sm">
          {swatches.length > 0 ? (
            <fieldset>
              <legend className="mb-2 font-medium">Color</legend>
              <div className="flex flex-wrap gap-2">
                {swatches.map((s) => (
                  <button
                    key={s.hex}
                    type="button"
                    title={s.name}
                    aria-label={s.name}
                    aria-pressed={color === s.hex}
                    onClick={() => setColor(color === s.hex ? null : s.hex)}
                    className={`h-7 w-7 rounded-full border ${color === s.hex ? 'border-ruby ring-2 ring-ruby ring-offset-2 ring-offset-ivory' : 'border-natural'}`}
                    style={{ backgroundColor: s.hex }}
                  />
                ))}
              </div>
            </fieldset>
          ) : null}
          <fieldset>
            <legend className="mb-2 font-medium">Price (ETB)</legend>
            <div className="flex items-center gap-2">
              <input aria-label="Minimum price" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ''))} placeholder="Min" className="w-24 rounded-sm border border-natural bg-ivory px-2 py-1.5 outline-none focus:border-ruby" />
              <span aria-hidden="true">–</span>
              <input aria-label="Maximum price" inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ''))} placeholder="Max" className="w-24 rounded-sm border border-natural bg-ivory px-2 py-1.5 outline-none focus:border-ruby" />
            </div>
          </fieldset>
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="h-4 w-4 accent-ruby" />
            In stock only
          </label>
          {hasFilters ? (
            <button type="button" onClick={reset} className="text-ruby underline underline-offset-2">Clear filters</button>
          ) : null}
        </div>
      </div>

      <p className="mt-4 font-sans text-sm text-espresso/70" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-sm border border-dashed border-natural bg-ivory p-10 text-center font-sans">
          <p className="font-display text-2xl">No pieces match these filters</p>
          <p className="mt-2 text-sm text-espresso/70">Try a different name or SKU, or widen the price range.</p>
          <button type="button" onClick={reset} className="mt-4 rounded-sm bg-ruby px-5 py-2 text-sm font-medium text-ivory hover:bg-ruby-hover">Clear filters</button>
        </div>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {filtered.slice(0, visible).map((p) => (
              <li key={p._id}><ProductCard product={p} /></li>
            ))}
          </ul>
          {visible < filtered.length ? (
            <div className="mt-8 text-center">
              <button type="button" onClick={() => setVisible((v) => v + PAGE)} className="rounded-sm border border-ruby px-6 py-2.5 font-sans text-sm font-medium text-ruby hover:bg-ruby hover:text-ivory">
                Show more ({filtered.length - visible} left)
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
