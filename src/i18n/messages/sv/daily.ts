import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Dagens fighter: gissa UFC-fightern',
    description:
      'En ny fighter att gissa varje dag, på sex försök. Varje gissning visar vad som stämmer och åt vilket håll du ska.',
  },
  empty: 'Den första dagens fighter kommer efter den första importen.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day) => `Dagens fighter · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Viktklass',
    country: 'Land',
    stance: 'Ställning',
    born: 'Född',
    /** `promotion` is "UFC". */
    debut: (promotion) => `${promotion}-debut`,
    best: 'Bästa Elo',
  },
  /** Under the answer. */
  facts: (wins, fights, promotion, best) =>
    `${wins} ${plural('sv', wins, { one: 'vinst', other: 'vinster' })} på ${fights} ${plural('sv', fights, { one: 'match', other: 'matcher' })} i ${promotion}.${best === null ? '' : ` Bästa Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: 'Vem är fightern?',
    text: 'En fighter om dagen, sex gissningar. Teckningen blir skarpare efter varje gissning.',
    action: 'Spela dagens',
  },
};
