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
import { useRegistoEcra } from '../hooks/useRegistoEcra';

export function PerfilAdministradorScreen() {
  const { registar } = useRegistoEcra(ecrasAdministrador.perfil, rotasAdministrador.perfil);
  const opcao = (titulo: string) => () => registar(`opção ${titulo}`);

  return <AdministradorScreen title="Perfil" subtitle="Administrador do sistema · CampoVivo" aba="Perfil" onSelecionarAba={aba => registar('barra de navegação', { aba })}>
    <PessoaCard nome={administrador.nome} iniciais={administrador.iniciais} detalhe={`Administradora · ${administrador.email}`} selected onPress={() => registar('cartão do administrador')} />
    <Card style={styles.card}>
      <AppText variant="subtitle">Dados da conta</AppText>
      <Dado label="Email" valor={administrador.email} />
      <Dado label="Tipo de conta" valor={administrador.tipoConta} />
      <Dado label="Último acesso" valor={administrador.ultimoAcesso} />
    </Card>
    <Card style={styles.card}>
      <OpcaoConta title="Empresas registadas" subtitle={resumoPerfilAdmin.empresas} icon="building" onPress={opcao('Empresas registadas')} />
      <OpcaoConta title="Utilizadores" subtitle={resumoPerfilAdmin.utilizadores} icon="users" onPress={opcao('Utilizadores')} />
      <OpcaoConta title="Campos de cultivo" subtitle={resumoPerfilAdmin.campos} icon="sprout" onPress={opcao('Campos de cultivo')} />
      <OpcaoConta title="Alterar palavra-passe" icon="lock" onPress={opcao('Alterar palavra-passe')} />
    </Card>
    <Notice tone="info" textVariant="caption" icon={<Icon name="info" size={18} color={colors.infoText} />}>O administrador apenas consulta dados. Não cria nem altera campos, parcelas ou tarefas das empresas.</Notice>
    <Button label="Terminar sessão" variant="outline" icon={<Icon name="logout" />} onPress={() => registar('Terminar sessão')} />
  </AdministradorScreen>;
}
const styles = StyleSheet.create({ card: { padding: 16, gap: 12, borderRadius: 20 } });
