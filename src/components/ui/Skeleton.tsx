import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useMotion } from '@/hooks/useMotion';
import { gutter, radius } from '@/theme/tokens';

export function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const motion = useMotion();
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (!motion) return undefined;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.45, duration: 620, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 620, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [motion, opacity]);

  return <Animated.View style={[styles.base, style, { opacity }]} />;
}

/** Placeholder for a two-column product grid. */
export function ProductGridSkeleton({
  cardWidth,
  count = 6,
}: {
  cardWidth: number;
  count?: number;
}) {
  return (
    <View style={styles.grid} accessibilityLabel="Loading products">
      {Array.from({ length: count }, (_, index) => (
        <View key={index} style={{ width: cardWidth, gap: 10 }}>
          <Skeleton style={{ width: cardWidth, height: cardWidth, borderRadius: radius.lg }} />
          <Skeleton style={{ width: '88%', height: 14 }} />
          <Skeleton style={{ width: '52%', height: 14 }} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  base: { backgroundColor: '#E9E9EF', borderRadius: 7 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 14,
    rowGap: 24,
    paddingHorizontal: gutter,
    paddingTop: 8,
  },
});
