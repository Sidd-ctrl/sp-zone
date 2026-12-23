import { useState } from 'react';
import {
  Animated,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton, ProductImage, Text } from '@/components/ui';
import { colors, radius } from '@/theme/tokens';
import type { Product } from '@/types';

/** Swipeable photos with a dash indicator. Tapping one opens it full screen. */
export function Gallery({ product, height }: { product: Product; height: number }) {
  const { width } = useWindowDimensions();
  const [scrollX] = useState(() => new Animated.Value(0));
  const [zoomed, setZoomed] = useState<number | null>(null);
  const count = product.images.length;

  return (
    <View style={{ height }}>
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: true,
        })}
      >
        {product.images.map((image, index) => (
          <Pressable
            key={index}
            onPress={() => setZoomed(index)}
            accessibilityRole="imagebutton"
            accessibilityLabel={`${product.name}, photo ${index + 1} of ${count}. Opens full screen`}
          >
            <ProductImage source={image} priority="high" style={{ width, height }} />
          </Pressable>
        ))}
      </Animated.ScrollView>
      {count > 1 ? (
        <View style={styles.dotsWrap} pointerEvents="none">
          <View style={styles.dots}>
            {product.images.map((_, index) => (
              <View key={index} style={styles.dot}>
                <Animated.View
                  style={[
                    styles.dotActive,
                    {
                      opacity: scrollX.interpolate({
                        inputRange: [(index - 1) * width, index * width, (index + 1) * width],
                        outputRange: [0, 1, 0],
                        extrapolate: 'clamp',
                      }),
                    },
                  ]}
                />
              </View>
            ))}
          </View>
        </View>
      ) : null}
      <FullScreen product={product} index={zoomed} onClose={() => setZoomed(null)} />
    </View>
  );
}

interface FullScreenProps {
  product: Product;
  index: number | null;
  onClose: () => void;
}

function FullScreen({ product, index, onClose }: FullScreenProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [large, setLarge] = useState(false);
  const size = large ? width * 2 : width;
  const close = () => {
    setLarge(false);
    onClose();
  };
  return (
    <Modal
      visible={index !== null}
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={close}
    >
      <View style={styles.full}>
        {index === null ? null : (
          <FlatList
            horizontal
            pagingEnabled
            scrollEnabled={!large}
            data={product.images}
            keyExtractor={(_, position) => String(position)}
            initialScrollIndex={index}
            getItemLayout={(_, position) => ({
              length: width,
              offset: width * position,
              index: position,
            })}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item, index: position }) => (
              <View style={{ width, height }}>
                <ScrollView
                  horizontal
                  nestedScrollEnabled
                  scrollEnabled={large}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.center}
                >
                  <ScrollView
                    nestedScrollEnabled
                    scrollEnabled={large}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.center}
                  >
                    <Pressable
                      onPress={() => setLarge(!large)}
                      accessibilityRole="imagebutton"
                      accessibilityLabel={`Photo ${position + 1}. ${large ? 'Zoom out' : 'Zoom in'}`}
                    >
                      <ProductImage
                        source={item}
                        contentFit="contain"
                        style={[styles.plain, { width: size, height: size }]}
                      />
                    </Pressable>
                  </ScrollView>
                </ScrollView>
              </View>
            )}
          />
        )}
        <View style={[styles.close, { top: insets.top + 8 }]}>
          <IconButton icon="x" label="Close photos" tone="soft" onPress={close} />
        </View>
        <View style={[styles.hint, { bottom: insets.bottom + 24 }]} pointerEvents="none">
          <Text variant="label" color={colors.inkMuted}>
            {large ? 'Drag to look around, tap to zoom out' : 'Tap to zoom in'}
          </Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  dotsWrap: { position: 'absolute', left: 0, right: 0, bottom: 40, alignItems: 'center' },
  dots: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
  },
  dot: { width: 22, height: 4, backgroundColor: '#D3D3DB', transform: [{ skewX: '-20deg' }] },
  dotActive: { flex: 1, backgroundColor: colors.accent },
  full: { flex: 1, backgroundColor: colors.bg },
  center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center' },
  plain: { backgroundColor: colors.bg },
  close: { position: 'absolute', right: 16 },
  hint: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
});
