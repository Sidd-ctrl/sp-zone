import type { ReactElement } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GRID_GAP, useGrid } from '@/hooks/useGrid';
import { gutter } from '@/theme/tokens';
import type { Product } from '@/types';

import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  header?: ReactElement | null;
  empty?: ReactElement | null;
}

export function ProductGrid({ products, header, empty }: ProductGridProps) {
  const { columns, cardWidth } = useGrid();
  const insets = useSafeAreaInsets();
  return (
    <FlatList
      key={columns}
      data={products}
      numColumns={columns}
      keyExtractor={(product) => product.id}
      renderItem={({ item }) => <ProductCard product={item} width={cardWidth} />}
      columnWrapperStyle={styles.row}
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}
      ListHeaderComponent={header ?? undefined}
      ListEmptyComponent={empty ?? undefined}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      initialNumToRender={6}
      windowSize={7}
    />
  );
}

const styles = StyleSheet.create({
  row: { gap: GRID_GAP, paddingHorizontal: gutter },
  content: { rowGap: 24, paddingTop: 8 },
});
