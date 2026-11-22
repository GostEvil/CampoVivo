import { StyleSheet, View } from 'react-native';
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
import { empresa, operador, tarefasOperador } from '../constants/demonstracao';

export function ParcelaTarefaScreen() {
  const tarefa = tarefasOperador[0];
  return <OperadorScreen title="P01 · Parcela e tarefa" subtitle={`Resultado QR · Quinta da Veiga · ${empresa.nome}`} back acaoCabecalho={<Icon name="more" color={colors.surface} />}>
    <Notice tone="success" textVariant="caption" icon={<Icon name="info" size={18} />}>Acesso de {operador.nome} · Tarefa atribuída por Ana Rodrigues</Notice>
    <Card style={styles.card}>
      <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>Batatas · Plantação atual</AppText><StatusBadge label="Saudável" tone="success" /></View>
      <AppText>Crescimento vegetativo · 65%</AppText>
      <View style={styles.linha}>
        <View style={styles.grow}><AppText variant="action">Plantada em</AppText><AppText>12 ago. 2026</AppText></View>
        <View style={styles.grow}><AppText variant="action">Colheita prevista</AppText><AppText>20 nov. 2026</AppText></View>
      </View>
    </Card>
    <View style={styles.linha}>
      <MedicaoParcela icon="humidade" valor="42%" legenda="Humidade do solo" />
      <MedicaoParcela icon="temperatura" valor="18 °C" legenda="Temperatura" />
    </View>
    <AppText variant="caption" color={colors.secondary}>Dados simulados · Última leitura 09:30</AppText>
    <AppText variant="subtitle">A sua tarefa nesta parcela</AppText>
    <CartaoTarefa tarefa={tarefa} operador={operador.nome} />
    <Card style={styles.card}>
      <AppText variant="action">Instruções de Ana</AppText>
      <AppText>{tarefa.descricao}</AppText>
      <AppText variant="caption" color={colors.secondary}>Prazo: 11 out. 2026, 16:00 · Prioridade alta</AppText>
    </Card>
    <Button label="Concluir tarefa" icon={<Icon name="circleCheck" color={colors.surface} />} onPress={() => {}} />
    <Button label="Registar observação" variant="outline" icon={<Icon name="notePen" />} onPress={() => {}} />
  </OperadorScreen>;
}
const styles = StyleSheet.create({
  card: { padding: 16, gap: 12, borderRadius: 20 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 12 }, grow: { flex: 1 },
});
