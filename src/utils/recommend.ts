import { products } from '@/data/products';
import type { CategoryId, Product } from '@/types';

import { discountPercent } from './format';

export const trendingProducts = products.filter((product) => product.trending);

export const bestSellers = products
  .filter((product) => product.bestSellerRank !== undefined)
  .sort((a, b) => (a.bestSellerRank ?? 99) - (b.bestSellerRank ?? 99));

export function dayNumber(now = new Date()): number {
  return Math.floor(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / (24 * 60 * 60 * 1000),
  );
}

/** Six of the biggest discounts, a different set each day, never two from one category. */
export function dealsForDay(day: number, count = 6): Product[] {
  const byDiscount = [...products].sort(
    (a, b) => discountPercent(b.price, b.mrp) - discountPercent(a.price, a.mrp),
  );
  const pool = byDiscount.slice(0, 18);
  const start = (day * 5) % pool.length;
  const picked: Product[] = [];
  const seen = new Set<CategoryId>();
  for (let step = 0; step < pool.length && picked.length < count; step += 1) {
    const candidate = pool[(start + step) % pool.length];
    if (candidate && !seen.has(candidate.category)) {
      picked.push(candidate);
      seen.add(candidate.category);
    }
  }
  return picked.sort((a, b) => discountPercent(b.price, b.mrp) - discountPercent(a.price, a.mrp));
}

/** Weighted by what the shopper saved, added to the cart and looked at. */
export function recommendFor(
  signals: { viewed: string[]; wishlist: string[]; cart: string[] },
  count = 6,
): Product[] {
  const affinity = new Map<CategoryId, number>();
  const tagScore = new Map<string, number>();
  const learn = (ids: string[], weight: number) => {
    ids.forEach((id, position) => {
      const product = products.find((item) => item.id === id);
      if (!product) return;
      const value = weight / (1 + position * 0.25);
      affinity.set(product.category, (affinity.get(product.category) ?? 0) + value);
      product.tags.forEach((tag) => tagScore.set(tag, (tagScore.get(tag) ?? 0) + value * 0.4));
    });
  };
  learn(signals.wishlist, 3);
  learn(signals.cart, 2.5);
  learn(signals.viewed, 2);

  const known = new Set([...signals.viewed, ...signals.wishlist, ...signals.cart]);
  return products
    .filter((product) => !known.has(product.id))
    .map((product) => ({
      product,
      score:
        (affinity.get(product.category) ?? 0) +
        product.tags.reduce((sum, tag) => sum + (tagScore.get(tag) ?? 0), 0) +
        product.rating * 0.6,
    }))
    .sort((a, b) => b.score - a.score || b.product.reviewCount - a.product.reviewCount)
    .slice(0, count)
    .map(({ product }) => product);
}

export function relatedTo(product: Product, count = 6): Product[] {
  const tags = new Set(product.tags);
  return products
    .filter((item) => item.id !== product.id)
    .map((item) => ({
      item,
      score:
        (item.category === product.category ? 5 : 0) +
        item.tags.filter((tag) => tags.has(tag)).length +
        (item.brand === product.brand ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score || b.item.rating - a.item.rating)
    .slice(0, count)
    .map(({ item }) => item);
}
