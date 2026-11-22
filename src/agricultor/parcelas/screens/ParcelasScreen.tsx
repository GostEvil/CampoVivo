import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { Notice } from '../../../components/Notice';
import { StatusBadge } from '../../../components/StatusBadge';
import { colors, control, radius, space } from '../../../theme';
import { CamposScreen } from '../../campos/components/CamposScreen';
import { Filtros, PesquisaParcela } from '../components/ControlesParcela';
import { ParcelaIcon } from '../components/ParcelaIcon';
import { empresaDemonstracao, hectares, p01, parcelas, quintaDaVeiga } from '../constants/demonstracao';
import { normalizarPesquisa } from '../validators/normalizarPesquisa';

const filtros = ['Todas', 'Cultivadas', 'Livres'] as const;

export function ParcelasScreen({ eliminada = false }: { eliminada?: boolean }) {
  const [p01Oculta, setP01Oculta] = useState(eliminada);
  const [aviso, setAviso] = useState(eliminada);
  const [busca, setBusca] = useState('');
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>('Todas');

  useEffect(() => {
    if (!aviso) return;
    const timer = setTimeout(() => setAviso(false), 4000);
    return () => clearTimeout(timer);
  }, [aviso]);

  const termo = normalizarPesquisa(busca);
  const visiveis = parcelas.filter(parcela => (
    (!p01Oculta || parcela.id !== p01.id)
    && (filtro === 'Todas' || Boolean(parcela.plantacaoId) === (filtro === 'Cultivadas'))
    && normalizarPesquisa(`${parcela.id} ${parcela.nome}`).includes(termo)
  ));

  function anular() {
    setP01Oculta(false);
    setAviso(false);
  }

  return (
    <CamposScreen title="Parcelas" subtitle={`${quintaDaVeiga.nome} · ${hectares(p01Oculta ? quintaDaVeiga.area - p01.area : quintaDaVeiga.area)} · ${empresaDemonstracao}`} detalhe>
      <PesquisaParcela label="Pesquisar parcela ou cultivo" valor={busca} alterar={setBusca} filtrosVisiveis={mostrarFiltros} alternarFiltros={() => setMostrarFiltros(atual => !atual)} />
      {aviso && (
        <View style={styles.toast} accessibilityLiveRegion="polite">
          <ParcelaIcon name="eliminada" />
          <AppText variant="action" color={colors.surface} style={styles.grow}>Parcela P01 eliminada</AppText>
          <Pressable accessibilityRole="button" onPress={anular} style={styles.undo}>
            <AppText variant="action" color={colors.surface}>Anular</AppText>
          </Pressable>
        </View>
      )}
      {mostrarFiltros && <Filtros opcoes={filtros} selecionado={filtro} selecionar={setFiltro} />}
      {visiveis.map(parcela => (
        <Card key={parcela.id} style={[styles.card, !parcela.plantacaoId && styles.livre]}>
          <View style={styles.row}>
            <ParcelaIcon name={parcela.plantacaoId ? 'cultivada' : 'livre'} />
            <AppText variant="subtitle" style={styles.grow}>{parcela.id} · {parcela.nome}</AppText>
          </View>
          <View style={styles.row}>
            <AppText variant="caption" color={colors.secondary} style={styles.grow}>{hectares(parcela.area)} · {parcela.fase}</AppText>
            <StatusBadge label={parcela.status} tone={parcela.id === 'P03' ? 'warning' : parcela.plantacaoId ? 'success' : 'neutral'} />
          </View>
        </Card>
      ))}
      {!visiveis.length && <AppText color={colors.secondary}>Nenhuma parcela corresponde à pesquisa.</AppText>}
      <Button label="Nova parcela" icon={<ParcelaIcon name="adicionar" />} />
      <Notice tone="success" textVariant="caption" icon={<ParcelaIcon name="info" />}>Cada parcela tem um código QR e apenas uma plantação ativa.</Notice>
    </CamposScreen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  grow: { flex: 1, minWidth: 0 },
  card: { padding: space.lg, gap: space.md, borderRadius: 20 },
  livre: { borderStyle: 'dashed', borderWidth: 1.5, borderColor: colors.divider },
  toast: { position: 'absolute', top: space.md, left: space.screen, right: space.screen, zIndex: 1, elevation: 5, flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingLeft: space.lg, paddingRight: space.sm, minHeight: control.touch, borderRadius: radius.button, backgroundColor: colors.text, boxShadow: '0 4px 10px rgba(0,0,0,0.2)' },
  undo: { paddingHorizontal: space.sm, minHeight: control.touch, justifyContent: 'center' },
});
