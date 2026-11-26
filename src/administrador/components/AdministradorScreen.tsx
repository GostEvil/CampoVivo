import type { ComponentProps } from 'react';
import { AgricultorScreen } from '../../agricultor/components/AgricultorScreen';
import { NavegacaoAdministrador, type AbaAdministrador } from './NavegacaoAdministrador';

type Props = Omit<ComponentProps<typeof AgricultorScreen>, 'aba' | 'navegacao'> & {
  aba?: AbaAdministrador; onSelecionarAba?: (aba: AbaAdministrador) => void;
};

export function AdministradorScreen({ aba, onSelecionarAba, ...props }: Props) {
  return <AgricultorScreen {...props} navegacao={aba && <NavegacaoAdministrador ativa={aba} onSelecionar={onSelecionarAba} />} />;
}
