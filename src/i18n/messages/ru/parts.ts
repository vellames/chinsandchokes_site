import { plural } from '@/core/format';
import type { Messages } from '..';

/** The small parts every page is built from (atoms, molecules, templates), one object per component. */
export const parts: Messages['parts'] = {
  logo: {
    /** What a screen reader says for the logo, which links to the home page. */
    home: (siteName: string) => `${siteName} — главная`,
  },
  coverImage: {
    /** A badge on the cover of a story that has a video. Keep it short. */
    video: 'Видео',
  },
  fighterPhoto: {
    /** What a screen reader says for the picture of a fighter. */
    alt: (name: string) => `${name}, рисунок`,
  },
  /** The result of a fight for one fighter: `letter` goes in a small square, `label` is what it stands for. */
  resultBadge: {
    win: { letter: 'В', label: 'Победа' },
    loss: { letter: 'П', label: 'Поражение' },
    draw: { letter: 'Н', label: 'Ничья' },
    no_contest: { letter: 'НС', label: 'Несостоявшийся бой' },
  },
  recentForm: {
    /** A short label before the squares of the latest fights. */
    last: (count: number) => `Последние ${count}`,
    /** The same list for a screen reader. */
    label: (count: number) => `Последние бои (${count}), сначала новые`,
    /** One fight of the list: the result and the opponent's name. */
    against: {
      win: (opponent: string) => `Победа над ${opponent}`,
      loss: (opponent: string) => `Поражение от ${opponent}`,
      draw: (opponent: string) => `Ничья с ${opponent}`,
      no_contest: (opponent: string) => `Несостоявшийся бой с ${opponent}`,
    },
  },
  articleMeta: {
    /** How long a story takes to read, next to its date. */
    minRead: (minutes: number) => `${minutes} мин чтения`,
  },
  pagination: {
    label: 'Страницы',
    /** The links to the page before and the page after, in a list that has the newest first. */
    newer: 'Новее',
    older: 'Раньше',
    pageOf: (page: number, pageCount: number) => `Страница ${page} из ${pageCount}`,
  },
  pageActions: {
    /** The name of the links to the parts of a long page, for a screen reader. */
    label: 'На этой странице',
  },
  fighterSearch: {
    /** The label of the search field and the words inside it while it is empty. */
    label: 'Найти бойца',
    submit: 'Искать',
  },
  skeleton: {
    /** What a screen reader says while a page loads. */
    loading: 'Загрузка',
  },
  eloReason: {
    /** Over the chance of winning a fighter had before a fight. */
    chance: (name: string) => `Шанс по нашему Elo: ${name}`,
    chanceValue: (percent: number) => `${percent}%`,
    /** Over how much a result moved the Elo, from 0 to 100. */
    weight: 'Сколько весит результат',
    weightValue: (weight: number) => `${weight} из 100`,
  },
  eloExample: {
    /**
     * A fighter's Elo before and after a fight. `<before>` and `<after>` wrap the two numbers and `<word>` the
     * small word between them, spaces included.
     */
    change: (before: number, after: number) =>
      `<before>${before}</before><word> → </word><after>${after}</after>`,
  },
  eloLines: {
    /** Under a chart of Elo over time, when a part of a line is dashed. */
    dashed: 'Пунктир: больше двух лет без боя, который идёт в наш Elo.',
  },
  fightTeams: {
    unknown: 'Команда на тот момент нам неизвестна',
    /**
     * The gyms a fighter trained at when the fight happened. Each one goes in its own `<teamN>` mark (N is its
     * place in the list, from 0), which becomes a link. `move` says the fighter joined or left it that year.
     */
    trainedAt: (teams: readonly { name: string; move: 'joined' | 'left' | null }[]) =>
      `Зал на тот момент: ${teams
        .map(
          ({ name, move }, i) =>
            `<team${i}>${name}</team${i}>${move ? ` (${move === 'joined' ? 'приход' : 'уход'} в том же году)` : ''}`,
        )
        .join(', ')}`,
  },
  photoCredits: {
    /** Before the credits of the photos the drawings were made from; `count` is how many drawings. */
    intro: (count: number) =>
      count === 1
        ? 'Рисунок сделан с помощью ИИ по фотографии.'
        : 'Рисунки сделаны с помощью ИИ по фотографиям.',
  },
  eraStrip: {
    /**
     * What a screen reader says for the row of squares of a division, one per year. `titles` is true when a
     * second row says whether our No. 1 had also won the last title fight.
     */
    label: (division: string, from: number, to: number, titles: boolean) =>
      `${division}, ${from}–${to}: наш № 1 каждого года, эры отмечены${
        titles ? ', и указано, выиграл ли тот же боец последний титульный бой' : ''
      }`,
    /** The legend of the squares. `years` is how many years in a row make an era. */
    legend: {
      era: (years: number) =>
        `Эра: наш № 1 ${years} ${plural('ru', years, { one: 'год', few: 'года', many: 'лет', other: 'года' })} подряд или дольше`,
      other: 'Наш № 1 на 1–2 года',
      sameTitle: 'Тот же боец выиграл последний титульный бой',
      /** Follows `sameTitle` in the legend: someone else had won the last title fight. */
      otherTitle: 'Его выиграл кто-то другой',
      noTitle: 'Титульных боёв ещё не было',
    },
  },
  /** The lists of stories: latest, a category, a tag. */
  listingPage: {
    /** The first of the links between the lists of news: every story, newest first. */
    latest: 'Свежее',
    sections: 'Разделы новостей',
    stories: 'Материалы',
    empty: {
      title: 'Здесь пока пусто',
      text: 'Новые материалы появятся здесь сразу после публикации.',
    },
  },
};
