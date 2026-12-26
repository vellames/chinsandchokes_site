import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) =>
  `${n} ${plural('pl', n, { one: 'punkt', few: 'punkty', many: 'punktów', other: 'punktów' })}`;

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Wehikuł czasu rankingu UFC: dowolny dzień od 1993 roku',
    description:
      'Wybierz dzień i kategorię: kto był na szczycie naszego Elo liczonego tylko z wyników do tego dnia i gdzie jest teraz.',
  },
  empty: 'Wehikuł czasu ruszy po pierwszym imporcie.',
  kicker: (division) => `Wehikuł czasu · ${division}`,
  /** `day` is written out: "July 9, 2020". */
  title: (day) => `Ranking z dnia: ${day}`,
  lead: (first, lead, second) =>
    lead === 0
      ? `${first} i ${second} na czele z takim samym Elo.`
      : `Nr 1 to ${first}, ${points(lead)} przed ${second}.`,
  alone: (first) => `Na liście jest tylko ${first}.`,
  /** `names` is a ready list: "Gaethje, Oliveira and Makhachev". */
  future: (names, count) =>
    count === 1 ? `Dalej: ${names}, przyszły nr 1.` : `Dalej: ${names}, przyszłe numery 1.`,
  /** The day asked is outside the ones we have. */
  moved: (first, last) =>
    `Nasze walki obejmują okres od ${first} do ${last}. To najbliższy dzień, jaki mamy.`,
  bar: {
    title: 'Nasz nr 1 tego dnia, rok po roku',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, ${from}–${to}`),
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Wybierz dzień',
    before: 'Miesiąc wcześniej',
    after: 'Miesiąc później',
    any: 'Twoje urodziny albo dowolny dzień',
    go: 'Pokaż',
  },
  divisions: 'Kategorie',
  list: {
    title: (division) => `${division}, tego dnia`,
    columns: 'Elo tego dnia, potem miejsce dziś',
    none: 'W 18 miesiącach przed tym dniem nikt nie walczył w tej wadze.',
    rank: (rank) => `Nr ${rank}`,
    /** How many places since that day; 0 is the same place. */
    moved: (places) =>
      places === 0 ? 'To samo miejsce' : places > 0 ? `W górę o ${places}` : `W dół o ${-places}`,
    retired: 'Koniec kariery',
    unranked: 'Poza rankingiem',
    lastFought: (month) => `Ostatnia walka: ${month}`,
  },
  note: (ranked) =>
    `Ostatnia kolumna to miejsce każdego w naszym dzisiejszym rankingu. Lista liczy tych, którzy walczyli w 18 miesiącach przed tym dniem, tylko z wyników znanych do tego czasu: ${ranked} ${plural('pl', ranked, { one: 'zawodnik', few: 'zawodników', many: 'zawodników', other: 'zawodników' })} w tej wadze.`,
};
