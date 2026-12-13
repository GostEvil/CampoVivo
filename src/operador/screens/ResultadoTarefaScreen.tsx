import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { colors, statusTones } from '../../theme';
import { Dado } from '../../agricultor/components/Dado';
import { Icon } from '../../agricultor/components/Icon';
import { IconeDestaque } from '../components/IconeDestaque';
import { OperadorScreen } from '../components/OperadorScreen';
import { resultadoConclusao, resultadoOffline } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { rotasOperador } from '../constants/rotas';
import { usePedidos } from '../hooks/usePedidos';
import type { EcraOperadorProps } from '../navegacao/tipos';

// Confirmação final da conclusão (Figma 24d) e variante sem ligação (24e), escolhida por route.params.offline.
// Os botões voltam às abas com popTo, retirando do Stack a parcela e o resultado.
export function ResultadoTarefaScreen({ navigation, route }: EcraOperadorProps<'Resultado'>) {
  const { offline } = route.params;
  const pedido = usePedidos(offline ? ecrasOperador.resultadoOffline : ecrasOperador.resultado);

  function sincronizar() {
    // Um só pedido com todos os registos pendentes, em vez de um pedido por registo.
    pedido({ metodo: 'POST', rota: rotasOperador.sincronizar, corpo: 'conclusaoTarefa + observacaoTarefa' });
  }

  return <OperadorScreen>
    {offline && <View style={styles.faixa} accessibilityRole="alert">
      <Icon name="cloudOff" size={18} color={laranjaTexto} /><AppText variant="action" color={laranjaTexto}>Sem ligação à internet · Modo offline</AppText>
    </View>}
    <View style={styles.centro}>
      <IconeDestaque icon={offline ? 'cloudOff' : 'circleCheck'} tom={offline ? 'laranja' : 'verde'} />
      <AppText variant="title" style={styles.texto}>{offline ? 'Guardado no telemóvel' : 'Tarefa concluída'}</AppText>
      <AppText color={colors.secondary} style={styles.texto}>{offline ? resultadoOffline.descricao : resultadoConclusao.notificacao}</AppText>
    </View>
    {offline
      ? <Card style={styles.resumo}>
        <AppText variant="action">A aguardar envio ({resultadoOffline.pendentes.length})</AppText>
        {resultadoOffline.pendentes.map(d => <Dado key={d.label} inline label={d.label} valor={d.valor} />)}
      </Card>
      : <Card style={styles.resumo}>
        <AppText variant="action">{resultadoConclusao.titulo}</AppText>
        {resultadoConclusao.dados.map(d => <Dado key={d.label} inline label={d.label} valor={d.valor} />)}
      </Card>}
    {offline
      ? <Notice tone="warning" textVariant="caption" icon={<Icon name="bell" size={18} color={laranjaTexto} />}>{resultadoOffline.aviso}</Notice>
      : <Notice tone="success" textVariant="caption" icon={<Icon name="clipboardList" size={18} />}>{resultadoConclusao.proxima}</Notice>}
    <View style={styles.acoes}>
      <Button label="Voltar às minhas tarefas" icon={<Icon name="clipboardList" color={colors.surface} />} onPress={() => navigation.popTo('Abas', { screen: 'Tarefas' })} />
      {offline
        ? <Button label="Tentar sincronizar agora" variant="outline" icon={<Icon name="refresh" />} onPress={sincronizar} />
        : <Button label="Ler próximo código QR" variant="outline" icon={<Icon name="scan" />} onPress={() => navigation.popTo('Abas', { screen: 'Ler QR' })} />}
    </View>
  </OperadorScreen>;
}
const laranjaTexto = statusTones.warning.text;
const styles = StyleSheet.create({
  faixa: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: -20, marginTop: -20, paddingHorizontal: 20, paddingVertical: 14, backgroundColor: statusTones.warning.background },
  centro: { gap: 16, paddingTop: 40 }, texto: { textAlign: 'center' },
  resumo: { padding: 16, gap: 12, borderRadius: 20 },
  acoes: { gap: 12, marginTop: 'auto' },
});
