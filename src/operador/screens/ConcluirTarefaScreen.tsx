import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import { CartaoTarefa } from '../components/CartaoTarefa';
import { CaixaConfirmacao } from '../components/CaixaConfirmacao';
import { FolhaInferior } from '../components/FolhaInferior';
import { operador, tarefasOperador } from '../constants/demonstracao';
import { useOperador } from '../hooks/useOperador';
import { validarConclusao, type ErrosConclusao } from '../validators/validarConclusao';
import { ParcelaTarefaScreen } from './ParcelaTarefaScreen';

// Folha "Concluir tarefa" apresentada sobre o ecrã da parcela (Figma 24b).
export function ConcluirTarefaScreen() {
  const tarefa = tarefasOperador[0];
  const { registrarDTO } = useOperador();
  const [confirmou, setConfirmou] = useState(true);
  const [observacao, setObservacao] = useState('Solo húmido, gotejamento a funcionar.');
  const [erros, setErros] = useState<ErrosConclusao>({});

  function concluir() {
    const novosErros = validarConclusao({ confirmouConclusao: confirmou });
    setErros(novosErros);
    if (novosErros.confirmouConclusao) return;
    registrarDTO('conclusaoTarefa', { tarefaId: tarefa.id, confirmouConclusao: confirmou, observacaoRapida: observacao.trim() });
  }

  return <View style={{ flex: 1 }}>
    <ParcelaTarefaScreen />
    <FolhaInferior titulo="Concluir tarefa">
      <CartaoTarefa tarefa={tarefa} operador={operador.nome} estado="emCurso" />
      <CaixaConfirmacao label="Confirmo que concluí a tarefa" marcada={confirmou} onChange={setConfirmou} erro={erros.confirmouConclusao} />
      <TextField label="Observação rápida (opcional)" value={observacao} onChangeText={setObservacao} multiline />
      <Button label="Concluir tarefa" icon={<Icon name="circleCheck" color={colors.surface} />} onPress={concluir} />
      <Button label="Registar observação completa" variant="outline" icon={<Icon name="notePen" />} onPress={() => {}} />
    </FolhaInferior>
  </View>;
}
