import { plural } from '@/core/format';
import type { Messages } from '..';

/** Picking two fighters (`/compare`) and the page of a pair (`matchup`). */
export const compare: Messages['compare'] = {
  meta: {
    title: 'Srovnejte dva bojovníky UFC',
    description:
      'Vyberte libovolné dva bojovníky: koho favorizuje naše Elo, čísla vedle sebe a společní soupeři.',
  },
  title: 'Srovnejte dva bojovníky',
  intro:
    'Podívejte se, koho favorizuje naše Elo, na čísla vedle sebe a na to, jak dopadly zápasy se společnými soupeři.',
  same: 'To je dvakrát stejný bojovník. Na jednu stranu vyberte někoho jiného.',
  /** `name` is what the reader typed, when several fighters match it. */
  which: (name) => `Kdo má být „${name}“?`,
  none: (name) =>
    `Jménu „${name}“ neodpovídá žádný bojovník. Zkontrolujte pravopis, nebo zkuste jen příjmení.`,
  /** Under a list of choices that was cut. */
  notListed: 'Není v seznamu? Napište celé jméno.',
  topTwo: 'Naše jednička proti naší dvojce',
  versus: (a, b) => `${a} vs. ${b}`,
  matchup: {
    meta: {
      /** `favored` is false when we can't say who our Elo favors (no Elo, or a man against a woman). */
      title: (a, b, favored) =>
        `${a} vs. ${b}: ${favored ? 'koho favorizuje naše Elo' : 'vedle sebe'}`,
      description: (a, b) =>
        `${a} a ${b} vedle sebe: Elo, bilance, rozpětí, údery, takedowny a společní soupeři.`,
    },
    /** The text that goes with a shared link. */
    share: (a, b, favored) => `${a} vs. ${b}${favored ? ': kdo vyhraje?' : ', vedle sebe'}`,
    /** The name of the row of chips, for screen readers. */
    onThisPage: 'Na této stránce',
    /** The chips that jump to a part of the page; keep them short. */
    parts: {
      tape: 'Srovnání v číslech',
      /** Also the title of the section when they met once. */
      meetings: 'Už se utkali',
      shared: 'Společní soupeři',
      latest: 'Poslední zápasy',
      careers: 'Elo v průběhu let',
    },
    /** The title of the section when they met more than once. */
    metTimes: (times) => `Utkali se už ${times}krát`,
    eventDay: (event, day) => `${event}, ${day}`,
    gaps: {
      title: 'V čem se liší nejvíc',
      text: 'Největší rozdíly mezi nimi, podle čísel níže.',
    },
    shared: {
      title: (opponents) =>
        opponents === 1
          ? 'Jeden společný soupeř'
          : `${opponents} ${plural('cs', opponents, { one: 'společný soupeř', few: 'společní soupeři', other: 'společných soupeřů' })}`,
      /** A column header: the opponent both fought. */
      against: 'Soupeř',
    },
    careers: {
      title: 'Dvě kariéry v našem Elo',
      text: 'Naše Elo hned po každém zápase.',
      /** The name of the chart, for screen readers. */
      chart: (a, b) => `${a} a ${b}: Elo po každém zápase`,
    },
    chanceNote:
      'Šance vychází jen z našeho Elo: kdo koho porazil a jak. Neví nic o stylech, zraněních, věku ani o zápasech vzatých na poslední chvíli. V testu na zápasech od roku 2021 vyhráli favorité, kterým jsme dávali 60 až 70 %, v 66 % případů. Není to sázkařská rada.',
  },
};
