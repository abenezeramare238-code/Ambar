import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CatalogGrid from '@/components/CatalogGrid';
import TibebDivider from '@/components/TibebDivider';
import { getCategories, getCategoriesWithImages, getCategoryBySlug, getProductsByCategory } from '@/lib/catalog';

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCategories()).map((c) => ({ slug: c.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCategoryBySlug(slug);
  return { title: c?.title ?? 'Category', description: c?.description ?? undefined };
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();
  const [products, categories] = await Promise.all([getProductsByCategory(slug), getCategoriesWithImages()]);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="font-display text-5xl font-semibold">{category.title}</h1>
      {category.amharicSubtitle ? <p className="mt-1 font-amharic text-lg text-ruby">{category.amharicSubtitle}</p> : null}
      {category.description ? <p className="mt-3 max-w-xl font-sans text-sm text-espresso/80">{category.description}</p> : null}
      <TibebDivider size="sm" className="my-4 max-w-xs" />
      <CatalogGrid products={products} categories={categories} activeSlug={slug} />
    </div>
  );
}
