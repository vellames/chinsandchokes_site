import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: "Record UFC secondo l'Elo: i numeri migliori e le sorprese più grandi",
    description:
      "L'Elo più alto mai raggiunto in UFC, e le vittorie che il nostro Elo si aspettava di meno.",
  },
  title: "Record secondo l'Elo",
  intro:
    'I numeri migliori mai raggiunti in UFC, e le vittorie che il nostro Elo si aspettava di meno. <link>Come funziona il nostro Elo</link>',
  empty: 'I record compaiono qui dopo il primo aggiornamento dei rating.',
  upsets: {
    title: 'Le sorprese più grandi',
    text: "La probabilità è quella che il nostro Elo dava a chi ha vinto subito prima dell'incontro. Entrambe le parti avevano alle spalle almeno tre serate valide per l'Elo.",
    beat: (winner: string, loser: string) => `${winner} ha battuto ${loser}`,
    where: (how: string, event: string, day: string) => `${how}. ${event}, ${day}`,
    percent: (value: number) => `${value}%`,
    chance: 'probabilità',
  },
  peaks: {
    title: "L'Elo più alto mai raggiunto",
    text: 'Il numero migliore di ogni fighter subito dopo un incontro, usando solo quello che era successo fino a quella sera.',
    after: (event: string, day: string) => `Dopo ${event}, ${day}`,
  },
  years: {
    title: 'Il miglior Elo di ogni anno',
    text: "Tra chi ha combattuto quell'anno, il numero più alto dopo l'ultimo incontro dell'anno.",
  },
};
