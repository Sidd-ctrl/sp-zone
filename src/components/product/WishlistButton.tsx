import { useState } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';

import { Icon } from '@/components/ui';
import { useMotion } from '@/hooks/useMotion';
import { useShopActions } from '@/hooks/useShopActions';
import { useIsWishlisted } from '@/store/wishlist';
import { colors, radius } from '@/theme/tokens';

interface WishlistButtonProps {
  productId: string;
  name: string;
  size?: number;
}

export function WishlistButton({ productId, name, size = 36 }: WishlistButtonProps) {
  const saved = useIsWishlisted(productId);
  const { toggleWishlist } = useShopActions();
  const motion = useMotion();
  const [scale] = useState(() => new Animated.Value(1));

  const onPress = () => {
    toggleWishlist(productId);
    if (!motion) return;
    scale.setValue(0.72);
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 18,
      bounciness: 12,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityState={{ selected: saved }}
      accessibilityLabel={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      style={[styles.button, { width: size, height: size }]}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Icon
          name="heart"
          size={size * 0.52}
          filled={saved}
          color={saved ? colors.accent : colors.ink}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
});
