import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';

export function CaixaConfirmacao({ label, marcada, onChange, erro }: { label: string; marcada: boolean; onChange: (marcada: boolean) => void; erro?: string }) {
  return <View style={styles.grupo}>
    <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: marcada }} onPress={() => onChange(!marcada)} style={styles.linha}>
      <View style={[styles.caixa, marcada && styles.marcada, !!erro && styles.erro]}>{marcada && <Icon name="check" size={14} color={colors.primaryMain} />}</View>
      <AppText variant="action">{label}</AppText>
    </Pressable>
    {!!erro && <AppText variant="caption" color={colors.dangerText} accessibilityLiveRegion="polite">{erro}</AppText>}
  </View>;
}
const styles = StyleSheet.create({
  grupo: { gap: 4 },
  linha: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 12 },
  caixa: { width: 20, height: 20, borderRadius: 4, borderWidth: 1.5, borderColor: colors.primaryMain, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
  marcada: { backgroundColor: colors.primaryTint }, erro: { borderColor: colors.red },
});
