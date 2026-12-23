import { useFocusEffect, useRouter, useScrollToTop } from 'expo-router';
import { useCallback, useMemo, useRef, useState } from 'react';
import { BackHandler, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AddressSheet } from '@/components/address/AddressSheet';
import { BestSellers } from '@/components/home/BestSellers';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { DealsBand } from '@/components/home/DealsBand';
import { HeroCarousel } from '@/components/home/HeroCarousel';
import { DeskPromo, OfferTiles } from '@/components/home/Offers';
import { RecentStrip } from '@/components/home/RecentStrip';
import { SectionHeader } from '@/components/home/SectionHeader';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductRail } from '@/components/product/ProductRail';
import {
  Icon,
  IconButton,
  PressableScale,
  ProductGridSkeleton,
  SearchBar,
  Text,
  Wordmark,
} from '@/components/ui';
import { GRID_GAP, useGrid } from '@/hooks/useGrid';
import { useNow } from '@/hooks/useNow';
import { useRecentProducts } from '@/hooks/useRecentProducts';
import { useRecommendations } from '@/hooks/useRecommendations';
import { useSettled } from '@/hooks/useSettled';
import { openCart } from '@/navigation/openCart';
import { useCartCount } from '@/store/cart';
import { useUnreadCount } from '@/store/notifications';
import { showToast } from '@/store/ui';
import { useSelectedAddress } from '@/store/user';
import { colors, gutter } from '@/theme/tokens';
import { bestSellers, dayNumber, dealsForDay, trendingProducts } from '@/utils/recommend';

const EXIT_WINDOW_MS = 2200;

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { cardWidth, columns } = useGrid();
  const settled = useSettled(350);
  const cartCount = useCartCount();
  const unread = useUnreadCount();
  const address = useSelectedAddress();
  const recent = useRecentProducts();
  const recommended = useRecommendations(6);
  const [pickingAddress, setPickingAddress] = useState(false);

  const day = dayNumber(new Date(useNow(60000)));
  const deals = useMemo(() => dealsForDay(day), [day]);

  const scroll = useRef<ScrollViewInstance>(null);
  useScrollToTop(scroll);

  // The first back press warns, the second one leaves the app.
  const lastBack = useRef(0);
  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
        if (router.canGoBack()) return false;
        if (Date.now() - lastBack.current < EXIT_WINDOW_MS) return false;
        lastBack.current = Date.now();
        showToast({ message: 'Press back again to leave' });
        return true;
      });
      return () => subscription.remove();
    }, [router]),
  );

  const place = address ? `${address.city} ${address.pincode}` : 'Choose an address';

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView
        ref={scroll}
        stickyHeaderIndices={[1]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.top}>
          <Wordmark />
          <View style={styles.actions}>
            <IconButton
              icon="bell"
              label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
              dot={unread > 0}
              onPress={() => router.push('/notifications')}
            />
            <IconButton
              icon="shopping-bag"
              label="Cart"
              badge={cartCount}
              onPress={() => openCart(router)}
            />
          </View>
        </View>

        <View style={styles.search}>
          <SearchBar onPress={() => router.push('/search')} />
        </View>

        <PressableScale
          onPress={() => setPickingAddress(true)}
          accessibilityLabel={`Deliver to ${place}. Change address`}
          contentStyle={styles.location}
        >
          <Icon name="map-pin" size={17} color={colors.accent} />
          <Text variant="label" color={colors.inkSoft} numberOfLines={1} style={styles.shrink}>
            Deliver to <Text variant="labelStrong">{place}</Text>
          </Text>
          <Icon name="chevron-down" size={16} color={colors.inkSoft} />
        </PressableScale>

        <HeroCarousel />

        <View style={styles.section}>
          <CategoryGrid />
        </View>

        {settled ? (
          <>
            <View style={styles.section}>
              <SectionHeader
                title="Trending now"
                onSeeAll={() => router.push('/collection/trending')}
              />
              <ProductRail products={trendingProducts} />
            </View>

            <View style={styles.section}>
              <OfferTiles />
            </View>

            <View style={styles.section}>
              <DealsBand products={deals} />
            </View>

            <View style={styles.section}>
              <SectionHeader
                title="Best sellers"
                onSeeAll={() => router.push('/collection/best-sellers')}
              />
              <BestSellers products={bestSellers} />
            </View>

            <View style={styles.section}>
              <DeskPromo />
            </View>

            {recommended.length > 0 ? (
              <View style={styles.section}>
                <SectionHeader
                  title="Recommended for you"
                  onSeeAll={() => router.push('/collection/recommended')}
                />
                <View style={styles.grid}>
                  {recommended.slice(0, columns === 4 ? 4 : 6).map((product) => (
                    <ProductCard key={product.id} product={product} width={cardWidth} />
                  ))}
                </View>
              </View>
            ) : null}

            {recent.length > 0 ? (
              <View style={styles.section}>
                <SectionHeader title="Recently viewed" onSeeAll={() => router.push('/recent')} />
                <RecentStrip products={recent.slice(0, 10)} />
              </View>
            ) : null}
          </>
        ) : (
          <View style={styles.section}>
            <ProductGridSkeleton cardWidth={cardWidth} count={4} />
          </View>
        )}
      </ScrollView>

      <AddressSheet visible={pickingAddress} onClose={() => setPickingAddress(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingBottom: 40 },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: gutter,
    paddingRight: gutter - 8,
    paddingTop: 8,
    paddingBottom: 6,
  },
  actions: { flexDirection: 'row', gap: 2 },
  search: {
    paddingHorizontal: gutter,
    paddingTop: 4,
    paddingBottom: 10,
    backgroundColor: colors.bg,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 34,
    marginBottom: 12,
    paddingHorizontal: gutter,
  },
  shrink: { flexShrink: 1 },
  section: { marginTop: 36 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: GRID_GAP,
    rowGap: 24,
    paddingHorizontal: gutter,
  },
});
