import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { StatusBadge } from '../../../components/StatusBadge';
import { colors, radius, space } from '../../../theme';
import { CampoIcon } from '../components/CampoIcon';
import { CamposScreen } from '../components/CamposScreen';
import { IndicadorCampo } from '../components/IndicadorCampo';
import { FiltrosCampos, OpcaoCampo, PesquisaCampos } from '../components/PesquisaCampos';
import { empresaDemonstracao, filtrarCampos, resumoCampo, type FiltroCampo } from '../constants/demonstracao';

const fotografia = require('../../../assets/campos/fotografia.png');
const subtitulo = `${empresaDemonstracao} · Agricultor`;

export function OsSeusCamposScreen({ vazio = false }: { vazio?: boolean }) {
  return (
    <CamposScreen title="Os seus campos" subtitle={subtitulo} aba="Campos">
      {vazio ? <SemCampos /> : <ListaCampos />}
    </CamposScreen>
  );
}

function SemCampos() {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}><CampoIcon name="campoVazio" /></View>
      <AppText variant="subtitle" style={styles.center}>Ainda não tem campos</AppText>
      <AppText color={colors.secondary} style={styles.center}>Adicione o primeiro campo de cultivo para dividir o terreno em parcelas, acompanhar plantações e atribuir tarefas à equipa.</AppText>
      <Button label="Adicionar primeiro campo" icon={<CampoIcon name="adicionarClaro" />} />
      <Button label="Ver como funciona" variant="outline" icon={<CampoIcon name="infoVerde" />} />
    </View>
  );
}

function ListaCampos() {
  const [busca, setBusca] = useState('');
  const [filtrosVisiveis, setFiltrosVisiveis] = useState(false);
  const [filtro, setFiltro] = useState<FiltroCampo>('todos');
  const campos = filtrarCampos(busca, filtro);

  return (
    <>
      <View style={styles.heading}>
        <AppText variant="subtitle">Bom dia, Ana 👋</AppText>
        <StatusBadge label="3 campos" tone="success" />
      </View>
      <View style={styles.row}>
        <IndicadorCampo icon="area" valor="27,4 ha" legenda="Área total" />
        <IndicadorCampo icon="parcelas" valor="11" legenda="Parcelas ativas" />
        <IndicadorCampo icon="tarefasIndicador" valor="5" legenda="Em curso" />
      </View>
      <View style={styles.row}>
        <OpcaoCampo label="Lista" selecionado />
        <OpcaoCampo label="Mapa" />
      </View>
      <PesquisaCampos valor={busca} onChange={setBusca} placeholder="Pesquisar campo ou localidade" filtrosVisiveis={filtrosVisiveis} alternarFiltros={() => setFiltrosVisiveis(atual => !atual)} />
      {filtrosVisiveis && <FiltrosCampos filtro={filtro} onChange={setFiltro} />}
      {campos.length === 0 && <AppText color={colors.secondary}>Nenhum campo corresponde à pesquisa.</AppText>}
      {campos.map(campo => (
        <Card key={campo.id} style={styles.card}>
          <Image source={fotografia} style={styles.photo} resizeMode="cover" />
          <View style={styles.heading}>
            <AppText variant="subtitle" style={styles.name}>{campo.nome}</AppText>
            <StatusBadge label={campo.alerta ? 'Rega pendente' : 'Ativo'} tone={campo.alerta ? 'warning' : 'success'} />
          </View>
          <AppText variant="caption" color={colors.secondary}>{resumoCampo(campo)}</AppText>
        </Card>
      ))}
      <Button label="Adicionar campo" icon={<CampoIcon name="adicionarClaro" />} />
    </>
  );
}

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  row: { flexDirection: 'row', gap: space.sm },
  card: { padding: space.lg, gap: space.md, borderRadius: 20 },
  photo: { width: '100%', height: 106, borderRadius: radius.input },
  name: { flex: 1 },
  empty: { gap: space.lg, paddingTop: space.xl * 2 },
  emptyIcon: { alignSelf: 'center', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryTint, width: 96, height: 96, borderRadius: 48, marginBottom: space.sm },
  center: { textAlign: 'center' },
});
