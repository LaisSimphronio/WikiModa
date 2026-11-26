import { useEffect, useState } from 'react';

const getScale = (designWidth) => document.documentElement.clientWidth / designWidth;

/** Retorna o fator de escala para o layout de largura fixa do Figma caber na tela. */
export default function useStageScale(designWidth = 1512) {
  const [scale, setScale] = useState(() => getScale(designWidth));

  useEffect(() => {
    const onResize = () => setScale(getScale(designWidth));
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [designWidth]);

  return scale;
}
