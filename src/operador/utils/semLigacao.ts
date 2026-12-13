// Sem biblioteca de rede instalada: no browser usa navigator.onLine; no telemóvel assume que há ligação.
// Decide se o fim da conclusão mostra 24d (enviado) ou 24e (guardado sem ligação).
export function semLigacao(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false;
}
