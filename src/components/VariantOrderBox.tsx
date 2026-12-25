'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Product, SiteSettings } from '@/types';
import { formatPrice } from '@/lib/format';
import { copyText } from '@/lib/clipboard';
import { buildOrderMessage, instagramUrl, telegramUrl, whatsappUrl } from '@/lib/order';
import { canShareFiles, prepareFile, shareImageUrl, shareWithPhotos } from '@/lib/share';
import { useCart } from './CartProvider';
import { Icon } from './icons';

interface Props {
  product: Product;
  settings: SiteSettings;
  siteUrl: string;
}

export default function VariantOrderBox({ product, settings, siteUrl }: Props) {
  const { add } = useCart();
  const firstAvailable = product.colors.findIndex((c) => c.inStock);
  const [colorIdx, setColorIdx] = useState(firstAvailable >= 0 ? firstAvailable : 0);
  const [option, setOption] = useState(product.options[0] ?? '');
  const [origin, setOrigin] = useState(siteUrl);
  const [toast, setToast] = useState<string | null>(null);
  const [canShare, setCanShare] = useState(false);

  const photo = shareImageUrl(product.images[0]?.url);

  useEffect(() => {
    if (!siteUrl) setOrigin(window.location.origin);
  }, [siteUrl]);

  useEffect(() => {
    const ok = canShareFiles();
    setCanShare(ok);
    if (ok && photo) void prepareFile(photo); // download ahead so sharing works right after the tap
  }, [photo]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  const color = product.colors[colorIdx];
  const unavailable = !product.inStock && !product.madeToOrder;

  const message = useMemo(
    () =>
      buildOrderMessage({
        storeName: settings.storeName,
        title: product.title,
        sku: product.sku,
        color: color?.name ?? 'Standard',
        optionsLabel: product.optionsLabel,
        option,
        price: product.price,
        currency: product.currency,
        productUrl: `${origin}/product/${product.slug}/`,
        imageUrl: photo,
      }),
    [settings.storeName, product, color, option, origin, photo],
  );

  const waHref = settings.whatsappNumber ? whatsappUrl(settings.whatsappNumber, message) : null;
  const tgHref = settings.telegramUsername ? telegramUrl(settings.telegramUsername, message) : null;

  function orderViaInstagram() {
    if (!settings.instagramUsername) return;
    const copying = copyText(message);
    window.open(instagramUrl(settings.instagramUsername), '_blank', 'noopener');
    copying.then((ok) => setToast(ok ? 'Order details copied! Paste in Instagram DM' : 'Could not copy. Select the order summary above and copy it manually.'));
  }

  async function sendWithPhoto() {
    void copyText(message); // do not wait: waiting can make the browser block the share
    const r = await shareWithPhotos({ text: message, title: product.title, imageUrls: photo ? [photo] : [] });
    if (r.status === 'shared') setToast(r.reason === 'link-only' ? 'Shared the order with the photo link.' : 'Shared. If the text is missing, paste it: it is already copied.');
    else if (r.status === 'failed') setToast(`Could not attach the photo (${r.reason}). Use a button: the photo link is in the message.`);
  }

  const renderButtons = (compact = false) => {
    const base = `flex items-center justify-center gap-2 rounded-sm font-sans font-semibold transition-colors ${compact ? 'px-3 py-3 text-sm' : 'px-4 py-3.5 text-base'} aria-disabled:pointer-events-none aria-disabled:opacity-40`;
    const label = (t: string, keepOnWide = false) => (compact ? <span className={keepOnWide ? 'hidden min-[400px]:inline' : 'sr-only'}>{t}</span> : t);
    return (
      <div className={compact ? 'flex min-w-0 flex-1 gap-2 ' : 'grid gap-2.5 sm:grid-cols-3' }>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={unavailable}
            className={`${base} ${compact ? 'flex-[1.4]' : ''} bg-[#25D366] rounded-xl text-white hover:bg-[#1EBE5A]`}
          >
            <Icon name="whatsapp" className="h-5 w-5" />{label('WhatsApp', true)}
          </a>
        ) : null}
       
        {tgHref ? (
          <a
            href={tgHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={unavailable}
            className={`${base} flex-1 bg-[#229ED9] rounded-xl text-white hover:bg-[#1B8BBF]`}
          >
            <Icon name="telegram" className="h-5 w-5" />{label('Telegram')}
          </a>
        ) : null}

        {settings.instagramUsername ? (
          <button
            type="button"
            onClick={orderViaInstagram}
            disabled={unavailable}
            className={`${base} flex-1 rounded-xl bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] text-white hover:brightness-110 disabled:opacity-40`}
          >
            <Icon name="instagram" className="h-5 w-5" />{label('Instagram')}
          </button>
        ) : null}
      </div>
    );
  };

  return (
    <div className="min-w-0 space-y-6 bg-[#FEE5C0]">
      {product.colors.length > 0 ? (
        <fieldset>
          <legend className="font-sans text-sm font-medium">
            Color / Style: <span className="font-normal text-espresso/70">{color?.name}</span>
          </legend>
          <div className="mt-2 flex flex-wrap gap-3">
            {product.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                disabled={!c.inStock}
                onClick={() => setColorIdx(idx)}
                aria-pressed={idx === colorIdx}
                aria-label={c.inStock ? c.name : `${c.name} (out of stock)`}
                title={c.inStock ? c.name : `${c.name} — out of stock`}
                className={`relative h-10 w-10 rounded-full border transition ${
                  idx === colorIdx ? 'border-ruby ring-2 ring-ruby ring-offset-2 ring-offset-ivory' : 'border-natural hover:border-sunny'
                } ${c.inStock ? '' : 'cursor-not-allowed opacity-40'}`}
                style={{ backgroundColor: c.hex }}
              >
                {!c.inStock ? <span aria-hidden="true" className="absolute inset-0 m-auto h-px w-full rotate-45 bg-espresso" /> : null}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      {product.options.length > 0 ? (
        <fieldset>
          <legend className="font-sans text-sm font-medium">{product.optionsLabel}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.options.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOption(o)}
                aria-pressed={o === option}
                className={`rounded-sm border px-4 py-2 font-sans text-sm transition-colors ${
                  o === option ? 'border-ruby bg-ruby text-ivory' : 'border-natural bg-ivory hover:border-sunny'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}

      <button
        type="button"
        disabled={unavailable}
        onClick={() => add(product, { color: color?.name, option })}
        className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-ruby bg-ivory py-3.5 font-sans text-base font-semibold text-ruby transition-colors hover:bg-ruby hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Icon name="cart" className="h-5 w-5" />Add to Cart
      </button>

      <section aria-labelledby="order-box" className="rounded-sm border border-natural bg-[#FEE5C0]/30 backdrop-blur p-4">
        <h2 id="order-box" className="font-display text-xl font-bold">Order this item now</h2>
        <pre className="mt-3 max-w-full whitespace-pre-wrap rounded-sm bg-ivory p-3 font-sans text-xs leading-relaxed text-espresso/90 [overflow-wrap:anywhere] sm:text-sm">{message}</pre>
        <div className="mt-4 hidden md:block">{renderButtons()}</div>
        {canShare && photo ? (
          <button type="button" onClick={sendWithPhoto} disabled={unavailable} className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-sm border border-natural bg-ivory py-3 font-sans text-sm font-semibold hover:border-ruby disabled:opacity-40">
            <Icon name="photo" className="h-5 w-5" />Send with photo
          </button>
        ) : null}
        <p className="mt-3 font-sans text-xs text-espresso/70">
          {unavailable
            ? 'This piece is currently sold out. Message us to ask about restocking.'
            : 'Tap a channel. Your order details and the photo link are filled in. Instagram copies them for you to paste.'}
        </p>
      </section>

      {/* sticky mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-natural bg-[#FEE5C0]/30 px-3 py-2 backdrop-blur md:hidden" style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}>
        <div className="shrink-0 pr-1 font-sans">
          <p className="text-sm font-semibold text-ruby">{formatPrice(product.price, product.currency)}</p>
        </div>
        <button type="button" disabled={unavailable} onClick={() => add(product, { color: color?.name, option })} aria-label="Add to cart" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-ruby text-ruby disabled:opacity-40">
          <Icon name="cart" className="h-5 w-5" />
        </button>
        {renderButtons(true)}
      </div>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8">
        {toast ? (
          <p className="max-w-sm rounded-sm border border-sunny bg-ruby px-4 py-3 text-center font-sans text-sm font-medium text-ivory shadow-lg">{toast}</p>
        ) : null}
      </div>
    </div>
  );
}
