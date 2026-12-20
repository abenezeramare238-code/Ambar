'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import type { ProductImage } from '@/types';
import { sized } from '@/lib/format';

/** Swipeable on phones (scroll-snap), thumbnails on larger screens. */
export default function ProductGallery({ images, title }: { images: ProductImage[]; title: string }) {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const n = images.length;

  if (n === 0) return <div className="aspect-[4/5] w-full bg-natural-light" />;

  const goTo = (idx: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: el.clientWidth * idx, behavior: 'smooth' });
    setI(idx);
  };
  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== i) setI(idx);
  };

  return (
    <div className="min-w-0">
      <div
        ref={track}
        onScroll={onScroll}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} photos`}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-lg border border-natural bg-natural-light [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((img, idx) => (
          <div key={img.url + idx} role="group" aria-label={`Photo ${idx + 1} of ${n}`} className="relative aspect-[4/5] w-full shrink-0 snap-center">
            <Image
              src={sized(img.url, 1000)}
              alt={img.alt || title}
              fill
              priority={idx === 0}
              unoptimized
              sizes="(min-width:768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {n > 1 ? (
        <>
          {/* dots on phones */}
          <div className="mt-3 flex justify-center gap-2 md:hidden">
            {images.map((_, idx) => (
              <button key={idx} type="button" onClick={() => goTo(idx)} aria-label={`Show photo ${idx + 1}`} aria-current={idx === i} className={`h-2 rounded-full transition-all ${idx === i ? 'w-6 bg-ruby' : 'w-2 bg-natural'}`} />
            ))}
          </div>
          {/* thumbnails on larger screens */}
          <ul className="mt-3 hidden gap-2 overflow-x-auto md:flex" aria-label="Product images">
            {images.map((img, idx) => (
              <li key={img.url + idx} className="shrink-0">
                <button
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show photo ${idx + 1}`}
                  aria-current={idx === i}
                  className={`relative block h-20 w-16 overflow-hidden rounded border-2 ${idx === i ? 'border-ruby' : 'border-natural hover:border-sunny'}`}
                >
                  <Image src={sized(img.url, 160)} alt="" fill unoptimized sizes="64px" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
