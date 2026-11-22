import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Notice } from '../../components/Notice';
import { colors } from '../../theme';
import { Filtros } from '../../agricultor/components/Filtros';
import { Icon } from '../../agricultor/components/Icon';
import { CartaoAlerta } from '../components/CartaoAlerta';
import { OperadorScreen } from '../components/OperadorScreen';
import { notificacoesOperador, operador, subtituloOperador } from '../constants/demonstracao';
import { useOperador } from '../hooks/useOperador';

export function AlertasOperadorScreen() {
  const { registrarDTO } = useOperador();
  const [filtro, setFiltro] = useState<'todas' | 'naoLidas'>('todas');
  const [lidas, setLidas] = useState<readonly string[]>(() => notificacoesOperador.filter(n => n.lida).map(n => n.id));
  const alertas = notificacoesOperador.map(n => ({ ...n, lida: lidas.includes(n.id) }));
  const naoLidas = alertas.filter(n => !n.lida);
  const visiveis = alertas.filter(n => filtro === 'todas' || !n.lida);
  const dias = (['Hoje', 'Ontem'] as const).filter(dia => visiveis.some(n => n.dia === dia));

  function marcarComoLidas() {
    if (naoLidas.length === 0) return;
    registrarDTO('leituraAlertas', { operadorId: operador.id, notificacaoIds: naoLidas.map(n => n.id) });
    setLidas(alertas.map(n => n.id));
  }

  return <OperadorScreen title="Alertas" subtitle={subtituloOperador} aba="Alertas">
    <Filtros label="Filtrar alertas" valor={filtro} onChange={setFiltro} opcoes={[{ value: 'todas', label: 'Todas' }, { value: 'naoLidas', label: `Não lidas (${naoLidas.length})` }]} />
    {dias.map((dia, indice) => <View key={dia} style={styles.grupo}>
      <View style={styles.linha}>
        <AppText variant="subtitle" style={styles.grow}>{dia}</AppText>
        {indice === 0 && <Pressable accessibilityRole="button" accessibilityState={{ disabled: naoLidas.length === 0 }} disabled={naoLidas.length === 0} onPress={marcarComoLidas} style={styles.marcar}>
          <AppText variant="caption" color={naoLidas.length ? colors.primaryMain : colors.secondary}>Marcar como lidas</AppText>
        </Pressable>}
      </View>
      {visiveis.filter(n => n.dia === dia).map(n => <CartaoAlerta key={n.id} alerta={n} />)}
    </View>)}
    {visiveis.length === 0 && <AppText accessibilityLiveRegion="polite" color={colors.secondary}>Não existem alertas não lidos.</AppText>}
    <Notice tone="info" textVariant="caption" icon={<Icon name="bell" size={18} color={colors.infoText} />}>Recebe uma notificação push sempre que o agricultor lhe atribui ou altera uma tarefa.</Notice>
  </OperadorScreen>;
}
const styles = StyleSheet.create({
  grupo: { gap: 16 }, linha: { flexDirection: 'row', alignItems: 'center', gap: 12 }, grow: { flex: 1 },
  marcar: { minHeight: 44, justifyContent: 'center' },
});
