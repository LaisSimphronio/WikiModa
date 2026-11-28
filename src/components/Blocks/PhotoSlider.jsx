import { useEffect, useState } from 'react';

const INTERVAL = 5000;
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Carrossel de fotos das páginas de estilo (Figma: "Carrossel", 712×800, uma foto por vez). */
export default function PhotoSlider({ images, label = 'Fotos' }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = images.length;
  const go = (i) => setIndex((i + count) % count);

  useEffect(() => {
    if (paused || count < 2 || prefersReducedMotion()) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, count]);

  return (
    <section
      className="slider"
      aria-roledescription="carrossel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="slider__viewport">
        <div className="slider__track" style={{ transform: `translateX(${-index * 100}%)` }}>
          {images.map((src, i) => (
            // A foto aparece inteira; a mesma foto desfocada preenche as sobras do quadro.
            <div key={i} className="slider__slide" aria-hidden={i !== index || undefined}>
              <img className="slider__backdrop" src={src} alt="" aria-hidden="true" loading={i === 0 ? 'eager' : 'lazy'} draggable={false} />
              <img
                className="slider__photo"
                src={src}
                alt={`${label}: foto ${i + 1} de ${count}`}
                loading={i === 0 ? 'eager' : 'lazy'}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      {count > 1 && (
        <>
          <button type="button" className="slider__arrow slider__arrow--prev" onClick={() => go(index - 1)} aria-label="Foto anterior">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" /></svg>
          </button>
          <button type="button" className="slider__arrow slider__arrow--next" onClick={() => go(index + 1)} aria-label="Próxima foto">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" /></svg>
          </button>
          <div className="slider__dots">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className="slider__dot"
                aria-label={`Ir para a foto ${i + 1}`}
                aria-current={i === index || undefined}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
