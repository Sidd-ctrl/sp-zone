import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { Button, Icon, Sheet, Text } from '@/components/ui';
import { colors } from '@/theme/tokens';

const reasons = [
  'I changed my mind',
  'I ordered the wrong item or size',
  'I want to change the address',
  'I found it at a better price',
];

interface CancelSheetProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

/** Asks why, then asks for a clear confirmation. */
export function CancelSheet({ visible, onClose, onConfirm }: CancelSheetProps) {
  const [reason, setReason] = useState<string>();
  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Cancel this order?"
      footer={
        <>
          <Button label="Keep order" variant="soft" style={styles.button} onPress={onClose} />
          <Button
            label="Cancel order"
            variant="danger"
            style={styles.button}
            disabled={!reason}
            onPress={() => {
              if (reason) onConfirm(reason);
            }}
          />
        </>
      }
    >
      <Text color={colors.inkSoft} style={styles.intro}>
        Tell us why. You cannot undo this.
      </Text>
      {reasons.map((item) => {
        const selected = item === reason;
        return (
          <Pressable
            key={item}
            style={styles.row}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            onPress={() => setReason(item)}
          >
            <Text variant={selected ? 'bodyStrong' : 'body'} style={styles.label}>
              {item}
            </Text>
            {selected ? <Icon name="check" color={colors.accent} strokeWidth={2.4} /> : null}
          </Pressable>
        );
      })}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  intro: { marginBottom: 6 },
  row: { minHeight: 52, flexDirection: 'row', alignItems: 'center' },
  label: { flex: 1 },
  button: { flex: 1 },
});
