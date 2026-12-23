import { StyleSheet, View } from 'react-native';

import { colors, fonts } from '@/theme/tokens';
import { discountPercent, formatPrice } from '@/utils/format';

import { Text } from './Text';

interface PriceProps {
  price: number;
  mrp: number;
  size?: 'sm' | 'lg';
  showDiscount?: boolean;
}

export function Price({ price, mrp, size = 'sm', showDiscount = true }: PriceProps) {
  const off = discountPercent(price, mrp);
  const large = size === 'lg';
  return (
    <View
      style={[styles.row, large && styles.rowLarge]}
      accessible
      accessibilityLabel={`${formatPrice(price)}${off ? `, was ${formatPrice(mrp)}, ${off}% off` : ''}`}
    >
      <Text style={large ? styles.priceLarge : styles.price}>{formatPrice(price)}</Text>
      {off > 0 ? (
        <Text variant={large ? 'body' : 'caption'} color={colors.inkMuted} style={styles.mrp}>
          {formatPrice(mrp)}
        </Text>
      ) : null}
      {off > 0 && showDiscount ? (
        <Text variant={large ? 'bodyStrong' : 'caption'} color={colors.accent}>
          {off}% off
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 6 },
  rowLarge: { columnGap: 10 },
  price: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 21 },
  priceLarge: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 34,
    letterSpacing: -0.5,
  },
  mrp: { textDecorationLine: 'line-through' },
});
