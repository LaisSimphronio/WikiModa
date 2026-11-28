import scroll from '../assets/images/icons/scroll.png';
import coat from '../assets/images/icons/coat.png';
import sew from '../assets/images/icons/sew.png';
import clothes from '../assets/images/icons/clothes.png';

export const timeline = [
  {
    id: 'antiguidade',
    section: 'moda-na-antiguidade-e-idade-media', // âncora na página /historia
    left: 86,
    width: 252,
    first: true,
    period: 'a.C - XV',
    icon: scroll,
    iconSize: [59.4, 49.5],
    title: 'Antiguidade e\nIdade Média',
    text: 'Evolução da moda e\nvestuário nas antigas\nsociedades.',
  },
  {
    id: 'renascimento',
    section: 'renascimento', // âncora na página /historia
    left: 439.77,
    width: 268.457,
    period: 'XIV - XVI',
    icon: coat,
    iconSize: [70.31, 70.31],
    title: 'Renascimento',
    text: 'Vestir-se bem era\nmais do que estética:\nera poder.',
  },
  {
    id: 'revolucao',
    section: 'seculo-xix-revolucao-industrial', // âncora na página /historia
    left: 801.87,
    width: 265.261,
    period: 'XVIII - XIX',
    icon: sew,
    iconSize: [70.31, 70.31],
    title: 'Revolução Industrial',
    nowrapTitle: true,
    text: 'Produção em massa\ne nascimento da moda moderna.',
  },
  {
    id: 'seculo-xxi',
    section: '1990-a-2000', // âncora na página /historia
    left: 1160.87,
    width: 265.261,
    period: '2000 - Hoje',
    icon: clothes,
    iconSize: [60.807, 61.136],
    title: 'Século XXI',
    text: 'Globalização, diversidade\ne novas formas\nde expressão.',
  },
];

/** Setas entre os cards (posição em px do Figma). */
export const arrows = [
  { left: 373, top: 2139.6 },
  { left: 735, top: 2138.6 },
  { left: 1094, top: 2138.6 },
];