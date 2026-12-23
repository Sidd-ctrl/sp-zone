import { useRouter } from 'expo-router';
import { useCallback } from 'react';

import { getProduct } from '@/data/products';
import { openCart } from '@/navigation/openCart';
import { useCart } from '@/store/cart';
import { showToast, useUi } from '@/store/ui';
import { useWishlist } from '@/store/wishlist';
import { maxQuantity } from '@/utils/pricing';

interface AddOptions {
  option?: string;
  qty?: number;
  fromWishlist?: boolean;
}

/** Add to cart, buy now and wishlist, with size prompts and toasts handled in one place. */
export function useShopActions() {
  const router = useRouter();

  const addToCart = useCallback(
    (productId: string, { option, qty = 1, fromWishlist }: AddOptions = {}): boolean => {
      const product = getProduct(productId);
      if (!product) return false;
      if (product.option && !option) {
        useUi.getState().requestOption({ productId, intent: 'cart', fromWishlist, qty });
        return false;
      }
      const result = useCart.getState().add(productId, option, qty);
      if (result === 'unavailable') {
        showToast({ message: 'This item is out of stock', icon: 'circle-alert' });
        return false;
      }
      if (fromWishlist) useWishlist.getState().remove(productId);
      showToast({
        message:
          result === 'limit'
            ? `You can order up to ${maxQuantity(product.stock)} of these`
            : fromWishlist
              ? 'Moved to cart'
              : 'Added to cart',
        icon: result === 'limit' ? 'circle-alert' : 'check',
        actionLabel: 'View cart',
        onAction: () => openCart(router),
      });
      return true;
    },
    [router],
  );

  const buyNow = useCallback(
    (productId: string, { option, qty = 1 }: AddOptions = {}) => {
      const product = getProduct(productId);
      if (!product || product.stock < 1) {
        showToast({ message: 'This item is out of stock', icon: 'circle-alert' });
        return;
      }
      if (product.option && !option) {
        useUi.getState().requestOption({ productId, intent: 'buy', qty });
        return;
      }
      router.push({
        pathname: '/checkout',
        params: { buy: productId, qty: String(qty), ...(option ? { option } : {}) },
      });
    },
    [router],
  );

  const toggleWishlist = useCallback((productId: string) => {
    const saved = useWishlist.getState().toggle(productId);
    showToast({
      message: saved ? 'Saved to wishlist' : 'Removed from wishlist',
      icon: 'heart',
      actionLabel: saved ? undefined : 'Undo',
      onAction: saved ? undefined : () => useWishlist.getState().toggle(productId),
    });
  }, []);

  return { addToCart, buyNow, toggleWishlist };
}
