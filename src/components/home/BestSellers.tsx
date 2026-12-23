import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';

import { Price, PressableScale, ProductImage, Rating, Text } from '@/components/ui';
import { colors, fonts, gutter, radius } from '@/theme/tokens';
import type { Product } from '@/types';

/** A ranked chart, three to a page. */
export function BestSellers({ products }: { products: Product[] }) {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const pageWidth = Math.min(width - gutter * 2 - 34, 360);
  const pages = [products.slice(0, 3), products.slice(3, 6)].filter((page) => page.length > 0);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={pageWidth + 20}
      contentContainerStyle={styles.content}
    >
      {pages.map((page, pageIndex) => (
        <View key={pageIndex} style={{ width: pageWidth }}>
          {page.map((product, index) => (
            <PressableScale
              key={product.id}
              onPress={() => router.push(`/product/${product.id}`)}
              accessibilityLabel={`Number ${pageIndex * 3 + index + 1}, ${product.name}`}
              contentStyle={[styles.row, index > 0 && styles.divided]}
            >
              <Text style={styles.rank} center>
                {pageIndex * 3 + index + 1}
              </Text>
              <ProductImage source={product.images[0]} style={styles.image} />
              <View style={styles.info}>
                <Text variant="labelStrong" numberOfLines={2}>
                  {product.name}
                </Text>
                <Rating value={product.rating} count={product.reviewCount} />
                <Price price={product.price} mrp={product.mrp} showDiscount={false} />
              </View>
            </PressableScale>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: 20, paddingHorizontal: gutter },
  row: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 12 },
  divided: { borderTopWidth: 1, borderTopColor: colors.line },
  rank: { width: 26, fontFamily: fonts.display, fontSize: 26, lineHeight: 32 },
  image: { width: 82, height: 82, borderRadius: radius.md + 2 },
  info: { flex: 1, gap: 2 },
});
