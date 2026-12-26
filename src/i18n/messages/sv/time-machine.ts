import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Tidsmaskin för UFC-rankingen: vilken dag som helst sedan 1993',
    description:
      'Välj en dag och en viktklass: vem som låg i topp i vår Elo, med bara resultaten fram till den dagen, och var de är nu.',
  },
  empty: 'Tidsmaskinen startar efter den första importen.',
  kicker: (division) => `Tidsmaskin · ${division}`,
  /** `day` is written out: "July 9, 2020". */
  title: (day) => `Rankingen den ${day}`,
  /** "poäng" has one form for one or several. */
  lead: (first, points, second) =>
    points === 0
      ? `${first} och ${second} hade samma Elo i toppen.`
      : `${first} var nr\u00a01, ${points} poäng före ${second}.`,
  alone: (first) => `${first} var den enda på listan.`,
  /** `names` is a ready list: "Gaethje, Oliveira and Makhachev". */
  future: (names, count) =>
    plural('sv', count, {
      one: `Bakom låg ${names}, en blivande etta.`,
      other: `Bakom låg ${names}, blivande ettor.`,
    }),
  /** The day asked is outside the ones we have. */
  moved: (first, last) =>
    `Våra matcher går från ${first} till ${last}. Det här är den närmaste dagen vi har.`,
  bar: {
    title: 'Vår etta det här datumet, år för år',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, ${from} till ${to}`),
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Välj en dag',
    before: 'Månaden före',
    after: 'Månaden efter',
    any: 'Din födelsedag, eller vilken dag som helst',
    go: 'Kör',
  },
  divisions: 'Viktklasser',
  list: {
    title: (division) => `${division}, den dagen`,
    columns: 'Elo den dagen, sedan plats i dag',
    none: 'Ingen hade gått match i den här vikten under de 18 månaderna före den dagen.',
    rank: (rank) => `Nr\u00a0${rank}`,
    /** How many places since that day; 0 is the same place. */
    moved: (places) =>
      places === 0 ? 'Samma plats' : places > 0 ? `Upp ${places}` : `Ner ${-places}`,
    retired: 'Har lagt av',
    unranked: 'Inte rankad',
    lastFought: (month) => `Senaste matchen ${month}`,
  },
  note: (ranked) =>
    `Den sista kolumnen visar var var och en ligger i vår ranking i dag. Listan räknar dem som hade gått match under de 18 månaderna före den dagen, med bara resultat som var kända då: ${ranked} ${plural('sv', ranked, { one: 'fighter', other: 'fighters' })} i den här vikten.`,
};
