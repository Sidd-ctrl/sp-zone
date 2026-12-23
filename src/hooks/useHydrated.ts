import { useEffect, useState } from 'react';

import { useActivity } from '@/store/activity';
import { useCart } from '@/store/cart';
import { useNotifications } from '@/store/notifications';
import { useOrders } from '@/store/orders';
import { useSettings } from '@/store/settings';
import { useUser } from '@/store/user';
import { useWishlist } from '@/store/wishlist';

const stores = [
  useCart,
  useWishlist,
  useOrders,
  useUser,
  useActivity,
  useSettings,
  useNotifications,
];

const allReady = () => stores.every((store) => store.persist.hasHydrated());

/** True once every saved store has loaded. Gives up waiting after three seconds. */
export function useHydrated(): boolean {
  const [ready, setReady] = useState(allReady);

  useEffect(() => {
    if (ready) return undefined;
    const check = () => {
      if (allReady()) setReady(true);
    };
    const unsubscribe = stores.map((store) => store.persist.onFinishHydration(check));
    const timeout = setTimeout(() => setReady(true), 3000);
    check();
    return () => {
      unsubscribe.forEach((stop) => stop());
      clearTimeout(timeout);
    };
  }, [ready]);

  return ready;
}
