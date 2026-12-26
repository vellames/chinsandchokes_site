import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/daily`: the fighter of the day. What the browser says while playing is in `client.daily`. */
export const daily: Messages['daily'] = {
  meta: {
    title: 'Zawodnik dnia: zgadnij zawodnika UFC',
    description:
      'Codziennie nowy zawodnik do odgadnięcia, w sześciu próbach. Każda próba mówi, co się zgadza i w którą stronę szukać.',
  },
  empty: 'Pierwszy zawodnik dnia pojawi się po pierwszym imporcie.',
  /** Over the title. `day` is written out: "Dec 25, 2026". */
  kicker: (day) => `Zawodnik dnia · ${day}`,
  /** What a guess is compared by: labels of a small square, keep them short. */
  traits: {
    division: 'Kategoria',
    country: 'Kraj',
    stance: 'Pozycja',
    born: 'Rocznik',
    /** `promotion` is "UFC". */
    debut: (promotion) => `Debiut w ${promotion}`,
    best: 'Najwyższe Elo',
  },
  /** Under the answer. */
  facts: (wins, fights, promotion, best) =>
    `${wins} ${plural('pl', wins, { one: 'wygrana', few: 'wygrane', many: 'wygranych', other: 'wygranych' })} w ${fights} ${plural('pl', fights, { one: 'walce', few: 'walkach', many: 'walkach', other: 'walkach' })} w ${promotion}.${best === null ? '' : ` Najwyższe Elo: ${best}.`}`,
  /** On the home page. */
  teaser: {
    title: 'Kto to jest?',
    text: 'Jeden zawodnik dziennie, sześć prób. Po każdej rysunek robi się ostrzejszy.',
    action: 'Zagraj dziś',
  },
};
