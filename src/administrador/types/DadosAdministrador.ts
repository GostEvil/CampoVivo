export type RecursoAdmin = 'empresas' | 'campos' | 'utilizadores';
export type TipoUtilizadorAdmin = 'Agricultor' | 'Operador';

// Filtros aplicados com o botão "Aplicar" (ou ao confirmar um seletor); vazios significam "todos".
export type FiltrosEmpresas = { localidade?: string };
export type FiltrosCampos = { empresaId?: string };
export type FiltrosUtilizadores = { empresaId?: string; tipo?: TipoUtilizadorAdmin };
