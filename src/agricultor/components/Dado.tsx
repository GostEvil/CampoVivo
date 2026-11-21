import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors } from '../../theme';

export function Dado({ label, valor, inline = false }: { label: string; valor: string; inline?: boolean }) {
  return <View style={[styles.group, inline && styles.inline]}>
    <AppText variant="caption" color={colors.secondary} style={inline && styles.label}>{label}</AppText>
    <AppText variant={inline ? 'action' : 'body'} style={inline && styles.value}>{valor}</AppText>
  </View>;
}
const styles = StyleSheet.create({ group: { gap: 4 }, inline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }, label: { flex: 1 }, value: { flex: 2, textAlign: 'right' } });
