import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, space, statusTones, type StatusTone } from '../theme';
import { AppText } from './AppText';

type NoticeProps = {
  children: ReactNode;
  tone?: StatusTone;
};

export function Notice({ children, tone = 'info' }: NoticeProps) {
  const { background, text } = statusTones[tone];

  return (
    <View style={[styles.notice, { backgroundColor: background }]} accessibilityLiveRegion="polite">
      <AppText color={text}>{children}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  notice: { borderRadius: radius.input, padding: space.md },
});
