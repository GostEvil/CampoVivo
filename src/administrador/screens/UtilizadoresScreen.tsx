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
import { usePedidos } from '../hooks/usePedidos';
import type { FiltrosUtilizadores, TipoUtilizadorAdmin } from '../types/DadosAdministrador';
import { filtrarUtilizadores } from '../validators/filtrarConsulta';

type Tipo = 'todos' | TipoUtilizadorAdmin;
const todas = 'todas';
const opcoesEmpresa = [{ value: todas, label: 'Todas as empresas' }, ...empresasAdmin.map(e => ({ value: e.id, label: e.nome }))];
const opcoesTipo = [{ value: 'todos' as const, label: 'Todos' }, { value: 'Agricultor' as const, label: 'Agricultores' }, { value: 'Operador' as const, label: 'Operadores' }];
const nomeEmpresa = (id: string) => empresasAdmin.find(e => e.id === id)?.nome ?? '';

export function UtilizadoresScreen() {
  const pedido = usePedidos(ecrasAdministrador.utilizadores, rotasAdministrador.utilizadores);
  const { registrarDTO } = useAdministrador();
  const [busca, setBusca] = useState('');
  const [filtrosVisiveis, setFiltrosVisiveis] = useState(true);
  const [seletorAberto, setSeletorAberto] = useState(false);
  const [filtros, setFiltros] = useState<FiltrosUtilizadores>({});
  const [selecionadoId, setSelecionadoId] = useState(utilizadoresAdmin[0].id);
  const visiveis = filtrarUtilizadores(utilizadoresAdmin, busca, filtros);
  const utilizador = visiveis.find(u => u.id === selecionadoId) ?? visiveis[0];

  // Confirmar o seletor aplica o filtro: um pedido com os filtros como query params.
  function aplicarEmpresa(valor: string) {
    const novos: FiltrosUtilizadores = { empresaId: valor === todas ? undefined : valor, tipo: filtros.tipo };
    registrarDTO('filtro', { recurso: 'utilizadores', filtros: novos });
    pedido({ metodo: 'GET', rota: rotasAdministrador.utilizadores, query: novos });
    setFiltros(novos);
    setSeletorAberto(false);
  }
  // Separadores de tipo: os utilizadores já estão carregados, por isso filtram no cliente.
  function escolherTipo(tipo: Tipo) {
    const novos: FiltrosUtilizadores = { empresaId: filtros.empresaId, tipo: tipo === 'todos' ? undefined : tipo };
    registrarDTO('filtro', { recurso: 'utilizadores', filtros: novos });
    setFiltros(novos);
  }
  return <AdministradorScreen title="Utilizadores" subtitle="Administrador · Diretório global" aba="Utilizadores">
    <PesquisaCampos valor={busca} onChange={setBusca} placeholder="Pesquisar nome ou email" filtrosVisiveis={filtrosVisiveis} alternarFiltros={() => setFiltrosVisiveis(atual => !atual)} rotuloFiltros="Filtros de utilizadores" />
    {filtrosVisiveis && <>
      <CampoSelecao label="Empresa" valor={opcoesEmpresa.find(o => o.value === (filtros.empresaId ?? todas))?.label} onPress={() => setSeletorAberto(true)} />
      <Filtros label="Tipo de utilizador" opcoes={opcoesTipo} valor={filtros.tipo ?? 'todos'} onChange={escolherTipo} />
    </>}
    {visiveis.map(u => <PessoaCard key={u.id} nome={u.nome} iniciais={u.iniciais} detalhe={`${u.tipo} · ${nomeEmpresa(u.empresaId)}`} selected={u.id === utilizador?.id} onPress={() => setSelecionadoId(u.id)} />)}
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
    {seletorAberto && <SeletorModal title="Empresa" opcoes={opcoesEmpresa} valor={filtros.empresaId ?? todas} onConfirm={aplicarEmpresa} onClose={() => setSeletorAberto(false)} />}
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
