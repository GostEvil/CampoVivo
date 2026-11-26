import { createContext, useState, type ReactNode } from 'react';
import type { OperadorDTOs } from '../types/OperadorDTOs';
import type { NotificacaoOperador } from '../types/DadosOperador';
import type { EcraOperador } from '../constants/ecras';
import { notificacoesOperador, operador } from '../constants/demonstracao';
import { registarDTONaConsola } from '../../utils/registarDTONaConsola';
import { registarPedidoNaConsola, type PedidoSimulado } from '../../utils/registarPedidoNaConsola';

type OperadorContextValue = {
  ultimosDTOs: Partial<OperadorDTOs>;
  notificacoes: readonly NotificacaoOperador[];
  registrarDTO: <K extends 'conclusaoTarefa' | 'observacaoTarefa' | 'leituraQr'>(tipo: K, dto: OperadorDTOs[K]) => void;
  marcarComoLidas: () => void;
  registarPedido: (ecra: EcraOperador, pedido: PedidoSimulado) => void;
};
export const OperadorContext = createContext<OperadorContextValue | undefined>(undefined);

// Função sem estado: a referência é estável e pode ser usada em dependências de efeitos.
function registarPedido(ecra: EcraOperador, pedido: PedidoSimulado) {
  registarPedidoNaConsola('Operador', ecra, pedido);
}

export function OperadorProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<{
    ultimosDTOs: Partial<OperadorDTOs>; notificacoes: NotificacaoOperador[];
  }>(() => ({ ultimosDTOs: {}, notificacoes: notificacoesOperador.map(n => ({ ...n })) }));

  function registrarDTO<K extends 'conclusaoTarefa' | 'observacaoTarefa' | 'leituraQr'>(tipo: K, dto: OperadorDTOs[K]) {
    registarDTONaConsola('Operador', tipo, dto);
    setEstado(atual => ({ ...atual, ultimosDTOs: { ...atual.ultimosDTOs, [tipo]: { ...dto } } }));
  }
  // Atualização otimista: o estado de leitura muda logo e o DTO fica como o corpo do PATCH.
  function marcarComoLidas() {
    const idsPorLer = estado.notificacoes.filter(n => !n.lida).map(n => n.id);
    if (idsPorLer.length > 0) registarDTONaConsola('Operador', 'leituraAlertas', { operadorId: operador.id, notificacaoIds: idsPorLer });
    setEstado(atual => {
      const notificacaoIds = atual.notificacoes.filter(n => !n.lida).map(n => n.id);
      if (notificacaoIds.length === 0) return atual;
      const dto: OperadorDTOs['leituraAlertas'] = { operadorId: operador.id, notificacaoIds };
      return {
        ultimosDTOs: { ...atual.ultimosDTOs, leituraAlertas: dto },
        notificacoes: atual.notificacoes.map(n => notificacaoIds.includes(n.id) ? { ...n, lida: true } : n),
      };
    });
  }
  return <OperadorContext.Provider value={{ ...estado, registrarDTO, marcarComoLidas, registarPedido }}>{children}</OperadorContext.Provider>;
}
