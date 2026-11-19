import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';

export function CadastroProgress({ step }: {
  step: 1 | 2;
}) {
  return <><View style={styles.row}><AppText variant="action">{step === 1 ? 'Dados pessoais' : 'Empresa'}</AppText><StatusBadge tone="success" label={`Passo ${step} de 2`} /></View>
    <View style={styles.progress}><View style={styles.done} /><View style={[styles.done, step === 1 && { backgroundColor: colors.divider }]} /></View></>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  progress: { flexDirection: 'row', gap: 6 },
  done: { flex: 1, height: 4, backgroundColor: colors.primaryMain, borderRadius: 2 }
});
