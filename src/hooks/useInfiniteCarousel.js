import { useEffect } from 'react';

/**
 * Carrossel infinito controlado só pelo usuário (arrastar ou trackpad horizontal).
 * A trilha deve conter a lista de itens renderizada 2x (original + cópia).
 * `layoutKey`: mude-o quando o tamanho dos itens mudar (ex.: troca desktop/celular) para remedir.
 */
export default function useInfiniteCarousel(boxRef, trackRef, count, layoutKey) {
  useEffect(() => {
    const box = boxRef.current;
    const track = trackRef.current;
    if (!box || !track) return undefined;

    const loopWidth = track.children[count].offsetLeft - track.children[0].offsetLeft;
    // px de tela -> px da trilha (no desktop o palco está escalado; no celular a escala é 1)
    const k = () => track.offsetWidth / (track.getBoundingClientRect().width || track.offsetWidth);

    let pos = 0;
    let velocity = 0;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startPos = 0;
    let lastX = 0;
    let lastT = 0;
    let lastFrame = 0;
    let raf = 0;

    const draw = () => {
      pos = ((pos % loopWidth) + loopWidth) % loopWidth;
      track.style.transform = `translateX(${-pos}px)`;
    };

    const tick = (t) => {
      const dt = lastFrame ? Math.min((t - lastFrame) / 1000, 0.05) : 0;
      lastFrame = t;
      if (!dragging && Math.abs(velocity) > 1) {
        pos += velocity * dt;
        velocity *= Math.pow(0.04, dt); // inércia ao soltar
      } else if (!dragging) {
        velocity = 0;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const onDown = (e) => {
      dragging = true;
      moved = false;
      velocity = 0;
      startX = lastX = e.clientX;
      startPos = pos;
      lastT = performance.now();
    };
    const onMove = (e) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = (e.clientX - lastX) * k();
      pos = startPos - (e.clientX - startX) * k();
      if (now > lastT) velocity = 0.8 * velocity + 0.2 * (-dx / ((now - lastT) / 1000));
      lastX = e.clientX;
      lastT = now;
      if (Math.abs(e.clientX - startX) > 4) moved = true;
    };
    const onUp = () => { dragging = false; };
    const onWheel = (e) => {
      const dx = e.shiftKey ? e.deltaY : e.deltaX;
      if (Math.abs(dx) > Math.abs(e.deltaY) || e.shiftKey) {
        e.preventDefault();
        pos += dx * k();
      }
    };
    const onClick = (e) => {
      if (moved) { e.preventDefault(); moved = false; } // arrastar não abre o link
    };

    box.addEventListener('pointerdown', onDown);
    box.addEventListener('wheel', onWheel, { passive: false });
    box.addEventListener('click', onClick, true);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener('pointerdown', onDown);
      box.removeEventListener('wheel', onWheel);
      box.removeEventListener('click', onClick, true);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [boxRef, trackRef, count, layoutKey]);
}
