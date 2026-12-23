import { Image, type ImageProps } from 'expo-image';
import { useState } from 'react';
import {
  StyleSheet,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors } from '@/theme/tokens';

import { Icon } from './Icon';
import { Skeleton } from './Skeleton';

interface ProductImageProps {
  source: ImageSourcePropType | undefined;
  /** Leave empty when the product name is right next to the image. */
  alt?: string;
  style?: StyleProp<ViewStyle>;
  contentFit?: ImageProps['contentFit'];
  priority?: ImageProps['priority'];
}

/** A product photo with a loading skeleton and a visible fallback if the file cannot be read. */
export function ProductImage({
  source,
  alt,
  style,
  contentFit = 'cover',
  priority = 'normal',
}: ProductImageProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  return (
    <View style={[styles.frame, style]}>
      {status === 'loading' ? <Skeleton style={styles.fill} /> : null}
      {status === 'failed' || !source ? (
        <View style={[styles.fill, styles.failed]}>
          <Icon name="image-off" color={colors.inkMuted} />
        </View>
      ) : (
        <Image
          source={source as ImageProps['source']}
          style={styles.fill}
          contentFit={contentFit}
          priority={priority}
          transition={180}
          accessible={Boolean(alt)}
          accessibilityLabel={alt}
          onLoad={() => setStatus('ready')}
          onError={() => setStatus('failed')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { overflow: 'hidden', backgroundColor: colors.studio },
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, borderRadius: 0 },
  failed: { alignItems: 'center', justifyContent: 'center' },
});
