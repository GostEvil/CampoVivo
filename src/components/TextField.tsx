import { useState } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import { colors, control, radius, space, typography } from '../theme';
import { AppText } from './AppText';

type TextFieldProps = Omit<TextInputProps, 'accessibilityLabel' | 'accessibilityHint' | 'placeholderTextColor' | 'style'> & {
  label: string;
  error?: string;
  invalid?: boolean;
  trailing?: ReactNode;
};

export function TextField({ label, error, invalid = false, trailing, onFocus, onBlur, ...props }: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const borderColor = error || invalid ? colors.red : focused ? colors.primaryMain : colors.divider;

  return (
    <View style={styles.field}>
      <View style={[styles.container, { borderColor }]}>
        <View style={styles.texts}>
        <AppText variant="caption" color={error || invalid ? colors.dangerText : colors.secondary}>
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
        {trailing}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderRadius: radius.input,
    paddingTop: space.sm,
    paddingHorizontal: space.md,
  },
  texts: { flex: 1, minWidth: 0 },
  input: {
    ...typography.body,
    color: colors.text,
    minHeight: control.touch,
    paddingHorizontal: 0,
    paddingVertical: space.sm,
  },
});
