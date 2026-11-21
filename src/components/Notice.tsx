import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, space, statusTones, type StatusTone, type TextVariant } from '../theme';
import { AppText } from './AppText';

type NoticeProps = {
  children: ReactNode;
  tone?: StatusTone;
  icon?: ReactNode;
  textVariant?: TextVariant;
};

export function Notice({ children, tone = 'info', icon, textVariant }: NoticeProps) {
  const { background, text } = statusTones[tone];

  return (
    <View style={[styles.notice, { backgroundColor: background }, icon != null && styles.withIcon]} accessibilityLiveRegion="polite">
      {icon}
      <AppText variant={textVariant} color={text} style={icon != null && styles.message}>{children}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  notice: { borderRadius: radius.input, padding: space.md },
  withIcon: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  message: { flex: 1 },
});
