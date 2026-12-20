import type { Category, Product, SiteSettings } from '@/types';
import { art } from '@/lib/art';

export const mockSettings: SiteSettings = {
  storeName: 'Ambar Apac',
  tagline: 'Heritage in Every Detail',
  logoUrl: null,
  whatsappNumber: '251911000000',
  telegramUsername: 'ambarapac',
  instagramUsername: 'ambarapac',
  announcementText: null,
  newsletterFormUrl: null,
  promoTitle: null,
  promoText: null,
  promoCtaLabel: null,
  promoCtaHref: null,
  heroSlides: [],
  footerNote:
    'Every piece is woven, embroidered, or blended by Ethiopian artisans. Message us to confirm sizing, delivery, and payment.',
};

const cat = (_id: string, title: string, slug: string, amharicSubtitle: string, description: string, sortOrder: number) => ({
  _id, title, slug, amharicSubtitle, description, imageUrl: null, sortOrder, productCount: 0,
});

const baseCategories: Category[] = [
  cat('c-men', 'Men', 'men', 'የወንዶች የባህል ልብስ', 'Traditional suits, kuta shirts, and netela wraps.', 1),
  cat('c-women', 'Women', 'women', 'የሴቶች የባህል ልብስ', 'Habesha Kemis and Tilfi-embroidered dresses.', 2),
  cat('c-kids', 'Kids', 'kids', 'የህፃናት የባህል ልብስ', 'Cultural wear for little ones.', 3),
  cat('c-couples', 'Couples', 'couples', 'የጥንዶች ልብስ', 'Matching Habesha sets, Mels and wedding wear.', 4),
  cat('c-jewelry', 'Jewelry', 'jewelry', 'ባህላዊ ጌጣጌጥ', 'Traditional gold and silver sets.', 5),
  cat('c-cosmetics', 'Cosmetics', 'cosmetics', 'የተፈጥሮ ውበት', 'Natural hair and skin care.', 6),
];

const C = {
  men: { title: 'Men', slug: 'men' },
  women: { title: 'Women', slug: 'women' },
  kids: { title: 'Kids', slug: 'kids' },
  couples: { title: 'Couples', slug: 'couples' },
  jewelry: { title: 'Jewelry', slug: 'jewelry' },
  cosmetics: { title: 'Cosmetics', slug: 'cosmetics' },
};

const IVORY = '#F4EFE6', GOLD = '#D0A24F', RUBY = '#7E1511', SILVER = '#B9B6B0', CREAM = '#E9DCC3';
const clothSizes = ['XS', 'S', 'M', 'L', 'XL', 'Custom Measurements'];

function product(
  p: Omit<Product, 'images' | 'currency' | 'optionsLabel' | 'madeToOrder' | 'featured' | 'inStock' | 'compareAtPrice' | 'leadTime'> &
    Partial<Pick<Product, 'optionsLabel' | 'madeToOrder' | 'featured' | 'inStock' | 'compareAtPrice' | 'leadTime'>> & {
      tone: string;
      accent: string;
    },
): Product {
  const { tone, accent, ...rest } = p;
  return {
    currency: 'ETB',
    optionsLabel: 'Size',
    madeToOrder: false,
    featured: false,
    inStock: true,
    compareAtPrice: null,
    leadTime: null,
    ...rest,
    images: [0, 1, 2].map((i) => ({ url: art(tone, accent, i), alt: `${rest.title} — view ${i + 1}` })),
  };
}

export const mockProducts: Product[] = [
  product({
    _id: 'p-104', title: 'Handwoven Menen Tilfi Kemis', slug: 'handwoven-menen-tilfi-kemis', sku: 'HBK-104',
    price: 14500, compareAtPrice: 16500, categories: [C.women], featured: true, madeToOrder: true, leadTime: '5–7 Days',
    description: 'A full-length Habesha Kemis woven from fine Menen cotton, finished with a hand-stitched Tilfi yoke and a Tibeb border at the hem and sleeves.',
    colors: [{ name: 'Pure White Shemma', hex: IVORY, inStock: true }, { name: 'Gold Tibeb', hex: GOLD, inStock: true }, { name: 'Ruby Border', hex: RUBY, inStock: true }],
    options: clothSizes,
    extraDetails: [{ label: 'Fabric', value: '100% Handwoven Cotton' }, { label: 'Embroidery', value: 'Hand-stitched Tilfi' }, { label: 'Origin', value: 'Addis Ababa' }, { label: 'Care', value: 'Hand wash cold, line dry' }],
    tone: IVORY, accent: RUBY,
  }),
  product({
    _id: 'p-112', title: 'Chiffon Tilfi Kemis with Gold Thread', slug: 'chiffon-tilfi-kemis-gold-thread', sku: 'HBK-112',
    price: 18900, categories: [C.women], featured: true, madeToOrder: true, leadTime: '7–10 Days',
    description: 'Light, flowing chiffon with dense gold-thread Tilfi at the chest. Made for weddings, Timket, and Easter.',
    colors: [{ name: 'Cream & Gold', hex: CREAM, inStock: true }, { name: 'Ruby & Gold', hex: RUBY, inStock: true }],
    options: clothSizes,
    extraDetails: [{ label: 'Fabric', value: 'Chiffon with cotton lining' }, { label: 'Embroidery', value: 'Gold-thread Tilfi' }, { label: 'Origin', value: 'Addis Ababa' }],
    tone: CREAM, accent: GOLD,
  }),
  product({
    _id: 'p-201', title: "Men's Embroidered Linen Suit & Netela", slug: 'mens-embroidered-linen-suit-netela', sku: 'MEN-201',
    price: 9800, categories: [C.men], featured: true, madeToOrder: true, leadTime: '5–7 Days',
    description: 'A tailored linen suit with Tibeb embroidery on the cuffs and collar, sold with a matching handwoven Netela.',
    colors: [{ name: 'Natural Linen', hex: '#D9CDB8', inStock: true }, { name: 'White & Gold', hex: IVORY, inStock: true }],
    options: ['S', 'M', 'L', 'XL', 'XXL', 'Custom Measurements'],
    extraDetails: [{ label: 'Fabric', value: 'Linen with handwoven cotton Netela' }, { label: 'Includes', value: 'Jacket, trousers, Netela' }, { label: 'Origin', value: 'Addis Ababa' }],
    tone: '#D9CDB8', accent: RUBY,
  }),
  product({
    _id: 'p-208', title: 'Classic Habesha Kuta Shirt', slug: 'classic-habesha-kuta-shirt', sku: 'MEN-208',
    price: 3200, categories: [C.men],
    description: 'A relaxed everyday Kuta shirt in soft cotton with a woven Tibeb placket.',
    colors: [{ name: 'Pure White Shemma', hex: IVORY, inStock: true }, { name: 'Gold Tibeb', hex: GOLD, inStock: false }],
    options: ['S', 'M', 'L', 'XL'],
    extraDetails: [{ label: 'Fabric', value: 'Handwoven cotton' }, { label: 'Origin', value: 'Gamo, Southern Ethiopia' }],
    tone: IVORY, accent: GOLD,
  }),
  product({
    _id: 'p-301', title: 'Girls Mini Habesha Kemis', slug: 'girls-mini-habesha-kemis', sku: 'KID-301',
    price: 3600, categories: [C.kids], featured: true,
    description: 'A child-size Kemis with a soft cotton lining and a bright Tibeb hem. Easy to wear for holidays and family events.',
    colors: [{ name: 'Pure White Shemma', hex: IVORY, inStock: true }, { name: 'Ruby Border', hex: RUBY, inStock: true }],
    options: ['2Y', '4Y', '6Y', '8Y', '10Y'],
    extraDetails: [{ label: 'Fabric', value: 'Cotton with soft lining' }, { label: 'Embroidery', value: 'Machine Tibeb border' }],
    tone: IVORY, accent: RUBY,
  }),
  product({
    _id: 'p-305', title: 'Boys Tibeb Shirt & Trousers Set', slug: 'boys-tibeb-shirt-trousers-set', sku: 'KID-305',
    price: 2800, categories: [C.kids],
    description: 'A two-piece set with a woven Tibeb collar and a drawstring waist for comfortable movement.',
    colors: [{ name: 'White & Gold', hex: IVORY, inStock: true }],
    options: ['2Y', '4Y', '6Y', '8Y', '10Y'],
    extraDetails: [{ label: 'Fabric', value: 'Cotton blend' }, { label: 'Includes', value: 'Shirt and trousers' }],
    tone: '#EDE3D1', accent: GOLD,
  }),
  product({
    _id: 'p-401', title: 'Couples Wedding Mels Set', slug: 'couples-wedding-mels-set', sku: 'CPL-401',
    price: 32000, compareAtPrice: 36000, categories: [C.couples, C.women, C.men], featured: true, madeToOrder: true, leadTime: '10–14 Days',
    description: 'Matching bridal Kemis and groom suit with Netela, made together so the Tibeb patterns line up. Includes a final fitting.',
    colors: [{ name: 'Ivory & Gold', hex: CREAM, inStock: true }, { name: 'Ivory & Ruby', hex: RUBY, inStock: true }],
    optionsLabel: 'Fit', options: ['Standard Sizes', 'Custom Measurements'],
    extraDetails: [{ label: 'Includes', value: 'Bride Kemis, groom suit, two Netela' }, { label: 'Embroidery', value: 'Hand-stitched Tilfi' }, { label: 'Fitting', value: 'In Addis Ababa or by video' }],
    tone: CREAM, accent: RUBY,
  }),
  product({
    _id: 'p-410', title: 'Matching Tilfi Kemis & Kuta Set', slug: 'matching-tilfi-kemis-kuta-set', sku: 'CPL-410',
    price: 17500, categories: [C.couples], madeToOrder: true, leadTime: '7 Days',
    description: 'A coordinated Kemis and Kuta for two, in the same cotton and the same Tibeb border.',
    colors: [{ name: 'Pure White Shemma', hex: IVORY, inStock: true }, { name: 'Gold Tibeb', hex: GOLD, inStock: true }],
    optionsLabel: 'Fit', options: ['Standard Sizes', 'Custom Measurements'],
    extraDetails: [{ label: 'Fabric', value: '100% Handwoven Cotton' }, { label: 'Includes', value: 'One Kemis, one Kuta' }],
    tone: IVORY, accent: GOLD,
  }),
  product({
    _id: 'p-501', title: 'Axumite Gold-Plated Necklace Set', slug: 'axumite-gold-plated-necklace-set', sku: 'JWL-501',
    price: 6800, categories: [C.jewelry], featured: true,
    description: 'A necklace and earring set inspired by Axumite filigree, finished in 18k gold plating.',
    colors: [{ name: 'Gold', hex: GOLD, inStock: true }, { name: 'Silver', hex: SILVER, inStock: true }],
    optionsLabel: 'Set', options: ['Necklace + Earrings', 'Full Set with Bracelet'],
    extraDetails: [{ label: 'Material', value: 'Brass with 18k gold plating' }, { label: 'Style', value: 'Axumite filigree' }, { label: 'Origin', value: 'Addis Ababa' }],
    tone: '#2A1F1B', accent: GOLD,
  }),
  product({
    _id: 'p-514', title: 'Silver Habesha Cross Pendant', slug: 'silver-habesha-cross-pendant', sku: 'JWL-514',
    price: 2400, categories: [C.jewelry],
    description: 'A hand-cast Lalibela-style cross pendant in sterling silver, strung on a fine chain.',
    colors: [{ name: 'Silver', hex: SILVER, inStock: true }, { name: 'Gold', hex: GOLD, inStock: false }],
    optionsLabel: 'Chain Length', options: ['18 in', '22 in'],
    extraDetails: [{ label: 'Material', value: 'Sterling silver (925)' }, { label: 'Style', value: 'Lalibela cross' }],
    tone: '#2A1F1B', accent: SILVER,
  }),
  product({
    _id: 'p-601', title: 'Pure Whipped Kibe & Rosemary Hair Butter', slug: 'whipped-kibe-rosemary-hair-butter', sku: 'COS-601',
    price: 950, categories: [C.cosmetics], featured: true,
    description: 'Traditional Qibeh whipped with rosemary oil. It softens dry ends and seals in moisture for natural hair.',
    colors: [{ name: 'Natural Cream', hex: CREAM, inStock: true }],
    optionsLabel: 'Volume', options: ['100ml', '250ml'],
    extraDetails: [{ label: 'Ingredients', value: 'Qibeh, rosemary oil, shea butter' }, { label: 'Hair type', value: 'Coily and curly' }, { label: 'Made in', value: 'Addis Ababa' }],
    tone: CREAM, accent: RUBY,
  }),
  product({
    _id: 'p-612', title: 'Ensosila Herbal Steam & Skin Oil', slug: 'ensosila-herbal-steam-skin-oil', sku: 'COS-612',
    price: 780, categories: [C.cosmetics], inStock: false,
    description: 'Ensosila (wild thyme) infused in cold-pressed oil, for facial steaming and body care.',
    colors: [{ name: 'Golden Herbal', hex: GOLD, inStock: false }],
    optionsLabel: 'Volume', options: ['50ml', '100ml'],
    extraDetails: [{ label: 'Ingredients', value: 'Ensosila, sesame oil, vitamin E' }, { label: 'Use', value: 'Steam, face and body' }],
    tone: '#EDE3D1', accent: GOLD,
  }),
];

export const mockCategories: Category[] = baseCategories.map((c) => ({
  ...c,
  productCount: mockProducts.filter((p) => p.categories.some((pc) => pc.slug === c.slug)).length,
}));
