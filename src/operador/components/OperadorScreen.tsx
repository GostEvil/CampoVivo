import type { ComponentProps } from 'react';
import { useNavigation } from '@react-navigation/native';
import { AgricultorScreen } from '../../agricultor/components/AgricultorScreen';
import { NavegacaoOperador, type AbaOperador } from './NavegacaoOperador';

type Props = Omit<ComponentProps<typeof AgricultorScreen>, 'aba' | 'navegacao' | 'onVoltar'> & { aba?: AbaOperador };

export function OperadorScreen({ aba, ...props }: Props) {
  const navigation = useNavigation();
  return <AgricultorScreen {...props} onVoltar={() => navigation.goBack()} navegacao={aba && <NavegacaoOperador ativa={aba} />} />;
}
