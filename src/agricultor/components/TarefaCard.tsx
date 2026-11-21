import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import type { Tarefa } from '../types/DadosAgricultor';
import { estados } from '../constants/opcoes';
import { Icon } from './Icon';

export function TarefaCard({ tarefa, campo, operador, prazo }: { tarefa: Tarefa; campo: string; operador: string; prazo: string }) {
  return <Card style={styles.card}>
    <View style={styles.row}><Icon name="tasks" /><AppText variant="action" style={styles.grow}>{tarefa.titulo}</AppText><StatusBadge label={estados.find(e => e.value === tarefa.estado)?.label || ''} tone={tarefa.estado === 'pendente' ? 'warning' : tarefa.estado === 'concluida' ? 'success' : 'info'} /></View>
    <AppText variant="caption">{tarefa.destino} · {campo}</AppText>
    <View style={styles.row}><AppText variant="caption" color={colors.secondary} style={styles.grow}>{operador}</AppText><View style={styles.right}>
      <AppText variant="caption" color={colors.secondary}>Prioridade {tarefa.prioridade}</AppText><AppText variant="caption">{prazo}</AppText>
    </View></View>
  </Card>;
}
const styles = StyleSheet.create({ card: { padding: 16, gap: 10 }, row: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 }, right: { alignItems: 'flex-end', gap: 4 } });
