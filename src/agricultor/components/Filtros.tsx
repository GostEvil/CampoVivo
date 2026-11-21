import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors, space } from '../../theme';

export function Filtros<T extends string>({ opcoes, valor, onChange, label }: {
  opcoes: readonly { value: T; label: string }[]; valor: T;
  onChange: (valor: T) => void; label: string;
}) {
  return <View accessibilityLabel={label} style={styles.row}>{opcoes.map(opcao => <Pressable
    key={opcao.value} accessibilityRole="radio" accessibilityLabel={opcao.label}
    accessibilityState={{ checked: valor === opcao.value }} onPress={() => onChange(opcao.value)}
    style={[styles.chip, valor === opcao.value && styles.active]}>
    <AppText variant="caption" color={valor === opcao.value ? colors.surface : colors.secondary}>{opcao.label}</AppText>
  </Pressable>)}</View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: { flexGrow: 1, minHeight: 44, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 28, borderWidth: 1, borderColor: colors.divider, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface },
  active: { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark },
});
