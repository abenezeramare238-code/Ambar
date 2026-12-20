import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  groups: [
    { name: 'main', title: 'Main', default: true },
    { name: 'variants', title: 'Variants' },
    { name: 'details', title: 'Details' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', group: 'main', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'main',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'sku', title: 'SKU', type: 'string', group: 'main', description: 'e.g. HBK-104', validation: (r) => r.required() }),
    defineField({ name: 'price', title: 'Price', type: 'number', group: 'main', validation: (r) => r.required().min(0) }),
    defineField({ name: 'compareAtPrice', title: 'Compare-at price', type: 'number', group: 'main', description: 'Original price shown struck through.' }),
    defineField({ name: 'currency', title: 'Currency', type: 'string', group: 'main', initialValue: 'ETB' }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      group: 'main',
      of: [{ type: 'reference', to: [{ type: 'category' }] }],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      group: 'main',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [{ name: 'alt', title: 'Alt text', type: 'string' }],
        },
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 5, group: 'main' }),
    defineField({ name: 'inStock', title: 'In stock', type: 'boolean', group: 'main', initialValue: true }),
    defineField({ name: 'featured', title: 'Featured on homepage', type: 'boolean', group: 'main', initialValue: false }),
    defineField({
      name: 'madeToOrder',
      title: 'Made to order',
      type: 'boolean',
      group: 'main',
      description: 'Custom-tailored outfits. Shows a "Made to Order" badge.',
      initialValue: false,
    }),
    defineField({
      name: 'leadTime',
      title: 'Made-to-order lead time',
      type: 'string',
      group: 'main',
      initialValue: '5–7 Days',
      hidden: ({ document }) => !document?.madeToOrder,
    }),
    defineField({
      name: 'variants',
      title: 'Variants',
      type: 'object',
      group: 'variants',
      fields: [
        defineField({
          name: 'colors',
          title: 'Colors / Tibeb styles',
          type: 'array',
          of: [
            {
              type: 'object',
              name: 'colorVariant',
              fields: [
                { name: 'name', title: 'Name', type: 'string', description: 'e.g. Pure White Shemma, Gold Tibeb, Ruby Border', validation: (r: any) => r.required() },
                { name: 'hex', title: 'Hex color', type: 'string', description: 'e.g. #7E1511', validation: (r: any) => r.required().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, { name: 'hex color' }) },
                { name: 'inStock', title: 'In stock', type: 'boolean', initialValue: true },
              ],
              preview: { select: { title: 'name', subtitle: 'hex' } },
            },
          ],
        }),
        defineField({
          name: 'optionsLabel',
          title: 'Options label',
          type: 'string',
          description: 'Size, Shade, Volume, Fit…',
          initialValue: 'Size',
        }),
        defineField({
          name: 'options',
          title: 'Options',
          type: 'array',
          of: [{ type: 'string' }],
          description: 'e.g. S, M, L, XL, Custom Measurements — or 100ml, 250ml',
        }),
      ],
    }),
    defineField({
      name: 'extraDetails',
      title: 'Craftsmanship details',
      type: 'array',
      group: 'details',
      of: [
        {
          type: 'object',
          name: 'detail',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'value', title: 'Value', type: 'string' },
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        },
      ],
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'sku', media: 'images.0' } },
});
