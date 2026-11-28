import { moderno } from './pages/moderno';
import { cultural } from './pages/cultural';
import { elegante } from './pages/elegante';
import { casual } from './pages/casual';
import { retro } from './pages/retro';
import { romantico } from './pages/romantico';
import { altaCostura } from './pages/alta-costura';
import { sportlife } from './pages/sportlife';
import { streetwear } from './pages/streetwear';
import { alternativo } from './pages/alternativo';

/**
 * Páginas de estilo, na ordem do menu "ESTILOS" do Figma.
 * Os ids são os mesmos de carouselItems.js e styleResults.js (rota: /estilos/:id).
 */
export const stylePages = [
  { id: 'moderno', label: 'Moderno', blocks: moderno },
  { id: 'cultural', label: 'Cultural', blocks: cultural },
  { id: 'elegante', label: 'Elegante', blocks: elegante },
  { id: 'casual', label: 'Casual', blocks: casual },
  { id: 'retro', label: 'Retrô', blocks: retro },
  { id: 'romantico', label: 'Romântico', blocks: romantico },
  { id: 'alta-costura', label: 'Alta Costura', blocks: altaCostura },
  { id: 'sportlife', label: 'Sportlife', blocks: sportlife },
  { id: 'streetwear', label: 'Streetwear', blocks: streetwear },
  { id: 'alternativo', label: 'Alternativo', blocks: alternativo },
];
