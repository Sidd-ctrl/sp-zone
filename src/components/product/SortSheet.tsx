import { Pressable, StyleSheet } from 'react-native';

import { Icon, Sheet, Text } from '@/components/ui';
import { colors } from '@/theme/tokens';
import type { SortKey } from '@/types';
import { sortLabels } from '@/utils/search';

interface SortSheetProps {
  visible: boolean;
  value: SortKey;
  onChange: (value: SortKey) => void;
  onClose: () => void;
}

export function SortSheet({ visible, value, onChange, onClose }: SortSheetProps) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Sort by">
      {(Object.keys(sortLabels) as SortKey[]).map((key) => {
        const selected = key === value;
        return (
          <Pressable
            key={key}
            style={styles.row}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => {
              onChange(key);
              onClose();
            }}
          >
            <Text variant={selected ? 'subheading' : 'body'} style={styles.label}>
              {sortLabels[key]}
            </Text>
            {selected ? <Icon name="check" color={colors.accent} strokeWidth={2.4} /> : null}
          </Pressable>
        );
      })}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 54, flexDirection: 'row', alignItems: 'center' },
  label: { flex: 1 },
});
