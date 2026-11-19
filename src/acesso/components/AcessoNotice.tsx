import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import type { StatusTone } from '../../theme';
import { colors } from '../../theme';
import { Icon } from './Icon';

export function AcessoNotice({ children, tone = 'info' }: {
  children: ReactNode;
  tone?: StatusTone;
}) {
  return <View style={[styles.notice, { backgroundColor: tone === 'success' ? colors.primaryTint : tone === 'danger' ? colors.dangerTint : colors.infoTint }]}>
    <Icon name={tone === 'success' ? 'info' : tone === 'danger' ? 'warning' : 'infoBlue'} />
    <AppText variant="caption" color={tone === 'success' ? colors.primaryDark : tone === 'danger' ? colors.dangerText : colors.infoText} style={styles.flex} accessibilityLiveRegion="polite">{children}</AppText>
  </View>;
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  notice: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 12, borderRadius: 12 }
});
