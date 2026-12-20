-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.
create table if not exists public.likes (
  slug  text primary key check (length(slug) < 120),
  count integer not null default 0 check (count >= 0)
);

alter table public.likes enable row level security;

drop policy if exists "anyone can read likes" on public.likes;
create policy "anyone can read likes" on public.likes for select using (true);

-- The only way the website can change a count: +1 or -1 on one product.
create or replace function public.like_product(p_slug text, p_delta integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare new_count integer;
begin
  if p_delta not in (-1, 1) or length(p_slug) >= 120 then
    raise exception 'invalid like';
  end if;
  insert into public.likes (slug, count) values (p_slug, greatest(p_delta, 0))
  on conflict (slug) do update set count = greatest(public.likes.count + p_delta, 0)
  returning count into new_count;
  return new_count;
end;
$$;

grant execute on function public.like_product(text, integer) to anon;
