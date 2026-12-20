// Shared like counts live in Supabase (free). If the two env vars are missing, likes still work
// but are stored only in the visitor's own browser. See supabase/likes.sql for the setup.
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const likesShared = Boolean(URL && KEY);

const headers = () => ({ apikey: KEY as string, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' });

export async function fetchCounts(): Promise<Record<string, number>> {
  const r = await fetch(`${URL}/rest/v1/likes?select=slug,count`, { headers: headers() });
  if (!r.ok) throw new Error(`likes ${r.status}`);
  const rows = (await r.json()) as { slug: string; count: number }[];
  return Object.fromEntries(rows.map((x) => [x.slug, x.count]));
}

/** delta is +1 (like) or -1 (unlike). Returns the new total. */
export async function sendLike(slug: string, delta: 1 | -1): Promise<number> {
  const r = await fetch(`${URL}/rest/v1/rpc/like_product`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ p_slug: slug, p_delta: delta }),
  });
  if (!r.ok) throw new Error(`like ${r.status}`);
  return (await r.json()) as number;
}
