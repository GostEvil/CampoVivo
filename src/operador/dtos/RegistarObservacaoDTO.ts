export type RegistarObservacaoDTO = {
  tarefaId: string;
  confirmouConclusao: boolean;
  estadoCrescimento: string;
  estadoSaude: string;
  condicaoSolo: string;
  // YYYY-MM-DD, ou null quando não houve colheita.
  dataColheita: string | null;
  observacoes: string;
  fotografias: number;
};
