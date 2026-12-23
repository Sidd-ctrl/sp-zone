import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

import { IconButton, PressableScale, ProductImage, TabTitle, Text } from '@/components/ui';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { GRID_GAP, useGrid } from '@/hooks/useGrid';
import { colors, gutter, radius } from '@/theme/tokens';
import { formatPrice } from '@/utils/format';

const lowestPrice = (id: string) =>
  Math.min(
    ...products.filter((product) => product.category === id).map((product) => product.price),
  );

export default function CategoriesScreen() {
  const router = useRouter();
  const { columns, cardWidth } = useGrid();
  return (
    <View style={styles.screen}>
      <TabTitle
        title="Categories"
        right={
          <IconButton
            icon="search"
            label="Search"
            tone="soft"
            onPress={() => router.push('/search')}
          />
        }
      />
      <FlatList
        key={columns}
        data={categories}
        numColumns={columns}
        keyExtractor={(category) => category.id}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PressableScale
            onPress={() => router.push(`/category/${item.id}`)}
            accessibilityLabel={`${item.name}. ${item.blurb}`}
            contentStyle={[styles.card, { width: cardWidth }]}
          >
            <ProductImage
              source={item.image}
              style={{ width: cardWidth, height: cardWidth * 0.92 }}
            />
            <View style={styles.text}>
              <Text variant="subheading" numberOfLines={2}>
                {item.name}
              </Text>
              <Text variant="label" color={colors.inkSoft} numberOfLines={1}>
                From {formatPrice(lowestPrice(item.id))}
              </Text>
            </View>
          </PressableScale>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { gap: GRID_GAP, paddingTop: 4, paddingBottom: 32 },
  row: { gap: GRID_GAP, paddingHorizontal: gutter },
  card: { borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.surface },
  text: { padding: 14, gap: 3, minHeight: 94 },
});
