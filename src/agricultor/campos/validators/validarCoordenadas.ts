import type { Coordenada } from '../dtos/ConfirmarCoordenadasDTO';
import { numeroDecimal } from './numeroDecimal';

export function validarCoordenadas(valores: string[]) {
  const pontos: Coordenada[] = [];
  const erros: Record<number, string> = {};
  const vistos = new Set<string>();

  valores.forEach((valor, indice) => {
    if (!valor.trim() && indice >= 3) return;
    const partes = valor.split(';');
    const latitude = numeroDecimal(partes[0]);
    const longitude = numeroDecimal(partes[1] ?? '');

    if (partes.length !== 2 || latitude === undefined || longitude === undefined) {
      erros[indice] = 'Use o formato latitude; longitude.';
      return;
    }
    if (Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
      erros[indice] = 'Use latitude de −90 a 90 e longitude de −180 a 180.';
      return;
    }

    const chave = `${latitude};${longitude}`;
    if (vistos.has(chave)) {
      erros[indice] = 'Introduza um ponto diferente dos anteriores.';
      return;
    }
    vistos.add(chave);
    pontos.push({ latitude, longitude });
  });

  const origem = pontos[0];
  const areaDupla = pontos.reduce((total, ponto, indice) => {
    const seguinte = pontos[(indice + 1) % pontos.length];
    return total + (ponto.longitude - origem.longitude) * (seguinte.latitude - origem.latitude)
      - (seguinte.longitude - origem.longitude) * (ponto.latitude - origem.latitude);
  }, 0);
  const largura = Math.max(...pontos.map(ponto => Math.abs(ponto.longitude - origem.longitude)), 0);
  const altura = Math.max(...pontos.map(ponto => Math.abs(ponto.latitude - origem.latitude)), 0);
  const erroArea = pontos.length >= 3 && Math.abs(areaDupla) <= largura * altura * 1e-10
    ? 'Introduza pontos que delimitem uma área, pela ordem do contorno.'
    : undefined;

  return { pontos, erros, erroArea, valido: pontos.length >= 3 && !erroArea && Object.keys(erros).length === 0 };
}
