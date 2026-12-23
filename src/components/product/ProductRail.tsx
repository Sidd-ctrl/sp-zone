import { FlatList, StyleSheet } from 'react-native';

import { useGrid } from '@/hooks/useGrid';
import { gutter } from '@/theme/tokens';
import type { Product } from '@/types';

import { ProductCard } from './ProductCard';

/** A horizontal strip of product cards. */
export function ProductRail({ products }: { products: Product[] }) {
  const { railWidth } = useGrid();
  return (
    <FlatList
      horizontal
      data={products}
      keyExtractor={(product) => product.id}
      renderItem={({ item }) => <ProductCard product={item} width={railWidth} />}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      initialNumToRender={4}
      decelerationRate="fast"
      snapToInterval={railWidth + 14}
    />
  );
}

const styles = StyleSheet.create({ content: { gap: 14, paddingHorizontal: gutter } });
