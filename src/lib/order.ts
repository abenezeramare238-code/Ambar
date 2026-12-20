import { digitsOnly, formatPrice, stripAt } from './format';

export interface OrderInput {
  storeName: string;
  title: string;
  sku: string;
  color: string;
  optionsLabel: string;
  option: string;
  price: number;
  currency: string;
  productUrl: string;
  imageUrl?: string | null;
}

export function buildOrderMessage(o: OrderInput): string {
  const lines = [
    `Selam ${o.storeName}! I would like to order:`,
    `• Item: ${o.title} (SKU: ${o.sku})`,
    `• Color/Style: ${o.color}`,
  ];
  if (o.option) lines.push(`• ${o.optionsLabel}: ${o.option}`);
  lines.push(`• Price: ${formatPrice(o.price, o.currency)}`);
  if (/custom/i.test(o.option)) lines.push('• Note: I will send my measurements.');
  // The photo link comes first so WhatsApp and Telegram show it as a picture under the text.
  if (o.imageUrl) lines.push('', o.imageUrl);
  lines.push('', `Product link: ${o.productUrl}`);
  return lines.join('\n');
}

export const whatsappUrl = (num: string, msg: string) =>
  `https://wa.me/${digitsOnly(num)}?text=${encodeURIComponent(msg)}`;

export const telegramUrl = (user: string, msg: string) =>
  `https://t.me/${stripAt(user)}?text=${encodeURIComponent(msg)}`;

export const instagramUrl = (user: string) => `https://ig.me/m/${stripAt(user)}`;

interface CartLineInput {
  slug: string; title: string; sku: string; price: number; currency: string;
  color: string; option: string; optionsLabel: string; qty: number; image?: string | null;
}

export function buildCartMessage(o: { storeName: string; lines: CartLineInput[]; origin: string }): string {
  const out = [`Selam ${o.storeName}! I would like to order:`];
  o.lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.title} (SKU: ${l.sku})`);
    if (l.color) out.push(`   • Color/Style: ${l.color}`);
    if (l.option) out.push(`   • ${l.optionsLabel}: ${l.option}`);
    out.push(`   • Qty: ${l.qty} × ${formatPrice(l.price, l.currency)}`);
    if (/custom/i.test(l.option)) out.push('   • Note: I will send my measurements.');
  });
  const total = o.lines.reduce((n, l) => n + l.qty * l.price, 0);
  out.push('', `Total: ${formatPrice(total, o.lines[0]?.currency ?? 'ETB')}`);

  // Photos first (the first link becomes the picture preview), then the product pages.
  const photos = o.lines.map((l, i) => (l.image ? `${i + 1}) ${l.image}` : null)).filter(Boolean) as string[];
  if (photos.length) out.push('', 'Photos:', ...photos);
  out.push('', 'Product links:', ...o.lines.map((l, i) => `${i + 1}) ${o.origin}/product/${l.slug}/`));
  return out.join('\n');
}
