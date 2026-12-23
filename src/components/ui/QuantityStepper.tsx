import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/theme/tokens';

import { Icon } from './Icon';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

interface QuantityStepperProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  /** When set, going below one calls this and the minus becomes a bin. */
  onRemove?: () => void;
  itemName: string;
}

export function QuantityStepper({
  value,
  max,
  onChange,
  onRemove,
  itemName,
}: QuantityStepperProps) {
  const removing = value <= 1 && Boolean(onRemove);
  const canDecrease = value > 1 || removing;
  const canIncrease = value < max;
  return (
    <View style={styles.wrap}>
      <PressableScale
        onPress={() => (removing ? onRemove?.() : onChange(value - 1))}
        disabled={!canDecrease}
        hitSlop={6}
        accessibilityLabel={removing ? `Remove ${itemName}` : `Decrease quantity of ${itemName}`}
        contentStyle={[styles.button, !canDecrease && styles.disabled]}
      >
        <Icon name={removing ? 'trash-2' : 'minus'} size={17} />
      </PressableScale>
      <Text
        variant="bodyStrong"
        center
        style={styles.value}
        accessibilityLabel={`Quantity ${value}`}
      >
        {value}
      </Text>
      <PressableScale
        onPress={() => onChange(value + 1)}
        disabled={!canIncrease}
        hitSlop={6}
        accessibilityLabel={`Increase quantity of ${itemName}`}
        contentStyle={[styles.button, !canIncrease && styles.disabled]}
      >
        <Icon name="plus" size={17} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 3,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: radius.md - 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  disabled: { opacity: 0.35 },
  value: { minWidth: 34 },
});
