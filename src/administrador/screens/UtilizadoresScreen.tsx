import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { colors } from '../../theme';
import { CampoSelecao } from '../../agricultor/components/CampoSelecao';
import { Filtros } from '../../agricultor/components/Filtros';
import { Icon } from '../../agricultor/components/Icon';
import { PessoaCard } from '../../agricultor/components/PessoaCard';
import { SeletorModal } from '../../agricultor/components/SeletorModal';
import { PesquisaCampos } from '../../agricultor/campos/components/PesquisaCampos';
import { AdministradorScreen } from '../components/AdministradorScreen';
import { empresasAdmin, utilizadoresAdmin } from '../constants/demonstracao';
import { ecrasAdministrador } from '../constants/ecras';
import { rotasAdministrador } from '../constants/rotas';
import { useAdministrador } from '../hooks/useAdministrador';
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { FiltrosUtilizadores, TipoUtilizadorAdmin } from '../types/DadosAdministrador';
import { filtrarUtilizadores } from '../validators/filtrarConsulta';

type Tipo = 'todos' | TipoUtilizadorAdmin;
const todas = 'todas';
const opcoesEmpresa = [{ value: todas, label: 'Todas as empresas' }, ...empresasAdmin.map(e => ({ value: e.id, label: e.nome }))];
const opcoesTipo = [{ value: 'todos' as const, label: 'Todos' }, { value: 'Agricultor' as const, label: 'Agricultores' }, { value: 'Operador' as const, label: 'Operadores' }];
const nomeEmpresa = (id: string) => empresasAdmin.find(e => e.id === id)?.nome ?? '';

export function UtilizadoresScreen() {
  const { registar, pedido } = useRegistoEcra(ecrasAdministrador.utilizadores, rotasAdministrador.utilizadores);
  const { registrarDTO } = useAdministrador();
  const [busca, setBusca] = useState('');
  const [filtrosVisiveis, setFiltrosVisiveis] = useState(true);
  const [seletorAberto, setSeletorAberto] = useState(false);
  const [filtros, setFiltros] = useState<FiltrosUtilizadores>({});
  const [selecionadoId, setSelecionadoId] = useState(utilizadoresAdmin[0].id);
  const visiveis = filtrarUtilizadores(utilizadoresAdmin, busca, filtros);
  const utilizador = visiveis.find(u => u.id === selecionadoId) ?? visiveis[0];

  function pesquisar(texto: string) {
    registar('escrever pesquisa', { termo: texto });
    registrarDTO('pesquisa', { recurso: 'utilizadores', termo: texto.trim() });
    setBusca(texto);
  }
  function alternarFiltros() {
    registar('botão de filtros', { visiveis: !filtrosVisiveis });
    setFiltrosVisiveis(atual => !atual);
  }
  function abrirSeletor() {
    registar('abrir seletor', { seletor: 'Empresa' });
    setSeletorAberto(true);
  }
  function cancelarSeletor() {
    registar('cancelar seletor', { seletor: 'Empresa' });
    setSeletorAberto(false);
  }
  // Confirmar o seletor aplica o filtro: um pedido com os filtros como query params.
  function aplicarEmpresa(valor: string) {
    const novos: FiltrosUtilizadores = { empresaId: valor === todas ? undefined : valor, tipo: filtros.tipo };
    registar('confirmar seletor', { seletor: 'Empresa', valor });
    registrarDTO('filtro', { recurso: 'utilizadores', filtros: novos });
    pedido({ metodo: 'GET', rota: rotasAdministrador.utilizadores, query: novos });
    setFiltros(novos);
    setSeletorAberto(false);
  }
  // Separadores de tipo: os utilizadores já estão carregados, por isso filtram no cliente.
  function escolherTipo(tipo: Tipo) {
    const novos: FiltrosUtilizadores = { empresaId: filtros.empresaId, tipo: tipo === 'todos' ? undefined : tipo };
    registar('separador de tipo', { tipo, filtradoNoCliente: true });
    registrarDTO('filtro', { recurso: 'utilizadores', filtros: novos });
    setFiltros(novos);
  }
  function escolherUtilizador(utilizadorId: string, empresaId: string) {
    registar('cartão de utilizador', { utilizadorId });
    registrarDTO('selecaoUtilizador', { utilizadorId, empresaId });
    setSelecionadoId(utilizadorId);
  }

  return <AdministradorScreen title="Utilizadores" subtitle="Administrador · Diretório global" aba="Utilizadores" onSelecionarAba={aba => registar('barra de navegação', { aba })}>
    <PesquisaCampos valor={busca} onChange={pesquisar} placeholder="Pesquisar nome ou email" filtrosVisiveis={filtrosVisiveis} alternarFiltros={alternarFiltros} rotuloFiltros="Filtros de utilizadores" />
    {filtrosVisiveis && <>
      <CampoSelecao label="Empresa" valor={opcoesEmpresa.find(o => o.value === (filtros.empresaId ?? todas))?.label} onPress={abrirSeletor} />
      <Filtros label="Tipo de utilizador" opcoes={opcoesTipo} valor={filtros.tipo ?? 'todos'} onChange={escolherTipo} />
    </>}
    {visiveis.map(u => <PessoaCard key={u.id} nome={u.nome} iniciais={u.iniciais} detalhe={`${u.tipo} · ${nomeEmpresa(u.empresaId)}`} selected={u.id === utilizador?.id} onPress={() => escolherUtilizador(u.id, u.empresaId)} />)}
    {visiveis.length === 0 && <AppText color={colors.secondary}>Não foram encontrados utilizadores.</AppText>}
    {utilizador && <>
      <AppText variant="subtitle">Detalhes · Apenas leitura</AppText>
      <Card style={styles.detalhe}>
        <View style={styles.linha}><AppText variant="subtitle" style={styles.grow}>{utilizador.nome}</AppText><AppText variant="caption" color={colors.primaryDark} style={styles.tipo}>{utilizador.tipo}</AppText></View>
        <Linha rotulo="Empresa" valor={nomeEmpresa(utilizador.empresaId)} />
        <Linha rotulo="Email" valor={utilizador.email} />
        <Linha rotulo="Telemóvel" valor={utilizador.telemovel} />
      </Card>
    </>}
    <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>Os administradores são registados diretamente na base de dados. Não existe registo público de administrador.</Notice>
    {seletorAberto && <SeletorModal title="Empresa" opcoes={opcoesEmpresa} valor={filtros.empresaId ?? todas} onSelecionarOpcao={valor => registar('opção do seletor', { seletor: 'Empresa', valor })} onConfirm={aplicarEmpresa} onClose={cancelarSeletor} />}
  </AdministradorScreen>;
}
function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <View><AppText style={styles.medio}>{rotulo}</AppText><AppText style={styles.medio}>{valor}</AppText></View>;
}
const styles = StyleSheet.create({
  detalhe: { padding: 16, gap: 16, borderRadius: 20, backgroundColor: colors.primaryTint },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  tipo: { fontFamily: 'InterSemibold' }, medio: { fontFamily: 'InterMedium', lineHeight: 22 },
});
