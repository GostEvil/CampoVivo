import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { dialogoSistema } from '../../theme';

export function DialogoPermissao({ titulo, descricao, recusar, permitir, onRecusar, onPermitir }: {
  titulo: string; descricao: string; recusar: string; permitir: string; onRecusar?: () => void; onPermitir?: () => void;
}) {
  return <View style={styles.overlay}>
    <View style={styles.dialogo} accessibilityRole="alert">
      <View style={styles.texto}>
        <AppText variant="subtitle" style={styles.centro}>{titulo}</AppText>
        <AppText variant="caption" style={styles.centro}>{descricao}</AppText>
      </View>
      <View style={styles.botoes}>
        <Pressable accessibilityRole="button" onPress={onRecusar} style={styles.botao}><AppText variant="subtitle" color={dialogoSistema.azul} style={styles.regular}>{recusar}</AppText></Pressable>
        <View style={styles.separador} />
        <Pressable accessibilityRole="button" onPress={onPermitir} style={styles.botao}><AppText variant="subtitle" color={dialogoSistema.azul}>{permitir}</AppText></Pressable>
      </View>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: dialogoSistema.sobreposicao, alignItems: 'center', justifyContent: 'center' },
  dialogo: { width: 280, borderRadius: 14, backgroundColor: dialogoSistema.fundo, overflow: 'hidden' },
  texto: { padding: 16, gap: 4 }, centro: { textAlign: 'center' },
  botoes: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: dialogoSistema.separador },
  botao: { flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  separador: { width: 1, backgroundColor: dialogoSistema.separador },
  regular: { fontFamily: 'InterRegular' },
});
