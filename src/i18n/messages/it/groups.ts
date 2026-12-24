import type { Messages } from '..';

/** "al 9 mag 2026", "all'8 mag 2026". */
const al = (day: string) => (/^(1|11|8\d*)(\D|$)/.test(day) ? `all'${day}` : `al ${day}`);

/** "nei pesi leggeri"; any other list goes in brackets. */
const inDivision = (division: string) =>
  /^pesi /i.test(division) ? `nei ${division.toLowerCase()}` : `(${division})`;

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Ogni fighter nella nostra top ${top} di una categoria porta punti: ${first} al n. 1, ${second} al n. 2, fino a 1 al n. ${top}.`;

const through = (day: string | null) => (day ? ` Incontri fino ${al(day)}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `, con ${names.join(', ')}${more ? ' e altri' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Tutti i ranking',
  empty: {
    title: 'La classifica sta arrivando',
    text: 'Compare qui dopo il primo aggiornamento dei rating.',
  },
  today: 'Oggi',
  points: 'punti',
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: 'Ranking UFC per paese: oggi e di sempre',
      description:
        'Quale paese ha i migliori fighter UFC? Tutti i paesi in ordine secondo il nostro Elo, oggi e nella storia della UFC.',
    },
    title: 'Ranking per paese',
    intro: (day: string | null) =>
      `Quale paese ha i migliori fighter UFC, oggi e nella storia. Aprine uno per vedere i suoi fighter.${through(day)}`,
    earns,
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} nella top ${top}. Più in alto: ${name}, n. ${rank} ${inDivision(division)}`,
    ever: {
      title: 'Di sempre',
      text: (men: number, women: number) =>
        `Quanti dei ${men} migliori uomini e delle ${women} migliori donne della storia della UFC ha ogni paese, in base all'Elo più alto che hanno raggiunto.`,
      unit: 'tra i migliori',
    },
    note: 'Inghilterra, Scozia, Galles e Irlanda del Nord contano come Regno Unito, perché i nostri dati non sempre li distinguono. Il paese è quello sotto cui ogni fighter è registrato oggi.',
    all: 'Tutti i paesi',
  },
  country: {
    metaTitle: (country: string) => `${country}: i migliori fighter UFC, oggi e di sempre`,
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `${country}: i fighter UFC secondo il nostro Elo, oggi e nella storia${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'I team di MMA in classifica secondo i loro fighter UFC',
      description:
        'Quale palestra ha i migliori fighter UFC in questo momento? Tutti i team in ordine secondo il nostro Elo, con una pagina per ciascuno.',
    },
    title: 'Ranking per team',
    intro: (day: string | null) =>
      `Quale palestra ha i migliori fighter UFC in questo momento. Aprine una per vedere chi si allena lì.${through(day)}`,
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} A un team ne servono almeno ${least} per essere qui.`,
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} nella top ${top}: ${names.join(', ')}${more > 0 ? ` e altri ${more}` : ''}`,
    noAllTime:
      "Non c'è una classifica di sempre: per molti vecchi incontri non sappiamo dove si allenava il fighter, quindi non sarebbe corretta. Apri un team per vedere il suo record negli incontri che conosciamo.",
    all: 'Tutti i team con tre o più fighter',
  },
  team: {
    metaTitle: (team: string) => `${team}: record in UFC, fighter e incontri`,
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `Come va ${team} in UFC: vittorie, sconfitte, incontri e fighter secondo il nostro Elo${withNames(names, more)}.`,
  },
};
