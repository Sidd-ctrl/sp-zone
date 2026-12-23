import type { Coupon, DeliverySpeed, PriceLine, Totals } from '@/types';

export const FREE_DELIVERY_FROM = 999;
export const DELIVERY_FEE = 49;
export const EXPRESS_FEE = 99;
export const MAX_PER_ITEM = 10;

/** The single source of truth for every total shown in the cart, at checkout and on orders. */
export function calculateTotals(
  lines: PriceLine[],
  coupon?: Coupon,
  speed: DeliverySpeed = 'standard',
): Totals {
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);
  const mrpTotal = lines.reduce((sum, line) => sum + line.product.mrp * line.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const productDiscount = mrpTotal - subtotal;
  const couponDiscount =
    coupon && subtotal >= coupon.minSubtotal ? Math.min(coupon.discount(subtotal), subtotal) : 0;
  const base = itemCount === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const delivery = base + (itemCount > 0 && speed === 'express' ? EXPRESS_FEE : 0);
  return {
    itemCount,
    mrpTotal,
    productDiscount,
    subtotal,
    couponDiscount,
    delivery,
    total: subtotal - couponDiscount + delivery,
    savings: productDiscount + couponDiscount,
  };
}

export function maxQuantity(stock: number): number {
  return Math.min(stock, MAX_PER_ITEM);
}
