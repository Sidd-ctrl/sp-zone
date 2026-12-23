import type { ImageSourcePropType } from 'react-native';

/**
 * Every product photo in the app. Metro needs static require() calls, so the list is explicit.
 * All files are WebP. Sources and licences: assets/CREDITS.md
 */
const images = {
  bottle: [
    require('../../assets/products/bottle-1.webp'),
    require('../../assets/products/bottle-2.webp'),
  ],
  chelsea: [
    require('../../assets/products/chelsea-1.webp'),
    require('../../assets/products/chelsea-2.webp'),
  ],
  controller: [
    require('../../assets/products/controller-1.webp'),
    require('../../assets/products/controller-2.webp'),
  ],
  cream: [
    require('../../assets/products/cream-1.webp'),
    require('../../assets/products/cream-2.webp'),
  ],
  dumbbells: [
    require('../../assets/products/dumbbells-1.webp'),
    require('../../assets/products/dumbbells-2.webp'),
  ],
  earbuds: [
    require('../../assets/products/earbuds-1.webp'),
    require('../../assets/products/earbuds-2.webp'),
  ],
  headphones: [
    require('../../assets/products/headphones-1.webp'),
    require('../../assets/products/headphones-2.webp'),
  ],
  jacket: [
    require('../../assets/products/jacket-1.webp'),
    require('../../assets/products/jacket-2.webp'),
  ],
  kettle: [
    require('../../assets/products/kettle-1.webp'),
    require('../../assets/products/kettle-2.webp'),
  ],
  keyboard: [
    require('../../assets/products/keyboard-1.webp'),
    require('../../assets/products/keyboard-2.webp'),
  ],
  kurta: [
    require('../../assets/products/kurta-1.webp'),
    require('../../assets/products/kurta-2.webp'),
  ],
  laptop: [
    require('../../assets/products/laptop-1.webp'),
    require('../../assets/products/laptop-2.webp'),
  ],
  loafers: [
    require('../../assets/products/loafers-1.webp'),
    require('../../assets/products/loafers-2.webp'),
  ],
  mouse: [
    require('../../assets/products/mouse-1.webp'),
    require('../../assets/products/mouse-2.webp'),
  ],
  mug: [require('../../assets/products/mug-1.webp'), require('../../assets/products/mug-2.webp')],
  notebook: [
    require('../../assets/products/notebook-1.webp'),
    require('../../assets/products/notebook-2.webp'),
  ],
  novel: [
    require('../../assets/products/novel-1.webp'),
    require('../../assets/products/novel-2.webp'),
  ],
  pen: [require('../../assets/products/pen-1.webp'), require('../../assets/products/pen-2.webp')],
  phone: [
    require('../../assets/products/phone-1.webp'),
    require('../../assets/products/phone-2.webp'),
  ],
  powerbank: [
    require('../../assets/products/powerbank-1.webp'),
    require('../../assets/products/powerbank-2.webp'),
  ],
  runner: [
    require('../../assets/products/runner-1.webp'),
    require('../../assets/products/runner-2.webp'),
  ],
  serum: [
    require('../../assets/products/serum-1.webp'),
    require('../../assets/products/serum-2.webp'),
  ],
  soap: [
    require('../../assets/products/soap-1.webp'),
    require('../../assets/products/soap-2.webp'),
  ],
  speaker: [
    require('../../assets/products/speaker-1.webp'),
    require('../../assets/products/speaker-2.webp'),
  ],
  sunglasses: [
    require('../../assets/products/sunglasses-1.webp'),
    require('../../assets/products/sunglasses-2.webp'),
  ],
  tee: [require('../../assets/products/tee-1.webp'), require('../../assets/products/tee-2.webp')],
  vase: [
    require('../../assets/products/vase-1.webp'),
    require('../../assets/products/vase-2.webp'),
  ],
  wallet: [
    require('../../assets/products/wallet-1.webp'),
    require('../../assets/products/wallet-2.webp'),
  ],
  watch: [
    require('../../assets/products/watch-1.webp'),
    require('../../assets/products/watch-2.webp'),
  ],
  yogamat: [
    require('../../assets/products/yogamat-1.webp'),
    require('../../assets/products/yogamat-2.webp'),
  ],
} satisfies Record<string, ImageSourcePropType[]>;

export type ProductImageKey = keyof typeof images;

export const productImages: Record<ProductImageKey, ImageSourcePropType[]> = images;
