import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Машина времени рейтинга UFC: любой день с 1993 года',
    description:
      'Выберите день и дивизион: кто возглавлял наш Elo по результатам до этого дня и где эти бойцы сейчас.',
  },
  empty: 'Машина времени заработает после первого импорта.',
  kicker: (division) => `Машина времени · ${division}`,
  title: (day) => `Рейтинг на ${day}`,
  lead: (first, points, second) =>
    points === 0
      ? `Наверху с одинаковым Elo — ${first} и ${second}.`
      : `№ 1 — ${first}. Отрыв от второго места (${second}): ${points} ${plural('ru', points, { one: 'очко', few: 'очка', many: 'очков', other: 'очка' })}.`,
  alone: (first) => `В списке только ${first}.`,
  future: (names, count) =>
    count === 1 ? `Позади — ${names}, будущий № 1.` : `Позади — будущие № 1: ${names}.`,
  moved: (first, last) =>
    `Наши бои: с ${first} по ${last}. Это ближайший день, который у нас есть.`,
  bar: {
    title: 'Наш № 1 на эту дату, год за годом',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, ${from}–${to}`),
  },
  days: {
    label: 'Выберите день',
    before: 'Месяцем раньше',
    after: 'Месяцем позже',
    any: 'Ваш день рождения или любой день',
    go: 'Перейти',
  },
  divisions: 'Дивизионы',
  list: {
    title: (division) => `${division}, в тот день`,
    columns: 'Elo в тот день и место сегодня',
    none: 'В этом весе никто не дрался за 18 месяцев до этого дня.',
    rank: (rank) => `№ ${rank}`,
    moved: (places) =>
      places === 0 ? 'То же место' : places > 0 ? `Вверх на ${places}` : `Вниз на ${-places}`,
    retired: 'Карьера завершена',
    unranked: 'Вне рейтинга',
    lastFought: (month) => `Последний бой: ${month}`,
  },
  note: (ranked) =>
    `Последний столбец — место в нашем рейтинге сегодня. В списке те, кто дрался за 18 месяцев до этого дня, только по известным тогда результатам. Бойцов в этом весе: ${ranked}.`,
};
