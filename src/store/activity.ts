import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { deviceStorage, storageKey } from '@/utils/storage';

const MAX_VIEWED = 20;
const MAX_SEARCHES = 6;

interface ActivityState {
  viewed: string[];
  searches: string[];
  recordView: (productId: string) => void;
  removeView: (productId: string) => void;
  recordSearch: (query: string) => void;
  removeSearch: (query: string) => void;
  clearViewed: () => void;
  clearSearches: () => void;
}

export const useActivity = create<ActivityState>()(
  persist(
    (set) => ({
      viewed: [],
      searches: [],
      recordView: (productId) =>
        set((state) =>
          state.viewed[0] === productId
            ? state
            : {
                viewed: [productId, ...state.viewed.filter((id) => id !== productId)].slice(
                  0,
                  MAX_VIEWED,
                ),
              },
        ),
      removeView: (productId) =>
        set((state) => ({ viewed: state.viewed.filter((id) => id !== productId) })),
      recordSearch: (query) => {
        const clean = query.trim();
        if (clean.length < 2) return;
        set((state) => ({
          searches: [
            clean,
            ...state.searches.filter((item) => item.toLowerCase() !== clean.toLowerCase()),
          ].slice(0, MAX_SEARCHES),
        }));
      },
      removeSearch: (query) =>
        set((state) => ({ searches: state.searches.filter((item) => item !== query) })),
      clearViewed: () => set({ viewed: [] }),
      clearSearches: () => set({ searches: [] }),
    }),
    {
      name: storageKey('activity'),
      version: 1,
      storage: deviceStorage<Pick<ActivityState, 'viewed' | 'searches'>>(),
      partialize: ({ viewed, searches }) => ({ viewed, searches }),
    },
  ),
);
