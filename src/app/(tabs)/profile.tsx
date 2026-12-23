import { useRouter, type Href } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { MenuRow } from '@/components/profile/MenuRow';
import { Button, Icon, PressableScale, TabTitle, Text, type IconName } from '@/components/ui';
import { useRecentProducts } from '@/hooks/useRecentProducts';
import { useUnreadCount } from '@/store/notifications';
import { useOrders } from '@/store/orders';
import { confirm } from '@/store/ui';
import { useUser } from '@/store/user';
import { useWishlist } from '@/store/wishlist';
import { colors, fonts, gutter, radius } from '@/theme/tokens';
import { initials, plural } from '@/utils/format';

export default function ProfileScreen() {
  const router = useRouter();
  const profile = useUser((state) => state.profile);
  const addressCount = useUser((state) => state.addresses.length);
  const signOut = useUser((state) => state.signOut);
  const orderCount = useOrders((state) => state.orders.length);
  const wishlistCount = useWishlist((state) => state.ids.length);
  const recentCount = useRecentProducts().length;
  const unread = useUnreadCount();

  const tiles: { icon: IconName; label: string; detail: string; href: Href }[] = [
    {
      icon: 'package',
      label: 'My Orders',
      detail: orderCount ? plural(orderCount, 'order') : 'None yet',
      href: '/orders',
    },
    {
      icon: 'heart',
      label: 'Wishlist',
      detail: wishlistCount ? plural(wishlistCount, 'item') : 'Nothing saved',
      href: '/wishlist',
    },
    {
      icon: 'history',
      label: 'Recently viewed',
      detail: recentCount ? plural(recentCount, 'item') : 'Nothing yet',
      href: '/recent',
    },
    {
      icon: 'map-pin',
      label: 'Addresses',
      detail: addressCount ? `${addressCount} saved` : 'Add one',
      href: '/addresses',
    },
  ];

  return (
    <View style={styles.screen}>
      <TabTitle title="Profile" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.user}>
          <View style={styles.avatar}>
            <Text style={styles.initials} color="#FFFFFF">
              {initials(profile.name)}
            </Text>
          </View>
          <View style={styles.flex}>
            <Text variant="heading" numberOfLines={1}>
              {profile.name}
            </Text>
            <Text variant="label" color={colors.inkSoft} numberOfLines={1}>
              {profile.email}
            </Text>
            <Text variant="label" color={colors.inkSoft}>
              {profile.phone}
            </Text>
          </View>
          <Button
            label="Edit"
            size="md"
            variant="soft"
            onPress={() => router.push('/profile-edit')}
          />
        </View>

        <View style={styles.tiles}>
          {tiles.map((tile) => (
            <PressableScale
              key={tile.label}
              style={styles.tile}
              onPress={() => router.navigate(tile.href)}
              accessibilityLabel={`${tile.label}. ${tile.detail}`}
              contentStyle={styles.tileContent}
            >
              <Icon name={tile.icon} size={24} />
              <View>
                <Text variant="bodyStrong">{tile.label}</Text>
                <Text variant="label" color={colors.inkSoft}>
                  {tile.detail}
                </Text>
              </View>
            </PressableScale>
          ))}
        </View>

        <View>
          <MenuRow
            icon="bell"
            label="Notifications"
            detail={unread > 0 ? `${unread} unread` : undefined}
            onPress={() => router.push('/notifications')}
          />
          <MenuRow icon="settings" label="Settings" onPress={() => router.push('/settings')} />
          <MenuRow icon="life-buoy" label="Help and support" onPress={() => router.push('/help')} />
          <MenuRow icon="info" label="About SP-ZONE" onPress={() => router.push('/about')} />
          <MenuRow
            icon="log-out"
            label="Log out"
            danger
            onPress={() =>
              confirm({
                title: 'Log out?',
                message: 'Your cart, wishlist and orders stay on this phone for next time.',
                confirmLabel: 'Log out',
                cancelLabel: 'Stay',
                destructive: true,
                onConfirm: signOut,
              })
            }
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  content: { paddingHorizontal: gutter, paddingBottom: 32, gap: 26, paddingTop: 4 },
  user: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: radius.lg + 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.ink,
  },
  initials: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30 },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tile: { flexGrow: 1, flexBasis: '45%' },
  tileContent: {
    flexGrow: 1,
    minHeight: 116,
    justifyContent: 'space-between',
    gap: 18,
    padding: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
});
