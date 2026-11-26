import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Filtros } from '../../agricultor/components/Filtros';
import { Icon } from '../../agricultor/components/Icon';
import { CartaoTarefa, rotuloEstado, tomEstado } from '../components/CartaoTarefa';
import { IconeDestaque } from '../components/IconeDestaque';
import { OperadorScreen } from '../components/OperadorScreen';
import { PushNotificacao } from '../components/PushNotificacao';
import type { AbaOperador } from '../components/NavegacaoOperador';
import { dataExtensoDemonstracao, operador, subtituloOperador, tarefasOperador, totalTarefasDia } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { rotasOperador } from '../constants/rotas';
import { useOperador } from '../hooks/useOperador';
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { EstadoTarefaOperador, TarefaOperador } from '../types/DadosOperador';

export function MinhasTarefasScreen({ push = false, vazio = false }: { push?: boolean; vazio?: boolean }) {
  const ecraAtual = vazio ? ecrasOperador.tarefasVazio : push ? ecrasOperador.tarefasPush : ecrasOperador.tarefas;
  // Um só GET ao abrir; os separadores filtram no cliente, sem novos pedidos.
  const { registar } = useRegistoEcra(ecraAtual, rotasOperador.tarefas);
  const { notificacoes } = useOperador();
  const [estado, setEstado] = useState<EstadoTarefaOperador>('pendente');
  const porLer = notificacoes.filter(n => !n.lida).length;
  const tarefas = vazio ? [] : tarefasOperador;
  const contar = (e: EstadoTarefaOperador) => tarefas.filter(t => t.estado === e).length;
  const concluidas = vazio ? totalTarefasDia : contar('concluida');
  const visiveis = tarefas.filter(t => t.estado === estado);
  const opcoes = [
    { value: 'pendente' as const, label: `Pendentes (${contar('pendente')})` },
    { value: 'emCurso' as const, label: `Em curso (${contar('emCurso')})` },
    { value: 'concluida' as const, label: vazio ? `Concluídas (${concluidas})` : 'Concluídas' },
  ];

  function mudarEstado(novo: EstadoTarefaOperador) {
    registar('separador de estado', { estado: novo, filtradoNoCliente: true });
    setEstado(novo);
  }
  function abrirTarefa(tarefa: TarefaOperador) {
    registar('cartão de tarefa', { tarefaId: tarefa.id, parcelaId: tarefa.parcelaId });
  }
  const navegar = (aba: AbaOperador) => registar('barra de navegação', { aba });

  const filtros = <Filtros label="Estado das tarefas" opcoes={opcoes} valor={estado} onChange={mudarEstado} />;
  const ecra = vazio
    ? <OperadorScreen title="As minhas tarefas" subtitle={subtituloOperador} aba="Tarefas" onSelecionarAba={navegar}>
      {filtros}
      <View style={styles.vazio}>
        <IconeDestaque icon="clipboardCheck" />
        <AppText variant="title" style={styles.centro}>Está tudo em dia</AppText>
        <AppText color={colors.secondary} style={styles.centro}>Não tem tarefas pendentes. Quando o agricultor lhe atribuir uma nova tarefa, recebe uma notificação.</AppText>
      </View>
      <Notice tone="success" textVariant="caption" icon={<Icon name="circleCheck" size={18} />}>Hoje concluiu {concluidas} tarefas na Quinta da Veiga.</Notice>
      <Button label="Ler código QR de uma parcela" variant="soft" icon={<Icon name="scan" />} onPress={() => registar('Ler código QR de uma parcela')} />
    </OperadorScreen>
    : <OperadorScreen title="As minhas tarefas" subtitle={subtituloOperador} aba="Tarefas" onSelecionarAba={navegar}>
      <Card style={styles.resumo}>
        <View style={styles.row}><AppText variant="subtitle" style={styles.grow}>O seu dia no campo</AppText><StatusBadge label={dataExtensoDemonstracao} tone="success" /></View>
        <AppText>{concluidas} de {totalTarefasDia} tarefas do dia concluída</AppText>
        <View style={styles.barra}><View style={[styles.progresso, { width: `${(concluidas / totalTarefasDia) * 100}%` }]} /></View>
      </Card>
      {porLer > 0 && <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>Nova atribuição de Ana: Regar P01 hoje às 16:00. {porLer} {porLer === 1 ? 'notificação' : 'notificações'} por ler.</Notice>}
      {filtros}
      <AppText variant="subtitle">Atribuídas a si</AppText>
      {visiveis.map(t => t.estado === 'emCurso'
        ? <Pressable key={t.id} accessibilityRole="button" onPress={() => abrirTarefa(t)}><Card style={styles.curso}>
          <View style={styles.row}><AppText variant="action" style={styles.grow}>{t.titulo}</AppText><StatusBadge label={rotuloEstado[t.estado]} tone={tomEstado[t.estado]} /></View>
          <AppText variant="caption" color={colors.secondary}>{t.campo} · {t.prazo} · {operador.nome}</AppText>
          <AppText variant="caption">{t.descricao}</AppText>
        </Card></Pressable>
        : <CartaoTarefa key={t.id} tarefa={t} operador={operador.nome} onPress={() => abrirTarefa(t)} />)}
      {visiveis.length === 0 && <AppText color={colors.secondary}>Não existem tarefas neste estado.</AppText>}
      <AppText variant="caption" color={colors.secondary}>Consulte a parcela pela tarefa ou através do seu código QR.</AppText>
    </OperadorScreen>;
  if (!push) return ecra;
  return <View style={styles.flex}>{ecra}<PushNotificacao titulo="Nova tarefa atribuída" descricao="Ana Rodrigues: Regar P01 · Batatas até hoje, 16:00. Prioridade alta." /></View>;
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  resumo: { padding: 16, gap: 12, borderRadius: 20, backgroundColor: colors.primaryTint },
  curso: { padding: 16, gap: 12, borderRadius: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  barra: { height: 6, borderRadius: 3, backgroundColor: '#CADFCB', overflow: 'hidden' },
  progresso: { height: 6, borderRadius: 3, backgroundColor: colors.primaryMain },
  vazio: { gap: 16, paddingVertical: 36 }, centro: { textAlign: 'center' },
});
