import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { carouselItems, photoBox, COMPACT_PANEL, PANEL_HEIGHT, PANEL_WIDTH } from '../../data/carouselItems';
import useInfiniteCarousel from '../../hooks/useInfiniteCarousel';
import useCompact from '../../hooks/useCompact';
import './StyleCarousel.css';

export default function StyleCarousel() {
  const boxRef = useRef(null);
  const trackRef = useRef(null);
  const navigate = useNavigate();
  const compact = useCompact();
  const [panelW, panelH] = compact ? [COMPACT_PANEL.width, COMPACT_PANEL.height] : [PANEL_WIDTH, PANEL_HEIGHT];
  useInfiniteCarousel(boxRef, trackRef, carouselItems.length, compact);

  // A lista é renderizada 2x para o loop não ter emenda; a cópia fica oculta para leitores de tela.
  const loop = [...carouselItems, ...carouselItems];

  return (
    <div className="carousel" ref={boxRef}>
      <div className="carousel__track" ref={trackRef}>
        {loop.map((item, i) => {
          const isCopy = i >= carouselItems.length;
          return (
            <a
              key={`${item.id}-${isCopy ? 'b' : 'a'}`}
              className="carousel__item"
              href={`/estilos/${item.id}`}
              onClick={(e) => {
                // Sem recarregar a página; um arrasto do carrossel não conta como clique.
                if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                navigate(`/estilos/${item.id}`);
              }}
              aria-hidden={isCopy || undefined}
              tabIndex={isCopy ? -1 : undefined}
              style={{ width: panelW, height: panelH }}
            >
              {item.fill && <img className="carousel__fill" src={item.image} alt="" aria-hidden="true" draggable={false} />}
              <img src={item.image} alt={item.label} draggable={false} style={photoBox(item, panelW, panelH)} />
            </a>
          );
        })}
      </div>
    </div>
  );
}