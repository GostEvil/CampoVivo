import { StyleSheet, View } from 'react-native';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import type { IconName } from '../../agricultor/assets/icons';

const tons = {
  verde: { halo: colors.primaryTint, miolo: '#2E7D32' },
  laranja: { halo: '#FFF1E1', miolo: colors.orange },
};

export function IconeDestaque({ icon, tom = 'verde' }: { icon: IconName; tom?: keyof typeof tons }) {
  return <View style={[styles.halo, { backgroundColor: tons[tom].halo }]}>
    <View style={[styles.miolo, { backgroundColor: tons[tom].miolo }]}><Icon name={icon} size={36} color={colors.surface} /></View>
  </View>;
}
const styles = StyleSheet.create({
  halo: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  miolo: { width: 76, height: 76, borderRadius: 38, alignItems: 'center', justifyContent: 'center' },
});
