import { plural } from '@/core/format';
import type { Messages } from '..';

/**
 * The words of the client components ('use client'). They travel to the browser, so this stays small:
 * a client component reads it with `useT` from `@/i18n/client`, and nothing else belongs here.
 */
export const client: Messages['client'] = {
  theme: {
    group: 'Тема',
    system: 'Системная',
    light: 'Светлая',
    dark: 'Тёмная',
    lightTheme: 'Светлая тема',
    darkTheme: 'Тёмная тема',
  },
  language: 'Язык',
  error: {
    kicker: 'Что-то пошло не так',
    title: 'Подняли в стойку',
    text: 'Не удалось загрузить страницу. Попробуйте ещё раз чуть позже.',
    retry: 'Попробовать снова',
  },
  peakQuestion: {
    /** Under a name, after the pick. `when` is a ready phrase: "after UFC 254, Oct 24, 2020". */
    peak: (peak: number, when: string) => `Пик ${peak}, ${when}`,
    /** `right`: the reader picked the one with the higher peak. `points` is how far apart the peaks are. */
    verdict: (right: boolean, name: string, points: number) =>
      `${right ? 'Верно' : 'Не в этот раз'}. У ${name} пик выше на ${points} ${plural('ru', points, { one: 'очко', few: 'очка', many: 'очков', other: 'очка' })}.`,
    sideBySide: 'Сравнить их по цифрам',
  },
  eloChart: {
    /** What a screen reader says of the chart. */
    label: (name: string) =>
      `${name}: Elo после каждого боя. Стрелки влево и вправо переходят от боя к бою.`,
    /** Read aloud for the picked fight. `result` ("Win"), `change` ("+12") and `day` come ready. */
    announce: (point: {
      day: string;
      result: string;
      opponent: string;
      elo: number;
      change: string;
    }) =>
      `${point.day}: ${point.result}, бой с ${point.opponent}, Elo ${point.elo}, ${point.change}`,
    /** Title of the panel: "Win vs. Islam Makhachev". */
    versus: (result: string, opponent: string) => `${result} — бой с ${opponent}`,
    /** What the opponent was worth on the way in. */
    opponentElo: (elo: number) => `Elo ${elo} в тот вечер`,
    /** Next to the change of the night: "+12 to Elo 1650". */
    toElo: (elo: number) => `до Elo ${elo}`,
    roundByRound: 'Раунд за раундом',
    /** The three below are the legend of the dots: keep them short. */
    won: 'Победа',
    lostOrDrew: 'Поражение или ничья',
    titleWon: 'Победа в титульном бою',
  },
  careerFilter: {
    /** Names the group of buttons that pick which fights are listed. */
    show: 'Показать',
    /** What a screen reader says of a button: "UFC, 12 fights". */
    option: (label: string, count: number) =>
      `${label}, ${count.toLocaleString('ru')} ${plural('ru', count, { one: 'бой', few: 'боя', many: 'боёв', other: 'боя' })}`,
  },
  roundExplorer: {
    choose: 'Выберите раунд',
    round: (number: number) => `Раунд ${number}`,
    /** The tab itself: as short as it gets. */
    tab: (number: number) => `Р${number}`,
  },
  daily: {
    title: 'Кто этот боец?',
    intro:
      'Шесть попыток. Лаймовый цвет — верно. Стрелка показывает, больше или меньше правильный ответ.',
    solved: (guesses) => `Угадано ${guesses === 2 ? 'со' : 'с'} ${guesses}-й попытки`,
    lost: (name) => `Это ${name}`,
    picture: 'Размытый рисунок бойца дня',
    sharper: 'После каждой попытки рисунок становится чётче.',
    field: 'Назовите бойца',
    submit: 'Ответить',
    left: (guesses) => `Осталось попыток: ${guesses}`,
    unknown: (name) => `Бойца «${name}» у нас нет. Выберите имя из списка.`,
    repeated: (name) => `Вы уже пробовали: ${name}.`,
    failed: 'Ответ не отправился. Попробуйте ещё раз.',
    yourGuesses: 'Ваши попытки',
    guess: (number) => `Попытка ${number}`,
    higher: 'правильный ответ больше',
    lower: 'правильный ответ меньше',
    right: 'верно',
    wrong: 'неверно',
    seeFights: 'Смотреть все бои',
    card: 'Ваша карточка для друзей. Имя она не выдаёт.',
    share: 'Поделиться карточкой',
    copied: 'Карточка скопирована',
    shared: (day, score) => `Боец дня, ${day}: ${score}/6`,
    next: (hours, minutes) => `Следующий боец через ${hours} ч ${minutes} мин`,
    run: 'Ваша серия',
    inARow: 'Дней подряд',
    solvedOf: 'Угадано',
    ofPlayed: (solved, played) => `${solved} из ${played}`,
    best: 'Лучший результат',
    guesses: (count) =>
      `${count} ${plural('ru', count, { one: 'попытка', few: 'попытки', many: 'попыток', other: 'попытки' })}`,
    note: 'Хранится только в этом браузере. Без регистрации. Новый боец каждый день в полночь по Нью-Йорку.',
  },
  shareBar: {
    send: 'Отправить другу',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Ссылка скопирована',
  },
};
