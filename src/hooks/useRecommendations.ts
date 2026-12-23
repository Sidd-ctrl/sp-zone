import { useMemo } from 'react';

import { useActivity } from '@/store/activity';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import type { Product } from '@/types';
import { recommendFor } from '@/utils/recommend';

/** Picks based on what was viewed, saved and added to the cart on this device. */
export function useRecommendations(count = 6): Product[] {
  const viewed = useActivity((state) => state.viewed);
  const wishlist = useWishlist((state) => state.ids);
  const items = useCart((state) => state.items);
  return useMemo(
    () => recommendFor({ viewed, wishlist, cart: items.map((item) => item.productId) }, count),
    [viewed, wishlist, items, count],
  );
}
