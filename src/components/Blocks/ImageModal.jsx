import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

/**
 * Mostra uma foto ampliada por cima da página. Fecha com Esc, no X ou clicando fora da foto.
 * Vai direto para o <body> (portal) porque o palco do desktop é escalado e quebraria o position: fixed.
 */
export default function ImageModal({ src, alt, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') { e.preventDefault(); closeRef.current?.focus(); } // único controle do modal
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="image-modal" role="dialog" aria-modal="true" aria-label={alt || 'Foto ampliada'} onClick={onClose}>
      <button ref={closeRef} type="button" className="image-modal__close" onClick={onClose} aria-label="Fechar">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
      </button>
      <img className="image-modal__img" src={src} alt={alt} onClick={(e) => e.stopPropagation()} />
    </div>,
    document.body
  );
}
