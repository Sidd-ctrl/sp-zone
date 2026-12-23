import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Animated, BackHandler, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { NotFound } from '@/components/layout/NotFound';
import { Button, Icon, Text } from '@/components/ui';
import { useMotion } from '@/hooks/useMotion';
import { useOrder } from '@/store/orders';
import { colors, gutter, radius } from '@/theme/tokens';
import { formatDay, formatPrice, formatTime, plural } from '@/utils/format';
import { deliveryTime } from '@/utils/orders';

export default function OrderConfirmedScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrder(id);
  const motion = useMotion();
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (motion) {
      Animated.spring(progress, {
        toValue: 1,
        useNativeDriver: true,
        speed: 9,
        bounciness: 10,
      }).start();
    } else {
      progress.setValue(1);
    }
  }, [motion, progress]);

  // Back goes Home, not into a checkout that is already finished.
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        router.dismissTo('/');
        return true;
      });
      return () => subscription.remove();
    }, [router]),
  );

  if (!order) return <NotFound title="Order" message="That order is not saved on this device." />;

  const arrives = deliveryTime(order);
  const rows: [string, string][] = [
    ['Order ID', order.id],
    ['Items', plural(order.totals.itemCount, 'item')],
    [
      order.payment === 'cod' ? 'To pay on delivery' : 'Paid with Demo UPI',
      formatPrice(order.totals.total),
    ],
    [
      'Expected',
      order.pace === 'demo'
        ? `Today, ${formatTime(arrives)}`
        : `${formatDay(arrives)}, ${formatTime(arrives)}`,
    ],
    ['Delivering to', `${order.address.label}, ${order.address.city} ${order.address.pincode}`],
  ];

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 56 }]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.mark,
            {
              opacity: progress.interpolate({
                inputRange: [0, 0.4],
                outputRange: [0, 1],
                extrapolate: 'clamp',
              }),
              transform: [
                { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) },
              ],
            },
          ]}
        >
          <Icon name="check" size={46} color="#FFFFFF" strokeWidth={2.8} />
        </Animated.View>
        <Text variant="hero" center accessibilityRole="header">
          Order confirmed
        </Text>
        <Text center color={colors.inkSoft} style={styles.message}>
          Thanks, {order.contact.name.split(' ')[0]}. We will post updates in your notifications as
          it moves.
        </Text>

        <View style={styles.card}>
          {rows.map(([label, value]) => (
            <View key={label} style={styles.row}>
              <Text variant="label" color={colors.inkSoft}>
                {label}
              </Text>
              <Text variant="labelStrong" selectable={label === 'Order ID'} style={styles.value}>
                {value}
              </Text>
            </View>
          ))}
        </View>
        <Text variant="label" center color={colors.inkMuted}>
          This is a demo order. Nothing will be delivered or charged.
        </Text>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: insets.bottom + 14 }]}>
        <Button label="Track this order" onPress={() => router.replace(`/orders/${order.id}`)} />
        <Button label="Continue shopping" variant="soft" onPress={() => router.dismissTo('/')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { alignItems: 'center', paddingHorizontal: gutter, paddingBottom: 32, gap: 10 },
  mark: {
    width: 104,
    height: 104,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    backgroundColor: colors.accent,
  },
  message: { maxWidth: 320 },
  card: {
    alignSelf: 'stretch',
    gap: 14,
    padding: 18,
    marginTop: 20,
    marginBottom: 8,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 18 },
  value: { flexShrink: 1, textAlign: 'right' },
  footer: { gap: 10, paddingHorizontal: gutter, paddingTop: 12 },
});
