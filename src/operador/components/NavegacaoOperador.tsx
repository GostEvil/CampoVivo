import { BarraNavegacao } from '../../agricultor/components/NavegacaoInferior';
import type { IconName } from '../../agricultor/assets/icons';

export type AbaOperador = 'Tarefas' | 'Ler QR' | 'Alertas' | 'Perfil';
const abas: readonly { label: AbaOperador; icon: IconName }[] = [
  { label: 'Tarefas', icon: 'clipboardList' }, { label: 'Ler QR', icon: 'scan' },
  { label: 'Alertas', icon: 'bell' }, { label: 'Perfil', icon: 'person' },
];
export function NavegacaoOperador({ ativa, onSelecionar }: { ativa: AbaOperador; onSelecionar?: (aba: AbaOperador) => void }) {
  return <BarraNavegacao abas={abas} ativa={ativa} onSelecionar={onSelecionar} />;
}
