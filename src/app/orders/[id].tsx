import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AddressSummary } from '@/components/address/AddressCard';
import { PriceSummary } from '@/components/cart/PriceSummary';
import { NotFound } from '@/components/layout/NotFound';
import { CancelSheet } from '@/components/orders/CancelSheet';
import { OrderTimeline } from '@/components/orders/OrderTimeline';
import {
  Button,
  Header,
  IconButton,
  Icon,
  PressableScale,
  ProductImage,
  Text,
} from '@/components/ui';
import { getProduct } from '@/data/products';
import { useNow } from '@/hooks/useNow';
import { openCart } from '@/navigation/openCart';
import { useCart } from '@/store/cart';
import { useNotifications } from '@/store/notifications';
import { useOrder, useOrders } from '@/store/orders';
import { showToast } from '@/store/ui';
import { colors, gutter, radius } from '@/theme/tokens';
import type { Order, OrderStatus } from '@/types';
import { formatDate, formatDay, formatPrice, formatTime } from '@/utils/format';
import { canCancel, deliveryTime, getStatus } from '@/utils/orders';

const headlines: Record<OrderStatus, string> = {
  confirmed: 'We have your order',
  packed: 'Packed and ready to go',
  shipped: 'On its way to you',
  'out-for-delivery': 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Order cancelled',
};

export default function OrderScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrder(id);
  if (!order) return <NotFound title="Order" message="That order is not saved on this device." />;
  return <OrderDetails order={order} />;
}

function OrderDetails({ order }: { order: Order }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const now = useNow(5000);
  const cancel = useOrders((state) => state.cancel);
  const add = useCart((state) => state.add);
  const push = useNotifications((state) => state.push);
  const [cancelling, setCancelling] = useState(false);
  const status = getStatus(order, now);
  const arrives = deliveryTime(order);

  const detail =
    status === 'cancelled'
      ? (order.cancelReason ?? 'Cancelled by you')
      : status === 'delivered'
        ? `On ${formatDay(arrives)} at ${formatTime(arrives)}`
        : `Expected ${formatDay(arrives)}, ${formatTime(arrives)}`;

  const onCancel = (reason: string) => {
    setCancelling(false);
    if (!cancel(order.id, reason)) {
      showToast({ message: 'Too late, it is already out for delivery', icon: 'circle-alert' });
      return;
    }
    push({
      kind: 'order',
      title: 'Order cancelled',
      body: `${order.id}. ${
        order.payment === 'cod'
          ? 'Nothing was charged.'
          : 'This was a demo payment, so there is no money to refund.'
      }`,
      href: `/orders/${order.id}`,
    });
    showToast({ message: 'Order cancelled', icon: 'circle-check' });
  };

  const buyAgain = () => {
    const results = order.items.map((item) => add(item.productId, item.option, item.qty));
    const added = results.filter((result) => result === 'added').length;
    showToast({
      message:
        added === results.length
          ? 'Added to cart'
          : 'Added what we could, some items hit their limit',
      icon: added === results.length ? 'check' : 'circle-alert',
      actionLabel: 'View cart',
      onAction: () => openCart(router),
    });
  };

  return (
    <View style={styles.screen}>
      <Header
        title="Order details"
        right={
          <IconButton icon="life-buoy" label="Get help" onPress={() => router.push('/help')} />
        }
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}
      >
        <View style={[styles.banner, status === 'cancelled' && styles.bannerCancelled]}>
          <Icon
            name={
              status === 'cancelled'
                ? 'package-x'
                : status === 'delivered'
                  ? 'package-check'
                  : 'package'
            }
            size={28}
            color="#FFFFFF"
          />
          <View style={styles.flex}>
            <Text variant="heading" color="#FFFFFF">
              {headlines[status]}
            </Text>
            <Text variant="label" color="#D9DBFF">
              {detail}
            </Text>
          </View>
        </View>

        <Section title="Tracking">
          <OrderTimeline order={order} now={now} />
          {order.pace === 'demo' && status !== 'delivered' && status !== 'cancelled' ? (
            <Text variant="caption" color={colors.inkMuted}>
              Fast demo tracking is on, so this moves in minutes. You can change it in Settings.
            </Text>
          ) : null}
        </Section>

        <Section title="Items">
          {order.items.map((item) => {
            const product = getProduct(item.productId);
            return (
              <PressableScale
                key={`${item.productId}-${item.option ?? ''}`}
                scaleTo={0.985}
                disabled={!product}
                onPress={() => router.push(`/product/${item.productId}`)}
                accessibilityLabel={`${item.name}, quantity ${item.qty}`}
                contentStyle={styles.item}
              >
                <ProductImage source={product?.images[0]} style={styles.image} />
                <View style={styles.flex}>
                  <Text variant="bodyStrong" numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text variant="label" color={colors.inkSoft}>
                    {item.option ? `${product?.option?.label ?? 'Option'} ${item.option}, ` : ''}
                    Quantity {item.qty}
                  </Text>
                  <Text variant="labelStrong">{formatPrice(item.price * item.qty)}</Text>
                </View>
              </PressableScale>
            );
          })}
        </Section>

        <Section title={status === 'delivered' ? 'Delivered to' : 'Delivery address'}>
          <AddressSummary address={order.address} />
        </Section>

        <Section title="Payment">
          <PriceSummary
            totals={order.totals}
            couponCode={order.couponCode}
            totalLabel={order.payment === 'cod' ? 'Cash on Delivery' : 'Demo UPI'}
          />
        </Section>

        <View style={styles.meta}>
          <Text variant="label" color={colors.inkSoft}>
            Order ID{' '}
            <Text variant="labelStrong" selectable>
              {order.id}
            </Text>
          </Text>
          <Text variant="label" color={colors.inkSoft}>
            Placed on {formatDate(order.createdAt)}, {formatTime(order.createdAt)}
          </Text>
        </View>

        <View style={styles.actions}>
          <Button label="Buy again" icon="refresh-cw" variant="dark" onPress={buyAgain} />
          {canCancel(order, now) ? (
            <Button label="Cancel order" variant="danger" onPress={() => setCancelling(true)} />
          ) : null}
        </View>
      </ScrollView>
      <CancelSheet visible={cancelling} onClose={() => setCancelling(false)} onConfirm={onCancel} />
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text variant="heading" accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  content: { paddingHorizontal: gutter, paddingTop: 6, gap: 32 },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 19,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
  },
  bannerCancelled: { backgroundColor: colors.ink },
  section: { gap: 15 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  image: { width: 76, height: 76, borderRadius: radius.md + 2 },
  meta: { gap: 3 },
  actions: { gap: 10 },
});
