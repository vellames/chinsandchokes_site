import type { Messages } from '..';

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** `/rankings` and the page of one list (`/rankings/<list>`). */
export const rankings: Messages['rankings'] = {
  meta: {
    title: 'Рейтинги UFC по Elo: P4P и все дивизионы',
    description:
      'Кто на самом деле лучший? Наши собственные рейтинги UFC, посчитанные по всем результатам с 1993 года: P4P и все дивизионы.',
  },
  empty: { title: 'Рейтинги уже на подходе', text: 'Первые списки скоро появятся здесь.' },
  title: 'Рейтинги',
  intro:
    'Здесь никто не голосует. Наши числа строятся только на результатах: кто кого победил и как.',
  /** `day` is the date of the last fight counted, already written out. */
  through: (day: string) => `Бои по ${day}`,
  howEloWorks: 'Как устроен наш Elo',
  /** The label of the links that jump to a part of the page. */
  onThisPage: 'На этой странице',
  poundForPound: {
    title: 'P4P',
    text: 'Лучшие бойцы вне зависимости от весовой категории. Мужчины и женщины друг с другом не дерутся, поэтому у мужчин и у женщин свои списки.',
    /** The label of the two buttons that pick the list. */
    list: 'Список',
    men: 'Мужчины',
    women: 'Женщины',
    /** `name` is the list: "Men's pound for pound". */
    seeAll: (fighters: number, name: string) => `Смотреть всех (${fighters}): ${name}`,
  },
  divisions: {
    men: 'Мужские дивизионы',
    women: 'Женские дивизионы',
    /** `top` is how many fighters each division shows; `day` is the date of the UFC's ranking. */
    official: (top: number, day: string) =>
      `Топ-${top} каждого дивизиона. Под каждым именем — место в рейтинге самого UFC от ${day}, только для справки.`,
  },
  more: {
    /** Must stay short: it is a chip. */
    chip: 'Другие рейтинги',
    leagues: { title: 'За пределами UFC', note: 'Лучшие в PFL, KSW, Oktagon и Rizin.' },
    countries: { title: 'По странам', note: 'У кого лучшие бойцы, сегодня и за всю историю.' },
    teams: { title: 'По командам', note: 'Лучшие залы прямо сейчас и кто там тренируется.' },
    eras: {
      title: 'Кто правил в каждом дивизионе',
      note: 'Наш № 1 на конец каждого года, рядом с титульными боями.',
    },
    timeMachine: {
      title: 'Рейтинг на любой день',
      note: 'Выберите любой день с 1993 года: кто был наверху.',
    },
  },
  elo: {
    text: 'Победил — число растёт. Победил сильного — растёт ещё больше. Важно и то, как ты победил, и то, сколько тебя не было.',
    link: 'Читать полное объяснение',
  },
  list: {
    /** `name` is the list: "Lightweight", "Men's pound for pound". */
    metaTitle: (name: string) => `Рейтинг UFC по Elo: ${lower(name)}`,
    /** `names` are the first three of the list; `more` is how many come after them. */
    metaDescription: (names: readonly string[], more: number) =>
      `Наш собственный рейтинг, только по результатам: ${names.join(', ')} и ещё ${more}.`,
    all: 'Все рейтинги',
    /** `<link>` goes to the page that explains our Elo. */
    intro: (fighters: number, day: string) =>
      `Бойцы по нашему Elo, всего ${fighters}. Бои по ${day}. <link>Как это устроено</link>`,
    /** The label of the links to every other list. */
    lists: 'Рейтинги',
    official: (day: string) =>
      `Рейтинг UFC — тот, что UFC опубликовал ${day}. Мы показываем его для справки: на наши числа он не влияет.`,
  },
};
