import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Filtros } from '../../agricultor/components/Filtros';
import { Icon } from '../../agricultor/components/Icon';
import { CartaoTarefa, rotuloEstado, tomEstado } from '../components/CartaoTarefa';
import { OperadorScreen } from '../components/OperadorScreen';
import { dataExtensoDemonstracao, operador, subtituloOperador, tarefasOperador, totalTarefasDia } from '../constants/demonstracao';
import type { EstadoTarefaOperador } from '../types/DadosOperador';

export function MinhasTarefasScreen() {
  const [estado, setEstado] = useState<EstadoTarefaOperador>('pendente');
  const contar = (e: EstadoTarefaOperador) => tarefasOperador.filter(t => t.estado === e).length;
  const concluidas = contar('concluida');
  const visiveis = tarefasOperador.filter(t => t.estado === estado);
  const opcoes = [
    { value: 'pendente' as const, label: `Pendentes (${contar('pendente')})` },
    { value: 'emCurso' as const, label: `Em curso (${contar('emCurso')})` },
    { value: 'concluida' as const, label: 'Concluídas' },
  ];
  return <OperadorScreen title="As minhas tarefas" subtitle={subtituloOperador} aba="Tarefas">
    <Card style={styles.resumo}>
      <View style={styles.row}><AppText variant="subtitle" style={styles.grow}>O seu dia no campo</AppText><StatusBadge label={dataExtensoDemonstracao} tone="success" /></View>
      <AppText>{concluidas} de {totalTarefasDia} tarefas do dia concluída</AppText>
      <View style={styles.barra}><View style={[styles.progresso, { width: `${(concluidas / totalTarefasDia) * 100}%` }]} /></View>
    </Card>
    <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>Nova atribuição de Ana: Regar P01 hoje às 16:00. 1 notificação por ler.</Notice>
    <Filtros label="Estado das tarefas" opcoes={opcoes} valor={estado} onChange={setEstado} />
    <AppText variant="subtitle">Atribuídas a si</AppText>
    {visiveis.map(t => t.estado === 'emCurso'
      ? <Card key={t.id} style={styles.curso}>
        <View style={styles.row}><AppText variant="action" style={styles.grow}>{t.titulo}</AppText><StatusBadge label={rotuloEstado[t.estado]} tone={tomEstado[t.estado]} /></View>
        <AppText variant="caption" color={colors.secondary}>{t.campo} · {t.prazo} · {operador.nome}</AppText>
        <AppText variant="caption">{t.descricao}</AppText>
      </Card>
      : <CartaoTarefa key={t.id} tarefa={t} operador={operador.nome} />)}
    {visiveis.length === 0 && <AppText color={colors.secondary}>Não existem tarefas neste estado.</AppText>}
    <AppText variant="caption" color={colors.secondary}>Consulte a parcela pela tarefa ou através do seu código QR.</AppText>
  </OperadorScreen>;
}
const styles = StyleSheet.create({
  resumo: { padding: 16, gap: 12, borderRadius: 20, backgroundColor: colors.primaryTint },
  curso: { padding: 16, gap: 12, borderRadius: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  barra: { height: 6, borderRadius: 3, backgroundColor: '#CADFCB', overflow: 'hidden' },
  progresso: { height: 6, borderRadius: 3, backgroundColor: colors.primaryMain },
});
