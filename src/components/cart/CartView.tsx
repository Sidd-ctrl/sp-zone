import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SectionHeader } from '@/components/home/SectionHeader';
import { ProductRail } from '@/components/product/ProductRail';
import { Button, EmptyState, Header, Icon, TabTitle, Text } from '@/components/ui';
import { useCartLines, type CartLine } from '@/hooks/useCartLines';
import { useRecommendations } from '@/hooks/useRecommendations';
import { useCart } from '@/store/cart';
import { confirm, showToast } from '@/store/ui';
import { colors, gutter } from '@/theme/tokens';
import { formatPrice, plural } from '@/utils/format';
import { FREE_DELIVERY_FROM } from '@/utils/pricing';

import { CartLineRow } from './CartLineRow';
import { CouponRow } from './CouponRow';
import { PriceSummary } from './PriceSummary';

interface CartViewProps {
  /** True when opened on top of another screen instead of as a tab. */
  pushed?: boolean;
}

/** The cart, shared by the Cart tab and the pushed cart screen. */
export function CartView({ pushed = false }: CartViewProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { lines, totals, coupon } = useCartLines();
  const setQty = useCart((state) => state.setQty);
  const remove = useCart((state) => state.remove);
  const restore = useCart((state) => state.restore);
  const clear = useCart((state) => state.clear);
  const recommended = useRecommendations(8);

  const removeLine = (line: CartLine, position: number) => {
    remove(line.item.key);
    showToast({
      message: 'Removed from cart',
      icon: 'trash-2',
      actionLabel: 'Undo',
      onAction: () => restore(line.item, position),
    });
  };

  const keepShopping = () => (pushed && router.canGoBack() ? router.back() : router.navigate('/'));

  const empty = lines.length === 0;
  const toFree = FREE_DELIVERY_FROM - totals.subtotal;

  return (
    <View style={styles.screen}>
      <CartHeader
        pushed={pushed}
        count={totals.itemCount}
        right={
          empty ? null : (
            <Button
              label="Empty cart"
              variant="soft"
              size="md"
              onPress={() =>
                confirm({
                  title: 'Empty your cart?',
                  message: `This removes ${plural(totals.itemCount, 'item')}. Your wishlist stays as it is.`,
                  confirmLabel: 'Empty cart',
                  destructive: true,
                  onConfirm: clear,
                })
              }
            />
          )
        }
      />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {empty ? (
          <EmptyState
            illustration="cart"
            title="Your cart is empty"
            message="Add something you like and it will stay here, even after you close the app."
            actionLabel="Continue shopping"
            onAction={keepShopping}
          />
        ) : (
          <View style={styles.body}>
            <View style={styles.delivery}>
              <Icon name="truck" size={20} color={toFree > 0 ? colors.ink : colors.success} />
              <Text variant="label" color={toFree > 0 ? colors.ink : colors.success}>
                {toFree > 0
                  ? `Add ${formatPrice(toFree)} more for free delivery`
                  : 'You get free delivery'}
              </Text>
            </View>
            {lines.map((line, position) => (
              <CartLineRow
                key={line.item.key}
                product={line.product}
                option={line.option}
                qty={line.qty}
                onQtyChange={(qty) => setQty(line.item.key, qty)}
                onRemove={() => removeLine(line, position)}
              />
            ))}
            <CouponRow coupon={coupon} totals={totals} />
            <PriceSummary totals={totals} couponCode={coupon?.code} />
            <Button label="Continue shopping" variant="outline" onPress={keepShopping} />
          </View>
        )}
        {recommended.length > 0 ? (
          <View style={styles.more}>
            <SectionHeader title="You might also like" />
            <ProductRail products={recommended} />
          </View>
        ) : null}
      </ScrollView>
      {empty ? null : (
        <View style={[styles.footer, pushed && { paddingBottom: insets.bottom + 12 }]}>
          <View>
            <Text variant="caption" color={colors.inkSoft}>
              Total
            </Text>
            <Text variant="title">{formatPrice(totals.total)}</Text>
          </View>
          <Button
            label="Checkout"
            style={styles.checkout}
            onPress={() => router.push('/checkout')}
          />
        </View>
      )}
    </View>
  );
}

function CartHeader({
  pushed,
  count,
  right,
}: {
  pushed: boolean;
  count: number;
  right: ReactNode;
}) {
  if (pushed) return <Header title="Cart" right={right} />;
  return (
    <TabTitle title="Cart" detail={count > 0 ? plural(count, 'item') : undefined} right={right} />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 32 },
  body: { paddingHorizontal: gutter, gap: 22, paddingTop: 2 },
  delivery: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  more: { marginTop: 40 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: gutter,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
  checkout: { flex: 1 },
});
