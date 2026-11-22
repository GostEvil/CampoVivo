import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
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
import { CaixaConfirmacao } from '../components/CaixaConfirmacao';
import { OperadorScreen } from '../components/OperadorScreen';
import { empresa, operador, tarefasOperador } from '../constants/demonstracao';
import { condicoesSolo, estadosCrescimento, estadosSaude } from '../constants/opcoes';
import { useOperador } from '../hooks/useOperador';
import type { ObservacaoFormulario } from '../types/ObservacaoFormulario';
import { validarObservacao } from '../validators/validarObservacao';
import type { ErrosFormulario } from '../../agricultor/types/ErrosFormulario';

type Seletor = 'estadoCrescimento' | 'estadoSaude' | 'condicaoSolo';
const seletores = {
  estadoCrescimento: { titulo: 'Estado de crescimento', opcoes: estadosCrescimento },
  estadoSaude: { titulo: 'Estado de saúde', opcoes: estadosSaude },
  condicaoSolo: { titulo: 'Condição do solo', opcoes: condicoesSolo },
} as const;

// Formulário "Concluir e observar" (Figma 24), apresentado como modal.
export function ObservacaoScreen() {
  const tarefa = tarefasOperador[0];
  const { registrarDTO } = useOperador();
  const [form, setForm] = useState<ObservacaoFormulario>({
    confirmouConclusao: true,
    estadoCrescimento: 'Crescimento vegetativo · 65%',
    estadoSaude: 'Saudável',
    condicaoSolo: 'Húmido e sem encharcamento',
    dataColheita: '',
    observacoes: 'Rega concluída. Solo húmido e folhas saudáveis. Sem falhas no gotejamento.',
  });
  const [erros, setErros] = useState<ErrosFormulario<ObservacaoFormulario>>({});
  const [seletor, setSeletor] = useState<Seletor | null>(null);
  const [fotografias] = useState(0);

  function alterar<K extends keyof ObservacaoFormulario>(chave: K, valor: ObservacaoFormulario[K]) {
    setForm(atual => ({ ...atual, [chave]: valor }));
  }
  function confirmar() {
    const novosErros = validarObservacao(form);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;
    registrarDTO('observacaoTarefa', {
      tarefaId: tarefa.id, confirmouConclusao: form.confirmouConclusao,
      estadoCrescimento: form.estadoCrescimento, estadoSaude: form.estadoSaude, condicaoSolo: form.condicaoSolo,
      dataColheita: form.dataColheita.trim(), observacoes: form.observacoes.trim(), fotografias,
    });
  }

  return <View style={styles.flex}>
    <OperadorScreen title="Concluir e observar" subtitle={`${operador.nome} · P01 · Quinta da Veiga`} modal>
      <Card style={styles.resumo}>
        <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>Regar · P01 Batatas</AppText><StatusBadge label="Hoje, 16:00" tone="warning" /></View>
        <CaixaConfirmacao label="Confirmo que concluí a tarefa" marcada={form.confirmouConclusao} onChange={v => alterar('confirmouConclusao', v)} erro={erros.confirmouConclusao} />
        <AppText variant="caption" color={colors.secondary}>Rega de 30 minutos e gotejamento verificado.</AppText>
      </Card>
      {(Object.keys(seletores) as Seletor[]).map(chave => <CampoSelecao key={chave} label={seletores[chave].titulo} valor={form[chave]} error={erros[chave]} onPress={() => setSeletor(chave)} />)}
      <TextField label="Data de colheita (opcional)" value={form.dataColheita} onChangeText={v => alterar('dataColheita', v)} placeholder="Selecionar se houve colheita" error={erros.dataColheita} keyboardType="numbers-and-punctuation" trailing={<Icon name="calendar" color={colors.secondary} />} />
      <TextField label="Observações" value={form.observacoes} onChangeText={v => alterar('observacoes', v)} error={erros.observacoes} multiline />
      <Button label="Anexar fotografia" variant="outline" icon={<Icon name="camera" />} onPress={() => {}} />
      <Notice tone="success" textVariant="caption" icon={<Icon name="info" size={18} />}>Confirme a conclusão e o estado observado antes de guardar. A observação fica associada à plantação atual.</Notice>
      <Button label="Confirmar conclusão e observação" icon={<Icon name="check" color={colors.surface} />} onPress={confirmar} />
      <AppText variant="caption" color={colors.secondary}>{empresa.nome} · Ana será notificada da atualização.</AppText>
    </OperadorScreen>
    {seletor && <SeletorModal title={seletores[seletor].titulo} opcoes={seletores[seletor].opcoes} valor={form[seletor]}
      onConfirm={valor => { alterar(seletor, valor); setSeletor(null); }} onClose={() => setSeletor(null)} />}
  </View>;
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  resumo: { padding: 16, gap: 12, borderRadius: 20, backgroundColor: colors.primaryTint },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
});
