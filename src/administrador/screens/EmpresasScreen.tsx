import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Filtros } from '../../agricultor/components/Filtros';
import { Icon } from '../../agricultor/components/Icon';
import { OpcaoConta } from '../../agricultor/components/OpcaoConta';
import { PesquisaCampos } from '../../agricultor/campos/components/PesquisaCampos';
import { AdministradorScreen } from '../components/AdministradorScreen';
import { CartaoMetrica } from '../components/CartaoMetrica';
import { empresasAdmin, localidadesAdmin, totaisAdmin } from '../constants/demonstracao';
import { ecrasAdministrador } from '../constants/ecras';
import { rotasAdministrador } from '../constants/rotas';
import { useAdministrador } from '../hooks/useAdministrador';
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { FiltrosEmpresas } from '../types/DadosAdministrador';
import { filtrarEmpresas } from '../validators/filtrarConsulta';

const todas = 'todas';
const opcoesLocalidade = [{ value: todas, label: 'Todas' }, ...localidadesAdmin.map(l => ({ value: l, label: l }))];

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <View><AppText style={styles.medio}>{rotulo}</AppText><AppText style={styles.medio}>{valor}</AppText></View>;
}

export function EmpresasScreen() {
  const { registar, pedido } = useRegistoEcra(ecrasAdministrador.empresas, rotasAdministrador.empresas);
  const { empresaSelecionadaId, selecionarEmpresa, registrarDTO } = useAdministrador();
  const [busca, setBusca] = useState('');
  const [filtrosVisiveis, setFiltrosVisiveis] = useState(false);
  const [localidade, setLocalidade] = useState(todas);
  const [filtros, setFiltros] = useState<FiltrosEmpresas>({});
  const visiveis = filtrarEmpresas(empresasAdmin, busca, filtros);
  const empresa = empresasAdmin.find(e => e.id === empresaSelecionadaId) ?? empresasAdmin[0];

  // Os dados já estão carregados: a pesquisa filtra no cliente, sem pedido.
  function pesquisar(texto: string) {
    registar('escrever pesquisa', { termo: texto });
    registrarDTO('pesquisa', { recurso: 'empresas', termo: texto.trim() });
    setBusca(texto);
  }
  function alternarFiltros() {
    registar('botão de filtros', { visiveis: !filtrosVisiveis });
    setFiltrosVisiveis(atual => !atual);
  }
  function escolherLocalidade(valor: string) {
    registar('opção de filtro', { localidade: valor });
    setLocalidade(valor);
  }
  // Filtros com botão "Aplicar": um pedido no clique, com os filtros como query params.
  function aplicarFiltros() {
    const novos: FiltrosEmpresas = localidade === todas ? {} : { localidade };
    registar('Aplicar filtros', novos);
    registrarDTO('filtro', { recurso: 'empresas', filtros: novos });
    pedido({ metodo: 'GET', rota: rotasAdministrador.empresas, query: novos });
    setFiltros(novos);
    setFiltrosVisiveis(false);
  }
  function escolherEmpresa(empresaId: string) {
    registar('cartão de empresa', { empresaId });
    selecionarEmpresa(empresaId);
  }

  return <AdministradorScreen title="Empresas" subtitle="Administrador · Todas as empresas" aba="Empresas" onSelecionarAba={aba => registar('barra de navegação', { aba })}>
    <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>Consulta global · Acesso apenas de leitura</Notice>
    <PesquisaCampos valor={busca} onChange={pesquisar} placeholder="Pesquisar empresa ou NIF" filtrosVisiveis={filtrosVisiveis} alternarFiltros={alternarFiltros} rotuloFiltros="Filtros de empresas" />
    {filtrosVisiveis && <Card style={styles.filtros}>
      <AppText variant="action">Localidade</AppText>
      <Filtros label="Filtrar por localidade" opcoes={opcoesLocalidade} valor={localidade} onChange={escolherLocalidade} />
      <Button label="Aplicar filtros" onPress={aplicarFiltros} />
    </Card>}
    <View style={styles.metricas}>
      <CartaoMetrica icon="building" valor={String(totaisAdmin.empresas)} legenda="Empresas" />
      <CartaoMetrica icon="users" valor={String(totaisAdmin.utilizadores)} legenda="Utilizadores" />
      <CartaoMetrica icon="sprout" valor={String(totaisAdmin.campos)} legenda="Campos" />
    </View>
    {visiveis.map(e => {
      const ativa = e.id === empresa.id;
      return <Pressable key={e.id} accessibilityRole="button" accessibilityState={{ selected: ativa }} onPress={() => escolherEmpresa(e.id)}>
        <Card style={[styles.empresa, ativa && styles.ativa]}>
          <View style={styles.linha}><AppText variant="action" style={styles.grow}>{e.nome}</AppText>{ativa && <StatusBadge label="Selecionada" tone="success" />}</View>
          <AppText variant="caption" color={colors.secondary}>{e.localidade} · {e.utilizadores} utilizadores · {e.campos} campos</AppText>
        </Card>
      </Pressable>;
    })}
    {visiveis.length === 0 && <AppText color={colors.secondary}>Não foram encontradas empresas.</AppText>}
    <AppText variant="subtitle">Detalhes da empresa</AppText>
    <Card style={styles.detalhe}>
      <Linha rotulo="Nome / NIF" valor={`${empresa.nome} · ${empresa.nif}`} />
      <Linha rotulo="Morada" valor={empresa.morada} />
      <Linha rotulo="Agricultor responsável" valor={`${empresa.responsavel} · ${empresa.emailResponsavel}`} />
      <AppText variant="caption" color={colors.secondary}>{empresa.utilizadores} utilizadores: 1 agricultor e {empresa.operadores} operadores</AppText>
      <View style={styles.separador}><OpcaoConta title="Ver campos desta empresa" subtitle={`${empresa.campos} campos · ${empresa.parcelas} parcelas · ${empresa.area}`} icon="chevron"
        onPress={() => registar('Ver campos desta empresa', { empresaId: empresa.id })} /></View>
    </Card>
  </AdministradorScreen>;
}
const styles = StyleSheet.create({
  metricas: { flexDirection: 'row', gap: 12 },
  filtros: { padding: 16, gap: 12, borderRadius: 20 },
  empresa: { padding: 16, gap: 12, borderRadius: 20 }, ativa: { backgroundColor: colors.primaryTint },
  detalhe: { padding: 16, gap: 12, borderRadius: 20 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  medio: { fontFamily: 'InterMedium', lineHeight: 22 },
  separador: { borderTopWidth: 1, borderTopColor: colors.divider },
});
