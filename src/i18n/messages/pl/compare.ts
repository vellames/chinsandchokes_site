import { plural } from '@/core/format';
import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Porównaj dwóch zawodników UFC',
    description:
      'Wybierz dowolnych dwóch zawodników: kto jest faworytem według naszego Elo, liczby obok siebie i wspólni rywale.',
  },
  title: 'Porównaj dwóch zawodników',
  intro:
    'Zobacz, kto jest faworytem według naszego Elo, liczby obok siebie i to, jak poszło im ze wspólnymi rywalami.',
  same: 'To dwa razy ten sam zawodnik. Wybierz kogoś innego po jednej ze stron.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name) => `Który „${name}”?`,
  none: (name) => `Nikt nie pasuje do „${name}”. Sprawdź pisownię albo wpisz samo nazwisko.`,
  /** Under a list of choices that was cut. */
  notListed: 'Nie ma na liście? Wpisz pełne imię i nazwisko.',
  topTwo: 'Nasz nr 1 kontra nasz nr 2',
  versus: (a, b) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a, b, favored) =>
        `${a} vs. ${b}: ${favored ? 'kto jest faworytem według naszego Elo' : 'liczby obok siebie'}`,
      description: (a, b) =>
        `${a} i ${b} obok siebie: Elo, bilans, zasięg, uderzenia, obalenia i wspólni rywale.`,
    },
    /** The text that goes with a shared link. */
    share: (a, b, favored) => `${a} vs. ${b}${favored ? ': kto wygrywa?' : ', liczby obok siebie'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Na tej stronie',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Zestawienie',
      /** Also the title of the section when they met once. */
      meetings: 'Już ze sobą walczyli',
      shared: 'Wspólni rywale',
      latest: 'Ostatnie walki',
      careers: 'Elo na przestrzeni lat',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times) =>
      `Walczyli już ze sobą ${times} ${plural('pl', times, { one: 'raz', few: 'razy', many: 'razy', other: 'raza' })}`,
    eventDay: (event, day) => `${event}, ${day}`,
    gaps: {
      title: 'Gdzie różnią się najbardziej',
      text: 'Największe różnice między nimi, z liczb poniżej.',
    },
    shared: {
      title: (opponents) =>
        opponents === 1
          ? 'Jeden wspólny rywal'
          : `${opponents} ${plural('pl', opponents, { one: 'wspólny rywal', few: 'wspólnych rywali', many: 'wspólnych rywali', other: 'wspólnych rywali' })}`,
      /** A column header: the opponent both fought. */
      against: 'Rywal',
    },
    careers: {
      title: 'Dwie kariery w naszym Elo',
      text: 'Nasze Elo tuż po każdej walce.',
      /** The name of the chart, for screen readers. */
      chart: (a, b) => `${a} i ${b}: Elo po każdej walce`,
    },
    chanceNote:
      'Szansa wynika wyłącznie z naszego Elo: kto kogo pokonał i w jaki sposób. Nie wie ono nic o stylach, kontuzjach, wieku ani walkach branych w zastępstwie. W teście na walkach od 2021 roku faworyci, którym dawaliśmy od 60% do 70%, wygrywali w 66% przypadków. To nie jest porada bukmacherska.',
  },
};
