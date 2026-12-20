// All queries run at BUILD time only (static export). Drafts are excluded.
const PUBLISHED = `!(_id in path("drafts.**"))`;

const PRODUCT_PROJECTION = `{
  _id,
  _createdAt,
  title,
  "slug": slug.current,
  sku,
  price,
  compareAtPrice,
  "currency": coalesce(currency, "ETB"),
  "categories": coalesce(categories[]->{ title, "slug": slug.current }, []),
  "images": coalesce(images[]{ "url": asset->url + "?w=1200&fit=max&auto=format", "alt": coalesce(alt, ^.title) }, []),
  "description": coalesce(description, ""),
  "inStock": coalesce(inStock, true),
  "featured": coalesce(featured, false),
  "madeToOrder": coalesce(madeToOrder, false),
  leadTime,
  "colors": coalesce(variants.colors[]{ name, hex, "inStock": coalesce(inStock, true) }, []),
  "optionsLabel": coalesce(variants.optionsLabel, "Size"),
  "options": coalesce(variants.options, []),
  "extraDetails": coalesce(extraDetails[defined(label)]{ label, value }, [])
}`;

export const PRODUCTS_QUERY = `*[_type == "product" && ${PUBLISHED} && defined(slug.current)] | order(featured desc, _createdAt desc) ${PRODUCT_PROJECTION}`;

// Only categories that contain at least one published product
export const CATEGORIES_QUERY = `*[_type == "category" && ${PUBLISHED} && defined(slug.current)
  && count(*[_type == "product" && ${PUBLISHED} && references(^._id)]) > 0] | order(sortOrder asc, title asc) {
  _id,
  title,
  "slug": slug.current,
  amharicSubtitle,
  description,
  "imageUrl": image.asset->url + "?w=800&fit=max&auto=format",
  "sortOrder": coalesce(sortOrder, 100),
  "productCount": count(*[_type == "product" && ${PUBLISHED} && references(^._id)])
}`;

export const SETTINGS_QUERY = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  storeName, tagline, "logoUrl": logo.asset->url, whatsappNumber, telegramUsername,
  instagramUsername, announcementText, footerNote, newsletterFormUrl,
  promoTitle, promoText, promoCtaLabel, promoCtaHref,
  "heroSlides": heroSlides[]{ eyebrow, headline, accentLine, subtitle, ctaLabel, ctaHref, overlayText,
    "backgroundUrl": backgroundImage.asset->url + "?w=2400&fit=max&auto=format", secondaryCtaLabel, secondaryCtaHref,
    "imageUrl": image.asset->url + "?w=1600&fit=max&auto=format" }
}`;
