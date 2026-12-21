'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { useCart } from './CartProvider';
import { Icon } from './icons';
import { copyText } from '@/lib/clipboard';
import { formatPrice, sized } from '@/lib/format';
import { buildCartMessage, instagramUrl, telegramUrl, whatsappUrl } from '@/lib/order';
import { canShareFiles, prepareFile, shareImageUrl, shareWithPhotos } from '@/lib/share';

interface Props {
  settings: { storeName: string; whatsappNumber: string; telegramUsername: string; instagramUsername: string };
}

export default function CartDrawer({ settings }: Props) {
  const { lines, count, total, currency, isOpen, close, update, remove, clear, notify } = useCart();
  const [origin, setOrigin] = useState((process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/$/, ''));
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    if (!origin) setOrigin(window.location.origin);
    setCanShare(canShareFiles());
  }, [origin]);

  const photos = useMemo(
    () => Array.from(new Set(lines.map((l) => shareImageUrl(l.image)).filter(Boolean) as string[])),
    [lines],
  );

  // download the photos ahead of time so "Send with photo" works instantly
  useEffect(() => {
    if (isOpen && canShare) photos.forEach((u) => void prepareFile(u));
  }, [isOpen, canShare, photos]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  const message = useMemo(
    () => buildCartMessage({ storeName: settings.storeName, lines: lines.map((l) => ({ ...l, image: shareImageUrl(l.image) })), origin }),
    [settings.storeName, lines, origin],
  );

  if (!isOpen) return null;

  function orderViaInstagram() {
    const copying = copyText(message);
    window.open(instagramUrl(settings.instagramUsername), '_blank', 'noopener');
    copying.then((ok) => notify(ok ? 'Order details copied! Paste in Instagram DM' : 'Could not copy the order. Please try again.'));
  }

  async function sendWithPhotos() {
    void copyText(message); // do not wait: waiting can make the browser block the share
    const r = await shareWithPhotos({ text: message, title: `${settings.storeName} order`, imageUrls: photos });
    if (r.status === 'shared') notify(r.reason === 'link-only' ? 'Shared the order with the photo links.' : 'Shared. If the text is missing, paste it: it is already copied.');
    else if (r.status === 'failed') notify(`Could not attach the photos (${r.reason}). Use a button above: the photo links are in the message.`);
  }

  const btn = 'flex items-center justify-center gap-2 rounded-md px-4 py-3 font-sans text-sm font-semibold transition-colors';
  const select = 'w-full rounded border border-natural bg-ivory px-2 py-1.5 font-sans text-xs';

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Your cart">
      <button type="button" aria-label="Close cart" onClick={close} className="absolute inset-0 bg-espresso/50" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl">
        <div className="flex items-center justify-between border-b border-natural px-5 py-4">
          <h2 className="font-display text-2xl font-bold">Your cart <span className="font-sans text-sm font-normal text-espresso/60">({count})</span></h2>
          <button type="button" onClick={close} aria-label="Close cart" className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-sunny-soft">
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center font-sans">
            <Icon name="cart" className="h-12 w-12 text-natural" />
            <p className="font-display text-2xl font-semibold">Your cart is empty</p>
            <p className="text-sm text-espresso/70">Add a few pieces, then send them all in one message.</p>
            <Link href="/shop" onClick={close} className={`${btn} mt-2 bg-ruby text-ivory hover:bg-ruby-hover`}>Browse the shop</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-natural overflow-y-auto px-5">
              {lines.map((l) => (
                <li key={l.id} className="flex gap-3 py-4">
                  <Link href={`/product/${l.slug}/`} onClick={close} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-sunny-soft">
                    {l.image ? <Image src={sized(l.image, 200)} alt="" fill unoptimized sizes="80px" className="object-cover" /> : null}
                  </Link>
                  <div className="min-w-0 flex-1 font-sans">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold leading-snug">{l.title}</p>
                        <p className="text-xs text-espresso/60">{l.sku}</p>
                      </div>
                      <button type="button" onClick={() => remove(l.id)} aria-label={`Remove ${l.title}`} className="text-espresso/50 hover:text-ruby">
                        <Icon name="trash" className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {l.colors.length > 0 ? (
                        <label className="block">
                          <span className="sr-only">Color or style</span>
                          <select className={select} value={l.color} onChange={(e) => update(l.id, { color: e.target.value })}>
                            {l.colors.map((c) => <option key={c}>{c}</option>)}
                          </select>
                        </label>
                      ) : null}
                      {l.options.length > 0 ? (
                        <label className="block">
                          <span className="sr-only">{l.optionsLabel}</span>
                          <select className={select} value={l.option} onChange={(e) => update(l.id, { option: e.target.value })}>
                            {l.options.map((o) => <option key={o}>{o}</option>)}
                          </select>
                        </label>
                      ) : null}
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded border border-natural">
                        <button type="button" onClick={() => update(l.id, { qty: l.qty - 1 })} disabled={l.qty <= 1} aria-label="Decrease quantity" className="flex h-8 w-8 items-center justify-center disabled:opacity-30"><Icon name="minus" className="h-4 w-4" /></button>
                        <span className="w-8 text-center text-sm" aria-live="polite">{l.qty}</span>
                        <button type="button" onClick={() => update(l.id, { qty: l.qty + 1 })} aria-label="Increase quantity" className="flex h-8 w-8 items-center justify-center"><Icon name="plus" className="h-4 w-4" /></button>
                      </div>
                      <p className="text-sm font-bold text-ruby">{formatPrice(l.price * l.qty, l.currency)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-natural bg-natural-light px-5 py-4 font-sans">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-espresso/70">Total</span>
                <span className="text-xl font-bold text-ruby">{formatPrice(total, currency)}</span>
              </div>
              <p className="mt-1 text-xs text-espresso/60">Your order, with photo links, goes in one message. We confirm delivery and payment in chat.</p>
              <div className="mt-3 grid gap-2">
                {settings.whatsappNumber ? (
                  <a href={whatsappUrl(settings.whatsappNumber, message)} target="_blank" rel="noopener noreferrer" className={`${btn} bg-ruby text-ivory hover:bg-ruby-hover`}><Icon name="whatsapp" className="h-5 w-5" />Order on WhatsApp</a>
                ) : null}
                <div className="grid grid-cols-2 gap-2">
                  {settings.telegramUsername ? (
                    <a href={telegramUrl(settings.telegramUsername, message)} target="_blank" rel="noopener noreferrer" className={`${btn} border border-ruby bg-ivory text-ruby hover:bg-sunny-soft`}><Icon name="telegram" className="h-5 w-5" />Telegram</a>
                  ) : null}
                  {settings.instagramUsername ? (
                    <button type="button" onClick={orderViaInstagram} className={`${btn} bg-sunny text-espresso hover:brightness-95`}><Icon name="instagram" className="h-5 w-5" />Instagram</button>
                  ) : null}
                </div>
                {canShare && photos.length > 0 ? (
                  <button type="button" onClick={sendWithPhotos} className={`${btn} border border-natural bg-ivory text-espresso hover:border-ruby`}>
                    <Icon name="photo" className="h-5 w-5" />Send with photos
                  </button>
                ) : null}
              </div>
              <button type="button" onClick={clear} className="mt-3 text-xs text-espresso/60 underline hover:text-ruby">Clear cart</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
