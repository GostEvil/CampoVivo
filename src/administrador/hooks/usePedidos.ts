import { useEffect } from 'react';
import type { EcraAdministrador } from '../constants/ecras';
import type { PedidoSimulado } from '../../utils/registarPedidoNaConsola';
import { useAdministrador } from './useAdministrador';

// Faz o GET inicial ao abrir o ecrã (rotaInicial) e devolve a função de pedido já associada ao ecrã.
export function usePedidos(ecra: EcraAdministrador, rotaInicial?: string) {
  const { registarPedido } = useAdministrador();

  useEffect(() => {
    if (rotaInicial) registarPedido(ecra, { metodo: 'GET', rota: rotaInicial });
  }, [ecra, rotaInicial, registarPedido]);

  return (pedido: PedidoSimulado) => registarPedido(ecra, pedido);
}
