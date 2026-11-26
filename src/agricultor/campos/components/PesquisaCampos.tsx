import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { colors, control, radius, space, typography } from '../../../theme';
import { camposDemonstracao, type FiltroCampo } from '../constants/demonstracao';
import { CampoIcon } from './CampoIcon';

export function PesquisaCampos({ valor, onChange, placeholder, filtrosVisiveis, alternarFiltros, rotuloFiltros = 'Filtros de campos' }: {
  valor: string;
  onChange: (valor: string) => void;
  placeholder: string;
  filtrosVisiveis: boolean;
  alternarFiltros: () => void;
  rotuloFiltros?: string;
}) {
  return (
    <View style={styles.search}>
      <CampoIcon name="pesquisar" />
      <TextInput accessibilityLabel={placeholder} placeholder={placeholder} placeholderTextColor={colors.secondary} value={valor} onChangeText={onChange} style={styles.input} />
      <Pressable accessibilityRole="button" accessibilityLabel={rotuloFiltros} accessibilityState={{ expanded: filtrosVisiveis }} onPress={alternarFiltros} style={styles.touch}>
        <CampoIcon name="filtros" />
      </Pressable>
    </View>
  );
}

export function OpcaoCampo({ label, selecionado, onPress }: {
  label: string;
  selecionado?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: selecionado, disabled: !onPress && !selecionado }} disabled={!onPress} onPress={onPress} style={[styles.option, selecionado && styles.selected]}>
      <AppText variant="caption" color={selecionado ? colors.surface : colors.secondary} style={styles.optionLabel}>{label}</AppText>
    </Pressable>
  );
}

const filtros = [
  { chave: 'todos', texto: `Todos (${camposDemonstracao.length})` },
  { chave: 'ativos', texto: 'Ativos' },
  { chave: 'alertas', texto: 'Com alertas' },
] as const;

export function FiltrosCampos({ filtro, onChange }: { filtro: FiltroCampo; onChange: (valor: FiltroCampo) => void }) {
  return (
    <View style={styles.filters}>
      {filtros.map(({ chave, texto }) => <OpcaoCampo key={chave} label={texto} selecionado={filtro === chave} onPress={() => onChange(chave)} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  search: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingLeft: space.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.divider, borderRadius: radius.input },
  input: { ...typography.body, color: colors.text, flex: 1, minHeight: control.touch, minWidth: 0 },
  touch: { width: control.touch, minHeight: control.touch, alignItems: 'center', justifyContent: 'center' },
  filters: { flexDirection: 'row', gap: space.xs },
  option: { flex: 1, minHeight: control.touch, justifyContent: 'center', paddingHorizontal: space.xs, borderRadius: 999, borderWidth: 1, borderColor: colors.divider, backgroundColor: colors.surface },
  selected: { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark },
  optionLabel: { textAlign: 'center' },
});
