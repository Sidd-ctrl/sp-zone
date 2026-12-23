import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme/tokens';
import { formatCount } from '@/utils/format';

import { Icon } from './Icon';
import { Text } from './Text';

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`Rated ${value} out of 5${count ? ` from ${count} reviews` : ''}`}
    >
      <Icon name="star" size={13} filled />
      <Text variant="caption">{value.toFixed(1)}</Text>
      {count !== undefined ? (
        <Text variant="caption" color={colors.inkMuted}>
          ({formatCount(count)})
        </Text>
      ) : null}
    </View>
  );
}

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <View style={styles.stars} accessible accessibilityLabel={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Icon
          key={star}
          name="star"
          size={size}
          filled
          color={star <= Math.round(value) ? colors.ink : '#D6D6DE'}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  stars: { flexDirection: 'row', gap: 2 },
});
