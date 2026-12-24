import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — página inicial`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Vídeo',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `Desenho de ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'V', label: 'Vitória' },
    loss: { letter: 'D', label: 'Derrota' },
    draw: { letter: 'E', label: 'Empate' },
    no_contest: { letter: 'SR', label: 'Sem resultado' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `Últimas ${count}`,
    /** The same list for a screen reader. */
    label: (count: number) => `Últimas ${count} lutas, da mais recente à mais antiga`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `Vitória sobre ${opponent}`,
      loss: (opponent: string) => `Derrota para ${opponent}`,
      draw: (opponent: string) => `Empate com ${opponent}`,
      no_contest: (opponent: string) => `Sem resultado contra ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes} min de leitura`,
  },
  pagination: {
    label: 'Paginação',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Mais recentes',
    older: 'Mais antigas',
    pageOf: (page: number, pageCount: number) => `Página ${page} de ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Nesta página',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Buscar lutador',
    submit: 'Buscar',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Carregando',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `Chance de ${name}, pelo nosso Elo`,
    chanceValue: (percent: number) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Quanto o resultado conta',
    weightValue: (weight: number) => `${weight} de 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> para </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Tracejado: mais de dois anos sem uma luta que conte para o nosso Elo.',
  },
  fightTeams: {
    unknown: 'Não sabemos a equipe na época',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Equipe na época: ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'entrou' : 'saiu'} naquele ano)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count: number) =>
      count === 1
        ? 'Desenho feito com IA a partir de uma foto.'
        : 'Desenhos feitos com IA a partir de fotos.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, de ${from} a ${to}: o nosso nº 1 de cada ano, com as eras marcadas${
        titles ? ', e se o nº 1 também tinha vencido a última luta pelo cinturão' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) => `Uma era: nosso nº 1 por ${years} anos seguidos ou mais`,
      other: 'Nosso nº 1 por 1 ou 2 anos',
      sameTitle: 'O nº 1 também tinha vencido a última luta pelo cinturão',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Outra pessoa tinha vencido',
      noTitle: 'Ainda sem luta pelo cinturão',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Últimas',
    sections: 'Seções de notícias',
    stories: 'Matérias',
    empty: {
      title: 'Nada por aqui ainda',
      text: 'As matérias novas chegam aqui assim que são publicadas.',
    },
  },
};
