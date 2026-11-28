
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

// O nome de cada estilo está gravado dentro da foto, em posições um pouco diferentes.
// Medidas feitas nas imagens:
//   size   = tamanho real do arquivo
//   labelY = altura do centro do nome (0 = topo, 1 = base)
//   labelX = centro horizontal do nome (padrão 0.5)
//   fill   = true para fotos de fundo liso: não precisam cobrir a largura do painel; as sobras
//            laterais mostram a própria foto desfocada (evita ampliar demais e cortar a cabeça)
// Com isso cada foto é encaixada para todos os nomes ficarem na mesma linha (ver `photoBox`).
export const carouselItems = [
  { id: 'moderno', label: 'Moderno/Internet', image: moderno, size: [313, 619], labelY: 0.543, fill: true },
  { id: 'cultural', label: 'Tradicional/Cultural', image: cultural, size: [358, 617], labelY: 0.541, labelX: 0.473 },
  { id: 'elegante', label: 'Elegante', image: elegante, size: [349, 619], labelY: 0.498, labelX: 0.521 },
  { id: 'casual', label: 'Casual', image: casual, size: [356, 622], labelY: 0.525 },
  { id: 'romantico', label: 'Romântico', image: romantico, size: [348, 618], labelY: 0.492, labelX: 0.506 },
  { id: 'sportlife', label: 'Sportlife', image: sportlife, size: [349, 619], labelY: 0.506, labelX: 0.496 },
  { id: 'alta-costura', label: 'Alta-costura', image: altaCostura, size: [413, 619], labelY: 0.494 },
  { id: 'alternativo', label: 'Alternativo', image: alternativo, size: [464, 628], labelY: 0.497, labelX: 0.475 },
  { id: 'streetwear', label: 'Streetwear', image: streetwear, size: [337, 619], labelY: 0.498, labelX: 0.496 },
  { id: 'retro', label: 'Retrô', image: retro, size: [374, 664], labelY: 0.494, labelX: 0.568 },
];

/** Menor escala em que a foto cobre o painel (só a altura, se ela tiver `fill`). */
const baseScale = ({ size: [w, h], fill }, panelW, panelH) =>
  fill ? panelH / h : Math.max(panelW / w, panelH / h);

/**
 * Altura (no painel) da linha onde todos os nomes ficam alinhados: a mais baixa entre as fotos
 * encaixadas sem corte no topo. Assim nenhuma foto perde a parte de cima (rostos).
 */
const labelLine = (panelW, panelH) =>
  Math.max(...carouselItems.map((item) => item.labelY * item.size[1] * baseScale(item, panelW, panelH)));

/**
 * Posição/tamanho da foto dentro do painel: presa pelo topo, ampliada o necessário para o nome
 * cair na linha comum e centralizada pelo nome (sem deixar sobras, exceto fotos com `fill`).
 */
export const photoBox = (item, panelW = PANEL_WIDTH, panelH = PANEL_HEIGHT) => {
  const { size: [w, h], labelY, labelX = 0.5 } = item;
  const line = labelLine(panelW, panelH);
  const scale = Math.max(baseScale(item, panelW, panelH), line / (labelY * h));
  const width = w * scale;
  const height = h * scale;
  const centered = panelW / 2 - labelX * width;
  const left = width >= panelW ? Math.min(0, Math.max(panelW - width, centered)) : (panelW - width) / 2;
  return { width, height, left, top: line - labelY * height }; // top = 0: o topo nunca é cortado
};

/** Tamanho do painel no celular/tablet (mesma proporção do desktop). */
export const COMPACT_PANEL = { width: 220, height: Math.round((220 * PANEL_HEIGHT) / PANEL_WIDTH) };