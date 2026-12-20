import Link from 'next/link';
import type { Category, SiteSettings } from '@/types';
import BrandLockup from './LogoMark';
import { TibebLattice } from './TibebDivider';
import { Icon } from './icons';
import { digitsOnly, stripAt } from '@/lib/format';

export default function Footer({ settings }: { settings: SiteSettings; categories: Category[] }) {
  const social = [
    settings.instagramUsername && { label: 'Instagram', icon: 'instagram', href: `https://instagram.com/${stripAt(settings.instagramUsername)}` },
    settings.telegramUsername && { label: 'Telegram', icon: 'telegram', href: `https://t.me/${stripAt(settings.telegramUsername)}` },
    settings.whatsappNumber && { label: 'WhatsApp', icon: 'whatsapp', href: `https://wa.me/${digitsOnly(settings.whatsappNumber)}` },
  ].filter(Boolean) as { label: string; icon: string; href: string }[];

  const col = 'md:border-l md:border-natural md:pl-8';
  const link = 'hover:text-ruby';

  return (
    <footer className="mt-16 border-t border-natural bg-ivory">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.2fr_1fr_1fr_1fr_1.2fr]">
        <div>
          <BrandLockup name={settings.storeName} logoUrl={settings.logoUrl} />
          <p className="mt-4 font-sans text-sm text-espresso/80">{settings.tagline}.</p>
          {settings.footerNote ? <p className="mt-2 max-w-xs font-sans text-xs leading-relaxed text-espresso/70">{settings.footerNote}</p> : null}
        </div>
        <nav aria-label="Quick links" className={col}>
          <h2 className="font-display text-lg font-semibold">Quick Links</h2>
          <ul className="mt-3 space-y-2 font-sans text-sm">
            <li><Link className={link} href="/">Home</Link></li>
            <li><Link className={link} href="/shop">Shop</Link></li>
            <li><Link className={link} href="/new-arrivals">New Arrivals</Link></li>
            <li><Link className={link} href="/help#contact">Contact</Link></li>
          </ul>
        </nav>
        <nav aria-label="Customer care" className={col}>
          <h2 className="font-display text-lg font-semibold">Customer Care</h2>
          <ul className="mt-3 space-y-2 font-sans text-sm">
            <li><Link className={link} href="/help#how-to-order">How to Order</Link></li>
            <li><Link className={link} href="/help#delivery">Delivery</Link></li>
            <li><Link className={link} href="/help#sizing">Sizing & Custom Fit</Link></li>
            <li><Link className={link} href="/help#returns">Returns</Link></li>
          </ul>
        </nav>
        <div className={col}>
          <h2 className="font-display text-lg font-semibold">Follow Us</h2>
          <ul className="mt-3 flex gap-4">
            {social.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="text-espresso hover:text-ruby"><Icon name={s.icon} className="h-7 w-7" /></a></li>
            ))}
          </ul>
        </div>
        <div className={`${col} flex items-center`}>
          <p className="font-amharic text-xl leading-snug text-ruby">ባህላችን ውበታችን</p>
        </div>
      </div>
      <div className="relative overflow-hidden bg-ruby">
        <TibebLattice className="pointer-events-none absolute inset-y-0 right-0 h-full w-1/2 opacity-60 [-webkit-mask-image:linear-gradient(to_left,black,transparent)] [mask-image:linear-gradient(to_left,black,transparent)] md:w-1/3" />
        <p className="relative mx-auto max-w-6xl px-4 py-5 font-sans text-sm text-ivory">© {new Date().getFullYear()} {settings.storeName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
