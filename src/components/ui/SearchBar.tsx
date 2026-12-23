import { StyleSheet } from 'react-native';

import { colors, radius } from '@/theme/tokens';

import { Icon } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

/** Looks like the search field and opens the search screen, where the real input lives. */
export function SearchBar({ onPress }: { onPress: () => void }) {
  return (
    <PressableScale
      onPress={onPress}
      scaleTo={0.985}
      accessibilityRole="search"
      accessibilityLabel="Search products"
      contentStyle={styles.bar}
    >
      <Icon name="search" size={20} color={colors.inkSoft} />
      <Text color={colors.inkMuted}>Search shoes, kurta, coffee</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingHorizontal: 16,
    borderRadius: radius.md + 2,
    backgroundColor: colors.surface,
  },
});
