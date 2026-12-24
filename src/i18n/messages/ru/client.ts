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
  shareBar: {
    send: 'Отправить другу',
    /** Stands in the button for two seconds after the link is copied. */
    copied: 'Ссылка скопирована',
  },
};
