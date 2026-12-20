import { Icon } from './icons';
import { perks, trustPrimary, ui } from '@/data/siteContent';

type Item = { icon: string; title: string; sub: string };

function Item({ it }: { it: Item }) {
  return (
    <li className="flex items-center gap-3 md:px-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sunny-soft text-ruby">
        <Icon name={it.icon} className="h-5 w-5" />
      </span>
      <div className="font-sans">
        <p className="text-sm font-semibold">{it.title}</p>
        <p className="text-xs leading-snug text-espresso/65">{it.sub}</p>
      </div>
    </li>
  );
}

/** Card that overlaps the bottom of the hero. */
export default function TrustCard() {
  return (
    <section aria-label="Why shop with us" className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 md:-mt-12">
      <ul className="grid grid-cols-1 gap-5 rounded-2xl bg-ivory p-5 shadow-lg shadow-ruby/5 sm:grid-cols-2 md:grid-cols-4 md:divide-x md:divide-natural">
        {trustPrimary.map((it) => <Item key={it.title} it={it} />)}
      </ul>
    </section>
  );
}

/** Peach strip near the bottom of the page (placeholder wording, see src/data/siteContent.ts). */
export function PerkStrip() {
  if (!ui.showPlaceholders) return null;
  return (
    <section aria-label="Perks" className="mx-auto mt-10 max-w-6xl px-4">
      <ul className="grid grid-cols-1 gap-5 rounded-2xl bg-sunny-soft p-5 sm:grid-cols-2 md:grid-cols-4 md:divide-x md:divide-sunny/50">
        {perks.map((it) => <Item key={it.title} it={it} />)}
      </ul>
    </section>
  );
}
