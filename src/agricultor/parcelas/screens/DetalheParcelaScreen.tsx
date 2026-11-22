import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { Notice } from '../../../components/Notice';
import { StatusBadge } from '../../../components/StatusBadge';
import { colors, radius, space } from '../../../theme';
import { CamposScreen } from '../../campos/components/CamposScreen';
import { PainelCampo } from '../../campos/components/PainelCampo';
import { AbasParcela } from '../components/ControlesParcela';
import { LinkParcela, MedicaoParcela } from '../components/CartoesParcela';
import { ParcelaIcon } from '../components/ParcelaIcon';
import { empresaDemonstracao, hectares, p01, p04, quintaDaVeiga } from '../constants/demonstracao';
import { useParcelas } from '../hooks/useParcelas';

const fotografia = require('../../../assets/parcelas/fotografia.png');

export function DetalheParcelaScreen({ previa = 'cultivada' }: { previa?: 'cultivada' | 'livre' | 'eliminar' }) {
  const [confirmacao, setConfirmacao] = useState(previa === 'eliminar');
  const { registrarDTO } = useParcelas();
  const livre = previa === 'livre';
  const parcela = livre ? p04 : p01;
  const contexto = livre ? 'Em pousio' : empresaDemonstracao;
  const fechar = () => setConfirmacao(false);

  return (
    <>
      <CamposScreen title={`${parcela.id} · ${parcela.nome}`} subtitle={`${quintaDaVeiga.nome} · ${hectares(parcela.area)} · ${contexto}`} detalhe>
        <AbasParcela selecionada="Visão geral" />
        {livre ? <ParcelaLivre /> : <ParcelaCultivada />}
      </CamposScreen>
      {confirmacao && (
        <PainelCampo title="Eliminar parcela?" fechar={fechar}>
          <AppText>Vai eliminar P01 · Batatas da Quinta da Veiga. O código QR afixado no campo deixa de funcionar.</AppText>
          <Notice tone="danger" textVariant="caption" icon={<ParcelaIcon name="avisoEliminar" />}>A plantação ativa (Batatas) e 1 tarefa pendente de João Martins serão eliminadas.</Notice>
          <Button label="Eliminar parcela" variant="danger" icon={<ParcelaIcon name="eliminar" />} onPress={() => { registrarDTO('eliminarParcela', { parcelaId: p01.id }); fechar(); }} />
          <Button label="Cancelar" variant="outline" onPress={fechar} />
        </PainelCampo>
      )}
    </>
  );
}

function ParcelaCultivada() {
  return (
    <>
      <View style={styles.photo}>
        <Image source={fotografia} style={styles.photoImage} resizeMode="cover" />
      </View>
      <Card style={styles.card}>
        <View style={styles.between}><AppText variant="subtitle">Plantação atual</AppText><StatusBadge label="Saudável" tone="success" /></View>
        <AppText variant="action">Batatas · Crescimento vegetativo</AppText>
        <View style={styles.row}>
          <View style={styles.grow}><AppText>Plantada em</AppText><AppText>12 ago. 2026</AppText></View>
          <View style={styles.grow}><AppText>Colheita prevista</AppText><AppText>20 nov. 2026</AppText></View>
        </View>
        <View style={styles.between}><AppText variant="caption" color={colors.secondary}>Evolução do crescimento</AppText><AppText variant="action" color={colors.primaryMain}>65%</AppText></View>
        <View accessibilityRole="progressbar" accessibilityLabel="Evolução do crescimento" accessibilityValue={{ now: 65, min: 0, max: 100 }} style={styles.track}><View style={styles.progress} /></View>
      </Card>
      <View style={styles.row}>
        <MedicaoParcela icon="humidade" valor="42%" legenda="Humidade" />
        <MedicaoParcela icon="temperatura" valor="18 °C" legenda="Temperatura" />
        <MedicaoParcela icon="ph" valor="6,4" legenda="pH do solo" />
      </View>
      <AppText variant="caption" color={colors.secondary}>Última leitura 09:30 · Dados simulados</AppText>
      <Card style={styles.card}>
        <LinkParcela titulo="Estatísticas" descricao="Sensores e evolução do crescimento" icon="estatisticas" />
        <View style={styles.divider} />
        <LinkParcela titulo="Tarefas da parcela" descricao="Regar · João Martins · Hoje, 16:00" icon="seta" />
        <View style={styles.divider} />
        <LinkParcela titulo="Código QR" descricao="Descarregar, partilhar ou imprimir" icon="tarefas" />
      </Card>
      <Button label="Ver código QR da parcela" variant="soft" icon={<ParcelaIcon name="qr" />} />
      <Button label="Editar parcela" variant="outline" icon={<ParcelaIcon name="menu" />} />
      <View style={styles.between}>
        <AppText variant="caption" color={colors.secondary}>Menu da parcela</AppText>
        <AppText variant="caption" color={colors.dangerText} accessibilityRole="button" accessibilityState={{ disabled: true }}>Eliminar parcela · ⋯</AppText>
      </View>
    </>
  );
}

function ParcelaLivre() {
  return (
    <>
      <Card style={styles.emptyCard}>
        <View style={styles.emptyIcon}><ParcelaIcon name="vazia" /></View>
        <AppText variant="subtitle" style={styles.center}>Sem plantação ativa</AppText>
        <AppText color={colors.secondary} style={styles.center}>Crie uma plantação para começar a acompanhar o crescimento, os sensores e as tarefas desta parcela.</AppText>
        <Button label="Criar plantação" icon={<ParcelaIcon name="criarPlantacao" />} />
      </Card>
      <Notice tone="info" textVariant="caption" icon={<ParcelaIcon name="info" />}>Cada parcela só pode ter uma plantação de cada vez, com um tipo de cultivo.</Notice>
      <View style={styles.row}>
        <MedicaoParcela icon="humidadeLivre" valor="48%" legenda="Humidade do solo" />
        <MedicaoParcela icon="phLivre" valor="6,4" legenda="pH do solo" />
      </View>
      <Card style={styles.card}><AppText variant="action">Última plantação</AppText><AppText variant="caption" color={colors.secondary}>Milho · colhida a 02 set. 2026 · 8,1 t</AppText></Card>
      <Card style={styles.card}>
        <LinkParcela titulo="Código QR da parcela" descricao="Imprimir e afixar no campo" icon="qrLivre" />
        <View style={styles.divider} />
        <LinkParcela titulo="Histórico de plantações" descricao="3 plantações anteriores" icon="historico" />
        <View style={styles.divider} />
        <LinkParcela titulo="Atribuir tarefa" descricao="Ex.: preparar o solo, lavrar" icon="atribuir" />
      </Card>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.md },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  grow: { flex: 1, gap: space.xs },
  card: { padding: space.lg, gap: space.md, borderRadius: 20 },
  photo: { width: '100%', aspectRatio: 350 / 138, borderRadius: radius.button, overflow: 'hidden' },
  photoImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  track: { height: 6, borderRadius: 999, backgroundColor: colors.divider },
  progress: { width: '65%', height: 6, backgroundColor: colors.primaryMain, borderRadius: 999 },
  divider: { height: 1, backgroundColor: colors.divider },
  emptyCard: { borderWidth: 1.5, borderStyle: 'dashed', borderColor: colors.divider, padding: space.lg },
  emptyIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.background, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: space.sm },
  center: { textAlign: 'center' },
});
