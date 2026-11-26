// Nomes dos ecrãs usados nos registos da consola: [Administrador][<ecrã>] Pedido simulado ...
export const ecrasAdministrador = {
  empresas: '26 · Empresas',
  utilizadores: '27 · Utilizadores',
  campos: '28 · Campos e detalhe',
  perfil: '29 · Perfil',
} as const;

export type EcraAdministrador = (typeof ecrasAdministrador)[keyof typeof ecrasAdministrador];
