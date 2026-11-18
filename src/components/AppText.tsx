import { Text, type TextProps, type TextStyle } from 'react-native';
import { colors, typography, type TextVariant } from '../theme';

type AppTextProps = TextProps & {
  variant?: TextVariant;
  color?: TextStyle['color'];
};

export function AppText({ variant = 'body', color = colors.text, style, ...props }: AppTextProps) {
  return <Text {...props} style={[typography[variant], { color }, style]} />;
}
