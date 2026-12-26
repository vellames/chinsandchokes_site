import { plural } from '@/core/format';
import type { Messages } from '..';

const points = (n: number) => `${n} ${plural('cs', n, { one: 'bod', few: 'body', other: 'bodů' })}`;

/** `/rankings/time-machine`: our ranking of a division on any day of the past. */
export const timeMachine: Messages['timeMachine'] = {
  meta: {
    title: 'Stroj času žebříčku UFC: kterýkoli den od roku 1993',
    description:
      'Vyberte den a divizi: kdo byl nahoře v našem Elo jen podle výsledků do toho dne a kde je dnes.',
  },
  empty: 'Stroj času se rozjede po prvním importu.',
  kicker: (division) => `Stroj času · ${division}`,
  /** `day` is written out: "July 9, 2020". */
  title: (day) => `Žebříček ke dni ${day}`,
  lead: (first, apart, second) =>
    apart === 0
      ? `${first} a ${second}: stejné Elo na čele.`
      : `Jednička: ${first}, o ${points(apart)} před dalším jménem, ${second}.`,
  alone: (first) => `${first}: jediné jméno v seznamu.`,
  /** `names` is a ready list: "Gaethje, Oliveira and Makhachev". */
  future: (names, count) =>
    count === 1 ? `Za čelem: ${names}, budoucí jednička.` : `Za čelem: ${names}, budoucí jedničky.`,
  /** The day asked is outside the ones we have. */
  moved: (first, last) =>
    `Naše zápasy sahají od ${first} do ${last}. Tohle je nejbližší den, který máme.`,
  bar: {
    title: 'Naše jednička k tomuto datu, rok po roce',
    run: (name, from, to) => (from === to ? `${name}, ${from}` : `${name}, ${from}–${to}`),
  },
  days: {
    /** The label of the links and the form, for screen readers. */
    label: 'Vyberte den',
    before: 'O měsíc dřív',
    after: 'O měsíc později',
    any: 'Vaše narozeniny, nebo kterýkoli den',
    go: 'Přejít',
  },
  divisions: 'Divize',
  list: {
    title: (division) => `${division}, ten den`,
    columns: 'Elo ten den, potom dnešní místo',
    none: 'V 18 měsících před tím dnem v této váze nikdo nezápasil.',
    rank: (rank) => `Č. ${rank}`,
    /** How many places since that day; 0 is the same place. */
    moved: (places) =>
      places === 0 ? 'Stejné místo' : places > 0 ? `Nahoru o ${places}` : `Dolů o ${-places}`,
    retired: 'Konec kariéry',
    unranked: 'Mimo žebříček',
    lastFought: (month) => `Poslední zápas: ${month}`,
  },
  note: (ranked) =>
    `Poslední sloupec říká, kde je každý v našem žebříčku dnes. Seznam počítá ty, kdo zápasili v 18 měsících před tím dnem, jen podle výsledků známých do té doby: ${ranked} ${plural('cs', ranked, { one: 'bojovník', few: 'bojovníci', other: 'bojovníků' })} v této váze.`,
};
