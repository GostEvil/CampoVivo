import Svg, { Path } from 'react-native-svg';
import { colors } from '../../theme';
import { icons, type IconName } from '../assets/icons';

export function Icon({ name, color = colors.primaryDark, size = 20 }: { name: IconName; color?: string; size?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
    <Path d={icons[name]} stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>;
}
