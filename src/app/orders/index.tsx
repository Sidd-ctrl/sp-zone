import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { OrderCard } from '@/components/orders/OrderCard';
import { Chip, EmptyState, Header } from '@/components/ui';
import { useNow } from '@/hooks/useNow';
import { useOrders } from '@/store/orders';
import { colors, gutter } from '@/theme/tokens';
import type { OrderStatus } from '@/types';
import { getStatus } from '@/utils/orders';

type Tab = 'all' | 'active' | 'delivered' | 'cancelled';

const tabs: { id: Tab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'On the way' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'cancelled', label: 'Cancelled' },
];

const inTab = (status: OrderStatus, tab: Tab) => {
  if (tab === 'all') return true;
  if (tab === 'active') return status !== 'delivered' && status !== 'cancelled';
  return status === tab;
};

export default function OrdersScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const orders = useOrders((state) => state.orders);
  const now = useNow(15000);
  const [tab, setTab] = useState<Tab>('all');
  const shown = orders.filter((order) => inTab(getStatus(order, now), tab));

  return (
    <View style={styles.screen}>
      <Header title="My Orders" />
      {orders.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabs}
          contentContainerStyle={styles.tabsContent}
        >
          {tabs.map((item) => (
            <Chip
              key={item.id}
              label={item.label}
              selected={item.id === tab}
              onPress={() => setTab(item.id)}
            />
          ))}
        </ScrollView>
      ) : null}
      <FlatList
        data={shown}
        extraData={now}
        keyExtractor={(order) => order.id}
        contentContainerStyle={[
          shown.length === 0 ? styles.emptyWrap : styles.content,
          { paddingBottom: insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <OrderCard order={item} now={now} />}
        ListEmptyComponent={
          orders.length === 0 ? (
            <EmptyState
              illustration="orders"
              title="No orders yet"
              message="When you place one, you can follow it here from packing to your door."
              actionLabel="Start shopping"
              onAction={() => router.dismissTo('/')}
            />
          ) : (
            <EmptyState
              illustration="orders"
              title="None here"
              message="You have no orders with this status."
              actionLabel="Show all orders"
              onAction={() => setTab('all')}
            />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  tabs: { flexGrow: 0, flexShrink: 0 },
  tabsContent: { gap: 8, paddingHorizontal: gutter, paddingTop: 4, paddingBottom: 14 },
  content: { gap: 14, paddingHorizontal: gutter },
  emptyWrap: { flexGrow: 1, justifyContent: 'center' },
});
