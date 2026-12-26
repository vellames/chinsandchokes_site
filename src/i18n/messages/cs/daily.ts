import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Bojovník dne: uhodněte bojovníka UFC',
    description:
      'Každý den nový bojovník k uhodnutí, na šest pokusů. Každý pokus napoví, co sedí a kterým směrem jít.',
  },
  empty: 'První bojovník dne přijde po prvním importu.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day) => `Bojovník dne · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Divize',
    country: 'Země',
    stance: 'Postoj',
    born: 'Narození',
    /** `promotion` is "UFC". */
    debut: (promotion) => `Debut v ${promotion}`,
    best: 'Nejvyšší Elo',
  },
  /** Under the answer. */
  facts: (wins, fights, promotion, best) =>
    `${wins} ${plural('cs', wins, { one: 'výhra', few: 'výhry', other: 'výher' })} v ${promotion}, zápasů celkem: ${fights}.${best === null ? '' : ` Nejvyšší Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: 'Kdo je tenhle bojovník?',
    text: 'Jeden bojovník denně, šest pokusů. Po každém se kresba zaostří.',
    action: 'Zahrát si dnes',
  },
};
