import { createContext, useState, type ReactNode } from 'react';
import type { AcessoDTOs } from '../types/AcessoDTOs';
import { registarDTONaConsola } from '../../utils/registarDTONaConsola';
type AcessoContextValue = {
  ultimosDTOs: Partial<AcessoDTOs>;
  registrarDTO: <K extends keyof AcessoDTOs>(tipo: K, dto: AcessoDTOs[K]) => void;
};
export const AcessoContext = createContext<AcessoContextValue | undefined>(undefined);
export function AcessoProvider({ children }: {
  children: ReactNode;
}) {
  const [ultimosDTOs, setUltimosDTOs] = useState<Partial<AcessoDTOs>>({});
  function registrarDTO<K extends keyof AcessoDTOs>(tipo: K, dto: AcessoDTOs[K]) {
    registarDTONaConsola('Acesso', tipo, dto);
    setUltimosDTOs(atual => ({ ...atual, [tipo]: { ...dto } }));
  }
  return <AcessoContext.Provider value={{ ultimosDTOs, registrarDTO }}>{children}</AcessoContext.Provider>;
}
