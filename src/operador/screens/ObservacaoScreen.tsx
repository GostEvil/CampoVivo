import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { TextField } from '../../components/TextField';
import { colors } from '../../theme';
import { CampoSelecao } from '../../agricultor/components/CampoSelecao';
import { Icon } from '../../agricultor/components/Icon';
import { SeletorModal } from '../../agricultor/components/SeletorModal';
import type { ErrosFormulario } from '../../agricultor/types/ErrosFormulario';
import { dataParaISO } from '../../agricultor/validators/validarCriarTarefa';
import { CaixaConfirmacao } from '../components/CaixaConfirmacao';
import { FolhaInferior } from '../components/FolhaInferior';
import { OperadorScreen } from '../components/OperadorScreen';
import { agricultora, empresa, observacaoDemonstracao, observacaoVazia, operador, resumoTarefaObservacao, tarefasOperador } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { condicoesSolo, estadosCrescimento, estadosSaude } from '../constants/opcoes';
import { rotasOperador } from '../constants/rotas';
import { useOperador } from '../hooks/useOperador';
import { usePedidos } from '../hooks/usePedidos';
import type { EcraOperadorProps } from '../navegacao/tipos';
import type { ObservacaoFormulario } from '../types/ObservacaoFormulario';
import { semLigacao } from '../utils/semLigacao';
import { validarObservacao } from '../validators/validarObservacao';

type Seletor = 'estadoCrescimento' | 'estadoSaude' | 'condicaoSolo';
const seletores = {
  estadoCrescimento: { titulo: 'Estado de crescimento', opcoes: estadosCrescimento },
  estadoSaude: { titulo: 'Estado de saúde', opcoes: estadosSaude },
  condicaoSolo: { titulo: 'Condição do solo', opcoes: condicoesSolo },
} as const;

const limiteFotografias = 3;

type Props = EcraOperadorProps<'Observacao'> & { anexarAberto?: boolean; demonstrarPreenchido?: boolean };

// Formulário "Concluir e observar" (Figma 24), apresentado como modal (Fechar faz goBack no OperadorScreen).
// Começa vazio; demonstrarPreenchido mostra o estado preenchido do Figma.
export function ObservacaoScreen({ navigation, route, anexarAberto = false, demonstrarPreenchido = false }: Props) {
  const tarefa = tarefasOperador.find(t => t.id === route.params.tarefaId) ?? tarefasOperador[0];
  const { registrarDTO } = useOperador();
  const pedido = usePedidos(ecrasOperador.observacao);
  const [form, setForm] = useState<ObservacaoFormulario>(() => ({ ...(demonstrarPreenchido ? observacaoDemonstracao : observacaoVazia) }));
  const [erros, setErros] = useState<ErrosFormulario<ObservacaoFormulario>>({});
  const [seletor, setSeletor] = useState<Seletor | null>(null);
  const [fotografias, setFotografias] = useState(0);
  const [anexar, setAnexar] = useState(anexarAberto);

  function alterar<K extends keyof ObservacaoFormulario>(chave: K, valor: ObservacaoFormulario[K]) {
    setForm(atual => ({ ...atual, [chave]: valor }));
  }
  // Simulado (24c fora do âmbito da câmara): não abre câmara nem galeria, só conta a fotografia.
  function adicionarFotografia() {
    setFotografias(total => Math.min(total + 1, limiteFotografias));
    setAnexar(false);
  }
  function confirmar() {
    const novosErros = validarObservacao(form);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;
    registrarDTO('observacaoTarefa', {
      tarefaId: tarefa.id, confirmouConclusao: form.confirmouConclusao,
      estadoCrescimento: form.estadoCrescimento, estadoSaude: form.estadoSaude, condicaoSolo: form.condicaoSolo,
      dataColheita: dataParaISO(form.dataColheita) ?? null, observacoes: form.observacoes.trim(), fotografias,
    });
    pedido({ metodo: 'POST', rota: rotasOperador.observacoes(tarefa.id), corpo: 'observacaoTarefa' });
    // replace: depois de guardada, voltar atrás não reabre o formulário.
    navigation.replace('Resultado', { tarefaId: tarefa.id, offline: semLigacao() });
  }

  return <View style={styles.flex}>
    <OperadorScreen title="Concluir e observar" subtitle={`${operador.nome} · ${tarefa.parcelaId} · ${tarefa.campo}`} modal>
      <Card style={styles.resumo}>
        <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>{tarefa.titulo} · {tarefa.destino.replace(' · ', ' ')}</AppText><StatusBadge label={tarefa.prazo} tone="warning" /></View>
        <CaixaConfirmacao label="Confirmo que concluí a tarefa" marcada={form.confirmouConclusao} onChange={v => alterar('confirmouConclusao', v)} erro={erros.confirmouConclusao} />
        <AppText variant="caption" color={colors.secondary}>{resumoTarefaObservacao}</AppText>
      </Card>
      {(Object.keys(seletores) as Seletor[]).map(chave => <CampoSelecao key={chave} label={seletores[chave].titulo} valor={form[chave]} error={erros[chave]} onPress={() => setSeletor(chave)} />)}
      <TextField label="Data de colheita (opcional)" value={form.dataColheita} onChangeText={v => alterar('dataColheita', v)} placeholder="Selecionar se houve colheita" error={erros.dataColheita} keyboardType="numbers-and-punctuation" trailing={<Icon name="calendar" color={colors.secondary} />} />
      <TextField label="Observações" value={form.observacoes} onChangeText={v => alterar('observacoes', v)} error={erros.observacoes} multiline />
      <Button label={fotografias ? `Anexar fotografia (${fotografias}/${limiteFotografias})` : 'Anexar fotografia'} variant="outline" icon={<Icon name="camera" />} onPress={() => setAnexar(true)} />
      <Notice tone="success" textVariant="caption" icon={<Icon name="info" size={18} />}>Confirme a conclusão e o estado observado antes de guardar. A observação fica associada à plantação atual.</Notice>
      <Button label="Confirmar conclusão e observação" icon={<Icon name="check" color={colors.surface} />} onPress={confirmar} />
      <AppText variant="caption" color={colors.secondary}>{empresa.nome} · {agricultora.nome.split(' ')[0]} será notificada da atualização.</AppText>
    </OperadorScreen>
    {anexar && <FolhaInferior titulo="Anexar fotografia" onFechar={() => setAnexar(false)}>
      <AppText color={colors.secondary}>Registe o estado da plantação, pragas ou problemas no solo. A fotografia fica associada à observação de {tarefa.parcelaId}.</AppText>
      <Pressable accessibilityRole="button" onPress={adicionarFotografia} style={styles.opcao}>
        <View style={styles.grow}><AppText variant="action">Tirar fotografia</AppText><AppText variant="caption" color={colors.secondary}>Abrir a câmara</AppText></View>
        <Icon name="camera" color={colors.primaryMain} />
      </Pressable>
      <Pressable accessibilityRole="button" onPress={adicionarFotografia} style={[styles.opcao, styles.separador]}>
        <View style={styles.grow}><AppText variant="action">Escolher da galeria</AppText><AppText variant="caption" color={colors.secondary}>JPG ou PNG até 10 MB</AppText></View>
        <Icon name="image" color={colors.primaryMain} />
      </Pressable>
      <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>Pode anexar até {limiteFotografias} fotografias por observação.</Notice>
      <Button label="Cancelar" variant="outline" onPress={() => setAnexar(false)} />
    </FolhaInferior>}
    {seletor && <SeletorModal title={seletores[seletor].titulo} opcoes={seletores[seletor].opcoes} valor={form[seletor]}
      onConfirm={valor => { alterar(seletor, valor); setSeletor(null); }} onClose={() => setSeletor(null)} />}
  </View>;
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  resumo: { padding: 16, gap: 12, borderRadius: 20, backgroundColor: colors.primaryTint },
  opcao: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12 },
  separador: { borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
});
