import type { Coupon } from '@/types';

export const coupons: Coupon[] = [
  {
    code: 'ZONE10',
    title: '10% off, up to ₹750',
    terms: 'On orders of ₹999 or more',
    minSubtotal: 999,
    discount: (subtotal) => Math.min(Math.round(subtotal * 0.1), 750),
  },
  {
    code: 'HELLO150',
    title: '₹150 off',
    terms: 'On orders of ₹799 or more',
    minSubtotal: 799,
    discount: () => 150,
  },
  {
    code: 'BIGCART',
    title: '₹1,500 off',
    terms: 'On orders of ₹15,000 or more',
    minSubtotal: 15000,
    discount: () => 1500,
  },
];

export function findCoupon(code: string | undefined | null): Coupon | undefined {
  if (!code) return undefined;
  const wanted = code.trim().toUpperCase();
  return coupons.find((coupon) => coupon.code === wanted);
}
