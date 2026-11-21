import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import type { Notificacao } from '../types/DadosAgricultor';

export function NotificacaoCard({ notificacao }: { notificacao: Notificacao }) {
  return <Card style={[styles.card, !notificacao.lida && notificacao.categoria === 'Tarefa concluída' && styles.unread]}>
    <View style={styles.row}><AppText variant="caption" color={colors.primaryDark} style={styles.grow}>{notificacao.categoria}</AppText><AppText variant="caption" color={notificacao.lida ? colors.secondary : colors.primaryMain}>{notificacao.lida ? 'Lida' : '● Não lida'}</AppText></View>
    <AppText variant="action">{notificacao.titulo}</AppText>
    {notificacao.descricao && <AppText>{notificacao.descricao}</AppText>}
    <AppText variant="caption" color={colors.secondary}>{notificacao.detalhe}</AppText>
  </Card>;
}
const styles = StyleSheet.create({ card: { padding: 16, gap: 12 }, unread: { backgroundColor: colors.primaryTint }, row: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 } });
