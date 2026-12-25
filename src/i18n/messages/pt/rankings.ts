import type { Messages } from '..';

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Rankings do UFC pelo Elo: peso por peso e todas as categorias',
    description:
      'Quem é mesmo o melhor? Nossos próprios rankings do UFC, calculados com todos os resultados desde 1993: peso por peso e todas as categorias.',
  },
  empty: {
    title: 'Os rankings estão a caminho',
    text: 'As primeiras listas chegam aqui em breve.',
  },
  title: 'Rankings',
  intro: 'Aqui ninguém vota. Nossos números vêm só dos resultados: quem venceu quem, e como.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `Com as lutas até ${day}`,
  howEloWorks: 'Como funciona o nosso Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'Nesta página',
  poundForPound: {
    title: 'Peso por peso',
    text: 'Os melhores lutadores, seja qual for o peso. Homens e mulheres nunca se enfrentam, então cada grupo tem a sua lista.',
    /** The label of the two buttons that pick the list. */
    list: 'Lista',
    men: 'Masculino',
    women: 'Feminino',
    /** `name` is the list: "Peso por peso masculino". */
    seeAll: (fighters: number, name: string) => `Ver a lista toda (${fighters}): ${name}`,
  },
  divisions: {
    men: 'Categorias masculinas',
    women: 'Categorias femininas',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `O top ${top} de cada uma. Embaixo de cada nome está a posição no ranking do próprio UFC de ${day}, só como referência.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Mais rankings',
    leagues: { title: 'Além do UFC', note: 'Os melhores de PFL, KSW, Oktagon e Rizin.' },
    countries: {
      title: 'Por país',
      note: 'Quem tem os melhores lutadores, hoje e na história.',
    },
    teams: { title: 'Por equipe', note: 'As melhores academias no momento, e quem treina lá.' },
    eras: {
      title: 'Quem mandou em cada categoria',
      note: 'Nosso nº 1 no fim de cada ano, ao lado das lutas pelo cinturão.',
    },
    timeMachine: {
      title: 'O ranking em qualquer dia',
      note: 'Escolha um dia desde 1993 e veja quem estava no topo.',
    },
  },
  elo: {
    text: 'Venceu, o número sobe. Venceu alguém forte, sobe mais. O jeito de vencer também conta, assim como o tempo que você ficou sem lutar.',
    link: 'Ler a explicação completa',
  },
  list: {
    /** `name` is the list: "Peso-leve", "Peso por peso masculino". */
    metaTitle: (name: string) => `Ranking do ${name.toLowerCase()} do UFC pelo Elo`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `Nosso próprio ranking, só com resultados: ${names.join(', ')} e mais ${more}.`,
    all: 'Todos os rankings',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `${fighters} lutadores, ordenados pelo nosso Elo. Com as lutas até ${day}. <link>Como funciona</link>`,
    /** The label of the links to every other list. */
    lists: 'Rankings',
    official: (day: string) =>
      `O ranking do UFC é o que o UFC publicou em ${day}. Mostramos como referência; ele não muda os nossos números.`,
  },
};
