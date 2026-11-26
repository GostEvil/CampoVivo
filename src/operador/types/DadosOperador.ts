import type { StatusTone } from '../../theme';

export type EstadoTarefaOperador = 'pendente' | 'emCurso' | 'concluida';
export type TipoTarefaOperador = 'regar' | 'verificarSolo' | 'inspecionar';
export type ParcelaId = 'P01' | 'P02' | 'P03' | 'P04';

export type TarefaOperador = {
  id: string;
  tipo: TipoTarefaOperador;
  titulo: string;
  parcelaId: ParcelaId;
  destino: string;
  campo: string;
  estado: EstadoTarefaOperador;
  prioridade: 'alta' | 'normal';
  prazo: string;
  prazoCompleto?: string;
  descricao?: string;
};

export type ParcelaOperador = {
  id: ParcelaId;
  cultura: string;
  campo: string;
  area: string;
  estado: string;
  tom: StatusTone;
  resumo: string;
  plantacao?: { crescimento: string; plantadaEm: string; colheitaPrevista: string };
  medicoes: { humidade: string; temperatura: string; ultimaLeitura: string };
};

export type NotificacaoOperador = {
  id: string;
  categoria: 'Nova tarefa' | 'Tarefa alterada' | 'Tarefa validada';
  titulo: string;
  descricao: string;
  detalhe: string;
  dia: 'Hoje' | 'Ontem';
  lida: boolean;
};
