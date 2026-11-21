export function numeroDecimal(valor: string): number | undefined {
  const texto = valor.trim();
  if (!/^[+-]?\d+(?:[,.]\d+)?$/.test(texto)) return undefined;

  const numero = Number(texto.replace(',', '.'));
  return Number.isFinite(numero) ? numero : undefined;
}
