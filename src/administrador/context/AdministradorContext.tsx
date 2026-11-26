import { createContext, useState, type ReactNode } from 'react';
import type { AdministradorDTOs } from '../types/AdministradorDTOs';
import type { EcraAdministrador } from '../constants/ecras';
import { empresasAdmin } from '../constants/demonstracao';
import { registarDTONaConsola } from '../../utils/registarDTONaConsola';
import { registarPedidoNaConsola, type PedidoSimulado } from '../../utils/registarPedidoNaConsola';

type AdministradorContextValue = {
  ultimosDTOs: Partial<AdministradorDTOs>;
  empresaSelecionadaId: string;
  registrarDTO: <K extends keyof AdministradorDTOs>(tipo: K, dto: AdministradorDTOs[K]) => void;
  selecionarEmpresa: (empresaId: string) => void;
  registarPedido: (ecra: EcraAdministrador, pedido: PedidoSimulado) => void;
};
export const AdministradorContext = createContext<AdministradorContextValue | undefined>(undefined);

// Função sem estado: a referência é estável e pode ser usada em dependências de efeitos.
function registarPedido(ecra: EcraAdministrador, pedido: PedidoSimulado) {
  registarPedidoNaConsola('Administrador', ecra, pedido);
}

// O Administrador só consulta: o único DTO descreve os filtros aplicados.
export function AdministradorProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<{ ultimosDTOs: Partial<AdministradorDTOs>; empresaSelecionadaId: string }>(
    () => ({ ultimosDTOs: {}, empresaSelecionadaId: empresasAdmin[0].id }),
  );

  function registrarDTO<K extends keyof AdministradorDTOs>(tipo: K, dto: AdministradorDTOs[K]) {
    registarDTONaConsola('Administrador', tipo, dto);
    setEstado(atual => ({ ...atual, ultimosDTOs: { ...atual.ultimosDTOs, [tipo]: { ...dto } } }));
  }
  // A empresa selecionada é partilhada entre ecrãs.
  function selecionarEmpresa(empresaId: string) {
    setEstado(atual => ({ ...atual, empresaSelecionadaId: empresaId }));
  }
  return <AdministradorContext.Provider value={{ ...estado, registrarDTO, selecionarEmpresa, registarPedido }}>{children}</AdministradorContext.Provider>;
}
