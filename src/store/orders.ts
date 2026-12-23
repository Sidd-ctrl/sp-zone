import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Order } from '@/types';
import { canCancel, createOrderId } from '@/utils/orders';
import { deviceStorage, storageKey } from '@/utils/storage';

interface OrdersState {
  orders: Order[];
  place: (order: Omit<Order, 'id' | 'createdAt'>) => Order;
  /** Returns false when the order has moved too far along to cancel. */
  cancel: (id: string, reason: string) => boolean;
  clear: () => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      place: (draft) => {
        const order: Order = {
          ...draft,
          id: createOrderId(get().orders.map((item) => item.id)),
          createdAt: Date.now(),
        };
        set((state) => ({ orders: [order, ...state.orders] }));
        return order;
      },
      cancel: (id, cancelReason) => {
        const order = get().orders.find((item) => item.id === id);
        if (!order || !canCancel(order)) return false;
        set((state) => ({
          orders: state.orders.map((item) =>
            item.id === id ? { ...item, cancelledAt: Date.now(), cancelReason } : item,
          ),
        }));
        return true;
      },
      clear: () => set({ orders: [] }),
    }),
    {
      name: storageKey('orders'),
      version: 1,
      storage: deviceStorage<Pick<OrdersState, 'orders'>>(),
      partialize: ({ orders }) => ({ orders }),
    },
  ),
);

export const useOrder = (id: string | undefined) =>
  useOrders((state) => state.orders.find((order) => order.id === id));
