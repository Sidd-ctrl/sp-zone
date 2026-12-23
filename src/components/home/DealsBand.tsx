import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';

import { PressableScale, ProductImage, Text } from '@/components/ui';
import { useNow } from '@/hooks/useNow';
import { colors, fonts, gutter, radius } from '@/theme/tokens';
import type { Product } from '@/types';
import { discountPercent, formatPrice } from '@/utils/format';

import { SectionHeader } from './SectionHeader';

const pad = (value: number) => String(value).padStart(2, '0');

/** Counts down to midnight, when the next day's set of deals takes over. */
function Countdown() {
  const now = useNow(1000);
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const seconds = Math.max(0, Math.floor((midnight.getTime() - now) / 1000));
  const parts = [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60];
  return (
    <View
      style={styles.countdown}
      accessible
      accessibilityLabel={`New deals in ${parts[0]} hours and ${parts[1]} minutes`}
    >
      <Text variant="label" color="#B9B9C6">
        New deals in
      </Text>
      {parts.map((part, index) => (
        <View key={index} style={styles.clock}>
          <Text variant="labelStrong" color="#FFFFFF">
            {pad(part)}
          </Text>
        </View>
      ))}
    </View>
  );
}

export function DealsBand({ products }: { products: Product[] }) {
  const router = useRouter();
  return (
    <View style={styles.band}>
      <SectionHeader
        title="Today’s Deals"
        color="#FFFFFF"
        onSeeAll={() => router.push('/collection/deals')}
      />
      <Countdown />
      <FlatList
        horizontal
        data={products}
        keyExtractor={(product) => product.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <PressableScale
            onPress={() => router.push(`/product/${item.id}`)}
            accessibilityLabel={`${item.name}, ${discountPercent(item.price, item.mrp)}% off, now ${formatPrice(item.price)}`}
            contentStyle={styles.card}
          >
            <ProductImage source={item.images[0]} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.percent}>{discountPercent(item.price, item.mrp)}% off</Text>
              <Text variant="label" numberOfLines={1} color={colors.inkSoft}>
                {item.name}
              </Text>
              <Text variant="labelStrong">{formatPrice(item.price)}</Text>
            </View>
          </PressableScale>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  band: { backgroundColor: colors.ink, paddingVertical: 28 },
  countdown: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: gutter,
    marginTop: -8,
    marginBottom: 18,
  },
  clock: {
    minWidth: 32,
    paddingVertical: 4,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#26262F',
  },
  list: { gap: 12, paddingHorizontal: gutter },
  card: { width: 164, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.bg },
  image: { width: 164, height: 150 },
  info: { padding: 13, gap: 2 },
  percent: { fontFamily: fonts.display, fontSize: 18, lineHeight: 24, color: colors.accent },
});
