import type { RecursoAdmin } from '../types/DadosAdministrador';

// Pesquisa por texto: filtrada no cliente porque as listas já estão carregadas.
export type PesquisarDTO = {
  recurso: RecursoAdmin;
  termo: string;
};
