import { createContext, useState, type ReactNode } from 'react';
import type { OperadorDTOs } from '../types/OperadorDTOs';
import { registarDTONaConsola } from '../../utils/registarDTONaConsola';

type OperadorContextValue = {
  ultimosDTOs: Partial<OperadorDTOs>;
  registrarDTO: <K extends keyof OperadorDTOs>(tipo: K, dto: OperadorDTOs[K]) => void;
};
export const OperadorContext = createContext<OperadorContextValue | undefined>(undefined);

export function OperadorProvider({ children }: { children: ReactNode }) {
  const [ultimosDTOs, setUltimosDTOs] = useState<Partial<OperadorDTOs>>({});

  function registrarDTO<K extends keyof OperadorDTOs>(tipo: K, dto: OperadorDTOs[K]) {
    registarDTONaConsola('Operador', tipo, dto);
    setUltimosDTOs(atual => ({ ...atual, [tipo]: { ...dto } }));
  }
  return <OperadorContext.Provider value={{ ultimosDTOs, registrarDTO }}>{children}</OperadorContext.Provider>;
}
