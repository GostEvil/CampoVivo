import { useContext } from 'react';
import { OperadorContext } from '../context/OperadorContext';

export function useOperador() {
  const contexto = useContext(OperadorContext);
  if (!contexto) throw new Error('useOperador deve ser usado dentro de OperadorProvider.');
  return contexto;
}
