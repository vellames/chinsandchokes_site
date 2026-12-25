import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'O caminho da vitória: de um lutador do UFC a qualquer outro',
    description:
      'A venceu B, que venceu C: a menor corrente de vitórias entre dois lutadores do UFC. Matt Serra chega a Jon Jones em quatro.',
  },
  kicker: 'O caminho da vitória',
  title: 'Quem venceu quem venceu…',
  intro: 'Escolha dois nomes. A gente procura a menor corrente de vitórias de um até o outro.',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} venceu ${to}` : `${from} venceu ${to}, em ${steps} passos`,
    text: (steps, met) =>
      steps === 1
        ? 'Sem desvio: esta aconteceu de verdade.'
        : `Uma corrente de ${steps} vitórias, uma depois da outra.${met ? '' : ' Os dois nunca se enfrentaram neste site.'}`,
  },
  none: {
    title: (from, to) => `Não há caminho de ${from} até ${to}`,
    text: 'Seguimos cada vitória, e as vitórias de quem perdeu, e nunca chega lá.',
    reverse: 'Tentar no sentido contrário',
  },
  form: { from: 'De', to: 'Até', submit: 'Achar o caminho' },
  beat: 'venceu',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Mais caminhos estranhos',
    pair: (from, to) => `De ${from} a ${to}`,
    through: (names) => `Passando por ${names}`,
    steps: (steps) => `${steps} ${steps === 1 ? 'passo' : 'passos'}`,
    surprise: 'Me surpreenda',
  },
  note: 'É sempre o caminho mais curto, com os resultados oficiais das lutas deste site. Nem todo par tem um. É uma brincadeira: não diz nada sobre quem venceria.',
};
