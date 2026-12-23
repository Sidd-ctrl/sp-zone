import { useMemo } from 'react';

import { getProduct } from '@/data/products';
import { useActivity } from '@/store/activity';
import type { Product } from '@/types';

/** Products seen on this device, newest first. */
export function useRecentProducts(exceptId?: string): Product[] {
  const viewed = useActivity((state) => state.viewed);
  return useMemo(
    () =>
      viewed.flatMap((id) => {
        const product = id === exceptId ? undefined : getProduct(id);
        return product ? [product] : [];
      }),
    [viewed, exceptId],
  );
}
