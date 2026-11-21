import { useContext } from 'react';
import { AgricultorContext } from '../context/AgricultorContext';

export function useAgricultor() {
  const contexto = useContext(AgricultorContext);
  if (!contexto) throw new Error('useAgricultor deve ser usado dentro de AgricultorProvider.');
  return contexto;
}
