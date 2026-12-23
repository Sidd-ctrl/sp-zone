import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';
import type { OrderStatus } from '@/types';
import { statusLabels } from '@/utils/orders';

export function StatusPill({ status }: { status: OrderStatus }) {
  const [background, color] =
    status === 'delivered'
      ? [colors.successSoft, colors.success]
      : status === 'cancelled'
        ? [colors.dangerSoft, colors.danger]
        : [colors.accentSoft, colors.accentPressed];
  return (
    <View style={[styles.pill, { backgroundColor: background }]}>
      <Text variant="caption" color={color}>
        {statusLabels[status]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
});
