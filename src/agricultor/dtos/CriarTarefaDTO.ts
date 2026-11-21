export type CriarTarefaDTO = {
  empresaId: string;
  titulo: string;
  tipoAcao: 'regar' | 'adubar' | 'semear' | 'tratar' | 'colher' | 'inspecionar';
  operadorId: string;
  data: string;
  hora: string;
  prioridade: 'alta' | 'normal' | 'baixa';
  instrucoes: string;
} & (
  | { ambito: 'campo'; campoId: string; parcelaId?: never; plantacaoId?: never }
  | { ambito: 'parcela'; campoId: string; parcelaId: string; plantacaoId?: never }
  | { ambito: 'plantacao'; campoId: string; parcelaId: string; plantacaoId: string }
);
