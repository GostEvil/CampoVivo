import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';

export function PushNotificacao({ titulo, descricao }: { titulo: string; descricao: string }) {
  return <View style={styles.overlay} pointerEvents="none">
    <View style={styles.banner} accessibilityRole="alert">
      <View style={styles.app}><Icon name="sprout" size={24} color={colors.surface} /></View>
      <View style={styles.texto}>
        <View style={styles.linha}>
          <AppText variant="caption" color={colors.secondary} style={styles.nome}>CAMPOVIVO</AppText>
          <AppText variant="caption" color={colors.secondary}>agora</AppText>
        </View>
        <AppText variant="action">{titulo}</AppText>
        <AppText>{descricao}</AppText>
      </View>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(26, 32, 28, 0.25)', paddingHorizontal: 12, paddingTop: 44 },
  banner: { flexDirection: 'row', gap: 12, padding: 12, borderRadius: 24, backgroundColor: 'rgba(255, 255, 255, 0.96)', boxShadow: '0 8px 24px rgba(0, 0, 0, 0.18)' },
  app: { width: 40, height: 40, borderRadius: 10, backgroundColor: colors.primaryDark, alignItems: 'center', justifyContent: 'center' },
  texto: { flex: 1, gap: 2 },
  linha: { flexDirection: 'row', justifyContent: 'space-between' },
  nome: { letterSpacing: 0.5 },
});
