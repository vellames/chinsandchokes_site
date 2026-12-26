import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Pad naar een zege: van elke UFC-vechter naar een andere',
    description:
      'A won van B, die won van C: de kortste keten van zeges tussen twee UFC-vechters. Matt Serra komt in vier stappen bij Jon Jones.',
  },
  kicker: 'Pad naar een zege',
  /** Before the reader picks anyone. */
  title: 'Wie won van iemand die won van…',
  intro: 'Kies twee vechters. Wij zoeken de kortste keten van zeges van de een naar de ander.',
  found: {
    title: (from: string, to: string, steps: number) =>
      steps === 1 ? `${from} won van ${to}` : `${from} won van ${to}, in ${steps} stappen`,
    text: (steps: number, met: boolean) =>
      steps === 1
        ? 'Geen omweg: dit is echt gebeurd.'
        : `Een keten van ${steps} zeges, de een na de ander.${met ? '' : ' De twee vochten op deze site nooit tegen elkaar.'}`,
  },
  none: {
    title: (from: string, to: string) => `Geen pad van ${from} naar ${to}`,
    text: 'Volg elke zege, en de zeges van iedereen die werd verslagen, en je komt er nooit.',
    reverse: 'Probeer het andersom',
  },
  form: { from: 'Van', to: 'Naar', submit: 'Zoek het pad' },
  /** Between two fighters of the chain. */
  beat: 'won van',
  where: (event: string, day: string) => `${event}, ${day}`,
  more: {
    title: 'Meer vreemde paden',
    pair: (from: string, to: string) => `${from} naar ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names: string) => `Via ${names}`,
    steps: (steps: number) => `${steps} ${plural('nl', steps, { one: 'stap', other: 'stappen' })}`,
    surprise: 'Verras me',
  },
  note: 'Altijd het kortste pad, met de officiële uitslagen van de gevechten op deze site. Niet elk paar heeft er een. Het is een spel: het zegt niets over wie er zou winnen.',
};
