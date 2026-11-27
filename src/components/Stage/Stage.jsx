import useStageScale from '../../hooks/useStageScale';

// Largura do frame no Figma. A altura muda de página para página.
const DESIGN_WIDTH = 1512;

/** Palco de largura fixa (1512px) escalado para caber na tela. */
export default function Stage({ height, children }) {
  const scale = useStageScale(DESIGN_WIDTH);

  return (
    <div className="wrap" style={{ height: height * scale }}>
      <div
        className="stage"
        style={{ width: DESIGN_WIDTH, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}