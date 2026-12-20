export function formatPrice(value: number, currency = 'ETB'): string {
  return `${value.toLocaleString('en-US')} ${currency}`;
}

export function discountPercent(price: number, compareAt?: number | null): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export const digitsOnly = (s: string) => s.replace(/\D/g, '');
export const stripAt = (s: string) => s.replace(/^@/, '').trim();

/** Smaller version of a Sanity image (much faster to load). Other URLs are returned unchanged. */
export function sized(url: string, width: number): string {
  if (!url.includes('cdn.sanity.io')) return url;
  try {
    const u = new URL(url);
    u.searchParams.set('w', String(width));
    u.searchParams.set('fit', 'max');
    if (!u.searchParams.has('fm')) u.searchParams.set('auto', 'format');
    return u.toString();
  } catch {
    return url;
  }
}
