import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Путь побед: от одного бойца UFC к любому другому',
    description:
      'А победил Б, Б победил В: самая короткая цепочка побед между двумя бойцами UFC. От Мэтта Серры до Джона Джонса — четыре шага.',
  },
  kicker: 'Путь побед',
  title: 'Победа над тем, кто победил…',
  intro: 'Выберите двух бойцов. Мы найдём самую короткую цепочку побед от одного к другому.',
  found: {
    title: (from, to, steps) =>
      steps === 1
        ? `${from}: победа над ${to}`
        : `${from} → ${to}: ${steps} ${plural('ru', steps, { one: 'шаг', few: 'шага', many: 'шагов', other: 'шага' })}`,
    text: (steps, met) =>
      steps === 1
        ? 'Без обходных путей: этот бой был на самом деле.'
        : `Цепочка из ${steps} ${plural('ru', steps, { one: 'победы', few: 'побед', many: 'побед', other: 'побед' })}, одна за другой.${met ? '' : ' Между собой на этом сайте они не дрались.'}`,
  },
  none: {
    title: (from, to) => `Пути нет: ${from} → ${to}`,
    text: 'Мы проверили каждую победу и победы всех побеждённых: цепочка туда не доходит.',
    reverse: 'Попробовать в обратную сторону',
  },
  form: { from: 'От', to: 'До', submit: 'Найти путь' },
  beat: 'победа над',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Ещё странные пути',
    pair: (from, to) => `${from} → ${to}`,
    through: (names) => `Через: ${names}`,
    steps: (steps) =>
      `${steps} ${plural('ru', steps, { one: 'шаг', few: 'шага', many: 'шагов', other: 'шага' })}`,
    surprise: 'Удивите меня',
  },
  note: 'Всегда самый короткий путь по официальным результатам боёв на этом сайте. Он есть не для каждой пары. Это игра: она ничего не говорит о том, кто бы победил.',
};
