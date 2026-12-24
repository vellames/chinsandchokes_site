import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Confronta due fighter UFC',
    description:
      'Scegli due fighter qualsiasi: chi vede avanti il nostro Elo, i numeri fianco a fianco e gli avversari in comune.',
  },
  title: 'Confronta due fighter',
  intro:
    "Scopri chi vede avanti il nostro Elo, i numeri fianco a fianco e com'è andata contro gli avversari in comune.",
  same: 'È lo stesso fighter due volte. Scegli un altro nome per uno dei due lati.',
  which: (name: string) => `Quale «${name}»?`,
  none: (name: string) =>
    `Nessun fighter corrisponde a «${name}». Controlla come è scritto, o prova solo con il cognome.`,
  notListed: 'Non è in elenco? Scrivi il nome completo.',
  topTwo: 'Il nostro n. 1 contro il nostro n. 2',
  versus: (a: string, b: string) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      title: (a: string, b: string, favored: boolean) =>
        `${a} vs. ${b}: ${favored ? 'chi vede avanti il nostro Elo' : 'fianco a fianco'}`,
      description: (a: string, b: string) =>
        `${a} e ${b} fianco a fianco: Elo, record, allungo, colpi, takedown e avversari in comune.`,
    },
    share: (a: string, b: string, favored: boolean) =>
      `${a} vs. ${b}${favored ? ': chi vince?' : ', fianco a fianco'}`,
    onThisPage: 'In questa pagina',
    parts: {
      tape: 'Dati a confronto',
      meetings: 'I precedenti',
      shared: 'Avversari in comune',
      latest: 'Ultimi incontri',
      careers: 'Elo negli anni',
    },
    metTimes: (times: number) => `${times} precedenti`,
    eventDay: (event: string, day: string) => `${event}, ${day}`,
    gaps: {
      title: 'Dove sono più distanti',
      text: 'Le differenze più ampie tra i due, dai numeri qui sotto.',
    },
    shared: {
      title: (opponents: number) =>
        opponents === 1 ? 'Un avversario in comune' : `${opponents} avversari in comune`,
      against: 'Contro',
    },
    careers: {
      title: 'Due carriere nel nostro Elo',
      text: 'Il nostro Elo subito dopo ogni incontro.',
      chart: (a: string, b: string) => `Elo di ${a} e ${b} dopo ogni incontro`,
    },
    chanceNote:
      'La probabilità viene solo dal nostro Elo: chi ha battuto chi, e come. Non sa nulla di stili, infortuni, età o incontri accettati con poco preavviso. In un test sugli incontri dal 2021, i favoriti a cui davamo dal 60% al 70% hanno vinto il 66% delle volte. Non è un consiglio per le scommesse.',
  },
};
