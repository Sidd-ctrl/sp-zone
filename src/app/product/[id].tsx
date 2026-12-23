import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Share,
  StyleSheet,
  View,
  useWindowDimensions,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SectionHeader } from '@/components/home/SectionHeader';
import { CartHeaderButton } from '@/components/layout/CartHeaderButton';
import { NotFound } from '@/components/layout/NotFound';
import { Gallery } from '@/components/product/Gallery';
import { OptionPicker } from '@/components/product/OptionPicker';
import { ProductRail } from '@/components/product/ProductRail';
import { Reviews } from '@/components/product/Reviews';
import { WishlistButton } from '@/components/product/WishlistButton';
import {
  Button,
  Icon,
  IconButton,
  Price,
  QuantityStepper,
  Rating,
  Text,
  type IconName,
} from '@/components/ui';
import { getCategory } from '@/data/categories';
import { getProduct } from '@/data/products';
import { useSettled } from '@/hooks/useSettled';
import { useShopActions } from '@/hooks/useShopActions';
import { useActivity } from '@/store/activity';
import { useCart } from '@/store/cart';
import { showToast } from '@/store/ui';
import { colors, gutter, radius } from '@/theme/tokens';
import type { Product } from '@/types';
import { discountPercent, formatPrice } from '@/utils/format';
import { FREE_DELIVERY_FROM, maxQuantity } from '@/utils/pricing';
import { relatedTo } from '@/utils/recommend';

/** How far the details panel slides up over the photos. */
const SHEET_OVERLAP = 28;

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = getProduct(id);
  if (!product) return <NotFound title="Product" message="That product is not in the catalogue." />;
  return <ProductDetails key={product.id} product={product} />;
}

function ProductDetails({ product }: { product: Product }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height: screenHeight } = useWindowDimensions();
  const { addToCart, buyNow } = useShopActions();
  const recordView = useActivity((state) => state.recordView);
  const settled = useSettled(300);
  const [option, setOption] = useState<string>();
  const [optionMissing, setOptionMissing] = useState(false);
  const [qty, setQty] = useState(1);
  const [scrollY] = useState(() => new Animated.Value(0));
  const scroll = useRef<ScrollViewInstance>(null);
  const optionY = useRef(0);
  const related = useMemo(() => relatedTo(product, 8), [product]);

  useEffect(() => {
    recordView(product.id);
  }, [product.id, recordView]);

  const limit = maxQuantity(product.stock);
  const inCart = useCart((state) =>
    state.items
      .filter((item) => item.productId === product.id)
      .reduce((sum, item) => sum + item.qty, 0),
  );
  const soldOut = product.stock < 1;
  const galleryHeight = Math.min(width * 1.08, screenHeight * 0.56);
  const category = getCategory(product.category);
  const optionName = product.option?.label === 'Size' ? 'size' : product.option?.label;

  /** Runs the action, or points at the size picker when a size is still needed. */
  const withOption = (action: () => void) => {
    if (product.option && !option) {
      setOptionMissing(true);
      scroll.current?.scrollTo({
        y: Math.max(0, optionY.current - insets.top - 80),
        animated: true,
      });
      showToast({ message: `Choose a ${optionName} first`, icon: 'circle-alert' });
      return;
    }
    action();
  };

  const share = () => {
    Share.share({
      message: `${product.name} by ${product.brand}, ${formatPrice(product.price)} on SP-ZONE`,
    }).catch(() => showToast({ message: 'Sharing is not available', icon: 'circle-alert' }));
  };

  const barOpacity = scrollY.interpolate({
    inputRange: [galleryHeight - 170, galleryHeight - 90],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.screen}>
      <Animated.ScrollView
        ref={scroll}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
        contentContainerStyle={styles.content}
      >
        <Gallery product={product} height={galleryHeight} />

        <View style={styles.sheet}>
          <View style={styles.intro}>
            <Text variant="labelStrong" color={colors.inkSoft}>
              {product.brand}
              {category ? ` in ${category.short}` : ''}
            </Text>
            <Text variant="title" accessibilityRole="header">
              {product.name}
            </Text>
            <Rating value={product.rating} count={product.reviewCount} />
          </View>

          <View style={styles.priceBlock}>
            <View style={styles.priceRow}>
              <Price price={product.price} mrp={product.mrp} size="lg" showDiscount={false} />
              {product.mrp > product.price ? (
                <View style={styles.badge}>
                  <Text variant="labelStrong" color={colors.onAccent}>
                    {discountPercent(product.price, product.mrp)}% off
                  </Text>
                </View>
              ) : null}
            </View>
            <Text variant="label" color={colors.inkMuted}>
              Demo price, all taxes included
            </Text>
          </View>

          <Stock stock={product.stock} />

          {product.option ? (
            <View
              style={styles.block}
              onLayout={(event) => {
                optionY.current = galleryHeight - SHEET_OVERLAP + event.nativeEvent.layout.y;
              }}
            >
              <Text
                variant="subheading"
                color={optionMissing && !option ? colors.danger : colors.ink}
              >
                {optionMissing && !option ? `Choose a ${optionName}` : product.option.label}
              </Text>
              <OptionPicker option={product.option} value={option} onChange={setOption} />
            </View>
          ) : null}

          {soldOut ? null : (
            <View style={styles.quantity}>
              <View style={styles.flex}>
                <Text variant="subheading">Quantity</Text>
                <Text variant="label" color={colors.inkMuted}>
                  {inCart > 0 ? `${inCart} already in your cart` : `Up to ${limit} per order`}
                </Text>
              </View>
              <QuantityStepper value={qty} max={limit} onChange={setQty} itemName={product.name} />
            </View>
          )}

          <View style={styles.promises}>
            <Perk
              icon="truck"
              text={
                product.price * qty >= FREE_DELIVERY_FROM
                  ? 'Free standard delivery'
                  : `Free delivery on orders of ${formatPrice(FREE_DELIVERY_FROM)} or more`
              }
            />
            <Perk icon="banknote" text="Cash on Delivery available" />
            <Perk icon="rotate-ccw" text="Cancel any time before it is out for delivery" />
          </View>

          <View style={styles.block}>
            <Text variant="heading">About this product</Text>
            <Text color={colors.inkSoft} style={styles.description}>
              {product.description}
            </Text>
            {product.highlights.map((highlight) => (
              <View key={highlight} style={styles.highlight}>
                <Icon name="check" size={18} color={colors.accent} strokeWidth={2.4} />
                <Text variant="body" style={styles.flex}>
                  {highlight}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.block}>
            <Text variant="heading">Specifications</Text>
            <View>
              {product.specs.map(([label, value], index) => (
                <View key={label} style={[styles.spec, index > 0 && styles.divided]}>
                  <Text variant="label" color={colors.inkMuted} style={styles.specLabel}>
                    {label}
                  </Text>
                  <Text variant="label" style={styles.flex}>
                    {value}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {settled ? (
            <View style={styles.block}>
              <Text variant="heading">Reviews</Text>
              <Reviews product={product} />
            </View>
          ) : null}
        </View>

        {settled ? (
          <View style={styles.related}>
            <SectionHeader
              title="More like this"
              onSeeAll={() => router.push(`/category/${product.category}`)}
            />
            <ProductRail products={related} />
          </View>
        ) : null}
      </Animated.ScrollView>

      <View style={[styles.header, { paddingTop: insets.top + 6 }]} pointerEvents="box-none">
        <Animated.View style={[styles.headerFill, { opacity: barOpacity }]} pointerEvents="none" />
        <IconButton
          icon="chevron-left"
          label="Go back"
          tone="white"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
        <Animated.View style={[styles.flex, { opacity: barOpacity }]} pointerEvents="none">
          <Text variant="subheading" numberOfLines={1}>
            {product.name}
          </Text>
        </Animated.View>
        <IconButton icon="share-2" label={`Share ${product.name}`} tone="white" onPress={share} />
        <WishlistButton productId={product.id} name={product.name} size={44} />
        <CartHeaderButton tone="white" />
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        {soldOut ? (
          <Button label="Out of stock" disabled style={styles.flex} onPress={() => undefined} />
        ) : (
          <>
            <Button
              label="Add to cart"
              variant="soft"
              style={styles.flex}
              onPress={() => withOption(() => addToCart(product.id, { option, qty }))}
            />
            <Button
              label="Buy now"
              style={styles.flex}
              onPress={() => withOption(() => buyNow(product.id, { option, qty }))}
            />
          </>
        )}
      </View>
    </View>
  );
}

function Stock({ stock }: { stock: number }) {
  const [icon, color, text]: [IconName, string, string] =
    stock < 1
      ? ['circle-x', colors.danger, 'Out of stock']
      : stock <= 5
        ? ['circle-alert', colors.danger, `Only ${stock} left`]
        : ['circle-check', colors.success, 'In stock'];
  return (
    <View style={styles.stock}>
      <Icon name={icon} size={18} color={color} />
      <Text variant="labelStrong" color={color}>
        {text}
      </Text>
    </View>
  );
}

function Perk({ icon, text }: { icon: IconName; text: string }) {
  return (
    <View style={styles.promise}>
      <Icon name={icon} size={20} />
      <Text variant="label" style={styles.flex}>
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 32 },
  flex: { flex: 1 },
  sheet: {
    marginTop: -SHEET_OVERLAP,
    paddingTop: 26,
    paddingHorizontal: gutter,
    gap: 24,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: colors.bg,
  },
  intro: { gap: 6 },
  priceBlock: { gap: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.sm,
    backgroundColor: colors.accent,
  },
  stock: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: -8 },
  block: { gap: 13 },
  quantity: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  promises: { gap: 13, padding: 17, borderRadius: radius.lg, backgroundColor: colors.surface },
  promise: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  description: { lineHeight: 23 },
  highlight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  spec: { flexDirection: 'row', gap: 16, paddingVertical: 12 },
  divided: { borderTopWidth: 1, borderTopColor: colors.line },
  specLabel: { width: 112 },
  related: { marginTop: 40 },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingBottom: 8,
  },
  headerFill: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.bg,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: gutter,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.bg,
  },
});
