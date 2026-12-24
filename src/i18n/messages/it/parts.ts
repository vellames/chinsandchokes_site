import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    home: (siteName: string) => `${siteName} — home`,
  },
  coverImage: {
    video: 'Video',
  },
  fighterPhoto: {
    alt: (name: string) => `Disegno di ${name}`,
  },
  /** V, S, P: vittoria, sconfitta, pareggio. */
  resultBadge: {
    win: { letter: 'V', label: 'Vittoria' },
    loss: { letter: 'S', label: 'Sconfitta' },
    draw: { letter: 'P', label: 'Pareggio' },
    no_contest: { letter: 'NC', label: 'No contest' },
  },
  recentForm: {
    last: (count: number) => `Ultimi ${count}`,
    label: (count: number) => `Ultimi ${count} incontri, dal più recente`,
    against: {
      win: (opponent: string) => `Vittoria su ${opponent}`,
      loss: (opponent: string) => `Sconfitta con ${opponent}`,
      draw: (opponent: string) => `Pareggio con ${opponent}`,
      no_contest: (opponent: string) => `No contest con ${opponent}`,
    },
  },
  articleMeta: {
    minRead: (minutes: number) => `${minutes} min di lettura`,
  },
  pagination: {
    label: 'Paginazione',
    newer: 'Più recenti',
    older: 'Meno recenti',
    pageOf: (page: number, pageCount: number) => `Pagina ${page} di ${pageCount}`,
  },
  pageActions: {
    label: 'In questa pagina',
  },
  fighterSearch: {
    label: 'Cerca un fighter',
    submit: 'Cerca',
  },
  skeleton: {
    loading: 'Caricamento',
  },
  eloReason: {
    chance: (name: string) => `Probabilità di ${name}, secondo il nostro Elo`,
    chanceValue: (percent: number) => `${percent}%`,
    weight: 'Quanto conta il risultato',
    weightValue: (weight: number) => `${weight} su 100`,
  },
  eloExample: {
    /** Italian would need "da ... a ...": an arrow between the two numbers reads the same and stays short. */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> → </word><after>${after}</after>`,
  },
  eloLines: {
    dashed: 'Tratteggiato: più di due anni senza un incontro che conta per il nostro Elo.',
  },
  fightTeams: {
    unknown: 'Non sappiamo il team di allora',
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Team all'epoca: ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'arrivo' : 'uscita'} quell'anno)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    intro: (count: number) =>
      count === 1
        ? "Disegno realizzato con l'IA a partire da una foto."
        : "Disegni realizzati con l'IA a partire da foto.",
  },
  eraStrip: {
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, dal ${from} al ${to}: il nostro n. 1 di ogni anno, con le ere evidenziate${
        titles ? ", e se lo stesso nome aveva vinto l'ultimo incontro per il titolo" : ''
      }`,
    legend: {
      era: (years: number) => `Un'era: nostro n. 1 per ${years} anni di fila o più`,
      other: 'Nostro n. 1 per 1 o 2 anni',
      sameTitle: "Lo stesso nome aveva vinto l'ultimo incontro per il titolo",
      otherTitle: "L'aveva vinto qualcun altro",
      noTitle: 'Ancora nessun incontro per il titolo',
    },
  },
  listingPage: {
    latest: 'Ultimi',
    sections: 'Sezioni delle notizie',
    stories: 'Articoli',
    empty: {
      title: 'Ancora niente qui',
      text: 'I nuovi articoli arrivano qui appena vengono pubblicati.',
    },
  },
};
