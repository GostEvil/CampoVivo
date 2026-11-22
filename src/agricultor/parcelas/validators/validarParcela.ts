import { numeroDecimal } from '../../campos/validators/numeroDecimal';
import type { CriarParcelaDTO } from '../dtos/CriarParcelaDTO';

export type FormularioParcela = Record<keyof CriarParcelaDTO, string>;
export type ErrosParcela = Partial<FormularioParcela>;

export function validarParcela(form: FormularioParcela, campoIdDisponivel: string, areaDisponivel: number):
  | { dto: CriarParcelaDTO }
  | { erros: ErrosParcela } {
  const nome = form.nome.trim();
  const localizacaoLimites = form.localizacaoLimites.trim();
  const areaHectares = numeroDecimal(form.areaHectares);
  const erros: ErrosParcela = {};

  if (form.campoId !== campoIdDisponivel) erros.campoId = 'Selecione um campo disponível.';
  if (!nome) erros.nome = 'Introduza o nome da parcela.';
  if (areaHectares === undefined || areaHectares <= 0) {
    erros.areaHectares = 'Introduza uma área maior que zero.';
  } else if (areaHectares > areaDisponivel) {
    erros.areaHectares = 'A área excede o espaço disponível no campo.';
  }
  if (Object.keys(erros).length || areaHectares === undefined) return { erros };

  return { dto: { campoId: form.campoId, nome, areaHectares, ...(localizacaoLimites && { localizacaoLimites }) } };
}
