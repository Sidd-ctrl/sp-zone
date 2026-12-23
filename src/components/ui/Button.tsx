import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, radius } from '@/theme/tokens';

import { Icon } from './Icon';
import type { IconName } from './iconData';
import { PressableScale } from './PressableScale';
import { Text } from './Text';

type Variant = 'primary' | 'dark' | 'soft' | 'outline' | 'danger' | 'light';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: 'md' | 'lg';
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
}

const palette: Record<Variant, { background: string; text: string; border?: string }> = {
  primary: { background: colors.accent, text: colors.onAccent },
  dark: { background: colors.ink, text: '#FFFFFF' },
  soft: { background: colors.surface, text: colors.ink },
  outline: { background: colors.bg, text: colors.ink, border: colors.line },
  danger: { background: colors.dangerSoft, text: colors.danger },
  light: { background: '#FFFFFF', text: colors.ink },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  icon,
  loading = false,
  disabled = false,
  style,
  accessibilityHint,
}: ButtonProps) {
  const { background, text, border } = palette[variant];
  const inactive = disabled || loading;
  return (
    <PressableScale
      onPress={onPress}
      disabled={inactive}
      style={style}
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy: loading }}
      contentStyle={[
        styles.base,
        size === 'lg' ? styles.large : styles.medium,
        { backgroundColor: background },
        border ? { borderWidth: 1, borderColor: border } : null,
        disabled ? styles.disabled : null,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={text} />
      ) : (
        <View style={styles.row}>
          {icon ? <Icon name={icon} size={size === 'lg' ? 20 : 17} color={text} /> : null}
          <Text
            variant={size === 'lg' ? 'subheading' : 'labelStrong'}
            color={text}
            numberOfLines={1}
            style={styles.label}
          >
            {label}
          </Text>
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  large: { height: 54, paddingHorizontal: 20, borderRadius: radius.md + 2 },
  medium: { height: 44, paddingHorizontal: 16, borderRadius: radius.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { flexShrink: 1 },
  disabled: { opacity: 0.42 },
});
