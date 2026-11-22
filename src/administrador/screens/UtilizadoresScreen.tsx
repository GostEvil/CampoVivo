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

type Tipo = 'todos' | 'Agricultor' | 'Operador';
const todas = 'todas';
const opcoesEmpresa = [{ value: todas, label: 'Todas as empresas' }, ...empresasAdmin.map(e => ({ value: e.id, label: e.nome }))];
const opcoesTipo = [{ value: 'todos' as const, label: 'Todos' }, { value: 'Agricultor' as const, label: 'Agricultores' }, { value: 'Operador' as const, label: 'Operadores' }];
const nomeEmpresa = (id: string) => empresasAdmin.find(e => e.id === id)?.nome ?? '';

export function UtilizadoresScreen() {
  const [busca, setBusca] = useState('');
  const [empresaId, setEmpresaId] = useState(todas);
  const [seletorAberto, setSeletorAberto] = useState(false);
  const [tipo, setTipo] = useState<Tipo>('todos');
  const [selecionadoId, setSelecionadoId] = useState(utilizadoresAdmin[0].id);

  const termo = busca.trim().toLowerCase();
  const visiveis = utilizadoresAdmin.filter(u => (empresaId === todas || u.empresaId === empresaId) && (tipo === 'todos' || u.tipo === tipo)
    && (!termo || `${u.nome} ${u.email}`.toLowerCase().includes(termo)));
  const utilizador = visiveis.find(u => u.id === selecionadoId) ?? visiveis[0];

  return <AdministradorScreen title="Utilizadores" subtitle="Administrador · Diretório global" aba="Utilizadores">
    <PesquisaCampos valor={busca} onChange={setBusca} placeholder="Pesquisar nome ou email" filtrosVisiveis={false} alternarFiltros={() => {}} />
    <CampoSelecao label="Empresa" valor={opcoesEmpresa.find(o => o.value === empresaId)?.label} onPress={() => setSeletorAberto(true)} />
    <Filtros label="Tipo de utilizador" opcoes={opcoesTipo} valor={tipo} onChange={setTipo} />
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
    {seletorAberto && <SeletorModal title="Empresa" opcoes={opcoesEmpresa} valor={empresaId}
      onConfirm={valor => { setEmpresaId(valor); setSeletorAberto(false); }} onClose={() => setSeletorAberto(false)} />}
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
