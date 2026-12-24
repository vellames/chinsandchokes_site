import type { Messages } from '..';

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** How the top of a division earns points: the same sentence on both tables. */
const earns = (top: number, first: number, second: number) =>
  `Каждый боец из нашего топ-${top} в дивизионе приносит очки: ${first} за № 1, ${second} за № 2 и так далее до 1 за № ${top}.`;

const through = (day: string | null) => (day ? ` Бои по ${day}.` : '');

/** The end of a description: up to three names of the group, and whether it has more fighters. */
const withNames = (names: readonly string[], more: boolean) =>
  names.length > 0 ? `: ${names.join(', ')}${more ? ' и другие' : ''}` : '';

/** `/countries` and `/teams`, and the words their pages of one country or one team have of their own. */
export const groups: Messages['groups'] = {
  allRankings: 'Все рейтинги',
  empty: {
    title: 'Таблица уже на подходе',
    text: 'Она появится здесь после первого обновления рейтингов.',
  },
  today: 'Сегодня',
  /** After the number of a row. Must stay short. */
  points: 'очк.',
  /** A few names in a row. */
  names: (names: readonly string[]) => names.join(', '),
  countries: {
    meta: {
      title: 'Рейтинг стран в UFC: сегодня и за всю историю',
      description:
        'У какой страны лучшие бойцы UFC? Все страны по нашему Elo, сегодня и в истории UFC.',
    },
    title: 'Рейтинг стран',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `У какой страны лучшие бойцы UFC, сегодня и за всю историю. Откройте страну, чтобы увидеть её бойцов.${through(day)}`,
    earns,
    /** Under a country: how many of its fighters are in a top `top`, and the best placed of them. */
    best: (count: number, top: number, name: string, rank: number, division: string) =>
      `${count} в топ-${top}. Выше всех: ${name}, № ${rank} (${lower(division)})`,
    ever: {
      title: 'За всю историю',
      text: (men: number, women: number) =>
        `Сколько у каждой страны бойцов среди ${men} лучших мужчин и ${women} лучших женщин в истории UFC, по самому высокому Elo, которого они достигали.`,
      /** After the number of a row. Must stay short. */
      unit: 'из лучших',
    },
    note: 'Англия, Шотландия, Уэльс и Северная Ирландия считаются как Великобритания, потому что наши данные не всегда их различают. Страна — та, под которой боец указан сегодня.',
    all: 'Все страны',
  },
  country: {
    metaTitle: (country: string) => `${country}: лучшие бойцы UFC, сегодня и за всю историю`,
    /** `names` are up to three of its best fighters; `more` says the country has others. */
    metaDescription: (country: string, names: readonly string[], more: boolean) =>
      `${country}, бойцы UFC по нашему Elo, сегодня и за всю историю${withNames(names, more)}.`,
  },
  teams: {
    meta: {
      title: 'Рейтинг команд ММА по их бойцам в UFC',
      description:
        'В каком зале сейчас лучшие бойцы UFC? Все команды по нашему Elo, у каждой своя страница.',
    },
    title: 'Рейтинг команд',
    /** `day` is the date of the last fight counted, when there is one. */
    intro: (day: string | null) =>
      `В каком зале сейчас лучшие бойцы UFC. Откройте команду, чтобы увидеть, кто там тренируется.${through(day)}`,
    /** `least` is how many fighters in a top `top` a team needs to be in the table. */
    earns: (top: number, first: number, second: number, least: number) =>
      `${earns(top, first, second)} Чтобы попасть в таблицу, команде нужно таких бойцов не меньше ${least}.`,
    /** Under a team: how many of its fighters are in a top `top`, the first of them and how many are left. */
    best: (count: number, top: number, names: readonly string[], more: number) =>
      `${count} в топ-${top}: ${names.join(', ')}${more > 0 ? ` и ещё ${more}` : ''}`,
    noAllTime:
      'Таблицы за всю историю нет: для многих старых боёв мы не знаем, где тренировался боец, так что она была бы нечестной. Откройте команду, чтобы увидеть её рекорд в боях, о которых мы знаем.',
    all: 'Все команды, где три бойца и больше',
  },
  team: {
    metaTitle: (team: string) => `${team}: рекорд в UFC, бойцы и бои`,
    /** `names` are up to three of its best fighters; `more` says the team has others. */
    metaDescription: (team: string, names: readonly string[], more: boolean) =>
      `${team} в UFC: победы, поражения, бои и бойцы по нашему Elo${withNames(names, more)}.`,
  },
};
