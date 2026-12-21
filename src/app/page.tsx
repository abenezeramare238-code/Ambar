import Image from 'next/image';
import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import NewsletterBand from '@/components/NewsletterBand';
import ProductCard from '@/components/ProductCard';
import PromoBanner from '@/components/PromoBanner';
import TrustCard, { PerkStrip } from '@/components/TrustStrip';
import { Icon } from '@/components/icons';
import { getCategoriesWithImages, getFeaturedProducts, getNewArrivals, getProducts, getSettings } from '@/lib/catalog';
import { discountPercent, sized } from '@/lib/format';
import type { HeroSlide } from '@/types';

const defaultSlides: HeroSlide[] = [
  { eyebrow: 'New Collection', headline: 'Timeless Looks.', accentLine: 'Everyday You.', subtitle: 'Handwoven styles, premium quality and unmatched comfort.', ctaLabel: 'Shop Now', ctaHref: '/shop', secondaryCtaLabel: 'Explore Collections', secondaryCtaHref: '#categories', backgroundUrl: '/hero-bg.png' },
  { eyebrow: 'Just added', headline: 'Fresh from', accentLine: 'the Loom.', subtitle: 'New Habesha Kemis, Netela suits and jewelry.', ctaLabel: 'See New Arrivals', ctaHref: '/new-arrivals', secondaryCtaLabel: 'Shop All', secondaryCtaHref: '/shop' },
];

const tints = ['bg-tint-peach', 'bg-tint-rose', 'bg-tint-sage', 'bg-tint-blush', 'bg-tint-lilac'];

export default async function HomePage() {
  const [settings, categories, products, featured, arrivals] = await Promise.all([
    getSettings(), getCategoriesWithImages(), getProducts(), getFeaturedProducts(4), getNewArrivals(4),
  ]);
  const slides = settings.heroSlides && settings.heroSlides.length > 0 ? settings.heroSlides : defaultSlides;

  const tiles = categories.slice(0, 4);

  // Offer banner: driven by real sale prices; otherwise by the optional promo fields in Site Settings.
  const sale = products.filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);
  const maxOff = sale.reduce((m, p) => Math.max(m, discountPercent(p.price, p.compareAtPrice) ?? 0), 0);
  const promo = sale.length > 0
    ? { title: `Up To ${maxOff}% OFF`, text: 'On selected pieces', ctaLabel: 'Grab the Deal', ctaHref: '/sale', images: sale.map((p) => p.images[0]?.url).filter(Boolean) as string[] }
    : settings.promoTitle && settings.promoCtaLabel && settings.promoCtaHref
      ? { title: settings.promoTitle, text: settings.promoText, ctaLabel: settings.promoCtaLabel, ctaHref: settings.promoCtaHref, images: [] as string[] }
      : null;

  const link = 'inline-flex items-center gap-1.5 font-sans text-sm font-medium text-ruby hover:underline';

  return (
    <>
      <HeroCarousel slides={slides} storeName={settings.storeName} />
      {/* <TrustCard /> */}

      {products.length === 0 ? (
        <section className="mx-auto mt-10 max-w-2xl rounded-xl border border-dashed border-natural bg-ivory p-8 text-center font-sans">
          <h2 className="font-display text-3xl font-bold text-ruby">No products published yet</h2>
          <p className="mt-3 text-sm leading-relaxed text-espresso/80">
            The shop is connected to Sanity, but it has no published categories or products. In Sanity Studio, add a category and a product in that category, click Publish on each, then reload this page.
          </p>
        </section>
      ) : null}

      <section id="categories" aria-labelledby="cats" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 id="cats" className="font-sans text-xl font-bold">Shop by Category</h2>
          <Link href="/shop" className={link}>View All Categories <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {tiles.map((c, idx) => (
            <li key={c.slug}>
              <Link href={`/shop?category=${c.slug}`} className={`group flex items-center gap-3 rounded-xl p-3 transition-shadow hover:shadow-md ${tints[idx % tints.length]}`}>
                <span className="relative block h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-ivory/60 shadow-sm">
                  {c.imageUrl ? <Image src={sized(c.imageUrl, 200)} alt="" fill unoptimized sizes="64px" className="object-cover" /> : null}
                </span>
                <span className="min-w-0 flex-1 font-sans">
                  <span className="block text-sm font-semibold leading-snug">{c.title}</span>
                  <span className="mt-0.5 block text-xs text-espresso/70">{c.productCount} {c.productCount === 1 ? 'item' : 'items'}</span>
                  <span className="mt-2 flex h-6 w-6 items-center justify-center rounded-full border border-espresso/70 transition-colors group-hover:border-ruby group-hover:bg-ruby group-hover:text-ivory"><Icon name="arrow" className="h-3.5 w-3.5" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {arrivals.length > 0 ? (
        <section aria-labelledby="new-arrivals" className="mx-auto max-w-6xl px-4 pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 id="new-arrivals" className="font-sans text-xl font-bold">New Arrivals</h2>
            <Link href="/new-arrivals" className={link}>View All Products <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {arrivals.map((p) => <li key={p._id}><ProductCard product={p} isNew /></li>)}
          </ul>
        </section>
      ) : null}

      {promo ? <PromoBanner {...promo} /> : null}

      {featured.length > 0 ? (
        <section aria-labelledby="featured" className="mx-auto max-w-6xl px-4 pt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 id="featured" className="font-sans text-xl font-bold">Featured Products</h2>
            <Link href="/shop" className={link}>View All Products <Icon name="arrow" className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            {featured.map((p) => <li key={p._id}><ProductCard product={p} /></li>)}
          </ul>
        </section>
      ) : null}

      <PerkStrip />
      <NewsletterBand formUrl={settings.newsletterFormUrl} whatsappNumber={settings.whatsappNumber} storeName={settings.storeName} />
    </>
  );
}
