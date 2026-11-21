import { SvgXml } from 'react-native-svg';
import { icons } from '../assets/icons.generated';

export type CampoIconName = keyof typeof icons;

export function CampoIcon({ name }: { name: CampoIconName }) {
  return <SvgXml xml={icons[name]} accessible={false} />;
}
