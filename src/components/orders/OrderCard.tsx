import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Icon, PressableScale, ProductImage, Text } from '@/components/ui';
import { getProduct } from '@/data/products';
import { colors, radius } from '@/theme/tokens';
import type { Order } from '@/types';
import { formatDate, formatPrice, plural } from '@/utils/format';
import { getStatus, statusLabels } from '@/utils/orders';

import { StatusPill } from './StatusPill';

const SHOWN = 3;

export function OrderCard({ order, now }: { order: Order; now: number }) {
  const router = useRouter();
  const status = getStatus(order, now);
  const hidden = order.items.length - SHOWN;
  return (
    <PressableScale
      onPress={() => router.push(`/orders/${order.id}`)}
      scaleTo={0.985}
      accessibilityLabel={`Order ${order.id}, ${statusLabels[status]}, ${formatPrice(order.totals.total)}`}
      contentStyle={styles.card}
    >
      <View style={styles.head}>
        <StatusPill status={status} />
        <Text variant="label" color={colors.inkSoft}>
          {formatDate(order.createdAt)}
        </Text>
      </View>
      <View style={styles.photos}>
        {order.items.slice(0, SHOWN).map((item) => (
          <ProductImage
            key={`${item.productId}-${item.option ?? ''}`}
            source={getProduct(item.productId)?.images[0]}
            style={styles.photo}
          />
        ))}
        {hidden > 0 ? (
          <View style={[styles.photo, styles.more]}>
            <Text variant="bodyStrong">+{hidden}</Text>
          </View>
        ) : null}
      </View>
      <View style={styles.foot}>
        <View style={styles.text}>
          <Text variant="bodyStrong">
            {formatPrice(order.totals.total)} for {plural(order.totals.itemCount, 'item')}
          </Text>
          <Text variant="label" color={colors.inkSoft}>
            {order.id}
          </Text>
        </View>
        <Icon name="chevron-right" size={20} color={colors.inkMuted} />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14, padding: 16, borderRadius: radius.lg, backgroundColor: colors.surface },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  photos: { flexDirection: 'row', gap: 9 },
  photo: { width: 64, height: 64, borderRadius: radius.md },
  more: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  foot: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  text: { flex: 1, gap: 1 },
});
