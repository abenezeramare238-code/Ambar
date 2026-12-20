// Save this file as: src/app/categories/page.tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/icons';
import { getCategoriesWithImages } from '@/lib/catalog';
import { sized } from '@/lib/format';

export const metadata: Metadata = { title: 'All Categories' };

const tints = ['bg-tint-peach', 'bg-tint-rose', 'bg-tint-sage', 'bg-tint-blush', 'bg-tint-lilac'];

export default async function CategoriesPage() {
  const categories = await getCategoriesWithImages();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10">
      <h1 className="font-display text-5xl font-bold">All <span className="text-ruby">Categories</span></h1>
      <p className="mt-2 font-sans text-sm text-espresso/75">Pick a category to see every piece in it.</p>

      <ul className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, idx) => (
          <li key={c.slug}>
            <Link href={`/shop?category=${c.slug}`} className={`group flex items-center gap-3 rounded-xl p-3 transition-shadow hover:shadow-md ${tints[idx % tints.length]}`}>
              <span className="relative block h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-ivory/60 shadow-sm">
                {c.imageUrl ? <Image src={sized(c.imageUrl, 200)} alt="" fill unoptimized sizes="64px" className="object-cover" /> : null}
              </span>
              <span className="min-w-0 flex-1 font-sans">
                <span className="block text-sm font-semibold leading-snug">{c.title}</span>
                {c.amharicSubtitle ? <span className="block font-amharic text-xs text-ruby">{c.amharicSubtitle}</span> : null}
                <span className="mt-0.5 block text-xs text-espresso/70">{c.productCount} {c.productCount === 1 ? 'item' : 'items'}</span>
                <span className="mt-2 flex h-6 w-6 items-center justify-center rounded-full border border-espresso/70 transition-colors group-hover:border-ruby group-hover:bg-ruby group-hover:text-ivory">
                  <Icon name="arrow" className="h-3.5 w-3.5" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
