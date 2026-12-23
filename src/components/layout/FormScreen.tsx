import type { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Header } from '@/components/ui';
import { colors, gutter } from '@/theme/tokens';

interface FormScreenProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}

/** A form that stays above the keyboard, with its button always in reach. */
export function FormScreen({ title, children, footer }: FormScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.fill}>
      <Header title={title} />
      <KeyboardAvoidingView behavior="padding" style={styles.fill}>
        <ScrollView
          style={styles.fill}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
        {footer ? (
          <View style={[styles.footer, { paddingBottom: insets.bottom + 14 }]}>{footer}</View>
        ) : null}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.bg },
  content: { padding: gutter, paddingTop: 10, paddingBottom: 32, gap: 18 },
  footer: { paddingHorizontal: gutter, paddingTop: 12, backgroundColor: colors.bg },
});
