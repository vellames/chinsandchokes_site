import type { Messages } from '..';

/** `/records`: the best numbers and the biggest upsets. */
export const records: Messages['records'] = {
  meta: {
    title: 'UFC-rekord enligt Elo: bästa siffrorna och största skrällarna',
    description:
      'Den högsta Elo som någon UFC-fighter har nått, och vinsterna som vår Elo väntade sig minst.',
  },
  title: 'Rekord enligt Elo',
  /** `<link>` goes to the page that explains our Elo. */
  intro:
    'De bästa siffrorna som någon UFC-fighter har nått, och vinsterna som vår Elo väntade sig minst. <link>Så funkar vår Elo</link>',
  empty: 'Rekorden dyker upp här efter den första uppdateringen av rankingen.',
  upsets: {
    title: 'De största skrällarna',
    text: 'Chansen är den som vår Elo gav vinnaren precis före matchen. Båda hade minst tre rankade kvällar bakom sig.',
    beat: (winner, loser) => `${winner} slog ${loser}`,
    /** `how` is how the fight ended, a sentence without its full stop; `day` is the date written out. */
    where: (how, event, day) => `${how}. ${event}, ${day}`,
    percent: (value) => `${value}\u00a0%`,
    /** Under the percentage. Must stay short. */
    chance: 'chans',
  },
  peaks: {
    title: 'Högsta Elo som någonsin nåtts',
    text: 'Varje fighters bästa siffra direkt efter en match, med bara det som hade hänt fram till den kvällen.',
    after: (event, day) => `Efter ${event}, ${day}`,
  },
  years: {
    title: 'Bästa Elo varje år',
    text: 'Bland alla som gick match det året, den högsta siffran efter årets sista match.',
  },
};
