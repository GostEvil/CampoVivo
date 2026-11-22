import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { colors } from '../../theme';
import { Dado } from '../../agricultor/components/Dado';
import { Icon } from '../../agricultor/components/Icon';
import { IconeDestaque } from '../components/IconeDestaque';
import { OperadorScreen } from '../components/OperadorScreen';

// Confirmação final da conclusão da tarefa (Figma 24d). Sem navegação: os botões não têm ação.
export function ResultadoTarefaScreen() {
  return <OperadorScreen>
    <View style={styles.centro}>
      <IconeDestaque icon="circleCheck" />
      <AppText variant="title" style={styles.texto}>Tarefa concluída</AppText>
      <AppText color={colors.secondary} style={styles.texto}>Ana Rodrigues foi notificada e a observação ficou no histórico de P01 · Batatas.</AppText>
    </View>
    <Card style={styles.resumo}>
      <AppText variant="action">Regar · P01 · Batatas</AppText>
      <Dado inline label="Concluída" valor="Hoje, 16:05" />
      <Dado inline label="Estado do crescimento" valor="Vegetativo · 65%" />
      <Dado inline label="Condição do solo" valor="Húmido" />
      <Dado inline label="Fotografias" valor="1 anexada" />
    </Card>
    <Notice tone="success" textVariant="caption" icon={<Icon name="clipboardList" size={18} />}>Tem mais 2 tarefas pendentes hoje. A próxima é Verificar solo em P03.</Notice>
    <View style={styles.acoes}>
      <Button label="Voltar às minhas tarefas" icon={<Icon name="clipboardList" color={colors.surface} />} onPress={() => {}} />
      <Button label="Ler próximo código QR" variant="outline" icon={<Icon name="scan" />} onPress={() => {}} />
    </View>
  </OperadorScreen>;
}
const styles = StyleSheet.create({
  centro: { gap: 16, paddingTop: 40 }, texto: { textAlign: 'center' },
  resumo: { padding: 16, gap: 12, borderRadius: 20 },
  acoes: { gap: 12, marginTop: 'auto' },
});
