import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Petarung hari ini: tebak petarung UFC',
    description:
      'Satu petarung baru untuk ditebak setiap hari, dalam enam percobaan. Setiap tebakan memberi tahu apa yang sudah benar dan ke arah mana harus mencari.',
  },
  empty: 'Petarung hari ini yang pertama muncul setelah impor pertama.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day: string) => `Petarung hari ini · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Divisi',
    country: 'Negara',
    stance: 'Kuda-kuda',
    born: 'Lahir',
    /** `promotion` is "UFC". */
    debut: (promotion: string) => `Debut ${promotion}`,
    best: 'Elo terbaik',
  },
  /** Under the answer. */
  facts: (wins: number, fights: number, promotion: string, best: number | null) =>
    `${wins} kemenangan dalam ${fights} pertarungan di ${promotion}.${best === null ? '' : ` Elo terbaik: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: 'Siapa petarung ini?',
    text: 'Satu petarung sehari, enam tebakan. Gambarnya makin jelas setelah setiap tebakan.',
    action: 'Main hari ini',
  },
};
