import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ProductGrid } from '@/components/product/ProductGrid';
import { Button, EmptyState, Header } from '@/components/ui';
import { useRecentProducts } from '@/hooks/useRecentProducts';
import { useActivity } from '@/store/activity';
import { confirm } from '@/store/ui';
import { colors } from '@/theme/tokens';

export default function RecentScreen() {
  const router = useRouter();
  const recent = useRecentProducts();
  const clear = useActivity((state) => state.clearViewed);
  return (
    <View style={styles.screen}>
      <Header
        title="Recently viewed"
        right={
          recent.length > 0 ? (
            <Button
              label="Clear"
              size="md"
              variant="soft"
              onPress={() =>
                confirm({
                  title: 'Clear this list?',
                  message: 'Recommendations will also start fresh from what you save and add.',
                  confirmLabel: 'Clear',
                  destructive: true,
                  onConfirm: clear,
                })
              }
            />
          ) : null
        }
      />
      <ProductGrid
        products={recent}
        empty={
          <EmptyState
            illustration="history"
            title="Nothing viewed yet"
            message="Products you open show up here so you can find them again."
            actionLabel="Browse products"
            onAction={() => router.dismissTo('/')}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.bg } });
