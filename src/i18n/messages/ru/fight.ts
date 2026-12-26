import type { Messages } from '..';

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    /** `matchup` comes from the domain: "Adesanya vs. Strickland". */
    title: (matchup: string) => `${matchup}: судейские записки, раунд за раундом`,
    /** `headline` (no period) and `dek` (a full sentence) are written by the domain from the numbers. */
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  /** Over the title: `<event>` links to the card, then the weight class and the day. */
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? `${division}, титульный бой` : division} · ${day}`,
  /** The main button: it opens the two fighters compared. */
  rematch: 'А если бы они дрались сегодня?',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    strip: 'Одной полосой',
    scorecards: 'Записки',
    elo: 'Очки Elo',
  },
  /** A chip and the title of its section. */
  roundByRound: 'Раунд за раундом',
  /** A chip and the title of its section. */
  keepExploring: 'Что ещё посмотреть',
  strip: {
    title: 'Бой одной полосой',
    text: 'Каждая полоска тянется в сторону бойца, которому наш ИИ-судья отдал раунд. Чем она длиннее, тем он был увереннее.',
  },
  scorecards: {
    title: 'Судейские записки',
    /** A fight that was stopped: the cards as they stood. */
    titleStopped: 'Записки на момент остановки',
  },
  wholeFight: 'Весь бой',
  lesson: 'На что смотреть в следующий раз',
  stories: 'Материалы об обоих бойцах',
  more: (event: string) => `Ещё с ${event}`,
  fullCard: 'Смотреть весь кард',
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rematch: {
      title: 'Если бы они дрались сегодня',
      note: 'Кто фаворит по нашему Elo, и цифры рядом.',
    },
    /** Under the name of each fighter. */
    fighter: 'Elo по годам, все бои и статистика.',
    ranking: {
      title: (division: string) => `Рейтинг: ${lower(division)}`,
      note: (fighters: number) => `Все бойцы (${fighters}), по нашему Elo.`,
    },
    eras: {
      title: (division: string) => `Эры: ${lower(division)}`,
      note: 'Наш № 1 на конец каждого года, рядом с титульными боями.',
    },
    disagreed: {
      title: 'Ещё такие решения',
      note: 'Все бои, где наш ИИ-судья увидел другого победителя.',
    },
    upset: {
      /** `place` is where this fight stands in our list of upsets. */
      title: (place: number) => `№ ${place} среди самых громких апсетов`,
      note: 'Посмотрите победы, которых наш Elo ждал меньше всего.',
    },
  },
};
