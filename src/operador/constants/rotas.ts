import { operador } from './demonstracao';

// Rotas REST que o backend teria. Sem backend nesta Sprint: só aparecem nos pedidos simulados da consola.
export const rotasOperador = {
  tarefas: `/operadores/${operador.id}/tarefas`,
  notificacoes: `/operadores/${operador.id}/notificacoes`,
  marcarLidas: `/operadores/${operador.id}/notificacoes/lidas`,
  perfil: '/utilizador/me',
  // Um só pedido devolve a parcela e as tarefas do operador nela (sem N+1).
  parcela: (parcelaId: string) => `/parcelas/${parcelaId}`,
  tarefa: (tarefaId: string) => `/tarefas/${tarefaId}`,
  observacoes: (tarefaId: string) => `/tarefas/${tarefaId}/observacoes`,
  leiturasQr: `/operadores/${operador.id}/leituras-qr`,
  sincronizar: `/operadores/${operador.id}/sincronizacao`,
};
