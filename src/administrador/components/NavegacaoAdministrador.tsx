import { BarraNavegacao } from '../../agricultor/components/NavegacaoInferior';
import type { IconName } from '../../agricultor/assets/icons';

export type AbaAdministrador = 'Empresas' | 'Utilizadores' | 'Campos' | 'Perfil';
const abas: readonly { label: AbaAdministrador; icon: IconName }[] = [
  { label: 'Empresas', icon: 'building' }, { label: 'Utilizadores', icon: 'users' },
  { label: 'Campos', icon: 'sprout' }, { label: 'Perfil', icon: 'person' },
];
export function NavegacaoAdministrador({ ativa }: { ativa: AbaAdministrador }) {
  return <BarraNavegacao abas={abas} ativa={ativa} />;
}
