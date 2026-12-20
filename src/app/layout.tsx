import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Sans_Ethiopic } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';
import CartDrawer from '@/components/CartDrawer';
import { getCategories, getProducts, getSettings } from '@/lib/catalog';

const display = Playfair_Display({ subsets: ['latin'], weight: ['500', '600', '700', '800'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const amharic = Noto_Sans_Ethiopic({ subsets: ['ethiopic'], variable: '--font-amharic', display: 'swap' });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: `${s.storeName} | ${s.tagline}`, template: `%s | ${s.storeName}` },
    description: s.tagline,
    metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, categories, products] = await Promise.all([getSettings(), getCategories(), getProducts()]);
  const hasSale = products.some((p) => p.compareAtPrice && p.compareAtPrice > p.price);
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${amharic.variable}`}>
      <body>
        <Providers>
        <Navbar storeName={settings.storeName} tagline={settings.tagline} logoUrl={settings.logoUrl} announcement={settings.announcementText} hasSale={hasSale} products={products.map((p) => ({ title: p.title, slug: p.slug, sku: p.sku }))} categories={categories.map((c) => ({ title: c.title, slug: c.slug }))} />
        <main>{children}</main>
        <Footer settings={settings} categories={categories} />
        <CartDrawer settings={{ storeName: settings.storeName, whatsappNumber: settings.whatsappNumber, telegramUsername: settings.telegramUsername, instagramUsername: settings.instagramUsername }} />
        </Providers>
      </body>
    </html>
  );
}
