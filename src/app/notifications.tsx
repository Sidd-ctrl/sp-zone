import { useRouter, type Href } from 'expo-router';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, EmptyState, Header, Icon, IconButton, Text, type IconName } from '@/components/ui';
import { useNow } from '@/hooks/useNow';
import { openCart } from '@/navigation/openCart';
import { useNotifications, useUnreadCount } from '@/store/notifications';
import { colors, gutter, radius } from '@/theme/tokens';
import type { AppNotification } from '@/types';
import { formatAgo } from '@/utils/format';

const icons: Record<AppNotification['kind'], IconName> = {
  order: 'package',
  offer: 'ticket-percent',
  account: 'user',
};

export default function NotificationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const now = useNow(30000);
  const items = useNotifications((state) => state.items);
  const markRead = useNotifications((state) => state.markRead);
  const markAllRead = useNotifications((state) => state.markAllRead);
  const remove = useNotifications((state) => state.remove);
  const unread = useUnreadCount();

  const open = (item: AppNotification) => {
    markRead(item.id);
    if (!item.href) return;
    if (item.href === '/cart') openCart(router);
    else router.push(item.href as Href);
  };

  return (
    <View style={styles.screen}>
      <Header
        title="Notifications"
        right={
          unread > 0 ? (
            <Button label="Mark all read" size="md" variant="soft" onPress={markAllRead} />
          ) : null
        }
      />
      <FlatList
        data={items}
        extraData={now}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          items.length === 0 ? styles.emptyWrap : styles.content,
          { paddingBottom: insets.bottom + 32 },
        ]}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Pressable
              style={styles.main}
              onPress={() => open(item)}
              accessibilityRole="button"
              accessibilityLabel={`${item.read ? '' : 'Unread. '}${item.title}. ${item.body}`}
            >
              <View style={[styles.icon, !item.read && styles.iconUnread]}>
                <Icon name={icons[item.kind]} color={item.read ? colors.ink : colors.accent} />
              </View>
              <View style={styles.text}>
                <Text variant="bodyStrong" color={item.read ? colors.inkSoft : colors.ink}>
                  {item.title}
                </Text>
                <Text variant="label" color={colors.inkSoft}>
                  {item.body}
                </Text>
                <Text variant="caption" color={colors.inkMuted}>
                  {formatAgo(item.createdAt, now)}
                </Text>
              </View>
            </Pressable>
            <IconButton
              icon="x"
              label={`Delete notification: ${item.title}`}
              color={colors.inkMuted}
              onPress={() => remove(item.id)}
            />
          </View>
        )}
        ListEmptyComponent={
          <EmptyState
            illustration="notifications"
            title="All quiet"
            message="Order updates and offers will show up here."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingLeft: gutter, paddingRight: gutter - 12 },
  emptyWrap: { flexGrow: 1, justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  main: { flex: 1, flexDirection: 'row', gap: 14, paddingVertical: 12 },
  icon: {
    width: 46,
    height: 46,
    borderRadius: radius.md + 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  iconUnread: { backgroundColor: colors.accentSoft },
  text: { flex: 1, gap: 2 },
});
