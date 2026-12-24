import { plural } from '@/core/format';
import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Сравнить двух бойцов UFC',
    description:
      'Выберите любых двух бойцов: кто фаворит по нашему Elo, цифры рядом и общие соперники.',
  },
  title: 'Сравнить двух бойцов',
  intro:
    'Узнайте, кто фаворит по нашему Elo, сравните цифры и посмотрите, чем закончились бои с общими соперниками.',
  same: 'Это один и тот же боец дважды. Выберите другого для одной из сторон.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name: string) => `«${name}» — кто именно?`,
  none: (name: string) =>
    `По запросу «${name}» никого не нашлось. Проверьте написание или введите только фамилию.`,
  /** Under a list of choices that was cut. */
  notListed: 'Нет в списке? Введите имя полностью.',
  topTwo: 'Наш № 1 против нашего № 2',
  versus: (a: string, b: string) => `${a} vs ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs ${b}: ${favored ? 'кто фаворит по нашему Elo' : 'сравнение по цифрам'}`,
      description: (a: string, b: string) =>
        `${a} и ${b} рядом: Elo, рекорд, размах рук, удары, тейкдауны и общие соперники.`,
    },
    /** The text that goes with a shared link. */
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs ${b}${favored ? ': кто победит?' : ': сравнение по цифрам'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'На этой странице',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'По цифрам',
      /** Also the title of the section when they met once. */
      meetings: 'Уже встречались',
      shared: 'Общие соперники',
      latest: 'Последние бои',
      careers: 'Elo по годам',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times: number) =>
      `Уже встречались ${times} ${plural('ru', times, { one: 'раз', few: 'раза', many: 'раз', other: 'раза' })}`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'В чём они различаются сильнее всего',
      text: 'Самые большие разрывы между ними, по цифрам ниже.',
    },
    shared: {
      title: (opponents: number) =>
        opponents === 1
          ? 'Один общий соперник'
          : `${opponents} ${plural('ru', opponents, { one: 'общий соперник', few: 'общих соперника', many: 'общих соперников', other: 'общего соперника' })}`,
      /** A column header: the opponent both fought. */
      against: 'Соперник',
    },
    careers: {
      title: 'Две карьеры в нашем Elo',
      text: 'Наш Elo сразу после каждого боя.',
      /** The name of the chart, for screen readers. */
      chart: (a: string, b: string) => `Elo после каждого боя: ${a} и ${b}`,
    },
    chanceNote:
      'Шанс считается только по нашему Elo: кто кого победил и как. Он ничего не знает о стилях, травмах, возрасте и боях на коротком уведомлении. В тесте на боях с 2021 года фавориты, которым мы давали от 60% до 70%, выигрывали в 66% случаев. Это не совет для ставок.',
  },
};
