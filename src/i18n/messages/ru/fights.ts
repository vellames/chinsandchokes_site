import { plural } from '@/core/format';
import type { Messages } from '..';

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since ? `Бои UFC с ${since} года, раунд за раундом` : 'Бои UFC, раунд за раундом',
    description: (since: string | undefined) =>
      `Результаты, официальные судейские записки и наш ИИ-судья для каждого боя UFC${since ? ` с ${since} года` : ''}. Найдите раунд, который всё решил.`,
  },
  title: (since: string) => `Все бои UFC с ${since} года, раунд за раундом`,
  intro:
    'Сравните официальные судейские записки с нашим ИИ-судьёй и найдите раунд, который решил бой.',
  empty: {
    title: 'Разборы боёв уже на подходе',
    text: 'Первые карды скоро появятся здесь.',
  },
  agreement: {
    /** In large type, with `text` right under it: the two read as one sentence. */
    figure: (sameWinner: number, decisions: number) =>
      `${sameWinner.toLocaleString('ru')} из ${decisions.toLocaleString('ru')}`,
    text: '— в стольких решениях наш ИИ-судья выбрал того же победителя, что и официальные судьи.',
    /** `day` is the day of the latest event. */
    note: (day: string) =>
      `Турниры UFC по ${day}. Большинство этих записок он уже видел, когда мы его строили.`,
  },
  disagreements: {
    title: 'Где он увидел другого победителя',
    /** `<b>` wraps the result from the domain: "Strickland, split decision". */
    official: (result: string) => `Официально: <b>${result}</b>`,
    /** `<b>` wraps our card from the domain: "Chimaev 48–47". */
    ai: (card: string | null) => `Наш ИИ-судья: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    /** The name of the region with the search, for screen readers. */
    label: 'Поиск по боям',
    /** `name` is what the reader typed, when searching by fighter. */
    results: (total: number, name: string | null) =>
      `${total.toLocaleString('ru')} ${plural('ru', total, { one: 'бой', few: 'боя', many: 'боёв', other: 'боя' })}${name ? ` по запросу «${name}»` : ''}`,
    search: 'Найти бойца',
    submit: 'Искать',
    filter: 'Фильтр боёв',
    /** The chips that narrow the list; keep them short. */
    filters: {
      all: 'Все бои',
      decisions: 'Дошли до судей',
      finishes: 'Досрочные',
      disagreed: 'ИИ-судья не согласен',
    },
    /** `<link>` starts the search over. */
    none: (since: string) =>
      `Среди боёв UFC с ${since} года ничего не нашлось. Проверьте написание или <link>начните заново</link>.`,
  },
  events: {
    title: (year: string) => `Турниры ${year} года`,
    earlier: 'Более ранние годы',
  },
  year: {
    meta: {
      title: (year: string) => `Турниры UFC в ${year} году: результаты и судейские записки`,
      description: (events: number, year: string) =>
        `Все турниры UFC, Contender Series и Road to UFC за ${year} год, которые есть на сайте (${events}): результаты, официальные судейские записки и наш ИИ-судья.`,
    },
    /** The link back to `/fights`. */
    back: 'Все бои',
    title: (year: string) => `Турниры ${year} года`,
    other: 'Другие годы',
  },
  event: {
    meta: {
      title: (event: string) => `${event}: судейские записки, раунд за раундом`,
      description: (fightCount: number, event: string, day: string) =>
        `${event} (${day}), все бои турнира (${fightCount}): результаты, официальные судейские записки и наш ИИ-судья.`,
    },
    /** Over the title: `<link>` goes back to `/fights`, then the day and, when known, the venue and the city. */
    where: (day: string, place: string) =>
      `<link>Все бои</link> · ${day}${place ? ` · ${place}` : ''}`,
    /** `matchups` is a list from the domain: "Adesanya vs. Strickland and Yan vs. O'Malley". */
    disagreed: (matchups: string) => `Наш ИИ-судья увидел другого победителя: ${matchups}.`,
  },
};
