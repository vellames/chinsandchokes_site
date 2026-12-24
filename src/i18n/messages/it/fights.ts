import type { Messages } from '..';

const number = (n: number) => n.toLocaleString('it');
/** "al 9 mag 2026", "all'8 mag 2026". */
const al = (day: string) => (/^(1|11|8\d*)(\D|$)/.test(day) ? `all'${day}` : `al ${day}`);

/** The list of fights (`/fights`), a year of events and one event. `since` is the year of our oldest event. */
export const fights: Messages['fights'] = {
  meta: {
    title: (since: string | undefined) =>
      since ? `Incontri UFC dal ${since}, round per round` : 'Incontri UFC, round per round',
    description: (since: string | undefined) =>
      `Risultati, cartellini ufficiali e il nostro giudice IA per ogni incontro UFC${since ? ` dal ${since}` : ''}. Trova il round che ha deciso tutto.`,
  },
  title: (since: string) => `Tutti gli incontri UFC dal ${since}, round per round`,
  intro:
    "Guarda i cartellini ufficiali accanto al nostro giudice IA, e trova il round che ha deciso l'incontro.",
  empty: {
    title: 'Le analisi degli incontri stanno arrivando',
    text: 'Le prime card arrivano qui a breve.',
  },
  agreement: {
    figure: (sameWinner: number, decisions: number) =>
      `${number(sameWinner)} su ${number(decisions)}`,
    text: 'decisioni in cui il nostro giudice IA ha indicato lo stesso vincitore dei giudici ufficiali.',
    note: (day: string) =>
      `Eventi UFC fino ${al(day)}. Quando l'abbiamo costruito, aveva già visto la maggior parte di questi cartellini.`,
  },
  disagreements: {
    title: 'Dove ha visto un esito diverso',
    official: (result: string) => `Ufficiale: <b>${result}</b>`,
    ai: (card: string | null) => `Il nostro giudice IA: <b>${card ?? ''}</b>`,
  },
  eventDay: (event: string, day: string) => `${event}, ${day}`,
  browse: {
    label: 'Sfoglia gli incontri',
    results: (total: number, name: string | null) =>
      `${number(total)} ${total === 1 ? 'incontro' : 'incontri'}${name ? ` per «${name}»` : ''}`,
    search: 'Cerca un fighter',
    submit: 'Cerca',
    filter: 'Filtra gli incontri',
    filters: {
      all: 'Tutti',
      decisions: 'Ai cartellini',
      finishes: 'Finalizzazioni',
      disagreed: 'Giudice IA in disaccordo',
    },
    none: (since: string) =>
      `Nessun incontro UFC dal ${since} corrisponde. Controlla come è scritto, oppure <link>ricomincia da capo</link>.`,
  },
  events: {
    title: (year: string) => `Eventi del ${year}`,
    earlier: 'Anni precedenti',
  },
  year: {
    meta: {
      title: (year: string) => `Eventi UFC del ${year}: risultati e cartellini`,
      description: (events: number, year: string) =>
        `Gli eventi UFC, Contender Series e Road to UFC del ${year} che seguiamo, ${events} in tutto, con risultati, cartellini ufficiali e il nostro giudice IA.`,
    },
    back: 'Tutti gli incontri',
    title: (year: string) => `Eventi del ${year}`,
    other: 'Altri anni',
  },
  event: {
    meta: {
      title: (event: string) => `${event}: i cartellini, round per round`,
      description: (fightCount: number, event: string, day: string) =>
        `Gli incontri di ${event} (${day}), ${fightCount} in tutto: risultati, cartellini ufficiali e il nostro giudice IA.`,
    },
    where: (day: string, place: string) =>
      `<link>Tutti gli incontri</link> · ${day}${place ? ` · ${place}` : ''}`,
    disagreed: (matchups: string) =>
      `Il nostro giudice IA ha visto un esito diverso in ${matchups}.`,
  },
};
