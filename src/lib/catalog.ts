import fs from 'node:fs';
import path from 'node:path';
import type { Category, Product, SiteSettings } from '@/types';
import { mockCategories, mockProducts, mockSettings } from '@/data/mockCatalog';
import { sanityClient } from '@/sanity/client';
import { CATEGORIES_QUERY, PRODUCTS_QUERY, SETTINGS_QUERY } from '@/sanity/queries';

/** Sanity is used automatically once NEXT_PUBLIC_SANITY_PROJECT_ID is set; otherwise the mock catalog. */
const USE_SANITY = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

// Production build: fetch each dataset once and fail loudly if Sanity is unreachable.
// Dev: short cache; if Sanity is unreachable, use the last good snapshot (or mock data) and warn.
const DEV = process.env.NODE_ENV !== 'production';
const CACHE_DIR = path.join(process.cwd(), '.cache');
const snapFile = (label: string) => path.join(CACHE_DIR, `${label.replace(/\W+/g, '-')}.json`);

function readSnap<T>(label: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(snapFile(label), 'utf8')) as T;
  } catch {
    return null;
  }
}
function writeSnap(label: string, value: unknown) {
  try {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
    fs.writeFileSync(snapFile(label), JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

async function withRetry<T>(label: string, fn: () => Promise<T>, tries: number): Promise<T> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      if (i < tries - 1) await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
  const cause = (last as { cause?: { code?: string; message?: string } })?.cause;
  throw new Error(
    `Could not reach Sanity while loading ${label} (${cause?.code ?? cause?.message ?? (last as Error)?.message}). ` +
      `Run "npm run check:sanity" to diagnose, and check NEXT_PUBLIC_SANITY_PROJECT_ID.`,
  );
}

const DEV_TTL = 30_000;

function memo<T>(label: string, load: () => Promise<T>, fallback: T) {
  let value: T | undefined;
  let at = 0;
  let failedUntil = 0;
  let inflight: Promise<T> | null = null;

  const refresh = (): Promise<T> => {
    if (inflight) return inflight;
    inflight = withRetry(label, load, DEV ? 1 : 2)
      .then((v) => {
        value = v;
        at = Date.now();
        failedUntil = 0;
        if (DEV && USE_SANITY) writeSnap(label, v);
        return v;
      })
      .catch((e: Error) => {
        if (!DEV) throw e; // a production build must never publish fallback data
        console.warn(`\n[sanity] OFFLINE - ${e.message}\n[sanity] Showing ${value !== undefined ? 'the last loaded' : 'the saved or DEMO'} ${label}. Retrying in 60s.\n`);
        at = Date.now();
        failedUntil = at + 60_000;
        if (value === undefined) value = readSnap<T>(label) ?? fallback;
        return value as T;
      })
      .finally(() => {
        inflight = null;
      });
    return inflight;
  };

  return (): Promise<T> => {
    if (!DEV) return value !== undefined ? Promise.resolve(value) : refresh();
    // Dev: answer instantly from memory (or the saved copy) and refresh in the background.
    if (value === undefined) {
      const snap = USE_SANITY ? readSnap<T>(label) : null;
      if (!snap) return refresh();
      value = snap;
      at = 0;
    }
    if (Date.now() - at > DEV_TTL && Date.now() > failedUntil) void refresh();
    return Promise.resolve(value as T);
  };
}

/** Drop empty/broken entries Sanity can return (e.g. a reference to an unpublished category). */
function normalizeProducts(list: Product[] | null): Product[] {
  return (list ?? []).filter(Boolean).map((p) => ({
    ...p,
    categories: (p.categories ?? []).filter((c) => c && c.slug),
    images: (p.images ?? []).filter((i) => i && i.url),
    colors: (p.colors ?? []).filter((c) => c && c.name && c.hex),
    options: (p.options ?? []).filter(Boolean),
    extraDetails: (p.extraDetails ?? []).filter((d) => d && d.label),
    description: p.description ?? '',
  }));
}

export const getProducts = memo<Product[]>('products', () =>
  USE_SANITY ? sanityClient.fetch<Product[]>(PRODUCTS_QUERY).then(normalizeProducts) : Promise.resolve(mockProducts),
  mockProducts,
);

export const getCategories = memo<Category[]>('categories', () =>
  USE_SANITY
    ? sanityClient.fetch<Category[]>(CATEGORIES_QUERY)
    : Promise.resolve(mockCategories.filter((c) => c.productCount > 0).sort((a, b) => a.sortOrder - b.sortOrder)),
  mockCategories.filter((c) => c.productCount > 0).sort((a, b) => a.sortOrder - b.sortOrder),
);

export const getSettings = memo<SiteSettings>('site settings', () =>
  USE_SANITY
    ? sanityClient.fetch<Partial<SiteSettings> | null>(SETTINGS_QUERY).then((s) => ({
        ...mockSettings,
        ...Object.fromEntries(Object.entries(s ?? {}).filter(([, v]) => v != null && v !== '' && !(Array.isArray(v) && v.length === 0))),
      }))
    : Promise.resolve(mockSettings),
  mockSettings,
);

export async function getProductBySlug(slug: string) {
  return (await getProducts()).find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProducts(limit = 8) {
  const all = await getProducts();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export async function getCategoryBySlug(slug: string) {
  return (await getCategories()).find((c) => c.slug === slug) ?? null;
}

export async function getProductsByCategory(slug: string) {
  return (await getProducts()).filter((p) => p.categories.some((c) => c.slug === slug));
}

export async function getNewArrivals(limit = 7) {
  const all = await getProducts();
  const dated = all.some((p) => p._createdAt);
  const sorted = dated
    ? [...all].sort((a, b) => (b._createdAt ?? '').localeCompare(a._createdAt ?? ''))
    : [...all].reverse();
  return sorted.slice(0, limit);
}

export async function getSaleProducts() {
  return (await getProducts()).filter((p) => p.compareAtPrice && p.compareAtPrice > p.price);
}

/** Categories where a missing cover image falls back to the first product photo in that category. */
export async function getCategoriesWithImages(): Promise<Category[]> {
  const [cats, prods] = await Promise.all([getCategories(), getProducts()]);
  return cats.map((c) => ({
    ...c,
    imageUrl: c.imageUrl || prods.find((p) => p.categories.some((pc) => pc.slug === c.slug))?.images[0]?.url || null,
  }));
}
