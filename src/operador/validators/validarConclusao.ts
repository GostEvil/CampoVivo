export type ErrosConclusao = { confirmouConclusao?: string };

export function validarConclusao(dados: { confirmouConclusao: boolean }): ErrosConclusao {
  return dados.confirmouConclusao ? {} : { confirmouConclusao: 'Confirme que concluiu a tarefa.' };
}
