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

// Confirmação final da conclusão (Figma 24d) e variante sem ligação (24e). Sem navegação: os botões não têm ação.
export function ResultadoTarefaScreen({ offline = false }: { offline?: boolean }) {
  return <OperadorScreen>
    {offline && <View style={styles.faixa} accessibilityRole="alert">
      <Icon name="cloudOff" size={18} color={laranjaTexto} /><AppText variant="action" color={laranjaTexto}>Sem ligação à internet · Modo offline</AppText>
    </View>}
    <View style={styles.centro}>
      <IconeDestaque icon={offline ? 'cloudOff' : 'circleCheck'} tom={offline ? 'laranja' : 'verde'} />
      <AppText variant="title" style={styles.texto}>{offline ? 'Guardado no telemóvel' : 'Tarefa concluída'}</AppText>
      <AppText color={colors.secondary} style={styles.texto}>{offline
        ? 'A conclusão e a observação de P01 ficaram guardadas. Vão ser enviadas automaticamente quando houver rede.'
        : 'Ana Rodrigues foi notificada e a observação ficou no histórico de P01 · Batatas.'}</AppText>
    </View>
    {offline
      ? <Card style={styles.resumo}>
        <AppText variant="action">A aguardar envio (2)</AppText>
        <Dado inline label="Regar · P01 concluída" valor="16:05" />
        <Dado inline label="Observação + 1 fotografia" valor="16:05" />
      </Card>
      : <Card style={styles.resumo}>
        <AppText variant="action">Regar · P01 · Batatas</AppText>
        <Dado inline label="Concluída" valor="Hoje, 16:05" />
        <Dado inline label="Estado do crescimento" valor="Vegetativo · 65%" />
        <Dado inline label="Condição do solo" valor="Húmido" />
        <Dado inline label="Fotografias" valor="1 anexada" />
      </Card>}
    {offline
      ? <Notice tone="warning" textVariant="caption" icon={<Icon name="bell" size={18} color={laranjaTexto} />}>Ana Rodrigues só será notificada depois da sincronização.</Notice>
      : <Notice tone="success" textVariant="caption" icon={<Icon name="clipboardList" size={18} />}>Tem mais 2 tarefas pendentes hoje. A próxima é Verificar solo em P03.</Notice>}
    <View style={styles.acoes}>
      <Button label="Voltar às minhas tarefas" icon={<Icon name="clipboardList" color={colors.surface} />} onPress={() => {}} />
      {offline
        ? <Button label="Tentar sincronizar agora" variant="outline" icon={<Icon name="refresh" />} onPress={() => {}} />
        : <Button label="Ler próximo código QR" variant="outline" icon={<Icon name="scan" />} onPress={() => {}} />}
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
