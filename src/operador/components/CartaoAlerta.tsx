import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import type { NotificacaoOperador } from '../types/DadosOperador';

const tomCategoria = { 'Nova tarefa': 'warning', 'Tarefa alterada': 'info', 'Tarefa validada': 'success' } as const;

export function CartaoAlerta({ alerta, onPress }: { alerta: NotificacaoOperador; onPress?: () => void }) {
  const cartao = <Card style={[styles.card, !alerta.lida && styles.naoLida]}>
    <View style={styles.linha}>
      <View style={styles.grow}><StatusBadge label={alerta.categoria} tone={tomCategoria[alerta.categoria]} /></View>
      {!alerta.lida && <AppText variant="caption" color={colors.primaryMain}>● Não lida</AppText>}
    </View>
    <AppText variant="action">{alerta.titulo}</AppText>
    <AppText>{alerta.descricao}</AppText>
    <AppText variant="caption" color={colors.secondary}>{alerta.detalhe}</AppText>
  </Card>;
  return onPress ? <Pressable accessibilityRole="button" onPress={onPress}>{cartao}</Pressable> : cartao;
}
const styles = StyleSheet.create({
  card: { padding: 16, gap: 12, borderRadius: 20 },
  naoLida: { backgroundColor: colors.primaryTint },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
});
