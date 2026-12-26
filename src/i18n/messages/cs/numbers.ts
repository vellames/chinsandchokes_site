import { plural } from '@/core/format';
import type { Messages } from '..';

const count = (n: number) => n.toLocaleString('cs');

/** `/numbers`: how fights end, and our Elo checked against the results. */
export const numbers: Messages['numbers'] = {
  meta: {
    title: 'UFC v číslech: jak končí zápasy a jak obstálo naše Elo',
    description:
      'Jak končí zápasy UFC v každé divizi a v každém roce a jak často bojovník, kterého naše Elo favorizovalo, opravdu vyhrál.',
  },
  title: 'UFC v číslech',
  /** `since` is the year of the first fight we have, when there is one. */
  intro: (fights, since) =>
    `Jak končí zápasy a jak často bojovník, kterého naše Elo favorizovalo, opravdu vyhrál.${since ? ` Z celkem ${count(fights)} zápasů od roku ${since}.` : ''}`,
  empty: 'Čísla se tu objeví po prvním importu zápasů.',
  count,
  /** `part` goes from 0 to 1. */
  percent: (part) => `${(100 * part).toFixed(1).replace('.', ',')}\u00a0%`,
  elo: {
    title: 'Trefuje se naše Elo?',
    text: 'Před každým zápasem dává naše Elo vyššímu číslu šanci na výhru. Když řekne 60 %, měl by ten bojovník vyhrát zhruba 6 zápasů z 10. Tohle se stalo doopravdy.',
    /** `share` is a percentage already written out: "64.2%". */
    favored: (share, fights) =>
      `Bojovník, kterého favorizovalo, vyhrál ${share} zápasů (z celkem ${count(fights)}).`,
    /** Column headers. */
    columns: {
      chance: 'Šance, kterou dalo',
      fights: 'Zápasy',
      said: 'Řeklo',
      won: 'Favorit vyhrál',
    },
    /** A range of chances, in percent. */
    band: (from, to) => (to === 100 ? `${from}\u00a0% a víc` : `${from} až ${to}\u00a0%`),
    /** `<link>` goes to the page that explains our Elo. */
    note: (nights) =>
      `Jen zápasy s vítězem, ve kterých měli oba bojovníci za sebou víc než ${nights} ${plural('cs', nights, { one: 'hodnocený večer', few: 'hodnocené večery', other: 'hodnocených večerů' })}: předtím číslo říká málo. Každá šance vychází jen z toho, co se do toho večera stalo. Při malém počtu zápasů v řádku je pár bodů rozdílu náhoda. Říká, koho naše Elo favorizuje, ne kdo vyhraje, a není to sázkařská rada. <link>Jak funguje naše Elo</link>`,
  },
  divisions: {
    title: 'Jak končí zápasy v každé divizi',
    text: 'U mužů platí, že čím těžší divize, tím víc zápasů končí knokautem. „Na body“ znamená rozhodnutí nebo remízu. Těch pár zbylých skončilo diskvalifikací.',
    /** Column header. */
    name: 'Divize',
  },
  years: {
    title: 'Jak končí zápasy, rok po roce',
    text: 'První roky měly málo zápasů a zpočátku žádné bodové rozhodčí, takže jejich čísla skáčou.',
    /** Column header. */
    name: 'Rok',
  },
};
