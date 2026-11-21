import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors } from '../../theme';
import { Icon } from './Icon';

export function ConfirmacaoHeading({ tipo, titulo, descricao }: { tipo: 'send' | 'userPlus'; titulo: string; descricao: string }) {
  return <View style={styles.heading}>
    <View style={styles.halo}><View style={styles.circle}><Icon name={tipo} size={40} color={colors.surface} /></View></View>
    <AppText variant="title" style={styles.center}>{titulo}</AppText>
    <AppText color={colors.secondary} style={styles.center}>{descricao}</AppText>
  </View>;
}
const styles = StyleSheet.create({ heading: { alignItems: 'center', gap: 12, paddingTop: 64, paddingBottom: 8 }, halo: { width: 112, height: 112, borderRadius: 56, backgroundColor: colors.primaryTint, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }, circle: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primaryMain, alignItems: 'center', justifyContent: 'center' }, center: { textAlign: 'center' } });
