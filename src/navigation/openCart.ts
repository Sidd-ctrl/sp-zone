import type { useRouter } from 'expo-router';

let tabsVisible = true;

/** The tab layout reports whether the tabs are the screen on top. */
export function setTabsVisible(visible: boolean) {
  tabsVisible = visible;
}

/**
 * From a tab this switches to the Cart tab. From any screen above the tabs it opens the cart
 * on top, so Back returns to the product or list the shopper was looking at.
 */
export function openCart(router: ReturnType<typeof useRouter>) {
  router.navigate(tabsVisible ? '/cart' : '/bag');
}
