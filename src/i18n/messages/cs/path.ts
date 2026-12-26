import { plural } from '@/core/format';
import type { Messages } from '..';

const steps = (n: number) =>
  `${n} ${plural('cs', n, { one: 'krok', few: 'kroky', other: 'kroků' })}`;

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Cesta k výhře: od jednoho bojovníka UFC k jinému',
    description:
      'A porazil B, který porazil C: nejkratší řetězec výher mezi dvěma bojovníky UFC. Matt Serra se k Jonu Jonesovi dostane na čtyři kroky.',
  },
  kicker: 'Cesta k výhře',
  /** Before the reader picks anyone. */
  title: 'Kdo porazil někoho, kdo porazil…',
  intro: 'Vyberte dva bojovníky. Najdeme nejkratší řetězec výher od jednoho k druhému.',
  found: {
    title: (from, to, n) =>
      n === 1
        ? `${from} poráží ${to}`
        : `${from} poráží ${to}, na ${plural('cs', n, { one: `${n} krok`, few: `${n} kroky`, other: `${n} kroků` })}`,
    text: (n, met) =>
      n === 1
        ? 'Žádná oklika: tohle se opravdu stalo.'
        : `Řetězec ${n} výher, jedna za druhou.${met ? '' : ' Ti dva se spolu na tomto webu nikdy neutkali.'}`,
  },
  none: {
    title: (from, to) => `Žádná cesta: ${from} → ${to}`,
    text: 'Projděte každou výhru a výhry všech poražených, a stejně tam nedojdete.',
    reverse: 'Zkuste to obráceně',
  },
  form: { from: 'Od koho', to: 'Ke komu', submit: 'Najít cestu' },
  /** Between two fighters of the chain. */
  beat: 'poráží',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Další podivné cesty',
    pair: (from, to) => `${from} → ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names) => `Přes: ${names}`,
    steps,
    surprise: 'Překvapte mě',
  },
  note: 'Vždy nejkratší cesta, podle oficiálních výsledků zápasů na tomto webu. Ne každá dvojice nějakou má. Je to hra: neříká nic o tom, kdo by vyhrál.',
};
