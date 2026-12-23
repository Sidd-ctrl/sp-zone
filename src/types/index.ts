import type { ImageSourcePropType } from 'react-native';

export type CategoryId =
  | 'electronics'
  | 'mobiles'
  | 'fashion'
  | 'footwear'
  | 'home'
  | 'beauty'
  | 'sports'
  | 'books'
  | 'gaming'
  | 'watches';

export interface Category {
  id: CategoryId;
  /** Full name, used on headers and filters. */
  name: string;
  /** Short name, used where space is tight. */
  short: string;
  blurb: string;
  image: ImageSourcePropType;
}

export interface ProductOption {
  label: string;
  values: string[];
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  description: string;
  highlights: string[];
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  stock: number;
  specs: [label: string, value: string][];
  images: ImageSourcePropType[];
  option?: ProductOption;
  tags: string[];
  trending?: boolean;
  bestSellerRank?: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  daysAgo: number;
}

export interface CartItem {
  /** productId plus the chosen option, so two sizes are two lines. */
  key: string;
  productId: string;
  option?: string;
  qty: number;
}

export interface PriceLine {
  product: Product;
  qty: number;
  option?: string;
}

export interface Totals {
  itemCount: number;
  mrpTotal: number;
  productDiscount: number;
  subtotal: number;
  couponDiscount: number;
  delivery: number;
  total: number;
  savings: number;
}

export interface Coupon {
  code: string;
  title: string;
  terms: string;
  minSubtotal: number;
  discount: (subtotal: number) => number;
}

export type AddressLabel = 'Home' | 'Work' | 'Other';

export interface Address {
  id: string;
  label: AddressLabel;
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
}

export type PaymentMethod = 'cod' | 'demo-upi';
export type DeliverySpeed = 'standard' | 'express';
export type TrackingPace = 'demo' | 'real';
export type OrderStatus =
  'confirmed' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  option?: string;
  price: number;
  mrp: number;
  qty: number;
}

export interface Order {
  id: string;
  createdAt: number;
  items: OrderItem[];
  address: Address;
  contact: UserProfile;
  payment: PaymentMethod;
  speed: DeliverySpeed;
  pace: TrackingPace;
  couponCode?: string;
  totals: Totals;
  cancelledAt?: number;
  cancelReason?: string;
}

export interface AppNotification {
  id: string;
  kind: 'order' | 'offer' | 'account';
  title: string;
  body: string;
  createdAt: number;
  read: boolean;
  href?: string;
}

export type SortKey = 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'discount';

export interface Filters {
  categories: CategoryId[];
  minPrice?: number;
  maxPrice?: number;
  minDiscount: number;
  minRating: number;
}
