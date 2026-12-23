import { StyleSheet } from 'react-native';

import { colors, radius } from '@/theme/tokens';

import { Icon } from './Icon';
import type { IconName } from './iconData';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface ChipProps {
  label: string;
  selected?: boolean;
  icon?: IconName;
  trailingIcon?: IconName;
  onPress: () => void;
  accessibilityLabel?: string;
}

export function Chip({
  label,
  selected = false,
  icon,
  trailingIcon,
  onPress,
  accessibilityLabel,
}: ChipProps) {
  const color = selected ? '#FFFFFF' : colors.ink;
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected }}
      hitSlop={{ top: 4, bottom: 4 }}
      contentStyle={[styles.chip, selected && styles.selected]}
    >
      {icon ? <Icon name={icon} size={16} color={color} /> : null}
      <Text variant="labelStrong" color={color}>
        {label}
      </Text>
      {trailingIcon ? <Icon name={trailingIcon} size={15} color={color} /> : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
  },
  selected: { backgroundColor: colors.ink },
});
