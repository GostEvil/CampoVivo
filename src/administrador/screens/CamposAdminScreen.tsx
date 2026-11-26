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
import { camposAdmin, detalheP01Admin, empresasAdmin, legendaParcelasAdmin, totaisAdmin } from '../constants/demonstracao';
import { ecrasAdministrador } from '../constants/ecras';
import { rotasAdministrador } from '../constants/rotas';
import { useAdministrador } from '../hooks/useAdministrador';
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { FiltrosCampos } from '../types/DadosAdministrador';
import { filtrarCampos } from '../validators/filtrarConsulta';

const todas = 'todas';
const opcoesAmbito = [
  { value: todas, label: `Todas as empresas · ${totaisAdmin.campos} campos` },
  ...empresasAdmin.map(e => ({ value: e.id, label: `${e.nome} · ${e.campos} campos` })),
];

function Medida({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <View style={styles.grow}><AppText style={styles.medio}>{rotulo}</AppText><AppText style={styles.medio}>{valor}</AppText></View>;
}

export function CamposAdminScreen() {
  const { registar, pedido } = useRegistoEcra(ecrasAdministrador.campos, rotasAdministrador.campos);
  const { registrarDTO } = useAdministrador();
  const [busca, setBusca] = useState('');
  const [filtrosVisiveis, setFiltrosVisiveis] = useState(true);
  const [filtros, setFiltros] = useState<FiltrosCampos>({});
  const [seletorAberto, setSeletorAberto] = useState(false);
  const [campoId, setCampoId] = useState(camposAdmin[0].id);
  const [parcela, setParcela] = useState<ParcelaMapa>(parcelasMapa[0]);

  const visiveis = filtrarCampos(camposAdmin, busca, filtros);
  const campo = visiveis.find(c => c.id === campoId) ?? visiveis[0];
  const empresa = empresasAdmin.find(e => e.id === campo?.empresaId);
  const p01 = parcela.id === 'P01';

  function pesquisar(texto: string) {
    registar('escrever pesquisa', { termo: texto });
    registrarDTO('pesquisa', { recurso: 'campos', termo: texto.trim() });
    setBusca(texto);
  }
  function alternarFiltros() {
    registar('botão de filtros', { visiveis: !filtrosVisiveis });
    setFiltrosVisiveis(atual => !atual);
  }
  function abrirSeletor() {
    registar('abrir seletor', { seletor: 'Âmbito da listagem' });
    setSeletorAberto(true);
  }
  function cancelarSeletor() {
    registar('cancelar seletor', { seletor: 'Âmbito da listagem' });
    setSeletorAberto(false);
  }
  // Confirmar o seletor aplica o filtro: um pedido com a empresa como query param.
  function aplicarAmbito(valor: string) {
    const novos: FiltrosCampos = valor === todas ? {} : { empresaId: valor };
    registar('confirmar seletor', { seletor: 'Âmbito da listagem', valor });
    registrarDTO('filtro', { recurso: 'campos', filtros: novos });
    pedido({ metodo: 'GET', rota: rotasAdministrador.campos, query: novos });
    setFiltros(novos);
    setSeletorAberto(false);
  }
  function escolherCampo(id: string, empresaId: string) {
    registar('cartão de campo', { campoId: id });
    registrarDTO('selecaoCampo', { empresaId, campoId: id });
    setCampoId(id);
  }
  function escolherParcela(nova: ParcelaMapa) {
    registar('parcela do mapa', { parcelaId: nova.id });
    if (campo) registrarDTO('selecaoParcela', { campoId: campo.id, parcelaId: nova.id });
    setParcela(nova);
  }

  return <AdministradorScreen title="Campos e detalhe" subtitle="Administrador · Inspeção entre empresas" aba="Campos" onSelecionarAba={aba => registar('barra de navegação', { aba })}>
    <PesquisaCampos valor={busca} onChange={pesquisar} placeholder="Pesquisar em todos os campos" filtrosVisiveis={filtrosVisiveis} alternarFiltros={alternarFiltros} />
    {filtrosVisiveis && <CampoSelecao label="Âmbito da listagem" valor={opcoesAmbito.find(o => o.value === (filtros.empresaId ?? todas))?.label} onPress={abrirSeletor} />}
    {visiveis.map(c => {
      const ativo = c.id === campo?.id;
      return <Pressable key={c.id} accessibilityRole="button" accessibilityState={{ selected: ativo }} onPress={() => escolherCampo(c.id, c.empresaId)}>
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
      <MapaParcelas selecionada={parcela} onSelecionar={escolherParcela} />
      <View style={styles.badges}><StatusBadge label="● Cultivada" tone="success" /><StatusBadge label="● Livre" /></View>
      <Card style={styles.parcela}>
        <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>{parcela.id} · {parcela.nome}</AppText><StatusBadge label={parcela.status} tone={parcela.id === 'P04' ? 'neutral' : 'success'} /></View>
        {p01
          ? <>
            <View style={styles.linha}><Medida rotulo="Área da parcela" valor={detalheP01Admin.area} /><Medida rotulo="Crescimento" valor={detalheP01Admin.crescimento} /></View>
            <View style={styles.linha}><Medida rotulo="Plantada em" valor={detalheP01Admin.plantadaEm} /><Medida rotulo="Colheita prevista" valor={detalheP01Admin.colheitaPrevista} /></View>
            <AppText variant="caption">{detalheP01Admin.medicoes}</AppText>
            <AppText variant="caption" color={colors.secondary}>{detalheP01Admin.nota}</AppText>
          </>
          : <AppText variant="caption" color={colors.secondary}>{parcela.resumo}</AppText>}
      </Card>
      <AppText variant="caption" color={colors.secondary}>{legendaParcelasAdmin}</AppText>
    </>}
    {seletorAberto && <SeletorModal title="Âmbito da listagem" opcoes={opcoesAmbito} valor={filtros.empresaId ?? todas} onSelecionarOpcao={valor => registar('opção do seletor', { seletor: 'Âmbito da listagem', valor })} onConfirm={aplicarAmbito} onClose={cancelarSeletor} />}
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
