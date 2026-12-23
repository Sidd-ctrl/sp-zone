import type { Order, OrderStatus } from '@/types';

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;

export const orderSteps: { status: Exclude<OrderStatus, 'cancelled'>; label: string }[] = [
  { status: 'confirmed', label: 'Order confirmed' },
  { status: 'packed', label: 'Packed' },
  { status: 'shipped', label: 'Shipped' },
  { status: 'out-for-delivery', label: 'Out for delivery' },
  { status: 'delivered', label: 'Delivered' },
];

/** Demo orders finish in ten minutes so every status can be seen. Realistic orders take days. */
const offsets = {
  demo: { standard: [0, 1, 3, 6, 10], express: [0, 1, 2, 3, 5], unit: MINUTE },
  real: { standard: [0, 5, 24, 68, 74], express: [0, 2, 8, 24, 28], unit: HOUR },
} as const;

export function stepTimes(order: Pick<Order, 'createdAt' | 'pace' | 'speed'>): number[] {
  const plan = offsets[order.pace];
  return plan[order.speed].map((offset) => order.createdAt + offset * plan.unit);
}

export function getStepIndex(order: Order, now = Date.now()): number {
  const limit = order.cancelledAt ?? now;
  const times = stepTimes(order);
  let index = 0;
  times.forEach((time, position) => {
    if (limit >= time) index = position;
  });
  return index;
}

export function getStatus(order: Order, now = Date.now()): OrderStatus {
  if (order.cancelledAt) return 'cancelled';
  return orderSteps[getStepIndex(order, now)]?.status ?? 'confirmed';
}

export function canCancel(order: Order, now = Date.now()): boolean {
  return ['confirmed', 'packed', 'shipped'].includes(getStatus(order, now));
}

export function deliveryTime(order: Pick<Order, 'createdAt' | 'pace' | 'speed'>): number {
  const times = stepTimes(order);
  return times[times.length - 1] ?? order.createdAt;
}

export const statusLabels: Record<OrderStatus, string> = {
  confirmed: 'Confirmed',
  packed: 'Packed',
  shipped: 'Shipped',
  'out-for-delivery': 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

/** SPZ-261223-7KQ4M: date plus five characters, checked against existing orders. */
export function createOrderId(existing: string[], now = new Date()): string {
  const stamp = [now.getFullYear() % 100, now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, '0'))
    .join('');
  let id = '';
  do {
    let suffix = '';
    for (let i = 0; i < 5; i += 1) {
      suffix += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
    }
    id = `SPZ-${stamp}-${suffix}`;
  } while (existing.includes(id));
  return id;
}
