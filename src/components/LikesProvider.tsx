'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { fetchCounts, likesShared, sendLike } from '@/lib/likes';

const MINE = 'likes:mine:v1';
const LOCAL = 'likes:local-counts:v1';

interface Ctx {
  count: (slug: string) => number;
  liked: (slug: string) => boolean;
  toggle: (slug: string) => void;
}
const LikesContext = createContext<Ctx>({ count: () => 0, liked: () => false, toggle: () => {} });
export const useLikes = () => useContext(LikesContext);

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

export default function LikesProvider({ children }: { children: React.ReactNode }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [mine, setMine] = useState<Record<string, boolean>>({});
  const mineRef = useRef(mine);
  const pending = useRef<Set<string>>(new Set());
  mineRef.current = mine;

  useEffect(() => {
    setMine(read<Record<string, boolean>>(MINE, {}));
    if (likesShared) fetchCounts().then(setCounts).catch(() => {});
    else setCounts(read<Record<string, number>>(LOCAL, {}));
  }, []);

  const toggle = useCallback((slug: string) => {
    if (pending.current.has(slug)) return;
    const was = Boolean(mineRef.current[slug]);
    const delta: 1 | -1 = was ? -1 : 1;

    const nextMine = { ...mineRef.current, [slug]: !was };
    setMine(nextMine);
    write(MINE, nextMine);
    setCounts((c) => {
      const next = { ...c, [slug]: Math.max(0, (c[slug] ?? 0) + delta) };
      if (!likesShared) write(LOCAL, next);
      return next;
    });

    if (!likesShared) return;
    pending.current.add(slug);
    sendLike(slug, delta)
      .then((n) => setCounts((c) => ({ ...c, [slug]: n })))
      .catch(() => {
        // revert on failure
        const back = { ...mineRef.current, [slug]: was };
        setMine(back);
        write(MINE, back);
        setCounts((c) => ({ ...c, [slug]: Math.max(0, (c[slug] ?? 0) - delta) }));
      })
      .finally(() => pending.current.delete(slug));
  }, []);

  const value = useMemo<Ctx>(
    () => ({ count: (s) => counts[s] ?? 0, liked: (s) => Boolean(mine[s]), toggle }),
    [counts, mine, toggle],
  );
  return <LikesContext.Provider value={value}>{children}</LikesContext.Provider>;
}
