import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'Самые равные бои в истории UFC',
    description:
      'Решения, которые сильнее всего разделили судей: кого каждый видел победителем, раунд за раундом.',
  },
  title: 'Самые равные бои в истории',
  intro: (alike, split, rounds) => {
    const which =
      split === rounds ? `во всех раундах (${rounds})` : `в ${split} из ${rounds} раундов`;
    return alike === 1
      ? `Только один бой в наших данных разделил судей ${which}.`
      : `Боёв, где судьи разошлись ${which}, в наших данных ${alike}. В этом наш ИИ-судья сомневался больше всего.`;
  },
  empty: 'Самые равные бои появятся здесь после первого импорта.',
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  rounds: 'Кто выиграл каждый раунд',
  roundByRound: 'Смотреть по раундам',
  list: {
    rest: 'Остальной список',
    titles: 'Самые равные титульные бои',
    of: (name) => `Самые равные: ${name}`,
    filter: 'Какие бои',
    all: 'Все бои',
    titleFights: 'Титульные бои',
    byDivision: 'По дивизионам',
    byYear: 'По годам',
    split: (split, rounds) => `${split} из ${rounds}`,
    splitNote: 'раундов разделили судей',
    sure: (percent) => `${percent}%`,
    sureNote: 'уверенность нашего ИИ-судьи',
    none: 'Такого боя со всеми записками в наших данных нет.',
  },
  note: (total) =>
    `Решений с оценками каждого судьи по раундам и с оценками нашего ИИ-судьи: ${formatNumber(total, 'ru')}. Порядок — по числу раундов, где судьи видели разных победителей, затем по сомнениям нашего ИИ-судьи. Равный бой не значит неверное решение.`,
};
