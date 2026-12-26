import { plural } from '@/core/format';
import type { Messages } from '..';

/** The number a Czech reader says first: 23 starts with "dvacet", 3 129 with "tři". */
const head = (n: number): number =>
  n >= 2000
    ? head(Math.floor(n / 1000))
    : n >= 1000
      ? 0
      : n >= 100
        ? Math.floor(n / 100) * 100
        : n >= 20
          ? Math.floor(n / 10) * 10
          : n;

/** "z 5", but "ze 3", "ze 7", "ze 100": "ze" before s-, š- and a cluster (dvou, tří, čtyř, sta). */
const from = (n: number) =>
  `${[2, 3, 4, 6, 7, 13, 14, 16, 17, 30, 40, 60, 70, 100, 200, 300, 400, 600, 700].includes(head(n)) ? 'ze' : 'z'} ${n}`;

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName) => `${siteName} — úvodní strana`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Video',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name) => `Kresba: ${name}`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'V', label: 'Výhra' },
    loss: { letter: 'P', label: 'Prohra' },
    draw: { letter: 'R', label: 'Remíza' },
    no_contest: { letter: 'NC', label: 'Bez výsledku' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count) => `Posl. ${count}`,
    /** The same list for a screen reader. */
    label: (count) =>
      plural('cs', count, {
        one: 'Poslední zápas',
        few: `Poslední ${count} zápasy, od nejnovějšího`,
        other: `Posledních ${count} zápasů, od nejnovějšího`,
      }),
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent) => `Výhra, soupeř ${opponent}`,
      loss: (opponent) => `Prohra, soupeř ${opponent}`,
      draw: (opponent) => `Remíza, soupeř ${opponent}`,
      no_contest: (opponent) => `Bez výsledku, soupeř ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes) => `${minutes} min čtení`,
  },
  pagination: {
    label: 'Stránkování',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Novější',
    older: 'Starší',
    pageOf: (page, pageCount) => `Strana ${page} ${from(pageCount)}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'Na této stránce',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Najít bojovníka',
    submit: 'Hledat',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Načítání',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name) => `${name}: šance podle našeho Elo`,
    chanceValue: (percent) => `${percent}\u00a0%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Kolik výsledek váží',
    weightValue: (weight) => `${weight} ze 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before, after) => `<before>${before}</before><word> → </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Čárkovaně: víc než dva roky bez zápasu, který se počítá do našeho Elo.',
  },
  fightTeams: {
    unknown: 'Tým v té době neznáme',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams) =>
      `Tým v té době: ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'příchod' : 'odchod'} v tom roce)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count): string =>
      count === 1
        ? 'Kresba vytvořená pomocí AI podle fotografie.'
        : 'Kresby vytvořené pomocí AI podle fotografií.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division, from, to, titles) =>
      `${division}, ${from}–${to}: naše jednička každého roku, s vyznačenými érami${
        titles ? ', a jestli tentýž bojovník vyhrál i poslední titulový zápas' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years) =>
        `Éra: naše jednička ${plural('cs', years, { one: `${years} rok`, few: `${years} roky`, other: `${years} let` })} v řadě nebo déle`,
      other: 'Naše jednička 1 nebo 2 roky',
      sameTitle: 'Tentýž bojovník vyhrál i poslední titulový zápas',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Vyhrál ho někdo jiný',
      noTitle: 'Zatím žádný titulový zápas',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Nejnovější',
    sections: 'Sekce zpráv',
    stories: 'Články',
    empty: {
      title: 'Zatím tu nic není',
      text: 'Nové články se tu objeví hned po zveřejnění.',
    },
  },
};
