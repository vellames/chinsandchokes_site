import { formatNumber, plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => formatNumber(n, 'pl');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'UFC w liczbach: jak kończą się walki i jak sprawdza się nasze Elo',
    description:
      'Jak kończą się walki UFC w każdej kategorii i w każdym roku oraz jak często faworyt według naszego Elo naprawdę wygrywał.',
  },
  title: 'UFC w liczbach',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights, since) =>
    `Jak kończą się walki i jak często faworyt według naszego Elo naprawdę wygrywał.${since ? ` Liczba walk od ${since} roku: ${count(fights)}.` : ''}`,
  empty: 'Liczby pojawią się tu po pierwszym imporcie walk.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part) => `${(100 * part).toFixed(1).replace('.', ',')}%`,
  elo: {
    title: 'Czy nasze Elo ma rację?',
    text: 'Przed każdą walką nasze Elo daje wyższej liczbie szansę na wygraną. Jeśli mówi 60%, ten zawodnik powinien wygrywać mniej więcej 6 walk na 10. Oto co się wydarzyło.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share, fights) => `Jego faworyt wygrał ${share} walk (wszystkich: ${count(fights)}).`,
    /** Column headers. */
    columns: {
      chance: 'Szansa, którą dawało',
      fights: 'Walki',
      said: 'Mówiło',
      won: 'Faworyt wygrał',
    },
    /** A range of chances, in percent. */
    band: (from, to) => (to === 100 ? `${from}% lub więcej` : `${from}%–${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights) =>
      `Tylko walki ze zwycięzcą, w których obie strony miały za sobą więcej niż ${nights} ${plural('pl', nights, { one: 'oceniony wieczór', few: 'ocenione wieczory', many: 'ocenionych wieczorów', other: 'ocenionych wieczorów' })}: wcześniej liczba mówi niewiele. Każda szansa bierze tylko to, co wydarzyło się do tamtego wieczoru. Gdy w wierszu jest mało walk, kilka punktów różnicy to przypadek. To mówi, kto jest faworytem według naszego Elo, a nie kto wygra, i nie jest poradą bukmacherską. <link>Jak działa nasze Elo</link>`,
  },
  divisions: {
    title: 'Jak kończą się walki w każdej kategorii',
    text: 'U mężczyzn im cięższa kategoria, tym więcej walk kończy się nokautem. „Sędziowie” to decyzja albo remis. Nieliczne pozostałe skończyły się dyskwalifikacją.',
    /** Column header. */
    name: 'Kategoria',
  },
  years: {
    title: 'Jak kończą się walki, rok po roku',
    text: 'W pierwszych latach walk było mało, a na początku nie było sędziów punktowych, więc tamte liczby mocno skaczą.',
    /** Column header. */
    name: 'Rok',
  },
};
