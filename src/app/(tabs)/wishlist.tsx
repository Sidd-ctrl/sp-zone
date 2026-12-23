import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import {
  Button,
  EmptyState,
  IconButton,
  PressableScale,
  Price,
  ProductImage,
  Rating,
  TabTitle,
  Text,
} from '@/components/ui';
import { getProduct } from '@/data/products';
import { useShopActions } from '@/hooks/useShopActions';
import { useWishlist } from '@/store/wishlist';
import { colors, gutter, radius } from '@/theme/tokens';
import type { Product } from '@/types';
import { plural } from '@/utils/format';

export default function WishlistScreen() {
  const router = useRouter();
  const ids = useWishlist((state) => state.ids);
  const saved = useMemo(
    () => ids.map((id) => getProduct(id)).filter((item): item is Product => Boolean(item)),
    [ids],
  );

  return (
    <View style={styles.screen}>
      <TabTitle
        title="Wishlist"
        detail={saved.length > 0 ? plural(saved.length, 'saved item') : undefined}
      />
      <FlatList
        data={saved}
        keyExtractor={(product) => product.id}
        contentContainerStyle={saved.length === 0 ? styles.emptyWrap : styles.content}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <WishlistRow product={item} />}
        ListEmptyComponent={
          <EmptyState
            illustration="wishlist"
            title="Nothing saved yet"
            message="Tap the heart on anything you like and it will wait for you here."
            actionLabel="Find something"
            onAction={() => router.navigate('/')}
          />
        }
      />
    </View>
  );
}

function WishlistRow({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist } = useShopActions();
  const open = () => router.push(`/product/${product.id}`);
  const soldOut = product.stock < 1;
  return (
    <View style={styles.row}>
      <PressableScale onPress={open} accessibilityLabel={product.name}>
        <ProductImage source={product.images[0]} style={styles.image} />
      </PressableScale>
      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text variant="bodyStrong" numberOfLines={2} style={styles.name} onPress={open}>
            {product.name}
          </Text>
          <IconButton
            icon="x"
            label={`Remove ${product.name} from wishlist`}
            color={colors.inkMuted}
            style={styles.remove}
            onPress={() => toggleWishlist(product.id)}
          />
        </View>
        <Rating value={product.rating} count={product.reviewCount} />
        <Price price={product.price} mrp={product.mrp} />
        <Button
          label={soldOut ? 'Out of stock' : 'Move to cart'}
          variant="soft"
          size="md"
          disabled={soldOut}
          style={styles.move}
          onPress={() => addToCart(product.id, { fromWishlist: true })}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingHorizontal: gutter, paddingBottom: 32, gap: 22, paddingTop: 6 },
  emptyWrap: { flexGrow: 1, justifyContent: 'center', paddingBottom: 60 },
  row: { flexDirection: 'row', gap: 15 },
  image: { width: 128, height: 148, borderRadius: radius.lg },
  info: { flex: 1, gap: 3 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start' },
  name: { flex: 1, paddingTop: 2 },
  remove: { marginTop: -10, marginRight: -12 },
  move: { marginTop: 'auto' },
});
