/**
 * Perguntas do quiz.
 *
 * `style` = estilo que a resposta soma pontos (ids iguais aos de carouselItems.js):
 * moderno, cultural, elegante, casual, romantico, sportlife, alta-costura, alternativo, streetwear, retro
 * ATENÇÃO: o Figma não diz qual resposta vale qual estilo — os `style` abaixo são um palpite.
 * Ajuste como preferir.
 *
 * Perguntas com `imageFolder` usam as fotos de src/assets/quiz/<pasta> (01, 02, ... na ordem das opções).
 */

const pictures = (styles) => styles.map((style) => ({ style }));

export const quizQuestions = [
  {
    id: 'q1',
    title: 'Se você fosse sair agora, qual item essencial não pode faltar na sua bolsa?',
    imageFolder: 'q1',
    options: pictures(['moderno', 'sportlife', 'romantico', 'cultural', 'retro', 'elegante', 'alta-costura', 'casual', 'streetwear', 'alternativo']),
  },
  {
    id: 'q2',
    title: 'Qual seria o seu sábado perfeito?',
    imageFolder: 'q2',
    options: pictures(['streetwear', 'sportlife', 'romantico', 'cultural', 'retro', 'casual', 'elegante', 'alta-costura', 'alternativo', 'moderno']),
  },
  {
    id: 'q3',
    title: 'Qual é a viagem dos sonhos?',
    imageFolder: 'q3',
    options: pictures(['streetwear', 'sportlife', 'romantico', 'cultural', 'retro', 'casual', 'elegante', 'moderno', 'alta-costura', 'alternativo']),
  },
  {
    id: 'q4',
    title: 'Qual frase mais combina com você?',
    options: [
      { text: '"Uso o que é a minha cara, sem pedir licença."', style: 'alternativo' },
      { text: '"Conforto e performance sempre."', style: 'sportlife' },
      { text: '"Nasci na época errada."', style: 'retro' },
      { text: '"Quem não sabe de onde veio não sabe aonde vai."', style: 'cultural' },
      { text: '"Elegância é a única beleza que nunca desbota."', style: 'elegante' },
      { text: '"Padrão é entediante."', style: 'streetwear' },
      { text: '"Menos é mais."', style: 'moderno' },
      { text: '"Moda é arte que se veste."', style: 'alta-costura' },
      { text: '"Simples e confortável, sempre."', style: 'casual' },
      { text: '"A vida é mais bonita com delicadeza."', style: 'romantico' },
    ],
  },
  {
    id: 'q5',
    title: 'Qual paleta de cores é a sua cara?',
    imageFolder: 'q5',
    options: pictures(['streetwear', 'sportlife', 'romantico', 'cultural', 'retro', 'casual', 'elegante', 'moderno', 'alta-costura', 'alternativo']),
  },
  {
    id: 'q6',
    title: 'Quando você quer expressar sua personalidade, o que mais importa?',
    options: [
      { text: 'Mostrar minha autenticidade.', style: 'streetwear' },
      { text: 'Ser natural e não parecer que estou me esforçando demais.', style: 'casual' },
      { text: 'Transmitir energia e disposição.', style: 'sportlife' },
      { text: 'Passar uma imagem seguro(a) e sofisticado(a).', style: 'elegante' },
      { text: 'Demonstrar minha sensibilidade.', style: 'romantico' },
      { text: 'Mostrar que estou conectada com o que acontece atualmente.', style: 'moderno' },
      { text: 'Valorizar minha identidade e minhas referências.', style: 'cultural' },
      { text: 'Criar uma presença marcante e memorável.', style: 'alta-costura' },
      { text: 'Resgatar elementos que têm história.', style: 'retro' },
      { text: 'Mostrar que não preciso me encaixar em nenhuma categoria.', style: 'alternativo' },
    ],
  },
  {
    id: 'q7',
    title: 'O que mais desperta sua curiosidade?',
    options: [
      { text: 'Pessoas e lugares com uma identidade forte e diferente.', style: 'streetwear' },
      { text: 'As pequenas coisas interessantes que encontro no dia a dia.', style: 'casual' },
      { text: 'Novas experiências que envolvam movimento e aventura.', style: 'sportlife' },
      { text: 'Lugares, objetos e experiências que tenham qualidade e cuidado nos detalhes.', style: 'elegante' },
      { text: 'Histórias, sentimentos e relações entre as pessoas.', style: 'romantico' },
      { text: 'Novas tendências, estéticas e comportamentos que aparecem na internet.', style: 'moderno' },
      { text: 'Culturas, costumes e diferentes formas de viver.', style: 'cultural' },
      { text: 'Ideias que transformam o comum em algo extraordinário.', style: 'alta-costura' },
      { text: 'Como as pessoas viviam e se expressavam em outras épocas.', style: 'retro' },
      { text: 'Tudo aquilo que desafia padrões e faz as pessoas enxergarem algo de outra maneira.', style: 'alternativo' },
    ],
  },
  {
    id: 'q8',
    title: 'Quando algo não sai como você imaginava, o que você costuma fazer?',
    options: [
      { text: 'Improviso e tento encontrar uma solução do meu jeito.', style: 'streetwear' },
      { text: 'Aceito a mudança e vejo o que posso fazer com o que tenho naquele momento.', style: 'casual' },
      { text: 'Não paro por muito tempo; tento novamente e sigo em frente.', style: 'sportlife' },
      { text: 'Reorganizo tudo e procuro uma solução bem planejada.', style: 'elegante' },
      { text: 'Dou um tempo para entender o que estou sentindo antes de agir.', style: 'romantico' },
      { text: 'Pesquiso novas ideias e vejo como outras pessoas estão lidando com aquilo.', style: 'moderno' },
      { text: 'Penso no que posso aprender com a situação e nas experiências de outras pessoas.', style: 'cultural' },
      { text: 'Tento transformar o problema em uma oportunidade para criar algo diferente.', style: 'alta-costura' },
      { text: 'Procuro referências de como outras pessoas lidaram com algo parecido no passado.', style: 'retro' },
      { text: 'Questiono se realmente preciso seguir o caminho que estava planejando.', style: 'alternativo' },
    ],
  },
  {
    id: 'q9',
    title: 'Que tipo de música mais combina com a sua personalidade?',
    // No Figma esta tela tem só 7 opções de música (3 caixas repetem textos da pergunta 8) — deixei só as 7.
    options: [
      { text: 'Hip Hop ou Rap', style: 'streetwear' },
      { text: 'Gosta de tudo mais um pouco, depende do dia.', style: 'casual' },
      { text: 'Pop Trap ou Funk.', style: 'moderno' },
      { text: 'Bossa nova', style: 'elegante' },
      { text: 'Pop Romantico ou internacional.', style: 'romantico' },
      { text: 'MPB ou Samba', style: 'cultural' },
      { text: 'Eletronica ou Soul', style: 'alternativo' },
    ],
  },
];