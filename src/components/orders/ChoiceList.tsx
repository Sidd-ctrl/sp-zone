import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, Text, type IconName } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';

export interface Choice<T extends string> {
  value: T;
  icon: IconName;
  title: string;
  detail: string;
}

interface ChoiceListProps<T extends string> {
  label: string;
  options: Choice<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Radio cards, used for delivery speed and payment. */
export function ChoiceList<T extends string>({
  label,
  options,
  value,
  onChange,
}: ChoiceListProps<T>) {
  return (
    <View style={styles.wrap} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            accessibilityLabel={`${option.title}. ${option.detail}`}
            style={[styles.card, selected && styles.selected]}
          >
            <Icon name={option.icon} color={selected ? colors.accent : colors.ink} />
            <View style={styles.text}>
              <Text variant="bodyStrong">{option.title}</Text>
              <Text variant="label" color={colors.inkSoft}>
                {option.detail}
              </Text>
            </View>
            <View style={[styles.radio, selected && styles.radioOn]}>
              {selected ? <Icon name="check" size={13} color="#FFFFFF" strokeWidth={3.2} /> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 15,
    borderRadius: radius.lg - 2,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  selected: { borderColor: colors.accent, backgroundColor: '#F7F8FF' },
  text: { flex: 1, gap: 1 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#C9C9D2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOn: { borderColor: colors.accent, backgroundColor: colors.accent },
});
