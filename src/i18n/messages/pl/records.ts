import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Rekordy UFC według Elo: najlepsze liczby i największe niespodzianki',
    description:
      'Najwyższe Elo, jakie kiedykolwiek osiągnął zawodnik UFC, i wygrane, których nasze Elo spodziewało się najmniej.',
  },
  title: 'Rekordy według Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'Najlepsze liczby, jakie kiedykolwiek osiągnęli zawodnicy UFC, i wygrane, których nasze Elo spodziewało się najmniej. <link>Jak działa nasze Elo</link>',
  empty: 'Rekordy pojawią się tu po pierwszej aktualizacji rankingów.',
  upsets: {
    title: 'Największe niespodzianki',
    text: 'Szansa to ta, którą nasze Elo dawało zwycięzcy tuż przed walką. Obie strony miały za sobą co najmniej trzy ocenione wieczory.',
    beat: (winner, loser) => `${winner} pokonuje ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how, event, day) => `${how}. ${event}, ${day}`,
    percent: (value) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: 'szans',
  },
  peaks: {
    title: 'Najwyższe Elo w historii',
    text: 'Najlepsza liczba każdego zawodnika tuż po walce, policzona tylko z tego, co wydarzyło się do tamtego wieczoru.',
    after: (event, day) => `Po gali ${event}, ${day}`,
  },
  years: {
    title: 'Najlepsze Elo każdego roku',
    text: 'Wśród wszystkich, którzy walczyli w danym roku: najwyższa liczba po ostatniej walce roku.',
  },
};
