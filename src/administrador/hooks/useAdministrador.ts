import { useContext } from 'react';
import { AdministradorContext } from '../context/AdministradorContext';

export function useAdministrador() {
  const contexto = useContext(AdministradorContext);
  if (!contexto) throw new Error('useAdministrador deve ser usado dentro de AdministradorProvider.');
  return contexto;
}
