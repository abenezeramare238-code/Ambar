import Link from 'next/link';
import TibebDivider from '@/components/TibebDivider';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <TibebDivider size="sm" />
      <h1 className="mt-8 font-display text-5xl font-semibold">Page not found</h1>
      <p className="mt-3 font-sans text-sm text-espresso/80">This page may have moved, or the product is no longer listed.</p>
      <Link href="/shop" className="mt-6 inline-block rounded-sm bg-ruby px-6 py-3 font-sans text-sm font-semibold text-ivory hover:bg-ruby-hover">Browse the shop</Link>
    </div>
  );
}
