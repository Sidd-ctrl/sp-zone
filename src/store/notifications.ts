import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { AppNotification } from '@/types';
import { deviceStorage, storageKey } from '@/utils/storage';

import { useSettings } from './settings';

interface NotificationsState {
  items: AppNotification[];
  seeded: boolean;
  /** Last delivery step announced for each order, so an update is only sent once. */
  announced: Record<string, number>;
  push: (item: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => void;
  announceStep: (orderId: string, step: number) => void;
  seedOnce: () => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  remove: (id: string) => void;
  clear: () => void;
  reset: () => void;
}

let counter = 0;
const nextId = () => {
  counter += 1;
  return `n-${Date.now().toString(36)}-${counter}`;
};

export const useNotifications = create<NotificationsState>()(
  persist(
    (set, get) => ({
      items: [],
      seeded: false,
      announced: {},
      push: (item) => {
        const settings = useSettings.getState();
        if (item.kind === 'order' && !settings.orderUpdates) return;
        if (item.kind === 'offer' && !settings.offerAlerts) return;
        set((state) => ({
          items: [
            { ...item, id: nextId(), createdAt: Date.now(), read: false },
            ...state.items,
          ].slice(0, 50),
        }));
      },
      announceStep: (orderId, step) =>
        set((state) => ({ announced: { ...state.announced, [orderId]: step } })),
      seedOnce: () => {
        if (get().seeded) return;
        set({
          seeded: true,
          items: [
            {
              id: nextId(),
              kind: 'offer',
              title: 'ZONE10 takes 10% off',
              body: 'Use it in your cart on orders of ₹999 or more.',
              createdAt: Date.now(),
              read: false,
              href: '/cart',
            },
            {
              id: nextId(),
              kind: 'account',
              title: 'Welcome to SP-ZONE',
              body: 'Your demo profile is ready. Add your own name and address any time.',
              createdAt: Date.now(),
              read: false,
              href: '/profile-edit',
            },
          ],
        });
      },
      markRead: (id) =>
        set((state) => ({
          items: state.items.map((item) => (item.id === id ? { ...item, read: true } : item)),
        })),
      markAllRead: () =>
        set((state) => ({ items: state.items.map((item) => ({ ...item, read: true })) })),
      remove: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
      clear: () => set({ items: [] }),
      reset: () => {
        set({ items: [], seeded: false, announced: {} });
        get().seedOnce();
      },
    }),
    {
      name: storageKey('notifications'),
      version: 1,
      storage: deviceStorage<Pick<NotificationsState, 'items' | 'seeded' | 'announced'>>(),
      partialize: ({ items, seeded, announced }) => ({ items, seeded, announced }),
    },
  ),
);

export const useUnreadCount = () =>
  useNotifications((state) => state.items.filter((item) => !item.read).length);
