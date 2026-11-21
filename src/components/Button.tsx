import { Pressable, StyleSheet, type PressableProps } from 'react-native';
import type { ReactNode } from 'react';
import { colors, control, radius, space } from '../theme';
import { AppText } from './AppText';

const variants = {
  primary: { background: colors.primaryDark, border: colors.primaryDark, text: colors.surface },
  soft: { background: colors.primaryTint, border: colors.primaryTint, text: colors.primaryDark },
  outline: { background: colors.surface, border: colors.divider, text: colors.primaryDark },
  danger: { background: colors.surface, border: colors.red, text: colors.dangerText },
  text: { background: 'transparent', border: 'transparent', text: colors.primaryDark },
};

export type ButtonVariant = keyof typeof variants;

type ButtonProps = {
  label: string;
  onPress?: PressableProps['onPress'];
  variant?: ButtonVariant;
  disabled?: boolean;
  icon?: ReactNode;
};

export function Button({ label, onPress, variant = 'primary', disabled = false, icon }: ButtonProps) {
  const inactive = disabled || !onPress;
  const tone = disabled
    ? { background: colors.divider, border: colors.divider, text: colors.secondary }
    : variants[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'text' && styles.textButton,
        { backgroundColor: tone.background, borderColor: tone.border },
        pressed && styles.pressed,
      ]}
    >
      {icon}
      <AppText variant="action" color={tone.text} style={styles.label}>{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: control.button,
    borderRadius: radius.button,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: space.sm,
    padding: space.md,
  },
  textButton: { minHeight: control.touch },
  label: { textAlign: 'center' },
  pressed: { opacity: 0.8 },
});
