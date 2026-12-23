import { useMemo } from 'react';

import { findCoupon } from '@/data/coupons';
import { getProduct } from '@/data/products';
import { useCart } from '@/store/cart';
import type { CartItem, Coupon, PriceLine, Totals } from '@/types';
import { calculateTotals } from '@/utils/pricing';

export type CartLine = PriceLine & { item: CartItem };

interface CartSummary {
  lines: CartLine[];
  totals: Totals;
  coupon?: Coupon;
  /** Set when a coupon is applied but the cart is too small for it. */
  couponShortfall: number;
}

/** Cart items joined with their products, plus every total. */
export function useCartLines(): CartSummary {
  const items = useCart((state) => state.items);
  const couponCode = useCart((state) => state.couponCode);

  return useMemo(() => {
    const lines = items.flatMap((item) => {
      const product = getProduct(item.productId);
      return product ? [{ product, qty: item.qty, option: item.option, item }] : [];
    });
    const coupon = findCoupon(couponCode);
    const totals = calculateTotals(lines, coupon);
    return {
      lines,
      totals,
      coupon,
      couponShortfall: coupon ? Math.max(0, coupon.minSubtotal - totals.subtotal) : 0,
    };
  }, [items, couponCode]);
}
