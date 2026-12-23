import { StyleSheet, View } from 'react-native';

import { Icon, Text } from '@/components/ui';
import { colors } from '@/theme/tokens';
import type { Order } from '@/types';
import { formatDay, formatTime } from '@/utils/format';
import { getStepIndex, orderSteps, stepTimes } from '@/utils/orders';

/** Vertical progress, with real times for finished steps and estimates for the rest. */
export function OrderTimeline({ order, now }: { order: Order; now: number }) {
  const current = getStepIndex(order, now);
  const times = stepTimes(order);
  const cancelledAt = order.cancelledAt;

  const steps = orderSteps
    .map((step, index) => ({
      label: step.label,
      time: times[index] ?? order.createdAt,
      done: index <= current,
      failed: false,
    }))
    .filter((step) => !cancelledAt || step.done);
  if (cancelledAt) steps.push({ label: 'Cancelled', time: cancelledAt, done: true, failed: true });

  return (
    <View>
      {steps.map((step, index) => {
        const last = index === steps.length - 1;
        const nextDone = steps[index + 1]?.done;
        const stamp = `${formatDay(step.time)}, ${formatTime(step.time)}`;
        return (
          <View key={step.label} style={styles.row}>
            <View style={styles.rail}>
              <View
                style={[
                  styles.node,
                  step.done && styles.nodeDone,
                  step.failed && styles.nodeFailed,
                ]}
              >
                {step.done ? (
                  <Icon
                    name={step.failed ? 'x' : 'check'}
                    size={13}
                    color="#FFFFFF"
                    strokeWidth={3.2}
                  />
                ) : null}
              </View>
              {last ? null : <View style={[styles.line, nextDone && styles.lineDone]} />}
            </View>
            <View style={[styles.text, last && styles.textLast]}>
              <Text variant="bodyStrong" color={step.done ? colors.ink : colors.inkMuted}>
                {step.label}
              </Text>
              <Text variant="label" color={colors.inkMuted}>
                {step.done ? stamp : `Expected ${stamp}`}
              </Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 14 },
  rail: { alignItems: 'center', width: 24 },
  node: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D6D6DE',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
  nodeDone: { borderColor: colors.accent, backgroundColor: colors.accent },
  nodeFailed: { borderColor: colors.danger, backgroundColor: colors.danger },
  line: { flex: 1, width: 2, minHeight: 18, backgroundColor: '#D6D6DE' },
  lineDone: { backgroundColor: colors.accent },
  text: { flex: 1, paddingBottom: 20, gap: 1 },
  textLast: { paddingBottom: 0 },
});
