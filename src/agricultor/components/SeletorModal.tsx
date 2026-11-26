import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { colors, space } from '../../theme';
import { Icon } from './Icon';

export function SeletorModal({ title, subtitle, opcoes, valor, onConfirm, onClose, onSelecionarOpcao }: {
  title: string; subtitle?: string; opcoes: readonly { value: string; label: string; descricao?: string }[];
  valor: string; onConfirm: (valor: string) => void; onClose: () => void;
  // Opcional: o Operador e o Administrador registam a opção tocada antes da confirmação.
  onSelecionarOpcao?: (valor: string) => void;
}) {
  const [selecionado, setSelecionado] = useState(valor);
  const insets = useSafeAreaInsets();
  return <Modal transparent animationType="none" visible onRequestClose={onClose}>
    <View style={styles.overlay}>
      <Pressable accessibilityRole="button" accessibilityLabel="Cancelar seleção" onPress={onClose} style={StyleSheet.absoluteFill} />
      <View accessibilityViewIsModal style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, space.lg) }]}>
        <View style={styles.heading}><AppText variant="subtitle" style={styles.title}>{title}</AppText><Pressable accessibilityRole="button" accessibilityLabel="Fechar seleção" onPress={onClose} style={styles.close}><Icon name="close" /></Pressable></View>
        {!!subtitle && <AppText variant="caption" color={colors.secondary}>{subtitle}</AppText>}
        <ScrollView keyboardShouldPersistTaps="handled" style={styles.options}>
          {opcoes.length === 0 && <AppText color={colors.secondary}>Não existem opções disponíveis.</AppText>}
          {opcoes.map(opcao => <Pressable accessibilityRole="radio" accessibilityState={{ checked: selecionado === opcao.value }} onPress={() => { onSelecionarOpcao?.(opcao.value); setSelecionado(opcao.value); }} key={opcao.value} style={styles.option}>
            <View style={styles.title}><AppText variant="action">{opcao.label}</AppText>{opcao.descricao && <AppText variant="caption" color={colors.secondary}>{opcao.descricao}</AppText>}</View>
            <View style={[styles.radio, selecionado === opcao.value && styles.selected]}>{selecionado === opcao.value && <Icon name="check" size={16} />}</View>
          </Pressable>)}
        </ScrollView>
        <Button label={title === 'Selecionar parcela' ? 'Confirmar parcela' : 'Confirmar seleção'} disabled={!opcoes.some(o => o.value === selecionado)} onPress={() => onConfirm(selecionado)} />
      </View>
    </View>
  </Modal>;
}
const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.48)', justifyContent: 'flex-end', alignItems: 'center' },
  sheet: { width: '100%', maxWidth: 480, maxHeight: '70%', borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: colors.surface, padding: space.screen, gap: 8 },
  heading: { flexDirection: 'row', alignItems: 'center' }, title: { flex: 1, gap: 4 },
  close: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  options: { flexGrow: 0, flexShrink: 1, marginBottom: 8 },
  option: { minHeight: 70, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: colors.divider },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 1, borderColor: colors.divider, alignItems: 'center', justifyContent: 'center' }, selected: { borderColor: colors.primaryMain, backgroundColor: colors.primaryTint },
});
