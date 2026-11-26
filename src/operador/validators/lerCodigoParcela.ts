import type { ParcelaId } from '../types/DadosOperador';

// Formato das etiquetas: campovivo:parcela:P01. Só são aceites as parcelas conhecidas da empresa.
const formato = /^campovivo:parcela:(P\d{2})$/;

export function lerCodigoParcela(conteudo: string, parcelasConhecidas: readonly ParcelaId[]): ParcelaId | undefined {
  const correspondencia = formato.exec(conteudo.trim());
  if (!correspondencia) return;
  return parcelasConhecidas.find(id => id === correspondencia[1]);
}

// Introdução manual: aceita o código impresso (P01, sem distinguir maiúsculas) ou o conteúdo completo do QR.
export function lerCodigoManual(texto: string, parcelasConhecidas: readonly ParcelaId[]): ParcelaId | undefined {
  const codigo = texto.trim().toUpperCase();
  return parcelasConhecidas.find(id => id === codigo) ?? lerCodigoParcela(texto, parcelasConhecidas);
}

export type PermissaoCamera = { granted: boolean; canAskAgain: boolean; status: string };
export type AcessoCamera = 'aCarregar' | 'porPedir' | 'concedida' | 'recusada' | 'definitiva';

// Estado da permissão: "recusada" ainda pode ser pedida; "definitiva" só pelas definições do sistema.
export function acessoCamera(permissao: PermissaoCamera | null, recusadaNoDialogo: boolean): AcessoCamera {
  if (!permissao) return 'aCarregar';
  if (permissao.granted) return 'concedida';
  if (!permissao.canAskAgain) return 'definitiva';
  if (permissao.status === 'undetermined' && !recusadaNoDialogo) return 'porPedir';
  return 'recusada';
}
