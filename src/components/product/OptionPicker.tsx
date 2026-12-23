import { StyleSheet, View } from 'react-native';

import { PressableScale, Text } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';
import type { ProductOption } from '@/types';

interface OptionPickerProps {
  option: ProductOption;
  value?: string;
  onChange: (value: string) => void;
}

export function OptionPicker({ option, value, onChange }: OptionPickerProps) {
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel={option.label}>
      {option.values.map((entry) => {
        const selected = entry === value;
        return (
          <PressableScale
            key={entry}
            onPress={() => onChange(entry)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={`${option.label} ${entry}`}
            contentStyle={[styles.option, selected && styles.selected]}
          >
            <Text variant="bodyStrong" color={selected ? '#FFFFFF' : colors.ink}>
              {entry}
            </Text>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  option: {
    minWidth: 48,
    height: 46,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  selected: { backgroundColor: colors.ink },
});
