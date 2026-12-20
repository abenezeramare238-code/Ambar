import type { Metadata } from 'next';
import { Suspense } from 'react';
import ShopBrowser from '@/components/ShopBrowser';
import { getCategoriesWithImages, getProducts } from '@/lib/catalog';

export const metadata: Metadata = { title: 'Shop' };

export default async function ShopPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategoriesWithImages()]);
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 pt-10">
          <h1 className="font-display text-5xl font-bold">Shop</h1>
        </div>
      }
    >
      <ShopBrowser products={products} categories={categories} />
    </Suspense>
  );
}
