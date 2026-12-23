import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { FormScreen } from '@/components/layout/FormScreen';
import { MenuRow } from '@/components/profile/MenuRow';
import { Button, Field, Icon, Text } from '@/components/ui';
import { useNotifications } from '@/store/notifications';
import { showToast } from '@/store/ui';
import { colors } from '@/theme/tokens';
import { formatPrice } from '@/utils/format';
import { DELIVERY_FEE, FREE_DELIVERY_FROM } from '@/utils/pricing';

const questions: [string, string][] = [
  [
    'Where is my order?',
    'Open My Orders and tap the order. The tracking list shows each step with its time. Demo orders finish in about ten minutes unless you turn off fast tracking in Settings.',
  ],
  [
    'How do I cancel?',
    'Open the order and tap Cancel order. You can do this until it is out for delivery.',
  ],
  [
    'What does delivery cost?',
    `Standard delivery is free from ${formatPrice(FREE_DELIVERY_FROM)} and ${formatPrice(DELIVERY_FEE)} below that. Express adds a fee that you see at checkout.`,
  ],
  ['Is my payment real?', 'No. Both payment options are simulated and nothing is ever charged.'],
  [
    'My coupon is not working',
    'Each coupon needs a minimum order value. Open Coupons in your cart to see how much more to add.',
  ],
];

export default function HelpScreen() {
  const router = useRouter();
  const push = useNotifications((state) => state.push);
  const [open, setOpen] = useState<number | null>(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string>();

  const send = () => {
    const clean = message.trim();
    if (clean.length < 10) {
      setError('Write at least a short sentence');
      return;
    }
    push({
      kind: 'account',
      title: 'Your note is saved',
      body: `“${clean.length > 90 ? `${clean.slice(0, 90)}…` : clean}”`,
    });
    setMessage('');
    showToast({ message: 'Saved to your notifications', icon: 'check' });
  };

  return (
    <FormScreen title="Help and support">
      <View>
        {questions.map(([question, answer], index) => {
          const expanded = open === index;
          return (
            <View key={question} style={index > 0 && styles.divided}>
              <Pressable
                style={styles.question}
                accessibilityRole="button"
                accessibilityState={{ expanded }}
                onPress={() => setOpen(expanded ? null : index)}
              >
                <Text variant="bodyStrong" style={styles.flex}>
                  {question}
                </Text>
                <Icon
                  name={expanded ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={colors.inkMuted}
                />
              </Pressable>
              {expanded ? (
                <Text color={colors.inkSoft} style={styles.answer}>
                  {answer}
                </Text>
              ) : null}
            </View>
          );
        })}
      </View>
      <MenuRow icon="package" label="Go to My Orders" onPress={() => router.push('/orders')} />
      <View style={styles.form}>
        <Text variant="heading">Leave a note</Text>
        <Text variant="label" color={colors.inkSoft}>
          SP-ZONE is a demo without a support team, so notes are saved on this phone and nobody
          replies.
        </Text>
        <Field
          label="What went wrong?"
          multiline
          maxLength={400}
          value={message}
          error={error}
          onChangeText={(text) => {
            setMessage(text);
            setError(undefined);
          }}
        />
        <Button label="Save note" variant="dark" onPress={send} />
      </View>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  divided: { borderTopWidth: 1, borderTopColor: colors.line },
  question: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12 },
  answer: { paddingBottom: 18, paddingRight: 24 },
  form: { gap: 12 },
});
