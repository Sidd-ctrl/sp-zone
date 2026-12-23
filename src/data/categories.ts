import type { Category, CategoryId } from '@/types';

import { productImages } from './productImages';

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    short: 'Electronics',
    blurb: 'Sound and screens',
    image: productImages.speaker[0],
  },
  {
    id: 'mobiles',
    name: 'Mobiles & Accessories',
    short: 'Mobiles',
    blurb: 'Phones, power, audio',
    image: productImages.phone[0],
  },
  {
    id: 'fashion',
    name: 'Fashion & Clothing',
    short: 'Fashion',
    blurb: 'Cotton, denim, handloom',
    image: productImages.jacket[0],
  },
  {
    id: 'footwear',
    name: 'Shoes & Footwear',
    short: 'Shoes',
    blurb: 'Run, work, weekend',
    image: productImages.runner[0],
  },
  {
    id: 'home',
    name: 'Home & Kitchen',
    short: 'Home',
    blurb: 'Coffee, clay, counter',
    image: productImages.vase[0],
  },
  {
    id: 'beauty',
    name: 'Beauty & Personal Care',
    short: 'Beauty',
    blurb: 'Serum, cream, soap',
    image: productImages.serum[0],
  },
  {
    id: 'sports',
    name: 'Sports & Fitness',
    short: 'Fitness',
    blurb: 'Lift, stretch, hydrate',
    image: productImages.dumbbells[0],
  },
  {
    id: 'books',
    name: 'Books & Stationery',
    short: 'Books',
    blurb: 'Read it, write it',
    image: productImages.novel[0],
  },
  {
    id: 'gaming',
    name: 'Gaming & Accessories',
    short: 'Gaming',
    blurb: 'Pads, keys, mice',
    image: productImages.controller[0],
  },
  {
    id: 'watches',
    name: 'Watches & Accessories',
    short: 'Watches',
    blurb: 'Wrist, face, pocket',
    image: productImages.watch[0],
  },
];

const byId = new Map(categories.map((category) => [category.id, category]));

export function getCategory(id: string | undefined): Category | undefined {
  return byId.get(id as CategoryId);
}
