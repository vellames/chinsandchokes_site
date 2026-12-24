import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) =>
  `${n} ${plural('ru', n, { one: 'очко', few: 'очка', many: 'очков', other: 'очка' })}`;

/** "3 года", "5 лет", "21 год". */
const years = (n: number) =>
  `${n} ${plural('ru', n, { one: 'год', few: 'года', many: 'лет', other: 'года' })}`;

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** `/eras` and the page of one division (`/eras/<division>`). */
export const eras: Messages['eras'] = {
  meta: {
    title: 'Эры UFC по Elo: кто правил в каждом дивизионе, год за годом',
    description:
      '№ 1 нашего Elo на конец каждого года и рядом тот, кто выиграл последний титульный бой. Посмотрите, кто дольше всех оставался на вершине в каждом дивизионе UFC.',
  },
  kicker: 'Эры · № 1 нашего Elo, год за годом',
  title: 'Кто правил в каждом дивизионе?',
  legend: {
    no1: {
      term: 'Наш № 1',
      text: 'Самый высокий Elo в дивизионе на конец года среди тех, кто дрался за предыдущие 18 месяцев.',
    },
    era: {
      term: 'Эра',
      text: (count: number) =>
        `Один и тот же № 1 ${years(count)} подряд или дольше. На шкале это лайм.`,
    },
    none: {
      term: 'Без эры',
      text: (count: number) =>
        `Годы, когда № 1 менялся раньше, чем кто-то удерживал это место ${years(count)}. На шкале это серый.`,
    },
  },
  empty: 'Эры появятся здесь после первого обновления рейтингов.',
  men: 'Мужчины',
  women: 'Женщины',
  /** Column headers of the list of divisions. */
  columns: { division: 'Дивизион', now: 'Наш № 1 сейчас', longest: 'Самая долгая эра' },
  /** Under the name of today's No. 1. */
  standing: {
    lastYear: (year: number) => `Последний год с боями: ${year}`,
    fresh: (year: number) => `Впервые в ${year} году`,
    streak: (count: number, since: number) => `${years(count)} подряд, с ${since} года`,
  },
  longest: (count: number, from: number, to: number) => `${years(count)}, ${from}–${to}`,
  noEra: {
    title: 'Эры пока нет',
    text: (count: number) => `Никто не удерживал первое место ${years(count)}`,
  },
  note: 'Шкала начинается с первого года, когда в наших данных есть бои дивизиона. Выберите дивизион, чтобы увидеть каждый год, Elo нашего № 1 и того, кто выиграл последний титульный бой.',
  division: {
    /** `division` is the weight class: "Lightweight". */
    metaTitle: (division: string) => `Эры UFC, ${lower(division)}: № 1 нашего Elo год за годом`,
    /** `longest` is who stayed on top the longest, with the years already written out ("3 years in a row, 2018 to 2020"). */
    metaDescription: (division: string, longest: { name: string; reign: string } | null) =>
      `${division}: кто был первым на конец каждого года и кто к тому моменту выиграл последний титульный бой.${longest ? ` Дольше всех на вершине — ${longest.name}: ${longest.reign}.` : ''}`,
    /** `<eras>` links back to the list of divisions. */
    kicker: (division: string) => `<eras>Эры</eras> · ${division}`,
    /** The label of the menu that goes to another division. */
    menu: 'Дивизион',
    title: (division: string) => `${division}: кто здесь правил?`,
    /** The label of the list of eras, for screen readers. */
    eras: 'Эры',
    /** The years of an era. Must stay short. */
    span: (from: number, to: number) => `${from}–${to}`,
    asNo1: (count: number) => `${years(count)} как наш № 1`,
    /** `lead` is the most points an era's No. 1 was ahead of the No. 2, when we know it. */
    best: (elo: number, lead: number | null) =>
      `Лучший Elo на конец года: ${elo}${lead === null ? '' : ` · макс. отрыв: ${points(lead)}`}`,
    line: {
      title: 'Вся история на одной линии',
      text: 'Один квадрат на год. Верхний ряд — наш № 1. Нижний показывает, выиграл ли тот же боец ещё и последний титульный бой дивизиона.',
    },
    reigns: {
      title: 'Все № 1, сначала последние',
      text: 'Одна строка на бойца, а не на год. Откройте строку, чтобы увидеть каждый год.',
    },
    /** Three big numbers, each followed by the end of its sentence. */
    facts: {
      agreed: {
        figure: (agreed: number, compared: number) => `${agreed} из ${compared}`,
        text: '— так часто в годы с титульным боем в данных наш № 1 был ещё и победителем последнего такого боя.',
      },
      lead: {
        figure: points,
        text: (first: string, second: string, year: number) =>
          `— самый большой отрыв от нашего № 2: ${first} впереди ${second}, ${year} год.`,
      },
      names: {
        figure: (fighters: number) =>
          `${fighters} ${plural('ru', fighters, { one: 'боец', few: 'бойца', many: 'бойцов', other: 'бойца' })}`,
        text: (year: number | undefined) =>
          `в списке тех, кто заканчивал год нашим № 1, начиная с ${year ?? ''} года.`,
      },
    },
    notes: {
      no1: '<strong>Наш № 1.</strong> Самый высокий Elo сразу после последнего боя каждого бойца. Считаются те, чей последний бой прошёл в этом дивизионе и не раньше чем за 18 месяцев до конца года. Тот, кто выиграл последний титульный бой дивизиона, остаётся в нём, даже если потом дрался в другом.',
      /** `<link>` goes to the page that explains our Elo. */
      title:
        '<strong>Последний титульный бой.</strong> Тот, кто выиграл самый свежий титульный бой дивизиона, включая бои за временный титул. Мы не отслеживаем пояса, которые были оставлены вакантными или отобраны, так что это может быть боец, который уже ушёл из дивизиона. <link>Как устроен наш Elo</link>',
    },
  },
};
