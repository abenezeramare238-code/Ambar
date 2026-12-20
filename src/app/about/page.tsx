import type { Metadata } from 'next';
import Link from 'next/link';
import { getSettings } from '@/lib/catalog';

export const metadata: Metadata = { title: 'About Us' };

// Edit this copy (or move it to Sanity later) to tell your own story.
export default async function AboutPage() {
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <h1 className="font-display text-5xl font-bold">About <span className="text-ruby">{s.storeName}</span></h1>
      <p className="mt-2 font-display text-xl italic text-espresso/70">{s.tagline}</p>
      {s.footerNote ? <p className="mt-6 font-sans text-base leading-relaxed text-espresso/85">{s.footerNote}</p> : null}
      <p className="mt-4 font-sans text-base leading-relaxed text-espresso/85">
        We make and sell Ethiopian cultural fashion, jewelry and natural cosmetics. Many pieces are made to order, so you can choose your color, style and fit.
      </p>
      <p className="mt-8"><Link href="/shop" className="rounded-lg bg-ruby px-6 py-3 font-sans text-sm font-semibold text-ivory hover:bg-ruby-hover">Shop the collection</Link></p>
    </div>
  );
}
