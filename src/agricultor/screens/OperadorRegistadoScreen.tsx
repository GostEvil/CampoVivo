import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { colors } from '../../theme';
import { AgricultorScreen } from '../components/AgricultorScreen';
import { ConfirmacaoHeading } from '../components/ConfirmacaoHeading';
import { Dado } from '../components/Dado';
import { Icon } from '../components/Icon';
import { empresa, operadoraDemonstracao } from '../constants/demonstracao';

export function OperadorRegistadoScreen() {
  return <AgricultorScreen>
    <ConfirmacaoHeading tipo="userPlus" titulo="Operador registado" descricao={`${operadoraDemonstracao.nome} já pode entrar no CampoVivo com o email e a palavra-passe inicial.`} />
    <Card style={styles.card}><AppText variant="action">Credenciais de acesso</AppText>
      <Dado inline label="Nome" valor={operadoraDemonstracao.nome} /><Dado inline label="Email" valor={operadoraDemonstracao.email} />
      <Dado inline label="Perfil" valor="Operador" /><Dado inline label="Empresa" valor={empresa.nome} />
    </Card>
    <Notice tone="warning">Partilhe a palavra-passe inicial por um meio seguro. A Sofia deve alterá-la no primeiro acesso.</Notice>
    <View style={styles.actions}><Button label="Ver equipa" icon={<Icon name="team" color={colors.surface} />} onPress={() => {}} /><Button label="Atribuir primeira tarefa" variant="outline" icon={<Icon name="tasks" />} onPress={() => {}} /></View>
  </AgricultorScreen>;
}
const styles = StyleSheet.create({ card: { padding: 16, gap: 12 }, actions: { flexGrow: 1, justifyContent: 'flex-end', gap: 12, paddingTop: 64, paddingBottom: 12 } });
