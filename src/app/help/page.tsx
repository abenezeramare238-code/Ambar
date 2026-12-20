import type { Metadata } from 'next';
import Link from 'next/link';
import { getSettings } from '@/lib/catalog';
import { digitsOnly, stripAt } from '@/lib/format';

export const metadata: Metadata = { title: 'Help' };

// Edit this copy to match your own delivery, payment and returns policies.
export default async function HelpPage() {
  const s = await getSettings();
  const h2 = 'font-display text-3xl font-semibold text-ruby';
  const p = 'mt-2 font-sans text-sm leading-relaxed text-espresso/85';
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display text-5xl font-semibold">Help</h1>

      <section id="how-to-order" className="mt-10 scroll-mt-28">
        <h2 className={h2}>How to order</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 font-sans text-sm leading-relaxed">
          <li>Open a product and choose the color or style and size.</li>
          <li>Tap WhatsApp, Telegram, or Instagram. Your order details are filled in. On Instagram they are copied for you to paste.</li>
          <li>We confirm price, payment, and delivery with you in the chat.</li>
        </ol>
      </section>

      <section id="delivery" className="mt-10 scroll-mt-28">
        <h2 className={h2}>Delivery</h2>
        <p className={p}>{s.announcementText ? `${s.announcementText}. ` : ''}We confirm the delivery time and cost for your address when you message us.</p>
      </section>

      <section id="sizing" className="mt-10 scroll-mt-28">
        <h2 className={h2}>Sizing & custom fit</h2>
        <p className={p}>Choose Custom Measurements on tailored pieces and send your measurements in the chat. Made-to-order pieces show their lead time on the product page.</p>
      </section>

      <section id="returns" className="mt-10 scroll-mt-28">
        <h2 className={h2}>Returns</h2>
        <p className={p}>Ask us about exchanges before you order. Made-to-order and custom-measurement pieces are confirmed with you in the chat.</p>
      </section>

      <section id="contact" className="mt-10 scroll-mt-28">
        <h2 className={h2}>Contact</h2>
        <ul className="mt-3 space-y-2 font-sans text-sm">
          {s.whatsappNumber ? <li><a className="text-ruby underline" href={`https://wa.me/${digitsOnly(s.whatsappNumber)}`}>WhatsApp</a></li> : null}
          {s.telegramUsername ? <li><a className="text-ruby underline" href={`https://t.me/${stripAt(s.telegramUsername)}`}>Telegram</a></li> : null}
          {s.instagramUsername ? <li><a className="text-ruby underline" href={`https://ig.me/m/${stripAt(s.instagramUsername)}`}>Instagram</a></li> : null}
        </ul>
        <p className="mt-6"><Link href="/shop" className="font-sans text-sm font-semibold text-ruby underline">Back to the shop</Link></p>
      </section>
    </div>
  );
}
