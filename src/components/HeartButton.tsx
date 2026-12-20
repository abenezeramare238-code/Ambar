'use client';

import { useLikes } from './LikesProvider';
import { Icon } from './icons';

interface Props {
  slug: string;
  title: string;
  className?: string;
  size?: 'sm' | 'lg';
}

/** Like button with a live counter. Click again to unlike. */
export default function HeartButton({ slug, title, className = '', size = 'sm' }: Props) {
  const { count, liked, toggle } = useLikes();
  const on = liked(slug);
  const n = count(slug);
  const box = size === 'lg' ? 'h-10 gap-2 px-4 text-sm border border-natural' : 'h-8 min-w-8 gap-1 px-2 text-xs shadow-sm';
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${on ? 'Unlike' : 'Like'} ${title} (${n} ${n === 1 ? 'like' : 'likes'})`}
      onClick={() => toggle(slug)}
      className={`flex items-center justify-center rounded-full bg-ivory/95 font-sans font-semibold transition-colors ${on ? 'text-ruby' : 'text-espresso hover:text-ruby'} ${box} ${className}`}
    >
      <Icon name="heart" className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} filled={on} />
      {n > 0 ? <span>{n}</span> : size === 'lg' ? <span>Like</span> : null}
    </button>
  );
}
