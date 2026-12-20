import Image from 'next/image';
import Link from 'next/link';
import { Icon, LeafArt } from './icons';

interface Props {
  title: string;
  text?: string | null;
  ctaLabel: string;
  ctaHref: string;
  images: string[];
}

export default function PromoBanner({ title, text, ctaLabel, ctaHref, images }: Props) {
  return (
    <section aria-label="Offer" className="mx-auto mt-12 max-w-6xl px-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-ruby to-[#F0685C] text-ivory">
        <LeafArt className="pointer-events-none absolute bottom-0 left-1/3 h-40 text-ivory/30" />
        <div className="relative grid items-center gap-6 p-6 md:grid-cols-[auto_1fr_1.1fr] md:p-8">
          <div className="hidden h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-ivory/70 bg-ivory/10 text-center font-display text-sm font-semibold leading-tight md:flex">
            Special<br />Offer
          </div>
          <div>
            <h2 className="font-display text-4xl font-bold md:text-5xl">{title}</h2>
            {text ? <p className="mt-2 font-sans text-base text-ivory/95">{text}</p> : null}
            <Link href={ctaHref} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-ivory px-6 py-3 font-sans text-sm font-semibold text-ruby hover:bg-sunny-soft">
              {ctaLabel} <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          {images.length > 0 ? (
            <div className="flex justify-end gap-2" aria-hidden="true">
              {images.slice(0, 3).map((src, i) => (
                <div key={i} className={`relative h-36 w-28 overflow-hidden rounded-lg border-2 border-ivory/60 shadow-lg ${i === 1 ? '-translate-y-2' : ''}`}>
                  <Image src={src} alt="" fill unoptimized sizes="112px" className="object-cover" />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
