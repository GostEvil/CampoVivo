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
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { ObservacaoFormulario } from '../types/ObservacaoFormulario';
import { validarObservacao } from '../validators/validarObservacao';

type Seletor = 'estadoCrescimento' | 'estadoSaude' | 'condicaoSolo';
const seletores = {
  estadoCrescimento: { titulo: 'Estado de crescimento', opcoes: estadosCrescimento },
  estadoSaude: { titulo: 'Estado de saúde', opcoes: estadosSaude },
  condicaoSolo: { titulo: 'Condição do solo', opcoes: condicoesSolo },
} as const;

const limiteFotografias = 3;

// Formulário "Concluir e observar" (Figma 24), apresentado como modal.
// Começa vazio; <ObservacaoScreen demonstrarPreenchido /> mostra o estado preenchido do Figma.
export function ObservacaoScreen({ anexarAberto = false, demonstrarPreenchido = false }: { anexarAberto?: boolean; demonstrarPreenchido?: boolean }) {
  const tarefa = tarefasOperador[0];
  const { registrarDTO } = useOperador();
  const { registar, pedido } = useRegistoEcra(ecrasOperador.observacao);
  const [form, setForm] = useState<ObservacaoFormulario>(() => ({ ...(demonstrarPreenchido ? observacaoDemonstracao : observacaoVazia) }));
  const [erros, setErros] = useState<ErrosFormulario<ObservacaoFormulario>>({});
  const [seletor, setSeletor] = useState<Seletor | null>(null);
  const [fotografias, setFotografias] = useState(0);
  const [anexar, setAnexar] = useState(anexarAberto);

  function alterar<K extends keyof ObservacaoFormulario>(chave: K, valor: ObservacaoFormulario[K]) {
    setForm(atual => ({ ...atual, [chave]: valor }));
  }
  function escrever(chave: 'dataColheita' | 'observacoes', valor: string) {
    registar('escrever', { [chave]: valor });
    alterar(chave, valor);
  }
  function abrirSeletor(chave: Seletor) {
    registar('abrir seletor', { seletor: chave });
    setSeletor(chave);
  }
  function confirmarSeletor(chave: Seletor, valor: string) {
    registar('confirmar seletor', { seletor: chave, valor });
    alterar(chave, valor);
    setSeletor(null);
  }
  function cancelarSeletor(chave: Seletor) {
    registar('cancelar seletor', { seletor: chave });
    setSeletor(null);
  }
  function abrirAnexar() {
    registar('Anexar fotografia', { fotografias });
    setAnexar(true);
  }
  function fecharAnexar(acao: 'fechar folha' | 'Cancelar') {
    registar(acao, { folha: 'Anexar fotografia' });
    setAnexar(false);
  }
  // Simulado (24c fora do âmbito da câmara): não abre câmara nem galeria, só conta a fotografia.
  function adicionarFotografia(origem: 'câmara' | 'galeria') {
    const total = Math.min(fotografias + 1, limiteFotografias);
    registar(origem === 'câmara' ? 'Tirar fotografia' : 'Escolher da galeria', { simulado: true, fotografias: total });
    setFotografias(total);
    setAnexar(false);
  }
  function confirmar() {
    const novosErros = validarObservacao(form);
    setErros(novosErros);
    // Um só registo por clique: o resultado da validação segue nos dados da ação.
    if (Object.keys(novosErros).length > 0) {
      registar('Confirmar conclusão e observação', { errosDeValidacao: novosErros });
      return;
    }
    registar('Confirmar conclusão e observação', { valido: true });
    registrarDTO('observacaoTarefa', {
      tarefaId: tarefa.id, confirmouConclusao: form.confirmouConclusao,
      estadoCrescimento: form.estadoCrescimento, estadoSaude: form.estadoSaude, condicaoSolo: form.condicaoSolo,
      dataColheita: dataParaISO(form.dataColheita) ?? null, observacoes: form.observacoes.trim(), fotografias,
    });
    pedido({ metodo: 'POST', rota: rotasOperador.observacoes(tarefa.id), corpo: 'observacaoTarefa' });
  }

  return <View style={styles.flex}>
    <OperadorScreen title="Concluir e observar" subtitle={`${operador.nome} · ${tarefa.parcelaId} · ${tarefa.campo}`} modal onFecharOuVoltar={() => registar('Fechar')}>
      <Card style={styles.resumo}>
        <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>{tarefa.titulo} · {tarefa.destino.replace(' · ', ' ')}</AppText><StatusBadge label={tarefa.prazo} tone="warning" /></View>
        <CaixaConfirmacao label="Confirmo que concluí a tarefa" marcada={form.confirmouConclusao} onChange={v => { registar('caixa de confirmação', { marcada: v }); alterar('confirmouConclusao', v); }} erro={erros.confirmouConclusao} />
        <AppText variant="caption" color={colors.secondary}>{resumoTarefaObservacao}</AppText>
      </Card>
      {(Object.keys(seletores) as Seletor[]).map(chave => <CampoSelecao key={chave} label={seletores[chave].titulo} valor={form[chave]} error={erros[chave]} onPress={() => abrirSeletor(chave)} />)}
      <TextField label="Data de colheita (opcional)" value={form.dataColheita} onChangeText={v => escrever('dataColheita', v)} placeholder="Selecionar se houve colheita" error={erros.dataColheita} keyboardType="numbers-and-punctuation" trailing={<Icon name="calendar" color={colors.secondary} />} />
      <TextField label="Observações" value={form.observacoes} onChangeText={v => escrever('observacoes', v)} error={erros.observacoes} multiline />
      <Button label={fotografias ? `Anexar fotografia (${fotografias}/${limiteFotografias})` : 'Anexar fotografia'} variant="outline" icon={<Icon name="camera" />} onPress={abrirAnexar} />
      <Notice tone="success" textVariant="caption" icon={<Icon name="info" size={18} />}>Confirme a conclusão e o estado observado antes de guardar. A observação fica associada à plantação atual.</Notice>
      <Button label="Confirmar conclusão e observação" icon={<Icon name="check" color={colors.surface} />} onPress={confirmar} />
      <AppText variant="caption" color={colors.secondary}>{empresa.nome} · {agricultora.nome.split(' ')[0]} será notificada da atualização.</AppText>
    </OperadorScreen>
    {anexar && <FolhaInferior titulo="Anexar fotografia" onFechar={() => fecharAnexar('fechar folha')}>
      <AppText color={colors.secondary}>Registe o estado da plantação, pragas ou problemas no solo. A fotografia fica associada à observação de {tarefa.parcelaId}.</AppText>
      <Pressable accessibilityRole="button" onPress={() => adicionarFotografia('câmara')} style={styles.opcao}>
        <View style={styles.grow}><AppText variant="action">Tirar fotografia</AppText><AppText variant="caption" color={colors.secondary}>Abrir a câmara</AppText></View>
        <Icon name="camera" color={colors.primaryMain} />
      </Pressable>
      <Pressable accessibilityRole="button" onPress={() => adicionarFotografia('galeria')} style={[styles.opcao, styles.separador]}>
        <View style={styles.grow}><AppText variant="action">Escolher da galeria</AppText><AppText variant="caption" color={colors.secondary}>JPG ou PNG até 10 MB</AppText></View>
        <Icon name="image" color={colors.primaryMain} />
      </Pressable>
      <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>Pode anexar até {limiteFotografias} fotografias por observação.</Notice>
      <Button label="Cancelar" variant="outline" onPress={() => fecharAnexar('Cancelar')} />
    </FolhaInferior>}
    {seletor && <SeletorModal title={seletores[seletor].titulo} opcoes={seletores[seletor].opcoes} valor={form[seletor]}
      onSelecionarOpcao={valor => registar('opção do seletor', { seletor, valor })}
      onConfirm={valor => confirmarSeletor(seletor, valor)} onClose={() => cancelarSeletor(seletor)} />}
  </View>;
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  resumo: { padding: 16, gap: 12, borderRadius: 20, backgroundColor: colors.primaryTint },
  opcao: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12 },
  separador: { borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 12 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
});
