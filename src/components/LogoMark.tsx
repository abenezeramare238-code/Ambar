import Image from 'next/image';

export function LogoMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" className={className} aria-hidden="true" focusable="false">
      <g transform="translate(22 22)" fill="none" stroke="#D93D31" strokeWidth="1.8">
        {[0, 45, 90, 135].map((r) => (
          <ellipse key={r} rx="19" ry="7.500" transform={`rotate(${r})`} />
        ))}
        <circle r="2.200" fill="#D93D31" stroke="none" />
      </g>
    </svg>
  );
}

/** Mark + two-tone store name (first word dark, rest coral) with the tagline underneath. */
export default function BrandLockup({ name, tagline, logoUrl, className = '' }: { name: string; tagline?: string; logoUrl?: string | null; className?: string }) {
  const [first, ...rest] = name.trim().split(/\s+/);
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      {logoUrl ? <Image src={logoUrl} alt="" width={40} height={40} unoptimized className="h-10 w-10 object-contain" /> : <LogoMark />}
      <span className="flex flex-col">
        <span className="font-display text-[1.7rem] font-bold leading-none">
          <span className="text-espresso">{first}{rest.length ? ' ' : ''}</span>
          {rest.length ? <span className="text-ruby">{rest.join(' ')}</span> : null}
        </span>
        {tagline ? <span className="mt-1 font-sans text-xs text-espresso/70">{tagline}</span> : null}
      </span>
    </span>
  );
}
