import moderno from '../assets/images/carousel/moderno.jpg';
import cultural from '../assets/images/carousel/cultural.jpg';
import elegante from '../assets/images/carousel/elegante.jpg';
import casual from '../assets/images/carousel/casual.jpg';
import romantico from '../assets/images/carousel/romantico.jpg';
import sportlife from '../assets/images/carousel/sportlife.jpg';
import altaCostura from '../assets/images/carousel/alta-costura.jpg';
import alternativo from '../assets/images/carousel/alternativo.jpg';
import streetwear from '../assets/images/carousel/streetwear.jpg';
import retro from '../assets/images/carousel/retro.jpg';

/** Altura de cada painel e centro vertical (px do Figma). */
export const PANEL_HEIGHT = 560;

/**
 * Meia-altura [esquerda, direita] de cada formato de painel, medida na referência.
 * O padrão se repete de 4 em 4 painéis, o que mantém o efeito contínuo no loop.
 */
const SHAPES = [
  [281, 269], // mais alto à esquerda (Moderno)
  [265, 261], // levemente mais alto à esquerda
  [261, 263], // quase reto
  [266, 278], // mais alto à direita (Casual)
];

const toPolygon = ([hl, hr]) => {
  const c = PANEL_HEIGHT / 2;
  const f = (v) => `${((v / PANEL_HEIGHT) * 100).toFixed(2)}%`;
  return `polygon(0% ${f(c - hl)}, 100% ${f(c - hr)}, 100% ${f(c + hr)}, 0% ${f(c + hl)})`;
};

const ITEMS = [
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

export const carouselItems = ITEMS.map((item, i) => ({
  ...item,
  clipPath: toPolygon(SHAPES[i % SHAPES.length]),
}));
