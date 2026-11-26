import { createContext, useState, type ReactNode } from 'react';
import type { AdministradorDTOs } from '../types/AdministradorDTOs';
import type { EcraAdministrador } from '../constants/ecras';
import { empresasAdmin } from '../constants/demonstracao';
import { registarDTONaConsola } from '../../utils/registarDTONaConsola';
import { registarAcaoNaConsola, registarPedidoNaConsola, type DadosAcao, type PedidoSimulado } from '../../utils/registarAcaoNaConsola';

type TipoConsulta = Exclude<keyof AdministradorDTOs, 'selecaoEmpresa'>;

type AdministradorContextValue = {
  ultimosDTOs: Partial<AdministradorDTOs>;
  empresaSelecionadaId: string;
  registrarDTO: <K extends TipoConsulta>(tipo: K, dto: AdministradorDTOs[K]) => void;
  selecionarEmpresa: (empresaId: string) => void;
  registarAcao: (ecra: EcraAdministrador, acao: string, dados?: DadosAcao) => void;
  registarPedido: (ecra: EcraAdministrador, pedido: PedidoSimulado) => void;
};
export const AdministradorContext = createContext<AdministradorContextValue | undefined>(undefined);

// Funções sem estado: a referência é estável e pode ser usada em dependências de efeitos.
function registarAcao(ecra: EcraAdministrador, acao: string, dados?: DadosAcao) {
  registarAcaoNaConsola('Administrador', ecra, acao, dados);
}
function registarPedido(ecra: EcraAdministrador, pedido: PedidoSimulado) {
  registarPedidoNaConsola('Administrador', ecra, pedido);
}

// O Administrador só consulta: os DTOs descrevem consultas (pesquisa, filtro e seleções), não alterações.
export function AdministradorProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<{ ultimosDTOs: Partial<AdministradorDTOs>; empresaSelecionadaId: string }>(
    () => ({ ultimosDTOs: {}, empresaSelecionadaId: empresasAdmin[0].id }),
  );

  function registrarDTO<K extends TipoConsulta>(tipo: K, dto: AdministradorDTOs[K]) {
    registarDTONaConsola('Administrador', tipo, dto);
    setEstado(atual => ({ ...atual, ultimosDTOs: { ...atual.ultimosDTOs, [tipo]: { ...dto } } }));
  }
  // A empresa selecionada é partilhada entre ecrãs; a seleção e o seu DTO mudam na mesma atualização.
  function selecionarEmpresa(empresaId: string) {
    const dto: AdministradorDTOs['selecaoEmpresa'] = { empresaId };
    registarDTONaConsola('Administrador', 'selecaoEmpresa', dto);
    setEstado(atual => ({ empresaSelecionadaId: empresaId, ultimosDTOs: { ...atual.ultimosDTOs, selecaoEmpresa: dto } }));
  }
  return <AdministradorContext.Provider value={{ ...estado, registrarDTO, selecionarEmpresa, registarAcao, registarPedido }}>{children}</AdministradorContext.Provider>;
}
