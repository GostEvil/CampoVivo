export function normalizarPesquisa(texto: string) {
  return texto.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
