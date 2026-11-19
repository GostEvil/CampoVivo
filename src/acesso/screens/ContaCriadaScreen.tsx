import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { AcessoNotice } from '../components/AcessoNotice';
import { AcessoScreen } from '../components/AcessoScreen';
import { Icon } from '../components/Icon';
import { SuccessHeading } from '../components/SuccessHeading';
import { demoEmail } from '../constants/demonstracao';

export function ContaCriadaScreen() {
  return <AcessoScreen light footer={<Button label="Começar a usar" icon={<Icon name="arrow" />} onPress={() => {}} />}>
    <View style={s.successArea}><SuccessHeading icon="party" title="Conta criada com sucesso" description="Bem-vinda, Ana. A Veiga Verde, Lda. já está registada no CampoVivo." />
      <Card><AppText variant="action">Resumo do registo</AppText>{[['Empresa', 'Veiga Verde, Lda.'], ['NIF', '509 123 456'], ['Perfil', 'Agricultor'], ['Email', demoEmail]].map(([label, value]) => <View key={label} style={s.summaryRow}><AppText variant="caption" color={colors.secondary}>{label}</AppText><AppText variant="action" style={s.summaryValue}>{value}</AppText></View>)}</Card>
      <AcessoNotice tone="success">Próximo passo: adicione o primeiro campo de cultivo e registe os seus operadores.</AcessoNotice></View>
  </AcessoScreen>;
}
const s = StyleSheet.create({
  successArea: { flex: 1, justifyContent: 'center', gap: 20, paddingVertical: 32 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  summaryValue: { flexShrink: 1, textAlign: 'right' }
});
