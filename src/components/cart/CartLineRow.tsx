import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Price, PressableScale, ProductImage, QuantityStepper, Text } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';
import type { Product } from '@/types';
import { maxQuantity } from '@/utils/pricing';

interface CartLineRowProps {
  product: Product;
  option?: string;
  qty: number;
  onQtyChange: (qty: number) => void;
  onRemove?: () => void;
}

export function CartLineRow({ product, option, qty, onQtyChange, onRemove }: CartLineRowProps) {
  const router = useRouter();
  const open = () => router.push(`/product/${product.id}`);
  const limit = maxQuantity(product.stock);
  return (
    <View style={styles.row}>
      <PressableScale onPress={open} accessibilityLabel={product.name}>
        <ProductImage source={product.images[0]} style={styles.image} />
      </PressableScale>
      <View style={styles.info}>
        <Text variant="bodyStrong" numberOfLines={2} onPress={open}>
          {product.name}
        </Text>
        {option ? (
          <Text variant="label" color={colors.inkSoft}>
            {product.option?.label ?? 'Option'}: {option}
          </Text>
        ) : null}
        <Price price={product.price * qty} mrp={product.mrp * qty} />
        <View style={styles.controls}>
          <QuantityStepper
            value={qty}
            max={limit}
            onChange={onQtyChange}
            onRemove={onRemove}
            itemName={product.name}
          />
          {onRemove && qty > 1 ? (
            <Text
              variant="labelStrong"
              color={colors.inkSoft}
              style={styles.remove}
              onPress={onRemove}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${product.name}`}
            >
              Remove
            </Text>
          ) : null}
        </View>
        {qty >= limit ? (
          <Text variant="caption" color={colors.inkMuted}>
            {limit < 10 ? `Only ${limit} in stock` : `Limit of ${limit} per order`}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 15 },
  image: { width: 104, height: 122, borderRadius: radius.lg - 2 },
  info: { flex: 1, gap: 3 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 7 },
  remove: { paddingVertical: 12, paddingHorizontal: 8 },
});
