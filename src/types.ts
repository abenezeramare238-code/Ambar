export interface ColorVariant { name: string; hex: string; inStock: boolean }
export interface ProductImage { url: string; alt?: string }
export interface CategoryRef { title: string; slug: string }
export interface ExtraDetail { label: string; value: string }

export interface Product {
  _id: string;
  _createdAt?: string;
  title: string;
  slug: string;
  sku: string;
  price: number;
  compareAtPrice?: number | null;
  currency: string;
  categories: CategoryRef[];
  images: ProductImage[];
  description: string;
  inStock: boolean;
  featured: boolean;
  madeToOrder: boolean;
  leadTime?: string | null;
  colors: ColorVariant[];
  optionsLabel: string;
  options: string[];
  extraDetails: ExtraDetail[];
}

export interface Category {
  _id: string;
  title: string;
  slug: string;
  amharicSubtitle?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  sortOrder: number;
  productCount: number;
}

export interface HeroSlide {
  eyebrow?: string | null;
  headline: string;
  accentLine?: string | null;
  subtitle?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  imageUrl?: string | null;
  backgroundUrl?: string | null;
  overlayText?: string | null;
  secondaryCtaLabel?: string | null;
  secondaryCtaHref?: string | null;
}

export interface SiteSettings {
  promoTitle?: string | null;
  promoText?: string | null;
  promoCtaLabel?: string | null;
  promoCtaHref?: string | null;
  heroSlides?: HeroSlide[];
  newsletterFormUrl?: string | null;
  storeName: string;
  tagline: string;
  logoUrl?: string | null;
  whatsappNumber: string;
  telegramUsername: string;
  instagramUsername: string;
  announcementText?: string | null;
  footerNote?: string | null;
}
