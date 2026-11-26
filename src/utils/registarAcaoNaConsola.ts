import { mascarar } from './registarDTONaConsola';

export type DadosAcao = Readonly<Record<string, unknown>>;
export type MetodoPedido = 'GET' | 'POST' | 'PATCH' | 'DELETE';

// Pedido que seria feito ao backend. Sem backend nesta Sprint, só é descrito na consola.
export type PedidoSimulado = {
  metodo: MetodoPedido;
  rota: string;
  // Filtros como query params (?estado=&prioridade=); valores vazios são omitidos.
  query?: Readonly<Record<string, string | undefined>>;
  // Nome do DTO enviado no corpo; o próprio DTO é impresso por registarDTONaConsola.
  corpo?: string;
};

// Formato: [Operador][22 · Ler QR] Ação "lanterna": { ligada: true }
export function registarAcaoNaConsola(modulo: string, ecra: string, acao: string, dados?: DadosAcao) {
  const prefixo = `[${modulo}][${ecra}] Ação "${acao}"`;
  if (dados === undefined) console.log(prefixo);
  else console.log(`${prefixo}:`, mascarar(dados));
}

export function rotaComQuery({ rota, query }: Pick<PedidoSimulado, 'rota' | 'query'>) {
  const parametros = Object.entries(query ?? {})
    .filter((par): par is [string, string] => typeof par[1] === 'string' && par[1] !== '')
    .map(([chave, valor]) => `${encodeURIComponent(chave)}=${encodeURIComponent(valor)}`);
  return parametros.length ? `${rota}?${parametros.join('&')}` : rota;
}

// Formato: [Administrador][26 · Empresas] Pedido simulado GET /admin/empresas?localidade=Chaves
export function registarPedidoNaConsola(modulo: string, ecra: string, pedido: PedidoSimulado) {
  const corpo = pedido.corpo ? ` · corpo: DTO "${pedido.corpo}"` : '';
  console.log(`[${modulo}][${ecra}] Pedido simulado ${pedido.metodo} ${rotaComQuery(pedido)}${corpo}`);
}
