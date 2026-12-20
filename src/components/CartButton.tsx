'use client';

import type { Product } from '@/types';
import { useCart } from './CartProvider';
import { Icon } from './icons';

/** Small cart button used on product cards. Adds the first available color/option; change them in the cart. */
export default function CartButton({ product, className = '' }: { product: Product; className?: string }) {
  const { add } = useCart();
  const soldOut = !product.inStock && !product.madeToOrder;
  return (
    <button
      type="button"
      disabled={soldOut}
      onClick={() => add(product)}
      aria-label={soldOut ? `${product.title} is sold out` : `Add ${product.title} to cart`}
      className={`flex h-8 w-8 items-center justify-center rounded-md border border-ruby bg-ivory text-ruby transition-colors hover:bg-ruby hover:text-ivory disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    >
      <Icon name="cart" className="h-4 w-4" />
    </button>
  );
}
