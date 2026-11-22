import { StyleSheet } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { colors } from '../../theme';
import { Dado } from '../../agricultor/components/Dado';
import { Icon } from '../../agricultor/components/Icon';
import { OpcaoConta } from '../../agricultor/components/OpcaoConta';
import { PessoaCard } from '../../agricultor/components/PessoaCard';
import { AdministradorScreen } from '../components/AdministradorScreen';

export function PerfilAdministradorScreen() {
  return <AdministradorScreen title="Perfil" subtitle="Administrador do sistema · CampoVivo" aba="Perfil">
    <PessoaCard nome="Rita Santos" iniciais="RS" detalhe="Administradora · admin@campovivo.pt" selected />
    <Card style={styles.card}>
      <AppText variant="subtitle">Dados da conta</AppText>
      <Dado label="Email" valor="admin@campovivo.pt" />
      <Dado label="Tipo de conta" valor="Administrador (registo direto na base de dados)" />
      <Dado label="Último acesso" valor="Hoje, 08:42" />
    </Card>
    <Card style={styles.card}>
      <OpcaoConta title="Empresas registadas" subtitle="3 empresas · 1 com alerta" icon="building" />
      <OpcaoConta title="Utilizadores" subtitle="3 agricultores · 7 operadores" icon="users" />
      <OpcaoConta title="Campos de cultivo" subtitle="7 campos · 26 parcelas" icon="sprout" />
      <OpcaoConta title="Alterar palavra-passe" icon="lock" />
    </Card>
    <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>O administrador apenas consulta dados. Não cria nem altera campos, parcelas ou tarefas das empresas.</Notice>
    <Button label="Terminar sessão" variant="outline" icon={<Icon name="logout" />} onPress={() => {}} />
  </AdministradorScreen>;
}
const styles = StyleSheet.create({ card: { padding: 16, gap: 12, borderRadius: 20 } });
