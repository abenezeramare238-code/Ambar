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
        const r = await fetch(url, { mode: 'cors', cache: 'force-cache' });
        if (!r.ok) return null;
        const b = await r.blob();
        const type = b.type || 'image/jpeg';
        if (!/^image\/(jpeg|png|webp)$/.test(type)) return null;
        return new File([b], 'photo', { type });
      } catch {
        return null;
      }
    })().then((f) => {
      if (!f) cache.delete(url); // never remember a failure
      return f;
    });
    cache.set(url, p);
  }
  return p;
}

export type ShareResult = { status: 'shared' | 'cancelled' | 'failed'; reason?: string };

const isAbort = (e: unknown) => (e as DOMException)?.name === 'AbortError';

/**
 * Opens the phone's share sheet with the product photo(s) and the order text.
 * Falls back to sharing the text (which contains the photo link) if the files cannot be shared.
 */
export async function shareWithPhotos(o: { text: string; title: string; imageUrls: string[] }): Promise<ShareResult> {
  const got = (await Promise.all(o.imageUrls.slice(0, 5).map(prepareFile))).filter(Boolean) as File[];
  const files = got.map((f, i) => new File([f], `item-${i + 1}.${f.type === 'image/jpeg' ? 'jpg' : f.type.split('/')[1]}`, { type: f.type }));
  let reason = files.length === 0 ? 'photo-download-blocked' : 'files-not-supported';

  if (files.length > 0 && navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files, text: o.text, title: o.title });
      return { status: 'shared' };
    } catch (e) {
      if (isAbort(e)) return { status: 'cancelled' };
      reason = (e as DOMException)?.name || 'share-error';
      console.warn('[share] files + text failed:', e);
      try {
        await navigator.share({ files }); // some browsers refuse files together with text
        return { status: 'shared', reason: 'photo-only' };
      } catch (e2) {
        if (isAbort(e2)) return { status: 'cancelled' };
      }
    }
  }

  try {
    await navigator.share({ title: o.title, text: o.text });
    return { status: 'shared', reason: 'link-only' };
  } catch (e3) {
    if (isAbort(e3)) return { status: 'cancelled' };
    console.warn('[share] text share failed:', e3);
    return { status: 'failed', reason };
  }
}
