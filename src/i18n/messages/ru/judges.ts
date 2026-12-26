import { plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('ru');
const fights = (n: number) =>
  `${count(n)} ${plural('ru', n, { one: 'бой', few: 'боя', many: 'боёв', other: 'боя' })}`;

/** The first and the last year on a judge's cards: "2019 год", "2012–2026 годы". */
const years = (from: string, to: string) => (from === to ? `${from} год` : `${from}–${to} годы`);

/** "a", "a и b", "a, b и c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} и ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: 'Судьи UFC в цифрах: кто с кем сходится',
    description:
      'Как часто каждый официальный судья UFC отдаёт раунд тому же бойцу, что и другие судьи и наш ИИ-судья.',
  },
  title: 'Судьи UFC в цифрах',
  /** `<link>` goes to the page that explains our AI judge. */
  intro:
    'Как часто каждый официальный судья отдаёт раунд тому же бойцу, что и судьи, сидящие рядом, и наш ИИ-судья. <link>Как работает наш ИИ-судья</link>',
  empty: 'Судьи появятся здесь после первого импорта боёв с судейскими записками.',
  field: {
    title: 'Все судьи вместе',
    text: (rounds: number, scored: number, judges: number) =>
      `Раундов: ${count(rounds)}. Боёв, дошедших до решения судей: ${count(scored)}. Судей: ${count(judges)}. Наш ИИ-судья учился на большинстве этих раундов, поэтому его цифра здесь немного завышена: честный тест — на его странице.`,
    /** Each one ends a sentence that starts with a percentage: "86.4% of the time, ...". */
    facts: {
      peers: 'раундов два официальных судьи отдают одному и тому же бойцу',
      ai: 'раундов наш ИИ-судья отдаёт тому же бойцу, что и официальный судья',
      alone: 'раундов судья отдаёт не так, как двое других',
    },
  },
  table: {
    title: 'Судья за судьёй',
    /** `enough` is the fewest fights a judge needs to be in the table. */
    text: (enough: number) =>
      `Судьи, у которых не меньше ${enough} боёв, сначала те, у кого боёв больше. Это не рейтинг того, кто судит лучше: соглашаться с остальными — не то же самое, что быть правым, а судьи, которым чаще достаются близкие бои, расходятся чаще. Разница в пункт-другой — это шум.`,
    /** Column headers. */
    columns: {
      judge: 'Судья',
      peers: 'Как другие судьи',
      ai: 'Как наш ИИ-судья',
      alone: 'В меньшинстве',
    },
    /** Under a judge's name: how many fights, and the first and last year. */
    career: (scored: number, from: string, to: string) =>
      `${fights(scored)}, ${from === to ? from : `${from}–${to}`}`,
    more: (judges: number, enough: number) =>
      `Ещё судьи, у которых меньше ${enough} боёв: ${count(judges)}. При таком малом числе цифры скачут от случая к случаю, поэтому в таблицу они не попали.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}: судья UFC в цифрах`,
    /** `peers` and `ai` are percentages already written out: "86.4%". */
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name}: ${fights(scored)} UFC в роли судьи. Тот же победитель раунда, что у другого официального судьи, — ${peers} раундов; что у нашего ИИ-судьи — ${ai}.`,
    all: 'Все судьи',
    /** `from` and `to` are the first and the last year on the cards we have. */
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `Официальный судья UFC. Боёв, дошедших до решения судей: ${count(scored)}. Раундов: ${count(rounds)}. ${years(from, to)}.`,
    /** The label of the three numbers, for screen readers. */
    numbers: (name: string) => `${name}: цифры`,
    /** Each one ends a sentence that starts with a percentage. */
    facts: {
      peers: 'раундов — тот же победитель, что у другого официального судьи',
      ai: 'раундов — тот же победитель, что у нашего ИИ-судьи',
      alone: 'раундов — в меньшинстве против двух других судей',
    },
    /** The same percentage for every judge together. */
    allJudges: (share: string) => `Все судьи: ${share}`,
    /** `<link>` goes to the page that explains our AI judge. */
    caveat: {
      few: 'При таком малом числе боёв эти цифры скачут от случая к случаю: один раунд сдвигает их на несколько пунктов. <link>Как работает наш ИИ-судья</link>',
      enough:
        'Соглашаться с остальными — не то же самое, что быть правым, а судья, которому чаще достаются близкие бои, расходится чаще. <link>Как работает наш ИИ-судья</link>',
    },
    split: {
      title: 'Когда записки расходятся',
      none: 'В записках этого судьи, которые у нас есть, нет ни раздельных решений, ни решений большинства.',
      text: 'Раздельные решения и решения большинства: три записки не назвали одного и того же победителя.',
      /** How many split fights, and in how many this judge's card had the winner ahead, the loser ahead or a draw. */
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. В записке этого судьи: ${list(
          [
            had.winner > 0 && `впереди победитель боя — ${had.winner}`,
            had.loser > 0 && `впереди проигравший — ${had.loser}`,
            had.draw > 0 && `ничья — ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      /** The label of the list, for screen readers. */
      label: 'Разошедшиеся записки',
      recent: (shown: number) => `Самые свежие: ${shown}.`,
      beat: (winner: string, loser: string) => `${winner} побеждает ${loser}`,
      /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      /** Who this judge's card had ahead. */
      side: { winner: 'За победителя', loser: 'За проигравшего', draw: 'Ничья' },
    },
  },
};
