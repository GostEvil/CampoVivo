import { StyleSheet, View } from 'react-native';
import { space, statusTones, type StatusTone } from '../theme';
import { AppText } from './AppText';

type StatusBadgeProps = {
  label: string;
  tone?: StatusTone;
};

export function StatusBadge({ label, tone = 'neutral' }: StatusBadgeProps) {
  const { background, text } = statusTones[tone];

  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      <AppText variant="caption" color={text}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: space.sm,
    paddingVertical: space.xs,
  },
});
