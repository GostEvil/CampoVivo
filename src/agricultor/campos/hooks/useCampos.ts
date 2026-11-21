import { useContext } from 'react';
import { CamposContext } from '../context/CamposContext';

export function useCampos() {
  const context = useContext(CamposContext);
  if (!context) throw new Error('Use as telas de Campos dentro de CamposProvider.');
  return context;
}
