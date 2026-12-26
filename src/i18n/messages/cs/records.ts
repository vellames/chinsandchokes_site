import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Rekordy UFC podle Elo: nejlepší čísla a největší překvapení',
    description:
      'Nejvyšší Elo, jakého kdy některý bojovník UFC dosáhl, a výhry, které naše Elo čekalo nejméně.',
  },
  title: 'Rekordy podle Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'Nejlepší čísla, jakých kdy některý bojovník UFC dosáhl, a výhry, které naše Elo čekalo nejméně. <link>Jak funguje naše Elo</link>',
  empty: 'Rekordy se tu objeví po první aktualizaci žebříčků.',
  upsets: {
    title: 'Největší překvapení',
    text: 'Šance je ta, kterou naše Elo dávalo vítězi těsně před zápasem. Oba měli za sebou aspoň tři hodnocené večery.',
    beat: (winner, loser) => `${winner} poráží ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how, event, day) => `${how}. ${event}, ${day}`,
    percent: (value) => `${value}\u00a0%`,
    /** Under the percentage. Must stay short. */
    chance: 'šance',
  },
  peaks: {
    title: 'Nejvyšší Elo, jakého kdo dosáhl',
    text: 'Nejlepší číslo každého bojovníka hned po zápase, jen podle toho, co se do toho večera stalo.',
    after: (event, day) => `Po ${event}, ${day}`,
  },
  years: {
    title: 'Nejlepší Elo každého roku',
    text: 'Nejvyšší číslo po posledním zápase roku mezi všemi, kdo ten rok zápasili.',
  },
};
