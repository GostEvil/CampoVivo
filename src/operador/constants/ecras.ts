// Nomes dos ecrãs usados nos registos da consola: [Operador][<ecrã>] Pedido simulado ...
export const ecrasOperador = {
  tarefas: '21 · As minhas tarefas',
  tarefasPush: '21b · Notificação push',
  tarefasVazio: '21c · Sem tarefas',
  lerQr: '22 · Ler QR',
  parcelaTarefa: '23 · Parcela e tarefa',
  observacao: '24 · Concluir e observar',
  concluir: '24b · Concluir tarefa',
  resultado: '24d · Tarefa concluída',
  resultadoOffline: '24e · Guardado sem ligação',
  perfil: '25 · O meu perfil',
  alertas: '25b · Alertas',
} as const;

export type EcraOperador = (typeof ecrasOperador)[keyof typeof ecrasOperador];
