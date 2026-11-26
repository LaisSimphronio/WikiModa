import { useRef } from 'react';
import { carouselItems, PANEL_HEIGHT } from '../../data/carouselItems';
import useInfiniteCarousel from '../../hooks/useInfiniteCarousel';
import './StyleCarousel.css';

export default function StyleCarousel() {
  const boxRef = useRef(null);
  const trackRef = useRef(null);
  useInfiniteCarousel(boxRef, trackRef, carouselItems.length);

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
              href={`#${item.id}`}
              aria-hidden={isCopy || undefined}
              tabIndex={isCopy ? -1 : undefined}
              style={{ width: item.width, height: PANEL_HEIGHT, clipPath: item.clipPath }}
            >
              <img src={item.image} alt={item.label} draggable={false} />
            </a>
          );
        })}
      </div>
    </div>
  );
}