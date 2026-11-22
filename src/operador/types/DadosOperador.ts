export type EstadoTarefaOperador = 'pendente' | 'emCurso' | 'concluida';
export type TipoTarefaOperador = 'regar' | 'verificarSolo' | 'inspecionar';

export type TarefaOperador = {
  id: string;
  tipo: TipoTarefaOperador;
  titulo: string;
  destino: string;
  campo: string;
  estado: EstadoTarefaOperador;
  prioridade: 'alta' | 'normal';
  prazo: string;
  descricao?: string;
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
