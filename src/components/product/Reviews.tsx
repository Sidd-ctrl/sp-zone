import { StyleSheet, View } from 'react-native';

import { Stars, Text } from '@/components/ui';
import { getReviews, ratingBreakdown } from '@/data/reviews';
import { colors, fonts } from '@/theme/tokens';
import type { Product } from '@/types';
import { formatCount, formatDaysAgo } from '@/utils/format';

export function Reviews({ product }: { product: Product }) {
  const reviews = getReviews(product.id);
  return (
    <View style={styles.wrap}>
      <View style={styles.summary}>
        <View style={styles.score}>
          <Text style={styles.number}>{product.rating.toFixed(1)}</Text>
          <Stars value={product.rating} />
          <Text variant="caption" color={colors.inkMuted}>
            {formatCount(product.reviewCount)} ratings
          </Text>
        </View>
        <View style={styles.bars}>
          {ratingBreakdown(product.rating).map(({ stars, share }) => (
            <View
              key={stars}
              style={styles.bar}
              accessible
              accessibilityLabel={`${stars} stars, ${Math.round(share * 100)} percent`}
            >
              <Text variant="caption" style={styles.barLabel}>
                {stars}
              </Text>
              <View style={styles.track}>
                <View style={[styles.fill, { width: `${Math.max(2, share * 100)}%` }]} />
              </View>
            </View>
          ))}
        </View>
      </View>
      {reviews.map((review) => (
        <View key={review.id} style={styles.review}>
          <View style={styles.reviewHead}>
            <Stars value={review.rating} size={13} />
            <Text variant="caption" color={colors.inkMuted}>
              {formatDaysAgo(review.daysAgo)}
            </Text>
          </View>
          <Text variant="bodyStrong">{review.title}</Text>
          <Text color={colors.inkSoft}>{review.body}</Text>
          <Text variant="label">{review.author}</Text>
        </View>
      ))}
      <Text variant="caption" color={colors.inkMuted}>
        Ratings and reviews are sample data for this demo store.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 20 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: 26 },
  score: { alignItems: 'flex-start', gap: 5 },
  number: { fontFamily: fonts.display, fontSize: 46, lineHeight: 52, letterSpacing: -1 },
  bars: { flex: 1, gap: 6 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  barLabel: { width: 9 },
  track: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  fill: { height: 6, borderRadius: 3, backgroundColor: colors.ink },
  review: { gap: 4, paddingTop: 18, borderTopWidth: 1, borderTopColor: colors.line },
  reviewHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 3 },
});
