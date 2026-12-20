import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types';
import { discountPercent, formatPrice, sized } from '@/lib/format';
import CartButton from './CartButton';
import HeartButton from './HeartButton';

export default function ProductCard({ product, isNew = false }: { product: Product; isNew?: boolean }) {
  const img = product.images[0];
  const soldOut = !product.inStock && !product.madeToOrder;
  const off = discountPercent(product.price, product.compareAtPrice);
  const badge = 'rounded-md px-2.5 py-1 text-ivory';

  return (
    <div className="group relative">
      <Link
        href={`/product/${product.slug}/`}
        className="block overflow-hidden rounded-xl border border-transparent bg-ivory shadow-sm transition hover:border-ruby hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-ruby"
      >
        <div className="relative aspect-[4/5] bg-sunny-soft">
          {img ? <Image src={sized(img.url, 520)} alt={img.alt || product.title} fill unoptimized sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" /> : null}
          <div className="absolute left-2 top-2 flex flex-col items-start gap-1 font-sans text-xs font-semibold">
            {product.featured ? <span className={`${badge} bg-ruby`}>Hot</span> : null}
            {isNew ? <span className={`${badge} bg-leaf`}>New</span> : null}
            {product.madeToOrder ? <span className={`${badge} bg-sunny-soft !text-ruby`}>Handmade</span> : null}
            {soldOut ? <span className={`${badge} bg-espresso`}>Sold out</span> : null}
          </div>
        </div>
        <div className="p-3">
          <h3 className="font-sans text-sm font-semibold leading-snug">{product.title}</h3>
          <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 font-sans">
            <span className="text-base font-bold text-ruby">{formatPrice(product.price, product.currency)}</span>
            {product.compareAtPrice && off ? <s className="text-xs text-espresso/50">{formatPrice(product.compareAtPrice, product.currency)}</s> : null}
          </p>
          <ul className="mt-2 flex min-h-8 items-center gap-1.5 pr-10" aria-label="Available colors">
            {product.colors.map((c) => (
              <li key={c.name} title={c.name} className="h-4 w-4 rounded-full ring-1 ring-natural" style={{ backgroundColor: c.hex, opacity: c.inStock ? 1 : 0.35 }} />
            ))}
          </ul>
        </div>
      </Link>
      <HeartButton slug={product.slug} title={product.title} className="absolute right-2 top-2 z-10" />
      <CartButton product={product} className="absolute bottom-3 right-3 z-10" />
    </div>
  );
}

export function MiniProductCard({ product }: { product: Product }) {
  const img = product.images[0];
  return (
    <Link href={`/product/${product.slug}/`} className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-ruby">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-sunny-soft">
        {img ? <Image src={sized(img.url, 320)} alt={img.alt || product.title} fill unoptimized sizes="160px" className="object-cover" /> : null}
      </div>
      <p className="mt-2 font-sans text-sm leading-snug group-hover:text-ruby">{product.title}</p>
      <p className="mt-0.5 font-sans text-sm font-bold text-ruby">{formatPrice(product.price, product.currency)}</p>
    </Link>
  );
}
