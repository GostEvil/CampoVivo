import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';

const azulSistema = '#0A7AFF';

export function DialogoPermissao({ titulo, descricao, recusar, permitir }: { titulo: string; descricao: string; recusar: string; permitir: string }) {
  return <View style={styles.overlay}>
    <View style={styles.dialogo} accessibilityRole="alert">
      <View style={styles.texto}>
        <AppText variant="subtitle" style={styles.centro}>{titulo}</AppText>
        <AppText variant="caption" style={styles.centro}>{descricao}</AppText>
      </View>
      <View style={styles.botoes}>
        <Pressable accessibilityRole="button" style={styles.botao}><AppText variant="subtitle" color={azulSistema} style={styles.regular}>{recusar}</AppText></Pressable>
        <View style={styles.separador} />
        <Pressable accessibilityRole="button" style={styles.botao}><AppText variant="subtitle" color={azulSistema}>{permitir}</AppText></Pressable>
      </View>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0, 0, 0, 0.4)', alignItems: 'center', justifyContent: 'center' },
  dialogo: { width: 280, borderRadius: 14, backgroundColor: 'rgba(246, 246, 248, 0.97)', overflow: 'hidden' },
  texto: { padding: 16, gap: 4 }, centro: { textAlign: 'center' },
  botoes: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: 'rgba(60, 60, 67, 0.29)' },
  botao: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  separador: { width: 1, backgroundColor: 'rgba(60, 60, 67, 0.29)' },
  regular: { fontFamily: 'InterRegular' },
});
