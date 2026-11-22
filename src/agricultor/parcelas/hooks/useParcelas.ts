import { useContext } from 'react';
import { ParcelasContext } from '../context/ParcelasContext';

export function useParcelas() {
  const context = useContext(ParcelasContext);
  if (!context) throw new Error('Use as telas de Parcelas dentro de ParcelasProvider.');
  return context;
}
