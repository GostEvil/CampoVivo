import type { ComponentProps } from 'react';
import { AgricultorScreen } from '../../agricultor/components/AgricultorScreen';
import { NavegacaoOperador, type AbaOperador } from './NavegacaoOperador';

type Props = Omit<ComponentProps<typeof AgricultorScreen>, 'aba' | 'navegacao'> & { aba?: AbaOperador };

export function OperadorScreen({ aba, ...props }: Props) {
  return <AgricultorScreen {...props} navegacao={aba && <NavegacaoOperador ativa={aba} />} />;
}
