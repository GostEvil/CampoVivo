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
import type { EcraOperadorProps } from '../navegacao/tipos';
import { semLigacao } from '../utils/semLigacao';
import { validarConclusao, type ErrosConclusao } from '../validators/validarConclusao';

type Props = EcraOperadorProps<'ConcluirTarefa'> & { demonstrarPreenchido?: boolean };

// Folha "Concluir tarefa" (Figma 24b): rota transparentModal, por isso o ecrã 23 fica visível por baixo.
// Começa vazia; demonstrarPreenchido mostra o estado preenchido do Figma.
export function ConcluirTarefaScreen({ navigation, route, demonstrarPreenchido = false }: Props) {
  const tarefa = tarefasOperador.find(t => t.id === route.params.tarefaId) ?? tarefasOperador[0];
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
    // replace: depois de concluída, voltar atrás não reabre a folha.
    navigation.replace('Resultado', { tarefaId: tarefa.id, offline: semLigacao() });
  }

  return <View style={styles.flex}>
    <FolhaInferior titulo="Concluir tarefa" onFechar={() => navigation.goBack()}>
      <CartaoTarefa tarefa={tarefa} operador={operador.nome} estado="emCurso" onPress={() => {}} />
      <CaixaConfirmacao label="Confirmo que concluí a tarefa" marcada={confirmou} onChange={setConfirmou} erro={erros.confirmouConclusao} />
      <TextField label="Observação rápida (opcional)" value={observacao} onChangeText={setObservacao} multiline />
      <Button label="Concluir tarefa" icon={<Icon name="circleCheck" color={colors.surface} />} onPress={concluir} />
      <Button label="Registar observação completa" variant="outline" icon={<Icon name="notePen" />} onPress={() => navigation.replace('Observacao', { tarefaId: tarefa.id })} />
    </FolhaInferior>
  </View>;
}
// Mesma coluna de 480 px que os outros ecrãs: a rota transparente ocupa a janela toda no browser.
const styles = StyleSheet.create({ flex: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center' } });
