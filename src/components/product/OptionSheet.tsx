import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Price, ProductImage, Sheet, Text } from '@/components/ui';
import { getProduct } from '@/data/products';
import { useShopActions } from '@/hooks/useShopActions';
import { useUi, type OptionRequest } from '@/store/ui';
import { colors, radius } from '@/theme/tokens';

import { OptionPicker } from './OptionPicker';

/** Asks for a size when someone adds a sized product from a card. */
export function OptionSheet() {
  const request = useUi((state) => state.optionRequest);
  const close = useUi((state) => state.closeOption);
  const { addToCart, buyNow } = useShopActions();
  // Kept after closing so the content does not vanish while the sheet slides away.
  const [last, setLast] = useState<OptionRequest | null>(null);
  const [choice, setChoice] = useState<string>();

  if (request && request !== last) {
    setLast(request);
    setChoice(undefined);
  }

  const product = getProduct(last?.productId);
  if (!last || !product?.option) return null;

  const label = product.option.label.toLowerCase();
  const submit = () => {
    if (!choice) return;
    const { productId, intent, fromWishlist, qty } = last;
    close();
    if (intent === 'buy') buyNow(productId, { option: choice, qty });
    else addToCart(productId, { option: choice, qty, fromWishlist });
  };

  return (
    <Sheet
      visible={Boolean(request)}
      onClose={close}
      title={`Choose a ${label.includes('size') ? 'size' : label}`}
      footer={
        <Button
          style={styles.button}
          disabled={!choice}
          label={
            choice
              ? last.intent === 'buy'
                ? 'Continue to checkout'
                : 'Add to cart'
              : `Pick a ${label.includes('size') ? 'size' : label} first`
          }
          onPress={submit}
        />
      }
    >
      <View style={styles.product}>
        <ProductImage source={product.images[0]} style={styles.image} />
        <View style={styles.info}>
          <Text variant="bodyStrong" numberOfLines={2}>
            {product.name}
          </Text>
          <Price price={product.price} mrp={product.mrp} />
        </View>
      </View>
      <Text variant="labelStrong" color={colors.inkSoft} style={styles.label}>
        {product.option.label}
      </Text>
      <OptionPicker option={product.option} value={choice} onChange={setChoice} />
    </Sheet>
  );
}

const styles = StyleSheet.create({
  product: { flexDirection: 'row', gap: 14, alignItems: 'center' },
  image: { width: 72, height: 72, borderRadius: radius.md },
  info: { flex: 1, gap: 4 },
  label: { marginTop: 20, marginBottom: 10 },
  button: { flex: 1 },
});
