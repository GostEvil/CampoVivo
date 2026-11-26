import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import { MedicaoParcela } from '../../agricultor/parcelas/components/CartoesParcela';
import { CartaoTarefa } from '../components/CartaoTarefa';
import { OperadorScreen } from '../components/OperadorScreen';
import { agricultora, empresa, operador, parcelasOperador, tarefasOperador } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { rotasOperador } from '../constants/rotas';
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { ParcelaId } from '../types/DadosOperador';
import { rotaComQuery } from '../../utils/registarAcaoNaConsola';

export function ParcelaTarefaScreen({ parcelaId = 'P01' }: { parcelaId?: ParcelaId }) {
  const { registar } = useRegistoEcra(ecrasOperador.parcelaTarefa, rotaComQuery({ rota: rotasOperador.parcela(parcelaId), query: { operadorId: operador.id } }));
  const parcela = parcelasOperador.find(p => p.id === parcelaId) ?? parcelasOperador[0];
  const tarefa = tarefasOperador.find(t => t.parcelaId === parcela.id && t.estado !== 'concluida');
  const primeiroNome = agricultora.nome.split(' ')[0];

  return <OperadorScreen title={`${parcela.id} · Parcela e tarefa`} subtitle={`Resultado QR · ${parcela.campo} · ${empresa.nome}`} back
    onFecharOuVoltar={() => registar('Voltar')}
    acaoCabecalho={<Pressable accessibilityRole="button" accessibilityLabel="Mais opções" onPress={() => registar('Mais opções')}><Icon name="more" color={colors.surface} /></Pressable>}>
    <Notice tone="success" textVariant="caption" icon={<Icon name="info" size={18} />}>Acesso de {operador.nome} · Tarefa atribuída por {agricultora.nome}</Notice>
    <Card style={styles.card}>
      <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>{parcela.plantacao ? `${parcela.cultura} · Plantação atual` : 'Sem plantação ativa'}</AppText><StatusBadge label={parcela.estado} tone={parcela.tom} /></View>
      {parcela.plantacao ? <>
        <AppText>{parcela.plantacao.crescimento}</AppText>
        <View style={styles.linha}>
          <View style={styles.grow}><AppText variant="action">Plantada em</AppText><AppText>{parcela.plantacao.plantadaEm}</AppText></View>
          <View style={styles.grow}><AppText variant="action">Colheita prevista</AppText><AppText>{parcela.plantacao.colheitaPrevista}</AppText></View>
        </View>
      </> : <AppText color={colors.secondary}>{parcela.resumo}</AppText>}
    </Card>
    <View style={styles.linha}>
      <MedicaoParcela icon="humidade" valor={parcela.medicoes.humidade} legenda="Humidade do solo" />
      <MedicaoParcela icon="temperatura" valor={parcela.medicoes.temperatura} legenda="Temperatura" />
    </View>
    <AppText variant="caption" color={colors.secondary}>Dados simulados · Última leitura {parcela.medicoes.ultimaLeitura}</AppText>
    <AppText variant="subtitle">A sua tarefa nesta parcela</AppText>
    {tarefa ? <>
      <CartaoTarefa tarefa={tarefa} operador={operador.nome} onPress={() => registar('cartão de tarefa', { tarefaId: tarefa.id })} />
      {!!tarefa.descricao && <Card style={styles.card}>
        <AppText variant="action">Instruções de {primeiroNome}</AppText>
        <AppText>{tarefa.descricao}</AppText>
        <AppText variant="caption" color={colors.secondary}>Prazo: {tarefa.prazoCompleto ?? tarefa.prazo} · Prioridade {tarefa.prioridade}</AppText>
      </Card>}
      <Button label="Concluir tarefa" icon={<Icon name="circleCheck" color={colors.surface} />} onPress={() => registar('Concluir tarefa', { tarefaId: tarefa.id })} />
      <Button label="Registar observação" variant="outline" icon={<Icon name="notePen" />} onPress={() => registar('Registar observação', { tarefaId: tarefa.id })} />
    </> : <AppText color={colors.secondary}>Não tem tarefas por concluir nesta parcela.</AppText>}
  </OperadorScreen>;
}
const styles = StyleSheet.create({
  card: { padding: 16, gap: 12, borderRadius: 20 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 12 }, grow: { flex: 1 },
});
