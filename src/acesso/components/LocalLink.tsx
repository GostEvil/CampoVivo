import type { ReactNode } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../../components/AppText';
import { colors } from '../../theme';

export function LocalLink({ children, onPress, right = false }: {
  children: ReactNode;
  onPress: () => void;
  right?: boolean;
}) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={[styles.link, right && { alignSelf: 'flex-end' }]}>
    <AppText variant="caption" color={colors.primaryMain}>{children}</AppText>
  </Pressable>;
}
const styles = StyleSheet.create({
  link: { minHeight: 44, justifyContent: 'center' }
});
