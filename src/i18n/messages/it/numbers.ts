import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('it');

/** A percentage with its article: "il 64,2%", "l'8%", "l'80,5%". */
const il = (percent: string) =>
  /^(1|11|8\d*)(\D|$)/.test(percent) ? `l'${percent}` : `il ${percent}`;

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'La UFC in numeri: come finiscono gli incontri, e il nostro Elo alla prova',
    description:
      'Come finiscono gli incontri UFC in ogni categoria e in ogni anno, e quanto spesso ha vinto davvero chi il nostro Elo vedeva avanti.',
  },
  title: 'La UFC in numeri',
  intro: (fights: number, since: string | null) =>
    `Come finiscono gli incontri, e quanto spesso ha vinto davvero chi il nostro Elo vedeva avanti.${since ? ` Su ${count(fights)} incontri dal ${since}.` : ''}`,
  empty: 'I numeri compaiono qui dopo la prima importazione di incontri.',
  count,
  /** `part` goes from 0 to 1. Italian writes the decimal with a comma. */
  percent: (part: number) => `${(100 * part).toFixed(1).replace('.', ',')}%`,
  elo: {
    title: 'Il nostro Elo ci prende?',
    text: "Prima di ogni incontro, il nostro Elo dà al numero più alto una probabilità di vittoria. Se dice 60%, quel fighter dovrebbe vincere circa 6 incontri su 10. Ecco com'è andata.",
    favored: (share: string, fights: number) =>
      `Chi vedeva avanti ha vinto ${il(share)} delle volte, su ${count(fights)} incontri.`,
    columns: {
      chance: 'Probabilità data',
      fights: 'Incontri',
      said: 'Diceva',
      won: 'Vittorie del favorito',
    },
    band: (from: number, to: number) => (to === 100 ? `${from}% o più` : `${from}%–${to}%`),
    note: (nights: number) =>
      `Solo incontri con un vincitore in cui entrambi i fighter avevano alle spalle più di ${nights} serate valide per l'Elo: prima, un numero dice poco. Ogni probabilità usa solo quello che era successo fino a quella sera. Con pochi incontri in una riga, qualche punto di differenza è fortuna. Dice chi vede avanti il nostro Elo, non chi vincerà, e non è un consiglio per le scommesse. <link>Come funziona il nostro Elo</link>`,
  },
  divisions: {
    title: 'Come finiscono gli incontri in ogni categoria',
    text: 'Tra gli uomini, più pesante è la categoria, più incontri finiscono per KO. «Giudici» vuol dire una decisione o un pareggio. I pochi che restano sono finiti per squalifica.',
    name: 'Categoria',
  },
  years: {
    title: 'Come finiscono gli incontri, anno per anno',
    text: "I primi anni avevano pochi incontri e all'inizio nessun giudice, quindi i loro numeri ballano.",
    name: 'Anno',
  },
};
