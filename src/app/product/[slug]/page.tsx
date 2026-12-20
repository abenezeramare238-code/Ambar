import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductGallery from '@/components/ProductGallery';
import VariantOrderBox from '@/components/VariantOrderBox';
import TibebDivider from '@/components/TibebDivider';
import { getProductBySlug, getProducts, getSettings } from '@/lib/catalog';
import HeartButton from '@/components/HeartButton';
import { discountPercent, formatPrice } from '@/lib/format';
import { shareImageUrl } from '@/lib/share';

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  const description = p?.description.slice(0, 160);
  // The photo shows as a preview when the product link is pasted into WhatsApp, Telegram or Instagram.
  const photo = shareImageUrl(p?.images[0]?.url);
  return {
    title: p?.title ?? 'Product',
    description,
    openGraph: { title: p?.title, description, images: photo ? [{ url: photo, width: 1000, height: 1250 }] : undefined },
    twitter: { card: photo ? 'summary_large_image' : 'summary', images: photo ? [photo] : undefined },
  };
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([getProductBySlug(slug), getSettings()]);
  if (!product) notFound();

  const off = discountPercent(product.price, product.compareAtPrice);
  const soldOut = !product.inStock && !product.madeToOrder;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-8 md:pb-0">
      <nav aria-label="Breadcrumb" className="font-sans text-sm text-espresso/70">
        <Link href="/shop" className="hover:text-ruby">Shop</Link>
        {product.categories[0] ? (
          <>
            <span className="mx-2" aria-hidden="true">/</span>
            <Link href={`/shop?category=${product.categories[0].slug}`} className="hover:text-ruby">{product.categories[0].title}</Link>
          </>
        ) : null}
      </nav>

      <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-10">
        <ProductGallery images={product.images} title={product.title} />

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-sans text-xs font-semibold">
            <span className="border border-natural bg-ivory px-2 py-1">SKU {product.sku}</span>
            {soldOut ? (
              <span className="bg-espresso px-2 py-1 text-ivory">Sold out</span>
            ) : product.madeToOrder ? (
              <span className="bg-sunny px-2 py-1 text-espresso">Made to Order • {product.leadTime || '5–7 Days'}</span>
            ) : (
              <span className="bg-sunny-soft px-2 py-1 text-ruby">In stock</span>
            )}
            <HeartButton slug={product.slug} title={product.title} size="lg" className="ml-auto" />
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">{product.title}</h1>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3 font-sans">
            <span className="text-2xl font-semibold text-ruby">{formatPrice(product.price, product.currency)}</span>
            {product.compareAtPrice && off ? (
              <>
                <s className="text-sm text-espresso/50">{formatPrice(product.compareAtPrice, product.currency)}</s>
                <span className="bg-sunny px-2 py-0.5 text-xs font-semibold">Save {off}%</span>
              </>
            ) : null}
          </p>

          {product.description ? <p className="mt-5 max-w-prose font-sans text-base leading-relaxed text-espresso/80">{product.description}</p> : null}

          <TibebDivider size="sm" className="my-6" />

          <VariantOrderBox product={product} settings={settings} siteUrl={process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? ''} />

          {product.extraDetails.length > 0 ? (
            <section className="mt-10" aria-labelledby="craft">
              <h2 id="craft" className="font-display text-2xl font-semibold">Craftsmanship</h2>
              <dl className="mt-3 divide-y divide-natural border-y border-natural font-sans text-sm">
                {product.extraDetails.map((d) => (
                  <div key={d.label} className="grid grid-cols-[8rem_1fr] gap-3 py-2.5">
                    <dt className="font-medium text-espresso/70">{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
