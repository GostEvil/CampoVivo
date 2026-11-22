import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { CampoSelecao } from '../../agricultor/components/CampoSelecao';
import { Icon } from '../../agricultor/components/Icon';
import { SeletorModal } from '../../agricultor/components/SeletorModal';
import { MapaParcelas, parcelasMapa, type ParcelaMapa } from '../../agricultor/campos/components/MapaParcelas';
import { PesquisaCampos } from '../../agricultor/campos/components/PesquisaCampos';
import { AdministradorScreen } from '../components/AdministradorScreen';
import { camposAdmin, empresasAdmin, totaisAdmin } from '../constants/demonstracao';

const todas = 'todas';
const opcoesAmbito = [
  { value: todas, label: `Todas as empresas · ${totaisAdmin.campos} campos` },
  ...empresasAdmin.map(e => ({ value: e.id, label: `${e.nome} · ${e.campos} campos` })),
];

function Medida({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <View style={styles.grow}><AppText style={styles.medio}>{rotulo}</AppText><AppText style={styles.medio}>{valor}</AppText></View>;
}

export function CamposAdminScreen() {
  const [busca, setBusca] = useState('');
  const [ambito, setAmbito] = useState(todas);
  const [seletorAberto, setSeletorAberto] = useState(false);
  const [campoId, setCampoId] = useState(camposAdmin[0].id);
  const [parcela, setParcela] = useState<ParcelaMapa>(parcelasMapa[0]);

  const termo = busca.trim().toLowerCase();
  const visiveis = camposAdmin.filter(c => (ambito === todas || c.empresaId === ambito) && (!termo || `${c.nome} ${c.localidade}`.toLowerCase().includes(termo)));
  const campo = visiveis.find(c => c.id === campoId) ?? visiveis[0];
  const empresa = empresasAdmin.find(e => e.id === campo?.empresaId);
  const p01 = parcela.id === 'P01';

  return <AdministradorScreen title="Campos e detalhe" subtitle="Administrador · Inspeção entre empresas" aba="Campos">
    <PesquisaCampos valor={busca} onChange={setBusca} placeholder="Pesquisar em todos os campos" filtrosVisiveis={false} alternarFiltros={() => {}} />
    <CampoSelecao label="Âmbito da listagem" valor={opcoesAmbito.find(o => o.value === ambito)?.label} onPress={() => setSeletorAberto(true)} />
    {visiveis.map(c => {
      const ativo = c.id === campo?.id;
      return <Pressable key={c.id} accessibilityRole="button" accessibilityState={{ selected: ativo }} onPress={() => setCampoId(c.id)}>
        <Card style={[styles.campo, ativo && styles.ativo]}>
          <AppText variant="action">{c.nome} · {c.localidade}</AppText>
          <AppText variant="caption" color={colors.secondary}>{empresasAdmin.find(e => e.id === c.empresaId)?.nome} · {c.area} · {c.parcelas} parcelas</AppText>
          {ativo && <AppText variant="caption" color={colors.primaryDark} style={styles.apenasLeitura}>Selecionado · Apenas leitura</AppText>}
        </Card>
      </Pressable>;
    })}
    {visiveis.length === 0 && <AppText color={colors.secondary}>Não foram encontrados campos.</AppText>}
    {campo && empresa && <>
      <Notice tone="success" textVariant="caption" icon={<Icon name="info" size={18} />}>Detalhe em consulta: {empresa.nome} → {campo.nome} → {parcela.id}</Notice>
      <AppText variant="subtitle">Parcelas do campo</AppText>
      <MapaParcelas selecionada={parcela} onSelecionar={setParcela} />
      <View style={styles.badges}><StatusBadge label="● Cultivada" tone="success" /><StatusBadge label="● Livre" /></View>
      <Card style={styles.parcela}>
        <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>{parcela.id} · {parcela.nome}</AppText><StatusBadge label={parcela.status} tone={parcela.id === 'P04' ? 'neutral' : 'success'} /></View>
        {p01
          ? <>
            <View style={styles.linha}><Medida rotulo="Área da parcela" valor="3,2 ha" /><Medida rotulo="Crescimento" valor="Vegetativo · 65%" /></View>
            <View style={styles.linha}><Medida rotulo="Plantada em" valor="12 ago. 2026" /><Medida rotulo="Colheita prevista" valor="20 nov. 2026" /></View>
            <AppText variant="caption">Humidade 42% · 18 °C · pH 6,4</AppText>
            <AppText variant="caption" color={colors.secondary}>Dados simulados · 1 plantação ativa</AppText>
          </>
          : <AppText variant="caption" color={colors.secondary}>{parcela.resumo}</AppText>}
      </Card>
      <AppText variant="caption" color={colors.secondary}>P02 Cebolas · P03 Cenouras · P04 Livre. O administrador consulta os dados sem editar campos, parcelas ou plantações.</AppText>
    </>}
    {seletorAberto && <SeletorModal title="Âmbito da listagem" opcoes={opcoesAmbito} valor={ambito}
      onConfirm={valor => { setAmbito(valor); setSeletorAberto(false); }} onClose={() => setSeletorAberto(false)} />}
  </AdministradorScreen>;
}
const styles = StyleSheet.create({
  campo: { padding: 16, gap: 12, borderRadius: 20 }, ativo: { backgroundColor: colors.primaryTint },
  apenasLeitura: { paddingLeft: 10, fontFamily: 'InterSemibold' },
  badges: { flexDirection: 'row', gap: 8 },
  parcela: { padding: 16, gap: 12, borderRadius: 20 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 12 }, grow: { flex: 1 },
  medio: { fontFamily: 'InterMedium', lineHeight: 22 },
});
