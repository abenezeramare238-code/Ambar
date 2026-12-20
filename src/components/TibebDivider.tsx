import { useId } from 'react';

type Props = { className?: string; size?: 'sm' | 'md' | 'lg' };

/** Minimal Tibeb embroidery band: ruby diamonds, sunny inner diamonds and crosses. Decorative only. */
export default function TibebDivider({ className = '', size = 'md' }: Props) {
  const id = useId().replace(/:/g, '');
  const h = size === 'sm' ? 12 : size === 'lg' ? 28 : 20;
  return (
    <svg className={`block w-full ${className}`} height={h} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="28" height="20" patternUnits="userSpaceOnUse" patternTransform={`scale(${h / 20})`}>
          <rect x="0" y="2" width="28" height="1" fill="#F4A582" />
          <rect x="0" y="17" width="28" height="1" fill="#F4A582" />
          <path d="M14 3 L21 10 L14 17 L7 10Z" fill="#D93D31" />
          <path d="M14 7 L17 10 L14 13 L11 10Z" fill="#F4A582" />
          <path d="M0 8v4M-2 10h4M28 8v4M26 10h4" stroke="#F4A582" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Diamond lattice used as a decorative corner on ruby bands. */
export function TibebLattice({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M12 1 L23 12 L12 23 L1 12Z" fill="none" stroke="#F4A582" strokeWidth="1.2" />
          <path d="M12 7 L17 12 L12 17 L7 12Z" fill="none" stroke="#F4A582" strokeWidth="1" />
          <circle cx="12" cy="12" r="1.4" fill="#F4A582" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
