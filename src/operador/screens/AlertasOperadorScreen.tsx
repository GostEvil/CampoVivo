import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Notice } from '../../components/Notice';
import { colors } from '../../theme';
import { Filtros } from '../../agricultor/components/Filtros';
import { Icon } from '../../agricultor/components/Icon';
import { CartaoAlerta } from '../components/CartaoAlerta';
import { OperadorScreen } from '../components/OperadorScreen';
import { subtituloOperador } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { rotasOperador } from '../constants/rotas';
import { useOperador } from '../hooks/useOperador';
import { usePedidos } from '../hooks/usePedidos';

type FiltroAlertas = 'todas' | 'naoLidas';

export function AlertasOperadorScreen() {
  const pedido = usePedidos(ecrasOperador.alertas, rotasOperador.notificacoes);
  const { notificacoes, marcarComoLidas } = useOperador();
  const [filtro, setFiltro] = useState<FiltroAlertas>('todas');
  const naoLidas = notificacoes.filter(n => !n.lida);
  const visiveis = notificacoes.filter(n => filtro === 'todas' || !n.lida);
  const dias = (['Hoje', 'Ontem'] as const).filter(dia => visiveis.some(n => n.dia === dia));

  function marcarLidas() {
    if (naoLidas.length === 0) return;
    // Ação rápida: PATCH imediato com atualização otimista do estado no Context.
    pedido({ metodo: 'PATCH', rota: rotasOperador.marcarLidas, corpo: 'leituraAlertas' });
    marcarComoLidas();
  }

  return <OperadorScreen title="Alertas" subtitle={subtituloOperador} aba="Alertas">
    <Filtros label="Filtrar alertas" valor={filtro} onChange={setFiltro} opcoes={[{ value: 'todas', label: 'Todas' }, { value: 'naoLidas', label: `Não lidas (${naoLidas.length})` }]} />
    {dias.map((dia, indice) => <View key={dia} style={styles.grupo}>
      <View style={styles.linha}>
        <AppText variant="subtitle" style={styles.grow}>{dia}</AppText>
        {indice === 0 && <Pressable accessibilityRole="button" accessibilityState={{ disabled: naoLidas.length === 0 }} disabled={naoLidas.length === 0} onPress={marcarLidas} style={styles.marcar}>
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
