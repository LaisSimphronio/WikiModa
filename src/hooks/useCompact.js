import { useSyncExternalStore } from 'react';

/**
 * Abaixo desta largura (tablet e celular) o site deixa de usar o palco de 1512px escalado
 * e passa a usar layout fluido. Mantenha igual ao @media (max-width: 1023px) dos CSS.
 */
export const COMPACT_QUERY = '(max-width: 1023px)';

const media = () => window.matchMedia(COMPACT_QUERY);
const subscribe = (onChange) => {
  const m = media();
  m.addEventListener('change', onChange);
  return () => m.removeEventListener('change', onChange);
};

/** true em telas estreitas (layout fluido). */
export default function useCompact() {
  return useSyncExternalStore(subscribe, () => media().matches, () => false);
}
