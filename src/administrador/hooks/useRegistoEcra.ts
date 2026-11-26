import { useEffect } from 'react';
import type { EcraAdministrador } from '../constants/ecras';
import type { DadosAcao, PedidoSimulado } from '../../utils/registarAcaoNaConsola';
import { useAdministrador } from './useAdministrador';

// Regista a abertura e o fecho do ecrã e, ao abrir, o GET inicial (rotaInicial).
// Devolve funções já associadas ao ecrã para os handlers dos eventos.
export function useRegistoEcra(ecra: EcraAdministrador, rotaInicial?: string) {
  const { registarAcao, registarPedido } = useAdministrador();

  useEffect(() => {
    registarAcao(ecra, 'abrir ecrã');
    if (rotaInicial) registarPedido(ecra, { metodo: 'GET', rota: rotaInicial });
    return () => registarAcao(ecra, 'fechar ecrã');
  }, [ecra, rotaInicial, registarAcao, registarPedido]);

  return {
    registar: (acao: string, dados?: DadosAcao) => registarAcao(ecra, acao, dados),
    pedido: (pedido: PedidoSimulado) => registarPedido(ecra, pedido),
  };
}
