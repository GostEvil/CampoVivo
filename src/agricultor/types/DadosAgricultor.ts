import type { CriarTarefaDTO } from '../dtos/CriarTarefaDTO';

export type Campo = { id: string; empresaId: string; nome: string };
export type Parcela = { id: string; campoId: string; nome: string; descricao: string };
export type Plantacao = { id: string; parcelaId: string; nome: string };
export type Operador = {
  id: string; empresaId: string; nome: string; iniciais: string;
  email: string; telemovel: string; pendentes: number; emCurso: number;
  concluidas: number; resumo: string;
};
export type CatalogoAgricultor = {
  campos: readonly Campo[];
  parcelas: readonly Parcela[];
  plantacoes: readonly Plantacao[];
  operadores: readonly Operador[];
};
export type EstadoTarefa = 'pendente' | 'emCurso' | 'concluida';
export type Tarefa = {
  id: string; titulo: string; destino: string; campoId: string; operadorId: string;
  estado: EstadoTarefa; prioridade: CriarTarefaDTO['prioridade']; data: string; hora: string;
};
export type Notificacao = {
  id: string; empresaId: string; categoria: string; titulo: string;
  descricao?: string; detalhe: string; data: string; lida: boolean;
};
