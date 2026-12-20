import type { Metadata } from 'next';
import CatalogGrid from '@/components/CatalogGrid';
import { getCategoriesWithImages, getNewArrivals } from '@/lib/catalog';

export const metadata: Metadata = { title: 'New Arrivals' };

export default async function NewArrivalsPage() {
  const [products, categories] = await Promise.all([getNewArrivals(48), getCategoriesWithImages()]);
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="font-display text-5xl font-semibold text-ruby">New Arrivals</h1>
      <p className="mt-2 font-sans text-sm text-espresso/80">The latest pieces added to the collection.</p>
      <div className="mt-6"><CatalogGrid products={products} categories={categories} /></div>
    </div>
  );
}
