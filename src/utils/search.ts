import { categories, getCategory } from '@/data/categories';
import { products } from '@/data/products';
import type { CategoryId, Filters, Product, SortKey } from '@/types';

import { discountPercent } from './format';

export const emptyFilters: Filters = { categories: [], minDiscount: 0, minRating: 0 };

export const sortLabels: Record<SortKey, string> = {
  relevance: 'Relevance',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  rating: 'Highest rated',
  discount: 'Biggest discount',
};

const normalise = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9₹]+/g, ' ')
    .trim();

interface IndexEntry {
  product: Product;
  name: string[];
  brand: string[];
  category: string[];
  tags: string[];
}

const index: IndexEntry[] = products.map((product) => {
  const category = getCategory(product.category);
  return {
    product,
    name: normalise(product.name).split(' '),
    brand: normalise(product.brand).split(' '),
    category: normalise(`${category?.name ?? ''} ${category?.short ?? ''}`).split(' '),
    tags: product.tags.flatMap((tag) => normalise(tag).split(' ')),
  };
});

/** True when the words differ by at most one typed character. */
function nearlyEqual(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) return false;
    if (a.length > b.length) i += 1;
    else if (b.length > a.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function scoreWord(word: string, candidates: string[], weight: number): number {
  let best = 0;
  for (const candidate of candidates) {
    if (!candidate) continue;
    if (candidate === word) return weight;
    if (candidate.startsWith(word)) best = Math.max(best, weight * 0.8);
    else if (word.length >= 3 && candidate.includes(word)) best = Math.max(best, weight * 0.5);
    else if (word.length >= 4 && nearlyEqual(word, candidate)) best = Math.max(best, weight * 0.4);
  }
  return best;
}

/** Every typed word has to match something, so extra words narrow the results. */
function relevance(entry: IndexEntry, words: string[]): number {
  let total = 0;
  for (const word of words) {
    const score = Math.max(
      scoreWord(word, entry.name, 10),
      scoreWord(word, entry.tags, 7),
      scoreWord(word, entry.brand, 7),
      scoreWord(word, entry.category, 5),
    );
    if (score === 0) return 0;
    total += score;
  }
  return total;
}

const STOP_WORDS = new Set(['for', 'and', 'the', 'with', 'of', 'in', 'a', 'an']);

export function searchProducts(query: string, filters: Filters, sort: SortKey): Product[] {
  const words = normalise(query)
    .split(' ')
    .filter((word) => word && !STOP_WORDS.has(word));

  const matches = index
    .map((entry) => ({ product: entry.product, score: relevance(entry, words) }))
    .filter(({ product, score }) => {
      if (words.length > 0 && score === 0) return false;
      if (filters.categories.length > 0 && !filters.categories.includes(product.category))
        return false;
      if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;
      if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;
      if (discountPercent(product.price, product.mrp) < filters.minDiscount) return false;
      return product.rating >= filters.minRating;
    });

  matches.sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.product.price - b.product.price;
      case 'price-desc':
        return b.product.price - a.product.price;
      case 'rating':
        return b.product.rating - a.product.rating || b.product.reviewCount - a.product.reviewCount;
      case 'discount':
        return (
          discountPercent(b.product.price, b.product.mrp) -
          discountPercent(a.product.price, a.product.mrp)
        );
      default:
        return b.score - a.score || b.product.reviewCount - a.product.reviewCount;
    }
  });

  return matches.map(({ product }) => product);
}

export function countActiveFilters(filters: Filters, lockedCategory?: CategoryId): number {
  return (
    (lockedCategory ? 0 : filters.categories.length) +
    (filters.minPrice !== undefined || filters.maxPrice !== undefined ? 1 : 0) +
    (filters.minDiscount > 0 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0)
  );
}

export type Suggestion =
  | { kind: 'category'; id: CategoryId; label: string }
  | { kind: 'product'; id: string; label: string; product: Product };

export function getSuggestions(query: string, limit = 7): Suggestion[] {
  const clean = normalise(query);
  if (!clean) return [];
  const categoryHits: Suggestion[] = categories
    .filter((category) =>
      normalise(category.name)
        .split(' ')
        .some((word) => word.startsWith(clean)),
    )
    .slice(0, 2)
    .map((category) => ({ kind: 'category', id: category.id, label: category.name }));
  const productHits: Suggestion[] = searchProducts(query, emptyFilters, 'relevance')
    .slice(0, limit - categoryHits.length)
    .map((product) => ({ kind: 'product', id: product.id, label: product.name, product }));
  return [...categoryHits, ...productHits];
}

export const popularSearches = [
  'Headphones',
  'Running shoes',
  'Kurta',
  'Skincare',
  'Coffee',
  'Gift',
];
