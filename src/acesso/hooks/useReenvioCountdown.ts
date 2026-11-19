import { useEffect, useState } from 'react';

export function useReenvioCountdown() {
  const [segundos, setSegundos] = useState(60);
  useEffect(() => {
    if (segundos === 0)
      return;
    const timeout = setTimeout(() => setSegundos(atual => Math.max(0, atual - 1)), 1000);
    return () => clearTimeout(timeout);
  }, [segundos]);
  return { segundos, reiniciar: () => setSegundos(60) };
}
