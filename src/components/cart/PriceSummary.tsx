import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors } from '@/theme/tokens';
import type { Totals } from '@/types';
import { formatPrice, plural } from '@/utils/format';

interface PriceSummaryProps {
  totals: Totals;
  couponCode?: string;
  /** "Total paid" and "Total due" on orders. */
  totalLabel?: string;
}

/** The same breakdown in the cart, at checkout and on past orders. */
export function PriceSummary({ totals, couponCode, totalLabel = 'Total' }: PriceSummaryProps) {
  return (
    <View style={styles.wrap}>
      <Line
        label={`Price (${plural(totals.itemCount, 'item')})`}
        value={formatPrice(totals.mrpTotal)}
      />
      {totals.productDiscount > 0 ? (
        <Line label="Discount" value={formatPrice(-totals.productDiscount)} good />
      ) : null}
      <Line label="Subtotal" value={formatPrice(totals.subtotal)} />
      {totals.couponDiscount > 0 ? (
        <Line
          label={couponCode ? `Coupon ${couponCode}` : 'Coupon'}
          value={formatPrice(-totals.couponDiscount)}
          good
        />
      ) : null}
      <Line
        label="Delivery"
        value={totals.delivery === 0 ? 'Free' : formatPrice(totals.delivery)}
        good={totals.delivery === 0}
      />
      <View style={styles.total}>
        <Text variant="subheading">{totalLabel}</Text>
        <Text variant="heading">{formatPrice(totals.total)}</Text>
      </View>
      {totals.savings > 0 ? (
        <Text variant="label" color={colors.success}>
          You save {formatPrice(totals.savings)} on this order
        </Text>
      ) : null}
    </View>
  );
}

function Line({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <View style={styles.line}>
      <Text color={colors.inkSoft}>{label}</Text>
      <Text variant="bodyStrong" color={good ? colors.success : colors.ink}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  line: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  total: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
});
