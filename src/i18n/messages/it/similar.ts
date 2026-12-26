import type { Messages } from '..';

/** "del 99,3%", "dell'80,5%", "dell'8,1%". */
const del = (share: string) =>
  /^(1|11|8\d*)(\D|$)/.test(share) ? `dell'${share}` : `del ${share}`;

/** `/fighters/<slug>/similar`: who fights like a fighter. */
export const similar: Messages['similar'] = {
  meta: {
    title: (name) => `Chi combatte come ${name}?`,
    description: (name, other) =>
      `${other} ha lo stile più vicino a ${name} tra tutti quelli che confrontiamo: tempo a terra, controllo, colpi e takedown fianco a fianco.`,
  },
  kicker: (name) => `Chi combatte come ${name}?`,
  title: {
    star: (name) => `Tra le stelle, lo stile più vicino è quello di ${name}`,
    anyone: (name) => `Lo stile più vicino è quello di ${name}`,
  },
  closerThan: 'Altri più lontani',
  men: (other, name, share) =>
    `Lo stile di ${other} è più vicino a quello di ${name} ${del(share)} degli uomini che confrontiamo.`,
  women: (other, name, share) =>
    `Lo stile di ${other} è più vicino a quello di ${name} ${del(share)} delle donne che confrontiamo.`,
  notQuality: 'Conta come combattono, non quanto sono forti.',
  percent: (share) => `${share}%`,
  habits: {
    title: 'Sette abitudini, fianco a fianco',
    intro: 'Ogni linea va dal numero più basso al più alto tra tutti quelli che confrontiamo.',
    biggest: 'La differenza più grande',
    both: (a, one, b, other) => `${a}: ${one}. ${b}: ${other}.`,
  },
  habit: {
    ground: 'Tempo a terra',
    control: 'Tempo di controllo',
    taken: 'Colpi subiti',
    takedowns: 'Tentativi di takedown',
    submissions: 'Tentativi di sottomissione',
    head: 'Quota di colpi alla testa',
    landed: 'Colpi a segno',
  },
  list: {
    stars: 'I successivi più vicini',
    everyone: 'I più vicini in assoluto',
    label: 'Con chi confrontare',
    elo: (elo) => `Elo di ${elo} o più`,
    all: 'Tutti',
    none: 'Nessun altro con un Elo così alto da confrontare. Prova la lista con tutti.',
  },
  more: {
    distance: 'Più tempo a distanza',
    clinch: 'Più tempo in clinch',
    ground: 'Più tempo a terra',
    head: 'Più colpi vanno alla testa',
    body: 'Più colpi vanno al corpo',
    leg: 'Più colpi vanno alle gambe',
    control: 'Più tempo di controllo',
    controlled: 'Più tempo sotto controllo',
    landed: 'Mette a segno più colpi',
    taken: 'Subisce più colpi',
    takedowns: 'Tenta più takedown',
    submissions: 'Tenta più sottomissioni',
    knockdowns: 'Più knockdown',
  },
  less: {
    distance: 'Meno tempo a distanza',
    clinch: 'Meno tempo in clinch',
    ground: 'Meno tempo a terra',
    head: 'Meno colpi vanno alla testa',
    body: 'Meno colpi vanno al corpo',
    leg: 'Meno colpi vanno alle gambe',
    control: 'Meno tempo di controllo',
    controlled: 'Meno tempo sotto controllo',
    landed: 'Mette a segno meno colpi',
    taken: 'Subisce meno colpi',
    takedowns: 'Tenta meno takedown',
    submissions: 'Tenta meno sottomissioni',
    knockdowns: 'Meno knockdown',
  },
  about: {
    title: (name) => `E ${name}?`,
    text: (name, share) => `Più vicino ${del(share)}. Ecco in cosa ${name} si distingue di più:`,
  },
  note: 'Dai round di questo sito con le posizioni cronometrate, per chi ha almeno sei incontri e 40 minuti. Colpi, takedown e sottomissioni sono ogni 15 minuti.',
};
