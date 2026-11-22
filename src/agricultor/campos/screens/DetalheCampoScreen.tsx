import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Card } from '../../../components/Card';
import { Notice } from '../../../components/Notice';
import { StatusBadge } from '../../../components/StatusBadge';
import { colors, control, radius, space } from '../../../theme';
import { CampoIcon } from '../components/CampoIcon';
import { CamposScreen } from '../components/CamposScreen';
import { IndicadorCampo } from '../components/IndicadorCampo';
import { MapaParcelas, parcelasMapa, type ParcelaMapa } from '../components/MapaParcelas';
import { empresaDemonstracao, quintaDaVeiga } from '../constants/demonstracao';

export function DetalheCampoScreen({ guardado = false }: { guardado?: boolean }) {
  const [selecionada, setSelecionada] = useState<ParcelaMapa>(parcelasMapa[0]);
  const [avisoVisivel, setAvisoVisivel] = useState(guardado);

  useEffect(() => {
    if (!guardado) return;
    const timeout = setTimeout(() => setAvisoVisivel(false), 4000);
    return () => clearTimeout(timeout);
  }, [guardado]);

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
      <MapaParcelas selecionada={selecionada} onSelecionar={setSelecionada} />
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
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  parcela: { backgroundColor: colors.primaryTint, gap: space.sm, borderRadius: 20, padding: space.lg },
  link: { borderTopWidth: 1, borderColor: colors.divider, paddingTop: space.md, minHeight: control.touch },
  linkText: { flex: 1 },
  toast: { position: 'absolute', top: space.md, left: space.screen, right: space.screen, zIndex: 1, flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, borderRadius: radius.input, backgroundColor: colors.text, boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)' },
  fab: { alignSelf: 'flex-end', alignItems: 'center', justifyContent: 'center', width: 56, height: 56, borderRadius: radius.card, backgroundColor: colors.primaryDark, boxShadow: '0 4px 8px rgba(30, 77, 43, 0.25)' },
});
