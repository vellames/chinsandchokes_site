import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('ru');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'UFC в цифрах: чем заканчиваются бои и проверка нашего Elo',
    description:
      'Чем заканчиваются бои UFC в каждом дивизионе и в каждом году и как часто действительно побеждал фаворит по нашему Elo.',
  },
  title: 'UFC в цифрах',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights: number, since: string | null) =>
    `Чем заканчиваются бои и как часто действительно побеждал фаворит по нашему Elo.${since ? ` Боёв с ${since} года: ${count(fights)}.` : ''}`,
  empty: 'Цифры появятся здесь после первого импорта боёв.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part: number) => `${(100 * part).toFixed(1).replace('.', ',')}%`,
  elo: {
    title: 'Прав ли наш Elo?',
    text: 'Перед каждым боем наш Elo даёт тому, у кого число выше, шанс на победу. Если он говорит 60%, такой боец должен выигрывать примерно 6 боёв из 10. Вот что вышло на деле.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share: string, fights: number) =>
      `Его фаворит победил в ${share} боёв. Всего боёв: ${count(fights)}.`,
    /** Column headers. */
    columns: {
      chance: 'Шанс по Elo',
      fights: 'Бои',
      said: 'Он говорил',
      won: 'Фаворит победил',
    },
    /** A range of chances, in percent. */
    band: (from: number, to: number) => (to === 100 ? `${from}% и больше` : `${from}–${to}%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights: number) =>
      `Только бои с победителем, где у обоих бойцов за плечами было больше ${nights} рейтинговых турниров: до этого число говорит мало. Каждый шанс считается только по тому, что случилось к тому вечеру. Когда в строке мало боёв, разница в несколько пунктов — это случайность. Здесь сказано, кто фаворит по нашему Elo, а не кто победит, и это не совет для ставок. <link>Как устроен наш Elo</link>`,
  },
  divisions: {
    title: 'Чем заканчиваются бои в каждом дивизионе',
    text: 'У мужчин чем тяжелее дивизион, тем больше боёв заканчивается нокаутом. «Судьи» — это решение или ничья. Немногие оставшиеся бои закончились дисквалификацией.',
    /** Column header. */
    name: 'Дивизион',
  },
  years: {
    title: 'Чем заканчиваются бои, год за годом',
    text: 'В первые годы боёв было мало, а судей поначалу не было вовсе, поэтому там цифры скачут.',
    /** Column header. */
    name: 'Год',
  },
};
