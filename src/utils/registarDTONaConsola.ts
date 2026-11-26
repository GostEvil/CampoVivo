const campoSensivel = /palavra.?passe|senha|password/i;

// Cópia do valor com as palavras-passe mascaradas: nunca se imprimem credenciais na consola.
export function mascarar(valor: unknown): unknown {
  if (Array.isArray(valor)) return valor.map(mascarar);
  if (valor && typeof valor === 'object') {
    return Object.fromEntries(Object.entries(valor).map(([chave, v]) => [chave, campoSensivel.test(chave) ? '***' : mascarar(v)]));
  }
  return valor;
}

// Sem backend: a consola mostra o DTO que seria enviado sempre que há uma submissão, alteração ou leitura.
export function registarDTONaConsola(modulo: string, tipo: string, dto: unknown) {
  console.log(`[${modulo}] DTO "${tipo}":`, mascarar(dto));
}
