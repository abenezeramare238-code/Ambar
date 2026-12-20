import type { Metadata } from 'next';
import CatalogGrid from '@/components/CatalogGrid';
import { getCategoriesWithImages, getSaleProducts } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Sale' };

export default async function SalePage() {
  const [products, categories] = await Promise.all([getSaleProducts(), getCategoriesWithImages()]);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="font-display text-5xl font-semibold text-ruby">Sale</h1>
      <p className="mt-2 font-sans text-sm text-espresso/80">Pieces with a reduced price.</p>
      <div className="mt-6"><CatalogGrid products={products} categories={categories} /></div>
    </div>
  );
}
