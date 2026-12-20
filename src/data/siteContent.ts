/**
 * Placeholder switch. When true, the design shows the mockup's decorative extras:
 * the "Loved by 10K+ Women" badge, wishlist hearts, the cart/account icons, and the
 * perks strip (offers, secure payments, 24/7 support, loyalty rewards).
 * Set to false to hide them, or edit the wording below so it matches what you really offer.
 */
export const ui = { showPlaceholders: true };

export const socialProof = { text: 'Loved by 10K+ Women', rating: '4.8', reviews: '2.5K Reviews' };

// Card under the hero (real, accurate to a chat-order shop).
export const trustPrimary = [
  { icon: 'shield', title: 'Premium Quality', sub: 'Handwoven & hand-embroidered' },
  { icon: 'truck', title: 'Easy Delivery', sub: 'We confirm delivery in chat' },
  { icon: 'ruler', title: 'Custom Fit', sub: 'Made-to-measure available' },
  { icon: 'award', title: 'Clear Prices', sub: 'Every price shown in ETB' },
] as const;

// Strip at the bottom of the page (placeholder wording from the mockup).
export const perks = [
  { icon: 'gift', title: 'Exclusive Offers', sub: 'Save more every day' },
  { icon: 'tag', title: 'Secure Payments', sub: '100% safe & secure' },
  { icon: 'headset', title: '24/7 Support', sub: "We're here to help" },
  { icon: 'crown', title: 'Loyalty Rewards', sub: 'Earn points & get rewards' },
] as const;
