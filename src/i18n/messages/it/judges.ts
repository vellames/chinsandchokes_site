import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('it');
const fights = (n: number) => `${count(n)} ${n === 1 ? 'incontro' : 'incontri'}`;

/** A percentage with its article: "il 45%", "l'8%", "l'86,4%". */
const il = (percent: string) =>
  /^(1|11|8\d*)(\D|$)/.test(percent) ? `l'${percent}` : `il ${percent}`;

/** "a", "a e b", "a, b e c". */
const list = (parts: readonly string[]) =>
  parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} e ${parts.at(-1)}`;

/** `/judges` and the page of one official judge (`/judges/<slug>`). */
export const judges: Messages['judges'] = {
  meta: {
    title: "I giudici UFC in numeri: chi è d'accordo con chi",
    description:
      'Quanto spesso ogni giudice ufficiale UFC dà un round allo stesso fighter degli altri giudici, e del nostro giudice IA.',
  },
  title: 'I giudici UFC in numeri',
  intro:
    'Quanto spesso ogni giudice ufficiale dà un round allo stesso fighter dei giudici seduti accanto, e del nostro giudice IA. <link>Come funziona il nostro giudice IA</link>',
  empty: 'I giudici compaiono qui dopo la prima importazione di incontri con i cartellini.',
  field: {
    title: 'Tutti i giudici insieme',
    text: (rounds: number, scored: number, judges: number) =>
      `Da ${count(rounds)} round di ${count(scored)} incontri arrivati ai cartellini, valutati da ${count(judges)} giudici. Il nostro giudice IA ha imparato dalla maggior parte di questi round, quindi qui il suo numero è un po' gonfiato: il test corretto è nella sua pagina.`,
    /** Each one ends a sentence that starts with a percentage: "86,4% delle volte, ...". */
    facts: {
      peers: 'delle volte, due giudici ufficiali danno un round allo stesso fighter',
      ai: 'delle volte, il nostro giudice IA lo dà allo stesso fighter di un giudice ufficiale',
      alone: 'delle volte, un giudice resta in minoranza contro gli altri due',
    },
  },
  table: {
    title: 'Giudice per giudice',
    text: (enough: number) =>
      `I giudici con ${enough} incontri o più, a partire da chi ne ha di più. Non è una classifica di chi giudica meglio: essere d'accordo con gli altri non vuol dire avere ragione, e chi riceve più incontri equilibrati sarà in disaccordo più spesso. Un punto o due di differenza sono rumore.`,
    columns: {
      judge: 'Giudice',
      peers: 'Come gli altri giudici',
      ai: 'Come il nostro giudice IA',
      alone: 'In minoranza',
    },
    career: (scored: number, from: string, to: string) =>
      `${fights(scored)}, ${from === to ? from : `dal ${from} al ${to}`}`,
    more: (judges: number, enough: number) =>
      `Altri ${count(judges)} giudici hanno valutato meno di ${enough} incontri. Con così pochi, i numeri oscillano per caso, quindi restano fuori dalla tabella.`,
  },
  judge: {
    metaTitle: (name: string) => `${name}: giudice UFC in numeri`,
    metaDescription: (name: string, scored: number, peers: string, ai: string) =>
      `${name} ha giudicato ${scored} ${scored === 1 ? 'incontro' : 'incontri'} UFC. Stesso vincitore del round di un altro giudice ufficiale ${il(peers)} delle volte, e del nostro giudice IA ${il(ai)}.`,
    all: 'Tutti i giudici',
    intro: (scored: number, rounds: number, from: string, to: string) =>
      `Giudice ufficiale in ${count(scored)} ${scored === 1 ? 'incontro UFC arrivato' : 'incontri UFC arrivati'} ai cartellini, ${count(rounds)} round in tutto, ${from === to ? `nel ${from}` : `dal ${from} al ${to}`}.`,
    numbers: (name: string) => `I numeri di ${name}`,
    facts: {
      peers: 'delle volte, stesso vincitore del round di un altro giudice ufficiale',
      ai: 'delle volte, stesso vincitore del round del nostro giudice IA',
      alone: 'delle volte, in minoranza contro gli altri due giudici',
    },
    allJudges: (share: string) => `Tutti i giudici: ${share}`,
    caveat: {
      few: 'Con così pochi incontri, questi numeri oscillano per caso: un solo round li sposta di diversi punti. <link>Come funziona il nostro giudice IA</link>',
      enough:
        "Essere d'accordo con gli altri non vuol dire avere ragione, e un giudice che riceve più incontri equilibrati sarà in disaccordo più spesso. <link>Come funziona il nostro giudice IA</link>",
    },
    split: {
      title: 'Quando i cartellini si dividono',
      none: 'Nessuna decisione non unanime o a maggioranza nei cartellini che abbiamo di questo giudice.',
      text: 'Decisioni non unanimi e a maggioranza, in cui i tre cartellini non indicavano lo stesso vincitore.',
      summary: (
        scored: number,
        had: { readonly winner: number; readonly loser: number; readonly draw: number },
      ) =>
        `${fights(scored)}. Sul suo cartellino: ${list(
          [
            had.winner > 0 && `avanti chi ha vinto in ${had.winner}`,
            had.loser > 0 && `avanti chi ha perso in ${had.loser}`,
            had.draw > 0 && `pareggio in ${had.draw}`,
          ].filter((part) => part !== false),
        )}.`,
      label: 'Cartellini divisi',
      recent: (shown: number) => `Solo i più recenti (${shown}).`,
      beat: (winner: string, loser: string) => `${winner} ha battuto ${loser}`,
      where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
      side: { winner: 'Per chi ha vinto', loser: 'Per chi ha perso', draw: 'Pareggio' },
    },
  },
};
