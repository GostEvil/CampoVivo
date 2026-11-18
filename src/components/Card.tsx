import { StyleSheet, View, type ViewProps } from 'react-native';
import { colors, radius, space } from '../theme';

type CardProps = Pick<ViewProps, 'children' | 'style'>;

export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    padding: space.screen,
    gap: space.lg,
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  },
});
