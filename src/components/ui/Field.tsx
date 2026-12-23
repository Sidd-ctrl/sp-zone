import { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { colors, fonts, radius } from '@/theme/tokens';

import { Text } from './Text';

interface FieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  error?: string;
  hint?: string;
  style?: StyleProp<ViewStyle>;
}

export function Field({ label, error, hint, style, onFocus, onBlur, ...input }: FieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.wrap, style]}>
      <Text variant="labelStrong">{label}</Text>
      <TextInput
        {...input}
        accessibilityLabel={label}
        accessibilityHint={error}
        placeholderTextColor={colors.inkMuted}
        selectionColor={colors.accent}
        maxFontSizeMultiplier={1.25}
        style={[
          styles.input,
          input.multiline ? styles.multiline : null,
          focused ? styles.focused : null,
          error ? styles.invalid : null,
        ]}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
      />
      {error ? (
        <Text variant="caption" color={colors.danger} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : hint ? (
        <Text variant="caption" color={colors.inkMuted}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 7 },
  input: {
    height: 52,
    paddingHorizontal: 15,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.surface,
    backgroundColor: colors.surface,
    fontFamily: fonts.medium,
    fontSize: 15.5,
    color: colors.ink,
  },
  multiline: { height: 96, paddingTop: 14, textAlignVertical: 'top' },
  focused: { borderColor: colors.accent, backgroundColor: colors.bg },
  invalid: { borderColor: colors.danger },
});
