import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import { OpcaoConta } from '../../agricultor/components/OpcaoConta';
import { PessoaCard } from '../../agricultor/components/PessoaCard';
import { OperadorScreen } from '../components/OperadorScreen';
import { agricultora, empresa, operador, versaoApp } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { rotasOperador } from '../constants/rotas';
import { useOperador } from '../hooks/useOperador';
import { usePedidos } from '../hooks/usePedidos';
import type { AbaOperadorProps } from '../navegacao/tipos';

function Linha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return <View style={styles.dado}><AppText variant="action">{rotulo}</AppText><AppText>{valor}</AppText></View>;
}

export function PerfilOperadorScreen({ navigation }: AbaOperadorProps<'Perfil'>) {
  usePedidos(ecrasOperador.perfil, rotasOperador.perfil);
  const { notificacoes } = useOperador();
  const porLer = notificacoes.filter(n => !n.lida);
  const resumoNotificacoes = porLer.length === 0
    ? 'Sem notificações por ler'
    : `${porLer.length} ${porLer.length === 1 ? 'nova' : 'novas'}: ${porLer[0].titulo}`;

  // Sem autenticação nesta Sprint: terminar sessão repõe o Stack do perfil no ecrã inicial.
  // reset() tem de ir ao Stack pai; nas abas só reporia o Tab Navigator.
  function terminarSessao() {
    navigation.getParent()?.reset({ index: 0, routes: [{ name: 'Abas' }] });
  }

  return <OperadorScreen title="O meu perfil" subtitle="Conta de operador" aba="Perfil">
    <PessoaCard nome={operador.nome} iniciais={operador.iniciais} detalhe={`Operador · ${empresa.nome}`} onPress={() => {}} />
    <Card style={styles.card}>
      <AppText variant="subtitle">Dados pessoais</AppText>
      <Linha rotulo="Email" valor={operador.email} />
      <Linha rotulo="Telemóvel" valor={operador.telemovel} />
      <Linha rotulo="Empresa" valor={empresa.nome} />
      <Linha rotulo="Responsável" valor={agricultora.nome} />
    </Card>
    <Card style={styles.card}>
      <View style={styles.dado}>
        <View style={styles.linha}><AppText variant="action" style={styles.grow}>Notificações de tarefas</AppText><StatusBadge label="Ativas" tone="success" /></View>
        <AppText variant="caption" color={colors.secondary}>Receber avisos quando lhe é atribuída uma tarefa.</AppText>
      </View>
      <View style={styles.separador}><OpcaoConta title="Notificações" subtitle={resumoNotificacoes} icon="bell" /></View>
      <View style={styles.separador}><OpcaoConta title="Alterar palavra-passe" icon="lock" /></View>
    </Card>
    <Notice tone="success" textVariant="caption" icon={<Icon name="info" size={18} />}>Este perfil permite consultar os seus dados, tarefas e parcelas associadas. A gestão da empresa cabe ao agricultor.</Notice>
    <Button label="Terminar sessão" variant="outline" icon={<Icon name="logout" />} onPress={terminarSessao} />
    <AppText variant="caption" color={colors.secondary}>{versaoApp}</AppText>
  </OperadorScreen>;
}
const styles = StyleSheet.create({
  card: { padding: 16, gap: 16, borderRadius: 20 },
  dado: { gap: 4 }, linha: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  separador: { borderTopWidth: 1, borderTopColor: colors.divider },
});
