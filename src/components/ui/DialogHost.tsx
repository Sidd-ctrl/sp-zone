import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { useMotion } from '@/hooks/useMotion';
import { useUi } from '@/store/ui';
import { colors, radius } from '@/theme/tokens';

import { Button } from './Button';
import { Text } from './Text';

/** One confirmation dialog for the whole app, opened with `confirm()`. */
export function DialogHost() {
  const dialog = useUi((state) => state.dialog);
  const close = useUi((state) => state.closeDialog);
  const motion = useMotion();
  if (!dialog) return null;
  return (
    <Modal
      visible
      transparent
      animationType={motion ? 'fade' : 'none'}
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={close}
    >
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={close} accessibilityLabel="Close dialog" />
        <View style={styles.card} accessibilityViewIsModal accessibilityRole="alert">
          <Text variant="heading">{dialog.title}</Text>
          <Text color={colors.inkSoft}>{dialog.message}</Text>
          <View style={styles.actions}>
            <Button
              label={dialog.cancelLabel ?? 'Keep it'}
              variant="soft"
              size="md"
              style={styles.action}
              onPress={close}
            />
            <Button
              label={dialog.confirmLabel}
              variant={dialog.destructive ? 'danger' : 'dark'}
              size="md"
              style={styles.action}
              onPress={() => {
                close();
                dialog.onConfirm();
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.scrim,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    padding: 22,
    gap: 8,
    borderRadius: radius.xl - 4,
    backgroundColor: colors.bg,
  },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  action: { flex: 1 },
});
