import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Боец дня: угадайте бойца UFC',
    description:
      'Каждый день новый боец и шесть попыток. Каждая подсказывает, что верно и в какую сторону идти.',
  },
  empty: 'Первый боец дня появится после первого импорта.',
  kicker: (day) => `Боец дня · ${day}`,
  traits: {
    division: 'Дивизион',
    country: 'Страна',
    stance: 'Стойка',
    born: 'Год рождения',
    debut: (promotion) => `Дебют в ${promotion}`,
    best: 'Лучший Elo',
  },
  facts: (wins, fights, promotion, best) =>
    `Побед в ${promotion}: ${wins}, боёв: ${fights}.${best === null ? '' : ` Лучший Elo: ${best}.`}`,
  teaser: {
    title: 'Кто этот боец?',
    text: 'Один боец в день, шесть попыток. После каждой рисунок становится чётче.',
    action: 'Играть сегодня',
  },
};
