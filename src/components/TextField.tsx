import { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { colors, control, radius, space, typography } from '../theme';
import { AppText } from './AppText';

type TextFieldProps = Omit<TextInputProps, 'accessibilityLabel' | 'accessibilityHint' | 'placeholderTextColor' | 'style'> & {
  label: string;
  error?: string;
};

export function TextField({ label, error, onFocus, onBlur, ...props }: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const borderColor = error ? colors.red : focused ? colors.primaryMain : colors.divider;

  return (
    <View style={styles.field}>
      <View style={[styles.container, { borderColor }]}>
        <AppText variant="caption" color={error ? colors.dangerText : colors.secondary}>
          {label}
        </AppText>
        <TextInput
          {...props}
          accessibilityLabel={label}
          accessibilityHint={error}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          placeholderTextColor={colors.secondary}
          style={styles.input}
        />
      </View>
      {error && (
        <AppText variant="caption" color={colors.dangerText} accessibilityLiveRegion="polite">
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: space.xs },
  container: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderRadius: radius.input,
    paddingTop: space.sm,
    paddingHorizontal: space.md,
  },
  input: {
    ...typography.body,
    color: colors.text,
    minHeight: control.touch,
    paddingHorizontal: 0,
    paddingVertical: space.sm,
  },
});
