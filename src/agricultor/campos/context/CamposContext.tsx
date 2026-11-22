import { createContext, useState, type ReactNode } from 'react';
import type { CriarCampoDTO } from '../dtos/CriarCampoDTO';
import type { EditarCampoDTO } from '../dtos/EditarCampoDTO';
import type { ConfirmarCoordenadasDTO } from '../dtos/ConfirmarCoordenadasDTO';
import type { EliminarCampoDTO } from '../dtos/EliminarCampoDTO';
import { registarDTONaConsola } from '../../../utils/registarDTONaConsola';

type CamposDTOs = {
  criar: CriarCampoDTO;
  editar: EditarCampoDTO;
  coordenadas: ConfirmarCoordenadasDTO;
  eliminar: EliminarCampoDTO;
};

type CamposContextValue = {
  ultimosDTOs: Partial<CamposDTOs>;
  registrarDTO: <K extends keyof CamposDTOs>(tipo: K, dto: CamposDTOs[K]) => void;
};

export const CamposContext = createContext<CamposContextValue | undefined>(undefined);

export function CamposProvider({ children }: { children: ReactNode }) {
  const [ultimosDTOs, setUltimosDTOs] = useState<Partial<CamposDTOs>>({});

  function registrarDTO<K extends keyof CamposDTOs>(tipo: K, dto: CamposDTOs[K]) {
    registarDTONaConsola('Campos', tipo, dto);
    setUltimosDTOs(atual => ({ ...atual, [tipo]: dto }));
  }

  return <CamposContext.Provider value={{ ultimosDTOs, registrarDTO }}>{children}</CamposContext.Provider>;
}
