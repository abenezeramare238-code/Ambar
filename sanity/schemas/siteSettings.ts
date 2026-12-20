import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'storeName', title: 'Store name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string' }),
    defineField({ name: 'logo', title: 'Logo', type: 'image' }),
    defineField({ name: 'whatsappNumber', title: 'WhatsApp number', type: 'string', description: 'International format, digits only, e.g. 251911000000' }),
    defineField({ name: 'telegramUsername', title: 'Telegram username', type: 'string', description: 'Without @' }),
    defineField({ name: 'instagramUsername', title: 'Instagram username', type: 'string', description: 'Without @' }),
    defineField({ name: 'announcementText', title: 'Announcement bar text', type: 'string' }),
    defineField({
      name: 'newsletterFormUrl',
      title: 'Email signup form URL (optional)',
      type: 'url',
      description: 'A form endpoint (Formspree, Mailchimp, etc.). If empty, the signup box sends the email to your WhatsApp.',
    }),
    defineField({
      name: 'heroSlides',
      title: 'Homepage hero slides',
      type: 'array',
      description: 'Leave empty to use the default slides. Use wide photos with the subject on the right.',
      of: [
        {
          type: 'object',
          name: 'heroSlide',
          fields: [
            { name: 'eyebrow', title: 'Small line above headline', type: 'string' },
            { name: 'headline', title: 'Headline (first line)', type: 'string', validation: (r: any) => r.required() },
            { name: 'accentLine', title: 'Headline (gold second line)', type: 'string' },
            { name: 'subtitle', title: 'Subtitle', type: 'string' },
            { name: 'ctaLabel', title: 'Button label', type: 'string' },
            { name: 'ctaHref', title: 'Button link', type: 'string', description: 'e.g. /shop or /category/women' },
            { name: 'secondaryCtaLabel', title: 'Second button label (optional)', type: 'string' },
            { name: 'secondaryCtaHref', title: 'Second button link', type: 'string' },
            { name: 'backgroundImage', title: 'Full-width background photo (optional)', type: 'image', description: 'A wide photo with the people on the right. When set, the text sits on top of it and the round image is not used.', options: { hotspot: true } },
            { name: 'image', title: 'Round image (used when there is no background photo)', type: 'image', options: { hotspot: true } },
          ],
          preview: { select: { title: 'headline', subtitle: 'accentLine', media: 'image' } },
        },
      ],
    }),
    defineField({ name: 'promoTitle', title: 'Promo banner title (optional)', type: 'string', description: 'Used for the offer banner when no product has a sale price.' }),
    defineField({ name: 'promoText', title: 'Promo banner text', type: 'string' }),
    defineField({ name: 'promoCtaLabel', title: 'Promo banner button label', type: 'string' }),
    defineField({ name: 'promoCtaHref', title: 'Promo banner button link', type: 'string', description: 'e.g. /shop or /sale' }),
    defineField({ name: 'footerNote', title: 'Footer note', type: 'text', rows: 3 }),
  ],
  preview: { prepare: () => ({ title: 'Site Settings' }) },
});
