import type { CriarCampoDTO } from '../dtos/CriarCampoDTO';
import { numeroDecimal } from './numeroDecimal';

export type CampoFormulario = Record<keyof CriarCampoDTO, string>;
export type ErrosCampo = Partial<CampoFormulario>;

export function validarCampo(formulario: CampoFormulario):
  | { dto: CriarCampoDTO }
  | { erros: ErrosCampo } {
  const nome = formulario.nome.trim();
  const localizacao = formulario.localizacao.trim();
  const areaHectares = numeroDecimal(formulario.areaHectares);
  const erros: ErrosCampo = {};

  if (!nome) erros.nome = 'Introduza o nome do campo.';
  if (!localizacao) erros.localizacao = 'Introduza a localização.';
  if (areaHectares === undefined || areaHectares <= 0) {
    erros.areaHectares = 'Introduza uma área maior que zero.';
  }

  if (erros.nome || erros.localizacao || erros.areaHectares || areaHectares === undefined) return { erros };
  return { dto: { nome, localizacao, areaHectares } };
}
