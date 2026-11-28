import { useLayoutEffect, useRef, useState } from 'react';
import useStageScale from '../../hooks/useStageScale';
import useCompact from '../../hooks/useCompact';

// Largura do frame no Figma. A altura muda de página para página.
const DESIGN_WIDTH = 1512;

/**
 * Desktop: palco de largura fixa (1512px) escalado para caber na tela.
 * `height`: altura fixa em px do Figma; sem ela, o palco cresce com o conteúdo.
 * Tablet/celular (useCompact): sem escala; os componentes usam layout fluido (ver os @media dos CSS).
 */
export default function Stage({ height, children }) {
  const scale = useStageScale(DESIGN_WIDTH);
  const compact = useCompact();
  const stageRef = useRef(null);
  const [autoHeight, setAutoHeight] = useState(0);

  useLayoutEffect(() => {
    if (compact || height != null) return undefined;
    const el = stageRef.current;
    const measure = () => setAutoHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [height, compact]);

  const h = height ?? autoHeight;

  // A mesma árvore nos dois modos, para os filhos não serem recriados ao cruzar o breakpoint.
  return (
    <div className={compact ? 'wrap wrap--fluid' : 'wrap'} style={compact ? undefined : { height: h * scale }}>
      <div
        ref={stageRef}
        className={compact ? 'stage stage--fluid' : 'stage'}
        style={compact ? undefined : { width: DESIGN_WIDTH, height: height ?? undefined, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
