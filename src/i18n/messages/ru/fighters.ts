import { plural } from '@/core/format';
import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: 'Бойцы: рекорды, статистика и все бои',
    description:
      'Найдите любого бойца, который дрался в UFC: профессиональный рекорд, статистика и каждый бой раунд за раундом.',
  },
  title: 'Бойцы',
  intro:
    'Все, кто дрался в UFC, на Contender Series или на Road to UFC. Откройте имя, чтобы увидеть рекорд, цифры и каждый бой.',
  search: 'Имя бойца',
  submit: 'Искать',
  /** The name of the row of letters, for screen readers. */
  letters: 'Первая буква имени',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${total.toLocaleString('ru')} ${plural('ru', total, { one: 'боец', few: 'бойца', many: 'бойцов', other: 'бойца' })}${name ? ` по запросу «${name}»` : ''}${letter ? ` на букву ${letter.toUpperCase()}` : ''}`,
  none: 'Никого не нашлось. Проверьте написание или введите только фамилию.',
  /** The links to the page before and the page after. */
  previous: 'Назад',
  next: 'Вперёд',
};
