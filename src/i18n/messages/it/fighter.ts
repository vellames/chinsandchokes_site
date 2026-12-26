import type { Messages } from '..';

/** The page of one fighter. */
export const fighter: Messages['fighter'] = {
  meta: {
    title: (name: string) => `${name}: record, statistiche e tutti gli incontri`,
    description: (name: string, record: string | null, fights: number) =>
      `${name}${record ? ` ha un record di ${record} da professionista` : ''}. ${fights} ${fights === 1 ? 'incontro' : 'incontri'} round per round, con i cartellini ufficiali e il nostro giudice IA.`,
  },
  compare: 'Confronta con un altro fighter',
  parts: {
    elo: 'Elo negli anni',
    numbers: 'Statistiche',
    teams: 'Team',
  },
  everyFight: 'Tutti gli incontri',
  keepExploring: 'Continua a esplorare',
  fights: {
    /** «Perché» and «Prima del prossimo» are the labels of the list under it (`profileParts.careerList`). */
    elo: "Quanto è valsa ogni serata nel nostro Elo. Apri «Perché» per vedere da dove sono arrivati i punti. «Prima del prossimo» è come si è mosso il numero tra un incontro e l'altro: quando un vecchio avversario vince, l'incontro con lui conta di più, e quando perde, di meno.",
    elsewhere:
      'Ci sono anche gli incontri in altre promotion. Nel nostro Elo contano il 41% di un incontro in UFC, e compaiono in «Prima del prossimo» e nel numero con cui arriva chi esordisce.',
    older: (fights: number) => `Mostra ${fights} incontri più vecchi`,
    note: "I punti e l'Elo successivo usano solo quello che era successo fino a quella sera. Contano anche i risultati della stessa serata, quindi ogni tanto una vittoria costa qualche punto. No contest e squalifiche non contano. I vecchi tornei avevano più incontri a sera: la variazione di tutta la serata è sull'ultimo.",
  },
  stories: (name: string) => `Articoli su ${name}`,
  explore: {
    rival: {
      title: (name: string, rival: string) => `${name} vs. ${rival}`,
      note: (rival: string, rank: number) =>
        `Chi vede avanti oggi il nostro Elo. ${rival} è al n. ${rank} del nostro ranking.`,
    },
    ranking: {
      title: (division: string) => `Ranking ${division.toLowerCase()}`,
      note: (fighters: number) => `${fighters} fighter in tutto, secondo il nostro Elo.`,
    },
    eras: {
      title: (division: string) => `Ere: ${division.toLowerCase()}`,
      note: 'Il nostro n. 1 alla fine di ogni anno, accanto agli incontri per il titolo.',
    },
    peak: {
      title: (place: number) => `N. ${place} tra gli Elo più alti di sempre`,
      note: 'Guarda i numeri migliori e le sorprese più grandi.',
    },
    disagreed: {
      title: "Dove il nostro giudice IA non era d'accordo",
      note: (decisions: number) =>
        `${decisions} ${decisions === 1 ? 'decisione' : 'decisioni'} con un esito diverso.`,
    },
  },
  jsonLd: {
    jobTitle: 'Fighter di arti marziali miste',
    height: (inches: number) => `${inches} in`,
  },
};
