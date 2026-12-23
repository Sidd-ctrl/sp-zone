import { StyleSheet, View } from 'react-native';

import { colors } from '@/theme/tokens';

import { Button } from './Button';
import { Illustration, type IllustrationName } from './Illustration';
import { Text } from './Text';

interface EmptyStateProps {
  illustration: IllustrationName;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  illustration,
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View style={styles.wrap}>
      <Illustration name={illustration} />
      <Text variant="heading" center style={styles.title}>
        {title}
      </Text>
      <Text center color={colors.inkSoft} style={styles.message}>
        {message}
      </Text>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingHorizontal: 32, paddingVertical: 36 },
  title: { marginTop: 22 },
  message: { marginTop: 6, maxWidth: 300 },
  action: { marginTop: 22, minWidth: 200 },
});
