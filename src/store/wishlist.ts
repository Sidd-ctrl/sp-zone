import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { deviceStorage, storageKey } from '@/utils/storage';

interface WishlistState {
  ids: string[];
  /** Returns true when the product is now saved. */
  toggle: (productId: string) => boolean;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const saved = get().ids.includes(productId);
        set((state) => ({
          ids: saved ? state.ids.filter((id) => id !== productId) : [productId, ...state.ids],
        }));
        return !saved;
      },
      remove: (productId) => set((state) => ({ ids: state.ids.filter((id) => id !== productId) })),
      clear: () => set({ ids: [] }),
    }),
    {
      name: storageKey('wishlist'),
      version: 1,
      storage: deviceStorage<Pick<WishlistState, 'ids'>>(),
      partialize: ({ ids }) => ({ ids }),
    },
  ),
);

export const useIsWishlisted = (productId: string) =>
  useWishlist((state) => state.ids.includes(productId));
