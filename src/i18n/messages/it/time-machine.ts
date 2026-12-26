import type { Messages } from '..';

/** Before "1", "8" and "11" the article loses its vowel: "dell'8 luglio 2020", "all'11 mag 2026". */
const elided = (day: string) => /^(1|11|8\d*)(\D|$)/.test(day);
const del = (day: string) => (elided(day) ? `dell'${day}` : `del ${day}`);
const dal = (day: string) => (elided(day) ? `dall'${day}` : `dal ${day}`);
const al = (day: string) => (elided(day) ? `all'${day}` : `al ${day}`);

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Macchina del tempo del ranking UFC: ogni giorno dal 1993',
    description:
      'Scegli un giorno e una categoria: chi guidava il nostro Elo, con i soli risultati fino a quel giorno, e dove si trova oggi.',
  },
  empty: 'La macchina del tempo parte dopo la prima importazione.',
  kicker: (division) => `Macchina del tempo · ${division}`,
  title: (day) => `Il ranking ${del(day)}`,
  lead: (first, points, second) =>
    points === 0
      ? `${first} e ${second} avevano lo stesso Elo in vetta.`
      : `${first} era n. 1, ${points} ${points === 1 ? 'punto' : 'punti'} davanti a ${second}.`,
  alone: (first) => `In lista c'era solo ${first}.`,
  future: (names, count) =>
    count === 1
      ? `Subito dietro, ${names}: un futuro n. 1.`
      : `Subito dietro, ${names}: futuri n. 1.`,
  moved: (first, last) =>
    `I nostri incontri vanno ${dal(first)} ${al(last)}. Questo è il giorno più vicino che abbiamo.`,
  bar: {
    title: 'Il nostro n. 1 in questa data, anno per anno',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, dal ${from} al ${to}`),
  },
  days: {
    label: 'Scegli un giorno',
    before: 'Mese prima',
    after: 'Mese dopo',
    any: 'Il tuo compleanno, o qualsiasi giorno',
    go: 'Vai',
  },
  divisions: 'Categorie',
  list: {
    title: (division) => `${division}, quel giorno`,
    columns: 'Elo di quel giorno e posto di oggi',
    none: 'Nessuno aveva combattuto a questo peso nei 18 mesi prima di quel giorno.',
    rank: (rank) => `N. ${rank}`,
    moved: (places) =>
      places === 0 ? 'Stesso posto' : places > 0 ? `Su di ${places}` : `Giù di ${-places}`,
    retired: 'Carriera chiusa',
    unranked: 'Fuori dal ranking',
    lastFought: (month) => `Ultimo incontro: ${month}`,
  },
  note: (ranked) =>
    `L'ultima colonna dice dove si trova ogni nome nel nostro ranking di oggi. La lista conta chi aveva combattuto nei 18 mesi prima di quel giorno, con i soli risultati noti fino ad allora: ${ranked} ${ranked === 1 ? 'nome' : 'nomi'} a questo peso.`,
};
