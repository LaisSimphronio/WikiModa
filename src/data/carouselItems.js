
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

/** Tamanho fixo da caixa de cada painel (px do Figma). */
export const PANEL_HEIGHT = 566;
export const PANEL_WIDTH = 348;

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

// O nome de cada estilo está gravado dentro da foto, em alturas um pouco diferentes.
// `size` é o tamanho real do arquivo e `labelY` a altura do centro do nome (0 = topo, 1 = base),
// medidos nas imagens. Com isso cada foto é encaixada no painel de modo que todos os nomes
// fiquem na mesma linha (ver `photoBox`).
export const carouselItems = [
  { id: 'moderno', label: 'Moderno/Internet', image: moderno, size: [317, 619], labelY: 0.543 },
  { id: 'cultural', label: 'Tradicional/Cultural', image: cultural, size: [358, 617], labelY: 0.541 },
  { id: 'elegante', label: 'Elegante', image: elegante, size: [349, 619], labelY: 0.498 },
  { id: 'casual', label: 'Casual', image: casual, size: [356, 622], labelY: 0.525 },
  { id: 'romantico', label: 'Romântico', image: romantico, size: [348, 618], labelY: 0.492 },
  { id: 'sportlife', label: 'Sportlife', image: sportlife, size: [349, 619], labelY: 0.506 },
  { id: 'alta-costura', label: 'Alta-costura', image: altaCostura, size: [413, 619], labelY: 0.494 },
  { id: 'alternativo', label: 'Alternativo', image: alternativo, size: [464, 628], labelY: 0.497 },
  { id: 'streetwear', label: 'Streetwear', image: streetwear, size: [337, 619], labelY: 0.498 },
  { id: 'retro', label: 'Retrô', image: retro, size: [374, 664], labelY: 0.494 },
];

/**
 * Posição/tamanho da foto dentro do painel para o nome ficar no centro vertical do painel,
 * cobrindo o painel inteiro (como object-fit: cover).
 */
export const photoBox = ({ size: [w, h], labelY }, panelW = PANEL_WIDTH, panelH = PANEL_HEIGHT) => {
  const scale = Math.max(
    panelW / w,
    panelH / h,
    panelH / (2 * Math.min(labelY, 1 - labelY) * h),
  );
  const width = w * scale;
  const height = h * scale;
  return {
    width,
    height,
    left: (panelW - width) / 2,
    top: panelH / 2 - labelY * height,
  };
};

/** Tamanho do painel no celular/tablet (mesma proporção do desktop). */
export const COMPACT_PANEL = { width: 220, height: Math.round((220 * PANEL_HEIGHT) / PANEL_WIDTH) };