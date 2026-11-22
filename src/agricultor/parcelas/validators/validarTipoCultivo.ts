import { normalizarPesquisa } from './normalizarPesquisa';

type TipoCultivo = { id: string; nome: string; parcelaId?: string };

export function validarTipoCultivo(valor: string, catalogo: readonly TipoCultivo[], tipoCultivoId?: string) {
  const nome = valor.trim();
  if (!nome) return { erro: 'Introduza o nome do cultivo.' } as const;
  if (catalogo.some(tipo => tipo.id !== tipoCultivoId && normalizarPesquisa(tipo.nome) === normalizarPesquisa(nome))) {
    return { erro: 'Já existe um tipo de cultivo com este nome.' } as const;
  }
  return { dto: { nome } } as const;
}

export function validarEliminacaoCultivo(tipo: TipoCultivo) {
  return tipo.parcelaId ? 'Este cultivo está associado a uma plantação ativa.' : undefined;
}
