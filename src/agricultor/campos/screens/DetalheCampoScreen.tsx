import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { AppText } from '../../../components/AppText';
import { Card } from '../../../components/Card';
import { Notice } from '../../../components/Notice';
import { StatusBadge } from '../../../components/StatusBadge';
import { colors, control, radius, space } from '../../../theme';
import { CampoIcon } from '../components/CampoIcon';
import { CamposScreen } from '../components/CamposScreen';
import { IndicadorCampo } from '../components/IndicadorCampo';
import { empresaDemonstracao, quintaDaVeiga } from '../constants/demonstracao';

const parcelas = [
  { id: 'P01', icon: 'p01', nome: 'Batatas', x: 20, y: 50, largura: 147, altura: 94, resumo: '3,2 ha · Crescimento vegetativo · 65%', status: 'Saudável' },
  { id: 'P02', icon: 'p02', nome: 'Cebolas', x: 176, y: 51, largura: 112, altura: 93, resumo: 'Plantação de cebolas', status: 'Cultivada' },
  { id: 'P03', icon: 'p03', nome: 'Cenouras', x: 30, y: 161, largura: 130, altura: 90, resumo: 'Plantação de cenouras', status: 'Cultivada' },
  { id: 'P04', icon: 'p04', nome: 'Livre', x: 172, y: 159, largura: 112, altura: 88, resumo: 'Parcela disponível para plantação', status: 'Livre' },
] as const;

export function DetalheCampoScreen({ guardado = false }: { guardado?: boolean }) {
  const [selecionada, setSelecionada] = useState<(typeof parcelas)[number]>(parcelas[0]);
  const [avisoVisivel, setAvisoVisivel] = useState(guardado);
  const [largura, setLargura] = useState(0);

  useEffect(() => {
    if (!guardado) return;
    const timeout = setTimeout(() => setAvisoVisivel(false), 4000);
    return () => clearTimeout(timeout);
  }, [guardado]);

  const escala = largura / 350;

  return (
    <CamposScreen title={quintaDaVeiga.nome} subtitle={`${empresaDemonstracao} · Bragança`} detalhe aba="Campos">
      {guardado && avisoVisivel && (
        <View style={styles.toast} accessibilityLiveRegion="polite" pointerEvents="none">
          <CampoIcon name="guardado" /><AppText variant="action" color={colors.surface}>Alterações ao campo guardadas</AppText>
        </View>
      )}
      <View style={styles.metrics}>
        <MetricaCampo label="Área total" value="12,4 ha" />
        <MetricaCampo label="Parcelas" value="4 parcelas" />
        <MetricaCampo label="Cultivadas" value="3 de 4" />
      </View>
      <View style={styles.row}>
        <AppText variant="subtitle">Mapa do campo</AppText>
        <AppText variant="caption" color={colors.primaryMain} accessibilityRole="button" accessibilityState={{ disabled: true }}>Editar campo</AppText>
      </View>
      <View style={[styles.map, largura > 0 && { height: 280 * escala }]} onLayout={event => setLargura(event.nativeEvent.layout.width)}>
        {largura > 0 && (
          <View style={[styles.mapCanvas, { transform: [{ scale: escala }] }]}>
            {parcelas.map(parcela => {
              const ativa = parcela.id === selecionada.id;
              const destacaRotulo = ativa && parcela.id !== 'P01';
              return (
                <Pressable key={parcela.id} accessibilityLabel={`${parcela.id} ${parcela.nome}`} accessibilityRole="button" accessibilityState={{ selected: ativa }} onPress={() => setSelecionada(parcela)} style={[styles.plot, { left: parcela.x, top: parcela.y, width: parcela.largura, height: parcela.altura }]}>
                  <CampoIcon name={parcela.icon} />
                  <View style={[styles.plotLabel, destacaRotulo && styles.selectedLabel]}>
                    <AppText variant="caption" color={destacaRotulo ? colors.surface : colors.primaryDark}>{parcela.id} · {parcela.nome}</AppText>
                  </View>
                </Pressable>
              );
            })}
            <View style={StyleSheet.absoluteFill} pointerEvents="none">
              <Svg width="350" height="280" accessible={false}>
                <Line x1="-3" y1="23" x2="235" y2="44" stroke={colors.surface} strokeWidth="9" />
                <Line x1="-2" y1="154" x2="353" y2="179" stroke={colors.surface} strokeWidth="10" />
                <Line x1="231" y1="27" x2="291" y2="305" stroke={colors.surface} strokeWidth="9" />
                <Line x1="330" y1="-8" x2="371" y2="281" stroke="#B6DFEC" strokeWidth="38" />
              </Svg>
              <AppText variant="caption" color={colors.primaryDark} style={styles.north}>N ↑</AppText>
              <AppText variant="caption" color={colors.secondary} style={styles.legend}>50 m · Mapa ilustrativo</AppText>
            </View>
          </View>
        )}
      </View>
      <View style={styles.badges}>
        <StatusBadge label="● Cultivada" tone="success" />
        <StatusBadge label="● Livre" />
        <StatusBadge label={`${selecionada.id} selecionada`} tone="success" />
      </View>
      <Card style={styles.parcela}>
        <View style={styles.row}>
          <AppText variant="subtitle" style={styles.linkText}>{selecionada.id} · {selecionada.nome}</AppText>
          <StatusBadge label={selecionada.status} tone={selecionada.id === 'P04' ? 'neutral' : 'success'} />
        </View>
        <AppText variant="caption" color={colors.primaryDark}>{selecionada.resumo}</AppText>
        <LinkParcela title="Consultar parcela" description="Plantação, sensores e estatísticas" />
      </Card>
      <View style={styles.metrics}>
        <IndicadorCampo icon="humidade" valor="42%" legenda="Humidade do solo" />
        <IndicadorCampo icon="tarefasDetalhe" valor="3" legenda="Tarefas pendentes" />
      </View>
      <Notice tone="warning" textVariant="caption" icon={<CampoIcon name="infoAlerta" />}>Rega de P01 hoje às 16:00 · João Martins</Notice>
      <AppText variant="caption" color={colors.secondary}>Leituras ilustrativas · Dados simulados</AppText>
      <LinkParcela title="Ver todas as parcelas" description="P01 Batatas · P02 Cebolas · P03 Cenouras · P04 Livre" />
      <View accessible accessibilityLabel="Adicionar parcela" accessibilityRole="button" accessibilityState={{ disabled: true }} style={styles.fab}><CampoIcon name="adicionarFlutuante" /></View>
    </CamposScreen>
  );
}

function MetricaCampo({ label, value }: { label: string; value: string }) {
  return <View style={styles.metric}><AppText>{label}</AppText><AppText>{value}</AppText></View>;
}

function LinkParcela({ title, description }: { title: string; description: string }) {
  return (
    <View accessible accessibilityRole="button" accessibilityState={{ disabled: true }} style={[styles.row, styles.link]}>
      <View style={styles.linkText}>
        <AppText variant="action">{title}</AppText>
        <AppText variant="caption" color={colors.secondary}>{description}</AppText>
      </View>
      <CampoIcon name="seta" />
    </View>
  );
}

const styles = StyleSheet.create({
  metrics: { flexDirection: 'row', gap: space.sm },
  metric: { flex: 1, gap: space.xs },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  map: { overflow: 'hidden', height: 280, borderRadius: 18, backgroundColor: '#EEF1E7' },
  mapCanvas: { width: 350, height: 280, transformOrigin: 'top left' },
  plot: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  plotLabel: { position: 'absolute', paddingHorizontal: space.sm, paddingVertical: space.xs, maxWidth: '77%', backgroundColor: colors.surface, borderRadius: space.sm },
  selectedLabel: { backgroundColor: colors.primaryDark },
  north: { position: 'absolute', top: space.lg, right: space.md },
  legend: { position: 'absolute', bottom: space.xs, left: 45 },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  parcela: { backgroundColor: colors.primaryTint, gap: space.sm, borderRadius: 20, padding: space.lg },
  link: { borderTopWidth: 1, borderColor: colors.divider, paddingTop: space.md, minHeight: control.touch },
  linkText: { flex: 1 },
  toast: { position: 'absolute', top: space.md, left: space.screen, right: space.screen, zIndex: 1, flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, borderRadius: radius.input, backgroundColor: colors.text, boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)' },
  fab: { alignSelf: 'flex-end', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, borderRadius: radius.card, backgroundColor: colors.primaryDark, boxShadow: '0 4px 8px rgba(30, 77, 43, 0.25)' },
});
