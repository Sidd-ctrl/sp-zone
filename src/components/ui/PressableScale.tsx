import { useState, type ReactNode } from 'react';
import {
  Animated,
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { useMotion } from '@/hooks/useMotion';

interface PressableScaleProps extends Omit<PressableProps, 'style' | 'children'> {
  children: ReactNode;
  /** Layout of the outer touch target. */
  style?: StyleProp<ViewStyle>;
  /** Styling of the part that shrinks. */
  contentStyle?: StyleProp<ViewStyle>;
  scaleTo?: number;
}

/** A pressable that sinks slightly under the finger. */
export function PressableScale({
  children,
  style,
  contentStyle,
  scaleTo = 0.97,
  onPressIn,
  onPressOut,
  ...rest
}: PressableScaleProps) {
  const motion = useMotion();
  const [scale] = useState(() => new Animated.Value(1));

  const animate = (toValue: number) => {
    if (!motion) return;
    Animated.spring(scale, { toValue, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
  };

  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      style={style}
      onPressIn={(event) => {
        animate(scaleTo);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        animate(1);
        onPressOut?.(event);
      }}
    >
      <Animated.View style={[contentStyle, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}
