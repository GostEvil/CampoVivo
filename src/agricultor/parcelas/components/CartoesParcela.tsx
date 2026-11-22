import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Card } from '../../../components/Card';
import { colors, control, space } from '../../../theme';
import { ParcelaIcon, type ParcelaIconName } from './ParcelaIcon';

export function MedicaoParcela({ icon, valor, legenda }: { icon: ParcelaIconName; valor: string; legenda: string }) {
  return (
    <Card style={styles.metric}>
      <ParcelaIcon name={icon} />
      <AppText variant="subtitle">{valor}</AppText>
      <AppText variant="caption" color={colors.secondary}>{legenda}</AppText>
    </Card>
  );
}

export function LinkParcela({ titulo, descricao, icon }: { titulo: string; descricao: string; icon: ParcelaIconName }) {
  return (
    <View accessible accessibilityRole="button" accessibilityLabel={titulo} accessibilityHint={descricao} accessibilityState={{ disabled: true }} style={styles.link}>
      <View style={styles.linkText}>
        <AppText variant="action">{titulo}</AppText>
        <AppText variant="caption" color={colors.secondary}>{descricao}</AppText>
      </View>
      <ParcelaIcon name={icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  metric: { flex: 1, minWidth: 0, gap: space.xs, padding: space.md },
  link: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: control.touch, paddingVertical: space.sm },
  linkText: { flex: 1, gap: space.xs },
});
