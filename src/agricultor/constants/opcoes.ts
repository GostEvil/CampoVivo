import type { CriarTarefaDTO } from '../dtos/CriarTarefaDTO';
import type { EstadoTarefa } from '../types/DadosAgricultor';

export const acoes: readonly { value: CriarTarefaDTO['tipoAcao']; label: string }[] = [
  { value: 'regar', label: 'Regar' }, { value: 'adubar', label: 'Adubar' },
  { value: 'semear', label: 'Semear' }, { value: 'tratar', label: 'Tratar' },
  { value: 'colher', label: 'Colher' }, { value: 'inspecionar', label: 'Inspecionar' },
];
export const ambitos: readonly { value: CriarTarefaDTO['ambito']; label: string }[] = [
  { value: 'campo', label: 'Campo' }, { value: 'parcela', label: 'Parcela' }, { value: 'plantacao', label: 'Plantação' },
];
export const prioridades: readonly { value: CriarTarefaDTO['prioridade']; label: string }[] = [
  { value: 'alta', label: 'Alta' }, { value: 'normal', label: 'Normal' }, { value: 'baixa', label: 'Baixa' },
];
export const estados: readonly { value: EstadoTarefa; label: string; plural: string }[] = [
  { value: 'pendente', label: 'Pendente', plural: 'Pendentes' },
  { value: 'emCurso', label: 'Em curso', plural: 'Em curso' },
  { value: 'concluida', label: 'Concluída', plural: 'Concluídas' },
];
