/**
 * Faixa de fotos que rola sozinha na horizontal (Figma: "Carrossel mini", páginas de História).
 * A lista é renderizada 2x para o loop não ter emenda; a cópia fica oculta para leitores de tela.
 */
export default function PhotoStrip({ images, label = 'Fotos' }) {
  const loop = [...images, ...images];
  return (
    <div className="strip" role="group" aria-label={label}>
      <div className="strip__track" style={{ animationDuration: `${images.length * 7}s` }}>
        {loop.map((src, i) => {
          const isCopy = i >= images.length;
          return (
            <img
              key={i}
              src={src}
              alt={isCopy ? '' : `${label}: foto ${i + 1} de ${images.length}`}
              aria-hidden={isCopy || undefined}
              loading="lazy"
              draggable={false}
            />
          );
        })}
      </div>
    </div>
  );
}
