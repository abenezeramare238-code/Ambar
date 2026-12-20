'use client';

import CartProvider from './CartProvider';
import LikesProvider from './LikesProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LikesProvider>
      <CartProvider>{children}</CartProvider>
    </LikesProvider>
  );
}
