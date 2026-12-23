import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MenuRow } from '@/components/profile/MenuRow';
import { Header, Text } from '@/components/ui';
import { useActivity } from '@/store/activity';
import { resetEverything } from '@/store/reset';
import { useSettings, type SettingsValues } from '@/store/settings';
import { confirm, showToast } from '@/store/ui';
import { colors, gutter } from '@/theme/tokens';

const groups: {
  title: string;
  rows: { key: keyof SettingsValues; label: string; detail: string }[];
}[] = [
  {
    title: 'Notifications',
    rows: [
      {
        key: 'orderUpdates',
        label: 'Order updates',
        detail: 'Shown inside the app when an order moves',
      },
      {
        key: 'offerAlerts',
        label: 'Offers',
        detail: 'Coupons and deals in your notifications list',
      },
    ],
  },
  {
    title: 'Experience',
    rows: [
      {
        key: 'reduceMotion',
        label: 'Reduce motion',
        detail: 'Turns off slides, springs and pulses',
      },
      {
        key: 'fastTracking',
        label: 'Fast demo tracking',
        detail: 'New orders arrive in minutes instead of days',
      },
    ],
  },
];

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const settings = useSettings();
  const clearSearches = useActivity((state) => state.clearSearches);
  const clearViewed = useActivity((state) => state.clearViewed);

  return (
    <View style={styles.screen}>
      <Header title="Settings" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}
      >
        {groups.map((group) => (
          <View key={group.title}>
            <Text variant="heading" style={styles.title} accessibilityRole="header">
              {group.title}
            </Text>
            {group.rows.map((row) => (
              <View key={row.key} style={styles.row}>
                <View style={styles.text}>
                  <Text variant="bodyStrong">{row.label}</Text>
                  <Text variant="label" color={colors.inkSoft}>
                    {row.detail}
                  </Text>
                </View>
                <Switch
                  value={settings[row.key]}
                  onValueChange={(value) => settings.setSetting(row.key, value)}
                  accessibilityLabel={row.label}
                  trackColor={{ false: '#CFCFD8', true: colors.accent }}
                  thumbColor="#FFFFFF"
                />
              </View>
            ))}
          </View>
        ))}
        <View>
          <Text variant="heading" style={styles.title} accessibilityRole="header">
            Your data
          </Text>
          <MenuRow
            icon="search"
            label="Clear search history"
            chevron={false}
            onPress={() => {
              clearSearches();
              showToast({ message: 'Search history cleared', icon: 'check' });
            }}
          />
          <MenuRow
            icon="history"
            label="Clear recently viewed"
            chevron={false}
            onPress={() => {
              clearViewed();
              showToast({ message: 'Recently viewed cleared', icon: 'check' });
            }}
          />
          <MenuRow
            icon="rotate-ccw"
            label="Reset the demo"
            detail="Deletes your cart, orders, addresses and profile"
            danger
            onPress={() =>
              confirm({
                title: 'Reset the demo?',
                message:
                  'Everything you added goes back to how it was on first launch. You cannot undo this.',
                confirmLabel: 'Reset',
                destructive: true,
                onConfirm: () => {
                  resetEverything();
                  router.dismissTo('/');
                  showToast({ message: 'SP-ZONE is back to a fresh start', icon: 'check' });
                },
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
  content: { paddingHorizontal: gutter, paddingTop: 6, gap: 28 },
  title: { marginBottom: 4 },
  row: { minHeight: 66, flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 9 },
  text: { flex: 1, gap: 1 },
});
