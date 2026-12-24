import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'Рекорды UFC по Elo: лучшие числа и самые громкие апсеты',
    description:
      'Самый высокий Elo, которого достигал боец UFC, и победы, которых наш Elo ждал меньше всего.',
  },
  title: 'Рекорды по Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'Лучшие числа, которых достигали бойцы UFC, и победы, которых наш Elo ждал меньше всего. <link>Как устроен наш Elo</link>',
  empty: 'Рекорды появятся здесь после первого обновления рейтингов.',
  upsets: {
    title: 'Самые громкие апсеты',
    text: 'Шанс — тот, который наш Elo давал победителю прямо перед боем. У обоих к тому моменту было не меньше трёх рейтинговых турниров.',
    beat: (winner: string, loser: string) => `${winner} побеждает ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `${value}%`,
    /** Under the percentage. Must stay short. */
    chance: 'шанс',
  },
  peaks: {
    title: 'Самый высокий Elo за всю историю',
    text: 'Лучшее число каждого бойца сразу после боя, только по тому, что случилось к тому вечеру.',
    after: (event: string, day: string) => `После ${event}, ${day}`,
  },
  years: {
    title: 'Лучший Elo каждого года',
    text: 'Среди всех, кто дрался в тот год: самое высокое число после последнего боя года.',
  },
};
