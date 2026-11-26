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
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import { validarConclusao, type ErrosConclusao } from '../validators/validarConclusao';
import { ParcelaTarefaScreen } from './ParcelaTarefaScreen';

// Folha "Concluir tarefa" apresentada sobre o ecrã da parcela (Figma 24b).
// Começa vazia; <ConcluirTarefaScreen demonstrarPreenchido /> mostra o estado preenchido do Figma.
export function ConcluirTarefaScreen({ demonstrarPreenchido = false }: { demonstrarPreenchido?: boolean }) {
  const tarefa = tarefasOperador[0];
  const { registrarDTO } = useOperador();
  const { registar, pedido } = useRegistoEcra(ecrasOperador.concluir);
  const [confirmou, setConfirmou] = useState(demonstrarPreenchido && conclusaoDemonstracao.confirmou);
  const [observacao, setObservacao] = useState(demonstrarPreenchido ? conclusaoDemonstracao.observacao : '');
  const [erros, setErros] = useState<ErrosConclusao>({});

  function alterarConfirmacao(marcada: boolean) {
    registar('caixa de confirmação', { marcada });
    setConfirmou(marcada);
  }
  function alterarObservacao(texto: string) {
    registar('escrever', { observacaoRapida: texto });
    setObservacao(texto);
  }
  function concluir() {
    const novosErros = validarConclusao({ confirmouConclusao: confirmou });
    setErros(novosErros);
    // Um só registo por clique: o resultado da validação segue nos dados da ação.
    if (novosErros.confirmouConclusao) {
      registar('Concluir tarefa', { errosDeValidacao: novosErros });
      return;
    }
    registar('Concluir tarefa', { valido: true });
    registrarDTO('conclusaoTarefa', { tarefaId: tarefa.id, confirmouConclusao: confirmou, observacaoRapida: observacao.trim() });
    pedido({ metodo: 'PATCH', rota: rotasOperador.tarefa(tarefa.id), corpo: 'conclusaoTarefa' });
  }

  return <View style={styles.flex}>
    <ParcelaTarefaScreen />
    <FolhaInferior titulo="Concluir tarefa" onFechar={() => registar('fechar folha')}>
      <CartaoTarefa tarefa={tarefa} operador={operador.nome} estado="emCurso" onPress={() => registar('cartão de tarefa', { tarefaId: tarefa.id })} />
      <CaixaConfirmacao label="Confirmo que concluí a tarefa" marcada={confirmou} onChange={alterarConfirmacao} erro={erros.confirmouConclusao} />
      <TextField label="Observação rápida (opcional)" value={observacao} onChangeText={alterarObservacao} multiline />
      <Button label="Concluir tarefa" icon={<Icon name="circleCheck" color={colors.surface} />} onPress={concluir} />
      <Button label="Registar observação completa" variant="outline" icon={<Icon name="notePen" />} onPress={() => registar('Registar observação completa')} />
    </FolhaInferior>
  </View>;
}
const styles = StyleSheet.create({ flex: { flex: 1 } });
