import { StyleSheet, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';

import { colors, fonts } from '@/theme/tokens';

import { Text } from './Text';

/** The Z of SP-ZONE, with the hyphen as its diagonal. */
export function LogoMark({ size = 32, bars = colors.ink }: { size?: number; bars?: string }) {
  return (
    <Svg width={size} height={size} viewBox="14 14 72 72">
      <Polygon points="17,19 83,19 83,36 17,36" fill={bars} />
      <Polygon points="60,41.5 83,41.5 40,58.5 17,58.5" fill={colors.accent} />
      <Polygon points="17,64 83,64 83,81 17,81" fill={bars} />
    </Svg>
  );
}

export function Wordmark({ size = 23, color = colors.ink }: { size?: number; color?: string }) {
  const text = {
    fontFamily: fonts.display,
    fontSize: size,
    lineHeight: size * 1.3,
    letterSpacing: -0.4,
  };
  return (
    <View style={styles.row} accessible accessibilityRole="header" accessibilityLabel="SP-ZONE">
      <Text style={text} color={color}>
        SP
      </Text>
      <View style={[styles.dash, { width: size * 0.52, height: size * 0.19 }]} />
      <Text style={text} color={color}>
        ZONE
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  dash: { backgroundColor: colors.accent, marginHorizontal: 3, transform: [{ skewX: '-20deg' }] },
});
