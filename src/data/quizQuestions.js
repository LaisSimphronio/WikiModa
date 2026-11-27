/**
 * Perguntas do quiz, com as posições (x, y, w, h) em px do Figma.
 *
 * `style` = estilo que a resposta soma pontos (ids iguais aos de carouselItems.js):
 * moderno, cultural, elegante, casual, romantico, sportlife, alta-costura, alternativo, streetwear, retro
 * ATENÇÃO: o Figma não diz qual resposta vale qual estilo — os `style` abaixo são um palpite.
 * Ajuste como preferir.
 */

// Perguntas com fotos: 10 imagens em ordem de leitura (esquerda → direita, de cima para baixo)
const IMG_W = 376.874;
const IMG_H = 354;

const grid = (positions, styles) =>
  positions.map(([x, y, w = IMG_W, h = IMG_H], i) => ({ x, y, w, h, style: styles[i] }));

export const quizQuestions = [
  {
    id: 'q1',
    title: '1. Se você fosse sair agora, qual item essencial não pode faltar na sua bolsa?',
    height: 2160,
    imageFolder: 'q1',
    options: grid(
      [[123, 378], [589, 378], [1035, 378], [123, 827], [589, 827], [1035, 827], [123, 1265], [598, 1265], [1035, 1265], [123, 1687]],
      ['moderno', 'sportlife', 'romantico', 'cultural', 'retro', 'elegante', 'alta-costura', 'casual', 'streetwear', 'alternativo']
    ),
  },
  {
    id: 'q2',
    title: '2. Qual seria o seu sábado perfeito?',
    height: 2080,
    imageFolder: 'q2',
    options: grid(
      [[108, 300], [582, 300], [1056, 300], [108, 763], [582, 763], [1063, 763], [108, 1210], [586, 1210], [1063, 1200], [108, 1626]],
      ['streetwear', 'sportlife', 'romantico', 'cultural', 'retro', 'casual', 'elegante', 'alta-costura', 'alternativo', 'moderno']
    ),
  },
  {
    id: 'q3',
    title: '3. Qual é a viagem dos sonhos?',
    height: 2080,
    imageFolder: 'q3',
    options: grid(
      [[108, 300], [582, 300], [1056, 300], [108, 763], [582, 763], [1056, 763], [108, 1210], [582, 1210], [1056, 1210], [108, 1626]],
      ['streetwear', 'sportlife', 'romantico', 'cultural', 'retro', 'casual', 'elegante', 'moderno', 'alta-costura', 'alternativo']
    ),
  },
  {
    id: 'q4',
    title: '4.Qual frase mais combina com você?',
    height: 1047,
    options: [
      { x: 304, y: 244, text: '"Uso o que é a minha cara,\nsem pedir licença."', style: 'alternativo' },
      { x: 774, y: 244, w: 435, text: '"Conforto e performance\nsempre."', style: 'sportlife' },
      { x: 304, y: 393, w: 435, h: 121, text: '"Nasci na época errada."', style: 'retro' },
      { x: 774, y: 393, w: 435, text: '"Quem não sabe de onde\nveio não sabe aonde vai."', style: 'cultural' },
      { x: 304, y: 542, w: 435, text: '"Elegância é a única beleza\nque nunca desbota."', style: 'elegante' },
      { x: 774, y: 541, w: 435, h: 121, text: '"Padrão é entediante."', style: 'streetwear' },
      { x: 304, y: 692, w: 435, h: 121, text: '"Menos é mais."', style: 'moderno' },
      { x: 774, y: 689, w: 435, h: 121, text: '"Moda é arte que se veste."', style: 'alta-costura' },
      { x: 304, y: 842, w: 432, text: '"Simples e confortável,\nsempre."', style: 'casual' },
      { x: 774, y: 837, text: '"A vida é mais bonita com\ndelicadeza."', style: 'romantico' },
    ],
  },
  {
    id: 'q5',
    title: '5. Qual paleta de cores é a sua cara?',
    height: 2080,
    imageFolder: 'q5',
    options: grid(
      [[97, 300], [582, 313, 377, 329], [1056, 313, 377, 329], [108, 763], [582, 763], [1056, 763], [108, 1210], [582, 1210], [1056, 1210], [108, 1626]],
      ['streetwear', 'sportlife', 'romantico', 'cultural', 'retro', 'casual', 'elegante', 'moderno', 'alta-costura', 'alternativo']
    ),
  },
  {
    id: 'q6',
    title: '6. Quando você quer expressar sua personalidade, o que mais importa?',
    height: 1290,
    options: [
      { x: 254, y: 398, h: 121, text: 'Mostrar minha autenticidade.', style: 'streetwear' },
      { x: 774, y: 397, w: 435, text: 'Ser natural e não parecer que\nestou me esforçando demais.', style: 'casual' },
      { x: 254, y: 547, w: 485, h: 121, text: 'Transmitir energia e disposição.', style: 'sportlife' },
      { x: 774, y: 547, w: 435, text: 'Passar uma imagem seguro(a) e\nsofisticado(a).', style: 'elegante' },
      { x: 254, y: 696, w: 485, h: 120, text: 'Demonstrar minha sensibilidade.', style: 'romantico' },
      { x: 774, y: 695, w: 435, h: 121, text: 'Mostrar que estou conectada\ncom o que acontece\natualmente.', style: 'moderno' },
      { x: 254, y: 846, w: 485, h: 121, text: 'Valorizar minha identidade e\nminhas referências.', style: 'cultural' },
      { x: 774, y: 843, w: 435, h: 121, text: 'Criar uma presença marcante\ne memorável.', style: 'alta-costura' },
      { x: 254, y: 1003, w: 485, text: 'Resgatar elementos que\ntêm história.', style: 'retro' },
      { x: 774, y: 995, w: 435, h: 138, text: 'Mostrar que não preciso me\nencaixar em nenhuma\ncategoria.', style: 'alternativo' },
    ],
  },
  {
    id: 'q7',
    title: '7. O que mais desperta sua curiosidade?',
    height: 1290,
    options: [
      { x: 254, y: 387, w: 485, h: 144, text: 'Pessoas e lugares com uma\nidentidade forte e diferente.', style: 'streetwear' },
      { x: 774, y: 387, w: 499, h: 144, text: 'As pequenas coisas interessantes\nque encontro no dia a dia.', style: 'casual' },
      { x: 254, y: 547, w: 485, h: 131, text: 'Novas experiências que envolvam\nmovimento e aventura.', style: 'sportlife' },
      { x: 774, y: 550, w: 499, h: 127, text: 'Lugares, objetos e experiências que\ntenham qualidade e cuidado\nnos detalhes.', style: 'elegante' },
      { x: 254, y: 696, w: 485, h: 120, text: 'Histórias, sentimentos e relações\nentre as pessoas.', style: 'romantico' },
      { x: 774, y: 696, w: 499, h: 120, text: 'Novas tendências, estéticas e\ncomportamentos que aparecem\nna internet.', style: 'moderno' },
      { x: 254, y: 846, w: 485, h: 118, text: 'Culturas, costumes e diferentes\nformas de viver.', style: 'cultural' },
      { x: 774, y: 843, w: 499, h: 121, text: 'Ideias que transformam o comum\nem algo extraordinário.', style: 'alta-costura' },
      { x: 254, y: 1003, w: 485, h: 138, text: 'Como as pessoas viviam e se\nexpressavam em outras épocas.', style: 'retro' },
      { x: 772, y: 1003, w: 501, h: 138, text: 'Tudo aquilo que desafia padrões\ne faz as pessoas enxergarem algo\nde outra maneira.', style: 'alternativo' },
    ],
  },
  {
    id: 'q8',
    title: '8. Quando algo não sai como você imaginava, o que você costuma fazer?',
    height: 1290,
    options: [
      { x: 225, y: 384, w: 514, h: 144, text: 'Improviso e tento encontrar uma\nsolução do meu jeito.', style: 'streetwear' },
      { x: 774, y: 384, w: 560, h: 144, text: 'Aceito a mudança e vejo o que\nposso fazer com o que tenho\nnaquele momento.', style: 'casual' },
      { x: 225, y: 551, w: 514, h: 131, text: 'Não paro por muito tempo;\ntento novamente e sigo em frente.', style: 'sportlife' },
      { x: 774, y: 550, w: 560, h: 127, text: 'Reorganizo tudo e procuro\numa solução bem planejada.', style: 'elegante' },
      { x: 225, y: 700, w: 514, h: 120, text: 'Dou um tempo para entender\no que estou sentindo antes de agir.', style: 'romantico' },
      { x: 774, y: 696, w: 560, h: 120, text: 'Pesquiso novas ideias e vejo como\noutras pessoas estão lidando\ncom aquilo.', style: 'moderno' },
      { x: 225, y: 843, w: 514, h: 141, text: 'Penso no que posso aprender com\na situação e nas experiências\nde outras pessoas.', style: 'cultural' },
      { x: 774, y: 843, w: 560, h: 141, text: 'Tento transformar o problema em uma\noportunidade para criar algo diferente.', style: 'alta-costura' },
      { x: 225, y: 1003, w: 514, h: 138, text: 'Procuro referências de como outras\npessoas lidaram com algo parecido\nno passado.', style: 'retro' },
      { x: 772, y: 1003, w: 562, h: 138, text: 'Questiono se realmente preciso seguir\no caminho que estava planejando.', style: 'alternativo' },
    ],
  },
  {
    id: 'q9',
    title: '9. Que tipo de música mais combina com a sua personalidade?',
    height: 1290,
    // No Figma esta tela tem só 7 opções de música (3 caixas repetem textos da pergunta 8) — deixei só as 7.
    options: [
      { x: 225, y: 384, w: 514, h: 144, text: 'Hip Hop ou Rap', style: 'streetwear' },
      { x: 774, y: 384, w: 560, h: 144, text: 'Gosta de tudo mais um pouco,\ndepende do dia.', style: 'casual' },
      { x: 225, y: 551, w: 514, h: 131, text: 'Pop Trap ou Funk.', style: 'moderno' },
      { x: 774, y: 550, w: 560, h: 127, text: 'Bossa nova', style: 'elegante' },
      { x: 225, y: 700, w: 514, h: 120, text: 'Pop Romantico ou internacional.', style: 'romantico' },
      { x: 225, y: 843, w: 514, h: 141, text: 'MPB ou Samba', style: 'cultural' },
      { x: 225, y: 1003, w: 514, h: 138, text: 'Eletronica ou Soul', style: 'alternativo' },
    ],
  },
];