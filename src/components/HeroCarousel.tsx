'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { HeroSlide } from '@/types';
import { Icon, LeafArt } from './icons';
import { socialProof, ui } from '@/data/siteContent';

const avatars = ['bg-tint-rose', 'bg-sunny', 'bg-tint-sage'];

// Put your mobile background image in the /public folder with this name
const MOBILE_BG = '/hero-mobile.png';

function SocialProof({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 whitespace-nowrap rounded-full bg-ivory px-4 py-2 shadow-lg ${className}`}>
      <span className="flex -space-x-2" aria-hidden="true">
        {avatars.map((c, idx) => <span key={idx} className={`h-8 w-8 rounded-full border-2 border-ivory ${c}`} />)}
      </span>
      <span className="font-sans text-espresso">
        <span className="block text-sm font-semibold">{socialProof.text}</span>
        <span className="flex items-center gap-1 text-xs text-espresso/70">
          <span className="flex text-[#F5B301]">{[0, 1, 2, 3, 4].map((k) => <Icon key={k} name="star" className="h-3 w-3" />)}</span>
          <b className="text-espresso">{socialProof.rating}</b> ({socialProof.reviews})
        </span>
      </span>
    </div>
  );
}

export default function HeroCarousel({ slides, storeName }: { slides: HeroSlide[]; storeName: string }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const s = slides[i];
  const go = (d: number) => setI((i + d + n) % n);

  const bg = s.backgroundUrl; // full-bleed photo mode
  const mobBg = bg ? MOBILE_BG : undefined; // separate background for mobile view
  const words = (s.accentLine ?? '').split(' ').filter(Boolean);
  const last = words.pop();
  const arrow = 'absolute top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-espresso shadow-md hover:text-ruby md:flex';

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className={`relative overflow-hidden rounded-bl-3xl rounded-br-3xl pb-10 md:pb-20 ${mobBg ? 'min-h-[30rem] md:min-h-0' : ''} ${bg ? 'bg-espresso' : 'bg-natural-light'}`}
    >
      {bg ? (
        <>
          {/* Mobile background */}
          <Image
            key={mobBg}
            src={mobBg as string}
            alt=""
            fill
            priority
            unoptimized
            sizes="90vw"
            className="object-cover object-bottom md:hidden"
          />
          {/* Desktop / tablet background */}
          <Image
            key={bg}
            src={bg}
            alt=""
            fill
            priority
            unoptimized
            sizes="100vw"
            className="hidden object-cover md:block md:object-right"
          />
          {/* light overlay; on desktop it fades toward the right so the people stay bright */}
          <div className="absolute inset-0 md:bg-gradient-to-r md:from-[#FDF6EE]/5 md:via-[#FDF6EE]/5 md:to-transparent" aria-hidden="true" />
        </>
      ) : (
        <LeafArt className="pointer-events-none absolute -left-4 top-2 h-52 text-sunny/50" />
      )}

      <div
        className={`relative mx-auto grid max-w-6xl items-center gap-4 px-4 pt-6 md:pt-14 ${mobBg ? 'pl-12 md:pl-4' : ''} ${bg ? 'md:min-h-[24rem] md:grid-cols-[1.15fr_1fr]' : 'md:grid-cols-2'}`}
        aria-live="polite"
      >
        <div className="max-w-lg">
          <h1 className={`mt-0 font-display text-4xl font-bold leading-[1.1] md:text-6xl ${bg ? 'text-espresso md:text-ivory' : 'text-espresso'}`}>
            {s.headline}
            {s.accentLine ? (
              <>
                <br />
                {words.join(' ')}
                {words.length ? ' ' : ''}
                <span className={bg ? 'text-ruby md:text-sunny' : 'text-ruby'}>{last}</span>
              </>
            ) : null}
          </h1>

          {s.subtitle ? (
            <p className={`mt-4 max-w-sm font-sans text-base leading-relaxed md:mt-5 ${bg ? 'text-espresso/80 md:text-ivory/90' : 'text-espresso/75'}`}>
              {s.subtitle}
            </p>
          ) : null}

          {/* Mobile: stacked, left-aligned, "Explore Collections" on top (flex-col-reverse). Desktop: side by side. */}
          <div className="mt-5 flex flex-col-reverse items-start gap-3 font-sans text-sm font-semibold md:mt-8 md:flex-row md:flex-wrap md:items-center">
            {s.ctaLabel && s.ctaHref ? (
              <Link
                href={s.ctaHref}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-ruby px-5 py-2.5 text-ivory transition-colors hover:bg-ruby-hover md:px-6 md:py-3"
              >
                {s.ctaLabel} <Icon name="arrow" className="h-4 w-4" />
              </Link>
            ) : null}
            {s.secondaryCtaLabel && s.secondaryCtaHref ? (
              <Link
                href={s.secondaryCtaHref}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg border px-5 py-2.5 transition-colors md:px-6 md:py-3 ${bg
                  ? 'border-ruby bg-ivory text-ruby hover:bg-sunny-soft md:border-ivory md:bg-ivory/10 md:text-ivory md:hover:bg-ivory/25'
                  : 'border-ruby bg-ivory text-ruby hover:bg-sunny-soft'
                  }`}
              >
                {s.secondaryCtaLabel}
              </Link>
            ) : null}
          </div>
        </div>

        {!bg ? (
          <div className="relative mx-auto h-[21rem] w-full max-w-md md:h-[29rem] md:max-w-none">
            <div className="absolute right-0 top-1/2 h-[19rem] w-[19rem] -translate-y-1/2 overflow-hidden rounded-full bg-gradient-to-br from-[#F47A6C] to-[#E8503F] md:h-[27rem] md:w-[27rem]" aria-hidden="true">
              {s.imageUrl ? (
                <Image key={s.imageUrl} src={s.imageUrl} alt="" fill priority unoptimized sizes="27rem" className="object-cover object-top" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2">
                  <span className="font-amharic text-6xl text-ivory md:text-7xl">ሰላም</span>
                  <span className="font-display text-lg italic text-ivory/90">{storeName}</span>
                </div>
              )}
              <LeafArt className="absolute -right-2 bottom-4 h-52 text-ivory/50" />
            </div>
            {ui.showPlaceholders ? <SocialProof className="absolute bottom-0 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0" /> : null}
          </div>
        ) : null}
      </div>

      {n > 1 ? (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={`${arrow} left-3`}>
            <Icon name="arrow" className="h-5 w-5 rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide" className={`${arrow} right-3`}>
            <Icon name="arrow" className="h-5 w-5" />
          </button>
          <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center gap-2 md:bottom-14">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setI(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === i}
                className={`h-2 rounded-full transition-all ${idx === i ? 'w-6 bg-ruby' : `w-2 ${bg ? 'bg-espresso/30 md:bg-ivory/60' : 'bg-natural'}`}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
