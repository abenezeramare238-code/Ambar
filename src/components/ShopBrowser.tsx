'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import type { Category, Product } from '@/types';
import CatalogGrid from './CatalogGrid';
import TibebDivider from './TibebDivider';

/** The shop page. /shop?category=women shows that category's products; switching categories is instant. */
export default function ShopBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
  const slug = useSearchParams().get('category');
  const active = categories.find((c) => c.slug === slug) ?? null;

  const list = useMemo(
    () => (active ? products.filter((p) => p.categories.some((c) => c.slug === active.slug)) : products),
    [products, active],
  );

  const select = (s: string | null) => {
    window.history.pushState(null, '', s ? `/shop/?category=${encodeURIComponent(s)}` : '/shop/');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="font-display text-center text-5xl font-bold">{active ? active.title : 'Shop all'}</h1>
      {active?.amharicSubtitle ? <p className="mt-1 font-amharic text-lg text-ruby">{active.amharicSubtitle}</p> : null}
      {active?.description ? <p className="mt-3 max-w-xl font-sans text-sm text-espresso/80">{active.description}</p> : null}
      <TibebDivider size="sm" className="my-4 items-center max-w-xs" />
      <CatalogGrid products={list} categories={categories} activeSlug={active?.slug} onSelectCategory={select} />
    </div>
  );
}
