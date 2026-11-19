import { useContext } from 'react';
import { AcessoContext } from '../context/AcessoContext';

export function useAcesso() {
  const context = useContext(AcessoContext);
  if (!context)
    throw new Error('Use as telas de Acesso dentro de AcessoProvider.');
  return context;
}
