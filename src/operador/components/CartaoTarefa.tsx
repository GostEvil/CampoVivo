import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import type { IconName } from '../../agricultor/assets/icons';
import type { EstadoTarefaOperador, TarefaOperador, TipoTarefaOperador } from '../types/DadosOperador';

export const rotuloEstado: Record<EstadoTarefaOperador, string> = { pendente: 'Pendente', emCurso: 'Em curso', concluida: 'Concluída' };
export const tomEstado = { pendente: 'warning', emCurso: 'info', concluida: 'success' } as const;
const iconeTipo: Record<TipoTarefaOperador, IconName> = { regar: 'droplets', verificarSolo: 'clipboardCheck', inspecionar: 'clipboardCheck' };

export function CartaoTarefa({ tarefa, operador, estado = tarefa.estado, onPress }: {
  tarefa: TarefaOperador; operador: string; estado?: EstadoTarefaOperador; onPress?: () => void;
}) {
  const conteudo = <Card style={styles.card}>
    <View style={styles.row}>
      <View style={styles.tipo}><Icon name={iconeTipo[tarefa.tipo]} size={22} color={colors.orange} /><AppText variant="subtitle">{tarefa.titulo}</AppText></View>
      <StatusBadge label={rotuloEstado[estado]} tone={tomEstado[estado]} />
    </View>
    <AppText variant="action">{tarefa.destino} · {tarefa.campo}</AppText>
    <View style={styles.rodape}>
      <AppText variant="caption" color={colors.secondary}>{operador}</AppText>
      <View style={styles.direita}>
        <AppText variant="caption" color={colors.secondary}>Prioridade {tarefa.prioridade}</AppText>
        <AppText variant="caption" color={colors.secondary}>{tarefa.prazo}</AppText>
      </View>
    </View>
  </Card>;
  return onPress ? <Pressable accessibilityRole="button" onPress={onPress}>{conteudo}</Pressable> : conteudo;
}
const styles = StyleSheet.create({
  card: { padding: 16, gap: 12, borderRadius: 20 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  tipo: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 },
  rodape: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  direita: { alignItems: 'flex-end' },
});
