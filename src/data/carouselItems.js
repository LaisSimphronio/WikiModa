
import moderno from '../assets/images/carousel/moderno.jpg';
import cultural from '../assets/images/carousel/cultural.jpg';
import elegante from '../assets/images/carousel/elegante.jpg';
import casual from '../assets/images/carousel/casual.png';
import romantico from '../assets/images/carousel/romantico.jpg';
import sportlife from '../assets/images/carousel/sportlife.jpg';
import altaCostura from '../assets/images/carousel/alta-costura.jpg';
import alternativo from '../assets/images/carousel/alternativo.png';
import streetwear from '../assets/images/carousel/streetwear.jpg';
import retro from '../assets/images/carousel/retro.png';

/** Altura da caixa de cada painel (px do Figma). */
export const PANEL_HEIGHT = 566;

// Formato FIXO na tela: o centro é mais baixo e as bordas mais altas.
// As fotos passam por esse "molde", então cada uma muda de forma ao rolar e a curva nunca quebra.
const STAGE_WIDTH = 1512;
const MIN_HEIGHT = 511;   // altura no centro da tela
const EDGE_EXTRA = 42;    // quanto a altura aumenta nas bordas da tela
const STEPS = 14;         // pontos por borda: mais pontos = curva mais suave

const heightAt = (x) => {
  const d = (x - STAGE_WIDTH / 2) / (STAGE_WIDTH / 2);
  return MIN_HEIGHT + EDGE_EXTRA * d * d;
};

/** clip-path de um painel cujo lado esquerdo está em `screenX` (px do Figma) e tem `width` de largura. */
export const clipPathAt = (screenX, width) => {
  const c = PANEL_HEIGHT / 2;
  const pct = (v) => `${((v / PANEL_HEIGHT) * 100).toFixed(2)}%`;
  const top = [];
  const bottom = [];
  for (let i = 0; i <= STEPS; i += 1) {
    const t = i / STEPS;
    const h = heightAt(screenX + t * width);
    top.push(`${(t * 100).toFixed(2)}% ${pct(c - h / 2)}`);
    bottom.unshift(`${(t * 100).toFixed(2)}% ${pct(c + h / 2)}`);
  }
  return `polygon(${[...top, ...bottom].join(', ')})`;
};

export const carouselItems = [
  { id: 'moderno', label: 'Moderno/Internet', image: moderno, width: 316.688 },
  { id: 'cultural', label: 'Tradicional/Cultural', image: cultural, width: 357.708 },
  { id: 'elegante', label: 'Elegante', image: elegante, width: 348.149 },
  { id: 'casual', label: 'Casual', image: casual, width: 356 },
  { id: 'romantico', label: 'Romântico', image: romantico, width: 347.313 },
  { id: 'sportlife', label: 'Sportlife', image: sportlife, width: 347.395 },
  { id: 'alta-costura', label: 'Alta-costura', image: altaCostura, width: 412.035 },
  { id: 'alternativo', label: 'Alternativo', image: alternativo, width: 348.149 },
  { id: 'streetwear', label: 'Streetwear', image: streetwear, width: 336.279 },
  { id: 'retro', label: 'Retrô', image: retro, width: 456.833 },
];