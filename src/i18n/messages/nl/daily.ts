import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Vechter van de dag: raad de UFC-vechter',
    description:
      'Elke dag een nieuwe vechter om te raden, in zes pogingen. Elke poging vertelt je wat klopt en welke kant je op moet.',
  },
  empty: 'De eerste vechter van de dag komt na de eerste import.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day: string) => `Vechter van de dag · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Divisie',
    country: 'Land',
    stance: 'Stand',
    born: 'Geboren',
    /** `promotion` is "UFC". */
    debut: (promotion: string) => `${promotion}-debuut`,
    best: 'Beste Elo',
  },
  /** Under the answer. */
  facts: (wins: number, fights: number, promotion: string, best: number | null) =>
    `${wins} ${plural('nl', wins, { one: 'zege', other: 'zeges' })} in ${fights} ${promotion}-${plural('nl', fights, { one: 'gevecht', other: 'gevechten' })}.${best === null ? '' : ` Beste Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: 'Wie is de vechter?',
    text: 'Eén vechter per dag, zes pogingen. De tekening wordt na elke poging scherper.',
    action: 'Speel vandaag',
  },
};
