import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EmptyState, Header } from '@/components/ui';
import { colors } from '@/theme/tokens';

/** Used when a link points at something that no longer exists. */
export function NotFound({ title, message }: { title: string; message: string }) {
  const router = useRouter();
  return (
    <View style={styles.screen}>
      <Header title={title} />
      <View style={styles.body}>
        <EmptyState
          illustration="search"
          title="We could not find that"
          message={message}
          actionLabel="Go to Home"
          onAction={() => router.dismissTo('/')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  body: { flex: 1, justifyContent: 'center', paddingBottom: 80 },
});
