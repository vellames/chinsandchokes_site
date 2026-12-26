import type { Messages } from '..';

/** "Incontro per il titolo dei pesi leggeri". */
const titleFight = (division: string) =>
  /^pesi /i.test(division)
    ? `Incontro per il titolo dei ${division.toLowerCase()}`
    : `Incontro per il titolo · ${division}`;

/** The page of one fight, round by round. */
export const fight: Messages['fight'] = {
  meta: {
    title: (matchup: string) => `${matchup}: i cartellini, round per round`,
    description: (headline: string, dek: string, event: string, day: string) =>
      `${headline}. ${dek} ${event}, ${day}.`,
  },
  where: (event: string, division: string, isTitle: boolean, day: string) =>
    `<event>${event}</event> · ${isTitle ? titleFight(division) : division} · ${day}`,
  rematch: 'Chi vince se si affrontano oggi?',
  parts: {
    strip: 'In una striscia',
    scorecards: 'Cartellini',
    elo: 'Punti Elo',
  },
  roundByRound: 'Round per round',
  keepExploring: 'Continua a esplorare',
  strip: {
    title: "L'incontro in una striscia",
    text: 'Ogni barra pende verso il fighter a cui il nostro giudice IA ha dato il round. Più è lunga, più era sicuro.',
  },
  scorecards: {
    title: 'I cartellini',
    titleStopped: 'I cartellini al momento dello stop',
  },
  wholeFight: "Tutto l'incontro",
  lesson: 'Cosa guardare la prossima volta',
  stories: 'Articoli con i due fighter',
  more: (event: string) => `Altro da ${event}`,
  fullCard: 'Vedi la card completa',
  explore: {
    rematch: {
      title: 'Se si affrontassero oggi',
      note: 'Chi vede avanti il nostro Elo, e i numeri fianco a fianco.',
    },
    fighter: 'Elo negli anni, tutti gli incontri e statistiche.',
    ranking: {
      title: (division: string) => `Ranking ${division.toLowerCase()}`,
      note: (fighters: number) => `${fighters} fighter in tutto, secondo il nostro Elo.`,
    },
    eras: {
      title: (division: string) => `Ere: ${division.toLowerCase()}`,
      note: 'Il nostro n. 1 alla fine di ogni anno, accanto agli incontri per il titolo.',
    },
    disagreed: {
      title: 'Altre decisioni come questa',
      note: 'Tutti gli incontri in cui il nostro giudice IA ha visto un esito diverso.',
    },
    upset: {
      title: (place: number) => `N. ${place} tra le sorprese più grandi`,
      note: 'Guarda le vittorie che il nostro Elo si aspettava di meno.',
    },
  },
};
