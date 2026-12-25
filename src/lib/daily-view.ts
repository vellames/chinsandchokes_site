import type { Locale } from '@/core/locale';
import { MESSAGES } from '@/i18n/messages';
import {
  divisionName,
  type FighterRef,
  type Mark,
  type PlayDailyOutput,
  stanceName,
} from '@/modules/fights';
import { formatDay } from './dates';
import { countryName } from './flags';

/** The fighter of the day as the browser gets it: every word ready, and the answer only once the game is over. */
export interface DailyView {
  readonly day: string;
  readonly dayLabel: string;
  readonly kicker: string;
  readonly left: number;
  readonly state: PlayDailyOutput['state'];
  readonly rows: readonly {
    readonly fighter: FighterRef;
    readonly marks: readonly {
      readonly label: string;
      readonly value: string;
      readonly hit: boolean;
      readonly answer: Mark['answer'];
    }[];
  }[];
  readonly answer: { readonly fighter: FighterRef; readonly facts: string } | null;
}

const UNKNOWN = '?';

export function dailyView(game: PlayDailyOutput, locale: Locale): DailyView {
  const t = MESSAGES[locale].daily;
  const { day, promotion, left, state, rows, answer } = game;
  const label = (trait: Mark['trait']) =>
    trait === 'debut' ? t.traits.debut(promotion) : t.traits[trait];
  const written = ({ trait, value }: Mark): string => {
    if (value === null) return UNKNOWN;
    if (typeof value === 'number') return String(value);
    if (trait === 'division') return divisionName(value, locale);
    return trait === 'country' ? countryName(value, locale) : stanceName(value, locale);
  };
  return {
    day,
    dayLabel: formatDay(day, locale),
    kicker: t.kicker(formatDay(day, locale)),
    left,
    state,
    rows: rows.map(({ fighter, marks }) => ({
      fighter,
      marks: marks.map((mark) => ({
        label: label(mark.trait),
        value: written(mark),
        hit: mark.hit,
        answer: mark.answer,
      })),
    })),
    answer: answer && {
      fighter: answer.fighter,
      facts: t.facts(answer.wins, answer.fights, promotion, answer.best),
    },
  };
}
