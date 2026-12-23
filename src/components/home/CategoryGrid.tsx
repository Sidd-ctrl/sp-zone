import { useRouter } from 'expo-router';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { PressableScale, ProductImage, Text } from '@/components/ui';
import { categories } from '@/data/categories';
import { gutter, radius } from '@/theme/tokens';

const GAP = 10;

/** All ten categories at a glance: two rows of five on phones, one row on tablets. */
export function CategoryGrid() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const columns = width >= 700 ? 10 : 5;
  const size = Math.floor((width - gutter * 2 - GAP * (columns - 1)) / columns);

  return (
    <View style={styles.grid}>
      {categories.map((category) => (
        <PressableScale
          key={category.id}
          scaleTo={0.93}
          onPress={() => router.push(`/category/${category.id}`)}
          accessibilityLabel={category.name}
          contentStyle={{ width: size, gap: 7 }}
        >
          <ProductImage
            source={category.image}
            style={{ width: size, height: size, borderRadius: radius.lg - 2 }}
          />
          <Text variant="tab" center numberOfLines={1} style={styles.label}>
            {category.short}
          </Text>
        </PressableScale>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: GAP,
    rowGap: 16,
    paddingHorizontal: gutter,
  },
  label: { marginHorizontal: -4 },
});
