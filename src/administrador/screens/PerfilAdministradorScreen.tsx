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
import { administrador, resumoPerfilAdmin } from '../constants/demonstracao';
import { ecrasAdministrador } from '../constants/ecras';
import { rotasAdministrador } from '../constants/rotas';
import { usePedidos } from '../hooks/usePedidos';
import type { AbaAdministradorProps } from '../navegacao/tipos';

export function PerfilAdministradorScreen({ navigation }: AbaAdministradorProps<'Perfil'>) {
  usePedidos(ecrasAdministrador.perfil, rotasAdministrador.perfil);

  // Sem autenticação nesta Sprint: terminar sessão repõe o Stack do perfil no ecrã inicial.
  // reset() tem de ir ao Stack pai; nas abas só reporia o Tab Navigator.
  function terminarSessao() {
    navigation.getParent()?.reset({ index: 0, routes: [{ name: 'Abas' }] });
  }

  return <AdministradorScreen title="Perfil" subtitle="Administrador do sistema · CampoVivo" aba="Perfil">
    <PessoaCard nome={administrador.nome} iniciais={administrador.iniciais} detalhe={`Administradora · ${administrador.email}`} selected onPress={() => {}} />
    <Card style={styles.card}>
      <AppText variant="subtitle">Dados da conta</AppText>
      <Dado label="Email" valor={administrador.email} />
      <Dado label="Tipo de conta" valor={administrador.tipoConta} />
      <Dado label="Último acesso" valor={administrador.ultimoAcesso} />
    </Card>
    <Card style={styles.card}>
      <OpcaoConta title="Empresas registadas" subtitle={resumoPerfilAdmin.empresas} icon="building" />
      <OpcaoConta title="Utilizadores" subtitle={resumoPerfilAdmin.utilizadores} icon="users" />
      <OpcaoConta title="Campos de cultivo" subtitle={resumoPerfilAdmin.campos} icon="sprout" />
      <OpcaoConta title="Alterar palavra-passe" icon="lock" />
    </Card>
    <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>O administrador apenas consulta dados. Não cria nem altera campos, parcelas ou tarefas das empresas.</Notice>
    <Button label="Terminar sessão" variant="outline" icon={<Icon name="logout" />} onPress={terminarSessao} />
  </AdministradorScreen>;
}
const styles = StyleSheet.create({ card: { padding: 16, gap: 12, borderRadius: 20 } });
