import { useActivity } from './activity';
import { useCart } from './cart';
import { useNotifications } from './notifications';
import { useOrders } from './orders';
import { useSettings } from './settings';
import { useUser } from './user';
import { useWishlist } from './wishlist';

/** Puts every saved store back to how it was on first launch. */
export function resetEverything() {
  useCart.getState().clear();
  useWishlist.getState().clear();
  useOrders.getState().clear();
  useActivity.getState().clearViewed();
  useActivity.getState().clearSearches();
  useUser.getState().reset();
  useSettings.getState().reset();
  useNotifications.getState().reset();
}
