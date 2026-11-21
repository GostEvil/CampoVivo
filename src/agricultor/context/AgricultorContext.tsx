import { createContext, useState, type ReactNode } from 'react';
import type { AgricultorDTOs } from '../types/AgricultorDTOs';
import type { Notificacao } from '../types/DadosAgricultor';
import { empresa, notificacoesIniciais } from '../constants/demonstracao';

type AgricultorContextValue = {
  ultimosDTOs: Partial<AgricultorDTOs>;
  notificacoes: readonly Notificacao[];
  registrarDTO: <K extends 'criacaoTarefa' | 'registoOperador'>(tipo: K, dto: AgricultorDTOs[K]) => void;
  marcarComoLidas: () => void;
};
export const AgricultorContext = createContext<AgricultorContextValue | undefined>(undefined);

export function AgricultorProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<{
    ultimosDTOs: Partial<AgricultorDTOs>; notificacoes: Notificacao[];
  }>(() => ({ ultimosDTOs: {}, notificacoes: notificacoesIniciais.map(n => ({ ...n })) }));

  function registrarDTO<K extends 'criacaoTarefa' | 'registoOperador'>(tipo: K, dto: AgricultorDTOs[K]) {
    setEstado(atual => ({ ...atual, ultimosDTOs: { ...atual.ultimosDTOs, [tipo]: { ...dto } } }));
  }
  function marcarComoLidas() {
    setEstado(atual => {
      const notificacaoIds = atual.notificacoes.filter(n => n.empresaId === empresa.id && !n.lida).map(n => n.id);
      if (notificacaoIds.length === 0) return atual;
      const dto: AgricultorDTOs['leituraNotificacoes'] = { empresaId: empresa.id, notificacaoIds };
      return {
        ultimosDTOs: { ...atual.ultimosDTOs, leituraNotificacoes: dto },
        notificacoes: atual.notificacoes.map(n => notificacaoIds.includes(n.id) ? { ...n, lida: true } : n),
      };
    });
  }
  return <AgricultorContext.Provider value={{ ...estado, registrarDTO, marcarComoLidas }}>{children}</AgricultorContext.Provider>;
}
