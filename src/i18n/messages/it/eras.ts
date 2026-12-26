import type { Messages } from '..';

const points = (n: number) => `${n} ${n === 1 ? 'punto' : 'punti'}`;

/** "nei pesi leggeri"; a name that isn't "Pesi ..." reads "nella categoria X". */
const inDivision = (division: string) =>
  /^pesi /i.test(division) ? `nei ${division.toLowerCase()}` : `nella categoria ${division}`;
/** "i pesi leggeri", as the object of a sentence. */
const theDivision = (division: string) =>
  /^pesi /i.test(division) ? `i ${division.toLowerCase()}` : `la categoria ${division}`;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: "Ere UFC secondo l'Elo: chi ha dominato ogni categoria, anno per anno",
    description:
      "Il n. 1 del nostro Elo alla fine di ogni anno, accanto a chi aveva vinto l'ultimo incontro per il titolo. Scopri chi è rimasto in cima più a lungo in ogni categoria UFC.",
  },
  kicker: 'Ere · il n. 1 del nostro Elo, anno per anno',
  title: 'Chi ha dominato ogni categoria?',
  legend: {
    no1: {
      term: 'Il nostro n. 1',
      text: "L'Elo più alto della categoria a fine anno, tra chi ha combattuto nei 18 mesi precedenti.",
    },
    era: {
      term: "Un'era",
      text: (years: number) =>
        `Lo stesso n. 1 per ${years} anni di fila o più. In lime sulla linea del tempo.`,
    },
    none: {
      term: 'Nessuna era',
      text: (years: number) =>
        `Anni in cui il n. 1 è passato di mano prima che qualcuno lo tenesse per ${years}. In grigio sulla linea del tempo.`,
    },
  },
  empty: 'Le ere compaiono qui dopo il primo aggiornamento dei rating.',
  men: 'Uomini',
  women: 'Donne',
  columns: { division: 'Categoria', now: 'Il nostro n. 1 oggi', longest: "L'era più lunga" },
  standing: {
    lastYear: (year: number) => `Ultimo anno con incontri: ${year}`,
    fresh: (year: number) => `In cima dal ${year}`,
    streak: (years: number, since: number) => `${years} anni di fila, dal ${since}`,
  },
  longest: (years: number, from: number, to: number) => `${years} anni, dal ${from} al ${to}`,
  noEra: {
    title: 'Ancora nessuna era',
    text: (years: number) => `Nessuno l'ha tenuto per ${years} anni`,
  },
  note: "Una linea del tempo parte dal primo anno in cui la categoria ha avuto incontri nei nostri dati. Scegli una categoria per vedere ogni anno, l'Elo del n. 1 e chi aveva vinto l'ultimo incontro per il titolo.",
  division: {
    metaTitle: (division: string) =>
      `${division} UFC, le ere: il n. 1 del nostro Elo anno per anno`,
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `Chi era in testa ${inDivision(division)} alla fine di ogni anno, accanto a chi aveva vinto l'ultimo incontro per il titolo.${longest ? ` Più a lungo in cima: ${longest.name}, ${longest.reign}.` : ''}`,
    kicker: (division: string) => `<eras>Ere</eras> · ${division}`,
    menu: 'Categoria',
    title: (division: string) => `Chi ha dominato ${theDivision(division)}?`,
    eras: 'Le ere',
    span: (from: number, to: number) => `${from}–${to}`,
    asNo1: (years: number) => `${years} anni da nostro n. 1`,
    best: (elo: number, lead: number | null) =>
      `Miglior Elo di fine anno ${elo}${lead === null ? '' : ` · vantaggio massimo ${points(lead)}`}`,
    line: {
      title: 'Tutta la storia su una riga',
      text: "Un quadrato per anno. La riga sopra è il nostro n. 1. La riga sotto dice se lo stesso nome aveva vinto anche l'ultimo incontro per il titolo della categoria.",
    },
    reigns: {
      title: 'Tutti i n. 1, dal più recente',
      text: 'Una riga per fighter invece di una per anno. Apri una riga per vedere ogni anno.',
    },
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} su ${compared}`,
        text: "anni, tra quelli con un incontro per il titolo in archivio, in cui il nostro n. 1 aveva vinto anche l'ultimo.",
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `il vantaggio più ampio sul nostro n. 2: ${first} su ${second}, ${year}.`,
      },
      names: {
        figure: (fighters: number) => `${fighters} fighter`,
        text: (year: number | undefined) => `a chiudere un anno da nostro n. 1 dal ${year ?? ''}.`,
      },
    },
    notes: {
      no1: "<strong>Il nostro n. 1.</strong> L'Elo più alto subito dopo l'ultimo incontro di ogni fighter, tra chi ha combattuto l'ultima volta in questa categoria, e non più di 18 mesi prima della fine dell'anno. Chi ha vinto l'incontro per il titolo più recente della categoria resta lì, anche dopo un incontro in un'altra.",
      title:
        '<strong>Ultimo incontro titolato.</strong> Chi ha vinto il più recente incontro per il titolo della categoria, titoli ad interim compresi. Non teniamo traccia delle cinture lasciate vacanti o tolte, quindi quel nome può essere di qualcuno che aveva già cambiato strada. <link>Come funziona il nostro Elo</link>',
    },
  },
};
