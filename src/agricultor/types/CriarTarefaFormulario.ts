import type { CriarTarefaDTO } from '../dtos/CriarTarefaDTO';

export type CriarTarefaFormulario = {
  titulo: string;
  tipoAcao: CriarTarefaDTO['tipoAcao'];
  ambito: CriarTarefaDTO['ambito'];
  campoId: string;
  parcelaId: string;
  plantacaoId: string;
  operadorId: string;
  data: string;
  hora: string;
  prioridade: CriarTarefaDTO['prioridade'];
  instrucoes: string;
};
