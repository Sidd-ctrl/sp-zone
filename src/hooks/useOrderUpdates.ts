import { useEffect } from 'react';

import { useNotifications } from '@/store/notifications';
import { useOrders } from '@/store/orders';
import { getStepIndex, orderSteps } from '@/utils/orders';

const messages = [
  '',
  'Your items are packed and waiting for pickup.',
  'Your order is on its way to your city.',
  'Your order is out for delivery. Keep your phone nearby.',
  'Your order has been delivered. Enjoy.',
];

/** Adds an in-app notification whenever a demo order reaches its next step. */
export function useOrderUpdates(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return undefined;
    const check = () => {
      const { announced, announceStep, push } = useNotifications.getState();
      useOrders.getState().orders.forEach((order) => {
        if (order.cancelledAt) return;
        const step = getStepIndex(order);
        if (step <= (announced[order.id] ?? 0)) return;
        announceStep(order.id, step);
        push({
          kind: 'order',
          title: orderSteps[step]?.label ?? 'Order update',
          body: `${order.id}. ${messages[step] ?? ''}`,
          href: `/orders/${order.id}`,
        });
      });
    };
    check();
    const timer = setInterval(check, 15000);
    return () => clearInterval(timer);
  }, [enabled]);
}
