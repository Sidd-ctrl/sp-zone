import { useRouter } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { PressableScale, ProductImage, Text } from '@/components/ui';
import { gutter, radius } from '@/theme/tokens';
import type { Product } from '@/types';
import { formatPrice } from '@/utils/format';

/** Small thumbnails for getting back to something seen earlier. */
export function RecentStrip({ products }: { products: Product[] }) {
  const router = useRouter();
  return (
    <FlatList
      horizontal
      data={products}
      keyExtractor={(product) => product.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => (
        <PressableScale
          onPress={() => router.push(`/product/${item.id}`)}
          accessibilityLabel={`${item.name}, ${formatPrice(item.price)}`}
          contentStyle={styles.card}
        >
          <ProductImage source={item.images[0]} style={styles.image} />
          <Text variant="caption" numberOfLines={1}>
            {item.name}
          </Text>
          <Text variant="labelStrong">{formatPrice(item.price)}</Text>
        </PressableScale>
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { gap: 12, paddingHorizontal: gutter },
  card: { width: 108, gap: 1 },
  image: { width: 108, height: 108, borderRadius: radius.md + 2, marginBottom: 7 },
});
