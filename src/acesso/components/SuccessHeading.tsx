import { StyleSheet, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors } from '../../theme';
import { Icon } from './Icon';

export function SuccessHeading({ icon, title, description }: {
  icon: 'emailSuccess' | 'party';
  title: string;
  description: string;
}) {
  return <View style={s.successHeading}><View style={s.successCircle}><View style={s.successInner}><Icon name={icon} /></View></View><AppText variant="title" style={s.center}>{title}</AppText><AppText color={colors.secondary} style={s.center}>{description}</AppText></View>;
}
const s = StyleSheet.create({
  center: { textAlign: 'center' },
  successHeading: { alignItems: 'center', gap: 16 },
  successCircle: { width: 112, height: 112, borderRadius: 56, backgroundColor: colors.primaryTint, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  successInner: { width: 76, height: 76, borderRadius: 38, backgroundColor: colors.primaryMain, alignItems: 'center', justifyContent: 'center' }
});
