import { SvgXml } from 'react-native-svg';
import { icons } from '../assets/icons.generated';

export type ParcelaIconName = keyof typeof icons;

export function ParcelaIcon({ name }: { name: ParcelaIconName }) {
  return <SvgXml xml={icons[name]} accessible={false} />;
}
