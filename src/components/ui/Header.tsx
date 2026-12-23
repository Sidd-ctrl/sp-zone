import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, gutter } from '@/theme/tokens';

import { IconButton } from './IconButton';
import { Text } from './Text';

/** Back button, title and optional actions for every pushed screen. */
export function Header({ title, right }: { title: string; right?: ReactNode }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 6 }]}>
      <IconButton
        icon="chevron-left"
        label="Go back"
        tone="soft"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
      <Text variant="heading" numberOfLines={1} style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.right}>{right}</View>
    </View>
  );
}

/** Large title used at the top of the tab screens. */
export function TabTitle({
  title,
  detail,
  right,
}: {
  title: string;
  detail?: string;
  right?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.tabWrap, { paddingTop: insets.top + 14 }]}>
      <View style={styles.tabText}>
        <Text variant="title" accessibilityRole="header">
          {title}
        </Text>
        {detail ? (
          <Text variant="label" color={colors.inkMuted}>
            {detail}
          </Text>
        ) : null}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: gutter - 4,
    paddingBottom: 10,
    backgroundColor: colors.bg,
  },
  title: { flex: 1 },
  right: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  tabWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: gutter,
    paddingBottom: 12,
    backgroundColor: colors.bg,
  },
  tabText: { flex: 1, gap: 2 },
});
