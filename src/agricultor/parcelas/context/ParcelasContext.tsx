import { createContext, useState, type ReactNode } from 'react';
import type { CriarParcelaDTO } from '../dtos/CriarParcelaDTO';
import type { EditarParcelaDTO } from '../dtos/EditarParcelaDTO';
import type { EliminarParcelaDTO } from '../dtos/EliminarParcelaDTO';
import type { CriarTipoCultivoDTO } from '../dtos/CriarTipoCultivoDTO';
import type { EditarTipoCultivoDTO } from '../dtos/EditarTipoCultivoDTO';
import type { EliminarTipoCultivoDTO } from '../dtos/EliminarTipoCultivoDTO';
import type { CriarPlantacaoDTO } from '../dtos/CriarPlantacaoDTO';
import type { EditarPlantacaoDTO } from '../dtos/EditarPlantacaoDTO';
import type { AcaoPlantacaoDTO } from '../dtos/AcaoPlantacaoDTO';
import { registarDTONaConsola } from '../../../utils/registarDTONaConsola';

type ParcelasDTOs = {
  criarParcela: CriarParcelaDTO;
  editarParcela: EditarParcelaDTO;
  eliminarParcela: EliminarParcelaDTO;
  criarTipoCultivo: CriarTipoCultivoDTO;
  editarTipoCultivo: EditarTipoCultivoDTO;
  eliminarTipoCultivo: EliminarTipoCultivoDTO;
  criarPlantacao: CriarPlantacaoDTO;
  editarPlantacao: EditarPlantacaoDTO;
  arquivarPlantacao: AcaoPlantacaoDTO;
  eliminarPlantacao: AcaoPlantacaoDTO;
};

type ParcelasContextValue = {
  ultimosDTOs: Partial<ParcelasDTOs>;
  registrarDTO: <K extends keyof ParcelasDTOs>(tipo: K, dto: ParcelasDTOs[K]) => void;
};

export const ParcelasContext = createContext<ParcelasContextValue | undefined>(undefined);

export function ParcelasProvider({ children }: { children: ReactNode }) {
  const [ultimosDTOs, setUltimosDTOs] = useState<Partial<ParcelasDTOs>>({});

  function registrarDTO<K extends keyof ParcelasDTOs>(tipo: K, dto: ParcelasDTOs[K]) {
    registarDTONaConsola('Parcelas', tipo, dto);
    setUltimosDTOs(atual => ({ ...atual, [tipo]: { ...dto } }));
  }

  return <ParcelasContext.Provider value={{ ultimosDTOs, registrarDTO }}>{children}</ParcelasContext.Provider>;
}
