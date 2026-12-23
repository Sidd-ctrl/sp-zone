import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Icon, PressableScale, Text } from '@/components/ui';
import { openCart } from '@/navigation/openCart';
import { useCart } from '@/store/cart';
import { showToast } from '@/store/ui';
import { colors, gutter, radius } from '@/theme/tokens';

/** Coupon and budget-store tiles, side by side. */
export function OfferTiles() {
  const router = useRouter();
  const applied = useCart((state) => state.couponCode === 'ZONE10');
  const setCoupon = useCart((state) => state.setCoupon);

  const applyCoupon = () => {
    if (applied) {
      openCart(router);
      return;
    }
    setCoupon('ZONE10');
    showToast({
      message: 'ZONE10 is ready in your cart',
      icon: 'ticket-percent',
      actionLabel: 'View cart',
      onAction: () => openCart(router),
    });
  };

  return (
    <View style={styles.row}>
      <PressableScale
        onPress={applyCoupon}
        style={styles.tile}
        accessibilityLabel={
          applied ? 'ZONE10 applied. View cart' : 'Apply coupon ZONE10 for 10% off'
        }
        contentStyle={[styles.card, { backgroundColor: colors.accentSoft }]}
      >
        <Icon name={applied ? 'circle-check' : 'ticket-percent'} color={colors.accent} size={26} />
        <View>
          <Text variant="heading">{applied ? 'ZONE10 applied' : '10% off'}</Text>
          <Text variant="label" color={colors.inkSoft}>
            {applied ? 'See it in your cart' : 'Tap to use ZONE10 on orders of ₹999+'}
          </Text>
        </View>
      </PressableScale>
      <PressableScale
        onPress={() => router.push('/collection/under-999')}
        style={styles.tile}
        accessibilityLabel="Shop everything under ₹999"
        contentStyle={[styles.card, { backgroundColor: colors.surface }]}
      >
        <Icon name="wallet" size={26} />
        <View>
          <Text variant="heading">Under ₹999</Text>
          <Text variant="label" color={colors.inkSoft}>
            Good finds that stay in three digits
          </Text>
        </View>
      </PressableScale>
    </View>
  );
}

export function DeskPromo() {
  const router = useRouter();
  return (
    <PressableScale
      onPress={() => router.push('/category/gaming')}
      scaleTo={0.985}
      style={styles.promoWrap}
      accessibilityLabel="Your desk, levelled up. Shop gaming."
      contentStyle={styles.promo}
    >
      <Image
        source={require('../../../assets/banners/promo-desk.webp')}
        style={styles.promoImage}
        contentFit="cover"
      />
      <View style={styles.promoCopy}>
        <View style={styles.promoText}>
          <Text variant="heading">Your desk, levelled up</Text>
          <Text variant="label" color={colors.inkSoft}>
            Keys, pads and mice from ₹2,299
          </Text>
        </View>
        <View style={styles.promoArrow}>
          <Icon name="arrow-right" size={20} color="#FFFFFF" />
        </View>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, paddingHorizontal: gutter },
  tile: { flex: 1 },
  card: {
    minHeight: 154,
    padding: 17,
    borderRadius: radius.lg + 2,
    justifyContent: 'space-between',
    gap: 16,
  },
  promoWrap: { marginHorizontal: gutter },
  promo: { borderRadius: radius.xl - 2, overflow: 'hidden', backgroundColor: colors.surface },
  promoImage: { width: '100%', aspectRatio: 1.75 },
  promoCopy: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 18 },
  promoText: { flex: 1, gap: 2 },
  promoArrow: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.ink,
  },
});
