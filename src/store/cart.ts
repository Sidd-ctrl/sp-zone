import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { getProduct } from '@/data/products';
import type { CartItem } from '@/types';
import { maxQuantity } from '@/utils/pricing';
import { deviceStorage, storageKey } from '@/utils/storage';

export const cartKey = (productId: string, option?: string) =>
  option ? `${productId}::${option}` : productId;

export type AddResult = 'added' | 'limit' | 'unavailable';

interface CartState {
  items: CartItem[];
  couponCode: string | null;
  add: (productId: string, option?: string, qty?: number) => AddResult;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  restore: (item: CartItem, position: number) => void;
  setCoupon: (code: string | null) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,

      add: (productId, option, qty = 1) => {
        const product = getProduct(productId);
        if (!product || product.stock < 1) return 'unavailable';
        const key = cartKey(productId, option);
        const limit = maxQuantity(product.stock);
        const { items } = get();
        const existing = items.find((item) => item.key === key);
        const current = existing?.qty ?? 0;
        if (current >= limit) return 'limit';
        const nextQty = Math.min(current + qty, limit);
        set({
          items: existing
            ? items.map((item) => (item.key === key ? { ...item, qty: nextQty } : item))
            : [{ key, productId, option, qty: nextQty }, ...items],
        });
        return current + qty > limit ? 'limit' : 'added';
      },

      setQty: (key, qty) =>
        set((state) => ({
          items: state.items.map((item) => {
            if (item.key !== key) return item;
            const limit = maxQuantity(getProduct(item.productId)?.stock ?? 1);
            return { ...item, qty: Math.max(1, Math.min(qty, limit)) };
          }),
        })),

      remove: (key) => set((state) => ({ items: state.items.filter((item) => item.key !== key) })),

      restore: (item, position) =>
        set((state) => {
          if (state.items.some((entry) => entry.key === item.key)) return state;
          const items = [...state.items];
          items.splice(Math.min(position, items.length), 0, item);
          return { items };
        }),

      setCoupon: (couponCode) => set({ couponCode }),
      clear: () => set({ items: [], couponCode: null }),
    }),
    {
      name: storageKey('cart'),
      version: 1,
      storage: deviceStorage<Pick<CartState, 'items' | 'couponCode'>>(),
      partialize: ({ items, couponCode }) => ({ items, couponCode }),
    },
  ),
);

export const useCartCount = () =>
  useCart((state) => state.items.reduce((sum, item) => sum + item.qty, 0));
