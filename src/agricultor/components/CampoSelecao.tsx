import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors, radius, space } from '../../theme';
import { Icon } from './Icon';

export function CampoSelecao({ label, valor, placeholder = 'Selecionar', error, disabled, onPress }: {
  label: string; valor?: string; placeholder?: string; error?: string; disabled?: boolean; onPress: () => void;
}) {
  return <View style={styles.field}>
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${valor || placeholder}`} accessibilityHint={error} accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onPress} style={[styles.control, !!error && styles.invalid, disabled && styles.disabled]}>
      <View style={styles.text}><AppText variant="caption" color={colors.secondary}>{label}</AppText><AppText color={valor ? colors.text : colors.secondary}>{valor || placeholder}</AppText></View>
      <Icon name="down" color={colors.secondary} size={18} />
    </Pressable>
    {!!error && <AppText variant="caption" color={colors.dangerText} accessibilityLiveRegion="polite">{error}</AppText>}
  </View>;
}
const styles = StyleSheet.create({
  field: { gap: 4 }, control: { minHeight: 69, flexDirection: 'row', alignItems: 'center', gap: 8, padding: space.md, borderRadius: radius.input, borderWidth: 1, borderColor: colors.divider, backgroundColor: colors.surface },
  text: { flex: 1, gap: 4 }, invalid: { borderColor: colors.red }, disabled: { opacity: 0.5 },
});
