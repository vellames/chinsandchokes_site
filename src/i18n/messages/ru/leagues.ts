import type { Messages } from '..';
import { formatNumber } from '@/core/format';

const number = (value: number) => formatNumber(value, 'ru');

/** `/leagues` and the page of one promotion (`/leagues/<promotion>`). */
export const leagues: Messages['leagues'] = {
  meta: {
    title: 'Кто лучший за пределами UFC? Рейтинги PFL, KSW, Oktagon и Rizin',
    description:
      'Наши собственные рейтинги PFL, KSW, Oktagon и Rizin по дивизионам, только по результатам.',
  },
  empty: { title: 'Рейтинги уже на подходе', text: 'Первые списки скоро появятся здесь.' },
  /** The way back to the UFC rankings. */
  ufc: 'Рейтинги UFC',
  title: 'За пределами UFC',
  /** `day` is the date of the last fight counted, already written out. */
  intro: (day: string) =>
    `Кто лучший в PFL, KSW, Oktagon и Rizin? Тот же Elo, что и в наших рейтингах UFC, только по результатам. Последний учтённый день боёв: ${day}.`,
  /** The label of the links to each promotion. */
  promotions: 'Промоушены',
  /** The test of the ranking on the promotion's own fights. */
  tested: (percent: number, fights: number, since: number) =>
    `С ${since} года фаворит нашего Elo побеждал в ${percent}\u00a0% боёв. Всего проверено боёв: ${number(fights)}.`,
  /** The title of the list of leaders. */
  leaders: (name: string) => `Первые номера всех дивизионов ${name}`,
  seeAll: (name: string) => `Смотреть рейтинги ${name}`,
  how: {
    title: 'Кто попадает в список',
    who: 'Нужны два боя в промоушене, последний за последние 18 месяцев, и ни одного известного нам более позднего боя в другом месте. В дивизионе должно быть пять таких имён.',
    missing:
      'Мы проверили числа на прошедших боях, используя только то, что было до каждого из них. Тот, кто только что завершил карьеру или сменил промоушен, ещё может быть в списке.',
    link: 'Как устроен наш Elo',
  },
  /** The page of one promotion. */
  league: {
    metaTitle: (name: string) => `Рейтинги ${name} по Elo`,
    metaDescription: (name: string, divisions: number) =>
      `Лучшие в ${name} по нашему Elo, только по результатам и с погрешностью каждого числа. Дивизионов: ${divisions}.`,
    all: 'Все промоушены',
    title: (name: string) => `Рейтинги ${name}`,
    intro: (name: string, day: string) =>
      `Первая десятка каждого дивизиона по нашему Elo. Он учитывает все известные нам профессиональные бои, а не только бои в ${name}. Последний учтённый день боёв: ${day}.`,
    /** `points` is the usual margin of the promotion, in Elo points. */
    margin: (points: number) =>
      `Число под каждым Elo — это погрешность. В двух случаях из трёх настоящий уровень должен быть в её пределах. Здесь она обычно около ±${points}, поэтому соседей по списку часто нельзя уверенно разделить.`,
    note: 'Рекорд учитывает только бои в этом промоушене. На странице того, кто дрался в UFC, показан Elo после последнего боя там, поэтому то число может быть другим.',
  },
  table: {
    fighter: 'Боец',
    elo: 'Наш Elo',
    /** `record` is wins and losses in this promotion: "8-0". */
    record: (record: string, day: string) => `${record} здесь, последний бой: ${day}`,
  },
};
