import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { colors, type, type TypeVariant } from '@/theme/tokens';

export interface TextProps extends RNTextProps {
  variant?: TypeVariant;
  color?: string;
  center?: boolean;
}

export function Text({ variant = 'body', color = colors.ink, center, style, ...rest }: TextProps) {
  return (
    <RNText
      maxFontSizeMultiplier={1.25}
      {...rest}
      style={[type[variant], { color }, center ? { textAlign: 'center' } : null, style]}
    />
  );
}
