import { SvgXml } from 'react-native-svg';
import { icons } from '../assets/icons.generated';

export function Icon({ name }: {
  name: keyof typeof icons;
}) { return <SvgXml xml={icons[name]} />; }
