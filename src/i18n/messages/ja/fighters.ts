import type { Messages } from '..';

/** The list of every fighter (`/fighters`), with the search by name and by first letter. */
export const fighters: Messages['fighters'] = {
  meta: {
    title: '選手：戦績、スタッツ、全試合',
    description:
      'UFCで戦ったことのある選手なら誰でも探せます。プロ戦績、スタッツ、ラウンドごとの各試合。',
  },
  title: '選手',
  intro:
    'UFC、Contender Series、Road to UFCで戦ったことのある全選手です。名前を開くと、戦績、数字、各試合を見られます。',
  search: '選手名',
  submit: '検索',
  /** The name of the row of letters, for screen readers. */
  letters: '名前（ファーストネーム）の頭文字',
  /** `name` is what the reader typed and `letter` the letter picked: one of them at most. */
  results: (total: number, name: string | null, letter: string | null) =>
    `${name ? `「${name}」の検索結果：` : ''}${letter ? `${letter.toUpperCase()}で始まる選手：` : ''}${total.toLocaleString('ja')}人`,
  none: '当てはまる選手がいません。つづりを確かめるか、姓だけで試してください。',
  /** The links to the page before and the page after. */
  previous: '前へ',
  next: '次へ',
};
