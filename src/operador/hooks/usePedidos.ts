import { useEffect } from 'react';
import type { EcraOperador } from '../constants/ecras';
import type { PedidoSimulado } from '../../utils/registarPedidoNaConsola';
import { useOperador } from './useOperador';

// Faz o GET inicial ao abrir o ecrã (rotaInicial) e devolve a função de pedido já associada ao ecrã.
export function usePedidos(ecra: EcraOperador, rotaInicial?: string) {
  const { registarPedido } = useOperador();

  useEffect(() => {
    if (rotaInicial) registarPedido(ecra, { metodo: 'GET', rota: rotaInicial });
  }, [ecra, rotaInicial, registarPedido]);

  return (pedido: PedidoSimulado) => registarPedido(ecra, pedido);
}
