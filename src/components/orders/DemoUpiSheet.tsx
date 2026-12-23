import { StyleSheet, View } from 'react-native';

import { Button, Icon, Sheet, Text } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';
import { formatPrice } from '@/utils/format';

interface DemoUpiSheetProps {
  visible: boolean;
  amount: number;
  onApprove: () => void;
  onDecline: () => void;
}

/** A pretend UPI approval. It never asks for a UPI ID, a PIN or any bank detail. */
export function DemoUpiSheet({ visible, amount, onApprove, onDecline }: DemoUpiSheetProps) {
  return (
    <Sheet
      visible={visible}
      onClose={onDecline}
      title="Demo UPI"
      footer={
        <>
          <Button label="Decline" variant="soft" style={styles.button} onPress={onDecline} />
          <Button label="Approve" style={styles.button} onPress={onApprove} />
        </>
      }
    >
      <View style={styles.body}>
        <View style={styles.icon}>
          <Icon name="qr-code" size={34} color={colors.accent} />
        </View>
        <Text variant="hero" style={styles.amount}>
          {formatPrice(amount)}
        </Text>
        <Text center color={colors.inkSoft}>
          This is a simulation. No money moves, and you will never be asked for a UPI ID or PIN.
          Approve to place the demo order.
        </Text>
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  body: { alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 12 },
  icon: {
    width: 76,
    height: 76,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
  },
  amount: { marginTop: 6 },
  button: { flex: 1 },
});
