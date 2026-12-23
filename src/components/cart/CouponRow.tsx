import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, PressableScale, Text } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';
import type { Coupon, Totals } from '@/types';
import { formatPrice } from '@/utils/format';

import { CouponSheet } from './CouponSheet';

interface CouponRowProps {
  coupon?: Coupon;
  totals: Totals;
}

export function CouponRow({ coupon, totals }: CouponRowProps) {
  const [open, setOpen] = useState(false);
  const shortfall = coupon ? Math.max(0, coupon.minSubtotal - totals.subtotal) : 0;
  const detail = !coupon
    ? 'See what you can use'
    : shortfall > 0
      ? `Add ${formatPrice(shortfall)} more to use it`
      : `${formatPrice(totals.couponDiscount)} off this order`;

  return (
    <>
      <PressableScale
        onPress={() => setOpen(true)}
        scaleTo={0.985}
        accessibilityLabel={coupon ? `Coupon ${coupon.code}. ${detail}` : 'Apply a coupon'}
        contentStyle={styles.row}
      >
        <Icon name="ticket-percent" color={colors.accent} />
        <View style={styles.text}>
          <Text variant="bodyStrong">{coupon ? coupon.code : 'Apply a coupon'}</Text>
          <Text variant="label" color={shortfall > 0 ? colors.danger : colors.inkSoft}>
            {detail}
          </Text>
        </View>
        <Icon name="chevron-right" size={20} color={colors.inkMuted} />
      </PressableScale>
      <CouponSheet visible={open} onClose={() => setOpen(false)} subtotal={totals.subtotal} />
    </>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  text: { flex: 1, gap: 1 },
});
