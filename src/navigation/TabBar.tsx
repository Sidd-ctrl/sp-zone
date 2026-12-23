import type { ComponentProps } from 'react';
import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import type { Tabs } from 'expo-router/js-tabs';

import { Icon, Text, type IconName } from '@/components/ui';
import { useMotion } from '@/hooks/useMotion';
import { useCartCount } from '@/store/cart';
import { colors } from '@/theme/tokens';

type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

const tabs: Record<string, { label: string; icon: IconName }> = {
  index: { label: 'Home', icon: 'house' },
  categories: { label: 'Categories', icon: 'layout-grid' },
  wishlist: { label: 'Wishlist', icon: 'heart' },
  cart: { label: 'Cart', icon: 'shopping-bag' },
  profile: { label: 'Profile', icon: 'user' },
};

const DASH = 26;

/** Tab bar with the logo's slanted dash sliding to the active tab. */
export function TabBar({ state, emitter, navigateToTab, insets }: TabBarProps) {
  const { width } = useWindowDimensions();
  const cartCount = useCartCount();
  const motion = useMotion();
  const tabWidth = width / state.routes.length;
  const target = state.index * tabWidth + (tabWidth - DASH) / 2;
  const [position] = useState(() => new Animated.Value(target));

  useEffect(() => {
    if (!motion) {
      position.setValue(target);
      return;
    }
    Animated.spring(position, {
      toValue: target,
      useNativeDriver: true,
      speed: 20,
      bounciness: 5,
    }).start();
  }, [motion, position, target]);

  return (
    <View style={[styles.bar, { paddingBottom: insets.bottom }]}>
      <Animated.View
        style={[styles.dash, { transform: [{ translateX: position }, { skewX: '-20deg' }] }]}
      />
      <View style={styles.row} accessibilityRole="tablist">
        {state.routes.map((route, index) => {
          const tab = tabs[route.name];
          if (!tab) return null;
          const focused = state.index === index;
          const badge = route.name === 'cart' ? cartCount : 0;
          const color = focused ? colors.ink : colors.inkMuted;
          return (
            <Pressable
              key={route.key}
              style={styles.tab}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={badge > 0 ? `${tab.label}, ${badge} items` : tab.label}
              onPress={() => {
                const event = emitter.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!focused && !event.defaultPrevented) navigateToTab(route.key);
              }}
            >
              <View>
                <Icon name={tab.icon} size={23} color={color} strokeWidth={focused ? 2.3 : 1.8} />
                {badge > 0 ? (
                  <View style={styles.badge}>
                    <Text variant="tab" color={colors.onAccent} style={styles.badgeText}>
                      {badge > 99 ? '99+' : badge}
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text variant="tab" color={color} numberOfLines={1} maxFontSizeMultiplier={1.1}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: colors.bg, borderTopWidth: 1, borderTopColor: colors.line },
  dash: {
    position: 'absolute',
    top: -1,
    left: 0,
    width: DASH,
    height: 4,
    backgroundColor: colors.accent,
  },
  row: { flexDirection: 'row' },
  tab: { flex: 1, height: 60, alignItems: 'center', justifyContent: 'center', gap: 4 },
  badge: {
    position: 'absolute',
    top: -6,
    left: 13,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 5,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.bg,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontSize: 10, lineHeight: 13 },
});
