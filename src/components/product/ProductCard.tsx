import { useRouter } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, PressableScale, Price, ProductImage, Rating, Text } from '@/components/ui';
import { useShopActions } from '@/hooks/useShopActions';
import { colors, radius } from '@/theme/tokens';
import type { Product } from '@/types';
import { formatPrice } from '@/utils/format';

import { WishlistButton } from './WishlistButton';

interface ProductCardProps {
  product: Product;
  width: number;
}

export const ProductCard = memo(function ProductCard({ product, width }: ProductCardProps) {
  const router = useRouter();
  const { addToCart } = useShopActions();
  const open = () => router.push(`/product/${product.id}`);

  return (
    <View style={{ width }}>
      <View>
        <PressableScale
          onPress={open}
          accessibilityLabel={`${product.name}, ${formatPrice(product.price)}`}
        >
          <ProductImage source={product.images[0]} style={[styles.image, { height: width }]} />
        </PressableScale>
        <View style={styles.heart}>
          <WishlistButton productId={product.id} name={product.name} />
        </View>
        {product.stock <= 5 ? (
          <View style={styles.low}>
            <Text variant="caption">
              {product.stock > 0 ? `${product.stock} left` : 'Sold out'}
            </Text>
          </View>
        ) : null}
        <PressableScale
          onPress={() => addToCart(product.id)}
          accessibilityLabel={`Add ${product.name} to cart`}
          hitSlop={6}
          scaleTo={0.88}
          style={styles.addWrap}
          contentStyle={styles.add}
        >
          <Icon name="plus" size={20} color="#FFFFFF" strokeWidth={2.3} />
        </PressableScale>
      </View>
      <Pressable onPress={open} style={styles.info} importantForAccessibility="no-hide-descendants">
        <Text variant="labelStrong" numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <Rating value={product.rating} count={product.reviewCount} />
        <Price price={product.price} mrp={product.mrp} />
      </Pressable>
    </View>
  );
});

const styles = StyleSheet.create({
  image: { width: '100%', borderRadius: radius.lg },
  heart: { position: 'absolute', top: 8, right: 8 },
  low: {
    position: 'absolute',
    top: 12,
    left: 10,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  addWrap: { position: 'absolute', right: 8, bottom: 8 },
  add: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.ink,
  },
  info: { paddingTop: 10, gap: 3 },
  name: { minHeight: 38 },
});
