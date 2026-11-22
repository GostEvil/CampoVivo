import { StyleSheet } from 'react-native';
import { AppText } from '../../components/AppText';
import { Card } from '../../components/Card';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import type { IconName } from '../../agricultor/assets/icons';

export function CartaoMetrica({ icon, valor, legenda }: { icon: IconName; valor: string; legenda: string }) {
  return <Card style={styles.card}>
    <Icon name={icon} color={colors.primaryMain} />
    <AppText variant="subtitle">{valor}</AppText>
    <AppText variant="caption" color={colors.secondary}>{legenda}</AppText>
  </Card>;
}
const styles = StyleSheet.create({ card: { flex: 1, minWidth: 0, gap: 6, padding: 12 } });
