import { Image } from 'expo-image';
import { useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import {
  Animated,
  StyleSheet,
  View,
  useWindowDimensions,
  type ImageSourcePropType,
} from 'react-native';

import { Button, PressableScale, Text } from '@/components/ui';
import { colors, gutter, radius } from '@/theme/tokens';

interface Slide {
  id: string;
  title: string;
  body: string;
  action: string;
  href: Href;
  image: ImageSourcePropType;
  background: string;
  color: string;
  bodyColor: string;
  /** Full-bleed photos cover the card, cut-outs sit in the lower part. */
  bleed: boolean;
}

const slides: Slide[] = [
  {
    id: 'sound',
    title: 'Hear less.\nListen more.',
    body: 'Quiet 7 headphones, now ₹7,999',
    action: 'Shop Quiet 7',
    href: '/product/veyra-quiet-7',
    image: require('../../../assets/banners/hero-sound.webp'),
    background: colors.accent,
    color: '#FFFFFF',
    bodyColor: '#E3E5FF',
    bleed: false,
  },
  {
    id: 'run',
    title: 'Light on\nthe long road',
    body: 'Aero running shoes, 228 g each',
    action: 'See the Aero',
    href: '/product/strida-aero-runner',
    image: require('../../../assets/banners/hero-run.webp'),
    background: colors.studio,
    color: colors.ink,
    bodyColor: colors.inkSoft,
    bleed: false,
  },
  {
    id: 'home',
    title: 'Fewer things,\nbetter made',
    body: 'Clay, coffee and quiet corners',
    action: 'Shop Home',
    href: '/category/home',
    image: require('../../../assets/banners/hero-home.webp'),
    background: '#DFE2E0',
    color: colors.ink,
    bodyColor: colors.inkSoft,
    bleed: true,
  },
];

const GAP = 12;

export function HeroCarousel() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [scrollX] = useState(() => new Animated.Value(0));
  const cardWidth = Math.min(width - gutter * 2, 460);
  const cardHeight = Math.round(Math.min(cardWidth * 1.12, 440));
  const step = cardWidth + GAP;

  return (
    <View>
      <Animated.ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={step}
        contentContainerStyle={styles.content}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: true,
        })}
      >
        {slides.map((slide, index) => {
          const translateX = scrollX.interpolate({
            inputRange: [(index - 1) * step, index * step, (index + 1) * step],
            outputRange: [44, 0, -44],
            extrapolate: 'clamp',
          });
          const imageSize = Math.min(cardHeight * 0.7, cardHeight - 120);
          return (
            <PressableScale
              key={slide.id}
              scaleTo={0.985}
              onPress={() => router.push(slide.href)}
              accessibilityLabel={`${slide.title.replace('\n', ' ')}. ${slide.body}`}
              contentStyle={[
                styles.card,
                { width: cardWidth, height: cardHeight, backgroundColor: slide.background },
              ]}
            >
              <Animated.View
                style={
                  slide.bleed
                    ? styles.bleed
                    : [
                        styles.cutout,
                        {
                          width: imageSize,
                          height: imageSize,
                          right: -imageSize * 0.11,
                          bottom: -imageSize * 0.04,
                          transform: [{ translateX }],
                        },
                      ]
                }
              >
                <Image
                  source={slide.image as number}
                  style={styles.image}
                  contentFit={slide.bleed ? 'cover' : 'contain'}
                  contentPosition="bottom"
                  priority="high"
                />
              </Animated.View>
              <View style={styles.copy}>
                <Text variant="hero" color={slide.color}>
                  {slide.title}
                </Text>
                <Text variant="label" color={slide.bodyColor}>
                  {slide.body}
                </Text>
              </View>
              <Button
                label={slide.action}
                size="md"
                variant={slide.id === 'sound' ? 'light' : 'dark'}
                style={styles.button}
                onPress={() => router.push(slide.href)}
              />
            </PressableScale>
          );
        })}
      </Animated.ScrollView>

      <View style={styles.dots} accessible={false}>
        {slides.map((slide, index) => {
          const range = [(index - 1) * step, index * step, (index + 1) * step];
          return (
            <View key={slide.id} style={styles.dot}>
              <Animated.View
                style={[
                  styles.dotActive,
                  {
                    opacity: scrollX.interpolate({
                      inputRange: range,
                      outputRange: [0, 1, 0],
                      extrapolate: 'clamp',
                    }),
                  },
                ]}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { gap: GAP, paddingHorizontal: gutter },
  card: { borderRadius: radius.xl, overflow: 'hidden' },
  copy: { position: 'absolute', top: 24, left: 22, right: 22, gap: 6 },
  button: { position: 'absolute', left: 20, bottom: 20 },
  cutout: { position: 'absolute' },
  bleed: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
  image: { width: '100%', height: '100%' },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 14 },
  dot: {
    width: 22,
    height: 4,
    backgroundColor: '#DADAE2',
    transform: [{ skewX: '-20deg' }],
  },
  dotActive: { flex: 1, backgroundColor: colors.accent },
});
