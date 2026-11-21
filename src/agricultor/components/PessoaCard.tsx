import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors, radius, space } from '../../theme';
import { Icon } from './Icon';

export function PessoaCard({ nome, iniciais, detalhe, selected = false, onPress, selecao = false }: {
  nome: string; iniciais: string; detalhe: string; selected?: boolean; onPress?: () => void; selecao?: boolean;
}) {
  return <Pressable accessibilityRole={selecao ? 'radio' : 'button'} accessibilityLabel={`${nome}. ${detalhe}`} accessibilityState={selecao ? { checked: selected } : { selected }} onPress={onPress} style={[styles.card, selected && styles.selected]}>
    <View style={styles.avatar}><AppText variant="action" color={colors.primaryDark}>{iniciais}</AppText></View>
    <View style={styles.text}><AppText variant="action">{nome}</AppText><AppText variant="caption" color={colors.secondary}>{detalhe}</AppText></View>
    <Icon name={selecao && selected ? 'check' : 'chevron'} size={18} color={colors.secondary} />
  </Pressable>;
}
const styles = StyleSheet.create({
  card: { minHeight: 70, borderRadius: radius.card, backgroundColor: colors.surface, padding: space.md, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: colors.background },
  selected: { backgroundColor: colors.primaryTint, borderColor: colors.primaryTint },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }, text: { flex: 1, gap: 4 },
});
