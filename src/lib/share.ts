/** Public, JPG version of a product photo (works in chat apps and share sheets). Null if not a public URL. */
export function shareImageUrl(url?: string | null): string | null {
  if (!url || !/^https?:\/\//.test(url)) return null;
  try {
    const u = new URL(url);
    if (u.hostname === 'cdn.sanity.io') {
      u.searchParams.delete('auto');
      u.searchParams.set('fm', 'jpg');
      u.searchParams.set('w', '1000');
    }
    return u.toString();
  } catch {
    return url;
  }
}

export function canShareFiles(): boolean {
  if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) return false;
  try {
    return navigator.canShare({ files: [new File([''], 't.jpg', { type: 'image/jpeg' })] });
  } catch {
    return false;
  }
}

// Photos are downloaded ahead of the tap, because browsers only allow sharing right after a tap.
const cache = new Map<string, Promise<File | null>>();
export function prepareFile(url: string): Promise<File | null> {
  let p = cache.get(url);
  if (!p) {
    p = (async () => {
      try {
        const r = await fetch(url);
        if (!r.ok) return null;
        const b = await r.blob();
        if (!/^image\/(jpeg|png|webp)$/.test(b.type)) return null;
        return new File([b], 'photo', { type: b.type });
      } catch {
        return null;
      }
    })();
    cache.set(url, p);
  }
  return p;
}

/** Opens the phone's share sheet with the product photo(s) and the order text. */
export async function shareWithPhotos(o: { text: string; title: string; imageUrls: string[] }): Promise<'shared' | 'cancelled' | 'failed'> {
  try {
    const got = (await Promise.all(o.imageUrls.slice(0, 5).map(prepareFile))).filter(Boolean) as File[];
    const files = got.map((f, i) => new File([f], `item-${i + 1}.${f.type === 'image/jpeg' ? 'jpg' : f.type.split('/')[1]}`, { type: f.type }));
    if (files.length === 0 || !navigator.canShare?.({ files })) return 'failed';
    await navigator.share({ files, text: o.text, title: o.title });
    return 'shared';
  } catch (e) {
    return (e as DOMException)?.name === 'AbortError' ? 'cancelled' : 'failed';
  }
}
