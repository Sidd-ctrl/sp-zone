import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { CartHeaderButton } from '@/components/layout/CartHeaderButton';
import { NotFound } from '@/components/layout/NotFound';
import { ProductBrowser } from '@/components/product/ProductBrowser';
import { Header, IconButton } from '@/components/ui';
import { getCategory } from '@/data/categories';
import { colors } from '@/theme/tokens';

export default function CategoryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = getCategory(id);
  if (!category) return <NotFound title="Category" message="That category does not exist." />;
  return (
    <View style={styles.screen}>
      <Header
        title={category.name}
        right={
          <>
            <IconButton icon="search" label="Search" onPress={() => router.push('/search')} />
            <CartHeaderButton />
          </>
        }
      />
      <ProductBrowser category={category.id} />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.bg } });
