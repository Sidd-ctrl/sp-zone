import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius } from '@/theme/tokens';

import { Icon } from './Icon';
import type { IconName } from './iconData';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface IconButtonProps {
  icon: IconName;
  label: string;
  onPress: () => void;
  badge?: number;
  /** Shows a dot instead of a number. */
  dot?: boolean;
  tone?: 'plain' | 'soft' | 'white';
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export function IconButton({
  icon,
  label,
  onPress,
  badge = 0,
  dot = false,
  tone = 'plain',
  color = colors.ink,
  style,
}: IconButtonProps) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={badge > 0 ? `${label}, ${badge}` : label}
      hitSlop={4}
      scaleTo={0.9}
      style={style}
      contentStyle={[styles.base, tone === 'soft' && styles.soft, tone === 'white' && styles.white]}
    >
      <Icon name={icon} size={22} color={color} />
      {badge > 0 ? (
        <View style={styles.badge}>
          <Text variant="tab" color={colors.onAccent} style={styles.badgeText}>
            {badge > 99 ? '99+' : badge}
          </Text>
        </View>
      ) : null}
      {dot && badge === 0 ? <View style={styles.dot} /> : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
  },
  soft: { backgroundColor: colors.surface },
  white: { backgroundColor: '#FFFFFF' },
  badge: {
    position: 'absolute',
    top: 2,
    right: 0,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 5,
    borderRadius: 10,
    backgroundColor: colors.accent,
    borderWidth: 2,
    borderColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontSize: 10, lineHeight: 13 },
  dot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.accent,
    borderWidth: 1.5,
    borderColor: colors.bg,
  },
});
