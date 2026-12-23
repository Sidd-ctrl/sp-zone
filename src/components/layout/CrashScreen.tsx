import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '@/theme/tokens';

/** Uses only system fonts and plain views, so it still works if something basic has failed. */
export function CrashScreen({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>This screen could not open</Text>
      <Text style={styles.body}>
        Your cart, wishlist and orders are still saved on this device. Try opening it again.
      </Text>
      <Pressable style={styles.button} onPress={onRetry} accessibilityRole="button">
        <Text style={styles.buttonText}>Try again</Text>
      </Pressable>
      {__DEV__ ? <Text style={styles.detail}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', padding: 28, gap: 10, backgroundColor: colors.bg },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  body: { fontSize: 15, lineHeight: 22, color: colors.inkSoft },
  button: {
    marginTop: 14,
    height: 54,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  buttonText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  detail: { marginTop: 14, fontSize: 12, color: colors.danger },
});
