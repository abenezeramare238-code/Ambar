'use client';

import { useState } from 'react';
import { LogoMark } from './LogoMark';
import { TibebLattice } from './TibebDivider';
import { whatsappUrl } from '@/lib/order';

export default function NewsletterBand({ formUrl, whatsappNumber, storeName }: { formUrl?: string | null; whatsappNumber?: string; storeName: string }) {
  const [email, setEmail] = useState('');

  function onSubmit(e: React.FormEvent) {
    if (formUrl) return; // native POST to the configured form service
    e.preventDefault();
    if (!whatsappNumber || !email) return;
    const msg = `Selam ${storeName}! Please add me to your updates list. My email: ${email}`;
    window.open(whatsappUrl(whatsappNumber, msg), '_blank', 'noopener');
  }

  return (
    <section aria-labelledby="stay-connected" className="relative mx-auto mt-16 max-w-6xl overflow-hidden rounded-xl bg-ruby px-6 py-7 text-ivory md:mx-4 lg:mx-auto">
      <TibebLattice className="pointer-events-none absolute inset-y-0 right-0 h-full w-40 opacity-60 [-webkit-mask-image:linear-gradient(to_left,black,transparent)] [mask-image:linear-gradient(to_left,black,transparent)] md:w-56" />
      <div className="relative grid items-center gap-5 md:grid-cols-[1fr_1.1fr] md:pr-40">
        <div className="flex items-center gap-4">
          <LogoMark className="hidden h-14 w-14 shrink-0 sm:block" />
          <div>
            <h2 id="stay-connected" className="font-display text-3xl font-semibold">Stay Connected</h2>
            <p className="font-sans text-sm text-ivory/90">Get exclusive offers and the latest collections.</p>
          </div>
        </div>
        <form action={formUrl || undefined} method={formUrl ? 'post' : undefined} onSubmit={onSubmit} className="flex overflow-hidden rounded-md bg-ivory">
          <label className="sr-only" htmlFor="nl-email">Email address</label>
          <input id="nl-email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" className="min-w-0 flex-1 bg-ivory px-4 py-3 font-sans text-sm text-espresso outline-none" />
          <button type="submit" className="bg-sunny px-5 font-sans text-sm font-semibold text-espresso hover:brightness-95">Subscribe</button>
        </form>
      </div>
    </section>
  );
}
