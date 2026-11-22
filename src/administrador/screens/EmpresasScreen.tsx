import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import { OpcaoConta } from '../../agricultor/components/OpcaoConta';
import { PesquisaCampos } from '../../agricultor/campos/components/PesquisaCampos';
import { AdministradorScreen } from '../components/AdministradorScreen';
import { CartaoMetrica } from '../components/CartaoMetrica';
import { empresasAdmin, totaisAdmin } from '../constants/demonstracao';

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <View><AppText style={styles.medio}>{rotulo}</AppText><AppText style={styles.medio}>{valor}</AppText></View>;
}

export function EmpresasScreen() {
  const [busca, setBusca] = useState('');
  const [selecionadaId, setSelecionadaId] = useState(empresasAdmin[0].id);
  const termo = busca.trim().toLowerCase();
  const visiveis = empresasAdmin.filter(e => !termo || e.nome.toLowerCase().includes(termo) || e.nif.replace(/\s/g, '').includes(termo.replace(/\s/g, '')));
  const empresa = empresasAdmin.find(e => e.id === selecionadaId) ?? empresasAdmin[0];

  return <AdministradorScreen title="Empresas" subtitle="Administrador · Todas as empresas" aba="Empresas">
    <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>Consulta global · Acesso apenas de leitura</Notice>
    <PesquisaCampos valor={busca} onChange={setBusca} placeholder="Pesquisar empresa ou NIF" filtrosVisiveis={false} alternarFiltros={() => {}} />
    <View style={styles.metricas}>
      <CartaoMetrica icon="building" valor={String(totaisAdmin.empresas)} legenda="Empresas" />
      <CartaoMetrica icon="users" valor={String(totaisAdmin.utilizadores)} legenda="Utilizadores" />
      <CartaoMetrica icon="sprout" valor={String(totaisAdmin.campos)} legenda="Campos" />
    </View>
    {visiveis.map(e => {
      const ativa = e.id === empresa.id;
      return <Pressable key={e.id} accessibilityRole="button" accessibilityState={{ selected: ativa }} onPress={() => setSelecionadaId(e.id)}>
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
      <View style={styles.separador}><OpcaoConta title="Ver campos desta empresa" subtitle={`${empresa.campos} campos · ${empresa.parcelas} parcelas · ${empresa.area}`} icon="chevron" /></View>
    </Card>
  </AdministradorScreen>;
}
const styles = StyleSheet.create({
  metricas: { flexDirection: 'row', gap: 12 },
  empresa: { padding: 16, gap: 12, borderRadius: 20 }, ativa: { backgroundColor: colors.primaryTint },
  detalhe: { padding: 16, gap: 12, borderRadius: 20 },
  linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  medio: { fontFamily: 'InterMedium', lineHeight: 22 },
  separador: { borderTopWidth: 1, borderTopColor: colors.divider },
});
