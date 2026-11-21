export const empresaDemonstracao = 'Veiga Verde, Lda.';

export const camposDemonstracao = [
  { id: 'quinta-da-veiga', nome: 'Quinta da Veiga', localidade: 'Bragança', area: 12.4, parcelas: 4, alerta: false, marcador: { x: 125, y: 149 } },
  { id: 'horta-do-ribeiro', nome: 'Horta do Ribeiro', localidade: 'Vinhais', area: 6.8, parcelas: 3, alerta: true, marcador: { x: 22, y: 65 } },
  { id: 'vale-do-sabor', nome: 'Vale do Sabor', localidade: 'Mirandela', area: 8.2, parcelas: 5, alerta: false, marcador: { x: 48, y: 246 } },
] as const;

export const quintaDaVeiga = camposDemonstracao[0];
export type CampoDemonstracao = typeof camposDemonstracao[number];
export type FiltroCampo = 'todos' | 'ativos' | 'alertas';

export function filtrarCampos(busca: string, filtro: FiltroCampo) {
  const normalizar = (texto: string) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const termo = normalizar(busca.trim());

  return camposDemonstracao.filter(campo => {
    const correspondeAoFiltro = filtro === 'todos' || campo.alerta === (filtro === 'alertas');
    return correspondeAoFiltro && normalizar(`${campo.nome} ${campo.localidade}`).includes(termo);
  });
}

export function resumoCampo(campo: CampoDemonstracao) {
  return `${campo.localidade} · ${String(campo.area).replace('.', ',')} ha · ${campo.parcelas} parcelas`;
}
