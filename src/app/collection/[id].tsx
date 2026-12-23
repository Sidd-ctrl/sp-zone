import { useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { CartHeaderButton } from '@/components/layout/CartHeaderButton';
import { NotFound } from '@/components/layout/NotFound';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Header, ProductGridSkeleton, Text } from '@/components/ui';
import { products } from '@/data/products';
import { useGrid } from '@/hooks/useGrid';
import { useRecommendations } from '@/hooks/useRecommendations';
import { useSettled } from '@/hooks/useSettled';
import { colors, gutter } from '@/theme/tokens';
import type { Product } from '@/types';
import { bestSellers, dayNumber, dealsForDay, trendingProducts } from '@/utils/recommend';

interface Collection {
  title: string;
  note: string;
  products: Product[];
}

export default function CollectionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recommended = useRecommendations(12);
  const { cardWidth } = useGrid();
  const settled = useSettled();

  const collection = useMemo<Collection | undefined>(() => {
    switch (id) {
      case 'trending':
        return {
          title: 'Trending now',
          note: 'Popular picks across the store',
          products: trendingProducts,
        };
      case 'best-sellers':
        return { title: 'Best sellers', note: 'Ranked by sample sales', products: bestSellers };
      case 'deals':
        return {
          title: 'Today’s Deals',
          note: 'A new set every day at midnight',
          products: dealsForDay(dayNumber(), 10),
        };
      case 'recommended':
        return {
          title: 'Recommended for you',
          note: 'Based on what you view, save and add to your cart',
          products: recommended,
        };
      case 'under-999':
        return {
          title: 'Under ₹999',
          note: 'Lowest price first',
          products: products.filter((item) => item.price < 999).sort((a, b) => a.price - b.price),
        };
      default:
        return undefined;
    }
  }, [id, recommended]);

  if (!collection) return <NotFound title="Collection" message="That collection does not exist." />;

  return (
    <View style={styles.screen}>
      <Header title={collection.title} right={<CartHeaderButton />} />
      {settled ? (
        <ProductGrid
          products={collection.products}
          header={
            <Text variant="label" color={colors.inkMuted} style={styles.note}>
              {collection.note}
            </Text>
          }
        />
      ) : (
        <ProductGridSkeleton cardWidth={cardWidth} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  note: { paddingHorizontal: gutter, marginBottom: -8 },
});
