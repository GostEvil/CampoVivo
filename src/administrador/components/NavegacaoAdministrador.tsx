import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { BarraNavegacao } from '../../agricultor/components/NavegacaoInferior';
import type { IconName } from '../../agricultor/assets/icons';

export type AbaAdministrador = 'Empresas' | 'Utilizadores' | 'Campos' | 'Perfil';
const abas: readonly { label: AbaAdministrador; icon: IconName }[] = [
  { label: 'Empresas', icon: 'building' }, { label: 'Utilizadores', icon: 'users' },
  { label: 'Campos', icon: 'sprout' }, { label: 'Perfil', icon: 'person' },
];
export function NavegacaoAdministrador({ ativa }: { ativa: AbaAdministrador }) {
  // As rotas do Tab Navigator têm o mesmo nome que as abas.
  const navigation = useNavigation<NavigationProp<Record<AbaAdministrador, undefined>>>();
  return <BarraNavegacao abas={abas} ativa={ativa} onSelecionar={aba => navigation.navigate(aba)} />;
}
