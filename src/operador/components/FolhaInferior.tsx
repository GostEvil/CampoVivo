import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';

// Folha apresentada de baixo para cima sobre um fundo escurecido (variante modal do Figma).
export function FolhaInferior({ titulo, children, escurecer = 0.5, onFechar }: { titulo: string; children: ReactNode; escurecer?: number; onFechar?: () => void }) {
  // behavior="padding" faz a folha subir quando o teclado abre.
  return <KeyboardAvoidingView behavior="padding" style={[styles.overlay, { backgroundColor: `rgba(0, 0, 0, ${escurecer})` }]}>
    <View style={styles.folha}>
      <View style={styles.puxador} />
      <View style={styles.cabecalho}>
        <AppText variant="subtitle" style={styles.titulo}>{titulo}</AppText>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onFechar} style={styles.fechar}><Icon name="close" color={colors.secondary} /></Pressable>
      </View>
      {children}
    </View>
  </KeyboardAvoidingView>;
}
const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'flex-end' },
  folha: { backgroundColor: colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 10, paddingBottom: 28, gap: 16 },
  puxador: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.divider },
  cabecalho: { flexDirection: 'row', alignItems: 'center' }, titulo: { flex: 1 },
  fechar: { width: 44, height: 44, alignItems: 'flex-end', justifyContent: 'center' },
});
