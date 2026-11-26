import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import { CartaoTarefa } from '../components/CartaoTarefa';
import { CaixaConfirmacao } from '../components/CaixaConfirmacao';
import { FolhaInferior } from '../components/FolhaInferior';
import { conclusaoDemonstracao, operador, tarefasOperador } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { rotasOperador } from '../constants/rotas';
import { useOperador } from '../hooks/useOperador';
import { usePedidos } from '../hooks/usePedidos';
import { validarConclusao, type ErrosConclusao } from '../validators/validarConclusao';
import { ParcelaTarefaScreen } from './ParcelaTarefaScreen';

// Folha "Concluir tarefa" apresentada sobre o ecrã da parcela (Figma 24b).
// Começa vazia; <ConcluirTarefaScreen demonstrarPreenchido /> mostra o estado preenchido do Figma.
export function ConcluirTarefaScreen({ demonstrarPreenchido = false }: { demonstrarPreenchido?: boolean }) {
  const tarefa = tarefasOperador[0];
  const { registrarDTO } = useOperador();
  const pedido = usePedidos(ecrasOperador.concluir);
  const [confirmou, setConfirmou] = useState(demonstrarPreenchido && conclusaoDemonstracao.confirmou);
  const [observacao, setObservacao] = useState(demonstrarPreenchido ? conclusaoDemonstracao.observacao : '');
  const [erros, setErros] = useState<ErrosConclusao>({});

  function concluir() {
    const novosErros = validarConclusao({ confirmouConclusao: confirmou });
    setErros(novosErros);
    if (novosErros.confirmouConclusao) return;
    registrarDTO('conclusaoTarefa', { tarefaId: tarefa.id, confirmouConclusao: confirmou, observacaoRapida: observacao.trim() });
    pedido({ metodo: 'PATCH', rota: rotasOperador.tarefa(tarefa.id), corpo: 'conclusaoTarefa' });
  }

  return <View style={styles.flex}>
    <ParcelaTarefaScreen />
    <FolhaInferior titulo="Concluir tarefa">
      <CartaoTarefa tarefa={tarefa} operador={operador.nome} estado="emCurso" onPress={() => {}} />
      <CaixaConfirmacao label="Confirmo que concluí a tarefa" marcada={confirmou} onChange={setConfirmou} erro={erros.confirmouConclusao} />
      <TextField label="Observação rápida (opcional)" value={observacao} onChangeText={setObservacao} multiline />
      <Button label="Concluir tarefa" icon={<Icon name="circleCheck" color={colors.surface} />} onPress={concluir} />
      <Button label="Registar observação completa" variant="outline" icon={<Icon name="notePen" />} onPress={() => {}} />
    </FolhaInferior>
  </View>;
}
const styles = StyleSheet.create({ flex: { flex: 1 } });
