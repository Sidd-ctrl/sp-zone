import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Field, Icon, Sheet, Text } from '@/components/ui';
import { coupons, findCoupon } from '@/data/coupons';
import { useCart } from '@/store/cart';
import { showToast } from '@/store/ui';
import { colors, radius } from '@/theme/tokens';
import type { Coupon } from '@/types';
import { formatPrice } from '@/utils/format';

interface CouponSheetProps {
  visible: boolean;
  onClose: () => void;
  subtotal: number;
}

export function CouponSheet({ visible, onClose, subtotal }: CouponSheetProps) {
  const applied = useCart((state) => state.couponCode);
  const setCoupon = useCart((state) => state.setCoupon);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();

  const apply = (coupon: Coupon | undefined) => {
    if (!coupon) {
      setError('That code does not exist. Try one from the list.');
      return;
    }
    if (subtotal < coupon.minSubtotal) {
      setError(`Add ${formatPrice(coupon.minSubtotal - subtotal)} more to use ${coupon.code}.`);
      return;
    }
    setCoupon(coupon.code);
    setCode('');
    setError(undefined);
    onClose();
    showToast({
      message: `${coupon.code} takes ${formatPrice(coupon.discount(subtotal))} off`,
      icon: 'ticket-percent',
    });
  };

  return (
    <Sheet visible={visible} onClose={onClose} title="Coupons">
      <View style={styles.form}>
        <Field
          label="Coupon code"
          style={styles.field}
          value={code}
          autoCapitalize="characters"
          autoCorrect={false}
          returnKeyType="done"
          error={error}
          onChangeText={(text) => {
            setCode(text.toUpperCase());
            setError(undefined);
          }}
          onSubmitEditing={() => apply(findCoupon(code))}
        />
        <Button
          label="Apply"
          size="lg"
          variant="dark"
          style={styles.submit}
          disabled={!code.trim()}
          onPress={() => apply(findCoupon(code))}
        />
      </View>
      {coupons.map((coupon) => {
        const short = coupon.minSubtotal - subtotal;
        const isApplied = coupon.code === applied;
        return (
          <View key={coupon.code} style={styles.coupon}>
            <View style={styles.icon}>
              <Icon name="ticket-percent" color={colors.accent} />
            </View>
            <View style={styles.text}>
              <Text variant="bodyStrong">{coupon.code}</Text>
              <Text variant="label">{coupon.title}</Text>
              <Text variant="caption" color={colors.inkMuted}>
                {short > 0 ? `Add ${formatPrice(short)} more to use this` : coupon.terms}
              </Text>
            </View>
            <Button
              label={isApplied ? 'Remove' : 'Apply'}
              size="md"
              variant="soft"
              disabled={!isApplied && short > 0}
              onPress={() => {
                if (isApplied) {
                  setCoupon(null);
                  onClose();
                } else apply(coupon);
              }}
            />
          </View>
        );
      })}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  form: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 14 },
  field: { flex: 1 },
  submit: { marginTop: 26 },
  coupon: { flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 13 },
  icon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
  },
  text: { flex: 1, gap: 1 },
});
