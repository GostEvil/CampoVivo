import { StyleSheet } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Card } from '../../../components/Card';
import { colors, space } from '../../../theme';
import { CampoIcon, type CampoIconName } from './CampoIcon';

export function IndicadorCampo({ icon, valor, legenda }: { icon: CampoIconName; valor: string; legenda: string }) {
  return (
    <Card style={styles.card}>
      <CampoIcon name={icon} />
      <AppText variant="subtitle">{valor}</AppText>
      <AppText variant="caption" color={colors.secondary}>{legenda}</AppText>
    </Card>
  );
}

const styles = StyleSheet.create({ card: { flex: 1, minWidth: 0, gap: space.xs, padding: space.md } });
