import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { BarraNavegacao } from '../../agricultor/components/NavegacaoInferior';
import type { IconName } from '../../agricultor/assets/icons';

export type AbaOperador = 'Tarefas' | 'Ler QR' | 'Alertas' | 'Perfil';
const abas: readonly { label: AbaOperador; icon: IconName }[] = [
  { label: 'Tarefas', icon: 'clipboardList' }, { label: 'Ler QR', icon: 'scan' },
  { label: 'Alertas', icon: 'bell' }, { label: 'Perfil', icon: 'person' },
];
export function NavegacaoOperador({ ativa }: { ativa: AbaOperador }) {
  // As rotas do Tab Navigator têm o mesmo nome que as abas.
  const navigation = useNavigation<NavigationProp<Record<AbaOperador, undefined>>>();
  return <BarraNavegacao abas={abas} ativa={ativa} onSelecionar={aba => navigation.navigate(aba)} />;
}
