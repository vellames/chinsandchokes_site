import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'Najbardziej wyrównane walki w historii punktowania UFC',
    description:
      'Decyzje, które podzieliły sędziów w największej liczbie rund: kogo każdy sędzia widział jako zwycięzcę, runda po rundzie.',
  },
  title: 'Najbardziej wyrównane walki w historii punktowania',
  /** `alike` fights had `split` of their `rounds` rounds split. `split` equals `rounds` when it was all of them. */
  intro: (alike, split, rounds) => {
    const which =
      split === rounds ? `we wszystkich rundach (${rounds})` : `w ${split} z ${rounds} rund`;
    return alike === 1
      ? `Tylko jedna walka w naszych danych podzieliła sędziów ${which}.`
      : `Walk, które podzieliły sędziów ${which}, mamy w danych ${alike}. W tej nasz sędzia AI był najmniej pewny.`;
  },
  empty: 'Najbardziej wyrównane walki pojawią się tu po pierwszym imporcie.',
  /** `result` is a phrase from the domain with no period: "Cannonier, split decision". */
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  /** The name of the table of the rounds, for screen readers. */
  rounds: 'Kto wygrał każdą rundę',
  roundByRound: 'Zobacz runda po rundzie',
  list: {
    rest: 'Reszta listy',
    titles: 'Najbardziej wyrównane walki o pas',
    /** `name` is a division or a year. */
    of: (name) => `Najbardziej wyrównane: ${name}`,
    /** The label of the row of chips, for screen readers. */
    filter: 'Które walki',
    all: 'Wszystkie walki',
    titleFights: 'Walki o pas',
    byDivision: 'Według kategorii',
    byYear: 'Według roku',
    split: (split, rounds) => `${split} z ${rounds}`,
    /** Under the number above. */
    splitNote: 'rund podzieliło sędziów',
    sure: (percent) => `${percent}%`,
    /** Under the number above. */
    sureNote: 'pewność naszego sędziego AI',
    none: 'Nie ma w naszych danych takiej walki z kompletem kart.',
  },
  note: (total) =>
    `Decyzji z punktacją każdego sędziego runda po rundzie i z punktacją naszego sędziego AI: ${formatNumber(total, 'pl')}. Kolejność: najpierw liczba rund, w których sędziowie wskazali różnych zwycięzców, potem to, jak niepewny był nasz sędzia AI. Wyrównana walka nie oznacza błędnej decyzji.`,
};
