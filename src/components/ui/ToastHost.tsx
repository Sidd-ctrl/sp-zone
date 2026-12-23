import { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useMotion } from '@/hooks/useMotion';
import { useUi } from '@/store/ui';
import { colors, radius, shadow } from '@/theme/tokens';

import { Icon } from './Icon';
import { Text } from './Text';

const VISIBLE_MS = 2800;

/** One toast at a time, floating above the tab bar and any sticky footer. */
export function ToastHost() {
  const toast = useUi((state) => state.toast);
  const hide = useUi((state) => state.hideToast);
  const insets = useSafeAreaInsets();
  const motion = useMotion();
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!toast) return undefined;
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: motion ? 220 : 0,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
    const timer = setTimeout(() => {
      Animated.timing(progress, {
        toValue: 0,
        duration: motion ? 180 : 0,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) hide();
      });
    }, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast, hide, motion, progress]);

  if (!toast) return null;

  return (
    <View pointerEvents="box-none" style={[styles.host, { bottom: insets.bottom + 92 }]}>
      <Animated.View
        accessibilityLiveRegion="polite"
        style={[
          styles.toast,
          shadow.float,
          {
            opacity: progress,
            transform: [
              { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) },
            ],
          },
        ]}
      >
        {toast.icon ? <Icon name={toast.icon} size={18} color="#FFFFFF" /> : null}
        <Text variant="label" color="#FFFFFF" numberOfLines={2} style={styles.message}>
          {toast.message}
        </Text>
        {toast.actionLabel ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={12}
            onPress={() => {
              hide();
              toast.onAction?.();
            }}
          >
            <Text variant="labelStrong" color="#AEB3FF">
              {toast.actionLabel}
            </Text>
          </Pressable>
        ) : null}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  host: { position: 'absolute', left: 16, right: 16, alignItems: 'center' },
  toast: {
    maxWidth: 460,
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: radius.lg,
    backgroundColor: colors.ink,
  },
  message: { flexShrink: 1 },
});
