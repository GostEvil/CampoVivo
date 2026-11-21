import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { colors } from '../../theme';
import { AgricultorScreen } from '../components/AgricultorScreen';
import { ConfirmacaoHeading } from '../components/ConfirmacaoHeading';
import { Dado } from '../components/Dado';
import { Icon } from '../components/Icon';
import { catalogo, tarefaDemonstracao } from '../constants/demonstracao';

export function TarefaAtribuidaScreen() {
  const tarefa = tarefaDemonstracao;
  const operador = catalogo.operadores.find(o => o.id === tarefa.operadorId)!;
  return <AgricultorScreen>
    <ConfirmacaoHeading tipo="send" titulo="Tarefa atribuída" descricao={`${operador.nome} recebeu uma notificação e já vê a tarefa na sua lista.`} />
    <Card style={styles.card}><AppText variant="action">Regar · Prioridade alta</AppText>
      <Dado inline label="Parcela" valor={catalogo.parcelas.find(p => p.id === tarefa.parcelaId)!.nome} />
      <Dado inline label="Campo" valor={catalogo.campos.find(c => c.id === tarefa.campoId)!.nome} />
      <Dado inline label="Operador" valor={operador.nome} /><Dado inline label="Prazo" valor={`Hoje, ${tarefa.hora}`} />
    </Card>
    <Notice>Será notificado quando a tarefa for concluída.</Notice>
    <View style={styles.actions}><Button label="Ver tarefas da empresa" icon={<Icon name="tasks" color={colors.surface} />} onPress={() => {}} /><Button label="Criar outra tarefa" variant="outline" icon={<Icon name="plus" />} onPress={() => {}} /></View>
  </AgricultorScreen>;
}
const styles = StyleSheet.create({ card: { padding: 16, gap: 12 }, actions: { flexGrow: 1, justifyContent: 'flex-end', gap: 12, paddingTop: 64, paddingBottom: 12 } });
