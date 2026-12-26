import { plural } from '@/core/format';
import type { Messages } from '..';

/** A division inside a sentence: "лёгкий вес", but "P4P, мужчины" stays as it is. */
const lower = (text: string) =>
  /^[А-ЯЁ][а-яё]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}: рекорд, статистика и все бои`,
    /** `record` is the professional record in figures, like "16–1", when we know it. */
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? `: ${record} в профессионалах` : ''}. ${fights} ${plural('ru', fights, { one: 'бой', few: 'боя', many: 'боёв', other: 'боя' })} раунд за раундом, с официальными судейскими записками и нашим ИИ-судьёй.`,
  },
  /** The main button. */
  compare: 'Сравнить с другим бойцом',
  /** The chips that jump to a part of the page; keep them short. */
  parts: {
    elo: 'Elo по годам',
    numbers: 'Статистика',
    teams: 'Команды',
  },
  /** A chip and the title of its section. */
  everyFight: 'Все бои',
  /** A chip and the title of its section. */
  keepExploring: 'Что ещё посмотреть',
  fights: {
    /** For a fighter with an Elo. "Why" and "Before the next" are labels of the list under it. */
    elo: 'Сколько очков нашего Elo принёс или отнял каждый вечер. Откройте «Почему», чтобы увидеть, откуда взялись очки. «До следующего боя» — это то, как число менялось между боями: когда прошлый соперник побеждает, бой с ним весит больше, а когда проигрывает — меньше.',
    /** For a fighter who also fought outside the UFC. */
    elsewhere:
      'Бои в других лигах здесь тоже есть. В нашем Elo они весят 41% от боя в UFC и видны в строке «До следующего боя» и в числе, с которым приходит новичок.',
    older: (fights: number) => `Показать более ранние бои: ${fights}`,
    note: 'Очки и Elo после боя учитывают только то, что случилось к тому вечеру. Результаты того же вечера тоже идут в счёт, так что изредка победа отнимает несколько очков. Несостоявшиеся бои и дисквалификации не учитываются. На старых турнирах бывало по несколько боёв за вечер: изменение за весь вечер стоит у последнего.',
  },
  stories: (name: string) => `Материалы, где есть ${name}`,
  /** The links at the end: each has a title and a line under it. */
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs ${rival}`,
      /** `rank` is the rival's place in our ranking of the division. */
      note: (rival: string, rank: number) =>
        `Кто сегодня фаворит по нашему Elo. ${rival} — наш № ${rank}.`,
    },
    ranking: {
      title: (division: string) => `Рейтинг: ${lower(division)}`,
      note: (fighters: number) => `Все бойцы (${fighters}), по нашему Elo.`,
    },
    eras: {
      title: (division: string) => `Эры: ${lower(division)}`,
      note: 'Наш № 1 на конец каждого года, рядом с титульными боями.',
    },
    peak: {
      /** `place` is where the fighter stands in our list of the highest Elo ever. */
      title: (place: number) => `№ ${place} по самому высокому Elo в истории`,
      note: 'Посмотрите лучшие числа и самые громкие апсеты.',
    },
    disagreed: {
      title: 'Где наш ИИ-судья не согласился',
      note: (decisions: number) =>
        `${decisions} ${plural('ru', decisions, { one: 'решение', few: 'решения', many: 'решений', other: 'решения' })} с другим победителем.`,
    },
  },
  /** For search engines (schema.org), not shown on the page. */
  jsonLd: {
    jobTitle: 'Боец смешанных единоборств',
    height: (inches: number) =>
      `${inches} ${plural('ru', inches, { one: 'дюйм', few: 'дюйма', many: 'дюймов', other: 'дюйма' })}`,
  },
};
