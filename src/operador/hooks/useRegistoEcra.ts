import { useEffect } from 'react';
import type { EcraOperador } from '../constants/ecras';
import type { DadosAcao, PedidoSimulado } from '../../utils/registarAcaoNaConsola';
import { useOperador } from './useOperador';

// Regista a abertura e o fecho do ecrã e, ao abrir, o GET inicial (rotaInicial).
// Devolve funções já associadas ao ecrã para os handlers dos eventos.
export function useRegistoEcra(ecra: EcraOperador, rotaInicial?: string) {
  const { registarAcao, registarPedido } = useOperador();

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
