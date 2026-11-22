import { empresaDemonstracao, quintaDaVeiga } from '../../campos/constants/demonstracao';

export { empresaDemonstracao, quintaDaVeiga };

export const parcelas = [
  { id: 'P01', nome: 'Batatas', area: 3.2, fase: 'Crescimento vegetativo', status: 'Saudável', plantacaoId: 'plantacao-p01' },
  { id: 'P02', nome: 'Cebolas', area: 2.8, fase: 'Formação do bolbo', status: 'Saudável', plantacaoId: 'plantacao-p02' },
  { id: 'P03', nome: 'Cenouras', area: 3.4, fase: 'Maturação', status: 'Colheita próxima', plantacaoId: 'plantacao-p03' },
  { id: 'P04', nome: 'Livre', area: 3, fase: 'Sem plantação ativa', status: 'Disponível', plantacaoId: undefined },
] as const;

export const [p01, p02, p03, p04] = parcelas;

export const tiposCultivo = [
  { id: 'batatas', nome: 'Batatas', parcelaId: p01.id, simbolo: '🥔' },
  { id: 'cebolas', nome: 'Cebolas', parcelaId: p02.id, simbolo: '🧅' },
  { id: 'cenouras', nome: 'Cenouras', parcelaId: p03.id, simbolo: '🥕' },
] as const;

export function hectares(area: number) {
  return `${area.toFixed(1).replace('.', ',')} ha`;
}
