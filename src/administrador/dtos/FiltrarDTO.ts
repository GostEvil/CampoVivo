import type { FiltrosCampos, FiltrosEmpresas, FiltrosUtilizadores } from '../types/DadosAdministrador';

// Os filtros seguem como query params no GET da listagem.
export type FiltrarDTO =
  | { recurso: 'empresas'; filtros: FiltrosEmpresas }
  | { recurso: 'campos'; filtros: FiltrosCampos }
  | { recurso: 'utilizadores'; filtros: FiltrosUtilizadores };
