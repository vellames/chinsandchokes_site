import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Kämpfer des Tages: Errate den UFC-Kämpfer',
    description:
      'Jeden Tag ein neuer Kämpfer zum Erraten, in sechs Versuchen. Jeder Versuch zeigt dir, was stimmt und in welche Richtung es geht.',
  },
  empty: 'Der erste Kämpfer des Tages kommt nach dem ersten Import.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day) => `Kämpfer des Tages · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Klasse',
    country: 'Land',
    stance: 'Auslage',
    born: 'Geboren',
    /** `promotion` is "UFC". */
    debut: (promotion) => `${promotion}-Debüt`,
    best: 'Bestes Elo',
  },
  /** Under the answer. */
  facts: (wins, fights, promotion, best) =>
    `${wins} ${plural('de', wins, { one: 'Sieg', other: 'Siege' })} in ${fights} ${promotion}-${plural('de', fights, { one: 'Kampf', other: 'Kämpfen' })}.${best === null ? '' : ` Bestes Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: 'Wer ist das?',
    text: 'Ein Kämpfer pro Tag, sechs Versuche. Die Zeichnung wird nach jedem schärfer.',
    action: 'Heute spielen',
  },
};
