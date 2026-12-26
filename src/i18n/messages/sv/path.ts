import { plural } from '@/core/format';
import type { Messages } from '..';

/** `/compare/path`: from one fighter to another through wins. */
export const path: Messages['path'] = {
  meta: {
    title: 'Vägen till en vinst: från en UFC-fighter till en annan',
    description:
      'A slog B, som slog C: den kortaste kedjan av vinster mellan två UFC-fighters. Matt Serra når Jon Jones på fyra steg.',
  },
  kicker: 'Vägen till en vinst',
  /** Before the reader picks anyone. */
  title: 'Vem slog någon som slog…',
  intro:
    'Välj två fighters. Vi letar upp den kortaste kedjan av vinster från den ena till den andra.',
  found: {
    title: (from, to, steps) =>
      steps === 1 ? `${from} slog ${to}` : `${from} slog ${to}, på ${steps} steg`,
    text: (steps, met) =>
      steps === 1
        ? 'Ingen omväg: det här hände på riktigt.'
        : `En kedja av ${steps} vinster, den ena efter den andra.${met ? '' : ' De två har aldrig mötts på den här sajten.'}`,
  },
  none: {
    title: (from, to) => `Ingen väg från ${from} till ${to}`,
    text: 'Följ varje vinst, och vinsterna för alla som blev slagna, och du kommer ändå aldrig fram.',
    reverse: 'Testa åt andra hållet',
  },
  form: { from: 'Från', to: 'Till', submit: 'Hitta vägen' },
  /** Between two fighters of the chain. */
  beat: 'slog',
  where: (event, day) => `${event}, ${day}`,
  more: {
    title: 'Fler konstiga vägar',
    pair: (from, to) => `${from} till ${to}`,
    /** `names` is a ready list: "Santos and Martins". */
    through: (names) => `Via ${names}`,
    steps: (steps) => `${steps} ${plural('sv', steps, { one: 'steg', other: 'steg' })}`,
    surprise: 'Överraska mig',
  },
  note: 'Alltid den kortaste vägen, med officiella resultat från matcherna på den här sajten. Alla par har inte en. Det är en lek: den säger ingenting om vem som skulle vinna.',
};
