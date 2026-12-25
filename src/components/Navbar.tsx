'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import BrandLockup from './LogoMark';
import SearchBox, { type SearchItem } from './SearchBox';
import { useCart } from './CartProvider';
import { Icon } from './icons';
import { ui } from '@/data/siteContent';

interface Props {
  storeName: string;
  tagline: string;
  logoUrl?: string | null;
  announcement?: string | null;
  hasSale: boolean;
  categories: { title: string; slug: string }[];
  products: SearchItem[];
}

export default function Navbar({ storeName, tagline, logoUrl, announcement, hasSale, categories, products }: Props) {
  const path = (usePathname() || '/').replace(/\/$/, '') || '/';
  const { count, open } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => setSearchOpen(false), [path]);

  const inShop = path.startsWith('/shop') || path.startsWith('/category') || path.startsWith('/product');
  const nav = [
    { title: 'Home', href: '/', active: path === '/' },
    { title: 'Shop', href: '/shop', active: inShop },
    { title: 'New Arrivals', href: '/new-arrivals', active: path === '/new-arrivals' },
    ...(hasSale ? [{ title: 'Deals', href: '/sale', active: path === '/sale' }] : []),
    { title: 'About Us', href: '/about', active: path === '/about' },
    { title: 'Contact', href: '/help#contact', active: path === '/help' },
  ];
  // Phones only get four buttons
  const mobile = [
    nav[0],
    nav[1],
    { title: 'About Us', href: '/about', active: path === '/about' },
    { title: 'Contact', href: '/help#contact', active: path === '/help' },
  ];

  const iconBtn = 'relative flex h-10 w-10 items-center justify-center rounded-full text-espresso transition-colors hover:bg-sunny-soft hover:text-ruby';

  return (
    <>
      {announcement ? (
        <div className="flex items-center justify-center gap-2 bg-sunny-soft px-4 py-1.5 text-center font-sans text-xs text-ruby">
          <Icon name="gift" className="h-4 w-4" />{announcement}
        </div>
      ) : null}
      <header className="sticky top-0 z-40 border-b border-natural/70 bg-natural-light/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" aria-label={`${storeName} home`} className="shrink-0">
            <BrandLockup name={storeName} tagline={tagline} logoUrl={logoUrl} />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {nav.map((it) => (
                <li key={it.title}>
                  <Link
                    href={it.href}
                    aria-current={it.active ? 'page' : undefined}
                    className={`relative block py-2 font-sans text-sm transition-colors ${
                      it.active ? 'font-semibold text-ruby after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-ruby' : 'text-espresso hover:text-ruby'
                    }`}
                  >
                    {it.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <button type="button" onClick={() => setSearchOpen((o) => !o)} aria-expanded={searchOpen} aria-label="Search products" className={iconBtn}>
              <Icon name="search" />
            </button>
            {ui.showPlaceholders ? (
              <Link href="/help#contact" aria-label="Contact us" className={`${iconBtn} hidden sm:flex`}><Icon name="infoIcon" /></Link>
            ) : null}
            <button type="button" onClick={open} aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`} className={iconBtn}>
              <Icon name="cart" />
              {count > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ruby px-1 font-sans text-[11px] font-bold text-ivory">{count}</span>
              ) : null}
            </button>
          </div>
        </div>

        {searchOpen ? (
          <div className="border-t border-natural/70 bg-ivory px-4 py-3">
            <div className="mx-auto max-w-xl"><SearchBox items={products} autoFocus /></div>
          </div>
        ) : null}

        <nav aria-label="Main (mobile)" className="px-4 pb-2 md:hidden">
          <ul className="grid grid-cols-4 gap-2">
            {mobile.map((it) => (
              <li key={it.href}>
                <Link href={it.href} aria-current={it.active ? 'page' : undefined} className={`block rounded-lg px-2 py-1.5 text-center font-sans text-sm ${it.active ? 'bg-ruby text-ivory' : 'bg-ivory text-espresso ring-1 ring-natural'}`}>
                  {it.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
