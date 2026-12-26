import { formatNumber } from '@/core/format';
import type { Messages } from '..';

/** `/closest-fights`: the fights that split the judges the most. */
export const closest: Messages['closest'] = {
  meta: {
    title: 'Gli incontri UFC più tirati di sempre',
    description:
      'Le decisioni che hanno diviso di più i giudici, con il vincitore secondo ciascun giudice, round per round.',
  },
  title: 'Gli incontri più tirati di sempre',
  intro: (alike, split, rounds) => {
    const which = split === rounds ? `tutti i ${rounds} round` : `${split} round su ${rounds}`;
    return alike === 1
      ? `Un solo incontro nei nostri dati ha diviso i giudici in ${which}.`
      : `${alike} incontri nei nostri dati hanno diviso i giudici in ${which}. Questo è quello che ha lasciato più dubbi al nostro giudice IA.`;
  },
  empty: 'Gli incontri più tirati arrivano qui dopo la prima importazione.',
  where: (result, event, day) => `${result}. ${event}, ${day}.`,
  rounds: 'Chi ha vinto ogni round',
  roundByRound: 'Guardalo round per round',
  list: {
    rest: 'Il resto della lista',
    titles: 'Gli incontri per il titolo più tirati',
    of: (name) => `I più tirati: ${name}`,
    filter: 'Quali incontri',
    all: 'Tutti gli incontri',
    titleFights: 'Incontri per il titolo',
    byDivision: 'Per categoria',
    byYear: 'Per anno',
    split: (split, rounds) => `${split} su ${rounds}`,
    splitNote: 'round hanno diviso i giudici',
    sure: (percent) => `${percent}%`,
    sureNote: 'sicurezza del nostro giudice IA',
    none: 'Nessun incontro così con tutti i cartellini nei nostri dati.',
  },
  note: (total) =>
    `Da ${formatNumber(total, 'it')} decisioni con i punteggi di ogni giudice round per round e quelli del nostro giudice IA. L'ordine segue il numero di round in cui i giudici hanno visto vincitori diversi, poi i dubbi del nostro giudice IA. Tirato non vuol dire sbagliato.`,
};
